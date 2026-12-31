import {announce, bindNotices, versionButton} from './notices.js';
import {esc, linkTo} from './ui.js';
import {preview} from './progress.js';

const sites = globalThis.REVIEWHUB_SITES;
const nav = document.querySelector('.rh-shortcuts');
const list = document.getElementById('sites');
const repo = 'https://github.com/jnu-cs2026-reviewhub-team/jnu-cs2026-reviewhub/tree/main/';

function courseCard(site, i) {
  const source = repo + site.repo.split('/').map(encodeURIComponent).join('/');
  return `<article class="course-card card c${i+1} cursor-target" data-course="${site.id}">
    <span class="rh-name">${esc(site.name)}</span>
    <h3>${esc(site.title)}</h3>
    <div class="tags">${site.tags.map(t => '<span class="tag">'+esc(t)+'</span>').join('')}</div>
    <p class="desc">${esc(site.desc)}</p>
    ${site.contributor ? '<p class="meta">贡献者：'+esc(site.contributor)+'</p>' : ''}
    <div class="card-act btn-row">
      <a class="btn btn-accent cursor-target" data-cursor-label="进入" href="${esc(site.href)}" aria-label="进入${esc(site.name)}">进入课程</a>
      <a class="btn btn-ghost cursor-target" data-cursor-label="目录" href="${esc(source)}" target="_blank" rel="noopener">GitHub目录</a>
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

function resumeLink() {
  if (preview) return '';
  try {
    const id = localStorage.getItem('reviewhub.recent');
    const site = sites.find(s => s.id === id);
    if (!site) return '';
    let key = id;
    if (site.href.startsWith('learn/')) {
      key = 'reviewhub.course.' + id;
      const group = localStorage.getItem(key + '.class');
      if (group) key += '.' + group;
    }
    const saved = JSON.parse(localStorage.getItem(key + '.v1'));
    const session = saved?.session || saved?.resume;
    const activeExam = (saved?.exam && !saved.exam.result) || (saved?.paper && !saved.paper.done);
    if (!activeExam && (!session || session.done || session.finished)) return '';
    const url = new URL(linkTo(site.href));
    url.searchParams.set('study','resume');
    return `<a target="_top" class="rh-resume" href="${esc(url.href)}">继续${esc(site.name)}<span aria-hidden="true">→</span></a>`;
  } catch { return ''; }
}

function draw() {
  nav.innerHTML = `${resumeLink()}<div>${versionButton}
    <button type="button" data-detail aria-controls="sites" aria-expanded="false">课程详情</button></div>`;
  list.classList.remove('show-details');
  const detail = nav.querySelector('[data-detail]');
  detail.onclick = () => {
    const open = list.classList.toggle('show-details');
    detail.setAttribute('aria-expanded', String(open));
    detail.textContent = open ? '收起详情' : '课程详情';
  };
}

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
catalog();
draw();
updateScene();

if (!preview) {
  bindNotices();
  window.addEventListener('storage', e => { if (e.key === 'reviewhub.recent') draw(); });
  window.addEventListener('pageshow',e => { if (e.persisted) draw(); });
  announce();
}
