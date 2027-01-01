import { mountBook, reviewOptions } from '../../book.js';
import { readParts } from './parts.js';
import { requestedPart } from '../../search.js';
import { esc } from '../core/utils.js';
import { rich, figures } from '../core/format.js';
import { fmtAns } from '../core/judge.js';
import { markNav } from './nav.js';
import { app, openModal } from '../core/dom.js';
import { reportUrl } from '../core/report.js';

export function createList(course) {
  const {state} = course;
  const { store, persist } = course.local;
  const { QMAP } = course.data;
  const { SITE, CIRCLED } = course.config;
  const { stopTimer, startSession } = course.session;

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

  function question(q, text) {
    return `<div class="qstem">${rich(text)}</div>
      ${figures(q.fig)}${reviewOptions(q, rich)}
      ${q.code ? '<pre class="code plain">'+esc(q.code)+'</pre>' : ''}`;
  }

  function openLookup(q, number = 1) {
    openModal(`<div class="search-panel" id="lookup">
      <div class="sp-head"><h3>${esc(q.sourceLabel)}</h3><button class="btn sm ghost" data-act="closeModal">关闭</button></div>
      <div id="lookupBody"></div>
    </div>`);
    const host = document.getElementById('lookupBody');
    readParts(host,q,number,(part,n) => `${question(q,part.q)}
      <details class="answer-hint" data-hint-for="${esc(q.id)}">
        <summary class="btn sm ghost">查看解答</summary>
        <div class="calc-ans">${rich(n ? part.ans : answerText(q))}</div>
        ${figures(q.answerFig, '参考图像')}
        ${q.type !== 'calc' ? '<div class="fb-exp">' + rich(q.exp) + '</div>' : ''}
      </details>`);
    (host.querySelector('select') || document.querySelector('#lookup button')).focus();
  }

  function viewList(kind) {
    stopTimer();
    state.view = kind;
    app.innerHTML = '<div class="view"><div class="wrap"></div></div>';
    mountBook(app.querySelector('.wrap'), {
      kind, store, persist, questions:Object.values(QMAP), home:'data-act="home"',
      source:q => q.sourceLabel,
      body:q => q.parts.length ? '<div data-parts></div>' : question(q,q.q),
      onRender(list,query) {
        const requested = requestedPart(query);
        for (const host of list.querySelectorAll('[data-parts]')) {
          const item = host.closest('.book-item');
          const q = QMAP[item.dataset.id];
          readParts(host,q,q.parts[requested-1] ? requested : 1,part => {
            item.querySelector('.rh-review').open = false;
            item.querySelector('.rh-solution').replaceChildren();
            return question(q,part.q);
          });
        }
      },
      solution(q,item) {
        const n = Number(item.querySelector('.part-picker select')?.value);
        return `<div class="rh-source">${esc(q.point.join('　'))}</div>
          ${!n && q.exp ? '<div class="exp">'+rich(q.exp)+'</div>' : ''}
          <div class="calc-ans">${rich(n ? q.parts[n-1].ans : answerText(q))}</div>
          ${figures(q.answerFig, '参考图像')}
          <a class="report-link" href="${esc(reportUrl(SITE.title, q))}" target="_blank" rel="noopener">纠错</a>`;
      },
      start(ids,title,item) {
        const picker = item?.querySelector('.part-picker select');
        startSession({ids,title,mode:'practice',fresh:true,part:picker && Number(picker.value)});
      }
    });
    markNav(kind);
  }

  return {viewList, answerText, openLookup};
}
