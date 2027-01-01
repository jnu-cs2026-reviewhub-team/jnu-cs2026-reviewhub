import {quizFrame,options,questionHeader} from '../../quiz.js';
import { esc } from '../core/utils.js';
import { rich, figures } from '../core/format.js';
import { fmtAns, isSelfAssess } from '../core/judge.js';
import { app } from '../core/dom.js';
import { partPicker } from './parts.js';
import { partNumber, draftAt } from '../domain/parts.js';
import { reportUrl } from '../core/report.js';

export function createQuiz(course) {
  const {state} = course;
  const { store } = course.local;
  const { SITE, TYPES, CIRCLED } = course.config;
  const { curQ, persistSession, scoreFor } = course.session;
  const { rubricScores, credit } = course.progress;
  const { viewHome } = course.home;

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

    const part = partNumber(q,ans,s);
    app.innerHTML = quizFrame(s, q, `
      ${questionHead(q, s, part)}
      ${part ? partPicker(q,part,ans) : ''}
      <div class="qstem">${rich(part ? q.parts[part-1].q : q.q)}</div>
      ${figures(q.fig)}
      ${q.code ? '<pre class="code plain">' + esc(q.code) + '</pre>' : ''}
      ${questionBody(q, ans, showFb, s)}
      ${selfAssess
        ? (showCalc ? feedbackCalc(q, ans, s) : '')
        : (showFb ? feedback(q, ans, s) : '')}
      ${showFb || showCalc ? `<button class="rh-related" data-concept="${q.id}">回看${esc(q.point[1])}的讲解</button>` : ''}
    `, selfAssess, part);
    persistSession();
  }

  function questionHead(q, s, part) {
    const split = q.parts.length && (s.mode === 'practice' || s.revealed);
    return questionHeader(q, {
      type:split ? '' : TYPES[q.type].name, label:q.sourceLabel, score:scoreFor(q,s),
      favorite:!!store.fav[q.id], report:reportUrl(SITE.title,q), part:split ? part : null
    });
  }

  function questionBody(q, ans, showFb, s) {
    const choices = options(q,ans,showFb,rich);
    if (choices) return choices;
    if (isSelfAssess(q)) {
      const revealed = s.revealed || (s.mode === 'practice' && ans.revealed);
      const practice = s.mode === 'practice' && !revealed;
      const n = partNumber(q,ans,s);
      const draft = draftAt(ans,n);
      const label = n ? '第'+n+'问草稿' : '整题草稿';
      const checked = n && ans.checkedParts?.[n];
      const field = revealed && !draft ? '' : `<textarea class="mono-input" id="calcDraft" rows="${n ? 3 : 4}"
        aria-label="${label}" placeholder="${q.parts.length ? label : esc(SITE.placeholders.calc)}" ${revealed ? 'readonly' : ''} spellcheck="false">${esc(draft)}</textarea>`;
      return `<div class="calc-work">
        ${field}
        ${practice && n ? `<div class="fb-actions">
          ${checked && n < q.parts.length ? `<button class="btn sm primary" data-act="calc:part" data-part="${n+1}">下一问 →</button>` : ''}
          <button class="btn sm${checked ? ' ghost' : ' primary'}" data-act="calc:check">
            ${checked ? '收起本问解答' : '核对第'+n+'问'}</button>
        </div>${checked ? `<div class="calc-ans">${rich(q.parts[n-1].ans)}</div>` : ''}` : ''}
        ${practice && q.type === 'calc' && q.exp ? `<details class="answer-hint" data-hint-for="${esc(q.id)}">
          <summary class="btn sm ghost">${n ? '整题思路' : '看思路'}</summary>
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
    const cls = assessed ? status : '';
    const part = partNumber(q,ans,s);
    const ansText = part ? q.parts[part-1].ans : fmtAns(q);
    const rubricRows = list.map((r,i) => {
      const max = pts[i], score = credit(ans.items?.[i],max);
      const checked = score > 0, partial = checked && score < max;
      const value = max > 1 ? `<select data-credit="${i}" aria-label="第${i+1}项得分，满分${max}分">
        ${Array.from({length:max+1},(_,k) => `<option value="${k}" ${k===score?'selected':''}>${k}/${max}分</option>`).join('')}
      </select>` : `<span class="rubric-score">${max}分</span>`;
      return `<li><button type="button" class="rubric-row${checked ? ' on' : ''}" data-act="calc:item" data-i="${i}" aria-pressed="${partial ? 'mixed' : checked}">
        <span class="rubric-dot${checked ? ' on' : ''}" aria-hidden="true">${partial ? '−' : checked ? '✓' : ''}</span>
        <span class="rubric-text">${rich(r.text)}</span>
      </button>${value}</li>`;
    }).join('');
    const total = `<div class="calc-score" role="status">${assessed ? '已得'+ans.score+'/'+full+'分' : '满分'+full+'分'}</div>`;
    const body = list.length
      ? `<div class="rubric">
          <div class="rubric-title">${part ? '整题自评' : '按步骤自评'}${total}</div>
          <ul class="rubric-list">${rubricRows}</ul>
        </div>
        <div class="fb-actions calc-assess">
          <button class="btn sm ${status === 'ok' ? 'primary' : ''}" data-act="calc:all" data-v="ok">全部得分（${full}分）</button>
          <button class="btn sm ${status === 'no' ? 'primary' : ''}" data-act="calc:all" data-v="no">都没做到（0分）</button>
        </div>`
      : `<div class="fb-actions calc-assess">
          <button class="btn sm ${status === 'ok' ? 'primary' : ''}" data-act="calc:all" data-v="ok">完全正确（${full}分）</button>
          <button class="btn sm ${status === 'no' ? 'primary' : ''}" data-act="calc:all" data-v="no">没答对（0分）</button>
        </div>`;
    return `<div class="fb calc-fb ${cls}">
      ${list.length ? '' : total}
      ${ansText ? `<div class="fb-line">${part ? '第'+part+'问解答' : '参考答案'}</div><div class="calc-ans">${rich(ansText)}</div>` : ''}
      ${figures(q.answerFig, '参考图像')}
      ${q.exp && q.type === 'fill' ? '<div class="fb-exp"><b style="color:var(--txt)">解析　</b>' + rich(q.exp) + '</div>' : ''}
      ${body}
      ${!s.finished && s.mode === 'practice' ? '<div class="fb-actions"><button class="btn sm ghost" data-act="redo">重做本题</button></div>' : ''}
    </div>`;
  }


  return {renderQuiz, questionHead, questionBody, feedback};
}
