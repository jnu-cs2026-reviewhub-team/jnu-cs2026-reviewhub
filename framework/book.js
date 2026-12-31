import {esc} from './ui.js';

export function updateStar(button, starred) {
  button.classList.toggle('on', starred);
  button.setAttribute('aria-pressed', String(starred));
  button.setAttribute('aria-label', starred ? '取消收藏' : '收藏本题');
  button.textContent = starred ? '★' : '☆';
}

// 重练前只展示原题。会透露解法的考点、答案和配图一起展开。
export function reviewOptions(q, format) {
  if (!q.opts?.length) return '';
  return '<div class="book-opts">' + q.opts.map((o, i) =>
    `<div class="book-opt"><span class="key">${String.fromCharCode(65+i)}</span><span class="txt">${format(o)}</span></div>`
  ).join('') + '</div>';
}

export function bookView(kind, store, questions, render) {
  const wrong = kind === 'wrong';
  const title = wrong ? '错题本' : '收藏夹';
  const ids = Object.keys(wrong ? store.wrong : store.fav).filter(id => questions[id]);
  const rows = ids.map(id => {
    const q = questions[id];
    const {source,body,solution,extra=''} = render(q);
    const starred = !!store.fav[id];
    const status = store.streak[id] ? '再独立答对1次移出' : '错了'+store.wrong[id]+'次';
    const key = esc(id);
    return `<article class="card book-item">
      <div class="rh-book-head">
        <span>${esc(source)}${wrong ? '　'+status : ''}</span>
        ${wrong ? `<button type="button" class="fav ${starred ? 'on' : ''}" data-act="fav" data-id="${key}" aria-pressed="${starred}" aria-label="${starred ? '取消收藏' : '收藏本题'}">${starred ? '★' : '☆'}</button>` : ''}
        <button class="rh-remove" data-act="${wrong ? 'unwrong' : 'unfav'}" data-id="${key}">${wrong ? '移出错题本' : '取消收藏'}</button>
      </div>
      ${body}
      <div class="rh-book-actions">
        <button class="btn sm" data-act="practice:one" data-id="${key}">重练这道题</button>
        <details class="rh-review">
          <summary>查看解答</summary>
          <div class="rh-solution">
            ${q.point?.length ? '<div class="rh-source">'+esc(q.point.join('　'))+'</div>' : ''}
            ${solution}${extra}
          </div>
        </details>
      </div>
    </article>`;
  }).join('');
  return `<div class="view"><div class="wrap">
    <div class="list-head">
      <h1>${title}</h1>
      ${ids.length ? `<button class="btn primary" data-act="practice:list" data-kind="${kind}">重练${ids.length}题</button>` : ''}
      <button class="btn ghost" data-act="home">返回题库</button>
    </div>
    ${wrong && ids.length ? '<p class="rh-book-rule">连续两次独立答对后，题目会自动移出。</p>' : ''}
    <div class="book-list">${rows || `<div class="empty">
      <h3>${wrong ? '还没有错题' : '还没有收藏'}</h3>
      ${wrong ? '' : '<p>答题时点右上角的星号，就能在这里找到它。</p>'}
    </div>`}</div>
  </div></div>`;
}
