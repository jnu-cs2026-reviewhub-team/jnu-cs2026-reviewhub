import {current, releases, newer} from './releases.js';
import {esc, popup, linkTo} from './ui.js';
import {preview} from './progress.js';

const repo = 'https://github.com/jnu-cs2026-reviewhub-team/jnu-cs2026-reviewhub';
const prefix = 'reviewhub.notice.';
function get(key) {
  try { return localStorage.getItem(prefix+key); } catch { return null; }
}
function set(key,val) {
  if (preview) return;
  try { localStorage.setItem(prefix+key, val); } catch { /* 关闭存储时仍可手动查看。 */ }
}

export const versionButton = `<button type="button" data-news aria-haspopup="dialog">更新记录 <span>${current}</span></button>`;

function note(item) {
  const site = globalThis.REVIEWHUB_SITES.find(s => s.id === item.course);
  if (!site && !item.path) return `<li>${esc(item.text)}</li>`;
  const url = new URL(linkTo(item.path || site.href));
  new URLSearchParams(item.query).forEach((v,k) => url.searchParams.set(k,v));
  return `<li>${esc(item.text)} <a target="_top" href="${esc(url.href)}">${esc(item.link)} →</a></li>`;
}
function entry(release) {
  return `<h2>${esc(release.title)}</h2><ul>${release.items.map(note).join('')}</ul>`;
}
function disable(key,label) {
  return `<label><input type="checkbox" data-notice="${key}" ${get(key)==='off' ? 'checked' : ''}>${label}</label>`;
}
function card(title, html) {
  const panel = popup(title,'rh-notice');
  panel.body.innerHTML = html;
  panel.body.onchange = e => {
    const key = e.target.dataset.notice;
    if (key) set(key, e.target.checked ? 'off' : 'on');
  };
  panel.body.querySelector('[data-dismiss]').onclick = panel.close;
  return panel;
}

export function updates() {
  if (preview) return;
  const old = releases.slice(1).map(r => `<details><summary>${r.version}　${esc(r.title)}</summary><ul>${r.items.map(note).join('')}</ul></details>`).join('');
  card('更新记录 ' + current, `${entry(releases[0])}${old}
    ${disable('updates','不再弹出更新记录')}
    <button class="btn primary" data-dismiss>知道了</button>`);
  set('updatedAt',String(Date.now()));
  if (newer(current,get('seen'))) set('seen',current);
}

export function announce(hasWork) {
  if (preview || window !== top || location.hash || document.querySelector('dialog[open]')) return;
  const previous = get('seen');
  if (!newer(current,previous)) return;
  let returning = !!previous;
  try {
    returning ||= globalThis.REVIEWHUB_SITES.some(s => localStorage.getItem(s.id+'.v1') || localStorage.getItem('reviewhub.course.'+s.id+'.v1'));
  } catch { return; }
  set('seen',current);
  // 小修订只记入更新记录。回来续做时优先回到练习或考试。
  if (returning && !hasWork && current.endsWith('.0') && get('updates') !== 'off') updates();
}

export function afterPractice(completed, total, mode, summary) {
  if (preview || window !== top || mode !== 'practice' || completed < 5 || completed !== total) return;
  if (get('invited') || get('support') === 'off' || Date.now() - Number(get('updatedAt')) < 86400000) return;
  const invite = document.createElement('button');
  invite.type = 'button';
  invite.className = 'rh-related rh-invite';
  invite.textContent = '提建议或支持本站';
  invite.onclick = support;
  summary.after(invite);
  set('invited','yes');
}

function support() {
  const dialog = card('提建议或支持本站',`<p>发现题目有错，可以在GitHub上告诉我们是哪门课的第几题。</p>
    <div class="rh-row">
      <a class="rh-link" href="${repo}/issues/new" target="_blank" rel="noopener">反馈问题 ↗</a>
    </div>
    <p>觉得这套练习有用，也可以在项目页点一下Star支持我们。</p>
    <div class="rh-row"><a class="rh-link" href="${repo}" target="_blank" rel="noopener">打开GitHub项目页 ↗</a></div>
    ${disable('support','不再提示支持本站')}
    <button class="btn" data-dismiss>回到成绩</button>`);
  dialog.body.querySelectorAll('a').forEach(a => a.onclick = dialog.close);
}

export function bindNotices() {
  document.addEventListener('click', e => { if (e.target.closest('[data-news]')) updates(); });
}
