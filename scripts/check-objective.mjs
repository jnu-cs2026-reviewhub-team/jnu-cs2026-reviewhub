/* 客观题质量门禁：选项完整且互异、答案分布均衡（单选项≤40%，判断正/误各≤65%）、解析标注与答案一致。 */
import assert from 'node:assert/strict';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const banks = [
  ['线代客观题', '线性代数/1267816/线性代数习题网站/web/assets/js/data/obj/sets.js'],
  ['高数客观题', '高等数学（上）/1267816/高等数学习题网站/web/assets/js/data/obj/sets.js']
];
const LETTERS = 'ABCD';

for (const [label, rel] of banks) {
  const sets = (await import(pathToFileURL(path.join(root, rel)).href)).default;
  const questions = sets.flatMap(s => s.questions || []);
  const choices = questions.filter(q => q.type === 'choice');
  const tfs = questions.filter(q => q.type === 'tf');
  const dist = {A: 0, B: 0, C: 0, D: 0};
  for (const q of choices) {
    assert.ok(!q.q.includes('___'), q.id + ' 单选题仍有填空横线');
    assert.ok(Array.isArray(q.opts) && q.opts.length === 4, `${label} ${q.id}: 选项数不是 4`);
    assert.equal(new Set(q.opts).size, 4, `${label} ${q.id}: 存在重复选项`);
    if (/特征值为（/.test(q.q) && q.opts.every(o => /^\$-?\d+(,-?\d+)+\$$/.test(o))) {
      const values = q.opts.map(o => o.slice(1, -1).split(',').sort().join(','));
      assert.equal(new Set(values).size, 4, `${q.id}: 同一组特征值换序后仍是同一个选项`);
    }
    assert.ok(LETTERS.includes(q.ans), `${label} ${q.id}: 答案 ${q.ans} 非 A-D`);
    dist[q.ans]++;
    const mention = (String(q.exp || '').match(/本题选 ([A-D])．/) || String(q.exp || '').match(/正确答案为 ([A-D])；/) || [])[1];
    if (mention) assert.equal(mention, q.ans, `${label} ${q.id}: 解析标注 ${mention} 与答案 ${q.ans} 不一致`);
  }
  for (const k of LETTERS) {
    const share = dist[k] / choices.length;
    assert.ok(share <= 0.40, `${label}: 选项 ${k} 占比 ${(share * 100).toFixed(1)}% 超过 40%`);
  }
  let t = 0;
  for (const q of tfs) {
    assert.equal(typeof q.ans, 'boolean', `${label} ${q.id}: 判断题答案非布尔值`);
    if (q.ans) t++;
  }
  const tShare = t / tfs.length;
  assert.ok(tShare <= 0.65, `${label}: 判断题正确占比 ${(tShare * 100).toFixed(1)}% 超过 65%`);
  assert.ok(1 - tShare <= 0.65, `${label}: 判断题错误占比 ${((1 - tShare) * 100).toFixed(1)}% 超过 65%`);
  console.log(`${label}: 单选 ${choices.length} 题分布 ${LETTERS.split('').map(k => k + dist[k]).join(' ')}；判断 ${tfs.length} 题 正${t}/误${tfs.length - t}`);
}
console.log('check-objective OK');
