/* 题面完整性校验：拦截题干为空、悬空结尾（逗号/分号后直接结束）、$ 不配对与 \begin/\end 不配对。
   覆盖高数、线代（章节题 + 客观题）、计算机导论、区域国别与跨文化沟通、C语言题库。 */
import path from 'node:path';
import {collect} from './catalog.mjs';
import { fileURLToPath, pathToFileURL } from 'node:url';

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const url = rel => pathToFileURL(path.join(repoRoot, rel)).href;

const problems = [];
let checked = 0;

function checkStem(label, id, raw) {
  checked++;
  const t = String(raw == null ? '' : raw).trim();
  if (!t) { problems.push(`${label} ${id}: 题干为空`); return; }
  if (/[,，;；、]\s*\$\$\s*$/.test(t)) problems.push(`${label} ${id}: 行间公式前以逗号/分号收尾，疑似题面缺句`);
  if (/[,，、]\s*$/.test(t)) problems.push(`${label} ${id}: 题干以逗号/顿号收尾，疑似缺句`);
  if (/\b(?:且|和|与|或|但|而)$/.test(t.replace(/\$\$[\s\S]*?\$\$/g, '').replace(/\$[^$]*\$/g, '').trim())) {
    problems.push(`${label} ${id}: 题干以连词收尾，疑似缺句`);
  }
  const noEsc = t.replace(/\\\$/g, '');
  const dd = (noEsc.match(/\$\$/g) || []).length;
  if (dd % 2) problems.push(`${label} ${id}: 行间公式 $$ 未配对`);
  const singles = (noEsc.replace(/\$\$/g, '').match(/\$/g) || []).length;
  if (singles % 2) problems.push(`${label} ${id}: 行内公式 $ 未配对`);
  const begins = (t.match(/\\begin\{/g) || []).length;
  const ends = (t.match(/\\end\{/g) || []).length;
  if (begins !== ends) problems.push(`${label} ${id}: \\begin/\\end 数量不一致 ${begins}/${ends}`);
}

// 高数 / 线代：章节练习 + 客观题
for (const [label, base] of [
  ['gaoshu', '高等数学（上）/1267816/高等数学习题网站/web/assets/js/data'],
  ['xiandai', '线性代数/1267816/线性代数习题网站/web/assets/js/data']
]) {
  for (const file of ['sets.js', 'obj/sets.js']) {
    const sets = (await import(url(base + '/' + file))).default;
    for (const s of sets) for (const q of s.questions) checkStem(label, q.id, q.q);
  }
}

// 计算机导论
{
  const bank = (await import(url('计算机导论/1267816/计算机导论期末冲刺网站/web/assets/js/data.js'))).BANK;
  for (const q of bank.questions || []) checkStem('jidao', q.id, q.q);
}

// 区域国别
{
  const bank = (await import(url('区域国别与跨文化沟通/1267816/区域国别与跨文化沟通习题网站/web/assets/js/bank.js'))).BANK;
  for (const key of ['choices', 'tfs', 'readingQuestions']) {
    for (const q of bank[key] || []) checkStem('quyu', q.id, q.q);
  }
  for (const c of bank.cases) {
    checkStem('quyu', c.id, c.background);
    if (!c.title || !c.requirements?.length) problems.push('quyu ' + c.id + ': 案例缺标题或作答要求');
  }
  for (const r of bank.readings || []) {
    const txt = Array.isArray(r.text) ? r.text.join('\n') : String(r.text || '');
    checked++;
    if (!txt.trim()) problems.push(`quyu ${r.id}: 阅读原文为空`);
  }
}

// C 语言理论题库
{
  const mod = await import(url('C语言/woteteow/期末刷题网站/quiz/assets/js/data/index.js'));
  for (const q of mod.QUESTIONS || []) checkStem('C语言', q.id, q.q);
}

for (const c of collect()) {
  for (const q of c.questions || []) checkStem(c.id, q.id, q.stem);
}

if (problems.length) {
  for (const p of problems) console.error('STEM PROBLEM:', p);
  console.error(`stem check failed: ${problems.length} problem(s) / ${checked} stems`);
  process.exit(1);
}
console.log(`stems OK: ${checked} checked, 0 problems`);
