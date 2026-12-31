import {quizFrame,options} from '../../../../../../../framework/quiz.js';
/* 答题视图：只负责把 state 渲染成 HTML，所有动作交给 actions.js。 */
import { state } from '../core/state.js';
import { store } from '../core/store.js';
import { TYPES, CIRCLED } from '../config.js';
import { esc , reportUrl } from '../core/utils.js';
import { codeBlock } from '../core/highlight.js';
import { solution } from './review.js';
import { curQ, persistSession } from '../domain/session.js';
import { app } from '../core/dom.js';
import { viewHome } from './home.js';

function renderQuiz(){
  const s = state.session;
  if(!s) return viewHome();
  state.view = 'quiz';
  const q = curQ();
  const ans = s.answers[q.id] || {};
  const submitted = !!ans.submitted;
  const showFb = s.finished || (submitted && s.mode==='practice');

  app.innerHTML = quizFrame(s, q, `
    ${questionHead(q, s)}
    <div class="qstem">${esc(q.q)}</div>
    ${q.code ? codeBlock(q.code, q.type==='codefill') : ''}
    ${questionBody(q, ans, showFb, s)}
    ${showFb ? feedback(q, ans, s) : ''}
    ${showFb ? `<button class="rh-related" data-concept="${q.id}">回看${esc(q.point[0])}的讲解</button>` : ''}
  `);
  persistSession();
}

function questionHead(q, s){
  const fav = !!store.fav[q.id];
  return `
  <div class="qhead">
    <span class="badge ${q.type}">${TYPES[q.type].name}</span>
    <span class="idx">${q.setLabel}第${q.num}题</span>
    ${s.mode==='exam' && s.revealed ? '<span class="chip">解析已开放</span>':''}
    <a class="report-link" href="${esc(reportUrl('C语言期末刷题站', q))}" target="_blank" rel="noopener" title="到 GitHub 提交本题勘误">纠错</a>
    <button class="fav ${fav?'on':''}" data-act="fav" title="收藏（F）" aria-label="${fav?'取消收藏':'收藏本题'}" aria-pressed="${fav}">${fav?'★':'☆'}</button>
  </div>`;
}

function questionBody(q, ans, showFb, s){
  const choices = options(q,ans,showFb,esc);
  if (choices) return choices;
  if(q.type==='fill'){
    return `<div class="answer-row">
      <input class="mono-input" id="ansInput" placeholder="输入答案" autocapitalize="off" value="${esc(ans.v||'')}" ${showFb?'disabled':''} autocomplete="off" spellcheck="false">
    </div>`;
  }
  if(q.type==='output'){
    return `<div style="margin-top:18px">
      <textarea class="mono-input" id="ansInput" autocapitalize="off" rows="4" placeholder="写出程序输出，保留大小写和换行" ${showFb?'disabled':''} spellcheck="false">${esc(ans.v||'')}</textarea>
    </div>`;
  }
  if(q.type==='codefill'){
    const parts = ans.parts || [];
    return `<div class="blanks">
      ${q.blanks.map((b,i)=>`
        <div class="blank-item">
          <span class="bk">空${CIRCLED[i]||(i+1)}</span>
          <input class="mono-input" autocapitalize="off" data-blank="${i}" placeholder="第${i+1}处应填的代码" value="${esc((ans.v&&ans.v[i])||'')}" ${showFb?'disabled':''} autocomplete="off" spellcheck="false">
          ${showFb && ans.submitted?`<span class="mark ${parts[i]?'ok':'no'}">${parts[i]?'✓':'✗'}</span>`:''}
        </div>`).join('')}
    </div>`;
  }
  return '';
}

function feedback(q, ans, s){
  const skipped = !ans.submitted;
  const canOverride = !skipped && !ans.prev && !ans.ok && ['output','codefill','fill'].includes(q.type);
  const label = skipped ? '未提交' : ans.corrected ? '已改为答对' : ans.ok ? '✓ 回答正确' : '✗ 回答错误';
  return `<div class="fb ${skipped ? '' : ans.ok ? 'ok' : 'no'}">
    <div class="fb-head">${ans.prev?'上次练习　':''}${label}</div>
    ${pointLine(q)}
    ${q.type === 'choice' || q.type === 'tf' ? '' : '<div class="fb-line">参考答案　'+solution(q)+'</div>'}
    <div class="fb-exp">${esc(q.exp)}</div>
    <div class="fb-actions">
      ${canOverride?'<button class="btn sm ghost" data-act="override">我的写法也正确，记为答对</button>':''}
      ${!s.finished?'<button class="btn sm ghost" data-act="redo">重做本题</button>':''}
    </div>
  </div>`;
}


function pointLine(q){
  const pts = q.point || [];
  if(!pts.length) return '';
  return `<div class="fb-point">考点：${esc(pts.join(' / '))}</div>`;
}

export { renderQuiz, questionHead, questionBody, feedback, pointLine };
