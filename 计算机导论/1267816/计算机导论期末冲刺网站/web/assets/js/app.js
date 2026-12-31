import { afterPractice } from '../../../../../../framework/notices.js';
import { practiceFrame, practiceOptions, practiceMeta, restoreWork } from '../../../../../../framework/practice.js';
import { chapterRow, launch } from '../../../../../../framework/ui.js';
import { installStudy } from '../../../../../../framework/native.js';
import { openProgress } from '../../../../../../framework/progress.js';
import { BANK } from './data.js';
import { judgeSql, sqlResultHTML, resultTable } from './sqljudge.js';

import { markBlanks, objScore, objCorrect, examQuestions, recordOutcome } from './grading.js';
import { seedsFor } from './sql-tests.js';

const META = BANK.meta;
const CHAPTERS = BANK.chapters;
const KEYLIST = BANK.keyList;
const QS = BANK.questions;
const CHMAP = Object.fromEntries(CHAPTERS.map(c => [c.id, c]));
const QMAP = Object.fromEntries(QS.map(q => [q.id, q]));

const KEY = 'jidao.v1';
const {store, persist} = openProgress(KEY, {wrongStreak: {}, drafts: {}});
function save() {
  store.exam = exam;
  store.resultOpen = view === 'result';
  persist();
}

const SUBJECTIVE = new Set(['noun', 'comp', 'short', 'sqlwrite']);
const OBJECTIVE = new Set(['fill', 'tf', 'choice', 'multi']);
const TYPE_LABEL = { fill: '填空', tf: '判断', choice: '单选', multi: '多选', noun: '名词比较', comp: '综合', short: '简答', sqlwrite: '写SQL' };
const PRI_CLASS = { '核心': 'core', '常考': 'common', '了解': 'aware' };
const TYPE_ORDER = ['fill', 'tf', 'choice', 'multi', 'noun', 'comp', 'short'];
const PAPER_ORDER = ['fill', 'tf', 'choice', 'multi', 'noun', 'comp', 'short'];
const PAPER_COUNTS = { fill: 5, tf: 10, choice: 20, multi: 5, noun: 3, comp: 3, short: 2 };

const app = document.getElementById('app');
let view = 'home';
let viewArg = null;
let session = null;
let exam = store.exam ?? null;
if (exam && !exam.result) view = 'exam';
if (exam?.result && store.resultOpen) view = 'result';
let timerId = null;
let examSel = new Set(CHAPTERS.map(c => c.id));
const searchState = { term: '', ch: '', type: '' };

/* ---------------- 基础工具 ---------------- */
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const fmtNum = n => String(Math.round(Number(n || 0) * 100) / 100);
const priClass = p => PRI_CLASS[p] || 'aware';
const shuffle = a => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
const sample = (a, n) => shuffle(a).slice(0, n);
const typeLabel = q => {
  if (q.ch === 'sql' && q.id.startsWith('sql-read')) return '读SQL';
  if (q.ch === 'sql' && q.id.startsWith('sql-choice')) return '语法选择';
  return TYPE_LABEL[q.type] || q.type;
};

function toast(msg) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = msg; el.style.display = 'block';
  clearTimeout(toast._t);
  toast._t = setTimeout(() => { el.style.display = 'none'; }, 1800);
}
function openSync() { const m = document.getElementById('syncModal'); if (m) m.hidden = false; }
function closeSync() { const m = document.getElementById('syncModal'); if (m) m.hidden = true; }
let askResolve = null;
function askConfirm(msg) {
  return new Promise(res => {
    const m = document.getElementById('askModal');
    const txt = document.getElementById('askText');
    if (!m || !txt) { res(window.confirm(msg)); return; }
    if (askResolve) askResolve(false);
    askResolve = res;
    txt.textContent = msg;
    m.hidden = false;
    const ok = m.querySelector('[data-act="ask-ok"]');
    if (ok) ok.focus();
  });
}
function settleAsk(v) {
  const m = document.getElementById('askModal');
  if (m) m.hidden = true;
  const r = askResolve; askResolve = null;
  if (r) r(v);
}
function wrongCount() { return Object.keys(store.wrong).length; }
function favCount() { return Object.keys(store.fav).length; }
function doneCount() { return Object.keys(store.progress).length; }
function okCount() { return Object.keys(store.progress).filter(id => store.progress[id] === 'ok' && QMAP[id]).length; }
const TYPE_TAG = { fill: '填', tf: '判', choice: '单', multi: '多', noun: '名', comp: '综', short: '简' };
function validResume() {
  const r = store.resume;
  if (!r || !Array.isArray(r.ids) || !r.ids.length || r.done) return null;
  if (!r.ids.every(id => QMAP[id])) return null;
  return r;
}
function saveResume() {
  if (!session || session.done || !session.ids.length) return;
  if (validResume() && store.resume !== session && session.idx === 0 &&
      !Object.keys(session.submitted).length && !Object.keys(session.drafts).length &&
      !Object.keys(session.sel).length && !Object.keys(session.revealed).length) return;
  store.resume = session;
  save();
}
function clearResume() {
  if (store.resume) { delete store.resume; save(); }
}
function selfFull(q) { return q.rubric.reduce((a, it) => a + Number(it.p), 0); }

const REPO_ISSUE_URL = 'https://github.com/jnu-cs2026-reviewhub-team/jnu-cs2026-reviewhub/issues/new';
function reportUrl(site, q) {
  const id = q && q.id ? q.id : '';
  const title = '[题目纠错] ' + site + (id ? ' ' + id : '');
  const page = location.href.split('#')[0];
  const body = ['站点：' + site, id ? ('题号：' + id) : '', '页面：' + page, '', '问题描述（题面 / 答案 / 解析哪里不对）：', ''].filter(Boolean).join('\n');
  return REPO_ISSUE_URL + '?title=' + encodeURIComponent(title) + '&body=' + encodeURIComponent(body);
}

function badges(q,practice=false) {
  let h = '';
  if (!practice && q.ch === 'sql') h += `<button type="button" class="chip link" data-act="go" data-v="sql">SQL上机</button>`;
  else if (q.ch !== 'sql') h += `<button type="button" class="chip link" data-act="chapter" data-ch="${q.ch}">第${q.ch}章</button>`;
  h += `<span class="chip">${esc(q.point)}</span>`;
  let tags = '';
  if (q.priority === '重点') tags += `<span class="badge core">重点</span>`;
  if (String(q.origin).startsWith('AI')) tags += `<span class="badge origin">AI原创</span>`;
  const report = `<a class="report-link" href="${reportUrl('计算机导论期末冲刺站', q)}" target="_blank" rel="noopener">纠错</a>`;
  if (practice) return practiceMeta(typeLabel(q),tags,h,report);
  h += tags;
  h += `<span class="chip">${esc(typeLabel(q))}</span>`;
  return h + report;
}
function stemHTML(q) {
  let html = `<div class="q-stem">${esc(q.q)}</div>`;
  if (q.schema) html += `<pre class="code-block">${esc(q.schema)}</pre>`;
  for (const name of q.tables || []) html += `<b>${esc(name)}</b>${resultTable(BANK.tables[name])}`;
  if (q.query) html += `<pre class="code-block">${esc(q.query)}</pre>`;
  if (q.type === 'sqlwrite' && q.id !== 'sql-write-1') {
    html += `<details><summary>查看测试数据</summary>${seedsFor(q).map((sql, i) =>
      `<h4>第${i + 1}组</h4><pre class="code-block">${esc(sql)}</pre>`).join('')}</details>`;
  }
  return html;
}

function answerHTML(q) {
  return (q.answerTable ? resultTable(q.answerTable) : '') + esc(q.ans);
}

function reviewHTML(q) {
  return stemHTML(q) + (q.opts || []).map((o, i) => `<div class="exp">${String.fromCharCode(65 + i)}. ${esc(o)}</div>`).join('');
}

function regradeHTML(q, values, accepted, mode) {
  if (q.type !== 'fill') return '';
  return markBlanks(q, values).map((ok, i) => {
    if (ok || !String(values[i] || '').trim()) return '';
    const undo = accepted?.[i];
    return `<button type="button" class="btn sm" data-act="accept-fill" data-mode="${mode}" data-qid="${q.id}" data-i="${i}">第${i + 1}空${undo ? '撤销给分' : '我的写法也对'}</button>`;
  }).join('');
}
function answerDisplay(q, user) {
  if (q.type === 'fill') {
    const arr = Array.isArray(user) ? user : [];
    if (!arr.some(v => String(v || '').trim() !== '')) return '未作答';
    return arr.map((v, i) => `第${i + 1}空：${String(v || '').trim() || '（空）'}`).join('；');
  }
  return user || '未作答';
}
function userHasAnswer(q, ans, fillAns) {
  if (q.type === 'fill') {
    const v = fillAns ? (fillAns[q.id] || []) : (Array.isArray(ans) ? ans : []);
    return v.some(x => String(x || '').trim() !== '');
  }
  return !!ans;
}

/* ---------------- 列表构建 ---------------- */
function buildList(scope, val, filter) {
  let list = [], title = '练习';
  const core = filter === 'core';
  if (scope === 'ch') {
    const ch = Number(val);
    list = QS.filter(q => q.ch === ch);
    if (core) list = list.filter(q => q.priority === '重点');
    else if (filter.startsWith('type:')) {
      const t = filter.slice(5);
      list = list.filter(q => q.type === t);
      title = `第${ch}章 ${TYPE_LABEL[t] || ''}题`;
    } else title = `第${ch}章 ${CHMAP[ch].name}${core ? '（重点题）' : ''}`;
  } else if (scope === 'point') {
    const idx = String(val).indexOf('|');
    const ch = Number(String(val).slice(0, idx)), p = String(val).slice(idx + 1);
    list = QS.filter(q => q.ch === ch && q.point === p);
    if (core) list = list.filter(q => q.priority === '重点');
    title = `${CHMAP[ch].name}：${p}`;
  } else if (scope === 'type') {
    list = QS.filter(q => q.ch !== 'sql' && q.type === val);
    if (core) list = list.filter(q => q.priority === '重点');
    title = `${TYPE_LABEL[val] || ''}题${core ? '（重点）' : ''}`;
  } else if (scope === 'sql') {
    const all = QS.filter(q => q.ch === 'sql');
    const map = {
      write: all.filter(q => q.type === 'sqlwrite'),
      read: all.filter(q => q.id.startsWith('sql-read')),
      choice: all.filter(q => q.id.startsWith('sql-choice')),
      tf: all.filter(q => q.type === 'tf'),
      fill: all.filter(q => q.type === 'fill'),
      all
    };
    list = map[val] || all;
    title = val === 'all' ? 'SQL上机专项' : `SQL上机：${{ write: '写SQL', read: '读SQL选结果', choice: '语法选择', tf: '语法判断', fill: '语法填空' }[val] || ''}`;
  } else if (scope === 'key') {
    const k = KEYLIST[Number(val)];
    list = (k ? k.qids : []).map(id => QMAP[id]).filter(Boolean);
    title = k ? `重点：${k.text}` : '重点练习';
  } else if (scope === 'wrong') {
    list = QS.filter(q => store.wrong[q.id]);
    title = '错题本';
  } else if (scope === 'fav') {
    list = QS.filter(q => store.fav[q.id]);
    title = '收藏';
  } else if (scope === 'single') {
    list = QMAP[val] ? [QMAP[val]] : [];
    title = '单题练习';
  } else if (scope === 'random') {
    const pool = QS.filter(q => OBJECTIVE.has(q.type));
    list = sample(pool, Math.min(20, pool.length));
    title = '随机练习20题';
  }
  return { list, title };
}

async function startSession(list, title, back = null) {
  if (!list.length) { toast('当前范围内没有题目'); return; }
  session = { ids: list.map(q => q.id), idx: 0, sel: {}, drafts: {}, accepted: {}, submitted: {}, revealed: {}, rubric: {}, scores: {}, title, back, done: false };
  restoreWork(store, validResume(), session, session.ids);
  view = 'practice'; viewArg = null;
  render();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* ---------------- 视图：导航与首页 ---------------- */
function renderNav() {
  const navItems = [['home', '题库'], ['sql', 'SQL上机'], ['keylist', '考点'], ['exam', '模拟考试'], ['wrong', '错题本'], ['fav', '收藏']]
    .filter(([key]) => view !== 'home' || key !== 'exam');
  let active = view;
  if (view === 'chapter' || view === 'chapters' || view === 'types' || view === 'search') active = 'home';
  if (view === 'result' || view === 'paper') active = 'exam';
  if (view === 'practice' && session && session.back) {
    const bv = session.back.v;
    active = bv === 'chapter' || bv === 'chapters' || bv === 'types' || bv === 'search' ? 'home' : bv;
  }
  document.getElementById('nav').innerHTML = navItems.map(([k, label]) =>
    `<button type="button" data-act="go" data-v="${k}" class="${active === k ? 'on' : ''}">${label}${k === 'wrong' && wrongCount() ? `(${wrongCount()})` : ''}${k === 'fav' && favCount() ? `(${favCount()})` : ''}</button>`
  ).join('');
}

function chapterCard(c) {
  const qs = QS.filter(q => q.ch === c.id);
  const done = qs.filter(q => store.progress[q.id]).length;
  const wrong = qs.filter(q => store.wrong[q.id]).length;
  return chapterRow({
    title: '第' + c.id + '章 ' + c.name, done, total:qs.length, subtitle:wrong ? wrong + '道错题' : c.priority,
    act: `data-act="chapter" data-ch="${c.id}"`
  });
}

function homeHTML() {
  const total = QS.length;
  const done = doneCount(), ok = okCount(), wrong = wrongCount(), fav = favCount();
  const rs = validResume();
  const next = CHAPTERS.find(c => QS.some(q => q.ch === c.id && !store.progress[q.id]));
  const typeCards = TYPE_ORDER.map(t => {
    const all = QS.filter(q => q.ch !== 'sql' && q.type === t);
    return `<button type="button" class="type-card" data-act="start" data-scope="type" data-val="${t}">
      <div class="ic c-${t}">${TYPE_TAG[t]}</div>
      <h4>${TYPE_LABEL[t]}</h4>
      <div class="n">${all.length}题</div>
      <span class="acc">→</span>
    </button>`;
  }).join('');
  const upcoming = next ? '第' + next.id + '章 ' + next.name : '各章已练完';
  const home = launch({
    title: rs ? rs.title : upcoming,
    summary: rs ? '第' + (rs.idx + 1) + '/' + rs.ids.length + '题' :
      next ? '本章还有' + QS.filter(q => q.ch === next.id && !store.progress[q.id]).length + '题没练' : '可以做一份整卷，或单独练SQL。',
    primary: rs ? '<button data-resume class="btn primary" data-act="resume-session">继续答题</button>' :
      next ? `<button class="btn primary" data-act="start" data-scope="ch" data-val="${next.id}">${done ? '继续练习' : '开始第一章'}</button>` :
      '<button class="btn primary" data-act="go" data-v="sql">练SQL</button>',
    discard: rs ? '<button class="btn ghost" data-act="discard-resume">放弃</button>' : '',
    search: 'data-act="go" data-v="search"',
    tools: `<button data-act="start" data-scope="random">随机20题</button>
      <button data-act="go" data-v="paper">练习卷自测</button>
      <button data-act="go" data-v="exam">模拟考试</button>`,
    progress: `<span>${done ? '已练'+done+'/' : '共'}${total}题</span>${done ? '<span>答对'+ok+'题</span>' : ''}
      ${wrong ? '<button data-act="go" data-v="wrong">错题'+wrong+'</button>' : ''}
      ${exam?.result ? `<button data-act="go" data-v="result">上次成绩${fmtNum(resultTotals().total)}/${exam.result.fullScore}，查看答卷</button>` : ''}`
  });
  return `${home}
  <section class="block">
    <div class="sec-head"><div><h2>按章节练习</h2></div></div>
    <div class="rh-chapters">${CHAPTERS.map(chapterCard).join('')}</div>
  </section>
  <section class="block">
    <div class="sec-head"><div><h2>专项突破</h2></div></div>
    <div class="type-grid">${typeCards}</div>
  </section>
  <section class="block">
    <div class="sec-head">
      <div><h2>我的题库</h2></div>
      <div class="sync-actions">
        <button type="button" class="btn sm ghost" data-act="sync-export">同步到其它设备</button>
        <button type="button" class="btn sm ghost" data-act="sync-import-open">导入记录</button>
      </div>
    </div>
    <div class="mine-grid">
      <button type="button" class="card mine" data-act="go" data-v="wrong">
        <div class="big-ic" style="background:rgba(255,107,133,.12);color:var(--red)">✗</div>
        <div><h4>错题本</h4></div>
        <div class="count">${wrong}</div>
      </button>
      <button type="button" class="card mine" data-act="go" data-v="fav">
        <div class="big-ic" style="background:rgba(255,196,107,.12);color:var(--amber)">★</div>
        <div><h4>收藏夹</h4></div>
        <div class="count">${fav}</div>
      </button>
    </div>
  </section>`;
}

/* ---------------- 视图：章节 ---------------- */
function chaptersHTML() {
  return `<section class="page-head">
      <h1>按章节练习</h1>
    </section>
    <div class="section"><div class="rh-chapters">${CHAPTERS.map(chapterCard).join('')}</div></div>`;
}

function chapterHTML(ch) {
  const c = CHMAP[ch];
  if (!c) return homeHTML();
  const qs = QS.filter(q => q.ch === ch);
  const core = qs.filter(q => q.priority === '重点').length;
  const done = qs.filter(q => store.progress[q.id]).length;
  const wrong = qs.filter(q => store.wrong[q.id]).length;
  const types = TYPE_ORDER.map(t => ({ t, list: qs.filter(q => q.type === t) })).filter(x => x.list.length);
  const points = [];
  qs.forEach(q => { if (!points.includes(q.point)) points.push(q.point); });
  const keys = KEYLIST.map((k, i) => ({ k, i })).filter(x => x.k.ch === ch);
  return `<div class="toolbar"><button type="button" class="btn sm ghost" data-act="go" data-v="home">← 返回题库</button></div>
    <section class="page-head chapter-hero">
      <h1>${esc(c.name)}</h1>
      <div class="hero-actions">
        <button type="button" class="btn primary" data-act="start" data-scope="ch" data-val="${ch}">练本章全部（${qs.length}）</button>
        <button type="button" class="btn" data-act="start" data-scope="ch" data-val="${ch}" data-filter="core">重点题（${core}）</button>
      </div>
    </section>
    <div class="section">
      <div class="sec-head"><div><h2>按题型练习</h2></div></div>
      <div class="type-grid">${types.map(x => {
        const d = x.list.filter(q => store.progress[q.id]).length;
        return `<button type="button" class="type-card" data-act="start" data-scope="ch" data-val="${ch}" data-filter="type:${x.t}">
          <div class="ic c-${x.t}">${TYPE_TAG[x.t]}</div>
          <h4>${TYPE_LABEL[x.t]}</h4>
          <div class="n">${x.list.length}题</div>
          <span class="acc">→</span>
        </button>`;
      }).join('')}</div>
    </div>
    <div class="section">
      <div class="sec-head"><div><h2>按考点练习</h2></div></div>
      <div class="grid g2">${points.map(p => {
        const list = qs.filter(q => q.point === p);
        return `<div class="card entry">
          <h3>${esc(p)}</h3>
          <div class="q-actions"><button type="button" class="btn sm primary" data-act="start" data-scope="point" data-val="${esc(ch + '|' + p)}">练该考点（${list.length}）</button></div>
        </div>`;
      }).join('')}</div>
    </div>
    ${keys.length ? `<div class="section">
      <div class="sec-head"><div><h2>本章重点</h2></div></div>
      <div class="grid g2">${keys.map(({ k, i }) => {
        const n = k.qids.filter(id => QMAP[id]).length;
        return `<div class="card entry key-entry">
          <div class="key-head"><span class="badge origin">${esc(k.group)}</span></div>
          <h3>${esc(k.text)}</h3>
          <div class="key-note">${esc(k.note)}</div>
          <div class="q-actions"><button type="button" class="btn primary sm" data-act="start" data-scope="key" data-val="${i}">练该条（${n}）</button></div>
        </div>`;
      }).join('')}</div>
    </div>` : ''}`;
}

/* ---------------- 视图：SQL上机 ---------------- */
function sqlHTML() {
  const all = QS.filter(q => q.ch === 'sql');
  const groups = [
    ['write', '写SQL', '写', all.filter(q => q.type === 'sqlwrite')],
    ['read', '读SQL选结果', '读', all.filter(q => q.id.startsWith('sql-read'))],
    ['choice', '语法选择', '选', all.filter(q => q.id.startsWith('sql-choice'))],
    ['tf', '语法判断', '判', all.filter(q => q.type === 'tf')],
    ['fill', '语法填空', '填', all.filter(q => q.type === 'fill')]
  ];
  return `<section class="hero">
    <div>
      <h1>SQL上机</h1>
      <p class="lead">写SQL时用浏览器里的SQLite运行。标有MySQL的语法题按MySQL作答。</p>
      <div class="hero-actions">
        <button type="button" class="btn primary" data-act="start" data-scope="sql" data-val="all">练全部（${all.length}）</button>
        <button type="button" class="btn" data-act="go" data-v="home">返回题库</button>
      </div>
    </div>
    <div class="card hero-stats sql-stats">
      <div class="mini-stats">${groups.map(([key, name, ic, list]) => `<div class="mini"><b>${list.length}</b><span>${name}</span></div>`).join('')}</div>
    </div>
  </section>
  <section class="block">
    <div class="sec-head"><div><h2>分模块练习</h2></div></div>
    <div class="type-grid">${groups.map(([key, name, ic, list]) => `<button type="button" class="type-card" data-act="start" data-scope="sql" data-val="${key}">
      <div class="ic s-${key}">${ic}</div>
      <h4>${name}</h4>
      <div class="n">${list.length}题</div>
      <span class="acc">→</span>
    </button>`).join('')}</div>
  </section>
  <section class="block">
    <div class="sec-head"><div><h2>上机考点</h2></div></div>
    <div class="card q-card" style="margin-top:0">
      <ul class="tips">
        <li>创建表：<code>create table 表名(列名 类型 not null, ...);</code>，常用类型有 <code>char(n)</code>、<code>varchar(n)</code>、<code>int</code>。</li>
        <li>插入数据：<code>insert into 表名 values (值1, 值2, ...);</code>，多行用逗号分隔。</li>
        <li>查询：<code>select * from 表名;</code> 或 <code>select 列名 from 表名 where 条件;</code>。</li>
        <li>更新：<code>update 表名 set 列=值 where 条件;</code>。</li>
        <li>删除：<code>delete from 表名 where 条件;</code>。</li>
        <li>语句以英文分号结尾，字符串和条件值用英文单引号。</li>
      </ul>
    </div>
  </section>`;
}

/* ---------------- 视图：重点考点 ---------------- */
function keylistHTML() {
  const groups = ['单选题', '填空题', '判断题', '名词对比', '简答题', '大题'];
  const sections = groups.map(g => {
    const items = KEYLIST.map((k, i) => ({ k, i })).filter(x => x.k.group === g);
    if (!items.length) return '';
    return `<div class="section">
      <div class="sec-head"><div><h2>${g}</h2></div><p>${items.length}条</p></div>
      <div class="grid g2">${items.map(({ k, i }) => {
        const n = k.qids.filter(id => QMAP[id]).length;
        return `<div class="card entry key-entry">
          <div class="key-head"><button type="button" class="chip link" data-act="chapter" data-ch="${k.ch}">第${k.ch}章 ${esc(CHMAP[k.ch].name)}</button><span class="chip">${n}题</span></div>
          <h3>${esc(k.text)}</h3>
          <div class="key-note">${esc(k.note)}</div>
          <div class="q-actions"><button type="button" class="btn primary sm" data-act="start" data-scope="key" data-val="${i}">练该条（${n}）</button></div>
        </div>`;
      }).join('')}</div>
    </div>`;
  }).join('');
  return `<div class="toolbar"><button type="button" class="btn sm ghost" data-act="go" data-v="home">← 返回题库</button></div>
  <section class="page-head">
    <h1>${KEYLIST.length}条重点考点</h1>
  </section>${sections}`;
}

/* ---------------- 视图：练习卷自测与模拟考试 ---------------- */
function paperIntroHTML() {
  const total = PAPER_ORDER.reduce((a, t) => a + (PAPER_COUNTS[t] || 0), 0);
  const full = META.blueprint.reduce((a, b) => a + (b.type === 'noun' ? PAPER_COUNTS.noun * b.each : b.score), 0);
  return `<div class="toolbar"><button type="button" class="btn sm ghost" data-act="go" data-v="home">← 返回题库</button></div>
  <section class="page-head">
    <h1>练习卷自测</h1>
    <div class="hero-actions">
      <button type="button" class="btn primary" data-act="start-paper">开始练习卷自测</button>
      <button type="button" class="btn" data-act="go" data-v="exam">去模拟考试</button>
    </div>
    <div class="bp-grid">
      <div class="stat"><b>${total}题</b><span>卷面题量</span></div>
      <div class="stat"><b>${fmtNum(full)}分</b><span>卷面满分</span></div>
      <div class="stat"><b>${META.exam.minutes}分钟</b><span>限时</span></div>
      <div class="stat"><b>7大题</b><span>题型</span></div>
    </div>
  </section>`;
}

function examPool() {
  const out = {};
  let ok = true;
  META.blueprint.forEach(b => {
    const n = examQuestions(QS, b.type, examSel).length;
    out[b.type] = { have: n, need: b.count, ok: n >= b.count };
    if (n < b.count) ok = false;
  });
  return { out, ok };
}

function examSetupHTML() {
  const pool = examPool();
  const cards = META.blueprint.map(b => `<div class="stat"><b>${b.count}题</b><span>${esc(b.name)}，${b.type === 'fill' ? '每空1分' : `每题${fmtNum(b.each)}分`}</span></div>`).join('');
  const chBoxes = CHAPTERS.map(c => {
    const on = examSel.has(c.id);
    return `<label class="${on ? 'on' : ''}"><input type="checkbox" data-input="exam-ch" value="${c.id}" ${on ? 'checked' : ''}><span>第${c.id}章 ${esc(c.name)}</span></label>`;
  }).join('');
  const bad = META.blueprint.map(b => ({ b, p: pool.out[b.type] })).filter(x => !x.p.ok);
  return `<div class="toolbar"><button type="button" class="btn sm ghost" data-act="go" data-v="home">← 返回题库</button></div>
  <section class="page-head">
    <h1>模拟考试</h1>
    <div class="bp-grid">
      ${cards}
      <div class="stat"><b>${META.exam.minutes}分钟</b><span>限时，满分100分</span></div>
    </div>
  </section>
  <div class="section">
    <div class="sec-head"><div><h2>组卷范围</h2></div></div>
    <div class="card q-card" style="margin-top:0">
      <div class="ch-pick">${chBoxes}</div>
      ${bad.length ? `<div class="pool-line">${bad.map(x => `<span class="chip bad">${x.b.name} ${x.p.have}/${x.p.need}</span>`).join('')}<span class="chip bad">题池不足，请多选章节</span></div>` : ''}
      <div class="q-actions">
        <button type="button" class="btn primary" data-act="start-exam" ${pool.ok ? '' : 'disabled'}>开始考试</button>
        <button type="button" class="btn sm ghost" data-act="go" data-v="paper">练习卷自测</button>
      </div>
    </div>
  </div>`;
}

function buildExam(mode) {
  const sections = [];
  if (mode === 'paper') {
    PAPER_ORDER.forEach(t => {
      const bp = META.blueprint.find(b => b.type === t);
      const prefix = { fill: 'ref-fill-', tf: 'ref-tf-', choice: 'ref-choice-', multi: 'ref-multi-', noun: 'ref-noun-', comp: 'ref-comp-', short: 'ref-short-' }[t];
      const qids = [];
      for (let i = 1; i <= PAPER_COUNTS[t]; i++) {
        const id = prefix + i;
        if (QMAP[id]) qids.push(id);
      }
      sections.push({ type: t, name: bp.name, each: bp.each, note: bp.note || '', questions: qids, max: qids.length * bp.each });
    });
  } else {
    META.blueprint.forEach(b => {
      const pool = examQuestions(QS, b.type, examSel);
      const picked = sample(pool, b.count);
      sections.push({ type: b.type, name: b.name, each: b.each, note: b.note || '', questions: picked.map(q => q.id), max: b.count * b.each });
    });
  }
  const order = [];
  sections.forEach((s, si) => s.questions.forEach(qid => order.push({ qid, si })));
  exam = {
    mode, sections, order, idx: 0, answers: {}, fillAns: {}, drafts: {},
    startAt: Date.now(), endAt: Date.now() + META.exam.minutes * 60 * 1000, submitted: false, result: null
  };
}

function fmtTime(ms) {
  const s = Math.max(0, Math.floor(ms / 1000));
  const m = Math.floor(s / 60);
  return `${String(m).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
}
function startTimer() {
  stopTimer();
  const paint = () => {
    if (!exam || exam.result) return;
    const left = Math.max(0, exam.endAt - Date.now());
    const el = document.getElementById('timer');
    if (el) { el.textContent = fmtTime(left); el.classList.toggle('warn', left < 10 * 60 * 1000); }
    if (left <= 0) finishExam(true);
  };
  timerId = setInterval(paint, 1000);
  paint();
}
function stopTimer() { if (timerId) { clearInterval(timerId); timerId = null; } }

function examAnswered(it) {
  const q = QMAP[it.qid];
  if (q.type === 'fill') {
    const v = exam.fillAns[q.id] || [];
    return v.some(x => String(x || '').trim() !== '');
  }
  if (SUBJECTIVE.has(q.type)) return !!(exam.drafts[q.id] || '').trim();
  return !!exam.answers[q.id];
}
function updateAnswerCard() {
  const button = document.querySelector(`[data-act="exam-jump"][data-i="${exam.idx}"]`);
  button.classList.toggle('done', examAnswered(exam.order[exam.idx]));
}

function examOptBtn(q, k, text, sel) {
  let cls = 'opt';
  if (q.type === 'multi') { if (sel.includes(k)) cls += ' sel'; }
  else if (sel === k) cls += ' sel';
  return `<button type="button" class="${cls}" data-act="exam-opt" data-k="${esc(k)}"><span class="k">${esc(k)}${q.type === 'multi' && sel.includes(k) ? '✓' : ''}</span>${k === '对' || k === '错' ? '' : `<span class="txt">${esc(text)}</span>`}</button>`;
}

function examHTML() {
  if (!exam) return examSetupHTML();
  if (exam.result) return examSetupHTML();
  const item = exam.order[exam.idx];
  if (!item) return examSetupHTML();
  const q = QMAP[item.qid];
  const sec = exam.sections[item.si];
  const total = exam.order.length;
  const left = Math.max(0, exam.endAt - Date.now());
  let body = `<div class="q-meta"><span class="chip">${esc(sec.name)}</span><span class="chip">本题${fmtNum(sec.each)}分</span><span class="chip">第${exam.idx + 1}题/共${total}题</span></div>`;
  body += stemHTML(q);
  if (q.type === 'fill') {
    const vals = exam.fillAns[q.id] || [];
    body += `<div class="fill-list">${q.blanks.map((_, i) => `<div class="fill-row"><label for="ef-${q.id}-${i}">第${i + 1}空</label><input id="ef-${q.id}-${i}" type="text" autocomplete="off" data-input="exam-fill" data-qid="${q.id}" data-i="${i}" value="${esc(vals[i] || '')}"></div>`).join('')}</div>`;
  } else if (q.type === 'tf') {
    body += `<div class="tf-row">${['对', '错'].map(k => examOptBtn(q, k, k, exam.answers[q.id] || '')).join('')}</div>`;
  } else if (q.type === 'choice' || q.type === 'multi') {
    body += `<div class="opts">${q.opts.map((o, i) => examOptBtn(q, String.fromCharCode(65 + i), o, exam.answers[q.id] || '')).join('')}</div>`;
  } else {
    body += `<textarea class="${q.type === 'sqlwrite' ? 'code' : ''}" data-input="exam-draft" data-qid="${q.id}" placeholder="草稿区：写出作答要点，交卷后对照参考答案逐要点自评">${esc(exam.drafts[q.id] || '')}</textarea>`;
  }
  const side = `<aside class="card exam-side">
    <div class="side-head"><span>答题卡</span><button type="button" class="btn sm primary" data-act="exam-submit">交卷</button></div>
    ${exam.sections.map((s, si) => {
      if (!s.questions.length) return '';
      const idxs = [];
      exam.order.forEach((it, i) => { if (it.si === si) idxs.push({ it, i }); });
      return `<div class="side-sec"><h4>${esc(s.name)}</h4><div class="nav-grid">${idxs.map(({ it, i }) => `<button type="button" class="${i === exam.idx ? 'cur ' : ''}${examAnswered(it) ? 'done' : ''}" data-act="exam-jump" data-i="${i}">${i + 1}</button>`).join('')}</div></div>`;
    }).join('')}
  </aside>`;
  return `<div class="toolbar">
      <span class="chip">${exam.mode === 'paper' ? '练习卷自测' : '模拟考试'}</span>
      <span class="chip">共${total}题</span>
      <span class="timer" id="timer">${fmtTime(left)}</span>
      <button type="button" class="btn sm ghost" data-act="exam-submit">提前交卷</button>
    </div>
    <div class="exam-layout"><div class="exam-main">
      <section class="card q-card" style="margin-top:0">${body}
        <div class="q-nav">
          <button type="button" class="btn sm ghost" data-act="exam-prev" ${exam.idx === 0 ? 'disabled' : ''}>← 上一题</button>
          <button type="button" class="btn sm" data-act="exam-next" ${exam.idx === total - 1 ? 'disabled' : ''}>下一题 →</button>
          <span class="hint">${q.type === 'multi' ? '多选题：少选得1分，多选不得分' : SUBJECTIVE.has(q.type) ? '主观题交卷后对照要点自评' : q.type === 'fill' ? '每空1分' : ''}</span>
        </div>
      </section>
    </div>${side}</div>`;
}

async function finishExam(auto = false) {
  if (!exam || exam.result) return;
  if (auto) settleAsk(false);
  else {
    const un = exam.order.filter(it => !examAnswered(it)).length;
    if (!await askConfirm(`确定交卷吗？还有${un}题没答。`)) return;
  }
  stopTimer();
  const result = {
    mode: exam.mode, auto, submittedAt: Date.now(), sections: [], details: {}, self: {}, each: {},
    fullScore: 0
  };
  exam.sections.forEach(s => {
    let secScore = 0;
    s.questions.forEach(qid => {
      const q = QMAP[qid];
      result.each[qid] = s.each;
      if (SUBJECTIVE.has(q.type)) {
        result.self[qid] = { checks: q.rubric.map(() => false), saved: false, score: 0 };
        result.details[qid] = { user: exam.drafts[qid] || '', score: 0 };
      } else {
        const user = q.type === 'fill' ? (exam.fillAns[qid] || []) : exam.answers[qid] || '';
        const score = objScore(q, user, s.each);
        if (userHasAnswer(q, user)) recordOutcome(store, exam, qid, score === s.each);
        secScore += score;
        result.details[qid] = { user, score };
      }
    });
    result.sections.push({ type: s.type, name: s.name, each: s.each, max: s.max, questions: s.questions, score: secScore });
    result.fullScore += s.max;
  });
  exam.result = result;
  exam.submitted = true;
  view = 'result';
  render();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function resultSelfScore(qid) {
  const st = exam.result.self[qid];
  if (!st) return 0;
  const q = QMAP[qid];
  return q.rubric.reduce((a, it, i) => a + (st.checks[i] ? Number(it.p) : 0), 0);
}
function resultTotals() {
  const r = exam.result;
  const secScores = r.sections.map(s => s.questions.reduce((a, qid) => {
    const q = QMAP[qid];
    if (SUBJECTIVE.has(q.type)) return a + resultSelfScore(qid);
    const d = r.details[qid];
    return a + (d ? d.score : 0);
  }, 0));
  return { secScores, total: secScores.reduce((a, b) => a + b, 0) };
}
function refreshResultTotals() {
  if (!exam || !exam.result) return;
  const t = resultTotals();
  const ts = document.getElementById('totalScore');
  if (ts) ts.innerHTML = `${fmtNum(t.total)}<span> / ${exam.result.fullScore}</span>`;
  t.secScores.forEach((v, i) => {
    const chip = document.querySelector(`[data-res-chip="${i}"]`);
    if (chip) chip.textContent = `${exam.result.sections[i].name} ${fmtNum(v)} / ${exam.result.sections[i].max}`;
  });
}

function saveSelfGrade(id) {
  const r = exam.result;
  const st = r.self[id];
  const score = resultSelfScore(id);
  st.saved = true;
  r.details[id].score = score;
  recordOutcome(store, exam, id, score === r.each[id]);
  save();
  document.querySelector(`[data-act="save-self"][data-qid="${id}"]`).hidden = true;
  const badge = document.querySelector(`[data-self-status="${id}"]`);
  badge.className = 'badge ok';
  badge.textContent = '已自评';
  document.querySelector(`[data-self-total="${id}"]`).textContent = fmtNum(score);
  document.getElementById('resultWrong').textContent = `错题本（${wrongCount()}）`;
  document.querySelector('[data-act="retry-exam"]').hidden = missedQuestions().length === 0;
  refreshResultTotals();
  renderNav();
}

function missedQuestions() {
  const r = exam.result;
  return exam.order.filter(({ qid }) => r.details[qid].score < r.each[qid]).map(it => QMAP[it.qid]);
}

function resultHTML() {
  const r = exam.result;
  if (!r) return examSetupHTML();
  const totals = resultTotals();
  const modeLabel = r.mode === 'paper' ? '练习卷自测' : '模拟考试';
  const selfQs = exam.order.map(it => QMAP[it.qid]).filter(q => SUBJECTIVE.has(q.type));
  const objQs = exam.order.map(it => QMAP[it.qid]).filter(q => !SUBJECTIVE.has(q.type));
  const missed = missedQuestions();
  const selfHTML = selfQs.length ? `<div class="section">
    <div class="sec-head"><h2>主观题参考答案与自评</h2><p>勾选后自动计分</p></div>
    ${selfQs.map(q => {
      const st = r.self[q.id];
      const draft = r.details[q.id].user.trim();
      const fullS = selfFull(q);
      const score = resultSelfScore(q.id);
      return `<section class="card q-card" data-self-card="${q.id}">
        <div class="q-meta">${badges(q)}<span class="badge ${st.saved ? 'ok' : 'origin'}" data-self-status="${q.id}">${st.saved ? '已自评' : draft ? '待自评' : '未作答'}</span><span class="chip">本题${fmtNum(fullS)}分</span></div>
        ${stemHTML(q)}
        <div class="feedback"><b>你的答案</b><div class="exp">${esc(draft || '未作答')}</div></div>
        <div class="feedback"><b>参考答案</b><div class="exp">${answerHTML(q)}</div><div class="exp">${esc(q.exp)}</div></div>
        ${draft ? `<ul class="rubric">${q.rubric.map((it, i) => `<li><input type="checkbox" id="rs-${q.id}-${i}" data-input="result-rubric" data-qid="${q.id}" data-i="${i}" ${st.checks[i] ? 'checked' : ''}><label class="r-text" for="rs-${q.id}-${i}">${esc(it.t)}</label><span class="r-point">${fmtNum(it.p)}分</span></li>`).join('')}</ul>
        <div class="self-total">自评合计：<span data-self-total="${q.id}">${fmtNum(score)}</span> / ${fmtNum(fullS)}分
          <button type="button" class="btn sm" data-act="save-self" data-qid="${q.id}" ${st.saved ? 'hidden' : ''}>记为0分</button>
        </div>` : ''}
      </section>`;
    }).join('')}
  </div>` : '';
  const objHTML = objQs.length ? `<div class="section">
    <div class="sec-head"><h2>客观题答案解析</h2><p>共${objQs.length}题</p></div>
    ${objQs.map(q => {
      const d = r.details[q.id];
      const each = r.each[q.id] || 1;
      const answered = userHasAnswer(q, d.user, null);
      const cls = d.score >= each ? 'ok' : d.score > 0 ? 'warn' : answered ? 'bad' : 'origin';
      const txt = d.score >= each ? '答对' : d.score > 0 ? '部分正确' : answered ? '答错' : '未答';
      return `<div class="card list-item">
        <div class="q-meta">${badges(q)}<span class="chip">${esc(r.sections.find(s => s.questions.includes(q.id)).name)}</span><span class="badge ${cls}">${txt}，${fmtNum(d.score)}/${fmtNum(each)}分</span></div>
        ${reviewHTML(q)}
        <div class="hint">你的答案：${esc(answerDisplay(q, d.user))}，正确答案：${esc(q.ans)}</div>
        ${regradeHTML(q, d.user, d.accepted, 'exam')}
        <div class="feedback" style="margin-top:8px"><div class="exp">${esc(q.exp)}</div><div class="src">来源：${esc(q.source)}</div></div>
      </div>`;
    }).join('')}
  </div>` : '';
  return `<section class="card result-hero">
    <div class="hint">${modeLabel}结果${r.auto ? '（超时自动交卷）' : ''}</div>
    <div class="result-score" id="totalScore">${fmtNum(totals.total)}<span> / ${r.fullScore}</span></div>
    <div class="result-split">${r.sections.map((s, si) => `<span class="res-chip" data-res-chip="${si}">${esc(s.name)} ${fmtNum(totals.secScores[si])} / ${s.max}</span>`).join('')}</div>
    <div class="q-actions">
      <button type="button" class="btn primary" data-act="go" data-v="home">回首页</button>
      <button type="button" class="btn" data-act="retry-exam" ${missed.length ? '' : 'hidden'}>重做未满分题</button>
      <button type="button" class="btn" data-act="reset-exam">再考一次</button>
      <button type="button" class="btn sm ghost" data-act="go" data-v="wrong" id="resultWrong">错题本（${wrongCount()}）</button>
    </div>
  </section>
  ${selfHTML}
  ${objHTML}`;
}

/* ---------------- 视图：练习 ---------------- */
function practiceBackLabel() {
  const b = session && session.back;
  if (!b) return '返回首页';
  if (b.v === 'result') return '返回答卷';
  return `返回${{ home: '首页', chapters: '章节', chapter: '章节', types: '题型', sql: 'SQL上机', keylist: '重点考点', wrong: '错题本', fav: '收藏', search: '搜索' }[b.v] || ''}`;
}

function curQ() { return session ? QMAP[session.ids[session.idx]] : null; }

function practiceHTML() {
  if (!session) return homeHTML();
  if (session.done) {
    const total = session.ids.length;
    const answered = Object.keys(session.submitted).length;
    let objOk = 0, selfFullCount = 0;
    session.ids.forEach(id => {
      const q = QMAP[id];
      if (!session.submitted[id]) return;
      if (SUBJECTIVE.has(q.type)) { if ((session.scores[id] || 0) >= selfFull(q) - 1e-9) selfFullCount++; }
      else if (objCorrect(q, session.sel[id], session.accepted[id])) objOk++;
    });
    return `<section class="card q-card">
      <h2 style="font-size:20px">练习完成</h2>
      <p class="hint" style="margin-top:6px">${esc(session.title)}</p>
      <div class="grid g4" style="margin-top:16px">
        <div class="card stat"><b>${total}</b><span>题目</span></div>
        <div class="card stat"><b>${answered}</b><span>已作答</span></div>
        <div class="card stat"><b>${objOk}</b><span>客观题答对</span></div>
        <div class="card stat"><b>${selfFullCount}</b><span>主观题满分</span></div>
      </div>
      <div class="q-actions">
        ${total > objOk + selfFullCount ? '<button type="button" class="btn primary" data-act="retry-session">重做错题和跳过的题</button>' : ''}
        <button type="button" class="btn" data-act="restart-session">再练一遍</button>
        <button type="button" class="btn" data-act="exit-practice">${practiceBackLabel()}</button>
        <button type="button" class="btn sm ghost" data-act="go" data-v="home">回首页</button>
      </div>
    </section>`;
  }
  const q = curQ();
  const total = session.ids.length;
  const submitted = !!session.submitted[q.id];
  const sel = SUBJECTIVE.has(q.type) ? '' : (q.type === 'fill' ? (session.sel[q.id] || []) : (session.sel[q.id] || ''));
  const ok = submitted && !SUBJECTIVE.has(q.type) && objCorrect(q, sel, session.accepted[q.id]);
  let body = badges(q,true);
  body += stemHTML(q);

  if (q.type === 'fill') {
    const vals = session.sel[q.id] || [];
    const marks = markBlanks(q, vals, session.accepted[q.id]);
    body += `<div class="fill-list">${q.blanks.map((_, i) => {
      let cls = '';
      if (submitted) cls = marks[i] ? ' ok' : ' bad';
      const right = submitted && !marks[i] && !q.unordered ? `<span class="right-ans">正确：${esc(q.blanks[i][0])}</span>` : '';
      return `<div class="fill-row"><label for="pf-${q.id}-${i}">第${i + 1}空</label><input id="pf-${q.id}-${i}" class="${cls}" type="text" autocomplete="off" data-input="practice-fill" data-qid="${q.id}" data-i="${i}" value="${esc(vals[i] || '')}" ${submitted ? 'disabled' : ''}>${right}</div>`;
    }).join('')}</div>`;
  } else if (!SUBJECTIVE.has(q.type)) {
    body += practiceOptions(q,sel,submitted);
  } else {
    const draft = session.drafts[q.id] || '';
    const revealed = !!session.revealed[q.id];
    const checks = session.rubric[q.id] || q.rubric.map(() => false);
    const fullS = selfFull(q);
    const curScore = q.rubric.reduce((a, it, i) => a + (checks[i] ? Number(it.p) : 0), 0);
    const draftPh = q.type === 'sqlwrite' ? '写下SQL语句，可以用分号分隔多条语句' : '先写下你的答案，再对照要点自评';
    body += `<textarea class="${q.type === 'sqlwrite' ? 'code' : ''}" data-input="practice-draft" data-qid="${q.id}" placeholder="${draftPh}" ${submitted ? 'readonly' : ''}>${esc(draft)}</textarea>`;
    if (q.type === 'sqlwrite') {
      const jr = session.sqlMsg && session.sqlMsg[q.id];
      body += `<div class="q-actions"><button type="button" class="btn primary" data-act="practice-sql-judge" data-qid="${q.id}" ${submitted ? 'disabled' : ''}>${submitted ? '已评分' : '运行并判分'}</button><button type="button" class="btn" data-act="toggle-reveal">${revealed ? '收起参考答案与评分要点' : '查看参考答案与评分要点'}</button></div>`;
      body += `<div id="practiceSqlResult-${q.id}">${jr ? sqlResultHTML(jr) : ''}</div>`;
    } else {
      body += `<div class="q-actions"><button type="button" class="btn ${revealed ? '' : 'primary'}" data-act="toggle-reveal">${revealed ? '收起参考答案与评分要点' : '查看参考答案与评分要点'}</button></div>`;
    }
    if (revealed) {
      body += `<div class="ref-answer">${q.type === 'sqlwrite' ? `<pre>${esc(q.ans)}</pre>` : answerHTML(q)}</div>`;
      if (q.exp) body += `<div class="feedback"><b>思路与易错点</b><div class="exp">${esc(q.exp)}</div></div>`;
      body += `<ul class="rubric">${q.rubric.map((it, i) => `<li><input type="checkbox" id="pr-${q.id}-${i}" data-input="practice-rubric" data-qid="${q.id}" data-i="${i}" ${checks[i] ? 'checked' : ''} ${submitted ? 'disabled' : ''}><label class="r-text" for="pr-${q.id}-${i}">${esc(it.t)}</label><span class="r-point">${fmtNum(it.p)}分</span></li>`).join('')}</ul>`;
      body += `<div class="self-total">自评合计：<span id="practiceSelfTotal">${fmtNum(curScore)}</span> / ${fmtNum(fullS)} 分
        <button type="button" class="btn sm primary" data-act="submit-self" ${submitted ? 'disabled' : ''} style="margin-left:10px">${submitted ? '已提交自评' : '提交自评'}</button></div>`;
    }
    if (submitted) {
      const sc = session.scores[q.id] || 0;
      const isFull = sc >= fullS - 1e-9;
      body += `<div class="feedback ${isFull ? 'ok' : 'bad'}"><b>${session.sqlMsg?.[q.id]?.ok ? 'SQL运行通过' : '自评'}：${fmtNum(sc)} / ${fmtNum(fullS)}分</b>${!isFull ? '，已记入错题本' : ''}</div>`;
    }
  }
  if (submitted && !SUBJECTIVE.has(q.type)) {
    const ans = session.sel[q.id];
    let title = ok ? '回答正确' : '回答错误';
    if (q.type === 'fill') {
      if (!ok && objScore(q, ans, 1, session.accepted[q.id]) > 0) title = '部分正确';
      body += regradeHTML(q, ans, session.accepted[q.id], 'practice');
    }
    if (!ok && q.type === 'multi' && ans) {
      const u = String(ans || '');
      if (u && [...u].every(c => q.ans.includes(c))) title = '部分正确（少选）';
    }
    body += `<div class="feedback ${ok ? 'ok' : 'bad'}"><b>${title}，正确答案：${esc(q.ans)}</b><div class="exp">${esc(q.exp)}</div><div class="src">来源：${esc(q.source)}</div></div>`;
  }
  const back = `<button class="btn sm ghost" data-act="exit-practice">← ${practiceBackLabel()}</button>`;
  return practiceFrame({session,total,q,body,back,favorite:!!store.fav[q.id],written:SUBJECTIVE.has(q.type)});
}

function submitCurrent() {
  const q = curQ();
  if (!q || SUBJECTIVE.has(q.type) || session.submitted[q.id]) return;
  let ans;
  if (q.type === 'fill') {
    const vals = q.blanks.map((_, i) => (session.sel[q.id]?.[i] || '').trim());
    if (vals.some(v => !v)) { toast('请填写所有空'); return; }
    ans = vals;
  } else {
    ans = session.sel[q.id] || '';
    if (!ans) { toast('请先作答'); return; }
  }
  const ok = objCorrect(q, ans);
  session.submitted[q.id] = true;
  session.result = session.result || {};
  session.result[q.id] = ok;
  recordOutcome(store, session, q.id, ok);
  render();
}

/* ---------------- 视图：错题本、收藏 ---------------- */
function listHTML(kind) {
  const isWrong = kind === 'wrong';
  const list = QS.filter(q => isWrong ? store.wrong[q.id] : store.fav[q.id]);
  const title = isWrong ? '错题本' : '收藏';
  const empty = isWrong ? '暂无错题。答错的题会自动收入这里，连续两次全对后移出。' : '暂无收藏。练习页可收藏题目。';
  return `<div class="sec-head"><h2>${title}</h2><p>共${list.length}题</p></div>
    ${list.length ? `<div class="toolbar"><button type="button" class="btn primary sm" data-act="start" data-scope="${kind}" data-val="">开始练${title}（${list.length}）</button></div>` : ''}
    ${list.length ? list.map(q => {
      const preview = `<details><summary>看答案和解析</summary><div class="exp">${answerHTML(q)}</div><div class="exp">${esc(q.exp)}</div></details>`;
      return `<div class="card list-item">
        <div class="q-meta">${badges(q)}</div>
        ${reviewHTML(q)}
        <div class="hint">${preview}</div>
        <div class="q-actions">
          <button type="button" class="btn sm" data-act="start" data-scope="single" data-val="${q.id}">单题练习</button>
          ${isWrong ? `<button type="button" class="btn sm ghost" data-act="remove-wrong" data-id="${q.id}">移出错题本</button>` : `<button type="button" class="btn sm ghost" data-act="toggle-fav" data-id="${q.id}">取消收藏</button>`}
        </div>
      </div>`;
    }).join('') : `<div class="card empty">${empty}</div>`}`;
}

/* ---------------- 视图：搜索 ---------------- */
function searchHTML() {
  const term = searchState.term.trim().toLowerCase();
  const ch = searchState.ch, ty = searchState.type;
  const active = !!(term || ch || ty);
  let results = [];
  if (active) {
    results = QS.filter(q => {
      if (ch === 'sql' && q.ch !== 'sql') return false;
      if (ch && ch !== 'sql' && q.ch !== Number(ch)) return false;
      if (ty && q.type !== ty) return false;
      if (term) {
        const hay = [q.q, q.ans, q.exp, q.point, q.source, q.origin, q.id, q.schema || '', q.query || '',
          q.blanks ? q.blanks.flat().join(' ') : '',
          q.rubric ? q.rubric.map(r => r.t).join(' ') : '',
          ...(q.opts || [])].join(' ').toLowerCase();
        if (!hay.includes(term)) return false;
      }
      return true;
    });
  }
  const shown = results;
  return `<div class="toolbar"><button type="button" class="btn sm ghost" data-act="go" data-v="home">← 返回题库</button></div>
    <div class="sec-head" style="margin-top:20px"><h2>搜索题库</h2><p>题干、选项、答案、解析、考点与来源</p></div>
    <div class="toolbar">
      <input id="searchInput" type="search" value="${esc(searchState.term)}" placeholder="如：补码、RSA、SQL、SMTP、冯诺依曼" style="min-width:220px;flex:1">
      <select id="searchCh" aria-label="按章节筛选">
        <option value="">全部章节</option>
        ${CHAPTERS.map(c => `<option value="${c.id}" ${ch === String(c.id) ? 'selected' : ''}>第${c.id}章 ${esc(c.name)}</option>`).join('')}
        <option value="sql" ${ch === 'sql' ? 'selected' : ''}>SQL上机</option>
      </select>
      <select id="searchType" aria-label="按题型筛选">
        <option value="">全部题型</option>
        ${[...TYPE_ORDER, 'sqlwrite'].map(t => `<option value="${t}" ${ty === t ? 'selected' : ''}>${TYPE_LABEL[t]}</option>`).join('')}
      </select>
      <button type="button" class="btn primary sm" data-act="do-search">搜索</button>
      ${active ? `<span class="chip">共${results.length}题</span>` : ''}
    </div>
    ${active ? (shown.length ? shown.map(q => `<div class="card list-item">
        <div class="q-meta">${badges(q)}</div>
        ${reviewHTML(q)}
        <details><summary>看答案和解析</summary><div class="exp">${answerHTML(q)}</div><div class="exp">${esc(q.exp)}</div></details>
        <div class="q-actions"><button type="button" class="btn sm" data-act="start" data-scope="single" data-val="${q.id}">打开题目</button></div>
      </div>`).join('') : '<div class="card empty">没有匹配的题目，换个关键词或放宽筛选。</div>') : '<div class="card empty">输入关键词，或选择章节、题型后点搜索。</div>'}`;
}

/* ---------------- 同步码 ---------------- */
function buildSyncCode() {
  const ids = [...new Set([...Object.keys(store.fav), ...Object.keys(store.wrong), ...Object.keys(store.progress)])].filter(id => QMAP[id]).sort();
  const parts = [];
  ids.forEach(id => {
    let f = '';
    const p = store.progress[id];
    if (p === 'ok') f += 'p'; else if (p === 'partial') f += 'q';
    if (store.wrong[id]) f += 'w';
    if (store.fav[id]) f += 'f';
    if (f) parts.push(`${id}:${f}`);
  });
  return 'J1.' + parts.join(';');
}
function importSyncCode(code) {
  code = String(code || '').trim();
  if (!code.startsWith('J1.')) return null;
  const body = code.slice(3);
  const cnt = { progress: 0, wrong: 0, fav: 0 };
  if (!body) return cnt;
  body.split(';').forEach(part => {
    if (!part) return;
    const cut = part.lastIndexOf(':');
    if (cut < 0) return;
    const id = part.slice(0, cut), flags = part.slice(cut + 1);
    if (!QMAP[id] || !flags) return;
    [...flags].forEach(ch => {
      if (ch === 'f' && !store.fav[id]) { store.fav[id] = 1; cnt.fav++; }
      if (ch === 'w' && !store.wrong[id]) { store.wrong[id] = 1; store.wrongStreak[id] = 0; cnt.wrong++; }
      if (ch === 'p' && store.progress[id] !== 'ok') { store.progress[id] = 'ok'; cnt.progress++; }
      if (ch === 'q' && !store.progress[id]) { store.progress[id] = 'partial'; cnt.progress++; }
    });
  });
  save();
  return cnt;
}

/* ---------------- 渲染入口 ---------------- */
function render() {
  if (exam || store.exam) save();
  renderNav();
  let html = '';
  if (view === 'home') html = homeHTML();
  else if (view === 'chapters') html = chaptersHTML();
  else if (view === 'chapter') html = chapterHTML(Number(viewArg));
  else if (view === 'sql') html = sqlHTML();
  else if (view === 'keylist') html = keylistHTML();
  else if (view === 'paper') html = paperIntroHTML();
  else if (view === 'exam') html = examHTML();
  else if (view === 'result') html = resultHTML();
  else if (view === 'practice') {
    if (session && !session.done) saveResume(); else if (session === store.resume) clearResume();
    html = practiceHTML();
  }
  else if (view === 'wrong') html = listHTML('wrong');
  else if (view === 'fav') html = listHTML('fav');
  else if (view === 'search') html = searchHTML();
  else html = homeHTML();
  app.innerHTML = `<main class="wrap">${html}</main>`;
  if (view === 'practice' && session?.done) afterPractice(Object.keys(session.submitted).length, session.ids.length, 'practice', app.querySelector('.q-card'));
}

/* ---------------- 事件 ---------------- */
async function leaveExamIfNeeded(targetView) {
  if (exam && !exam.result && targetView !== 'exam' && targetView !== 'result') {
    if (!await askConfirm('放弃这次考试？已填答案将清空。刷新页面可以继续计时作答。')) return false;
    exam = null; stopTimer();
  }
  return true;
}

function doSearch() {
  const inp = document.getElementById('searchInput');
  const chSel = document.getElementById('searchCh');
  const tySel = document.getElementById('searchType');
  searchState.term = inp ? inp.value : '';
  searchState.ch = chSel ? chSel.value : '';
  searchState.type = tySel ? tySel.value : '';
  render();
  const el = document.getElementById('searchInput');
  if (el) { el.focus(); const v = el.value; try { el.setSelectionRange(v.length, v.length); } catch (e) {} }
}

document.addEventListener('click', async e => {
  if (e.target && e.target.id === 'askModal') { settleAsk(false); return; }
  if (e.target && e.target.id === 'syncModal') { closeSync(); return; }
  const btn = e.target.closest('[data-act]');
  if (!btn) return;
  const act = btn.dataset.act;
  if (act === 'ask-ok') { settleAsk(true); return; }
  if (act === 'ask-cancel') { settleAsk(false); return; }
  if (act === 'go') {
    const v = btn.dataset.v;
    if (!await leaveExamIfNeeded(v)) return;
    if (v === 'result' && !exam?.result) return;
    view = v; viewArg = null;
    if (v === 'exam' && exam && !exam.result) startTimer();
    if (v !== 'practice') session = null;
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }
  if (act === 'chapter') {
    if (!await leaveExamIfNeeded('chapter')) return;
    view = 'chapter'; viewArg = Number(btn.dataset.ch);
    render(); window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }
  if (act === 'start') {
    const scope = btn.dataset.scope, val = btn.dataset.val || '', filter = btn.dataset.filter || 'all';
    const built = buildList(scope, val, filter);
    let back = null;
    if (scope === 'ch' || scope === 'point') back = { v: 'chapter', arg: scope === 'ch' ? Number(val) : Number(String(val).split('|')[0]) };
    else if (scope === 'type') back = { v: 'home' };
    else if (scope === 'sql') back = { v: 'sql' };
    else if (scope === 'key') back = { v: 'keylist' };
    else if (scope === 'wrong') back = { v: 'wrong' };
    else if (scope === 'fav') back = { v: 'fav' };
    else if (scope === 'single') back = { v: (view === 'wrong' || view === 'fav' || view === 'search') ? view : 'home' };
    else back = { v: 'home' };
    await startSession(built.list, built.title, back);
    return;
  }
  if (act === 'exit-practice') {
    const back = session && session.back;
    if (!session.done) saveResume();
    session = null;
    if (back) { view = back.v; viewArg = back.arg != null ? back.arg : null; }
    else { view = 'home'; viewArg = null; }
    render(); window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }
  if (act === 'pick-opt') {
    if (!session || session.done) return;
    const q = curQ();
    if (!q || SUBJECTIVE.has(q.type) || q.type === 'fill' || session.submitted[q.id]) return;
    const k = btn.dataset.k;
    if (q.type === 'multi') {
      let s = session.sel[q.id] || '';
      s = s.includes(k) ? s.replace(k, '') : (s + k).split('').sort().join('');
      session.sel[q.id] = s;
    } else {
      session.sel[q.id] = k;
    }
    render();
    return;
  }
  if (act === 'submit-q') { submitCurrent(); return; }
  if (act === 'accept-fill') {
    const { qid, i, mode } = btn.dataset;
    const q = QMAP[qid];
    const inExam = mode === 'exam';
    const d = inExam ? exam.result.details[qid] : null;
    const flags = inExam ? (d.accepted ??= []) : (session.accepted[qid] ??= []);
    flags[i] = !flags[i];
    if (inExam) {
      const each = exam.result.each[qid];
      d.score = objScore(q, d.user, each, flags);
      recordOutcome(store, exam, qid, d.score === each);
    } else {
      const ok = objCorrect(q, session.sel[qid], flags);
      session.result[qid] = ok;
      recordOutcome(store, session, qid, ok);
    }
    render();
    return;
  }
  if (act === 'toggle-reveal') {
    if (!session) return;
    const q = curQ();
    session.revealed[q.id] = !session.revealed[q.id];
    render();
    return;
  }
  if (act === 'practice-sql-judge') {
    if (!session) return;
    const q = curQ();
    if (!q || q.type !== 'sqlwrite' || session.submitted[q.id]) return;
    const box = document.getElementById('practiceSqlResult-' + q.id);
    const ta = document.querySelector(`[data-input="practice-draft"][data-qid="${q.id}"]`);
    const sql = ta ? ta.value : (session.drafts[q.id] || '');
    if (!sql.trim()) { toast('请先写下SQL语句'); return; }
    const run = session;
    session.drafts[q.id] = sql; saveResume();
    if (box) box.innerHTML = sqlResultHTML({ loading: true });
    btn.disabled = true;
    const res = await judgeSql(q, sql, q.ans);
    btn.disabled = false;
    if (session !== run || view !== 'practice' || run.done || curQ() !== q || run.drafts[q.id] !== sql || run.submitted[q.id]) return;
    session.sqlMsg = session.sqlMsg || {};
    session.sqlMsg[q.id] = res;
    if (res.ok) {
      session.rubric[q.id] = q.rubric.map(() => true);
      session.scores[q.id] = selfFull(q);
      session.submitted[q.id] = true;
      recordOutcome(store, session, q.id, true);
      toast('SQL判题通过，已记为满分');
    } else {
      toast(res.error && res.error.startsWith('SQL') ? 'SQL 执行出错，请查看反馈' : '未通过判题，可修改后重试');
    }
    render();
    return;
  }
  if (act === 'submit-self') {
    if (!session) return;
    const q = curQ();
    if (!q || session.submitted[q.id]) return;
    if (!session.drafts[q.id]?.trim()) { toast('请先写下你的答案'); return; }
    const checks = session.rubric[q.id] || q.rubric.map(() => false);
    const score = q.rubric.reduce((a, it, i) => a + (checks[i] ? Number(it.p) : 0), 0);
    const fullS = selfFull(q);
    session.scores[q.id] = score;
    session.submitted[q.id] = true;
    recordOutcome(store, session, q.id, score === fullS);
    render();
    return;
  }
  if (act === 'next-q') {
    if (!session) return;
    if (session.idx >= session.ids.length - 1) { session.done = true; render(); window.scrollTo({ top: 0, behavior: 'smooth' }); return; }
    session.idx++;
    render(); window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }
  if (act === 'prev-q') {
    if (!session || session.idx === 0) return;
    session.idx--;
    render(); window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }
  if (act === 'finish-session') {
    if (session) { session.done = true; render(); window.scrollTo({ top: 0, behavior: 'smooth' }); }
    return;
  }
  if (act === 'restart-session' || act === 'retry-session') {
    const list = session.ids.map(id => QMAP[id]).filter(q =>
      act === 'restart-session' || !session.submitted[q.id] ||
      (SUBJECTIVE.has(q.type) ? session.scores[q.id] < selfFull(q) : !session.result[q.id]));
    await startSession(list, session.title, session.back);
    return;
  }
  if (act === 'toggle-fav') {
    const q = session && !session.done ? curQ() : null;
    const id = btn.dataset.id || (q && q.id);
    if (!id || !QMAP[id]) return;
    if (store.fav[id]) delete store.fav[id]; else store.fav[id] = 1;
    save();
    toast(store.fav[id] ? '已收藏' : '已取消收藏');
    if (view === 'practice') render(); else if (view === 'wrong' || view === 'fav') render();
    else renderNav();
    return;
  }
  if (act === 'remove-wrong') {
    const id = btn.dataset.id;
    if (id && store.wrong[id]) {
      delete store.wrong[id]; delete store.wrongStreak[id];
      save(); toast('已移出错题本'); render();
    }
    return;
  }
  if (act === 'start-exam') {
    if (!examPool().ok) { toast('题池不足，请多选章节'); return; }
    if (!await askConfirm(`开始模拟考试？限时${META.exam.minutes}分钟，刷新后继续计时。`)) return;
    buildExam('exam');
    view = 'exam';
    render(); startTimer();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }
  if (act === 'start-paper') {
    if (!await askConfirm(`开始练习卷自测？限时${META.exam.minutes}分钟，刷新后继续计时。`)) return;
    buildExam('paper');
    view = 'exam';
    render(); startTimer();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }
  if (act === 'exam-opt') {
    if (!exam || exam.result || view !== 'exam') return;
    const item = exam.order[exam.idx];
    if (!item) return;
    const q = QMAP[item.qid];
    if (SUBJECTIVE.has(q.type)) return;
    const k = btn.dataset.k;
    if (q.type === 'multi') {
      let s = exam.answers[q.id] || '';
      s = s.includes(k) ? s.replace(k, '') : (s + k).split('').sort().join('');
      exam.answers[q.id] = s;
    } else {
      exam.answers[q.id] = k;
    }
    render();
    return;
  }
  if (act === 'exam-jump') {
    if (!exam || exam.result) return;
    exam.idx = Number(btn.dataset.i) || 0;
    render(); window.scrollTo({ top: 0 });
    return;
  }
  if (act === 'exam-prev') {
    if (exam && !exam.result && exam.idx > 0) { exam.idx--; render(); window.scrollTo({ top: 0 }); }
    return;
  }
  if (act === 'exam-next') {
    if (exam && !exam.result && exam.idx < exam.order.length - 1) { exam.idx++; render(); window.scrollTo({ top: 0 }); }
    return;
  }
  if (act === 'exam-submit') { await finishExam(false); return; }
  if (act === 'reset-exam') {
    const mode = exam && exam.result ? exam.result.mode : 'exam';
    view = mode === 'paper' ? 'paper' : 'exam';
    render(); window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }
  if (act === 'retry-exam') {
    await startSession(missedQuestions(), '重做未满分题', {v: 'result'});
    return;
  }
  if (act === 'save-self') {
    saveSelfGrade(btn.dataset.qid);
    return;
  }
  if (act === 'resume-session') {
    const r = validResume();
    if (!r) { toast('没有可继续的练习'); return; }
    session = store.resume = Object.assign({ sel: {}, drafts: { ...store.drafts }, accepted: {}, submitted: {}, revealed: {}, rubric: {}, scores: {} }, r);
    view = 'practice'; viewArg = null;
    render(); window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }
  if (act === 'discard-resume') { clearResume(); render(); return; }
  if (act === 'sync-close') { closeSync(); return; }
  if (act === 'sync-import-open') {
    openSync();
    const box = document.getElementById('syncBox');
    if (box) box.focus();
    return;
  }
  if (act === 'sync-export') {
    const box = document.getElementById('syncBox');
    if (box) { box.value = buildSyncCode(); box.focus(); try { box.setSelectionRange(0, box.value.length); } catch (e) {} }
    openSync();
    toast('已生成同步码');
    return;
  }
  if (act === 'sync-import') {
    const box = document.getElementById('syncBox');
    const cnt = importSyncCode(box ? box.value : '');
    if (!cnt) { toast('同步码格式不正确'); return; }
    closeSync();
    toast(`已导入：进度${cnt.progress}、错题${cnt.wrong}、收藏${cnt.fav}`);
    render();
    return;
  }
  if (act === 'sync-copy') {
    const box = document.getElementById('syncBox');
    if (!box || !box.value) { toast('先点“生成同步码”'); return; }
    box.focus(); box.select();
    let done = false;
    try { done = document.execCommand('copy'); } catch (e) { done = false; }
    if (!done && navigator.clipboard) {
      navigator.clipboard.writeText(box.value).then(() => toast('已复制')).catch(() => toast('复制失败，请手动复制'));
    } else {
      toast(done ? '已复制' : '复制失败，请手动复制');
    }
    return;
  }
  if (act === 'do-search') { doSearch(); return; }
});

document.addEventListener('input', e => {
  const el = e.target;
  if (el.matches('[data-input="practice-fill"]')) {
    if (!session) return;
    const qid = el.dataset.qid, i = Number(el.dataset.i);
    const arr = session.sel[qid] || [];
    arr[i] = el.value;
    session.sel[qid] = arr;
    saveResume();
    return;
  }
  if (el.matches('[data-input="practice-draft"]')) {
    session.drafts[el.dataset.qid] = el.value;
    saveResume();
    if (session) {
      const q0 = QMAP[el.dataset.qid];
      const runBtn = document.querySelector('[data-act="practice-sql-judge"]');
      if (runBtn && runBtn.disabled) { runBtn.disabled = false; document.getElementById('practiceSqlResult-' + q0.id).innerHTML = ''; }
      if (q0 && q0.type === 'sqlwrite' && session.sqlMsg && session.sqlMsg[el.dataset.qid]) {
        delete session.sqlMsg[el.dataset.qid];
        const box = document.getElementById('practiceSqlResult-' + el.dataset.qid);
        if (box) box.innerHTML = '';
      }
    }
    return;
  }
  if (el.matches('[data-input="practice-rubric"]')) {
    if (!session) return;
    const qid = el.dataset.qid, i = Number(el.dataset.i);
    const q = QMAP[qid];
    if (!q) return;
    const arr = session.rubric[qid] || q.rubric.map(() => false);
    arr[i] = el.checked;
    session.rubric[qid] = arr;
    saveResume();
    const score = q.rubric.reduce((a, it, idx) => a + (arr[idx] ? Number(it.p) : 0), 0);
    const totalEl = document.getElementById('practiceSelfTotal');
    if (totalEl) totalEl.textContent = fmtNum(score);
    return;
  }
  if (el.matches('[data-input="exam-fill"]')) {
    if (!exam || exam.result) return;
    const qid = el.dataset.qid, i = Number(el.dataset.i);
    const arr = exam.fillAns[qid] || [];
    arr[i] = el.value;
    exam.fillAns[qid] = arr;
    save();
    updateAnswerCard();
    return;
  }
  if (el.matches('[data-input="exam-draft"]')) {
    if (!exam || exam.result) return;
    exam.drafts[el.dataset.qid] = el.value;
    save();
    updateAnswerCard();
    return;
  }
  if (el.matches('[data-input="exam-ch"]')) {
    const ch = Number(el.value);
    if (el.checked) examSel.add(ch); else examSel.delete(ch);
    render();
    return;
  }
  if (el.matches('[data-input="result-rubric"]')) {
    if (!exam || !exam.result) return;
    const qid = el.dataset.qid, i = Number(el.dataset.i);
    const st = exam.result.self[qid];
    if (!st) return;
    st.checks[i] = el.checked;
    saveSelfGrade(qid);
    return;
  }
});

document.addEventListener('change', e => {
  const el = e.target;
  if (el && (el.id === 'searchCh' || el.id === 'searchType')) doSearch();
});

document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && askResolve) { settleAsk(false); return; }
  if (!e.isComposing && e.key === 'Enter' && e.target && e.target.id === 'searchInput') {
    e.preventDefault();
    doSearch();
  }
});

render();
installStudy({
  id: 'jidao', store, persist, bank: () => QS,
  start: (ids, title) => startSession(ids.map(id => QMAP[id]), title, {v:'home'}),
  more: {label: '本章习题', open(t) {
    view = t.unit === 'sql' ? 'sql' : 'chapter';
    viewArg = t.unit;
    render(); window.scrollTo(0, 0);
  }}
});
if (exam && !exam.result) startTimer();
