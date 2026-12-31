import {esc} from './ui.js';

// 计导和区域国别保留各自的存档格式。换组时只带回尚未提交的答案。
export function restoreWork(store, previous, session, ids) {
  const drafts = store.drafts ??= {};
  if (previous) {
    for (const id of previous.ids || previous.list) {
      delete drafts[id];
      if (previous.submitted[id]) continue;
      const sel = previous.sel[id], text = previous.drafts?.[id];
      if (sel || text || previous.revealed?.[id]) {
        drafts[id] = {sel, text, revealed:previous.revealed?.[id], rubric:previous.rubric?.[id]};
      }
    }
  }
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
