import { afterPractice } from '../../../../../../framework/notices.js';
import { practiceFrame, practiceOptions, practiceMeta, restoreWork } from '../../../../../../framework/practice.js';
import { chapterRow, launch } from '../../../../../../framework/ui.js';
import { installStudy } from '../../../../../../framework/native.js';
import { openProgress, recordResult } from '../../../../../../framework/progress.js';
import { BANK } from './bank.js';
import { makeExam, gradeExam, isCorrect } from './exam.js';
import { STUDY } from './study-guide.js';

const META = BANK.meta;
const UNITS = BANK.units;
const UMAP = Object.fromEntries(UNITS.map(u => [u.id, u]));
const READINGS = BANK.readings;
const RMAP = Object.fromEntries(READINGS.map(r => [r.id, r]));
const CHOICES = BANK.choices;
const TFS = BANK.tfs;
const RQS = BANK.readingQuestions;
const CASES = BANK.cases;
const ALL = [...CHOICES, ...TFS, ...RQS, ...CASES];
const QMAP = Object.fromEntries(ALL.map(q => [q.id, q]));
const S_UNITS = STUDY.units;
const S_UMAP = Object.fromEntries(S_UNITS.map(u => [u.id, u]));
const S_TOTAL = S_UNITS.reduce((n, u) => n + u.cards.length, 0);
const S_COMMON = STUDY.commonGlossary;

const KEY = 'quyu.v1';
const {store, persist: save} = openProgress(KEY, {
  answers: {}, caseAnswers: {}, caseScores: {}, passageSize: 17, cardState: {}
});
for (const [id, ok] of Object.entries(store.answers)) store.progress[id] ??= ok ? 'ok' : 'no';

const app = document.getElementById('app');
let view = 'home';
let viewArg = null;
let searchTerm = '';
let session = store.session || null;
let exam = store.exam || null;
let timerId = null;
let passageOpen = true;
let caseReveal = false;
let studyCardFilter = 'all';
const openCards = {};
let tocPinned = false;
let tocLockUntil = 0;

const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const pClass = p => ({ '必背': 'must', '重点': 'key', '冲高分': 'stretch', '了解': 'aware' }[p] || 'aware');
const unitName = u => `Unit${u}`;
const typeLabel = q => q.type === 'choice' ? '单选' : q.type === 'multi' ? '多选' : q.type === 'tf' ? '判断' : q.type === 'read' ? '阅读' : '案例';

const REPO_ISSUE_URL = 'https://github.com/jnu-cs2026-reviewhub-team/jnu-cs2026-reviewhub/issues/new';
function reportUrl(site, q) {
  const id = q && q.id ? q.id : '';
  const title = '[题目纠错] ' + site + (id ? ' ' + id : '');
  const page = location.href.split('#')[0];
  const body = ['站点：' + site, id ? ('题号：' + id) : '', '页面：' + page, '', '问题描述（题面 / 答案 / 解析哪里不对）：', ''].filter(Boolean).join('\n');
  return REPO_ISSUE_URL + '?title=' + encodeURIComponent(title) + '&body=' + encodeURIComponent(body);
}

function badges(q, showPriority = true, practice = false) {
  let h = `<button class="chip link" data-act="unit" data-u="${q.unit}">${esc(unitName(q.unit))}</button>`;
  if (q.point) h += `<button class="chip link" data-act="point" data-p="${esc(q.point)}">${esc(q.point)}</button>`;
  let tags = '';
  if (showPriority) tags += `<span class="badge ${pClass(q.priority)}">${esc(q.priority)}</span>`;
  if (!practice || q.origin !== '学习通题库') tags += `<span class="badge origin">${esc(q.origin)}</span>`;
  const report = `<a class="report-link" href="${reportUrl('区域国别与跨文化沟通习题网站', q)}" target="_blank" rel="noopener">纠错</a>`;
  if (practice) return practiceMeta(typeLabel(q),tags,h,report);
  h += tags;
  if (q.type !== 'case') h += `<span class="chip">${esc(typeLabel(q))}</span>`;
  return h + report;
}

function byUnit(list, u) { return list.filter(q => q.unit === u); }
function wrongCount() { return buildList('wrong').length; }
function favCount() { return Object.keys(store.fav).length; }

function toast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg; el.style.display = 'block';
  clearTimeout(toast._t);
  toast._t = setTimeout(() => { el.style.display = 'none'; }, 1800);
}


/* ---------------- Practice session ---------------- */
function buildList(scope, val, filter) {
  let list = [];
  if (scope === 'unit') {
    const u = Number(val);
    if (filter === 'all') list = ALL.filter(q => q.unit === u);
    else if (filter === 'choice') list = CHOICES.filter(q => q.unit === u);
    else if (filter === 'tf') list = TFS.filter(q => q.unit === u);
    else if (filter === 'read') list = RQS.filter(q => q.unit === u);
    else if (filter === 'case') list = CASES.filter(q => q.unit === u);
    else if (filter === 'must') list = [...CHOICES, ...TFS].filter(q => q.unit === u && q.origin === '学习通题库');
    else if (filter === 'mock') list = [...CHOICES, ...TFS].filter(q => q.unit === u && q.origin === '模拟题');
    else if (filter === 'textbook') list = RQS.filter(q => q.unit === u && q.origin === '课文题');
    else if (filter === 'readmock') list = RQS.filter(q => q.unit === u && q.origin === '模拟题');
  } else if (scope === 'type') {
    if (val === 'choice') {
      list = CHOICES.filter(q => {
        if (filter === 'exam') return q.origin === '学习通题库' && q.type === 'choice';
        if (filter === 'learning') return q.origin === '学习通题库';
        if (filter === 'mock') return q.origin === '模拟题';
        if (filter === 'single') return q.type === 'choice';
        if (filter === 'multi') return q.type === 'multi';
        return true;
      });
    } else if (val === 'tf') {
      list = TFS.filter(q => filter === 'learning' ? q.origin === '学习通题库' : filter === 'mock' ? q.origin === '模拟题' : true);
    } else if (val === 'read') list = filter === 'exam' ? RQS.filter(q => META.examUnits.includes(q.unit) && q.origin === '模拟题') : RQS;
    else if (val === 'case') list = filter === 'exam' ? CASES.filter(q => META.examUnits.includes(q.unit)) : CASES;
  } else if (scope === 'reading') {
    const rid = val;
    list = RQS.filter(q => q.reading === rid).filter(q => filter === 'textbook' ? q.origin === '课文题' : filter === 'mock' ? q.origin === '模拟题' : true);
  } else if (scope === 'wrong') {
    const ids = Object.keys(store.wrong).filter(id => store.wrong[id] > 0 && QMAP[id]);
    list = ids.map(id => QMAP[id]);
  } else if (scope === 'fav') {
    list = Object.keys(store.fav).filter(id => store.fav[id] && QMAP[id]).map(id => QMAP[id]);
  } else if (scope === 'point') {
    list = ALL.filter(q => q.point === val);
  } else if (scope === 'single') {
    list = QMAP[val] ? [QMAP[val]] : [];
  }
  return list;
}

function startSession(list, title, returnTo = null) {
  if (!list.length) { toast('当前筛选下没有题目'); return; }
  session = { list: list.map(q => q.id), idx: 0, sel: {}, submitted: {}, title, done: false, returnTo };
  restoreWork(store, store.session, session, session.list);
  passageOpen = true; caseReveal = false;
  stopTimer();
  view = 'practice'; render();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function curQ() { return QMAP[session.list[session.idx]]; }

function record(q, ok) {
  recordResult(store, q.id, ok ? 'ok' : 'no');
  store.answers[q.id] = ok;
}

function submitCurrent() {
  const q = curQ();
  if (session.submitted[q.id]) return;
  const ans = session.sel[q.id];
  if (!ans) { toast('请先作答'); return; }
  session.submitted[q.id] = true;
  record(q, isCorrect(q, ans));
  render();
}

function explanation(q) {
  const block = q.para && RMAP[q.reading].paragraphs[q.para - 1];
  const context = block ? `<details><summary class="btn sm ghost">对照原文第${q.para}段</summary>
    <p lang="en">${esc(block.en)}</p><p>${esc(block.zh)}</p></details>` : '';
  const original = q.original ? `<details><summary class="btn sm ghost">${q.originalQuestion ? '学习通原题与原解析' : '学习通原解析'}</summary>
    ${q.originalQuestion ? `<p>${esc(q.originalQuestion)}</p>` : ''}<p>${esc(q.original)}</p></details>` : '';
  return `<div class="exp">${esc(q.exp)}</div>${context}${original}`;
}

function checkedOptions(q, user) {
  if (!q.opts) return '';
  return q.opts.map((text, i) => {
    const letter = 'ABCDE'[i];
    const mark = q.ans.includes(letter) ? '✓ ' : user?.includes(letter) ? '✗ ' : '';
    return `<div>${mark}${letter}. ${esc(text)}</div>`;
  }).join('');
}

function renderPassage(rid) {
  const r = RMAP[rid];
  if (!r) return '';
  const size = Number(store.passageSize) || 17;
  return `<section class="passage" style="--passage-size:${size}px">
    <div class="passage-head">
      <div><span class="badge aware">${esc(r.label)}</span> <h3 style="display:inline;margin-left:6px">${esc(r.title)}</h3></div>
      <div class="passage-tools">
        <button data-act="font-minus" title="缩小字号">A-</button>
        <button data-act="font-plus" title="放大字号">A+</button>
        <button data-act="toggle-passage" title="收起/展开原文" style="width:auto;padding:0 8px">${passageOpen ? '收起' : '展开'}</button>
      </div>
    </div>
    ${passageOpen ? `<div class="passage-body" id="passageBody" data-rid="${rid}" lang="en">${r.text.map((p, i) => `<p>${i + 1}. ${esc(p)}</p>`).join('')}</div>` : ''}
  </section>`;
}

/* ---------------- Views ---------------- */
function renderNav() {
  const items = [['home', '首页'], ['study', '课文'], ['units', '章节'], ['types', '题型'], ['exam', '模拟考试'], ['wrong', '错题本'], ['fav', '收藏'], ['search', '搜索']]
    .filter(([key]) => view !== 'home' || !['units','types','exam','search'].includes(key));
  document.getElementById('nav').innerHTML = items.map(([k, label]) =>
    `<button data-act="go" data-v="${k}" class="${view === k || (k === 'units' && view === 'unit') || (k === 'study' && (view === 'study-unit' || view === 'study-review')) ? 'on' : ''}">${label}${k === 'wrong' && wrongCount() ? `(${wrongCount()})` : ''}${k === 'fav' && favCount() ? `(${favCount()})` : ''}</button>`
  ).join('');
}

function homeHTML() {
  const saved = store.session;
  const ready = buildList('type', 'choice', 'exam').concat(buildList('type', 'tf', 'learning'));
  const done = ready.filter(q => q.id in store.answers).length;
  const takingExam = exam && !exam.result;
  const home = launch({
    title: takingExam ? '期末模拟考试' : saved ? saved.title : '学习通单选和判断',
    summary: takingExam ? '上次的试卷还没交' : saved ? '第' + (saved.idx + 1) + '/' + saved.list.length + '题' :
      '已练' + done + '/' + ready.length + '题',
    primary: takingExam ? `<button data-resume class="btn primary" data-act="go" data-v="exam">${exam.endAt > Date.now() ? '继续模拟考试' : '查看到时交卷结果'}</button>` :
      saved ? '<button data-resume class="btn primary" data-act="resume">继续答题</button>' :
      done < ready.length ? `<button class="btn primary" data-act="next-learning">练${Math.min(10,ready.length-done)}题</button>` :
      '<button class="btn primary" data-act="go" data-v="types">按题型复测</button>',
    search: 'data-act="go" data-v="search"',
    tools: `<button data-act="go" data-v="study">课文与必背</button>
      <button data-act="go" data-v="types">按题型练</button>
      <button data-act="go" data-v="exam">模拟考试</button>
      ${saved && !takingExam && done < ready.length ? '<button data-act="next-learning">学习通练习</button>' : ''}`,
    progress: `<span>${Object.keys(store.progress).length ? '已练'+Object.keys(store.progress).length+'/' : '共'}${ALL.length}题</span>
      ${wrongCount() ? '<button data-act="go" data-v="wrong">错题'+wrongCount()+'</button>' : ''}
      ${exam?.result ? '<button data-act="go" data-v="exam">查看上次成绩</button>' : ''}`
  });
  return `${home}
  <div class="section">
    <div class="sec-head"><h2>按单元练习</h2></div>
    <div class="rh-chapters">${UNITS.map(u => unitCard(u)).join('')}</div>
  </div>`;
}

function unitCard(u) {
  const list = byUnit(ALL,u.id);
  const done = list.filter(q => store.progress[q.id]).length;
  return chapterRow({
    title:'Unit'+u.id+' '+S_UMAP[u.id].title.split('（')[0],
    subtitle:u.title + (u.exam ? '' : '（选学）'),
    done, total:list.length, act:`data-act="unit" data-u="${u.id}"`
  });
}

function unitsHTML() {
  return `<div class="sec-head"><h2>章节专项</h2></div>
  <div class="rh-chapters">${UNITS.map(unitCard).join('')}</div>`;
}

function unitHTML(uId) {
  const u = UMAP[uId];
  const ch = byUnit(CHOICES, uId), tf = byUnit(TFS, uId), rd = byUnit(RQS, uId), cs = byUnit(CASES, uId);
  const mustCh = ch.filter(q => q.origin === '学习通题库').length, mustTf = tf.filter(q => q.origin === '学习通题库').length;
  const readings = READINGS.filter(r => r.unit === uId);
  const note = !u.hasQuestbank ? (u.exam ? '本单元学习通题库待补，当前仅上线原创模拟题、阅读与案例。' : '本单元学习通题库暂无，仅保留阅读题与案例分析供浏览。') : '';
  return `<div class="toolbar"><button class="btn sm ghost" data-act="go" data-v="units">← 返回章节</button></div>
  <section class="card hero" style="padding:22px">
    <h1 style="font-size:24px">Unit${u.id}</h1>
    <p>${esc(u.title)}</p>
    ${note ? `<p style="color:var(--amber);margin-top:8px">${note}</p>` : ''}
    <div class="legend">
      <span class="chip">选择${ch.length}（学习通${mustCh} + 模拟${ch.length - mustCh}）</span>
      <span class="chip">判断${tf.length}（学习通${mustTf} + 模拟${tf.length - mustTf}）</span>
      <span class="chip">阅读${rd.length}</span><span class="chip">案例${cs.length}</span>
    </div>
    <div class="q-actions">
      <button class="btn primary sm" data-act="start" data-scope="unit" data-val="${uId}" data-filter="all">练本单元全部</button>
      ${mustCh + mustTf ? `<button class="btn sm" data-act="start" data-scope="unit" data-val="${uId}" data-filter="must">先背学习通题（${mustCh + mustTf}）</button>` : ''}
      ${ch.length ? `<button class="btn sm" data-act="start" data-scope="unit" data-val="${uId}" data-filter="choice">选择题（${ch.length}）</button>` : ''}
      ${tf.length ? `<button class="btn sm" data-act="start" data-scope="unit" data-val="${uId}" data-filter="tf">判断题（${tf.length}）</button>` : ''}
      ${rd.length ? `<button class="btn sm" data-act="start" data-scope="unit" data-val="${uId}" data-filter="read">阅读理解（${rd.length}）</button>` : ''}
      ${cs.length ? `<button class="btn sm" data-act="start" data-scope="unit" data-val="${uId}" data-filter="case">案例分析（${cs.length}）</button>` : ''}
      ${ch.length || tf.length ? `<button class="btn sm" data-act="start" data-scope="unit" data-val="${uId}" data-filter="mock">冲高分模拟题</button>` : ''}
    </div>
  </section>
  <div class="section">
    <div class="sec-head"><h2>本单元阅读篇目</h2></div>
    <div class="grid g2">${readings.map(r => readingCard(r)).join('')}</div>
  </div>
  ${cs.length ? `<div class="section"><div class="sec-head"><h2>本单元案例分析</h2></div><div class="grid g3">${cs.map(c => `<div class="card unit-card"><h3>${esc(c.title)}</h3><div class="q-meta">${badges(c)}</div><div class="q-actions" style="margin-top:auto"><button class="btn sm primary" data-act="start" data-scope="single" data-val="${c.id}">打开案例</button></div></div>`).join('')}</div></div>` : ''}`;
}

function readingCard(r) {
  const n = RQS.filter(q => q.reading === r.id).length;
  const tb = RQS.filter(q => q.reading === r.id && q.origin === '课文题').length;
  return `<div class="card unit-card">
    <div><span class="badge ${r.kind === 'A' ? 'key' : 'aware'}">${esc(r.label)}</span> ${r.kind === 'A' ? '<span class="badge key">重点</span>' : ''}</div>
    <h3>${esc(r.title)}</h3>
    <div class="u-title">${n}题，课文题${tb}，模拟题${n - tb}</div>
    <div class="q-actions" style="margin-top:4px">
      <button class="btn primary sm" data-act="start" data-scope="reading" data-val="${r.id}" data-filter="all">练本篇（${n}）</button>
      <button class="btn sm" data-act="start" data-scope="reading" data-val="${r.id}" data-filter="textbook">课文题</button>
      <button class="btn sm" data-act="start" data-scope="reading" data-val="${r.id}" data-filter="mock">模拟题</button>
    </div>
  </div>`;
}

/* ---------------- Study (学习必背) ---------------- */
function cardKey(u, i) { return `u${u}-c${i}`; }
function cardState(u, i) { return store.cardState[cardKey(u, i)] || ''; }
function studyCounts(u) {
  let known = 0, unknown = 0;
  u.cards.forEach((c, i) => {
    const st = cardState(u.id, i);
    if (st === 'known') known++;
    else if (st === 'unknown') unknown++;
  });
  return { known, unknown, total: u.cards.length };
}
function allStudyCounts() {
  return S_UNITS.reduce((acc, u) => {
    const c = studyCounts(u);
    acc.known += c.known; acc.unknown += c.unknown; acc.total += c.total;
    return acc;
  }, { known: 0, unknown: 0, total: 0 });
}

function inlineMd(s) {
  const str = String(s == null ? '' : s);
  const re = /\[([^\]]+)\]\(\.\.\/(?:选择题|判断题)\.md#([^)]+)\)/g;
  let out = '', last = 0, m;
  while ((m = re.exec(str))) {
    out += esc(str.slice(last, m.index));
    const id = m[2];
    out += QMAP[id]
      ? `<button type="button" class="qref" data-act="study-q" data-id="${esc(id)}" title="打开题目">${esc(m[1])}</button>`
      : esc(m[1]);
    last = m.index + m[0].length;
  }
  out += esc(str.slice(last));
  return out;
}

function renderTable(t) {
  const head = t.head || [], rows = t.rows || [];
  return `<div class="table-wrap"><table class="study-table"><thead><tr>${head.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((c, i) => `<td data-label="${esc(head[i] || '')}">${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
}

function renderBlocks(blocks) {
  return (blocks || []).map(b => {
    if (b.t === 'h') return `<h3 class="study-h">${inlineMd(b.s)}</h3>`;
    if (b.t === 'label') return `<div class="study-label">${inlineMd(b.s)}</div>`;
    if (b.t === 'p') return /^本单元学习通/.test(b.s) ? `<div class="study-note">${inlineMd(b.s)}</div>` : `<p class="study-p">${inlineMd(b.s)}</p>`;
    if (b.t === 'ul') return `<ul class="study-list">${b.items.map(x => `<li>${inlineMd(x)}</li>`).join('')}</ul>`;
    if (b.t === 'ol') return `<ol class="study-list study-ol">${b.items.map(x => `<li>${inlineMd(x)}</li>`).join('')}</ol>`;
    if (b.t === 'table') return renderTable(b);
    return '';
  }).join('');
}

function renderGroupCards(sec, prefix) {
  let h = '';
  if (sec.lead && sec.lead.length) h += `<div class="card study-content">${renderBlocks(sec.lead)}</div>`;
  if (sec.groups && sec.groups.length) {
    h += `<div class="study-groups">` + sec.groups.map((g, i) => `<section class="card study-group"${prefix ? ` id="${prefix}-${i}"` : ''}><h3 class="study-group-title">${inlineMd(g.title)}</h3>${renderBlocks(g.blocks)}</section>`).join('') + `</div>`;
  }
  return h;
}

function studyUnitCard(u) {
  const c = studyCounts(u);
  const qtag = u.questStatus === 'none'
    ? '<span class="badge study-missing">学习通题库暂无</span>'
    : u.questStatus === 'pending'
      ? '<span class="badge study-missing">学习通题库待补</span>'
      : '';
  return `<button class="card unit-card study-card" data-act="study-unit" data-u="${u.id}" style="text-align:left">
    <div class="study-card-head"><h3>Unit${u.id}</h3>${qtag}</div>
    <div class="u-title">${esc(u.title)}</div>
    <div class="counts"><span class="chip">必背${u.questCount}条</span><span class="chip">自测${c.total}张</span><span class="chip">已记住${c.known}</span>${c.unknown ? `<span class="chip">没记住${c.unknown}</span>` : ''}</div>
  </button>`;
}

function readingBlockHTML(b) {
  if (b.k === 'h') return `<h4 class="read-h"><span class="read-h-en">${esc(b.en)}</span><span class="read-h-zh">${esc(b.zh)}</span></h4>`;
  if (b.k === 'by' || b.k === 'sub') return `<p class="read-by"><span>${esc(b.en)}</span><span>${esc(b.zh)}</span></p>`;
  if (b.k === 'note') return `<p class="read-note"><span>${esc(b.en)}</span><span>${esc(b.zh)}</span></p>`;
  return `<div class="read-p"><div class="read-en" lang="en">${esc(b.en)}</div><div class="read-zh">${esc(b.zh)}</div></div>`;
}

function readingHTML(u) {
  return `<div class="study-groups">` + (u.reading || []).map(t => `<section class="card study-group read-text" id="st-read-${t.key}">
    <div class="read-head"><span class="chip">Text ${t.key}</span><h3 class="study-group-title">${esc(t.title)}</h3></div>
    <p class="read-title-zh">${esc(t.titleZh)}</p>
    <div class="read-body">${t.blocks.map(readingBlockHTML).join('')}</div>
  </section>`).join('') + `</div>`;
}

function commonGlossaryHTML() {
  const g = S_COMMON;
  if (!g || !g.rows || !g.rows.length) return '';
  return `<section class="section study-sec" id="st-common">
    <div class="sec-head"><h2>全书通用概念附表</h2><span class="chip">${g.rows.length}条</span></div>
    <div class="card study-group">${renderTable({ head: g.head, rows: g.rows })}</div>
  </section>`;
}

function studyHTML() {
  const tot = allStudyCounts();
  return `<section class="card hero study-hero">
    <h1>学习必背</h1>
    <p>Unit1至Unit9单元框架、学习通必背、课文原文、课文精要、案例理论必背、自测卡片与专有名词附表。</p>
    <div class="grid g4" style="margin-top:16px">
      <div class="card stat"><b>${S_UNITS.length}</b><span>单元</span></div>
      <div class="card stat"><b>${tot.total}</b><span>自测卡片</span></div>
      <div class="card stat"><b>${tot.known}</b><span>已记住</span></div>
      <div class="card stat"><b>${tot.unknown}</b><span>没记住</span></div>
    </div>
    <div class="q-actions"><button class="btn primary" data-act="study-review">复习没记住卡片（${tot.unknown}）</button></div>
  </section>
  <div class="section">
    <div class="sec-head"><h2>Unit1至Unit9</h2></div>
    <div class="grid g3">${S_UNITS.map(studyUnitCard).join('')}</div>
  </div>
  ${commonGlossaryHTML()}`;
}

function flashCardHTML(u, i, card, st) {
  const key = `${u.id}-${i}`;
  const open = !!openCards[key];
  const badge = st === 'known' ? '<span class="badge ok">已记住</span>' : st === 'unknown' ? '<span class="badge bad">没记住</span>' : '<span class="badge origin">未自测</span>';
  return `<article class="study-flash${st ? ' is-' + st : ''}">
    <div class="flash-head"><span class="chip">${i + 1}</span>${badge}</div>
    <div class="flash-q">${esc(card.q)}</div>
    ${open ? `<div class="flash-a">${esc(card.a)}</div>` : ''}
    <div class="q-actions">
      <button class="btn sm ghost" data-act="card-reveal" data-u="${u.id}" data-i="${i}">${open ? '收起答案' : '显示答案'}</button>
      <button class="btn sm mark-known${st === 'known' ? ' on' : ''}" data-act="card-mark" data-u="${u.id}" data-i="${i}" data-mark="known">记住了</button>
      <button class="btn sm mark-unknown${st === 'unknown' ? ' on' : ''}" data-act="card-mark" data-u="${u.id}" data-i="${i}" data-mark="unknown">没记住</button>
    </div>
  </article>`;
}

function studyGlossaryHTML(u) {
  return `<div class="study-groups">` + u.glossary.map(g => `<section class="card study-group">
    <h3 class="study-group-title">${esc(g.title)}</h3>
    ${renderTable({ head: g.head, rows: g.rows })}
  </section>`).join('') + `</div>`;
}

function studyUnitHTML(uid) {
  const u = S_UMAP[uid];
  if (!u) return studyHTML();
  const c = studyCounts(u);
  const list = u.cards.map((card, i) => ({ card, i, st: cardState(u.id, i) }))
    .filter(x => studyCardFilter === 'all' || x.st === 'unknown');
  return `<div class="toolbar">
      <button class="btn sm ghost" data-act="go" data-v="study">← 返回学习</button>
      <span class="chip">Unit${u.id}</span>
      <span class="chip">自测${c.total}张</span>
      <span class="chip">已记住${c.known}</span>
      <span class="chip">没记住${c.unknown}</span>
    </div>
    <section class="card hero study-hero">
      <h1 style="font-size:24px">Unit${u.id} ${esc(u.title)}</h1>
      <p class="study-source">${esc(u.source)}</p>
    </section>
    <section class="section study-sec" id="st-framework">
      <div class="sec-head"><h2>单元框架</h2></div>
      <div class="card study-content">${renderBlocks(u.framework)}</div>
    </section>
    <section class="section study-sec" id="st-questbank">
      <div class="sec-head"><h2>学习通必背</h2><span class="chip">${u.questCount}条</span></div>
      ${renderGroupCards(u.questbank)}
    </section>
    <section class="section study-sec" id="st-reading">
      <div class="sec-head"><h2>课文原文</h2></div>
      ${readingHTML(u)}
    </section>
    <section class="section study-sec" id="st-texts">
      <div class="sec-head"><h2>课文精要</h2></div>
      ${renderGroupCards(u.texts, 'st-text')}
    </section>
    <section class="section study-sec" id="st-cases">
      <div class="sec-head"><h2>案例理论必背</h2></div>
      ${renderGroupCards(u.cases, 'st-case')}
    </section>
    <section class="section study-sec" id="st-cards">
      <div class="sec-head"><h2>自测卡片</h2><span class="chip">${c.total}张</span></div>
      <div class="toolbar">
        <button class="pill${studyCardFilter === 'all' ? ' on' : ''}" data-act="card-filter" data-f="all">全部（${c.total}）</button>
        <button class="pill${studyCardFilter === 'unknown' ? ' on' : ''}" data-act="card-filter" data-f="unknown">没记住（${c.unknown}）</button>
        <button class="btn sm ghost" data-act="study-review">集中复习没记住</button>
      </div>
      ${list.length ? `<div class="flash-grid">${list.map(x => flashCardHTML(u, x.i, x.card, x.st)).join('')}</div>` : `<div class="card empty">暂无没记住的卡片</div>`}
    </section>
    <section class="section study-sec" id="st-glossary">
      <div class="sec-head"><h2>专有名词附表</h2><button class="btn sm ghost" data-act="study-common">全书通用概念附表</button></div>
      ${studyGlossaryHTML(u)}
    </section>`;
}

function studyTocHTML(u) {
  const items = [
    ['st-framework', '单元框架', 0], ['st-questbank', '学习通必背', 0],
    ['st-reading', '课文原文', 0], ['st-read-A', 'Text A', 1], ['st-read-B', 'Text B', 1],
    ['st-texts', '课文精要', 0], ['st-text-0', 'Text A', 1], ['st-text-1', 'Text B', 1],
    ['st-cases', '案例理论必背', 0], ['st-cards', '自测卡片', 0], ['st-glossary', '专有名词附表', 0],
  ];
  return `<aside class="study-toc${tocPinned ? ' open' : ''}" id="study-toc" aria-label="单元目录">
    <button type="button" class="toc-tab" data-act="toc-toggle" aria-expanded="${tocPinned}">
      <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h10"/></svg><span>目录</span>
    </button>
    <nav class="toc-panel">
      <div class="toc-head"><span>目录</span><button type="button" class="toc-close" data-act="toc-toggle" aria-label="收起目录">×</button></div>
      <div class="toc-unit">Unit${u.id} ${esc(u.title)}</div>
      ${items.map(([id, label, sub]) => `<button type="button" class="toc-link${sub ? ' sub' : ''}" data-act="study-jump" data-target="${id}">${label}</button>`).join('')}
    </nav>
  </aside>`;
}

function setTocActive(id) {
  document.querySelectorAll('#study-toc .toc-link').forEach(b => b.classList.toggle('on', b.dataset.target === id));
}

function updateTocActive() {
  if (Date.now() < tocLockUntil) return;
  const links = document.querySelectorAll('#study-toc .toc-link');
  if (!links.length) return;
  let cur = links[0].dataset.target;
  links.forEach(b => {
    const el = document.getElementById(b.dataset.target);
    if (!el) return;
    const top = el.getBoundingClientRect().top;
    if (top <= 140) cur = b.dataset.target;
  });
  if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
    const mains = [...links].filter(b => !b.classList.contains('sub'));
    if (mains.length) cur = mains[mains.length - 1].dataset.target;
  }
  setTocActive(cur);
}

function studyReviewHTML() {
  const groups = S_UNITS.map(u => ({
    u,
    items: u.cards.map((card, i) => ({ card, i, st: cardState(u.id, i) })).filter(x => x.st === 'unknown')
  })).filter(g => g.items.length);
  const total = groups.reduce((n, g) => n + g.items.length, 0);
  return `<div class="toolbar"><button class="btn sm ghost" data-act="go" data-v="study">← 返回学习</button><span class="chip">${total}张</span></div>
    <div class="sec-head"><h2>没记住卡片</h2></div>
    ${total ? groups.map(g => `<section class="section study-review-group">
      <div class="sec-head"><h2 style="font-size:17px">Unit${g.u.id} ${esc(g.u.title)}</h2><button class="btn sm ghost" data-act="study-unit" data-u="${g.u.id}">打开单元</button></div>
      <div class="flash-grid">${g.items.map(x => flashCardHTML(g.u, x.i, x.card, x.st)).join('')}</div>
    </section>`).join('') : `<div class="card empty">暂无没记住的卡片</div>`}`;
}

function typesHTML() {
  const count = type => buildList('type', type, 'exam').length;
  return `<div class="sec-head"><h2>题型专项</h2></div>
  <div class="grid g2">
    <div class="card entry"><h3>选择题</h3>
      <div class="q-actions">
        <button class="btn primary sm" data-act="start" data-scope="type" data-val="choice" data-filter="exam">学习通单选（${count('choice')}）</button>
        <button class="btn sm" data-act="start" data-scope="type" data-val="choice" data-filter="learning">学习通全部选择</button>
        <button class="btn sm" data-act="start" data-scope="type" data-val="choice" data-filter="mock">模拟题</button>
        <button class="btn sm" data-act="start" data-scope="type" data-val="choice" data-filter="single">只练单选</button>
        <button class="btn sm" data-act="start" data-scope="type" data-val="choice" data-filter="multi">只练多选</button>
      </div></div>
    <div class="card entry"><h3>判断题</h3>
      <div class="q-actions">
        <button class="btn primary sm" data-act="start" data-scope="type" data-val="tf" data-filter="learning">学习通判断（${buildList('type', 'tf', 'learning').length}）</button>
        <button class="btn sm" data-act="start" data-scope="type" data-val="tf" data-filter="mock">模拟题</button>
      </div></div>
    <div class="card entry"><h3>阅读理解</h3>
      <div class="q-actions">
        <button class="btn primary sm" data-act="start" data-scope="type" data-val="read" data-filter="exam">六单元阅读新题（${count('read')}）</button>
        <button class="btn sm" data-act="start" data-scope="type" data-val="read" data-filter="all">全部阅读（${RQS.length}）</button>
      </div></div>
    <div class="card entry"><h3>案例分析</h3>
      <div class="q-actions">
        <button class="btn primary sm" data-act="start" data-scope="type" data-val="case" data-filter="exam">六单元案例（${count('case')}）</button>
        <button class="btn sm" data-act="start" data-scope="type" data-val="case" data-filter="all">全部案例（${CASES.length}）</button>
      </div></div>
  </div>
  <div class="section"><div class="sec-head"><h2>阅读题库（18篇）</h2></div>
  <div class="grid g2">${READINGS.map(readingCard).join('')}</div></div>`;
}

/* ---------------- Practice view ---------------- */
function practiceHTML() {
  if (!session) return homeHTML();
  if (session.done) {
    const total = session.list.length, answered = Object.keys(session.submitted).length;
    const missed = session.list.filter(id => session.submitted[id] && QMAP[id].type !== 'case' && !isCorrect(QMAP[id], session.sel[id]));
    let right = 0;
    session.list.forEach(id => {
      const q = QMAP[id];
      if (q.type !== 'case' && session.submitted[id] && isCorrect(q, session.sel[id])) right++;
    });
    return `<section class="card q-card"><h2 style="font-size:20px">练习完成</h2><p style="color:var(--dim);margin-top:6px">${esc(session.title)}</p>
      <div class="grid g3" style="margin-top:16px"><div class="card stat"><b>${total}</b><span>题目</span></div><div class="card stat"><b>${answered}</b><span>已作答</span></div><div class="card stat"><b>${right}</b><span>客观题答对</span></div></div>
      <div class="q-actions"><button class="btn primary" data-act="go" data-v="home">回首页</button><button class="btn" data-act="restart-session">再练一遍</button>${missed.length ? `<button class="btn" data-act="retry-wrong">重练这次错题（${missed.length}）</button>` : ''}${answered < total ? `<button class="btn" data-act="retry-skipped">接着做未答题（${total - answered}）</button>` : ''}${session.returnTo ? `<button class="btn" data-act="exit-practice">返回${esc(session.returnTo.label || '学习')}</button>` : ''}</div></section>`;
  }
  const q = curQ();
  const total = session.list.length;
  const submitted = !!session.submitted[q.id];
  const sel = session.sel[q.id] || '';
  const ok = submitted && isCorrect(q, sel);
  let body = '';
  if (q.type === 'case') body = casePracticeHTML(q);
  else {
    if (q.reading) body += renderPassage(q.reading);
    body += `${badges(q,true,true)}
      <div class="q-stem">${esc(q.q)}</div>`;
    body += practiceOptions(q,sel,submitted);
    if (submitted) {
      body += `<div class="feedback ${ok ? 'ok' : 'bad'}"><b>${ok ? '回答正确' : '回答错误'}，正确答案：${esc(q.ans)}</b>${explanation(q)}<div class="exp">${esc(q.source)}</div></div>`;
    }
  }
  const backBtn = session.returnTo
    ? `<button class="btn sm ghost" data-act="exit-practice">← 返回${esc(session.returnTo.label || '学习')}</button>`
    : `<button class="btn sm ghost" data-act="go" data-v="home">← 返回首页</button>`;
  return practiceFrame({session,total,q,body,back:backBtn,favorite:!!store.fav[q.id],written:q.type === 'case'});
}

function casePracticeHTML(q) {
  const ans = session.sel[q.id] || '';
  const restore = !(q.id in session.sel) && store.caseAnswers[q.id]?.trim();
  const scores = ans.trim() && store.caseScores[q.id] || q.rubric.map(() => 0);
  const sum = Number(scores.reduce((a, b) => a + b, 0).toFixed(2));
  return `<div class="q-meta">${badges(q)}<span class="chip">20分</span></div>
    <h2 style="font-size:19px;margin:6px 0 4px">${esc(q.title)}</h2>
    <div class="case-block"><h4>Background</h4><div class="case-bg">${esc(q.background)}</div></div>
    <div class="case-block"><h4>写作要求</h4><div class="case-text">${esc(q.requirements)}</div></div>
    <div class="case-block"><h4>你的作答</h4><textarea data-input="case-practice" data-id="${q.id}" placeholder="在此写案例分析要点...">${esc(ans)}</textarea></div>
    <div class="q-actions"><button class="btn primary" data-act="reveal-case">${caseReveal ? '收起要点' : '查看要点与评分标准'}</button>
      ${restore ? '<button class="btn" data-act="restore-case">恢复上次作答</button>' : ''}</div>
    ${caseReveal ? `<div class="case-block"><h4>跨文化理论分析要点</h4><div class="case-text">${esc(q.theory)}</div></div>
      <div class="case-block"><h4>练习自评（20分）</h4>
      <table class="rubric"><thead><tr><th>评分项</th><th>说明</th><th>得分</th></tr></thead><tbody>
      ${q.rubric.map((it, i) => `<tr><td>${esc(it.name)}<br><span class="hint">满分${it.max}分</span></td><td>${esc(it.desc)}</td><td><input type="number" min="0" max="${it.max}" step="0.5" value="${scores[i]}" ${ans.trim() ? '' : 'disabled'} data-input="case-score" data-id="${q.id}" data-i="${i}" data-max="${it.max}"></td></tr>`).join('')}
      </tbody></table><div class="total-row">自评合计：<span id="caseTotal" data-id="${q.id}">${sum} / 20</span></div></div>` : ''}
    <div class="case-block"><h4>来源</h4><div class="case-text">${esc(q.source)}，${esc(q.origin)}</div></div>`;
}

/* ---------------- Exam ---------------- */
function examSetupHTML() {
  if (exam) return examHTML();
  return `<section class="card hero">
    <h1 style="font-size:25px">期末模拟考试</h1>
    <p>选择30题×1分 + 判断10题×2分 + 阅读2篇15题×2分 + 案例抽2题任选1题20分，满分100分，限时110分钟。</p>
    <div class="grid g4" style="margin-top:16px">
      <div class="card stat"><b>25+5</b><span>选择：学习通25+模拟5</span></div>
      <div class="card stat"><b>8+2</b><span>判断：学习通8+模拟2</span></div>
      <div class="card stat"><b>8+7</b><span>阅读：两篇共15题</span></div>
      <div class="card stat"><b>2选1</b><span>案例：抽2题选1题</span></div>
    </div>
    <div class="case-block"><h4>阅读抽题</h4>
      <div class="toolbar" style="margin-top:4px">
        <button class="btn primary" data-act="start-exam" data-mode="A">默认：只抽Text A</button>
        <button class="btn" data-act="start-exam" data-mode="B">只抽Text B</button>
        <button class="btn" data-act="start-exam" data-mode="mix">混合：1篇A+1篇B</button>
      </div>
    </div>
  </section>`;
}

function startTimer() {
  if (timerId) clearInterval(timerId);
  timerId = setInterval(() => {
    if (!exam || exam.result) { stopTimer(); return; }
    const left = Math.max(0, exam.endAt - Date.now());
    const el = document.getElementById('timer');
    if (el) {
      const m = Math.floor(left / 60000), s = Math.floor(left % 60000 / 1000);
      el.textContent = `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
      el.classList.toggle('warn', left < 10 * 60000);
    }
    if (left <= 0) finishExam(true);
  }, 1000);
}
function stopTimer() { if (timerId) { clearInterval(timerId); timerId = null; } }

function examHTML() {
  if (!exam) return examSetupHTML();
  if (exam.result) return resultHTML();
  const sc = exam.screens[exam.idx];
  const total = exam.screens.length;
  const left = Math.max(0, exam.endAt - Date.now());
  const mm = String(Math.floor(left / 60000)).padStart(2, '0'), ss = String(Math.floor(left % 60000 / 1000)).padStart(2, '0');
  let body = '';
  if (sc.kind === 'q') {
    const q = QMAP[sc.qid];
    if (q.reading) body += renderPassage(q.reading);
    body += `<div class="q-meta" style="margin-top:14px"><span class="chip">${typeLabel(q)} 第${exam.idx + 1}题</span></div>
      <div class="q-stem">${esc(q.q)}</div>`;
    const sel = exam.answers[q.id] || '';
    if (q.type === 'tf') body += `<div class="tf-row">${['对', '错'].map(k => examOptBtn(q, k, k, sel)).join('')}</div>`;
    else body += `<div class="opts">${q.opts.map((o, i) => examOptBtn(q, String.fromCharCode(65 + i), o, sel)).join('')}</div>`;
  } else {
    body += `<div class="q-meta"><span class="badge key">案例分析，二选一</span><span class="chip">第${exam.idx + 1}屏 / 共${total}屏</span></div>
      <h2 style="font-size:20px;margin:8px 0 10px">任选1题作答（20分）</h2>
      <div class="case-pick">${sc.cases.map(id => {
        const c = QMAP[id];
        const chosen = exam.chosenCase === id;
        return `<div class="case-option ${chosen ? 'sel' : ''}" data-act="choose-case" data-id="${id}">
          <div style="display:flex;justify-content:space-between;gap:10px;align-items:center"><b>${esc(c.title)}</b><span class="badge ${chosen ? 'ok' : 'origin'}">${chosen ? '已选作答' : '选择'}</span></div>
          <div class="case-bg" style="margin-top:8px">${esc(c.background)}</div>
          <div class="case-text" style="margin-top:6px"><b>写作要求：</b>${esc(c.requirements)}</div>
          ${chosen ? `<textarea style="margin-top:10px" data-input="exam-case" data-id="${id}" placeholder="写出你的案例分析...">${esc(exam.answers['case:' + id] || '')}</textarea>` : ''}
        </div>`;
      }).join('')}</div>`;
  }
  const groups = [
    ['选择题', exam.screens.map((s, i) => ({ s, i })).filter(x => x.s.sec === 'choice')],
    ['判断题', exam.screens.map((s, i) => ({ s, i })).filter(x => x.s.sec === 'tf')],
    ['阅读理解', exam.screens.map((s, i) => ({ s, i })).filter(x => x.s.sec && x.s.sec.startsWith('read'))],
    ['案例分析', exam.screens.map((s, i) => ({ s, i })).filter(x => x.s.kind === 'case')],
  ];
  const side = `<aside class="card exam-side">
    <div class="side-head">答题卡<button class="btn sm primary" data-act="exam-submit">交卷</button></div>
    ${groups.map(([name, arr]) => `<div class="side-sec"><h4>${name}</h4><div class="nav-grid">${arr.map(x => {
      const isCur = x.i === exam.idx;
      let done = false;
      if (x.s.kind === 'q') done = !!exam.answers[x.s.qid];
      else done = !!exam.chosenCase && !!exam.answers['case:' + exam.chosenCase]?.trim();
      return `<button class="${isCur ? 'cur' : ''} ${done ? 'done' : ''}" data-act="exam-jump" data-i="${x.i}">${x.i + 1}</button>`;
    }).join('')}</div></div>`).join('')}
  </aside>`;
  return `<div class="exam-layout"><div class="exam-main">
    <div class="toolbar exam-toolbar">
      <span class="chip">${exam.mode === 'A' ? '仅Text A' : exam.mode === 'B' ? '仅Text B' : 'Text A与Text B混合'}</span>
      <span class="chip">共${total}屏</span>
      <span class="timer" id="timer">${mm}:${ss}</span>
      <button class="btn sm ghost" data-act="exam-submit">提前交卷</button>
    </div>
    <section class="card q-card">${body}
      <div class="q-nav">
        <button class="btn sm ghost" data-act="exam-prev" ${exam.idx === 0 ? 'disabled' : ''}>← 上一题</button>
        <button class="btn sm" data-act="exam-next" ${exam.idx === total - 1 ? 'disabled' : ''}>下一题 →</button>
      </div>
    </section></div>${side}</div>`;
}

function examOptBtn(q, k, text, sel) {
  const cls = 'opt' + (q.type === 'multi' ? (sel.includes(k) ? ' sel' : '') : (sel === k ? ' sel' : ''));
  return `<button class="${cls}" data-act="exam-opt" data-k="${esc(k)}"><span class="k">${esc(k)}${q.type === 'multi' && sel.includes(k) ? '✓' : ''}</span>${k === '对' || k === '错' ? '' : `<span class="txt">${esc(text)}</span>`}</button>`;
}

function finishExam(auto = false) {
  if (!exam || exam.result) return;
  if (!auto) {
    const unanswered = exam.screens.filter(s => s.kind === 'q' && !exam.answers[s.qid]).length;
    const noCase = !exam.chosenCase || !(exam.answers['case:' + exam.chosenCase] || '').trim();
    if (!confirm(`确定交卷吗？未作答客观题${unanswered}道${noCase ? '，案例尚未作答' : ''}。`)) return;
  }
  stopTimer();
  exam.result = gradeExam(exam, QMAP, auto);
  for (const d of exam.result.detail) if (d.user) record(QMAP[d.qid], d.ok);
  store.exam = exam;
  save();
  view = 'result';
  render();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function resultHTML() {
  if (!exam) return examSetupHTML();
  const r = exam.result;
  if (!r) return examSetupHTML();
  const c = r.caseId ? QMAP[r.caseId] : null;
  let caseScore = 0;
  if (c) {
    r.scores = r.scores.map((v, i) => Math.max(0, Math.min(c.rubric[i].max, Number(v) || 0)));
    caseScore = r.scores.reduce((a, b) => a + Number(b), 0);
  }
  const total = Number((r.objective + caseScore).toFixed(2));
  const missed = r.detail.filter(d => !d.ok && d.user).length;
  const skipped = r.detail.filter(d => !d.user).length;
  const review = r.detail;
  return `<section class="card result-hero">
    <div style="font-size:13px;color:var(--dim)">模拟考试结果${r.auto ? '（超时自动交卷）' : ''}</div>
    <div class="result-score" id="totalScore">${total}<span style="font-size:16px;color:var(--dim)"> / 100</span></div>
    <div class="result-split">
      <span class="chip">选择 ${r.choiceScore} / 30</span>
      <span class="chip">判断 ${r.tfScore} / 20</span>
      <span class="chip">阅读 ${r.readScore} / 30</span>
      <span class="chip">案例自评 <b id="caseScoreText">${caseScore}</b> / 20</span>
      <span id="passBadge" class="badge ${total >= 60 ? 'ok' : 'bad'}">${total >= 60 ? '达到60分线' : '未达60分'}</span>
    </div>
    <div class="q-actions"><button class="btn primary" data-act="go" data-v="home">回首页</button><button class="btn" data-act="reset-exam">再考一次</button>
      ${missed ? `<button class="btn" data-act="exam-retry">重练错题（${missed}）</button>` : ''}
      ${skipped ? `<button class="btn" data-act="exam-missing">补做未答题（${skipped}）</button>` : ''}</div>
  </section>
  ${c ? `<section class="card q-card">
    <div class="q-meta">${badges(c)}<span class="chip">20分</span></div>
    <h2 style="font-size:19px;margin:8px 0">${esc(c.title)}</h2>
    <div class="case-block"><h4>Background</h4><div class="case-bg">${esc(c.background)}</div></div>
    <div class="case-block"><h4>写作要求</h4><div class="case-text">${esc(c.requirements)}</div></div>
    <div class="case-block"><h4>你的作答</h4><div class="case-text">${esc(exam.answers['case:' + c.id] || '（未作答）')}</div></div>
    <div class="case-block"><h4>跨文化理论分析要点</h4><div class="case-text">${esc(c.theory)}</div></div>
    <div class="case-block"><h4>${r.answeredCase ? '案例自评' : '本题未作答，计0分'}</h4>
      <table class="rubric"><thead><tr><th>评分项</th><th>说明</th><th>得分</th></tr></thead><tbody>
      ${c.rubric.map((it, i) => `<tr><td>${esc(it.name)}<br><span class="hint">满分${it.max}分</span></td><td>${esc(it.desc)}</td><td><input type="number" min="0" max="${it.max}" step="0.5" value="${r.scores[i]}" ${r.answeredCase ? '' : 'disabled'} data-input="result-score" data-i="${i}" data-max="${it.max}"></td></tr>`).join('')}
      </tbody></table><div class="total-row">案例自评合计：<span id="resultCaseTotal">${caseScore} / 20</span></div></div>
    <div class="case-block"><h4>来源</h4><div class="case-text">${esc(c.source)}</div></div>
  </section>` : ''}
  <section class="section"><div class="sec-head"><h2>客观题答案解析</h2><p>答错${missed}题，未答${skipped}题</p></div>
    ${review.map((d, i) => {
      const q = QMAP[d.qid];
      return `<div class="card list-item"><div class="q-meta"><span class="chip">第${i+1}题</span>${badges(q)}<span class="badge ${d.ok ? 'ok' : 'bad'}">${d.ok ? '答对' : (d.user ? '答错' : '未答')}</span></div>
        <div class="q-stem">${esc(q.q)}</div>
        ${checkedOptions(q, d.user)}
        <div class="feedback ${d.ok ? 'ok' : 'bad'}"><b>你的答案：${esc(d.user || '未作答')}，正确答案：${esc(q.ans)}</b>
        ${explanation(q)}</div></div>`;
    }).join('')}
  </section>`;
}

/* ---------------- Wrong / fav / search ---------------- */
function listViewHTML(title, list, emptyText) {
  return `<div class="sec-head"><h2>${esc(title)}</h2><p>共${list.length}题</p></div>
  ${list.length ? `<div class="toolbar"><button class="btn primary sm" data-act="start" data-scope="${view === 'wrong' ? 'wrong' : 'fav'}" data-val="" data-filter="all">开始练${title}</button></div>` : `<div class="card empty">${esc(emptyText)}</div>`}
  ${list.map(q => `<div class="card list-item"><div class="q-meta">${badges(q)}<span class="badge ${q.type === 'case' ? 'key' : 'origin'}">${q.type === 'case' ? '案例' : ''}</span></div>
    <div class="q-stem">${esc(q.type === 'case' ? q.title : q.q)}</div>
    ${q.type === 'case' ? `<div class="hint">${esc(q.requirements)}</div>` : `<details><summary class="btn sm ghost">查看答案与解析</summary>${checkedOptions(q)}<b>答案：${esc(q.ans)}</b>${explanation(q)}</details>`}
    <div class="q-actions"><button class="btn sm" data-act="start" data-scope="single" data-val="${q.id}" data-filter="all">单题查看</button><button class="btn sm ghost" data-act="toggle-fav" data-id="${q.id}">${store.fav[q.id] ? '★ 取消收藏' : '☆ 收藏'}</button></div></div>`).join('')}`;
}

function pointHTML(p) {
  const list = ALL.filter(q => q.point === p);
  const units = Array.from(new Set(list.map(q => q.unit))).sort((a, b) => a - b);
  return `<div class="toolbar"><button class="btn sm ghost" data-act="go" data-v="units">← 返回章节</button><span class="chip">考点：${esc(p)}</span><span class="chip">${list.length}题</span></div>
  <div class="sec-head"><h2>${esc(p)}</h2></div>
  <div class="toolbar"><button class="btn primary sm" data-act="start" data-scope="point" data-val="${esc(p)}" data-filter="all">练该考点（${list.length}）</button>${units.map(u => `<button class="btn sm ghost" data-act="unit" data-u="${u}">Unit${u}</button>`).join('')}</div>
  ${list.map(q => `<div class="card list-item"><div class="q-meta">${badges(q)}</div>
    <div class="q-stem">${esc(q.type === 'case' ? q.title : q.q)}</div>
    ${q.type === 'case' ? `<div class="text-c" style="font-size:13.5px;color:var(--txt-2)">${esc(q.requirements)}</div>` : `<div class="text-c" style="font-size:13.5px;color:var(--txt-2)">答案：${esc(q.ans)}，${esc(q.source)}</div>`}
    <div class="q-actions"><button class="btn sm" data-act="start" data-scope="single" data-val="${q.id}" data-filter="all">单题查看</button><button class="btn sm ghost" data-act="toggle-fav" data-id="${q.id}">${store.fav[q.id] ? '★ 取消收藏' : '☆ 收藏'}</button></div></div>`).join('')}`;
}

function searchHTML() {
  const term = searchTerm.trim().toLowerCase();
  let results = [];
  if (term) results = ALL.filter(q => {
    const hay = [q.q, q.exp, q.title, q.reading && RMAP[q.reading].title, q.background, q.theory, q.requirements, q.source, q.point, ...(q.opts || [])].filter(Boolean).join(' ').toLowerCase();
    return hay.includes(term);
  });
  return `<div class="sec-head"><h2>搜索题库</h2><p>搜索题干、选项、案例标题与理论关键词</p></div>
  <div class="toolbar"><input id="searchInput" value="${esc(searchTerm)}" placeholder="如：monochronic、普普萨、Blind Box..." style="min-width:260px"><button class="btn primary sm" data-act="do-search">搜索</button>${term ? `<span class="chip">${results.length}条</span>` : ''}</div>
  ${results.map(q => `<div class="card list-item"><div class="q-meta">${badges(q)}</div><div class="q-stem">${esc(q.type === 'case' ? q.title : q.q)}</div>
    ${q.type === 'case' ? `<div class="hint">${esc(q.background.slice(0, 120))}…</div>` : `<details><summary class="btn sm ghost">查看答案与解析</summary>${checkedOptions(q)}<b>答案：${esc(q.ans)}</b>${explanation(q)}</details>`}
    <div class="q-actions"><button class="btn sm" data-act="start" data-scope="single" data-val="${q.id}" data-filter="all">打开题目</button></div></div>`).join('')}`;
}

function render() {
  if (view === 'practice' && session) {
    if (session.done) {
      if (session === store.session) delete store.session;
    } else if (!store.session || session.idx || Object.keys(session.sel).length || Object.keys(session.submitted).length) {
      store.session = session;
    }
    save();
  }
  if (view === 'exam' && exam) { store.exam = exam; save(); }
  const prevPassage = document.getElementById('passageBody');
  const passageScroll = prevPassage?.scrollTop;
  renderNav();
  let html = '';
  if (view === 'home') html = homeHTML();
  else if (view === 'study') html = studyHTML();
  else if (view === 'study-unit') html = studyUnitHTML(Number(viewArg));
  else if (view === 'study-review') html = studyReviewHTML();
  else if (view === 'units') html = unitsHTML();
  else if (view === 'unit') html = unitHTML(Number(viewArg));
  else if (view === 'point') html = pointHTML(viewArg);
  else if (view === 'types') html = typesHTML();
  else if (view === 'practice') html = practiceHTML();
  else if (view === 'exam') html = examHTML();
  else if (view === 'result') html = resultHTML();
  else if (view === 'wrong') html = listViewHTML('错题本', buildList('wrong', '', 'all'), '暂无错题。开始练习后，答错的题会自动收进这里。');
  else if (view === 'fav') html = listViewHTML('收藏', buildList('fav', '', 'all'), '暂无收藏。练习题右上角可收藏题目。');
  else if (view === 'search') html = searchHTML();
  else html = homeHTML();
  app.innerHTML = `<main class="wrap">${html}</main>${view === 'study-unit' && S_UMAP[Number(viewArg)] ? studyTocHTML(S_UMAP[Number(viewArg)]) : ''}`;
  if (view === 'practice' && session?.done) afterPractice(Object.keys(session.submitted).length, session.list.length, 'practice', app.querySelector('.q-card'));
  const passage = document.getElementById('passageBody');
  if (passage && prevPassage?.dataset.rid === passage.dataset.rid) passage.scrollTop = passageScroll;
  if (view === 'study-unit') updateTocActive();
}

/* ---------------- Events ---------------- */
document.addEventListener('click', e => {
  const btn = e.target.closest('[data-act]');
  if (!btn) return;
  const act = btn.dataset.act;
  if (view === 'exam' && exam && !exam.result && Date.now() >= exam.endAt) {
    finishExam(true);
    return;
  }
  if (act === 'go') {
    view = btn.dataset.v; viewArg = null; stopTimer();
    if (view === 'exam' && exam && !exam.result) {
      if (Date.now() >= exam.endAt) { finishExam(true); return; }
      startTimer();
    }
    if (view === 'exam' && exam?.result) view = 'result';
    render(); window.scrollTo({top: 0}); return;
  }
  if (act === 'resume') {
    session = store.session;
    view = 'practice'; passageOpen = true; caseReveal = false;
    render(); window.scrollTo({top: 0}); return;
  }
  if (act === 'next-learning') {
    const list = [...buildList('type', 'choice', 'exam'), ...buildList('type', 'tf', 'learning')];
    startSession(list.filter(q => !(q.id in store.answers)).slice(0, 10), '学习通练习'); return;
  }
  if (act === 'exam-retry' || act === 'exam-missing') {
    const wrong = act === 'exam-retry';
    const list = exam.result.detail.filter(d => !d.ok && !!d.user === wrong).map(d => QMAP[d.qid]);
    startSession(list, wrong ? '本卷错题' : '本卷未答题', {view: 'result', label: '成绩'}); return;
  }
  if (act === 'retry-wrong' || act === 'retry-skipped') {
    const list = session.list.map(id => QMAP[id]).filter(q => act === 'retry-wrong'
      ? session.submitted[q.id] && q.type !== 'case' && !isCorrect(q, session.sel[q.id])
      : !session.submitted[q.id]);
    startSession(list, act === 'retry-wrong' ? '重练错题' : '未答题', session.returnTo); return;
  }
  if (act === 'study-unit' || act === 'study-review' || act === 'study-q') {
    if (act === 'study-unit') {
      view = 'study-unit'; viewArg = Number(btn.dataset.u); studyCardFilter = 'all';
      render(); window.scrollTo({ top: 0, behavior: 'smooth' }); return;
    }
    if (act === 'study-review') {
      view = 'study-review'; viewArg = null;
      render(); window.scrollTo({ top: 0, behavior: 'smooth' }); return;
    }
    const q = QMAP[btn.dataset.id];
    if (!q) { toast('题目未找到'); return; }
    const back = view === 'study-unit' ? { view: 'study-unit', arg: viewArg }
      : view === 'study-review' ? { view: 'study-review', arg: null }
      : { view: 'study', arg: null };
    startSession([q], `学习通必背，Unit${q.unit}`, back);
    return;
  }
  if (act === 'toc-toggle') {
    tocPinned = !tocPinned;
    const toc = document.getElementById('study-toc');
    if (toc) {
      toc.classList.toggle('open', tocPinned);
      const tab = toc.querySelector('.toc-tab');
      if (tab) tab.setAttribute('aria-expanded', String(tocPinned));
    }
    return;
  }
  if (act === 'study-jump') {
    const id = btn.dataset.target;
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    tocLockUntil = Date.now() + 900;
    setTocActive(id);
    tocPinned = false;
    const toc = document.getElementById('study-toc');
    if (toc) toc.classList.remove('open');
    return;
  }
  if (act === 'study-common') {
    view = 'study'; viewArg = null; tocPinned = false;
    render();
    const el = document.getElementById('st-common');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    return;
  }
  if (act === 'card-reveal') {
    const key = `${btn.dataset.u}-${btn.dataset.i}`;
    openCards[key] = !openCards[key];
    render(); return;
  }
  if (act === 'card-mark') {
    store.cardState[cardKey(btn.dataset.u, btn.dataset.i)] = btn.dataset.mark;
    save(); render(); return;
  }
  if (act === 'card-filter') {
    studyCardFilter = btn.dataset.f || 'all';
    render(); return;
  }
  if (act === 'exit-practice') {
    const rt = session && session.returnTo;
    view = rt ? rt.view : 'study'; viewArg = rt ? rt.arg : null;
    render(); window.scrollTo({ top: 0, behavior: 'smooth' }); return;
  }
  if (act === 'unit' || act === 'point') {
    if (act === 'unit') { view = 'unit'; viewArg = Number(btn.dataset.u); }
    else { view = 'point'; viewArg = btn.dataset.p; }
    render(); window.scrollTo({ top: 0, behavior: 'smooth' }); return;
  }
  if (act === 'start') {
    const scope = btn.dataset.scope, val = btn.dataset.val || '', filter = btn.dataset.filter || 'all';
    const list = buildList(scope, val, filter);
    if (!list.length) { toast('当前筛选下没有题目'); return; }
    let title = '练习';
    if (scope === 'unit') title = `Unit${val}，${filter === 'all' ? '全部' : filter === 'must' ? '学习通必背' : filter === 'choice' ? '选择题' : filter === 'tf' ? '判断题' : filter === 'read' ? '阅读理解' : filter === 'case' ? '案例分析' : filter === 'mock' ? '模拟题' : filter === 'textbook' ? '阅读课文题' : '阅读模拟题'}`;
    else if (scope === 'type') title = `${val === 'choice' ? '选择题' : val === 'tf' ? '判断题' : val === 'read' ? '阅读理解' : '案例分析'}，${filter === 'learning' ? '学习通必背' : filter === 'mock' ? '模拟题' : filter === 'single' ? '单选' : filter === 'multi' ? '多选' : '全部'}`;
    else if (scope === 'reading') title = RMAP[val].label + ' ' + RMAP[val].title;
    else if (scope === 'point') title = `考点：${val}`;
    else if (scope === 'wrong') title = '错题本';
    else if (scope === 'fav') title = '收藏';
    if (scope === 'type' && filter === 'exam') title = {choice:'学习通单选',read:'六单元阅读新题',case:'六单元案例'}[val];
    const label = {search:'搜索', wrong:'错题本', fav:'收藏', point:'考点', unit:'章节', types:'题型'}[view];
    startSession(list, title, label ? {view, arg: viewArg, label} : null);
    return;
  }
  if (act === 'pick-opt') {
    if (!session || session.done) return;
    const q = curQ();
    if (q.type === 'case' || session.submitted[q.id]) return;
    const k = btn.dataset.k;
    if (q.type === 'multi') {
      let s = session.sel[q.id] || '';
      s = s.includes(k) ? s.replace(k, '') : (s + k).split('').sort().join('');
      session.sel[q.id] = s;
    } else session.sel[q.id] = k;
    render(); return;
  }
  if (act === 'submit-q') { submitCurrent(); return; }
  if (act === 'next-q') {
    if (!session) return;
    if (session.idx >= session.list.length - 1) { session.done = true; render(); window.scrollTo({top: 0}); return; }
    session.idx++; passageOpen = true; caseReveal = false; render(); window.scrollTo({ top: 0 }); return;
  }
  if (act === 'prev-q') {
    if (!session || session.idx === 0) return;
    session.idx--; passageOpen = true; caseReveal = false; render(); window.scrollTo({ top: 0 }); return;
  }
  if (act === 'finish-session') { if (session) { session.done = true; render(); } return; }
  if (act === 'restart-session') { if (session) { session.done = false; session.idx = 0; session.sel = {}; session.submitted = {}; passageOpen = true; caseReveal = false; render(); } return; }
  if (act === 'toggle-passage') { passageOpen = !passageOpen; render(); return; }
  if (act === 'font-minus' || act === 'font-plus') {
    store.passageSize = Math.max(14, Math.min(22, (Number(store.passageSize) || 17) + (act === 'font-plus' ? 1 : -1)));
    save(); render(); return;
  }
  if (act === 'toggle-fav') {
    const id = btn.dataset.id || (session && !session.done ? curQ().id : null);
    if (!id) return;
    if (store.fav[id]) delete store.fav[id]; else store.fav[id] = true;
    save(); toast(store.fav[id] ? '已收藏' : '已取消收藏');
    render(); return;
  }
  if (act === 'restore-case') {
    const {id} = curQ();
    session.sel[id] = store.caseAnswers[id];
    session.submitted[id] = true;
    render(); return;
  }
  if (act === 'reveal-case') { caseReveal = !caseReveal; render(); return; }
  if (act === 'start-exam') {
    if (!confirm('开始110分钟模拟考试？进度自动保存，离开后继续计时。')) return;
    exam = makeExam(btn.dataset.mode || 'A'); startTimer(); view = 'exam'; render(); window.scrollTo({ top: 0 }); return;
  }
  if (act === 'exam-opt') {
    if (!exam || exam.result) return;
    const sc = exam.screens[exam.idx];
    if (!sc || sc.kind !== 'q') return;
    const q = QMAP[sc.qid];
    const k = btn.dataset.k;
    if (q.type === 'multi') {
      let s = exam.answers[q.id] || '';
      s = s.includes(k) ? s.replace(k, '') : (s + k).split('').sort().join('');
      exam.answers[q.id] = s;
    } else exam.answers[q.id] = k;
    render(); return;
  }
  if (act === 'choose-case') {
    if (!exam || exam.result) return;
    if (e.target.closest('textarea, input, select')) return;
    exam.chosenCase = btn.dataset.id; render(); return;
  }
  if (act === 'exam-jump') { if (exam) { exam.idx = Number(btn.dataset.i); passageOpen = true; render(); window.scrollTo({ top: 0 }); } return; }
  if (act === 'exam-prev') { if (exam && exam.idx > 0) { exam.idx--; passageOpen = true; render(); window.scrollTo({ top: 0, behavior: 'smooth' }); } return; }
  if (act === 'exam-next') { if (exam && exam.idx < exam.screens.length - 1) { exam.idx++; passageOpen = true; render(); window.scrollTo({ top: 0, behavior: 'smooth' }); } return; }
  if (act === 'exam-submit') { finishExam(false); return; }
  if (act === 'reset-exam') {
    exam = null; delete store.exam;
    if (store.session?.returnTo?.view === 'result') store.session.returnTo = null;
    save(); view = 'exam'; render(); window.scrollTo({top: 0}); return;
  }
  if (act === 'do-search') {
    const inp = document.getElementById('searchInput');
    searchTerm = inp ? inp.value : ''; render(); return;
  }
});

document.addEventListener('input', e => {
  const el = e.target;
  if (el.matches('[data-input="case-practice"]')) {
    const id = el.dataset.id;
    const answered = !!el.value.trim();
    if (!(id in session.sel) || !answered) {
      delete store.caseScores[id];
      document.querySelector('[data-act="restore-case"]')?.remove();
      const total = document.getElementById('caseTotal');
      if (total) total.textContent = '0 / 20';
    }
    store.session = session;
    session.sel[id] = store.caseAnswers[id] = el.value;
    if (answered) session.submitted[id] = true;
    else delete session.submitted[id];
    for (const input of document.querySelectorAll('[data-input="case-score"]')) {
      input.disabled = !answered;
      if (!answered) input.value = 0;
    }
    save(); return;
  }
  if (el.matches('[data-input="case-score"]')) {
    const id = el.dataset.id, i = Number(el.dataset.i), max = Number(el.dataset.max);
    let v = Number(el.value);
    if (!isFinite(v)) v = 0;
    v = Math.max(0, Math.min(max, v));
    if (Number(el.value) !== v) el.value = v;
    if (!store.caseScores[id]) store.caseScores[id] = QMAP[id].rubric.map(() => 0);
    store.caseScores[id][i] = v; save();
    const sum = store.caseScores[id].reduce((a, b) => a + Number(b || 0), 0);
    const tot = document.getElementById('caseTotal');
    if (tot) tot.textContent = `${Number(sum.toFixed(2))} / 20`;
    return;
  }
  if (el.matches('[data-input="exam-case"]')) {
    if (Date.now() >= exam.endAt) { finishExam(true); return; }
    exam.answers['case:' + el.dataset.id] = el.value;
    document.querySelector('[data-act="exam-jump"].cur').classList.toggle('done', !!el.value.trim());
    save(); return;
  }
  if (el.matches('[data-input="result-score"]')) {
    if (!exam?.result?.answeredCase) return;
    const r = exam.result, i = Number(el.dataset.i), max = Number(el.dataset.max);
    let v = Number(el.value); if (!isFinite(v)) v = 0; v = Math.max(0, Math.min(max, v));
    if (Number(el.value) !== v) el.value = v;
    r.scores[i] = v;
    save();
    const caseScore = r.scores.reduce((a, b) => a + Number(b), 0);
    const tot = Number((r.objective + caseScore).toFixed(2));
    const badge = document.getElementById('passBadge');
    badge.className = 'badge ' + (tot >= 60 ? 'ok' : 'bad');
    badge.textContent = tot >= 60 ? '达到60分线' : '未达60分';
    const ts = document.getElementById('totalScore'); if (ts) ts.innerHTML = `${Number(tot.toFixed(2))}<span style="font-size:16px;color:var(--dim)"> / 100</span>`;
    const cs = document.getElementById('caseScoreText'); if (cs) cs.textContent = Number(caseScore.toFixed(2));
    const rt = document.getElementById('resultCaseTotal'); if (rt) rt.textContent = `${Number(caseScore.toFixed(2))} / 20`;
    return;
  }
});

document.addEventListener('keydown', e => {
  if (!e.isComposing && e.key === 'Enter' && e.target && e.target.id === 'searchInput') {
    searchTerm = e.target.value; render();
  }
});

render();
installStudy({
  id:'quyu', store, persist:save, bank: () => ALL,
  start:(ids,title) => startSession(ids.map(id => QMAP[id]), title, {view:'home',label:'首页'}),
  more:{label: '课文与必背', open(t) {
    view = 'study-unit'; viewArg = t.unit; studyCardFilter = 'all';
    render(); window.scrollTo(0, 0);
  }}
});

window.addEventListener('scroll', () => { if (view === 'study-unit') updateTocActive(); }, { passive: true });
