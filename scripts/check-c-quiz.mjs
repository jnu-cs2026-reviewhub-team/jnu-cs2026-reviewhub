// 使用答题页的题库、判题函数和作答记录。
import assert from 'node:assert/strict';
import { QMAP, QUESTIONS } from '../C语言/woteteow/期末刷题网站/quiz/assets/js/data/index.js';
import { isRight, fmtAns } from '../C语言/woteteow/期末刷题网站/quiz/assets/js/core/judge.js';
import { state } from '../C语言/woteteow/期末刷题网站/quiz/assets/js/core/state.js';
import { store, upgradeAnswers } from '../C语言/woteteow/期末刷题网站/quiz/assets/js/core/store.js';
import { makeSession, persistSession, answeredCount } from '../C语言/woteteow/期末刷题网站/quiz/assets/js/domain/session.js';
import { submitText, submitCodefill, overrideCorrect, finishPractice, finishExam } from '../C语言/woteteow/期末刷题网站/quiz/assets/js/domain/quiz-flow.js';

const q8 = QMAP['s3-choice-8'];
const q15 = QMAP['s3-choice-15'];
const arrayNames = QMAP['s3-tf-4'];
assert.ok(isRight(q8, 'B') && !isRight(q8, 'C'), '练习三单选8，B在函数体内重新声明了形参');
assert.match(q8.opts[1], /max\(x,\s*y\)\s*\{\s*int x,\s*y,/);
assert.match(q15.code, /std\.name/);
assert.match(q15.code, /"%c",\s*p->sex/);
assert.equal(q15.opts['ABCD'.indexOf(fmtAns(q15))], '②和④', '练习三单选15有两条错误语句');
assert.ok(isRight(arrayNames, '1') && !isRight(arrayNames, '0'), '同一作用域的数组和另一个变量不能同名');
const legacy = {
  progress: {[q8.id]:'no', [q15.id]:'no', [arrayNames.id]:'no', 's1-tf-10':'ok'},
  wrong: {[q8.id]:1, [q15.id]:1, [arrayNames.id]:2}, fav: {[q15.id]:1}, streak: {},
  session: {mode:'practice', answered:5, answers:{
    [q8.id]:{v:'B', submitted:true, ok:false},
    [q15.id]:{v:'C', submitted:true, ok:false},
    [arrayNames.id]:{v:'1', submitted:true, ok:false},
    's1-tf-10':{v:'1', submitted:true, ok:true},
    's1-fill-1':{v:'我的等价写法', submitted:true, ok:true}
  }}
};
const paper = structuredClone(legacy);
const seeded = structuredClone(legacy);
seeded.session.answers[q8.id].prev = true;
upgradeAnswers(seeded);
assert.equal(seeded.session.answers[q8.id], undefined, '按旧答案生成的选项不代表学生实际作答');
assert.equal(seeded.wrong[q8.id], 1);
paper.session.mode = 'exam';
upgradeAnswers(paper);
assert.equal(paper.session.answers[q8.id].ok, false, '未交卷不提前判分');
assert.equal(paper.session.answers[q15.id], undefined, '旧版第15题选项已重排');
upgradeAnswers(legacy);
assert.equal(legacy.session.answered, 4);
assert.equal(legacy.session.answers[q8.id].ok, true);
assert.equal(legacy.session.answers['s1-fill-1'].ok, true, '保留手动改判');
assert.equal(legacy.session.answers[q15.id], undefined);
assert.equal(legacy.fav[q15.id], 1);
assert.deepEqual(legacy.progress, {[q8.id]:'ok', [arrayNames.id]:'ok', 's1-tf-10':'no'});
assert.deepEqual(legacy.wrong, {[arrayNames.id]:1, 's1-tf-10':1});
assert.equal(legacy.streak[arrayNames.id], 1);
const upgraded = structuredClone(legacy);
upgradeAnswers(legacy);
assert.deepEqual(legacy, upgraded, '重复打开保留结果');
for (const q of QUESTIONS) {
  assert.doesNotMatch(q.exp, /按参考答案取|保留原卷答案|以任课老师的口径为准/, q.id);
  if (q.type === 'choice') {
    assert.equal(new Set(q.opts).size, 4, q.id);
    assert.deepEqual([...'ABCD'].filter(k => isRight(q, k)), [q.ans], q.id);
  }
  if (q.type === 'tf') {
    assert.equal(isRight(q, '1'), q.ans, q.id);
    assert.equal(isRight(q, '0'), !q.ans, q.id);
    assert.equal(isRight(q, ''), false, q.id + ' 空白不能算答对');
  }
}
function start(id, mode='practice') {
  return state.session = makeSession({ids: [id], mode, fresh: true});
}
for (const id of ['s1-fill-1', 's1-output-2', 's1-codefill-1']) {
  const q = QMAP[id];
  const submit = () => q.type === 'codefill' ? submitCodefill(q.blanks.map(() => 'x')) : submitText('x');
  start(id);
  submit();
  assert.equal(store.wrong[id], 1);
  overrideCorrect();
  assert.equal(store.progress[id], 'ok');
  assert.equal(store.wrong[id], undefined, '改判后不应有本次错题');
  assert.equal(store.streak[id], undefined);
  start(id);
  submit();
  start(id);
  submit();
  overrideCorrect();
  overrideCorrect();
  assert.equal(store.wrong[id], 1, '之前确实答错的记录要保留');
  assert.equal(store.streak[id], 1, '不能把一次改判当两次作答');
  start(id, 'exam');
  submit();
  overrideCorrect();
  assert.equal(store.streak[id], 1, '交卷前不能改分');
  finishExam();
  assert.equal(state.lastResult.no, 1);
  overrideCorrect();
  assert.equal(state.lastResult.ok, 1);
  assert.equal(store.wrong[id], undefined, '连续两次答对后移出');
}
for (const mode of ['practice', 'exam']) {
  for (const [id, empty] of [['s1-fill-2', '  '], ['s1-output-3', '\n'], ['s1-codefill-2', ['', ' ']]]) {
    const s = start(id, mode);
    if (Array.isArray(empty)) submitCodefill(empty);
    else submitText(empty);
    assert.equal(answeredCount(s), 0, id + ' 空白未作答');
    s.answers[id] = {v: empty};
    if (mode === 'exam') finishExam();
    else finishPractice();
    assert.equal(state.lastResult.no, 0);
    assert.equal(store.wrong[id], undefined);
  }
}
const draft = start('s1-fill-3');
draft.answers[draft.ids[0]] = {v: '第一个元素'};
assert.equal(persistSession(), true);
assert.equal(store.session.answered, 0, '练习中草稿不能算提交');
start('s2-fill-1');
assert.equal(persistSession(), false);
assert.equal(store.session.ids[0], draft.ids[0], '误开空卷不能覆盖原稿');

for (const [id, bad] of [
  ['s1-fill-1', 'y%2==1'], ['s1-fill-6', 'Switch'], ['s2-output-5', 'ccbbaa'],
  ['s2-output-2', '* ** *** ****'], ['s3-codefill-2', ["'a'", 'ch+1']],
  ['s3-codefill-2', ['"A"', 'ch+1']], ['s3-codefill-3', ['scanf("% d",&a)', 'n++', 's/10.0']],
  ['s3-codefill-3', ['scanf("%d",&a)', 'n+ +', 's/10.0']],
  ['s1-codefill-1', ['f1+f2','i%5==0','f1']], ['s1-codefill-2', ['x>0','x<amin']],
  ['s1-codefill-2', ['x> =0','x<amin']], ['s2-codefill-4', ['scanf("%5s",str)', 'i=4', 'str[2*i]=str[i-1]']]
]) assert.equal(isRight(QMAP[id], bad), false, id + ' 不应接受 ' + bad);
assert.ok(isRight(QMAP['s1-fill-1'], '(y ％ 2 ≠ 0)'));
assert.ok(isRight(QMAP['s3-codefill-3'], ['scanf("%d", &a);', '++n', '(double)s / 10']));
for (const q of QUESTIONS) {
  const solution = q.type === 'codefill' ? q.blanks.map(b => b.a[0]) :
    Array.isArray(q.ans) ? q.ans[0] : q.ans;
  assert.ok(isRight(q, solution), q.id + ' 标准解应通过');
  assert.ok(!isRight(q, ''), q.id + ' 空白不得分');
  assert.doesNotMatch(q.exp, /\{\{\d+\}\}/, q.id);
}
console.log('C语言勘误、判分、草稿、练习与考试改判通过');
