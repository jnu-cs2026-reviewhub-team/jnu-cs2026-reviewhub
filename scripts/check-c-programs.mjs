// 用上机页自带的编译器运行题库中的代码，不依赖本机的C编译环境。
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { QUESTIONS } from '../C语言/woteteow/期末刷题网站/quiz/assets/js/data/index.js';
import { normOutput } from '../C语言/woteteow/期末刷题网站/quiz/assets/js/core/judge.js';
import { createCompiler, compile, evaluate } from '../C语言/woteteow/期末刷题网站/quiz/assets/js/oj/engine.mjs';

const vendor = new URL('../C语言/woteteow/期末刷题网站/quiz/oj/vendor/tinyc/', import.meta.url);
const read = name => readFile(new URL(name, vendor), 'utf8');
const cc = await createCompiler(read);

const outputInputs = {
  's1-output-2': 'A\n', 's2-output-2': '3\n',
  's3-output-2': '4\n', 's3-output-6': 'I am a student\n'
};
const harness = {
  's1-codefill-6': 'printf("%d %d %d",my_cmp("ab","abc"),my_cmp("abc","abc"),my_cmp("cat","car"));',
  's1-codefill-7': 'printf("%d %d %d %d %d",fun("aaab","aab"),fun("",""),fun("","t"),fun("test","tests"),fun("abc","c"));',
  's3-codefill-2': 'printf("%c%c%c%c",fun(\'Z\'),fun(\'Y\'),fun(\'!\'),fun(\'z\'));',
  's3-codefill-6': 'int a[10]={1,2,3,4,5};move(a,5,2);move(a,5,0);move(a,5,5);for(int i=0;i<5;i++)printf("%d",a[i]);',
  's2-choice-13': 'printf("%d %d",st(""),st("abcdef"));'
};
const examples = {
  's1-choice-5': [['', '2']],
  's1-choice-6': [['', '2,2,2']],
  's1-choice-9': [['', '951']],
  's1-choice-11': [['', 'nice to you']],
  's2-choice-7': [['', '6']],
  's2-choice-13': [['', '0 6']],
  's1-codefill-1': [['', '0, 1, 1, 2, 3,\n5, 8, 13, 21, 34,\n55, 89, 144, 233, 377,\n610, 987, 1597, 2584, 4181,']],
  's1-codefill-2': [['80 0 95 -1\n', 'amax=95.000000\namin=0.000000'], ['33 -1\n','amax=33.000000\namin=33.000000']],
  's1-codefill-3': [['', '7654321']],
  's1-codefill-4': [['', '13,14']],
  's1-codefill-5': [['', 'max=23,line=0']],
  's1-codefill-6': [['', '-99 0 2']],
  's1-codefill-7': [['', '1 1 0 0 1']],
  's2-codefill-1': [['', Array.from({length:100}, (_,i)=>i+1).filter(n=>n%3).join(' ')]],
  's2-codefill-2': [['','m=-5']],
  's2-codefill-3': [['Xa 3@ 5 #!\n', "please input a string:\nletters' number: 2\nspace's number: 3\ndigit's number: 2\nother's number: 3"]],
  's2-codefill-4': [['12345\n','please input digits: output is:1 2 3 4 5'], ['00012\n','please input digits: output is:0 0 0 1 2']],
  's2-codefill-5': [['', '']],
  's2-codefill-6': [['', '153\n370\n371\n407']],
  's2-codefill-7': [['alpha zoo abc zebra abc\n', 'input 5 string:\nNow, the new sequence is:\nabc\nabc\nalpha\nzebra\nzoo']],
  's3-codefill-1': [['', 'm=-5']],
  's3-codefill-2': [['', 'AZ!z']],
  's3-codefill-3': [['1 2 3 4 5 6 7 8 9 10\n', '请输入10个整数：\n平均值为5.500000，共有10个正数。']],
  's3-codefill-4': [['', '1\n1 1\n1 2 1\n1 3 3 1\n1 4 6 4 1']],
  's3-codefill-5': [['', 'max=9,min=-1']],
  's3-codefill-6': [['', '45123']],
  's3-codefill-7': [['abba\n', 'YES'], ['x\n', 'YES'], ['a b a\n','YES'], ['aaab\n','NO'], ['Abba\n','NO']]
};

function source(q){
  const code = q.code.replace(/\{\{(\d+)\}\}/g, (_,i)=>q.blanks[i-1].a[0]);
  if (harness[q.id]) return '#include <stdio.h>\n' + code + '\nint main(void){' + harness[q.id] + '}';
  if (q.id === 's1-choice-9') return '#include <stdio.h>\nint main(void){' + code + '}';
  return code;
}

let count = 0, runs = 0;
for (const q of QUESTIONS){
  if (q.type !== 'output' && q.type !== 'codefill' && !examples[q.id]) continue;
  const pairs = q.type === 'output' ? [[outputInputs[q.id] || '', q.ans[0]]] : examples[q.id];
  assert.ok(pairs, q.id + ' 缺少程序样例');
  if (q.type === 'choice' && !harness[q.id]) assert.equal(q.opts['ABCD'.indexOf(q.ans)], pairs[0][1], q.id);
  assert.equal(compile(cc, source(q)), null, q.id);
  count++;
  for (const [stdin,expected] of pairs) {
    let out = '';
    cc.setIO({out:s=>{out+=s;}, err:console.error, in:()=>null});
    const args = q.id === 's2-output-5' ? ['S','AA','BB','CC'] : [];
    await cc.runWasmFile('/a.out', {args, stdin});
    assert.equal(normOutput(out), normOutput(expected), q.id + ' 输入 ' + JSON.stringify(stdin));
    runs++;
  }
}
console.log(`C语言${count}段程序编译通过，${runs}组输入输出正确`);
const tasks = JSON.parse(await read('../../problems.json'));
const get = number => tasks.find(q => q.id === 'OJ-' + String(number).padStart(3,'0'));
for (const task of tasks) {
  assert.ok(task.hint && task.tests.length && task.samples.length, task.id);
  if (task.tags.some(tag => tag === '程序改错' || tag === '程序填空')) assert.ok(task.starter, task.id);
  if (task.trace) assert.match(task.code, /main\s*\(/, task.id);
  for (const sample of task.samples){
    const t = task.tests.find(t => t.input === sample.input &&
      JSON.stringify(t.setupFiles) === JSON.stringify(sample.setupFiles));
    assert.equal(t?.output, sample.output, task.id);
    assert.deepEqual(t.expectedFiles, sample.expectedFiles, task.id);
  }
}
// 先用题意核对判题数据，避免参考程序和标准答案一起出错。
const primeTests = get(41).tests;
for (const input of ['-7','0','1','2','49']) assert.ok(primeTests.some(t => t.input.trim() === input));
for (const { input, output } of primeTests) {
  const n = Number(input);
  let divisors = 0;
  for (let i=1; i<=n; i++) if (n % i === 0) divisors++;
  assert.equal(output.trim(), divisors === 2 ? 'yes' : 'no', '判素数 ' + input);
}
for (const { input, output } of get(19).tests) {
  const grades = input.trim().split(/\s+/).map(Number);
  assert.ok(grades.pop() < 0 && grades.length > 0 && grades.every(x => x >= 0 && x <= 100));
  assert.equal(output.trim(), `amax=${Math.max(...grades).toFixed(6)}\namin=${Math.min(...grades).toFixed(6)}`);
}
for (const n of [13,14,15,16]) {
  for (const { input,output } of get(n).tests) {
    const score = Number(input);
    const valid = score >= 0 && score <= 100;
    assert.ok(valid || n > 14, '百分制成绩超出题目范围');
    const grade = 'EDCBA'[[60,70,80,90].filter(x => score >= x).length];
    assert.equal(output.trim(), valid ? grade : '输入数据错');
  }
}
for (const t of get(59).tests) assert.equal(t.expectedFiles.test, t.input.split('!')[0].toUpperCase()+'!');
for (const t of get(60).tests) assert.equal(t.expectedFiles.C, [...(t.setupFiles.A+t.setupFiles.B)].sort().join(''));
let points=0;
for (const task of tasks){
  const result = await evaluate(cc, {code:task.code, mode:'submit', tests:task.tests});
  assert.equal(result.status, 'AC', task.id + ' ' +
    (result.compileError || JSON.stringify(result.tests.find(t=>t.status!=='AC'))));
  points+=result.passed;
}
const space = await evaluate(cc, {code:'#include <stdio.h>\nint main(void){puts("row  \\n  end");}', mode:'sample',
  tests: [{output:'row\n  end'}, {output:'row\nend'}]});
assert.deepEqual(space.tests.map(t => t.status), ['AC','WA']);
assert.equal((await evaluate(cc,{code:'int main(){',mode:'sample',tests:[]})).status,'CE');
console.log(`上机${tasks.length}题，${points}个测试点通过`);
