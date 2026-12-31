import { bookView, reviewOptions } from '../../book.js';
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
  const { SITE, CIRCLED } = course.config;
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
        ${figures(q.fig)}${reviewOptions(q, rich)}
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
    app.innerHTML = bookView(kind, store, QMAP, q => ({
      source: q.sourceLabel,
      body: `<div class="qstem">${rich(q.q)}</div>
        ${figures(q.fig)}${reviewOptions(q, rich)}
        ${q.code ? '<pre class="code plain">' + esc(q.code) + '</pre>' : ''}`,
      solution: `${q.exp ? '<div class="exp">'+rich(q.exp)+'</div>' : ''}
        <div class="calc-ans">${rich(answerText(q))}</div>
        ${figures(q.answerFig, '参考图像')}`,
      extra: `${partButton(q)}<a class="report-link" href="${esc(reportUrl(SITE.title, q))}" target="_blank" rel="noopener">纠错</a>`
    }));
    markNav(kind);
  }

  return {viewList, answerText, partButton, openLookup};
}
