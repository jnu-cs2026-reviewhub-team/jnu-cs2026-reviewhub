/* SQL 写题真判题：在浏览器内用本地 sql.js（SQLite WASM）执行用户 SQL，
   与参考 SQL 在同一份种子数据上比较执行结果与最终表状态。 */
import { seedFor } from './sql-tests.js';

let sqlPromise = null;

function loadSql() {
  if (sqlPromise) return sqlPromise;
  if (typeof window === 'undefined' || typeof window.initSqlJs !== 'function') {
    return Promise.reject(new Error('SQL 评测组件未加载，请刷新页面重试'));
  }
  sqlPromise = window.initSqlJs({
    locateFile: f => new URL('../vendor/sqljs/' + f, import.meta.url).href
  }).catch(e => {
    sqlPromise = null;
    throw e;
  });
  return sqlPromise;
}

function quoteIdent(name) {
  return '"' + String(name).replace(/"/g, '""') + '"';
}

function canonType(t) {
  let s = String(t || '').toUpperCase().replace(/\s+/g, '');
  if (s === 'INTEGER') s = 'INT';
  if (s.startsWith('DECIMAL(')) s = 'DEC' + s.slice('DECIMAL'.length);
  if (s.startsWith('NUMERIC(')) s = 'DEC' + s.slice('NUMERIC'.length);
  return s;
}

function normVal(v) {
  if (typeof v === 'number') {
    if (!Number.isFinite(v)) return String(v);
    return Math.round(v * 100) / 100;
  }
  return v;
}

function valKey(v) {
  return JSON.stringify(normVal(v));
}

function rowKey(row) {
  return '[' + row.map(valKey).join(',') + ']';
}

function valEq(a, b) {
  if (typeof a === 'number' && typeof b === 'number') {
    return Math.abs(a - b) < 0.011;
  }
  return a === b;
}

function rowsEqual(a, b, ordered) {
  if (!Array.isArray(a) || !Array.isArray(b) || a.length !== b.length) return false;
  if (!ordered) {
    const sa = a.map(rowKey).sort();
    const sb = b.map(rowKey).sort();
    return sa.every((k, i) => k === sb[i]);
  }
  return a.every((row, i) => {
    const other = b[i];
    return Array.isArray(other) && row.length === other.length && row.every((v, k) => valEq(v, other[k]));
  });
}

function snapshot(db) {
  let tables = [];
  try {
    const r = db.exec("SELECT name FROM sqlite_master WHERE type='table' AND name NOT LIKE 'sqlite_%' ORDER BY name");
    tables = (r[0] && r[0].values || []).map(row => String(row[0]));
  } catch (e) { tables = []; }
  return tables.map(name => {
    const info = db.exec('PRAGMA table_info(' + quoteIdent(name) + ')');
    const cols = (info[0] && info[0].values || []).map(r => ({
      name: r[1], type: canonType(r[2]), notnull: r[3] ? 1 : 0, pk: r[5] || 0
    }));
    let rows = [];
    try {
      const q = db.exec('SELECT * FROM ' + quoteIdent(name));
      rows = (q[0] && q[0].values) || [];
    } catch (e) {}
    return { name, cols, rows: rows.map(r => r.map(normVal)).map(rowKey).sort() };
  });
}

function stateEq(a, b) {
  if (a.length !== b.length) return false;
  for (let i = 0; i < a.length; i++) {
    const x = a[i], y = b[i];
    if (x.name !== y.name) return false;
    if (x.cols.length !== y.cols.length) return false;
    for (let j = 0; j < x.cols.length; j++) {
      const cx = x.cols[j], cy = y.cols[j];
      if (cx.name !== cy.name || cx.type !== cy.type || cx.pk !== cy.pk) return false;
      /* 主键列在 SQLite 中可写/不写 NOT NULL，语义等价；非主键列严格比对非空约束 */
      if (!cx.pk && cx.notnull !== cy.notnull) return false;
    }
    if (x.rows.length !== y.rows.length) return false;
    if (!x.rows.every((k, i) => k === y.rows[i])) return false;
  }
  return true;
}

function runOne(SQL, seed, sql) {
  const db = new SQL.Database();
  try {
    if (seed) db.exec(seed);
    const execRes = String(sql || '').trim() ? db.exec(sql) : [];
    let result = null;
    for (const r of execRes) {
      if (r && r.columns && r.columns.length) result = r;
    }
    const state = snapshot(db);
    return {
      result: result ? { columns: result.columns.slice(), values: result.values.map(row => row.slice()) } : null,
      state
    };
  } finally {
    try { db.close(); } catch (e) {}
  }
}

function errText(e) {
  const s = String(e && e.message ? e.message : e || '');
  return s.replace(/^Error:\s*/, '').slice(0, 200);
}

function previewRows(result) {
  if (!result) return null;
  return {
    columns: result.columns,
    values: result.values.slice(0, 12).map(rows => rows.map(v => v == null ? null : v))
  };
}

async function judgeSql(q, userSql, refSql) {
  const text = String(userSql || '').trim();
  if (!text) return { ok: false, error: '还没有写 SQL，请先在输入框里写出语句' };
  let SQL;
  try {
    SQL = await loadSql();
  } catch (e) {
    return { ok: false, error: 'SQL 评测引擎加载失败：' + errText(e) };
  }
  const seed = seedFor(q);
  let ref, user;
  try {
    ref = runOne(SQL, seed, refSql || q.ans);
  } catch (e) {
    return { ok: false, error: '参考 SQL 执行失败：' + errText(e) };
  }
  try {
    user = runOne(SQL, seed, text);
  } catch (e) {
    return { ok: false, error: 'SQL 执行出错：' + errText(e) };
  }
  const ordered = /\border\s+by\b/i.test(String(refSql || q.ans || ''));
  const stateOk = stateEq(ref.state, user.state);
  if (ref.result) {
    if (!user.result) {
      return { ok: false, error: '你的语句没有返回查询结果，题目要求返回结果集', userResult: null, refResult: previewRows(ref.result) };
    }
    const colsOk = ref.result.columns.length === user.result.columns.length;
    const rowsOk = rowsEqual(ref.result.values, user.result.values, ordered);
    if (colsOk && rowsOk && stateOk) {
      return { ok: true, userResult: previewRows(user.result), refResult: null };
    }
    let reason = '运行结果与参考不一致';
    if (!colsOk) reason = `返回列数不一致：你的查询返回 ${user.result.columns.length} 列，参考查询返回 ${ref.result.columns.length} 列`;
    else if (!rowsOk) {
      const want = ordered ? '行顺序或内容不一致' : '行内容不一致';
      reason = `${want}：你的查询返回 ${user.result.values.length} 行，参考查询返回 ${ref.result.values.length} 行`;
    } else if (!stateOk) reason = '查询同时改动了数据表，题目只要求查询';
    return {
      ok: false,
      error: reason,
      userResult: previewRows(user.result),
      refResult: previewRows(ref.result)
    };
  }
  if (stateOk) return { ok: true, userResult: null, refResult: null };
  /* 非查询语句：给出差异类型摘要，不直接贴出整份参考 SQL */
  const refNames = ref.state.map(t => t.name).join('、') || '无表';
  const userNames = user.state.map(t => t.name).join('、') || '无表';
  let reason;
  if (refNames !== userNames) {
    reason = `执行后的表不一致：你的结果包含 ${userNames}，应只包含 ${refNames}`;
  } else {
    let found = '';
    for (const rt of ref.state) {
      const ut = user.state.find(t => t.name === rt.name);
      const colDiff = rt.cols.length !== ut.cols.length || rt.cols.some((c, i) => {
        const u = ut.cols[i];
        return !u || c.name !== u.name || c.type !== u.type || c.pk !== u.pk || (!c.pk && c.notnull !== u.notnull);
      });
      if (colDiff) { found = `${rt.name} 表的列名/类型/约束不符合题目要求`; break; }
      if (rt.rows.length !== ut.rows.length) { found = `${rt.name} 表的数据行数与参考不一致（你的结果 ${ut.rows.length} 行，应为 ${rt.rows.length} 行）`; break; }
      if (rt.rows.some((r, i) => r !== ut.rows[i])) { found = `${rt.name} 表的数据内容与参考不一致`; break; }
    }
    reason = found || '执行后的表状态与参考不一致';
  }
  return { ok: false, error: reason };
}

/* 把判题结果渲染为 HTML 片段（供练习页与交卷回看复用）。 */
function sqlEscape(s) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function resultTable(result) {
  if (!result) return '';
  const head = result.columns.map(c => '<th>' + sqlEscape(c) + '</th>').join('');
  const body = result.values.map(row => '<tr>' + row.map(v => '<td>' + (v == null ? '<span class="sql-null">NULL</span>' : sqlEscape(v)) + '</td>').join('') + '</tr>').join('');
  return '<div class="sql-table-wrap"><table class="sql-table"><thead><tr>' + head + '</tr></thead><tbody>' + (body || '<tr><td colspan="' + result.columns.length + '">（无数据行）</td></tr>') + '</tbody></table></div>';
}

function sqlResultHTML(res) {
  if (!res) return '';
  if (res.loading) return '<div class="sql-judge-result loading">正在运行 SQL…</div>';
  if (res.ok) {
    return '<div class="sql-judge-result ok"><b>✓ 运行结果与参考答案一致，判为满分</b>' +
      (res.userResult ? resultTable(res.userResult) : '') + '</div>';
  }
  let html = '<div class="sql-judge-result bad"><b>✗ 未通过判题</b><div class="sql-msg">' + sqlEscape(res.error || '与参考答案不一致') + '</div>';
  if (res.userResult) html += '<div class="sql-sub">你的查询结果</div>' + resultTable(res.userResult);
  if (res.refResult) html += '<div class="sql-sub">参考查询结果</div>' + resultTable(res.refResult);
  html += '</div>';
  return html;
}

export { judgeSql, sqlResultHTML };
