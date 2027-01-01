// 在内存里用与页面相同的函数建索引，检查学生实际会输入的题号、公式和代码。
import {loadBank} from '../framework/math/bank.js';
import assert from 'node:assert/strict';

const sites = [
  ['高等数学（上）/1267816/高等数学习题网站/web', [
    ['习题1-1第1题', 'ch1-1-q1'],
    ['习题4-2第2题（44）', 'ch4-2-q2'],
    ['４－２ 第２题 (４４)', 'ch4-2-q2'],
    ['4-2 第2题 第44问', 'ch4-2-q2'],
    ['习题2-2第8题（8）', 'o-ch2-2-q8-s8'],
    ['总习题一第3题(2)', 'ch1-z-q3b'],
    ['总习题一 第6题', 'ch1-z-q6'],
    ['lnlnln', 'o-ch2-2-q8-s8']
  ]],
  ['线性代数/1267816/线性代数习题网站/web', [
    ['习题一第2题(6)', 'ch1-1-q2'],
    ['习题四 第29题（2）', 'o-ch4-1-q29-s2'],
    ['补充题1.6', 'ch1-2-q6']
  ]],
  ['C语言/woteteow/期末刷题网站/quiz', [
    ['练习一 程序结果 第1题', 's1-output-1'],
    ['a<b', 's1-output-1'],
    ['f1+f2', 's1-codefill-1']
  ]]
];
for (const [dir, cases] of sites) {
  const path = '../' + dir + '/assets/js/';
  const math = dir.endsWith('/web');
  const data = math ? await loadBank(new URL(path, import.meta.url)) : await import(path + 'data/index.js');
  const { searchIndex, keywordFilter } = await import((math ? '../framework/math/' : path) + 'core/search.js');
  if (data.ensureExamData) await data.ensureExamData();
  const questions = Object.values(data.QMAP);
  const index = searchIndex(questions);
  assert.deepEqual(index.map(q => q.id), questions.map(q => q.id));
  for (const [key, id] of cases) {
    const hits = index.filter(keywordFilter(key));
    assert.ok(hits.some(q => q.id === id), '搜不到' + id + '，关键词为' + key);
  }
  if (data.QMAP['o-ch2-2-q8-s8']) {
    assert.equal(data.QMAP['ch1-1-q1'].sourceLabel, '习题1-1第1题');
    assert.ok(!index.filter(keywordFilter('习题4-2第2题（45）')).length);
    const parts = data.QMAP['ch4-2-q2'].parts;
    assert.equal(parts.length, 44);
    assert.match(parts[43].q, /\(44\)/);
    assert.match(parts[43].ans, /\(44\)/);
    assert.doesNotMatch(parts[43].ans, /\(43\)/);
    assert.ok(index.filter(keywordFilter('2-2 第8题')).every(q => q.id.includes('ch2-2-q8')));
    assert.equal(data.QMAP['ch1-z-q6'].sourceLabel, '总习题一第6题');
    assert.equal(data.QMAP['o-ch2-2-q8-s8'].sourceLabel, '习题2-2第8题（8）');
  }
  console.log(dir, index.length, '题，检索通过');
}
