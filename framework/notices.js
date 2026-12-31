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

export const versionButton = `<button type="button" data-news title="查看更新记录和提醒设置">${current} 更新</button>`;

function note(item) {
  const site = globalThis.REVIEWHUB_SITES.find(s => s.id === item.course);
  if (!site) return `<li>${esc(item.text)}</li>`;
  const url = new URL(linkTo(site.href));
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
  const old = releases.slice(1).map(r => `<details><summary>${r.version}</summary>${entry(r)}</details>`).join('');
  card('更新记录 ' + current, `${entry(releases[0])}${old}
    ${disable('updates','以后不自动显示更新')}
    ${disable('support','不显示GitHub邀请')}
    <button class="btn primary" data-dismiss>知道了</button>`);
  set('updatedAt',String(Date.now()));
  if (newer(current,get('seen'))) set('seen',current);
}

export function announce() {
  if (preview || window !== top || location.hash || document.querySelector('dialog[open]')) return;
  const previous = get('seen');
  if (!newer(current,previous)) return;
  let returning = !!previous;
  try {
    returning ||= globalThis.REVIEWHUB_SITES.some(s => localStorage.getItem(s.id+'.v1') || localStorage.getItem('reviewhub.course.'+s.id+'.v1'));
  } catch { return; }
  set('seen',current);
  // 第一次打开直接选课。已有学习记录的人在新版首次返回时看一次更新。
  if (returning && get('updates') !== 'off') updates();
}

export function afterPractice(completed, total, mode, summary) {
  if (preview || window !== top || mode !== 'practice' || completed < 5 || completed !== total) return;
  if (get('invited') || get('support') === 'off' || Date.now() - Number(get('updatedAt')) < 86400000) return;
  const invite = document.createElement('button');
  invite.type = 'button';
  invite.className = 'rh-related rh-invite';
  invite.textContent = '给项目点个Star或提建议';
  invite.onclick = support;
  summary.after(invite);
  set('invited','yes');
}

function support() {
  const dialog = card('这次练习有帮助吗？',`<p>如果有帮助，欢迎去GitHub给项目点个Star。发现错题或有建议，也可以提个Issue。</p>
    <div class="rh-row">
      <a class="rh-link" href="${repo}" target="_blank" rel="noopener">去GitHub看项目 ↗</a>
      <a class="rh-link" href="${repo}/issues/new" target="_blank" rel="noopener">提交Issue ↗</a>
    </div>
    ${disable('support','以后不再显示')}
    <button class="btn" data-dismiss>回到成绩</button>`);
  dialog.body.querySelectorAll('a').forEach(a => a.onclick = dialog.close);
}

export function bindNotices() {
  document.addEventListener('click', e => { if (e.target.closest('[data-news]')) updates(); });
}
