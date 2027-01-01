import {esc} from './ui.js';
import {keywordFilter, normalize, partLabels} from './search.js';

// 重练前只展示原题。会透露解法的考点、答案和配图一起展开。
export function reviewOptions(q, format) {
  const options = q.opts || q.options;
  if (!options?.length) return '';
  return '<div class="book-opts">' + options.map((o, i) =>
    `<div class="book-opt"><span class="key">${String.fromCharCode(65+i)}</span><span class="txt">${format(o)}</span></div>`
  ).join('') + '</div>';
}

const size = 8;

function pager(total, page) {
  if (total <= size) return '';
  const pages = Math.ceil(total / size);
  const options = Array.from({length: pages}, (_, i) =>
    `<option value="${i}" ${i === page ? 'selected' : ''}>${i*size+1}–${Math.min(total,(i+1)*size)} / ${total}</option>`);
  return `<div class="rh-pages">
    <button data-book="prev" aria-label="上一页" ${page === 0 ? 'disabled' : ''}>←</button>
    <select data-page aria-label="跳到题目">${options.join('')}</select>
    <button data-book="next" aria-label="下一页" ${page === pages-1 ? 'disabled' : ''}>→</button>
  </div>`;
}

// 只索引学生在做题前能查到的内容。解答由各课程在第一次展开时生成。
export function mountBook(host, {kind, store, questions, source, body, solution, start, persist, home, onRender}) {
  const wrong = kind === 'wrong';
  const title = wrong ? '错题本' : '收藏夹';
  const streak = store.wrongStreak || store.streak;
  const rows = questions.filter(q => store[kind][q.id]).map(q => ({q, id:q.id, label:source(q)}));
  const filters = wrong
    ? [['repeat','多次答错', id => store.wrong[id] > 1], ['close','再对一次', id => streak[id]], ['fav','已收藏', id => store.fav[id]]]
    : [['wrong','在错题本中', id => store.wrong[id]]];
  let page = 0, matches, removed;
  const root = document.createElement('section');
  root.className = 'rh-book';
  host.replaceChildren(root);
  root.innerHTML = `<div class="list-head">
      <h1>${title}</h1>
      <button class="btn primary" data-act="practice:list"></button>
      <button class="btn ghost" ${home}>返回题库</button>
    </div>
    <div class="rh-book-tools">
      <input type="search" placeholder="题号、题干、考点" aria-label="搜索${title}">
      <select data-filter aria-label="筛选${title}"><option value="">全部</option>
        ${filters.map(([value,name])=>`<option value="${value}">${name}</option>`).join('')}
      </select>
    </div>
    <div class="rh-book-info"></div>
    <div class="book-list"></div>
    <div class="rh-book-end"></div>
    <div class="rh-book-undo" role="status"></div>`;
  const search = root.querySelector('input');
  const filter = root.querySelector('[data-filter]');
  const practice = root.querySelector('[data-act="practice:list"]');
  const list = root.querySelector('.book-list');
  const undo = root.querySelector('.rh-book-undo');

  function card({q, id, label}, i) {
    const mark = !!store.fav[id];
    const status = streak[id] ? '再答对1次移出' : '答错'+store.wrong[id]+'次';
    return `<article class="card book-item" data-id="${esc(id)}" data-row="${i}">
      <div class="rh-book-head">
        <div>${esc(label)}${wrong ? ' <span>'+status+'</span>' : ''}</div>
        ${wrong ? `<button class="fav" data-book="star" aria-pressed="${mark}" aria-label="${mark ? '取消收藏' : '收藏本题'}">${mark ? '★' : '☆'}</button>` : ''}
        <button class="rh-remove" data-book="remove">${wrong ? '移出错题本' : '取消收藏'}</button>
      </div>
      ${body(q)}
      <div class="rh-book-actions">
        <button class="btn sm" data-act="practice:one" data-id="${esc(id)}">重练这道题</button>
        <details class="rh-review"><summary>查看解答</summary><div class="rh-solution"></div></details>
      </div>
    </article>`;
  }

  function draw(toPage = 0) {
    const available = rows.filter(row => store[kind][row.id]);
    const test = filters.find(([value]) => value === filter.value)?.[2];
    const contains = search.value.trim() && keywordFilter(search.value);
    matches = available.filter(row => {
      if (test && !test(row.id)) return false;
      if (!contains) return true;
      const {q, label} = row;
      row.text ??= normalize([q.id, label, q.setLabel, q.point, q.q, q.title, q.stem, q.code,
        q.opts, q.schema, q.options, q.passage, q.background, q.requirements, q.query, ...partLabels(q)].join('|'));
      return contains(row);
    });
    const n = matches.length;
    page = Math.min(toPage, Math.max(0, Math.ceil(n / size)-1));
    practice.disabled = practice.hidden = !n;
    practice.textContent = '重练' + n + '题';
    root.querySelector('.rh-book-tools').hidden = !available.length;
    const rule = wrong && available.length ? '连续两次独立答对后自动移出' : '';
    const pages = pager(n, page);
    root.querySelector('.rh-book-info').innerHTML = `<span role="status">${n < available.length ? '找到'+n+'题' : rule}</span>${pages}`;
    root.querySelector('.rh-book-end').innerHTML = pages;
    list.innerHTML = matches.slice(page*size, (page+1)*size).map(card).join('') ||
      `<div class="empty">${available.length ? '没找到符合条件的题。<button data-book="clear">清除筛选</button>' : wrong ? '还没有错题' : '还没有收藏'}</div>`;
    onRender?.(list, search.value);
  }

  function turn(toPage) {
    draw(toPage);
    window.scrollTo(0,0);
    root.querySelector('[data-page]')?.focus({preventScroll:true});
  }

  search.oninput = e => { if (!e.isComposing) draw(); };
  search.oncompositionend = () => draw();
  root.onchange = e => {
    if (e.target === filter) draw();
    if (e.target.matches('[data-page]')) turn(Number(e.target.value));
  };
  const rowAt = el => matches[page*size + Number(el.closest('.book-item').dataset.row)];
  list.addEventListener('toggle', e => {
    const panel = e.target;
    if (!panel.matches('.rh-review[open]')) return;
    const slot = panel.querySelector('.rh-solution');
    if (!slot.hasChildNodes()) slot.innerHTML = solution(rowAt(panel).q,panel.closest('.book-item'));
  }, true);
  root.onclick = e => {
    const button = e.target.closest('[data-book],[data-act^="practice:"]');
    if (!button) return;
    e.stopPropagation();
    const action = button.dataset.book;
    if (button === practice) return start(matches.map(r=>r.id), (wrong ? '错题重练' : '收藏重练')+matches.length+'题');
    if (button.dataset.act === 'practice:one') return start([button.dataset.id], '单题重练',button.closest('.book-item'));
    if (action === 'prev' || action === 'next') return turn(page + (action === 'next' ? 1 : -1));
    if (action === 'clear') {
      search.value = filter.value = '';
      draw();
      return search.focus();
    }
    if (action === 'undo') {
      store[kind][removed.id] = removed.value;
      if (removed.streak) streak[removed.id] = removed.streak;
      undo.replaceChildren();
      persist();
      return draw(removed.page);
    }
    const {id} = rowAt(button);
    if (action === 'star') {
      if (store.fav[id]) delete store.fav[id]; else store.fav[id] = 1;
      persist();
      const selected = !!store.fav[id];
      button.setAttribute('aria-pressed', String(selected));
      button.setAttribute('aria-label', selected ? '取消收藏' : '收藏本题');
      button.textContent = selected ? '★' : '☆';
      if (filter.value === 'fav') draw(page);
    } else if (action === 'remove') {
      removed = {id, page, value:store[kind][id], streak:wrong && streak[id]};
      delete store[kind][id];
      if (wrong) delete streak[id];
      persist();
      draw(page);
      undo.innerHTML = `${wrong ? '已移出错题本' : '已取消收藏'}<button data-book="undo">撤销</button>`;
    }
  };
  draw();
}
