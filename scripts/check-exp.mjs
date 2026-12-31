/* 解析质量门禁：禁止纯文本公式碎片、模板化超长选项提示；四套数学题库解析必须非空且逐题唯一。 */
import assert from 'node:assert/strict';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const banks = [
  ['线代课后题', '线性代数/1267816/线性代数习题网站/web/assets/js/data/sets.js'],
  ['线代客观题', '线性代数/1267816/线性代数习题网站/web/assets/js/data/obj/sets.js'],
  ['高数课后题', '高等数学（上）/1267816/高等数学习题网站/web/assets/js/data/sets.js'],
  ['高数客观题', '高等数学（上）/1267816/高等数学习题网站/web/assets/js/data/obj/sets.js']
];
const stripMath = e => String(e || '').replace(/\$\$[\s\S]*?\$\$|\$[^$\n]*?\$/g, ' ');
/* 生成器曾把积分/极限/根式/上下标直接转成纯文本；公式必须包在 $...$ 内 */
const ARTIFACT = /lim_|√\(|dxx|_Δ|∫_|\)\/\(|[A-Za-z0-9)\]]\^[0-9{(]|[A-Za-z]_[A-Za-z0-9{]/;

let total = 0;
for (const [label, rel] of banks) {
  const sets = (await import(pathToFileURL(path.join(root, rel)).href)).default;
  const questions = sets.flatMap(s => s.questions || []);
  const seenExp = new Map();
  let maxLen = 0;
  for (const q of questions) {
    assert.doesNotMatch(String(q.ans), /(?:^|\n)\s*\\\*\d+[.．]\s/, q.id + ' 答案混入下一道题');
    const e = String(q.exp || '').trim();
    assert.doesNotMatch(e, /本题起手|本题选\s*[A-D]|本题考查[：:]|正确答案为\s*[A-D]|故选\s*[A-D]/, q.id + ' 解析复述题干或选项');
    assert.ok(e.length > 0, `${label} ${q.id}: 解析为空`);
    const outside = stripMath(e);
    const m = outside.match(ARTIFACT);
    assert.ok(!m, `${label} ${q.id}: 解析含纯文本公式碎片「${m && m[0]}」: ${e.slice(0, 90)}`);
    assert.ok(e.length <= 600, `${label} ${q.id}: 解析过长（${e.length} 字），请精简`);
    maxLen = Math.max(maxLen, e.length);
    assert.ok(!seenExp.has(e), `${label} ${q.id}: 解析与 ${seenExp.get(e)} 完全重复`);
    seenExp.set(e, q.id);
  }
  total += questions.length;
  console.log(`${label}: ${questions.length} 条解析唯一、无纯文本碎片（最长 ${maxLen} 字）`);
}
console.log('check-exp OK:', total, 'explanations');
