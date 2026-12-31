import assert from 'node:assert/strict';
import {STUDY} from '../区域国别与跨文化沟通/1267816/区域国别与跨文化沟通习题网站/web/assets/js/study-guide.js';
import {BANK as source} from '../区域国别与跨文化沟通/1267816/区域国别与跨文化沟通习题网站/web/assets/js/data.js';
import {BANK} from '../区域国别与跨文化沟通/1267816/区域国别与跨文化沟通习题网站/web/assets/js/bank.js';
import {makeExam, gradeExam, isCorrect} from '../区域国别与跨文化沟通/1267816/区域国别与跨文化沟通习题网站/web/assets/js/exam.js';

const {choices, tfs, readings, readingQuestions, cases, meta} = BANK;
const all = [...choices, ...tfs, ...readingQuestions, ...cases];
const questions = Object.fromEntries(all.map(q => [q.id, q]));
assert.equal(Object.keys(questions).length, all.length);
const passages = new Map(readings.map(r => [r.id, r]));
for (const q of [...source.choices, ...source.tfs].filter(q => q.origin === '学习通题库')) {
  const edited = questions[q.id];
  assert.deepEqual(edited.opts, q.opts, q.id);
  assert.ok(isCorrect(edited, q.ans), q.id);
  assert.equal(edited.original, q.exp, q.id);
  if (q.q !== edited.q) assert.equal(edited.originalQuestion, q.q);
}
assert.match(questions['lt-tf-u3-08'].q, /by total area/);
assert.match(questions['mock-choice-u2-06'].q, /Literature/);
assert.match(STUDY.units.find(u => u.id === 5).cards.find(c => c.q.includes('CIS')).a, /乌兹别克斯坦/);
assert.doesNotMatch(JSON.stringify(STUDY.units.find(u => u.id === 9)), /1769 (?:Captain )?James Cook测绘Australia/);
assert.equal(new Set(cases.map(q => q.rubric[1].desc)).size, cases.length);
assert.equal(new Set([...choices, ...tfs].map(q => q.exp)).size, choices.length + tfs.length);

for (const q of all) {
  if (q.type === 'case') {
    assert.equal(q.rubric.reduce((sum, item) => sum + item.max, 0), 20, q.id);
    assert.ok(q.requirements && q.background && q.theory, q.id);
    continue;
  }
  assert.ok(q.q && q.exp, q.id);
  assert.match(q.exp, /\p{Script=Han}/u, q.id);
  if (q.type === 'tf') assert.ok(['对', '错'].includes(q.ans), q.id);
  else {
    assert.equal(new Set(q.opts.map(s => s.trim())).size, q.opts.length, q.id);
    assert.equal(new Set(q.ans).size, q.ans.length, q.id);
    assert.equal(q.ans, [...q.ans].sort().join(''), q.id);
    assert.ok([...q.ans].every(c => q.opts['ABCDE'.indexOf(c)]), q.id);
    assert.equal(q.ans.length > 1, q.type === 'multi', q.id);
    assert.ok(isCorrect(q, [...q.ans].reverse().join('')), q.id);
    if (q.type === 'multi') assert.ok(!isCorrect(q, q.ans.slice(1)), q.id);
  }
  if (q.reading) {
    const text = passages.get(q.reading);
    const p = text.paragraphs[q.para - 1];
    assert.ok(p?.en.includes(q.quote) && p.zh, q.id + ' 找不到对应的中英段落');
    assert.equal(q.unit, text.unit, q.id);
  }
}
for (const r of readings) {
  const mock = readingQuestions.filter(q => q.reading === r.id && q.origin === '模拟题');
  assert.ok(mock.length >= 5 && mock.some(q => q.point.includes('词义')), r.id);
}

// 按课堂说明核对各部分分值。25+5、8+2、每篇5道新题是本站组卷比例。
for (const mode of ['A', 'B', 'mix']) {
  for (let i = 0; i < 30; i++) {
    const paper = makeExam(mode);
    const ids = paper.screens.filter(s => s.kind === 'q').map(s => s.qid);
    const list = ids.map(id => questions[id]);
    assert.equal(new Set(ids).size, 55);
    assert.ok(list.every(q => meta.examUnits.includes(q.unit) && q.type !== 'multi'));
    assert.equal(list.filter(q => q.type === 'choice' && q.origin === '学习通题库').length, 25);
    assert.equal(list.filter(q => q.type === 'tf' && q.origin === '学习通题库').length, 8);
    const articles = list.filter(q => q.type === 'read');
    const groups = Object.values(Object.groupBy(articles, q => q.reading));
    assert.deepEqual(groups.map(g => g.length).sort(), [7, 8]);
    assert.equal(groups.map(g => passages.get(g[0].reading).kind).join(''), mode === 'mix' ? 'AB' : mode + mode);
    for (const group of groups) {
      assert.ok(group.some(q => q.point.includes('词义')));
      assert.ok(group.filter(q => q.origin === '模拟题').length > group.length / 2);
    }
    const options = paper.screens.at(-1).cases;
    assert.equal(new Set(options).size, 2);
    assert.ok(options.every(id => meta.examUnits.includes(questions[id].unit)));
    paper.chosenCase = options[1];
    const blank = gradeExam(paper, questions, true);
    assert.equal(blank.objective, 0);
    assert.ok(!blank.answeredCase && blank.scores.every(n => n === 0));
    paper.answers = Object.fromEntries(list.map(q => [q.id, q.ans]));
    paper.answers['case:' + options[0]] = '另一题的草稿';
    paper.answers['case:' + options[1]] = '   \n';
    assert.ok(!gradeExam(paper, questions).answeredCase);
    paper.answers['case:' + options[1]] = '我的分析';
    const graded = gradeExam(paper, questions);
    assert.ok(graded.answeredCase && graded.scores.every(n => n === 0));
    assert.deepEqual([graded.choiceScore, graded.tfScore, graded.readScore, graded.objective], [30, 20, 30, 80]);
  }
}
console.log('区域国别', all.length, '题，', readingQuestions.length, '个原文定位，三种模式各30份模拟卷通过');
