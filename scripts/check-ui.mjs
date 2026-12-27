/* 界面与性能约定静态门禁：窄屏公式、触控尺寸、首屏顺序、按需加载、纠错入口与分享元信息。 */
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = rel => fs.readFileSync(path.join(root, rel), 'utf8');
const mathWeb = [
  '线性代数/1267816/线性代数习题网站/web',
  '高等数学（上）/1267816/高等数学习题网站/web'
];

for (const base of mathWeb) {
  const html = read(base + '/index.html');
  assert.ok(!/<script[^>]+src="assets\/vendor\/katex\/katex\.min\.js"/.test(html), base + ': KaTeX 仍同步阻塞加载');
  assert.ok(fs.existsSync(path.join(root, base, 'assets/js/core/katex-loader.js')), base + ': 缺少 KaTeX 按需加载器');
  const resp = read(base + '/assets/css/responsive.css');
  for (const rule of ['.home-wrap{display:flex', '.hero-stats{', '.sheet-grid button{', '.sp-filter,.sp-select,.sp-input{min-height:40px}', '.qr-toc a{min-height:40px']) {
    assert.ok(resp.includes(rule), base + ': responsive.css 缺少触控/首屏规则 ' + rule);
  }
  assert.ok(read(base + '/assets/css/base.css').includes('.katex.is-scroll'), base + ': 缺少行内宽公式滚动规则');
  const fmt = read(base + '/assets/js/core/format.js');
  assert.ok(fmt.includes('spaceMatrixRows') && fmt.includes('pmatrix'), base + ': 缺少矩阵/分段函数分式行距预处理');
  const fit = read(base + '/assets/js/core/fitmath.js');
  assert.ok(fit.includes('fitInlineBatch') && fit.includes("'is-scroll'"), base + ': fitmath 未处理行内公式');
  const quiz = read(base + '/assets/js/ui/quiz.js');
  assert.ok(quiz.includes('reportUrl('), base + ': 答题页缺少纠错链接');
  const main = read(base + '/assets/js/main.js');
  assert.ok(main.includes('ensureKatex') && main.includes('ensureExamData'), base + ': 入口未启用按需加载');
  const search = read(base + '/assets/js/ui/search.js');
  assert.ok(/const LIMIT = (15|20)\b/.test(search) && search.includes('ensureKatex') && search.includes('ensureExamData'), base + ': 搜索未限制首批结果或未等待按需模块');
}
const rootHtml = read('index.html');
assert.ok(rootHtml.includes('property="og:title"') && rootHtml.includes('property="og:description"'), '根导航缺少 Open Graph 元信息');
const cQuiz = read('C语言/woteteow/期末刷题网站/quiz/assets/js/ui/quickref.js');
assert.ok(fs.existsSync(path.join(root, 'C语言/woteteow/期末刷题网站/quiz/assets/js/ui/quickref.js')) && cQuiz.includes('QUICKREF'), 'C语言考前速查缺失');
console.log('check-ui OK');
