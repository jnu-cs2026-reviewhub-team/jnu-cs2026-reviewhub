import {quizFrame,options} from '../../quiz.js';
import { esc } from '../core/utils.js';
import { rich, figures } from '../core/format.js';
import { fmtAns, isSelfAssess } from '../core/judge.js';
import { app } from '../core/dom.js';
import { reportUrl } from '../core/report.js';

export function createQuiz(course) {
  const {state} = course;
  const { store } = course.local;
  const { SITE, TYPES, CIRCLED } = course.config;
  const { curQ, persistSession, scoreFor } = course.session;
  const { rubricScores } = course.progress;
  const { viewHome } = course.home;
  const { partButton } = course.list;

  /* 答题视图：只负责把state渲染成HTML，所有动作交给actions.js。 */

  const SYM_KEYS = ['π', '∞', '√', '≤', '≥', '≠', '±', '×', '÷', '→', '^', '_', '(', ')', '|', ';', '/'];
  function symBar() {
    return `<div class="symbar" aria-label="常用数学符号">
      ${SYM_KEYS.map(k => `<button type="button" class="sym-key" data-sym="${esc(k)}" title="插入 ${esc(k)}">${esc(k)}</button>`).join('')}
    </div>`;
  }

  function renderQuiz() {
    const s = state.session;
    if (!s) return viewHome();
    state.view = 'quiz';
    const q = curQ();
    if (!q) return viewHome();
    const ans = s.answers[q.id] || {};
    const submitted = !!ans.submitted;
    const selfAssess = isSelfAssess(q);
    const hideJudge = s.mode === 'exam' && !s.revealed;
    const showFb = !hideJudge && (submitted || s.finished);
    const showCalc = selfAssess && !hideJudge && (ans.revealed || s.revealed);

    app.innerHTML = quizFrame(s, q, `
      ${questionHead(q, s)}
      <div class="qstem">${rich(q.q)}</div>
      ${figures(q.fig)}
      ${q.code ? '<pre class="code plain">' + esc(q.code) + '</pre>' : ''}
      ${questionBody(q, ans, showFb, s)}
      ${selfAssess
        ? (showCalc ? feedbackCalc(q, ans, s) : '')
        : (showFb ? feedback(q, ans, s) : '')}
      ${showFb || showCalc ? `<button class="rh-related" data-concept="${q.id}">回看${esc(q.point[1])}的讲解</button>` : ''}
    `, selfAssess);
    persistSession();
  }

  function questionHead(q, s) {
    const fav = !!store.fav[q.id];
    const full = scoreFor(q, s);
    return `
    <div class="qhead">
      <span class="badge ${q.type}">${TYPES[q.type].name}</span>
      <span class="idx">${esc(q.sourceLabel)}</span>
      ${s.mode === 'practice' || s.revealed ? partButton(q) : ''}
      ${full ? `<span class="idx">${full}分</span>` : ''}
      ${s.mode === 'exam' && s.revealed ? '<span class="chip">解析已开放</span>' : ''}
      <a class="report-link" href="${esc(reportUrl(SITE.title, q))}" target="_blank" rel="noopener" title="到 GitHub 提交本题勘误">纠错</a>
      <button class="fav ${fav ? 'on' : ''}" data-act="fav" title="收藏（F）" aria-label="${fav ? '取消收藏' : '收藏本题'}" aria-pressed="${fav}">${fav ? '★' : '☆'}</button>
    </div>`;
  }

  function questionBody(q, ans, showFb, s) {
    const choices = options(q,ans,showFb,rich);
    if (choices) return choices;
    if (isSelfAssess(q)) {
      const revealed = s.revealed || (s.mode === 'practice' && ans.revealed);
      const practice = s.mode === 'practice' && !revealed;
      return `<div style="margin-top:18px">
        <textarea class="mono-input" id="calcDraft" rows="4" placeholder="${esc(SITE.placeholders.calc)}" ${revealed ? 'disabled' : ''} spellcheck="false">${esc(ans.v || '')}</textarea>
        ${practice && q.type === 'calc' && q.exp ? `<details class="answer-hint">
          <summary class="btn sm ghost">看思路</summary>
          <div class="fb-exp">${rich(q.exp)}</div>
        </details>` : ''}
        ${!revealed && s.mode === 'exam' ? '<div class="pending">交卷后对照答案自评</div>' : ''}
      </div>`;
    }
    if (q.type === 'fill') {
      const sym = showFb ? '' : symBar();
      if (q.blanks && q.blanks.length) {
        const parts = ans.parts || [];
        return `<div class="blanks">
          ${q.blanks.map((b, i) => `
            <div class="blank-item">
              <span class="bk">空${CIRCLED[i] || (i + 1)}</span>
              <input class="mono-input" data-blank="${i}" placeholder="第${i + 1}处答案" value="${esc((ans.v && ans.v[i]) || '')}" ${showFb ? 'disabled' : ''} autocomplete="off" spellcheck="false">
              ${showFb ? `<span class="mark ${parts[i] ? 'ok' : 'no'}">${parts[i] ? '✓' : '✗'}</span>` : ''}
            </div>`).join('')}
        </div>
        ${sym}`;
      }
      return `<div class="answer-row">
        <input class="mono-input" id="ansInput" placeholder="${esc(SITE.placeholders.fill)}" value="${esc(ans.v || '')}" ${showFb ? 'disabled' : ''} autocomplete="off" spellcheck="false">
      </div>${sym}`;
    }
    if (q.type === 'text') {
      return `<div style="margin-top:18px">
        <textarea class="mono-input" id="ansInput" rows="4" placeholder="${esc(SITE.placeholders.text)}" ${showFb ? 'disabled' : ''} spellcheck="false">${esc(ans.v || '')}</textarea>
      </div>`;
    }
    return '';
  }

  function feedback(q, ans, s) {
    const ok = ans.ok;
    let ansHtml = '';
    if (q.type === 'choice' || q.type === 'tf' || q.type === 'multi') {
      ansHtml = '<div class="fb-line">正确答案：<b>' + esc(fmtAns(q)) + '</b></div>';
      if (q.type === 'choice') {
        const idx = 'ABCD'.indexOf(q.ans);
        if (idx >= 0) ansHtml += '<div class="fb-line" style="font-size:13px;color:var(--dim)">选项内容：' + rich(q.opts[idx]) + '</div>';
      }
    } else if (q.type === 'fill') {
      if (q.blanks && q.blanks.length) {
        ansHtml = '<div class="fb-line">参考答案：</div><pre>' + esc(q.blanks.map((b, i) =>
          '空' + (CIRCLED[i] || (i + 1)) + '  ' + ((b.a || [])[0] || '')
        ).join('\n')) + '</pre>';
      } else {
        ansHtml = '<div class="fb-line">正确答案：<b>' + rich(fmtAns(q)) + '</b></div>';
      }
    } else if (q.type === 'text') {
      ansHtml = '<div class="fb-line">参考答案：</div><pre>' + rich(fmtAns(q)) + '</pre>';
    }
    const canOverride = !ok && ans.submitted && !ans.prev && (q.type === 'fill' || q.type === 'text');
    const head = !ans.submitted ? '未提交' : ok ? '✓ 回答正确' : '✗ 回答错误';
    return `<div class="fb ${!ans.submitted ? '' : ok ? 'ok' : 'no'}">
      <div class="fb-head">${head}${ans.prev ? '<span class="fb-tag">上次作答</span>' : ''}</div>
      ${ansHtml}
      ${q.exp ? '<div class="fb-exp"><b style="color:var(--txt)">解析　</b>' + rich(q.exp) + '</div>' : ''}
      <div class="fb-actions">
        ${canOverride ? '<button class="btn sm ghost" data-act="override">我的写法也正确，记为答对</button>' : ''}
        ${!s.finished && s.mode === 'practice' ? '<button class="btn sm ghost" data-act="redo">重做本题</button>' : ''}
      </div>
    </div>`;
  }

  function feedbackCalc(q, ans, s) {
    const full = scoreFor(q, s);
    const list = Array.isArray(q.rubric) ? q.rubric : [];
    const pts = rubricScores(q, full);
    const status = ans.status || '';
    const assessed = !!ans.submitted && !!status;
    const items = list.map((_, i) => !!(ans.items && ans.items[i]));
    const got = assessed ? (Number(ans.score) || 0)
      : list.reduce((sum, r, i) => sum + (items[i] ? (pts[i] || 0) : 0), 0);
    const cls = assessed ? (status === 'ok' ? 'ok' : status === 'partial' ? 'partial' : 'no') : '';
    const head = assessed
      ? (status === 'ok' ? '✓ 已记为完全正确' : status === 'partial' ? '◐ 部分正确' : '✗ 没答对')
      : (list.length ? '参考答案与评分标准' : '参考答案与自评');
    const statusText = status === 'ok' ? '完全正确' : status === 'partial' ? '部分正确' : '没答对';
    const ansText = fmtAns(q);
    const rubricRows = list.map((r, i) => `
          <li class="rubric-row${items[i] ? ' on' : ''}">
            <button type="button" class="rubric-dot${items[i] ? ' on' : ''}" data-act="calc:item" data-i="${i}" aria-pressed="${items[i]}" aria-label="第${i + 1}条评分标准${items[i] ? '已得分' : '未得分'}">${items[i] ? '✓' : ''}</button>
            <span class="rubric-text">${rich(r && r.text || '')}</span>
            <span class="rubric-score">${esc(String(pts[i] || 0))}分</span>
          </li>`).join('');
    const body = list.length
      ? `<div class="rubric">
          <div class="rubric-title">评分标准（本题满分${full}分）<span class="rubric-tip">对照步骤勾选得分项，自动累计</span></div>
          <ul class="rubric-list">${rubricRows}</ul>
        </div>
        <div class="calc-score">本题得分：<b>${got}</b> / ${full} 分${assessed ? `（${statusText}）` : ''}</div>
        <div class="fb-actions calc-assess">
          <button class="btn sm ${status === 'ok' ? 'primary' : ''}" data-act="calc:all" data-v="ok">全部得分（${full}分）</button>
          <button class="btn sm ${status === 'no' ? 'primary' : ''}" data-act="calc:all" data-v="no">都没做到（0分）</button>
        </div>`
      : `<div class="fb-actions calc-assess">
          <button class="btn sm ${status === 'ok' ? 'primary' : ''}" data-act="calc:all" data-v="ok">完全正确（${full}分）</button>
          <button class="btn sm ${status === 'no' ? 'primary' : ''}" data-act="calc:all" data-v="no">没答对（0分）</button>
        </div>`;
    return `<div class="fb calc-fb ${cls}">
      <div class="fb-head">${head}</div>
      ${ansText ? `<div class="fb-line">参考答案：</div><div class="calc-ans">${rich(ansText)}</div>` : ''}
      ${figures(q.answerFig, '参考图像')}
      ${q.exp && q.type === 'fill' ? '<div class="fb-exp"><b style="color:var(--txt)">解析　</b>' + rich(q.exp) + '</div>' : ''}
      ${body}
      ${!s.finished && s.mode === 'practice' ? '<div class="fb-actions"><button class="btn sm ghost" data-act="redo">重做本题</button></div>' : ''}
    </div>`;
  }


  return {renderQuiz, questionHead, questionBody, feedback};
}
