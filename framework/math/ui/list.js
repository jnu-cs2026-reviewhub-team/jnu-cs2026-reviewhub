import { esc } from '../core/utils.js';
import { rich, figures } from '../core/format.js';
import { fmtAns } from '../core/judge.js';
import { markNav } from './nav.js';
import { app, openModal } from '../core/dom.js';
import { reportUrl } from '../core/report.js';

export function createList(course) {
  const {state} = course;
  const { store } = course.local;
  const { QMAP } = course.data;
  const { SITE, TYPES, CIRCLED } = course.config;
  const { stopTimer } = course.session;

  /* 列表视图：错题本 / 收藏夹。 */

  function answerText(q) {
    if (q.type === 'fill' && q.blanks && q.blanks.length) {
      return q.blanks.map((b, i) => '空' + (CIRCLED[i] || (i + 1)) + ' ' + ((b.a || [])[0] || '')).join('　|　');
    }
    if ((q.type === 'choice' || q.type === 'multi') && q.opts && q.opts.length) {
      const keys = Array.isArray(q.ans) ? q.ans : [q.ans];
      return keys.map(k => {
        const i = 'ABCD'.indexOf(k);
        return k + (i >= 0 && q.opts[i] != null ? '．' + q.opts[i] : '');
      }).join('；');
    }
    return fmtAns(q);
  }
  function optionsHtml(q, showAnswer = true) {
    if (!(q.type === 'choice' || q.type === 'multi') || !q.opts || !q.opts.length) return '';
    const keys = Array.isArray(q.ans) ? q.ans : [q.ans];
    return '<div class="book-opts">' + q.opts.map((o, i) => {
      const k = 'ABCD'[i];
      const ok = showAnswer && keys.includes(k);
      return `<div class="book-opt${ok ? ' ok' : ''}"><span class="key">${k}</span><span class="txt">${rich(o)}</span></div>`;
    }).join('') + '</div>';
  }

  function partButton(q) {
    return q.parts.length
      ? `<button class="btn sm ghost" data-act="lookup" data-id="${esc(q.id)}">分问查看</button>`
      : '';
  }

  // 查题不创建新练习，也不改原题的作答和得分。
  function openLookup(q, number = 1) {
    const parts = q.parts;
    const picker = parts.length ? `<div class="sp-bar">
      <button class="btn sm ghost" id="prevPart">上一问</button>
      <select id="partNumber" class="sp-select" aria-label="选择小问">
        ${parts.map((_, i) => `<option value="${i + 1}">第${i + 1}问</option>`).join('')}
      </select>
      <button class="btn sm ghost" id="nextPart">下一问</button>
    </div>` : '';
    openModal(`<div class="search-panel" id="lookup">
      <div class="sp-head"><h3>${esc(q.sourceLabel)}</h3><button class="btn sm ghost" data-act="closeModal">关闭</button></div>
      ${picker}<div class="block" id="lookupBody"></div>
    </div>`);
    const body = document.getElementById('lookupBody');
    const select = document.getElementById('partNumber');
    const prev = document.getElementById('prevPart');
    const next = document.getElementById('nextPart');
    function show(n) {
      const part = parts[n - 1];
      if (select) {
        select.value = String(n);
        prev.disabled = n === 1;
        next.disabled = n === parts.length;
      }
      body.innerHTML = `<div class="qstem">${rich(part ? part.q : q.q)}</div>
        ${figures(q.fig)}${optionsHtml(q, false)}
        <details class="answer-hint">
          <summary class="btn sm ghost">查看解答</summary>
          <div class="calc-ans">${rich(part ? part.ans : answerText(q))}</div>
          ${figures(q.answerFig, '参考图像')}
          ${q.type !== 'calc' ? '<div class="fb-exp">' + rich(q.exp) + '</div>' : ''}
        </details>`;
    }
    show(number);
    if (select) {
      select.onchange = () => show(Number(select.value));
      prev.onclick = () => show(Number(select.value) - 1);
      next.onclick = () => show(Number(select.value) + 1);
    }
    (select || document.querySelector('#lookup button')).focus();
  }

  function viewList(kind) {
    stopTimer();
    state.view = kind;
    const ids = Object.keys(kind === 'wrong' ? store.wrong : store.fav).filter(id => QMAP[id]);
    const title = kind === 'wrong' ? '错题本' : '收藏夹';
    const sub = kind === 'wrong' ? '连续2次独立答对后移出错题本' : '你在答题时点星标收藏的题目';

    const items = ids.map(id => {
      const q = QMAP[id];
      const wrongCount = store.wrong[id] || 0;
      return `
      <div class="card book-item">
        <div class="qhead" style="margin-bottom:10px">
          <span class="badge ${q.type}">${TYPES[q.type].name}</span>
          <span class="idx">${esc(q.sourceLabel)}</span>
          ${partButton(q)}
          ${(q.point || []).map((p, i) => `<span class="point-tag${i === 0 ? ' ch' : ''}">${esc(p)}</span>`).join('')}
          ${kind === 'wrong' && wrongCount ? `<span class="chip">错${wrongCount}次</span>` : ''}
        </div>
        <div class="qstem" style="font-size:15px">${rich(q.q)}</div>
        ${figures(q.fig)}
        ${optionsHtml(q)}
        ${q.code ? '<pre class="code plain">' + esc(q.code) + '</pre>' : ''}
        <div class="fb-line" style="margin-top:14px;font-size:13px;color:var(--txt-2)">
          参考答案：<b style="color:var(--green);font-family:var(--sans);white-space:pre-wrap">${rich(answerText(q))}</b>
        </div>
        ${figures(q.answerFig, '参考图像')}
        ${q.exp && q.type !== 'calc' ? `<div class="exp" style="font-size:12.5px;color:var(--dim);margin-top:8px;line-height:1.85">解析：${rich(q.exp)}</div>` : ''}
        <div class="ft">
          <button class="btn sm" data-act="practice:one" data-id="${q.id}">单题重练</button>
          <button class="btn sm ghost" data-act="${kind === 'wrong' ? 'unwrong' : 'unfav'}" data-id="${q.id}">移出${title}</button>
          ${kind === 'wrong' ? `<button class="btn sm ghost" data-act="fav" data-id="${q.id}" aria-pressed="${!!store.fav[q.id]}">${store.fav[q.id] ? '★ 已收藏' : '☆ 收藏'}</button>` : ''}
          <a class="report-link" href="${esc(reportUrl(SITE.title, q))}" target="_blank" rel="noopener">纠错</a>
        </div>
      </div>`;
    }).join('');

    app.innerHTML = `
    <div class="view">
      <div class="wrap">
        <div class="list-head">
          <h1>${title}</h1>
          <span class="chip">${ids.length}题</span>
          <div class="spacer"></div>
          ${ids.length ? `<button class="btn primary" data-act="practice:list" data-kind="${kind}">重练全部 →</button>` : ''}
          <button class="btn sm ghost" data-act="view:quickref">考前速查</button>
          <button class="btn ghost" data-act="home">返回</button>
        </div>
        <p style="color:var(--dim);font-size:13px;margin-top:8px">${sub}</p>
        <div class="book-list">
          ${ids.length ? items : `
          <div class="empty">
            <div class="ico">${kind === 'wrong' ? '✓' : '☆'}</div>
            <h3>${kind === 'wrong' ? '错题本是空的' : '还没有收藏题目'}</h3>
            <p>${kind === 'wrong' ? '去练几套题，答错的会自动出现在这里' : '答题时点右上角的☆就能收藏'}</p>
            <button class="btn primary" style="margin-top:18px" data-act="home">去题库练题</button>
          </div>`}
        </div>
      </div>
    </div>`;
    markNav(kind);
  }

  return {viewList, answerText, partButton, openLookup};
}
