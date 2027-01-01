import {announce, bindNotices, versionButton} from './notices.js';
import {esc, linkTo} from './ui.js';
import {preview} from './progress.js';

const sites = globalThis.REVIEWHUB_SITES;
const nav = document.querySelector('.rh-shortcuts');
const resume = document.getElementById('resume');
const list = document.getElementById('sites');
const repo = 'https://github.com/jnu-cs2026-reviewhub-team/jnu-cs2026-reviewhub/tree/main/';

function studyLink(site, mode) {
  const url = new URL(linkTo(site.href));
  url.searchParams.set('study', mode);
  return esc(url.href);
}

function courseWork(site) {
  if (preview) return {};
  try {
    let key = site.id;
    if (site.href.startsWith('learn/')) {
      key = 'reviewhub.course.' + key;
      const group = localStorage.getItem(key + '.class');
      if (group) key += '.' + group;
    }
    const saved = JSON.parse(localStorage.getItem(key + '.v1'));
    if (!saved) return {};
    const exam = saved.exam || saved.paper;
    const session = saved.session || saved.resume;
    const paper = exam && !exam.result && !exam.done;
    const work = paper ? exam : session && !session.done && !session.finished ? session : null;
    const wrong = Object.values(saved.wrong || {}).filter(count => count > 0).length;
    const recent = localStorage.getItem('reviewhub.recent') === site.id;
    return {site, work, paper, wrong, recent};
  } catch { return {}; }
}

function courseCard(site, i) {
  const source = repo + site.repo.split('/').map(encodeURIComponent).join('/');
  const {wrong, paper} = progress.get(site.id);
  return `<article class="course-card card c${i+1} cursor-target" data-course="${site.id}">
    <h3>${esc(site.name)}</h3>
    <div class="tags">${site.tags.map(t => '<span class="tag">'+esc(t)+'</span>').join('')}</div>
    <p class="desc">${esc(site.desc)}</p>
    ${site.contributor ? '<p class="meta">贡献者：'+esc(site.contributor)+'</p>' : ''}
    <div class="card-act btn-row">
      <a class="btn btn-accent" data-cursor-label="进入" href="${esc(site.href)}" aria-label="进入${esc(site.name)}">进入课程</a>
      ${wrong && !paper ? `<a class="rh-retry cursor-target" href="${studyLink(site,'mistakes')}" aria-label="重练${esc(site.name)}的${wrong}道错题">重练${wrong}道错题</a>` : ''}
      <a class="btn btn-ghost" data-cursor-label="目录" href="${esc(source)}" target="_blank" rel="noopener">课程文件 ↗</a>
    </div>
  </article>`;
}

function catalog() {
  const groups = new Map();
  for (const site of sites) {
    if (!groups.has(site.group)) groups.set(site.group,[]);
    groups.get(site.group).push(site);
  }
  list.innerHTML = [...groups].map(([name,items]) => `<section class="group">
    ${groups.size > 1 ? '<h2>'+esc(name)+'</h2>' : ''}
    <div class="cards grid">${items.map(courseCard).join('')}</div>
  </section>`).join('') || '<p class="empty">还没有发布课程。</p>';
}

const progress = new Map();
function resumeLink() {
  const options = [...progress.values()].filter(p => p.work);
  const task = options.find(p => p.paper && p.recent) || options.find(p => p.paper) ||
    options.find(p => p.recent) || options.sort((a,b) => (b.work.savedAt || 0) - (a.work.savedAt || 0))[0];
  if (!task) return '';
  const {site, work, paper} = task;
  const count = (work.ids || work.list || work.order)?.length;
  const index = (work.idx ?? work.index ?? 0) + 1;
  const title = paper ? '模拟考试' : (work.title || '').replace(/\s*·?\s*练习模式$/, '');
  const ended = paper && work.endAt <= Date.now();
  const where = ended ? '查看到时交卷结果' :
    [title, count > 1 && work.layout !== 'page' ? '第'+index+'/'+count+'题' : ''].filter(Boolean).join('　');
  return `<a class="rh-resume cursor-target" href="${studyLink(site,'resume')}">
    <strong>${ended ? '' : '继续'}${esc(site.name)}</strong>
    ${where ? '<span>'+esc(where)+'</span>' : ''}<i aria-hidden="true">→</i></a>`;
}

function refresh() {
  let changed = !progress.size;
  for (const site of sites) {
    const work = courseWork(site);
    const old = progress.get(site.id);
    if (old?.wrong !== work.wrong || old?.paper !== work.paper) changed = true;
    progress.set(site.id, work);
  }
  const link = resumeLink();
  if (link !== lastLink) resume.innerHTML = lastLink = link;
  if (changed) catalog();
}

let lastLink = '';
nav.innerHTML = `<a class="cursor-target" href="./notes/">课程笔记</a>${versionButton}
  <button type="button" data-detail aria-controls="sites" aria-expanded="false">课程详情</button>`;
const detail = nav.querySelector('[data-detail]');
detail.onclick = () => {
  const open = list.classList.toggle('show-details');
  detail.setAttribute('aria-expanded', String(open));
  detail.textContent = open ? '收起详情' : '课程详情';
};

const back = document.getElementById('ghost-back-top');
back.onclick = () => window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
window.addEventListener('scroll',() => back.classList.toggle('show',window.scrollY>240),{passive:true});

let scene, paused = false;
const host = document.getElementById('scene');
const credit = document.querySelector('.theme-credit');
const ghost = () => document.documentElement.dataset.skin === 'ghostfibers';

async function updateScene() {
  if (!ghost()) {
    scene?.destroy();
    scene = null;
    credit.textContent = '';
    return;
  }
  if (!scene) {
    const {mountScene} = await import('../skins/ghostfibers/scene.js');
    if (!ghost()) return;
    scene ??= mountScene(host,preview);
    credit.textContent = scene.credit;
  }
  scene.draw(paused);
}

window.addEventListener('reviewhub:appearance', updateScene);
window.addEventListener('reviewhub:pause', () => { paused = true; scene?.draw(true); });
window.addEventListener('reviewhub:resume', () => { paused = false; scene?.draw(false); });
refresh();
updateScene();

if (!preview) {
  bindNotices();
  window.addEventListener('storage', e => {
    if (e.key === 'reviewhub.recent' || e.key?.endsWith('.v1') || e.key?.endsWith('.class')) refresh();
  });
  window.addEventListener('pageshow',e => { if (e.persisted) refresh(); });
  announce(!!lastLink);
}
