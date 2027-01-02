import {esc, linkTo, readJSON} from './ui.js';
import {classFor} from './course.js';
import {formulas, topicParagraph} from './math/core/format.js';
import {normalize} from './search.js';
import {ensureKatex} from './math/core/katex-loader.js';
import {noteRenderer} from './markdown.js';

const app = document.getElementById('app');
const params = new URLSearchParams(location.search);
const sites = globalThis.REVIEWHUB_SITES;
const active = sites.find(site => site.id === params.get('course'));
const repo = 'https://github.com/jnu-cs2026-reviewhub-team/jnu-cs2026-reviewhub/blob/main/';
const outside = 'target="_blank" rel="noopener noreferrer"';
const overview = {title:'知识点速览'};
const entries = site => [...(site.notes || []),overview];
const pathOf = (site,note) => 'courses/'+site.id+'/notes/'+note.file.split('/').map(encodeURIComponent).join('/');
function urlFor(site,note) {
  const query = new URLSearchParams({course:site.id});
  if (note) query.set(note.file ? 'note' : 'overview',note.file || '1');
  return '?'+query;
}

function resources(links) {
  if (!links?.length) return '';
  const items = links.map(r =>
    `<a href="${esc(r.url)}" ${outside}>${esc(r.title)} <span aria-hidden="true">↗</span></a>`).join('');
  return `<div class="note-links">${items}</div>`;
}

function noteLink(site,note,current) {
  const suffix = note.file?.split('.').pop().toUpperCase();
  return `<a href="${esc(urlFor(site,note))}"${current===note ? ' aria-current="page"' : ''}>${esc(note.title)}${
    suffix && suffix !== 'MD' ? '<span class="note-format">'+esc(suffix)+'</span>' : ''}</a>`;
}

function library() {
  app.innerHTML = `<div class="note-library">
    <div class="note-heading"><h1>课程笔记</h1>
      <input type="search" placeholder="搜索课程、笔记或网站" aria-label="搜索课程、笔记或网站">
    </div><div id="books"></div></div>`;
  const search = app.querySelector('input');
  const list = document.getElementById('books');
  function filter() {
    const key = normalize(search.value);
    const match = name => normalize(name).includes(key);
    list.innerHTML = sites.map(site => {
      // 按原顺序匹配课名里的字，例如“线代”能找到“线性代数”。
      let pos = 0;
      for (const ch of normalize(site.name)) if (ch === key[pos]) pos++;
      const show = pos === key.length || match(site.id);
      const notes = entries(site).filter(n => show || match(n.title+' '+(n.file || '')));
      const links = (site.resources || []).filter(r => show || match(r.title));
      if (!notes.length && !links.length) return '';
      return `<section class="note-shelf" data-book="${site.id}">
        <h2><a href="${urlFor(site)}">${esc(site.name)}</a></h2>
        <div class="note-list">${notes.map(n => noteLink(site,n)).join('')}</div>
        ${resources(links)}
      </section>`;
    }).join('') || '<p role="status">没有找到匹配的资料。</p>';
  }
  search.addEventListener('input',filter);
  filter();
}

async function showTopics(article,site) {
  const data = await readJSON('courses/'+site.id+'/course.json');
  const group = data.classes?.length && localStorage.getItem('reviewhub.course.'+site.id+'.class');
  const course = classFor(data,group);
  if (course.topics.some(t => !formulas(t.note+' '+(t.example || '')).next().done)) await ensureKatex();
  const dest = new URL(linkTo(site.href));
  if (course.classId) dest.searchParams.set('class',course.classId);
  article.innerHTML = `<h1>${esc(site.name)}</h1>` + course.topics.map(t => {
    dest.searchParams.set('topic',t.id);
    return `<section>
      <h2 id="${t.id}">${esc(t.title)}${t.optional ? '（选学）' : ''}</h2>
      <p>${topicParagraph(t.note)}</p>
      ${t.example || t.exampleCode ? `<blockquote>
        ${t.exampleTitle ? '<strong>'+esc(t.exampleTitle)+'</strong>' : ''}
        ${t.exampleCode ? '<pre><code>'+esc(t.exampleCode)+'</code></pre>' : ''}
        ${t.example ? '<p>'+topicParagraph(t.example)+'</p>' : ''}
      </blockquote>` : ''}
      <a class="to-topic" href="${esc(dest.href)}">${t.recall ? '去自测' : '查看知识点'} →</a>
    </section>`;
  }).join('');
}

async function showMarkdown(article,site,note,source) {
  const [response,katex] = await Promise.all([fetch(source),ensureKatex(),import('./vendor/markdown-it/markdown-it.min.js')]);
  if (!response.ok) throw Error('找不到这份笔记。');
  const md = noteRenderer(window.markdownit,katex);
  article.innerHTML = md.render(await response.text());
  if (!article.querySelector('h1')) article.insertAdjacentHTML('afterbegin',`<h1>${esc(note.title)}</h1>`);
  const files = new Map(site.notes.map(n => [linkTo(pathOf(site,n)),n]));
  for (const img of article.querySelectorAll('img')) {
    img.loading = 'lazy';
    img.src = new URL(img.getAttribute('src'),source).href;
  }
  for (const a of article.querySelectorAll('a[href]')) {
    const href = a.getAttribute('href');
    if (href.startsWith('#')) continue;
    const url = new URL(href,source);
    const hash = url.hash;
    url.hash = '';
    const local = files.get(url.href);
    a.href = (local ? urlFor(site,local) : url.href) + hash;
    if (url.origin !== location.origin) {
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
    }
  }
}

function contents(article) {
  const headings = [...article.querySelectorAll('h2,h3')];
  if (!headings.length) return;
  const toc = document.createElement('nav');
  toc.setAttribute('aria-label','本篇目录');
  for (const heading of headings) {
    const label = heading.textContent.replace(/\u200b/g,'').trim();
    const base = heading.id || label.toLowerCase().replace(/\s+/g,'-');
    let id = base || 'section';
    for (let i=1;document.getElementById(id) && document.getElementById(id)!==heading;i++) id=base+'-'+i;
    heading.id = id;
    const a = document.createElement('a');
    a.href = '#'+encodeURIComponent(heading.id);
    // 目录中保留分式的上下结构，彩色文字标题沿用目录的普通文字颜色。
    if (heading.querySelector('.katex') && !heading.querySelector('.colorbox,a')) {
      for (const child of heading.childNodes) a.append(child.cloneNode(true));
    } else a.textContent = label;
    if (heading.tagName === 'H3') a.classList.add('subheading');
    toc.append(a);
  }
  const menu = app.querySelector('.note-menu');
  menu.append(toc);
  toc.onclick = () => { if (matchMedia('(max-width:800px)').matches) menu.open = false; };
  if (location.hash) document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView();
}

async function read(site) {
  const list = entries(site);
  const note = params.has('note') ? list.find(n => n.file===params.get('note')) :
    params.has('overview') ? overview : list[0];
  const back = document.querySelector('.brand');
  back.href = './';
  back.textContent = '全部笔记';
  document.getElementById('nav').innerHTML = `<a href="${esc(linkTo(site.href))}">进入课程</a>`;
  if (!note) {
    app.innerHTML = `<p>找不到这份笔记。<a href="${urlFor(site)}">查看${esc(site.name)}的资料</a></p>`;
    return;
  }
  document.title = note.title+' - '+site.name;
  const path = note.file && pathOf(site,note);
  const source = path && linkTo(path);
  app.innerHTML = `<div class="note-reader">
    <details class="note-menu" ${matchMedia('(min-width:801px)').matches ? 'open' : ''}>
      <summary>${site.resources?.length ? '目录与学习网站' : '目录'}</summary>
      ${list.length>1 ? '<nav class="note-list" aria-label="本课笔记">'+list.map(n=>noteLink(site,n,note)).join('')+'</nav>' : ''}
      ${resources(site.resources)}
    </details>
    <div class="note-paper">
      <div class="note-tools">${path ? `<a href="${source}" ${outside}>打开原件</a>
        <a href="${repo+path}" ${outside}>在GitHub查看 ↗</a>` : '知识点速览'}</div>
      <article class="note-text">正在打开…</article>
    </div>
  </div>`;
  const article = app.querySelector('article');
  try {
    if (!path) await showTopics(article,site);
    else if (/\.md$/i.test(path)) await showMarkdown(article,site,note,source);
    else {
      const title = esc(note.title);
      article.innerHTML = `<h1>${title}</h1>` + (/\.pdf$/i.test(path) ?
        `<iframe title="${title}" src="${source}"></iframe>` :
        `<a href="${source}" ${outside}><img src="${source}" alt="${title}"></a>`);
    }
    contents(article);
  } catch (error) {
    console.error(error);
    article.innerHTML = '<p role="alert">笔记没能加载。<a href="">重新打开</a></p>';
  }
}

if (active) read(active);
else library();
