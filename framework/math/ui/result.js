import { afterPractice } from '../../notices.js';
import { esc, mmss } from '../core/utils.js';
import { rich, figures } from '../core/format.js';
import { fmtAns } from '../core/judge.js';
import { markNav } from './nav.js';
import { app } from '../core/dom.js';
import { reportUrl } from '../core/report.js';

export function createResult(course) {
  const {state} = course;
  const { QMAP } = course.data;
  const { SITE, TYPES } = course.config;
  const { hasInput, sessionElapsed } = course.session;
  const { pointStatsFor } = course.points;
  const { partButton } = course.list;
  const { viewHome } = course.home;

  /* 结果视图：结算页、考点正确率与错题回看。 */

  function choiceText(q, key) {
    return esc(key) + '　' + rich(q.opts['ABCD'.indexOf(key)]);
  }

  function reviewAnswers(q, value) {
    const selected = q.type === 'choice' ? choiceText(q, value)
      : q.type === 'tf' ? (String(value) === '1' ? '正确' : '错误')
      : esc(Array.isArray(value) ? value.join(' / ') : value);
    const correct = q.type === 'choice' ? choiceText(q, q.ans) : rich(fmtAns(q));
    const mine = hasInput(value) ? `<div class="q">你的答案　${selected}</div>` : '';
    return `${mine}<div class="ans"><b>参考答案</b><div class="ans-body">${correct}</div></div>`;
  }

  function pctText(v) {
    return v == null ? '—' : Math.round(v * 100) + '%';
  }

  function viewResult(note) {
    state.view = 'result';
    const r = state.lastResult;
    if (!r) return viewHome();
    const s = r.session;
    const total = Number(r.totalScore) || Number(r.maxScore) || 0;
    const pct = total ? Math.round(r.score / total * 100) : 0;
    const circ = 2 * Math.PI * 72;
    const dash = circ * (1 - pct / 100);
    const used = r.elapsed != null ? r.elapsed : Math.round(sessionElapsed(s));
    const wrongItems = s.ids.map(id => QMAP[id]).filter(q => {
      const a = s.answers[q.id];
      return a && a.submitted && !a.ok;
    });
    const unanswered = s.ids.filter(id => {
      const a = s.answers[id];
      return !a || !a.submitted;
    });
    const pendingCalc = r.pendingCalc;
    const skipped = unanswered.length - pendingCalc;
    const ps = pointStatsFor(s);
    const word = pendingCalc ? `还有${pendingCalc}题待自评` : skipped ? `还有${skipped}题未提交`
      : wrongItems.length ? `有${wrongItems.length}题没拿满分` : '全部答对';

    const pointTable = ps.length ? `
        <section class="block">
          <div class="sec-head"><div><h2>各考点正确率</h2><p>正确率按已评题数计算，得分率按该考点在卷面总分计算</p></div></div>
          <div class="card table-card">
            <table class="analysis-table">
              <thead><tr><th>考点</th><th>题数</th><th>完全正确</th><th>部分正确</th><th>没答对</th><th>正确率</th><th>得分率</th></tr></thead>
              <tbody>
                ${ps.map(p => `
                <tr>
                  <td><span class="point-name">${esc(p.name)}</span><span class="point-ch">${esc(p.chapter)}</span></td>
                  <td>${p.total}</td>
                  <td>${p.ok}</td>
                  <td>${p.partial}</td>
                  <td>${p.no}</td>
                  <td>${pctText(p.acc)}</td>
                  <td>${pctText(p.rate)}</td>
                </tr>`).join('')}
              </tbody>
            </table>
          </div>
        </section>` : '';

    app.innerHTML = `
    <div class="view">
      <div class="wrap">
        <div class="card result-head">
          <div class="result-ring">
            <svg width="170" height="170" viewBox="0 0 170 170">
              <defs>
                <linearGradient id="g2" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stop-color="#3EE9FF"/><stop offset="55%" stop-color="#8FB4FF"/><stop offset="100%" stop-color="#A08CFF"/>
                </linearGradient>
              </defs>
              <circle cx="85" cy="85" r="72" fill="none" stroke="var(--line)" stroke-width="11"/>
              <circle cx="85" cy="85" r="72" fill="none" stroke="url(#g2)" stroke-width="11" stroke-linecap="round"
                stroke-dasharray="${circ.toFixed(1)}" stroke-dashoffset="${dash.toFixed(1)}"
                transform="rotate(-90 85 85)"/>
            </svg>
            <div class="txt"><b>${pct}<span>%</span></b><small>得分率</small></div>
          </div>
          <div class="result-info">
            <h2>${word}</h2>
            <p>${esc(s.title)}　${note ? esc(note) + '　' : ''}用时${mmss(used)}</p>
            <div class="result-kpis">
              <div class="kpi"><b>${r.score}/${total}</b><span>得分 / 满分</span></div>
              <div class="kpi"><b style="color:var(--green)">${r.ok}</b><span>完全正确</span></div>
              <div class="kpi"><b style="color:var(--amber)">${r.partial}</b><span>部分正确</span></div>
              <div class="kpi"><b style="color:var(--red)">${r.no}</b><span>没答对</span></div>
              <div class="kpi"><b>${unanswered.length}</b><span>未作答 / 未评</span></div>
              <div class="kpi"><b>${r.answered}/${r.total}</b><span>完成度</span></div>
            </div>
            <div class="hero-actions" style="margin-top:22px">
              ${pendingCalc ? '<button class="btn primary" data-act="result:pending">去自评</button>' : ''}
              <button class="btn ${pendingCalc ? '' : 'primary'}" data-act="result:review">逐题看解析</button>
              ${wrongItems.length ? `<button class="btn" data-act="result:retrywrong">只重练错题（${wrongItems.length}）</button>` : ''}
              ${skipped ? `<button class="btn" data-act="result:skipped">补做未提交的题（${skipped}）</button>` : ''}
              <button class="btn ghost" data-act="copySyncLink">复制同步链接</button>
              <button class="btn ghost" data-act="home">返回题库</button>
            </div>
          </div>
        </div>

        ${pointTable}

        ${wrongItems.length ? `
        <section class="block">
          <div class="sec-head"><div><h2>需要回看的题（${wrongItems.length}）</h2><p>连续2次独立答对后移出错题本</p></div></div>
          <div class="review-list">
            ${wrongItems.map(q => `
              <div class="review-item">
                <div class="rh">
                  <span class="badge ${q.type}">${TYPES[q.type].name}</span>
                  <span class="rh-idx">${esc(q.sourceLabel)}</span>
                  ${partButton(q)}
                  ${(q.point || []).map((p, i) => `<span class="point-tag${i === 0 ? ' ch' : ''}">${esc(p)}</span>`).join('')}
                  <a class="report-link" href="${esc(reportUrl(SITE.title, q))}" target="_blank" rel="noopener">纠错</a>
                </div>
                <div class="q">${rich(q.q)}</div>
                ${figures(q.fig)}
                ${reviewAnswers(q, s.answers[q.id].v)}
                ${figures(q.answerFig, '参考图像')}
                ${q.exp && q.type !== 'calc' ? `<div class="exp">${rich(q.exp)}</div>` : ''}
              </div>`).join('')}
          </div>
        </section>` : ''}
      </div>
    </div>`;
    markNav('');
    afterPractice(s.ids.filter(id => s.answers[id]?.submitted && !s.answers[id].prev).length, s.ids.length, s.mode, app.querySelector('.result-head'));
  }

  return {viewResult};
}
