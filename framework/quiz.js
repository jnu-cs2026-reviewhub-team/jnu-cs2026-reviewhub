import {esc} from './ui.js';
import {hasAnswer} from './assessment.js';

const labels = {ok:'答对', partial:'部分正确', no:'答错', draft:'未提交', done:'已答', unanswered:'未答'};
const choiceActions = {choice:'opt',multi:'multi',tf:'tf'};

export function options(q, ans, show, format) {
  const action = choiceActions[q.type];
  if (!action) return '';
  const tf = q.type === 'tf';
  const rows = tf ? ['正确','错误'] : q.opts;
  const right = tf ? [q.ans ? '1' : '0'] : [q.ans].flat();
  const selected = [ans.v].flat().map(String);
  const buttons = rows.map((text,i) => {
    const key = tf ? String(1-i) : String.fromCharCode(65+i);
    const chosen = selected.includes(key);
    const state = show ? right.includes(key) ? 'correct' : chosen ? 'wrong' : 'dimmed' : chosen ? 'sel' : '';
    const mark = state === 'correct' ? '<span class="mark ok" aria-label="正确答案">✓</span>' :
      state === 'wrong' ? '<span class="mark no" aria-label="选错">✗</span>' : '';
    return `<button class="opt ${state}" data-act="${action}" data-v="${key}" aria-pressed="${chosen}"${show ? ' aria-disabled="true"' : ''}>
      ${tf ? '' : '<span class="key">'+key+'</span>'}<span class="txt">${format(text)}</span>${mark}</button>`;
  });
  return `<div class="${tf ? 'tf-row' : 'opts'}">${buttons.join('')}</div>`;
}

export function questionHeader(q, {type, label, score, favorite, report, part}) {
  return `<div class="qhead">
    <div class="question-info">
      ${type ? `<span class="badge ${q.type}">${esc(type)}</span>` : ''}
      <span class="idx">${esc(label)}</span>
      ${score ? `<span class="idx">${score}分</span>` : ''}
    </div>
    ${part == null ? '' : `<button class="btn sm ghost" data-act="calc:whole">${part ? '看整题' : '分问练'}</button>`}
    <a class="report-link" href="${esc(report)}" target="_blank" rel="noopener" title="到GitHub反馈这道题">纠错</a>
    <button class="fav${favorite ? ' on' : ''}" data-act="fav" title="收藏（F）" aria-label="${favorite ? '取消收藏' : '收藏本题'}" aria-pressed="${favorite}">${favorite ? '★' : '☆'}</button>
  </div>`;
}

function answerState(a, exam) {
  if (a?.submitted) return exam ? 'done' : a.status === 'partial' ? 'partial' : a.ok ? 'ok' : 'no';
  return hasAnswer(a?.v) || a?.revealed ? exam ? 'done' : 'draft' : 'unanswered';
}

function countLabel(s, states, exam) {
  const count = states.filter(v => v !== 'unanswered' && v !== 'draft').length;
  return (exam ? '已答' : '已提交') + count + '/' + s.ids.length;
}

function sheet(s) {
  const exam = s.mode === 'exam' && !s.revealed;
  const states = s.ids.map(id => answerState(s.answers[id],exam));
  const shown = exam ? ['done','unanswered'] : ['ok','partial','no','draft','unanswered'].filter(k => k !== 'partial' || states.includes(k));
  const cells = states.map((state,i) => {
    const cur = i === s.idx;
    return `<button class="${state}${cur ? ' cur':''}" data-act="jump" data-i="${i}"
      aria-label="第${i+1}题，${labels[state]}"${cur ? ' aria-current="true"' : ''}>${i+1}</button>`;
  });
  return `<div class="card sheet">
    <h4><span>答题卡</span><span data-count>${countLabel(s,states,exam)}</span>
      <button class="close-sheet" aria-label="关闭答题卡">关闭</button></h4>
    <div class="sheet-grid">${cells.join('')}</div>
    <div class="legend">${shown.map(k => `<span><i class="${k}"></i>${labels[k]}</span>`).join('')}</div>
    ${!s.finished && s.mode === 'practice' ? '<button class="btn sm ghost" data-act="resetrun">从头再做</button>' : ''}
  </div>`;
}

// 查阅另一题不改变当前作答。只把当前题的提示记在本次练习里。
export function trackHints(state, save) {
  document.addEventListener('toggle', e => {
    const panel = e.target;
    if (!panel.matches('[data-hint-for][open]') || !panel.isConnected) return;
    const s = state.session, id = panel.dataset.hintFor;
    if (state.view !== 'quiz' || s.mode !== 'practice' || s.finished || s.ids[s.idx] !== id) return;
    const answer = s.answers[id] ??= {};
    if (answer.submitted || answer.revealed || answer.hinted) return;
    answer.hinted = true;
    save();
  }, true);
}

export function syncAnswer(s) {
  const exam = s.mode === 'exam';
  const state = answerState(s.answers[s.ids[s.idx]],exam);
  const button = document.querySelector('.sheet-grid .cur');
  if (button.classList.contains(state)) return;
  button.className = state + ' cur';
  button.setAttribute('aria-label','第'+(s.idx+1)+'题，'+labels[state]);
  if (exam) {
    const states = s.ids.map(id => answerState(s.answers[id],true));
    document.querySelector('.sheet [data-count]').textContent = countLabel(s,states,true);
  } else {
    const next = document.querySelector('.quiz-nav [data-act=next]');
    if (s.idx < s.ids.length-1) next.textContent = state === 'draft' ? '稍后答' : '跳过';
  }
}

export function confirmFinish(s) {
  if (s.mode === 'exam') {
    const left = s.ids.filter(id => !hasAnswer(s.answers[id]?.v)).length;
    return confirm((left ? '还有'+left+'题没答。' : '已答完全部题目。')+'现在交卷吗？');
  }
  const drafts = s.ids.filter(id => answerState(s.answers[id],false) === 'draft').length;
  return !drafts || confirm('有'+drafts+'题还没提交。保留草稿，先看成绩吗？');
}

export function forward(s, go) {
  if (s.finished || s.idx < s.ids.length-1 || confirmFinish(s)) go(1);
}

// 键盘和鼠标走同一个按钮，包含交卷确认和自评步骤。
export function quizKey(e, toast) {
  if (e.defaultPrevented || e.altKey || document.querySelector('dialog[open]')) return;
  const key = e.key.toLowerCase();
  const input = e.target;
  const modifier = e.ctrlKey || e.metaKey;
  if (modifier && key !== 'enter') return;
  const quiz = document.querySelector('.quiz-main');
  if (!quiz) return;
  let button;
  if (key === 'enter') {
    if (!modifier) {
      if (input.closest('button,summary,a,textarea,select')) return;
      if (input.hasAttribute('data-blank')) {
        const fields = [...quiz.querySelectorAll('[data-blank]')];
        const next = fields[fields.indexOf(input)+1];
        if (next) {
          e.preventDefault();
          next.focus();
          next.select();
          return;
        }
        if (quiz.querySelector('[data-act=submit]')) {
          e.preventDefault();
          toast('这是最后一空，按Ctrl+Enter提交');
          return;
        }
      }
    }
    button = quiz.querySelector('.calc-work .primary,.quiz-nav .primary');
  } else {
    if (input.matches('input,textarea,select')) return;
    const action = {arrowleft:'prev',arrowright:'next',f:'fav'}[key];
    if (action) button = quiz.querySelector('.part-picker [data-step="'+action+'"]') ||
      quiz.querySelector('[data-act="'+action+'"]');
    else if (/^[a-d1-4]$/.test(key)) {
      const index = 'abcd1234'.indexOf(key) % 4;
      button = quiz.querySelectorAll('.opt')[index];
    }
  }
  if (!button || button.getAttribute('aria-disabled') === 'true') return;
  e.preventDefault();
  button.click();
}

function actions(s, q, self, part) {
  const ans = s.answers[q.id] || {};
  const last = s.idx === s.ids.length-1;
  const exam = s.mode === 'exam' && !s.finished;
  const next = (label, main=true) => `<button class="btn ${main ? 'primary' : 'ghost'}" data-act="next">${label}</button>`;
  if (s.finished) return `<button class="btn ${last ? 'primary' : 'ghost'}" data-act="result:back">返回成绩</button>` + (last ? '' : next('下一题 →'));
  if (exam) return last ? next('交卷') : '<button class="btn ghost" data-act="finish">提前交卷</button>' + next('下一题 →');
  if (ans.submitted) return next(last ? '查看成绩' : '下一题 →');
  const skip = next(last ? '查看成绩' : hasAnswer(ans.v) || ans.revealed ? '稍后答' : '跳过',false);
  if (self && ans.revealed) return skip;
  if (part) {
    const done = part === q.parts.length && ans.checkedParts?.[part];
    return skip + `<button class="btn${done ? ' primary' : ''}" data-act="revealCalc">整题自评</button>`;
  }
  const choose = !!choiceActions[q.type];
  const act = self ? 'revealCalc' : choose ? 'confirm' : 'submit';
  return skip + `<button class="btn primary" data-act="${act}" ${choose && !hasAnswer(ans.v) ? 'disabled' : ''}>${self ? '查看答案' : '提交答案'}</button>`;
}

export function quizFrame(s, q, question, self=false, part=0) {
  const total = s.ids.length;
  const title = s.title.replace(/\s*练习模式$/,'');
  return `<div class="view"><div class="wrap"><div class="quiz-wrap">
    <main class="quiz-main">
      <div class="quiz-top">
        <button class="btn sm ghost" data-act="exit">← 退出</button>
        <span class="title">${esc(title)}</span>
        <button type="button" class="sheet-fab" data-act="sheet:jump" aria-haspopup="dialog">答题卡 <b>${s.idx+1}/${total}</b></button>
        <span class="timer" id="timer">00:00</span>
      </div>
      <div class="progress-line"><i style="width:${((s.idx+1)/total*100).toFixed(1)}%"></i></div>
      <div class="card qcard">${question}</div>
      <div class="quiz-nav">
        <button class="btn" data-act="prev" ${s.idx === 0 ? 'disabled':''}>← 上一题</button>
        ${actions(s,q,self,part)}
      </div>
    </main>
    <aside class="quiz-side">${sheet(s)}</aside>
  </div></div></div>`;
}

// 弹窗留在题目内部，交卷或换题时跟随题目一起退出。
export function openSheet(s) {
  const side = document.querySelector('.quiz-side');
  const panel = document.createElement('dialog');
  panel.className = 'quiz-sheet';
  panel.setAttribute('aria-label','答题卡');
  side.innerHTML = sheet(s);
  side.before(panel);
  panel.append(side);
  side.querySelector('.close-sheet').onclick = () => panel.close();
  panel.onclose = () => panel.replaceWith(side);
  panel.onkeydown = e => e.stopPropagation();
  panel.onclick = e => { if (e.target === panel) panel.close(); };
  panel.showModal();
  const current = side.querySelector('.cur');
  current.focus({preventScroll:true});
  current.scrollIntoView({block:'nearest'});
}
