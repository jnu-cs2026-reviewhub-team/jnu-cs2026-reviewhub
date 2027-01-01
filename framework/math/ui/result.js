import { quizResults } from '../../results.js';
import { esc } from '../core/utils.js';
import { rich, figures } from '../core/format.js';
import { fmtAns, isSelfAssess } from '../core/judge.js';
import { markNav } from './nav.js';
import { app } from '../core/dom.js';
import { readParts } from './parts.js';
import { draftAt, draftText } from '../domain/parts.js';
import { reportUrl } from '../core/report.js';

export function createResult(course) {
  const {state} = course;
  const { QMAP } = course.data;
  const { SITE } = course.config;
  const { hasInput, sessionElapsed, startSession } = course.session;
  const { pointStatsFor } = course.points;
  const { viewHome } = course.home;

  /* 结果视图：结算页、考点正确率与错题回看。 */

  function choiceText(q, key) {
    return esc(key) + '　' + rich(q.opts['ABCD'.indexOf(key)]);
  }

  function reviewAnswers(q, value, part) {
    const selected = !hasInput(value) ? '' : q.type === 'choice' ? choiceText(q, value)
      : q.type === 'tf' ? (String(value) === '1' ? '正确' : '错误')
      : q.parts.length ? esc(draftText(value)) : esc(Array.isArray(value) ? value.join(' / ') : value);
    const correct = q.type === 'choice' ? choiceText(q, q.ans) : rich(part ? part.ans : fmtAns(q));
    const mine = !hasInput(value) ? '' : isSelfAssess(q)
      ? `<div class="rh-mine draft">你的草稿　${selected}</div>`
      : `<div class="rh-mine">你的答案　${selected}</div>`;
    return `${mine}<div class="ans"><b>参考答案</b><div class="ans-body">${correct}</div></div>`;
  }

  function breakdown(s) {
    const points = pointStatsFor(s);
    if (!points.length) return '';
    const pct = n => n == null ? '—' : Math.round(n * 100) + '%';
    return `<details class="rh-breakdown">
      <summary>各考点得分</summary>
      ${points.sort((a,b) => (b.maxScore-b.score) - (a.maxScore-a.score)).map(p => `<div>
        <strong>${esc(p.name)}</strong>
        <span>${p.score}/${p.maxScore}分　得分率${pct(p.rate)}</span>
        <span>${esc(p.chapter)}</span>
        <span>共${p.total}题　全对${p.ok}　部分正确${p.partial}　答错${p.no}　已评正确率${pct(p.acc)}</span>
      </div>`).join('')}
    </details>`;
  }

  function viewResult(note) {
    state.view = 'result';
    const r = state.lastResult;
    if (!r) return viewHome();
    const s = r.session;
    quizResults(app,r,{
      note, elapsed:r.elapsed ?? Math.round(sessionElapsed(s)),
      pool:QMAP, store:course.local.store, start:startSession, breakdown:breakdown(s),
      review:(q,i) => ({
        label:[q.sourceLabel,...q.point.slice(1)].join('　'),
        content:'<div data-answers></div>',
        tools:`<button class="btn sm" data-act="result:review" data-i="${i}">${q.parts.length ? '回到整题评分' : '查看第'+(i+1)+'题作答'}</button>
          <a class="report-link" href="${esc(reportUrl(SITE.title, q))}" target="_blank" rel="noopener">纠错</a>`
      }),
      onRender(card,q) {
        const a = s.answers[q.id];
        readParts(card.querySelector('[data-answers]'),q,a.part || 1,(part,n) => `
          <div class="qstem">${rich(part.q)}</div>
          ${figures(q.fig)}
          ${reviewAnswers(q,n ? draftAt(a,n) : a.v,n ? part : null)}
          ${figures(q.answerFig, '参考图像')}
          ${!n && q.exp ? '<div class="exp">'+rich(q.exp)+'</div>' : ''}`);
      }
    });
    markNav('');
  }

  return {viewResult};
}
