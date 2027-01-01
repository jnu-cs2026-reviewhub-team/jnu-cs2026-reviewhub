import {current} from './releases.js';
import {esc} from './math/core/utils.js';
export {esc};
export const root = new URL('../', import.meta.url);
export const linkTo = path => new URL(path, root).href;

export function courseTitle({name, title}) {
  return name || title;
}

export async function readJSON(path) {
  const response = await fetch(linkTo(path));
  if (!response.ok) throw Error('找不到课程文件，请检查课程链接。');
  return response.json();
}

const icons = {
  learn: '<path d="M3 5.5c3-1.2 6-.7 9 1.3 3-2 6-2.5 9-1.3v14c-3-1.2-6-.7-9 1.3-3-2-6-2.5-9-1.3zM12 7v13"/>',
  plan: '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4m10-4v4M3 10h18M8 15l2.5 2.5L16 13"/>',
  search: '<circle cx="10" cy="10" r="6.75"/><path d="m15 15 6 6"/>',
  exam: '<path d="M8 4H5v17h14V4h-3M8 11h8m-8 4h5"/><rect x="8" y="2" width="8" height="5" rx="1"/>'
};

function shortcut([kind,label,action]) {
  return `<button type="button" ${action}><svg aria-hidden="true" viewBox="0 0 24 24" width="19" height="19"
    fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">${icons[kind]}</svg>${label}</button>`;
}

export function launch({courseId, title, summary, primary, tools='', progress='', discard='', selector='', search, shortcuts}) {
  const links = shortcuts || [
    ['learn','学习路线','data-study="learn"'],
    ['plan','复习安排','data-study="plan"'],
    ['search','搜索题目',search]
  ];
  return `<section class="rh-start" aria-label="本次学习">
    ${selector}
    <div class="rh-continue">
      <div><h1>${esc(title)}</h1>${summary ? '<p>'+esc(summary)+'</p>' : ''}</div>
      ${primary ? '<div class="rh-row">'+primary+discard+'</div>' : ''}
    </div>
    <div class="rh-actions">${links.map(shortcut).join('')}</div>
    ${tools ? '<div class="rh-tools">'+tools+'</div>' : ''}
    <div class="rh-progress">${progress}
      <a class="rh-notes-link" href="${linkTo('notes/?course='+courseId)}">课程笔记</a>
      <button data-news aria-haspopup="dialog" aria-label="查看${current}更新记录">更新记录</button>
    </div>
  </section>`;
}

export function chapterRow({title, subtitle, done, total, note, act}) {
  const progress = done ? '已练' + done + '/' + total : total + '题';
  return `<button type="button" class="rh-chapter" ${act}>
    <span><strong>${esc(title)}</strong>${subtitle ? `<span>${esc(subtitle)}</span>` : ''}</span>
    <span class="rh-meter"><span>${esc(note || progress)}</span>
      ${done ? `<progress value="${done}" max="${total}" aria-label="${progress}"></progress>` : ''}
    </span>
  </button>`;
}

export function popup(title, classes = '') {
  const el = document.createElement('dialog');
  el.className = 'rh-dialog rh-ui ' + classes;
  el.setAttribute('aria-label', title);
  el.innerHTML = `<div class="rh-dialog-head"><strong>${esc(title)}</strong>
    <button aria-label="关闭" class="rh-close" type="button">关闭</button></div>
    <div class="rh-content"></div>`;
  document.body.append(el);
  const close = () => el.close();
  el.querySelector('.rh-close').onclick = close;
  el.addEventListener('click', e => {
    if (e.target !== el) return;
    const r = el.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) close();
  });
  el.addEventListener('keydown', e => e.stopPropagation());
  el.addEventListener('close', () => el.remove(), {once: true});
  el.showModal();
  return {el, body: el.querySelector('.rh-content'), close};
}

export function recent(id) {
  try { localStorage.setItem('reviewhub.recent',id); } catch {}
}

export function isHome() {
  return !!document.querySelector('.rh-start');
}

export function readRoute() {
  const url = new URL(location.href);
  const params = url.searchParams;
  const route = Object.fromEntries(['topic','study','question'].filter(key => params.has(key)).map(key => [key, params.get(key)]));
  if (Object.keys(route).length) {
    for (const key in route) params.delete(key);
    history.replaceState(null, '', url);
  }
  return route;
}
