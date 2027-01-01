import {esc} from './ui.js';
import {mountResults} from './results.js';

// 计导和区域国别保留各自的存档格式。换组时只带回尚未提交的答案。
export function saveDrafts(store, previous) {
  const drafts = store.drafts ??= {};
  for (const id of previous.ids || previous.list) {
    delete drafts[id];
    if (previous.submitted[id]) continue;
    const sel = previous.sel[id], text = previous.drafts?.[id];
    if (sel || text || previous.revealed?.[id]) {
      drafts[id] = {sel, text, revealed:previous.revealed?.[id], rubric:previous.rubric?.[id]};
    }
  }
}

export function restoreWork(store, previous, session, ids) {
  if (previous) saveDrafts(store, previous);
  const drafts = store.drafts ??= {};
  for (const id of ids) {
    const saved = drafts[id];
    if (!saved) continue;
    if (saved.sel) session.sel[id] = saved.sel;
    if (saved.text) session.drafts[id] = saved.text;
    if (saved.revealed) session.revealed[id] = true;
    if (saved.rubric) session.rubric[id] = saved.rubric;
    delete drafts[id];
  }
}

export function practiceResults(app, {session, store, pool, map, judge, back, review, start}) {
  const ids = session.ids || session.list;
  const wrong = [], skipped = [];
  let right = 0, full = 0, cases = 0;
  for (const id of ids) {
    if (!session.submitted[id]) { skipped.push(id); continue; }
    const q = map[id];
    const mark = judge(q);
    if (mark === 'case') cases++;
    else if (mark === 'full') full++;
    else if (mark === 'ok') right++;
    else wrong.push(q);
  }
  const completed = ids.length - skipped.length;
  app.innerHTML = '<main class="wrap"></main>';
  const root = mountResults(app.firstElementChild,{
    session, ids, wrong, store, pool, completed, start, review,
    title:session.title,
    heading:'已提交'+completed+'/'+ids.length+'题',
    counts:[right && '客观题答对'+right+'题',full && '主观题满分'+full+'题',cases && '案例已答'+cases+'题',
      wrong.length && '未全对'+wrong.length+'题',skipped.length && '未提交'+skipped.length+'题'],
    actions:[wrong.length && ['retry-wrong','重练'+wrong.length+'道错题'],
      skipped.length && ['retry-skipped','补做'+skipped.length+'题'],['restart-session','再练一遍']],
    links:`${back ? '<button class="btn ghost" data-act="exit-practice">'+esc(back)+'</button>' : ''}
      <button class="btn ghost" data-act="go" data-v="home">返回首页</button>`
  });
  root.querySelector('.rh-steps').onclick = e => {
    const action = e.target.dataset.act;
    if (action === 'retry-wrong') start(wrong.map(q=>q.id),'重练错题');
    if (action === 'retry-skipped') start(skipped,'补做未提交的题');
    if (action === 'restart-session') start(ids,session.title);
  };
}

export function practiceMeta(type, tags, point, report) {
  return `<div class="rh-question-meta">
    <details>
      <summary><strong>${esc(type)}</strong>${tags}<span>考点</span></summary>
      <div class="q-meta">${point}</div>
    </details>
    ${report}
  </div>`;
}

export function practiceOptions(q, picked, submitted) {
  const tf = q.type === 'tf';
  const options = tf ? ['对','错'] : q.opts;
  const list = options.map((text,i) => {
    const key = tf ? text : String.fromCharCode(65+i);
    const multi = q.type === 'multi';
    const selected = multi ? picked.includes(key) : picked === key;
    const correct = multi ? q.ans.includes(key) : q.ans === key;
    const mark = submitted && correct ? 'right' : submitted && selected ? 'wrong' : '';
    return `<button type="button" class="opt${selected ? ' sel' : ''} ${mark}"
      data-act="pick-opt" data-k="${key}" aria-pressed="${selected}" ${submitted ? 'aria-disabled="true"' : ''}>
      ${tf ? '' : '<span class="k">'+key+'</span>'}<span class="txt">${esc(text)}</span>
      ${mark || (selected && multi) ? '<span class="rh-mark">'+(mark === 'wrong' ? '×' : '✓')+'</span>' : ''}</button>`;
  });
  return `<div class="${tf ? 'tf-row' : 'opts'}">${list.join('')}</div>`;
}

export function practiceFrame({session, total, q, back, favorite, body, written}) {
  const submitted = !!session.submitted[q.id];
  const last = session.idx === total-1;
  const next = last ? '完成练习' : '下一题 →';
  const related = submitted ? `<button class="rh-related" data-concept="${esc(q.id)}">回看本节讲解</button>` : '';
  const title = esc(session.title);
  return `<div class="rh-run">
    <div class="rh-run-head">${back}<span title="${title}">${title}</span>
      <b>${session.idx+1}/${total}</b>
      ${!last ? '<button class="btn sm ghost" data-act="finish-session">结束练习</button>' : ''}
      <button type="button" class="btn sm ghost" data-act="toggle-fav" data-id="${esc(q.id)}"
        aria-label="${favorite ? '取消收藏' : '收藏本题'}" aria-pressed="${favorite}">${favorite ? '★' : '☆'}</button>
    </div>
    <progress value="${session.idx+1}" max="${total}" aria-label="练习位置"></progress>
    <section class="card q-card">${body}${related}</section>
    <div class="rh-turn">
      <button type="button" class="btn" data-act="prev-q" ${session.idx === 0 ? 'disabled' : ''}>← 上一题</button>
      <button type="button" class="btn ${submitted ? 'primary' : 'ghost'}" data-act="next-q">${submitted || written ? next : last ? '跳过并结束' : session.sel[q.id]?.length ? '稍后答' : '跳过'}</button>
      ${written || submitted ? '' : '<button class="btn primary" data-act="submit-q">提交答案</button>'}
    </div>
  </div>`;
}
