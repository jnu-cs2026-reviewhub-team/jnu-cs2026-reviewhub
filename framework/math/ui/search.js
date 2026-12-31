import { esc } from '../core/utils.js';
import { rich } from '../core/format.js';
import { openModal, toast } from '../core/dom.js';
import { ensureKatex } from '../core/katex-loader.js';
import { searchIndex, keywordFilter } from '../core/search.js';

export function createSearch(course) {
  const { QMAP, ensureExamData } = course.data;
  const { TYPES } = course.config;
  const { store } = course.local;
  const {state} = course;

  /* 题目检索面板：Ctrl/Cmd+K 唤起，按题干、考点、思路提示匹配，支持按考点、题型与掌握状态筛选。 */

  const FILTERS = [
    {v:'all', n:'全部'}, {v:'untested', n:'未练'}, {v:'ok', n:'已掌握'},
    {v:'partial', n:'部分正确'}, {v:'no', n:'没答对'}, {v:'wrong', n:'错题'}, {v:'fav', n:'收藏'}
  ];
  const TYPE_FILTERS = [
    {v:'all', n:'全部题型'},
    {v:'objective', n:'配套客观题'},
    {v:'main', n:'课后原题'},
    {v:'choice', n:'单项选择题'},
    {v:'tf', n:'判断题'},
    {v:'fill', n:'填空题'},
    {v:'calc', n:'解答题'}
  ];
  const LIMIT = 15;
  let filter = 'all';
  let keyword = '';
  let pointFilter = '';
  let typeFilter = 'all';
  let shown = LIMIT;
  let INDEX = null;

  function allPoints() {
    const set = new Set();
    Object.values(QMAP).forEach(q => {
      if (q.point && q.point[1]) set.add(q.point[1]);
    });
    return [...set].sort();
  }
  function hitFilter(item) {
    const id = item.id;
    if (filter === 'all') return true;
    if (filter === 'untested') return !store.progress[id];
    if (filter === 'wrong') return !!store.wrong[id];
    if (filter === 'fav') return !!store.fav[id];
    return store.progress[id] === filter;
  }
  function hitPoint(item) {
    if (!pointFilter) return true;
    const q = QMAP[item.id];
    return !!(q && q.point && q.point.includes(pointFilter));
  }
  function isObjective(id) {
    return /^(o-|ex-)/.test(id);
  }
  function hitType(item) {
    if (typeFilter === 'all') return true;
    if (typeFilter === 'objective') return isObjective(item.id);
    if (typeFilter === 'main') return !isObjective(item.id);
    if (typeFilter === 'choice') return item.y === 'choice';
    if (typeFilter === 'tf') return item.y === 'tf';
    if (typeFilter === 'fill') return item.y === 'fill';
    if (typeFilter === 'calc') return ['calc', 'text', 'proof', 'multi'].includes(item.y);
    return true;
  }
  function matched() {
    const hitKeyword = keywordFilter(keyword);
    return INDEX.filter(item => hitFilter(item) && hitPoint(item) && hitType(item) && hitKeyword(item));
  }
  function statusTag(id) {
    const st = store.progress[id];
    if (st === 'ok') return '<span class="s-tag ok">已掌握</span>';
    if (st === 'partial') return '<span class="s-tag partial">部分正确</span>';
    if (st === 'no') return '<span class="s-tag no">没答对</span>';
    return '<span class="s-tag">未练</span>';
  }
  function stemHtml(q) {
    const s = String(q && q.q || '');
    const MAX = 180;
    if (s.length <= MAX) return rich(s);
    /* 按完整公式块截断，避免把$...$或$$...$$切断导致公式渲染失败 */
    const re = /\$\$([\s\S]+?)\$\$|\\\[([\s\S]+?)\\\]|\\\(([\s\S]+?)\\\)|\$([^$]+?)\$/g;
    let out = '', len = 0, i = 0, m;
    while ((m = re.exec(s))) {
      const plain = s.slice(i, m.index);
      if (len + plain.length > MAX) return rich((out + plain).slice(0, MAX)) + '…';
      out += plain; len += plain.length;
      if (len + m[0].length > MAX) return rich(out || m[0]) + '…';
      out += m[0]; len += m[0].length;
      i = re.lastIndex;
    }
    const tail = s.slice(i);
    if (len + tail.length > MAX) return rich(out + tail.slice(0, MAX - len)) + '…';
    return rich(s);
  }
  function resultHtml(list) {
    if (!list.length) return '<div class="search-empty">没有匹配的题目，换个关键词或筛选条件试试</div>';
    const requested = Number(keyword.match(/题\s*[（(](\d+)[）)]/)?.[1]);
    const rows = list.slice(0, shown).map(item => {
      const t = TYPES[item.y] || {short: item.y};
      const q = QMAP[item.id];
      const part = q.parts[requested - 1];
      const pts = (q && q.point || []).map((p, i) => i === 0
        ? `<span class="si-pt">${esc(p)}</span>`
        : `<button type="button" class="si-pt" data-act="search:point" data-point="${esc(p)}">${esc(p)}</button>`).join('');
      const obj = isObjective(item.id);
      return `<div class="search-item" role="button" tabindex="0" data-act="search:open" data-id="${esc(item.id)}"${part ? ' data-part="' + requested + '"' : ''}>
        <div class="si-top"><span class="si-id">${esc(q.sourceLabel)}${part ? '（' + requested + '）' : ''}</span><span class="si-type${obj ? ' obj' : ''}">${obj ? '配套' : ''}${esc(t.short)}</span>${statusTag(item.id)}${store.fav[item.id] ? '<span class="s-tag fav">★</span>' : ''}</div>
        <div class="si-stem">${stemHtml(part || q)}</div>
        <div class="si-pts">${pts}</div>
      </div>`;
    }).join('');
    return rows + (list.length > shown
      ? `<button type="button" class="btn sm ghost search-more" data-act="search:more">加载更多（还有${list.length - shown}题）</button>`
      : '');
  }
  function renderResults() {
    if (!INDEX) return;
    const list = matched();
    const cnt = document.getElementById('searchCount');
    const box = document.getElementById('searchResults');
    const sel = document.getElementById('searchPoint');
    const tsel = document.getElementById('searchType');
    if (cnt) cnt.textContent = '匹配' + list.length + '题' + (list.length > shown ? '，已显示' + shown + '题' : '');
    if (box) box.innerHTML = resultHtml(list);
    if (sel) sel.value = pointFilter;
    if (tsel) tsel.value = typeFilter;
    document.querySelectorAll('[data-act="search:filter"]').forEach(b => {
      b.classList.toggle('on', b.dataset.v === filter);
    });
  }
  async function openSearch() {
    if (state.view === 'quiz' && state.session.mode === 'exam' && !state.session.revealed) {
      toast('交卷后可以搜题');
      return;
    }
    const needLoad = !INDEX;
    filter = 'all';
    keyword = '';
    pointFilter = '';
    typeFilter = 'all';
    shown = LIMIT;
    openModal(`<div class="search-panel">
      <div class="sp-head"><h3>搜索题目</h3><button class="btn sm ghost" data-act="closeModal">关闭</button></div>
      <input id="searchInput" class="sp-input" type="search" placeholder="搜题号、考点或公式" aria-label="搜索题目" autocomplete="off">
      <div class="sp-bar">
        <label class="sp-label" for="searchType">题型</label>
        <select id="searchType" class="sp-select">${TYPE_FILTERS.map(f => `<option value="${f.v}">${f.n}</option>`).join('')}</select>
      </div>
      <div class="sp-bar">
        <label class="sp-label" for="searchPoint">考点</label>
        <select id="searchPoint" class="sp-select"><option value="">全部考点</option>${allPoints().map(p => `<option value="${esc(p)}">${esc(p)}</option>`).join('')}</select>
      </div>
      <div class="sp-filters">${FILTERS.map(f => `<button type="button" class="btn sm ghost sp-filter" data-act="search:filter" data-v="${f.v}">${f.n}</button>`).join('')}</div>
      <div class="sp-count" id="searchCount"></div>
      <div class="sp-list" id="searchResults"></div>
    </div>`);
    const mod = document.querySelector('#modal .modal');
    if (mod) mod.classList.add('modal-wide');
    const input = document.getElementById('searchInput');
    const sel = document.getElementById('searchPoint');
    let debounceId = 0;
    if (input) {
      input.focus();
      input.addEventListener('input', () => {
        clearTimeout(debounceId);
        debounceId = setTimeout(() => { keyword = input.value.trim(); shown = LIMIT; renderResults(); }, 70);
      });
    }
    if (sel) sel.addEventListener('change', () => { pointFilter = sel.value; shown = LIMIT; renderResults(); });
    const tsel = document.getElementById('searchType');
    if (tsel) tsel.addEventListener('change', () => { typeFilter = tsel.value; shown = LIMIT; renderResults(); });
    const box = document.getElementById('searchResults');
    if (needLoad && box) box.innerHTML = '<div class="search-empty">正在加载题库…</div>';
    try {
      await Promise.all([ensureKatex().catch(() => {}), ensureExamData()]);
      if (!INDEX) INDEX = searchIndex(Object.values(QMAP));
    } catch {
      if (box) box.textContent = '题库加载失败，请重新打开搜索。';
      return;
    }
    if (!box?.isConnected) return;
    const psel = document.getElementById('searchPoint');
    if (psel) {
      const cur = pointFilter;
      psel.innerHTML = '<option value="">全部考点</option>' + allPoints().map(p => `<option value="${esc(p)}">${esc(p)}</option>`).join('');
      psel.value = cur;
    }
    renderResults();
  }
  function setFilter(v) {
    filter = v;
    shown = LIMIT;
    renderResults();
  }
  function setPoint(p) {
    pointFilter = p === pointFilter ? '' : (p || '');
    shown = LIMIT;
    renderResults();
  }
  function moreResults() {
    shown += LIMIT;
    renderResults();
  }

  return {openSearch, setFilter, setPoint, moreResults, renderResults};
}
