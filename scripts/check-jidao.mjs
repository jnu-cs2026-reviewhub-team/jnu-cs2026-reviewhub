import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { BANK } from '../计算机导论/1267816/计算机导论期末冲刺网站/web/assets/js/data.js';
import { markBlanks, objScore, examQuestions, recordOutcome } from '../计算机导论/1267816/计算机导论期末冲刺网站/web/assets/js/grading.js';
import { judgeWithSQL } from '../计算机导论/1267816/计算机导论期末冲刺网站/web/assets/js/sqljudge.js';

const qs = BANK.questions;
const byId = Object.fromEntries(qs.map(q => [q.id, q]));
assert.equal(Object.keys(byId).length, qs.length);
assert.equal(new Set(qs.map(q => q.exp)).size, qs.length);
for (const k of BANK.keyList) for (const id of k.qids) assert(byId[id], id);
const chapters = new Set(BANK.chapters.map(c => c.id));
let paper = 0, mock = 0;
for (const b of BANK.meta.blueprint) {
  const pool = examQuestions(qs, b.type, chapters);
  assert(pool.length >= b.count, b.type);
  assert.equal(b.score, b.count * b.each);
  mock += b.score;
  paper += pool.filter(q => q.id.startsWith('ref-')).length * b.each;
  for (const q of pool.filter(q => q.rubric)) assert.equal(q.rubric.reduce((n, r) => n + r.p, 0), b.each, q.id);
}
assert.equal(mock, 100);
assert.equal(paper, 97);
for (const q of qs) {
  assert(q.exp && q.ans && q.q, q.id);
  if (q.opts) {
    assert.equal(new Set(q.opts).size, q.opts.length, q.id);
    for (const k of q.ans) assert(q.opts[k.charCodeAt(0) - 65], q.id);
  }
  if (q.type === 'fill') {
    assert.equal(q.q.match(/_{2,}/g).length, q.blanks.length, q.id);
    assert.equal(objScore(q, q.ans.split('；'), 2), 2, q.id);
    assert.equal(objScore(q, [], 2), 0, q.id);
    if (q.blanks.length === 2) {
      const [a, b] = q.ans.split('；');
      assert.equal(objScore(q, [a], 2), 1, q.id);
      assert.equal(objScore(q, [a, a], 2), 1, q.id);
      assert.equal(objScore(q, [b, a], 2), q.unordered ? 2 : 0, q.id);
    }
  }
}
const alu = byId['ref-fill-1'];
assert.deepEqual(markBlanks(alu, ['逻辑', '同义词'], [false, true]), [true, true]);
assert.equal(objScore(alu, ['逻辑', ''], 2, [false, true]), 1);
assert.equal(objScore(byId['sql-fill-1'], ['ORDERBY'], 1), 0);
assert.equal(objScore(byId['sql-fill-1'], ['order    BY'], 1), 1);
const multi = byId['ref-multi-1'];
for (const [answer, expected] of [['', 0], ['AB', 1], ['CBA', 2], ['BCD', 0]]) {
  assert.equal(objScore(multi, answer, 2), expected);
}
const store = {attempts: {}, wrong: {}, wrongStreak: {}, progress: {}};
const run = {};
for (const ok of [false, true, false, true]) recordOutcome(store, run, alu.id, ok);
assert.equal(store.attempts[alu.id], 1);
assert.deepEqual(store.wrong, {});
recordOutcome(store, {}, alu.id, false);
recordOutcome(store, run, alu.id, true);
assert.equal(store.wrong[alu.id], 1);
const retry = {};
for (const ok of [false, true, true]) recordOutcome(store, retry, alu.id, ok);
assert.equal(store.wrongStreak[alu.id], 1);
recordOutcome(store, {}, alu.id, true);
assert.deepEqual(store.wrong, {});
const dir = new URL('../计算机导论/1267816/计算机导论期末冲刺网站/web/assets/js/../vendor/sqljs/', import.meta.url);
const SQL = await createRequire(dir)('./sql-wasm.js')({ wasmBinary: readFileSync(new URL('sql-wasm.wasm', dir)) });
const db = new SQL.Database();
for (const [name, t] of Object.entries(BANK.tables)) {
  db.run(`CREATE TABLE ${name}(${t.columns.join(',')})`);
  for (const row of t.values) db.run(`INSERT INTO ${name} VALUES (${row.map(() => '?').join(',')})`, row);
}
const {topics} = JSON.parse(readFileSync(new URL('../courses/jidao/course.json',import.meta.url),'utf8'));
const example = topics.find(t => t.id === 'sql');
assert.deepEqual(db.exec(example.exampleCode)[0].values, [[1]]);
const reads = qs.filter(q => q.id.startsWith('sql-read-'));
for (const q of reads) {
  const rows = db.exec(q.query)[0].values;
  let result;
  if (q.q.includes('共几行')) result = String(rows.length);
  else result = rows.map(r => r.join('，')).sort().join('、');
  assert.equal(result, q.opts[q.ans.charCodeAt(0) - 65].split('、').sort().join('、'), q.id);
  for (const name of Object.keys(BANK.tables)) assert.equal(q.tables.includes(name), new RegExp(`\\b${name}\\b`).test(q.query), q.id);
}
db.close();
const writes = qs.filter(q => q.type === 'sqlwrite');
for (const q of writes) assert(judgeWithSQL(SQL, q, q.ans).ok, q.id);
const mistakes = [
  [1, ' NOT NULL', ''], [2, '19', '20'], [3, ' AND age >= 19', ''], [3, '>=', '>'],
  [4, '李%', '%李%'], [5, " AND sex = '女'", ''], [6, 'DESC', 'ASC'], [7, 'MAX', 'MIN'],
  [8, '> 90', '>= 90'], [8, "c.cname = '数据库原理'", "c.cno = 'C01'"],
  [9, 'COUNT(sc.cno)', 'COUNT(*)'], [9, 'LEFT JOIN', 'JOIN'], [10, 's.sno, s.sname', 's.sname'],
  [11, '3.0', '3.001'], [12, "WHERE sno = (SELECT sno FROM student WHERE sname = '赵六')", "WHERE sno = '2023005'"],
  [13, '> 22', '>= 22'], [14, 'SELECT sname', 'SELECT DISTINCT sname']
];
for (const [n, a, b] of mistakes) {
  const q = byId['sql-write-' + n];
  const result = judgeWithSQL(SQL, q, q.ans.replace(a, b));
  assert(!result.ok && !result.error.includes('执行出错'), q.id + ' ' + a);
}
assert(judgeWithSQL(SQL, byId['sql-write-3'], "SELECT sno,sname FROM student WHERE age>18 AND dept='计算机' ORDER BY age DESC").ok);
assert(judgeWithSQL(SQL, byId['sql-write-9'], 'SELECT sno,sname,COUNT(cno),AVG(grade) FROM student LEFT JOIN sc USING(sno) GROUP BY sno').ok);
console.log(`计导${qs.length}题，逐空、少选、重评和错题记录通过。实跑${reads.length}道读SQL、${writes.length}道写SQL，拦住${mistakes.length}种错误写法。`);
