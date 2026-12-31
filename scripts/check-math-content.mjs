// 教材校订后，用题面里的数值复算。题库合并和公式排版都查不出这些抄写错误。
import assert from 'node:assert/strict';
import practice from '../线性代数/1267816/线性代数习题网站/web/assets/js/data/sets.js';
import objective from '../线性代数/1267816/线性代数习题网站/web/assets/js/data/obj/sets.js';
import calculus from '../高等数学（上）/1267816/高等数学习题网站/web/assets/js/data/sets.js';
import calculusObjective from '../高等数学（上）/1267816/高等数学习题网站/web/assets/js/data/obj/sets.js';

const bank = new Map([...practice, ...objective].flatMap(s => s.questions.map(q => [q.id, q])));
const question = id => bank.get('ch' + id).q;
function answer(id) {
  const {ans, opts} = bank.get('o-ch' + id);
  return opts ? opts['ABCD'.indexOf(ans)] : ans;
}

const matrices = s => [...s.matchAll(/\\begin\{pmatrix\}([\s\S]*?)\\end\{pmatrix\}/g)]
  .map(m => m[1].split('\\\\').map(row => row.split('&').map(Number)));

// 习题三第13题。把参考答案里的每个基向量代回对应的齐次方程组。
const systems = [...question('3-1-q13').matchAll(/\\begin\{cases\}([\s\S]*?)\\end\{cases\}/g)];
const solutions = bank.get('ch3-1-q13').ans.split(/\n\(\d\)/).slice(1);
assert.equal(systems.length, 4);
for (const [i, [, equations]] of systems.entries()) {
  const vectors = [...solutions[i].matchAll(/\(([-,\d]+)\)\^T/g)].map(m => m[1].split(',').map(Number));
  assert.equal(vectors.length, [1, 2, 1, 2][i]);
  for (const row of equations.split('\\\\')) {
    const terms = [...row.matchAll(/([+-]?)(\d*)x_(\d)/g)];
    assert.equal(terms.length, 4);
    for (const v of vectors) {
      const value = terms.reduce((sum, [, sign, a, j]) => sum + Number(sign + (a || '1')) * v[j - 1], 0);
      assert.equal(value, 0, '习题三第13题第' + (i + 1) + '问 ' + row + ' 代入 ' + v);
    }
  }
}
assert.ok(bank.get('o-ch3-1-q13-s3').q.includes(systems[2][1]));
assert.match(answer('3-1-q13-s3'), /\(-1,7,5,2\)/);

// 习题四第1题与第14题。逐行检验右边的列是否真能由左边三列表示。
const [a1, a2, a3, b1, b2, b3] = matrices(question('4-1-q1')).map(m => m.flat());
assert.deepEqual(b1.map(x => 4*x), a1.map((x,i) => x + 2*a2[i] + a3[i]));
assert.deepEqual(b2, b1.map((x,i) => x - a3[i]));
assert.deepEqual(b3, b1.map((x,i) => x + a3[i]));
const [first, second] = matrices(question('4-1-q14'));
assert.deepEqual(matrices(bank.get('o-ch4-1-q14-s2').q), [second]);
for (const [a,b,c,d] of first) assert.equal(5*d, 8*a - 5*b + 10*c);
for (const [a,b,c,d,e] of second) {
  assert.equal(d, a + 3*b - c);
  assert.equal(e, c - b);
}
assert.match(answer('4-1-q14-s2'), /a_4=a_1\+3a_2-a_3.*a_5=a_3-a_2/);
assert.match(answer('4-1-q29-s1'), /\\alpha=-4.*\\beta\\ne0/);
assert.match(answer('4-1-q29-s2'), /\\alpha\\ne-4/);
assert.match(answer('4-1-q29-s3'), /\\alpha=-4.*\\beta=0/);

// 习题五第12题是立方，第13题是伴随矩阵。两题都可以直接乘变换后的特征值。
for (const [id, formula, eigenvalues, transform] of [
  ['5-1-q12', 'A^3-5A^2+7A', [1,2,3], x => x**3 - 5*x*x + 7*x],
  ['5-1-q13', 'A^*+3A+2E', [1,2,-3], x => -6/x + 3*x + 2]
]) {
  const determinant = eigenvalues.map(transform).reduce((a,b) => a*b);
  for (const prefix of ['ch','o-ch']) assert.ok(bank.get(prefix + id).q.includes(formula), id);
  assert.equal(answer(id), '$' + determinant + '$');
  assert.ok(bank.get('ch' + id).ans.includes(determinant + '$'));
}
assert.ok(question('5-1-q33').includes('+4x_1x_3'));
assert.deepEqual(matrices(question('6-1-q8'))[3], [[0,1],[-1,0]]);
console.log('线代方程组、向量表示、特征值与旋转矩阵复算通过');

const math = new Map([...calculus, ...calculusObjective].flatMap(s => s.questions.map(q => [q.id, q])));
// 同济第七版上册。转写和解答不一致的题，按印刷页核对两个题库。
for (const [page, id, fragment, part] of [
  [95, '2-2-q8', 'y=\\ln\\ln\\ln x', '-s8'],
  [109, '2-4-q8', "f''(t)$存在且不为零"],
  [152, '3-4-q9', 'y=x\\arctan x', '-s4'],
  [213, '4-3-q19', '\\sqrt[3]{x}', ''],
  [244, '5-2-q8', '\\int_{-e-1}^{-2}'],
  [255, '5-3-q7', '\\int_0^1x\\arctan x'],
  [272, '5-6-q11', '\\int_0^x\\max'],
  [273, '5-6-q14', '\\int_0^2f(x-1)'],
  [287, '6-1-q7', '\\rho=a\\mathrm{e}^'],
  [294, '6-2-q10', '3\\ \\mathrm{cm}'],
  [294, '6-3-q1', 'x^3-5x^2+6x', '-s1'],
  [360, '7-10-q2', '\\dfrac{\\mathrm{d}x}{\\mathrm{d}t}+y=0,y|_{t=0}=0', '-s2']
]) {
  for (const key of part === undefined ? ['ch' + id] : ['ch' + id, 'o-ch' + id + part]) {
    assert.ok(math.get(key).q.includes(fragment), '教材第' + page + '页 ' + key + ' 应包含 ' + fragment);
  }
}
// 总习题六第1题。横轴以下的部分也要按正面积计入。
const primitive = x => x**4/4 - 5*x**3/3 + 3*x*x;
const area = (primitive(2) - primitive(0)) + (primitive(2) - primitive(3));
assert.equal(Math.round(area * 12), 37);
for (const id of ['ch6-3-q1','o-ch6-3-q1-s1']) assert.match(math.get(id).ans, /37\/12|frac\{37\}\{12\}/);
console.log('高数教材题干、积分上下限与分段面积通过');

// 习题7-7第1题。重根要保留自变量t，四阶方程中的实指数必须同时满足r^4=1。
const ode = math.get('ch7-7-q1').ans;
assert.ok(ode.includes('x=(C_1+C_2t)e^{5t/2}'), '4r²-20r+25的重根是5/2，解应是t的函数');
assert.ok(ode.includes('C_1e^x+C_2e^{-x}+C_3\\cos x+C_4\\sin x'), '四阶方程漏掉了负实根');

// 习题7-7第4题。由题面元件值验算两个衰减率，提前取整会使乘积少5%。
const discharge = math.get('ch7-7-q4');
const [, c, l, r] = discharge.q.replaceAll('\\,', '').match(/C=([\d.]+)\\times10\^\{-6\}.*L=([\d.]+).*R=(\d+)/);
const rates = [...discharge.ans.matchAll(/\\(?:alpha|beta)=(\d+)([+-]\d+)\\sqrt5/g)]
  .map(([,a,b]) => Number(a) + Number(b)*Math.sqrt(5));
assert.equal(rates.length, 2);
assert.ok(Math.abs((rates[0]+rates[1])*l/r - 1) < 1e-10);
assert.ok(Math.abs(rates[0]*rates[1]*l*c*1e-6 - 1) < 1e-10);
console.log('高数常系数微分方程、放电回路特征根复算通过');

// 习题7-10第2题第5问。两个余弦项在初始时刻必须相消。
for (const key of ['ch7-10-q2', 'o-ch7-10-q2-s5']) {
  const solution = math.get(key).ans.replaceAll('\\mathrm{e}', 'e').replaceAll(' ', '');
  const cosine = solution.match(/y=([+-]?\d+)\\cost\+\\sint([+-]\d+)e\^\{-t\}\\cost/);
  assert.ok(cosine, key + ' 未找到第5问的两个余弦项');
  const [, a, b] = cosine.map(Number);
  assert.equal(a + b, 0, key + ' 初值y(0)应为0');
  assert.equal(1 - b, -1, key + ' 由两式相减可得初值y′(0)=-1');
}
