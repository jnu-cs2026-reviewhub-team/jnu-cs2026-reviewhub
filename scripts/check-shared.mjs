import assert from 'node:assert/strict';
import fs from 'node:fs';
import { collect } from './catalog.mjs';
import { loadMath } from '../framework/math/course.js';
import { recordResult } from '../framework/progress.js';

const root = new URL('../', import.meta.url);
const courses = collect();
const math = [];
for (const course of courses.filter(c => c.entry)) {
  const base = new URL(course.entry, root);
  const html = fs.readFileSync(new URL('index.html', base), 'utf8');
  for (const [, path] of html.matchAll(/(?:href|src)="([^"#?:]+)"/g)) {
    assert(fs.existsSync(new URL(path, base)), course.id + ' 缺文件 ' + path);
  }
  if (!['xiandai', 'gaoshu'].includes(course.id)) continue;
  assert(html.includes('framework/math/main.js'));
  const instance = await loadMath(new URL('assets/js/', base));
  assert.equal(instance.config.SITE.id, course.id);
  assert.equal(instance.local.LSKEY, course.id + '.v1');
  assert.equal(instance.data.EXAM_QUESTIONS.length, 0, '首页不应预载客观题');
  math.push(instance);
}
assert.equal(math.length, 2);
const [one, two] = math;
await one.data.ensureExamData();
assert(one.data.EXAM_QUESTIONS.length > 0);
assert.equal(two.data.EXAM_QUESTIONS.length, 0);
const id = 'ch1-1-q1';
assert(one.data.QMAP[id] && two.data.QMAP[id]);
assert.notEqual(one.data.QMAP[id].q, two.data.QMAP[id].q);
one.progress.record(one.data.QMAP[id], 'no', 0, true);
assert.equal(one.local.store.wrong[id], 1);
assert.equal(two.local.store.wrong[id], undefined);
one.events.on('probe', () => assert.fail('串用了课程事件'));
two.events.emit('probe');
for (const m of math) {
  const store = m.local.store;
  const answer = {};
  recordResult(store, 'test', 'no', answer, 0);
  recordResult(store, 'test', 'ok', answer, 4);
  assert.equal(store.wrong.test, undefined);
  assert.equal(store.attempts.test, 1);
  assert.equal(store.scores.test, 4);
}
console.log('数学站共用一份程序，题目、事件、记录相互独立。');
