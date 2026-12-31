/* 题目检索面板：Ctrl/Cmd+K 唤起，按题干、考点、思路提示匹配，支持按题型与掌握状态筛选。 */
import { QUESTIONS, QMAP } from '../data/index.js';
import { searchIndex, keywordFilter } from '../core/search.js';
import { store } from '../core/store.js';
import { esc } from '../core/utils.js';
import { openModal } from '../core/dom.js';

const FILTERS = [
  {v:'all', n:'全部'}, {v:'untested', n:'未练'}, {v:'ok', n:'已掌握'},
  {v:'partial', n:'部分正确'}, {v:'no', n:'没答对'}, {v:'wrong', n:'错题'}, {v:'fav', n:'收藏'}
];
const LIMIT = 30;
let index;
let shown = LIMIT;
let filter = 'all';
let keyword = '';

function hitFilter(item) {
  const id = item.id;
  if (filter === 'all') return true;
  if (filter === 'untested') return !store.progress[id];
  if (filter === 'wrong') return !!store.wrong[id];
  if (filter === 'fav') return !!store.fav[id];
  return store.progress[id] === filter;
}
function matched() {
  const hitKeyword = keywordFilter(keyword);
  return index.filter(item => hitFilter(item) && hitKeyword(item));
}
function statusTag(id) {
  const st = store.progress[id];
  if (st === 'ok') return '<span class="s-tag ok">已掌握</span>';
  if (st === 'partial') return '<span class="s-tag partial">部分正确</span>';
  if (st === 'no') return '<span class="s-tag no">没答对</span>';
  return '<span class="s-tag">未练</span>';
}
function resultHtml(list) {
  if (!list.length) return '<div class="search-empty">没有匹配的题目，换个关键词或筛选条件试试</div>';
  const rows = list.slice(0, shown).map(item => {
    const q = QMAP[item.id];
    const pts = (q && q.point || []).join('、');
    const prompt = (q.q + ' ' + q.code).replace(/#include\s*[<"][^>"]+[>"]/g, '').replace(/\s+/g, ' ').trim();
    const stem = prompt.length > 130 ? prompt.slice(0, 130) + '…' : prompt;
    return `<button type="button" class="search-item" data-act="search:open" data-id="${esc(item.id)}">
      <div class="si-top"><span class="si-id">${esc(item.label)}</span>${statusTag(item.id)}${store.fav[item.id] ? '<span class="s-tag fav">★</span>' : ''}</div>
      <div class="si-stem">${esc(stem)}</div>
      <div class="si-pts">${esc(pts)}</div>
    </button>`;
  }).join('');
  return rows + (list.length > shown ? `<button type="button" class="btn sm ghost" data-act="search:more">加载更多（还有${list.length - shown}题）</button>` : '');
}
function renderResults() {
  const list = matched();
  const cnt = document.getElementById('searchCount');
  const box = document.getElementById('searchResults');
  if (cnt) cnt.textContent = '匹配' + list.length + '题';
  if (box) box.innerHTML = resultHtml(list);
  document.querySelectorAll('[data-act="search:filter"]').forEach(b => {
    b.classList.toggle('on', b.dataset.v === filter);
  });
}
function openSearch() {
  if (!index) index = searchIndex(QUESTIONS);
  shown = LIMIT;
  filter = 'all';
  keyword = '';
  openModal(`<div class="search-panel">
    <div class="sp-head"><h3>搜索题目</h3><button class="btn sm ghost" data-act="closeModal">关闭</button></div>
    <input id="searchInput" class="sp-input" type="search" placeholder="搜题号、考点或代码" aria-label="搜索题目" autocomplete="off">
    <div class="sp-filters">${FILTERS.map(f => `<button type="button" class="btn sm ghost sp-filter" data-act="search:filter" data-v="${f.v}">${f.n}</button>`).join('')}</div>
    <div class="sp-count" id="searchCount"></div>
    <div class="sp-list" id="searchResults"></div>
  </div>`);
  const mod = document.querySelector('#modal .modal');
  if (mod) mod.classList.add('modal-wide');
  const input = document.getElementById('searchInput');
  if (input) {
    input.focus();
    input.addEventListener('input', () => { keyword = input.value.trim(); shown = LIMIT; renderResults(); });
  }
  renderResults();
}
function setFilter(v) {
  filter = v;
  shown = LIMIT;
  renderResults();
}
function moreResults() {
  shown += LIMIT;
  renderResults();
}
export { openSearch, setFilter, moreResults };
