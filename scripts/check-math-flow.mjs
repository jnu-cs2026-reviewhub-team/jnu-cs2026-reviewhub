// 在两个站点的真实题库上走一遍作答、续做、交卷和错题重练。
import assert from 'node:assert/strict';
import {partNumber, writeDraft, draftAt} from '../framework/math/domain/parts.js';

globalThis.window = {scrollTo() {}};
globalThis.document = {getElementById: () => null};
const saved = new Map();
globalThis.localStorage = {
  getItem: key => saved.get(key),
  setItem: (key, value) => saved.set(key, value)
};

for (const site of ['线性代数/1267816/线性代数习题网站', '高等数学（上）/1267816/高等数学习题网站']) {
  const {loadMath} = await import('../framework/math/course.js');
  const {createViews} = await import('../framework/math/views.js');
  const {isRight} = await import('../framework/math/core/judge.js');
  const course = createViews(await loadMath(new URL('../' + site + '/web/assets/js/', import.meta.url)));
  const {state, session, flow} = course;
  const {store, LSKEY} = course.local;
  const {QUESTIONS, QUICK_QUESTIONS, SELF_QUESTIONS, ensureExamData} = course.data;
  await ensureExamData();
  const {questionBody} = course.quiz;
  const calc = QUESTIONS.find(q => q.rubric.length >= 2);
  const fill = QUICK_QUESTIONS.find(q => q.type === 'fill');
  const tf = QUICK_QUESTIONS.find(q => q.type === 'tf' && !q.ans);
  const long = SELF_QUESTIONS[0];
  const start = (q, mode = 'practice') => {
    state.session = session.makeSession({ids: [q.id], mode, fresh: true});
    return state.session;
  };

  for (const q of [calc, long]) {
    const s = start(q);
    s.answers[q.id] = {v: '消元到第2行'};
    session.persistSession();
    const snapshot = JSON.parse(saved.get(LSKEY) || '{}').session;
    assert.equal(snapshot?.answers[q.id].v, '消元到第2行', '首题未评分的草稿应存盘');
    store.session = snapshot;
    assert.ok(session.resumeSaved());
    session.stopTimer();
    assert.equal(state.session.answers[q.id].v, '消元到第2行');
    assert.equal(store.progress[q.id], undefined);

    const exam = start(q, 'exam');
    flow.revealCalc();
    assert.ok(!exam.answers[q.id]?.revealed, '模拟考试交卷前不能看答案');
    exam.answers[q.id] = {v: '演算过程'};
    assert.equal(session.answeredCount(exam), 1, '草稿已写，等待交卷后自评');
    flow.finishExam();
    assert.equal(state.lastResult.pendingCalc, 1);
    flow.setCalcAll('ok');
    assert.equal(state.lastResult.score, q.score);
    assert.equal(state.lastResult.pendingCalc, 0);
    assert.ok(session.seedAnswers([q.id], 'practice')[q.id].revealed);
  }

  start(calc);
  flow.revealCalc();
  calc.rubric.forEach((_, i) => flow.toggleCalcItem(i));
  assert.equal(store.wrong[calc.id], undefined, '逐项勾满分不能留下错题');
  flow.setCalcAll('no');
  assert.equal(store.wrong[calc.id], 1);
  for (let run = 1; run <= 2; run++) {
    start(calc);
    flow.revealCalc();
    calc.rubric.forEach((_, i) => flow.toggleCalcItem(i));
    assert.equal(store.wrong[calc.id], run === 1 ? 1 : undefined, '按完整作答计次');
  }

  const split = QUESTIONS.find(q => q.parts.length && q !== calc);
  const splitSession = start(split);
  assert.equal(flow.sessionStats(splitSession).pendingCalc,0,'没动过的练习题留给补做');
  assert.equal(partNumber(split,{v:'整题旧草稿'},splitSession),0);
  const splitDraft = splitSession.answers[split.id] = {v:'旧稿',part:2};
  writeDraft(splitDraft,2,'新稿');
  assert.equal(draftAt(splitDraft,0),'旧稿');
  assert.equal(draftAt(splitDraft,1),'');
  assert.equal(draftAt(splitDraft,2),'新稿');
  session.persistSession();
  flow.finishPractice();
  assert.equal(state.lastResult.pendingCalc,1);
  assert.equal(draftAt(store.drafts[split.id],2),'新稿','先看成绩仍能补写原来的草稿');
  const paper = start(split,'exam');
  assert.deepEqual(paper.answers,{},'考试不能带入练习草稿');
  assert.equal(partNumber(split,{},paper),0,'交卷前只看整题');
  assert.doesNotMatch(questionBody(split,{},false,paper),/calc:check|calc-ans|整题思路/);
  state.session = splitSession;
  flow.setCalcAll('ok');
  assert.equal(store.drafts[split.id],undefined,'给分后清掉这份草稿');
  const grouped = QUESTIONS.find(q => q.rubric.length > 1 && q.rubric[0].score > 1);
  const attempt = start(grouped);
  const prior = store.attempts[grouped.id] || 0;
  flow.revealCalc();
  const part = grouped.rubric[0].score - 1;
  flow.toggleCalcItem(0, part);
  assert.equal(attempt.answers[grouped.id].score, part, '一组小问只做对一部分，按实际分值计分');
  flow.toggleCalcItem(1);
  assert.equal(attempt.answers[grouped.id].score, part + grouped.rubric[1].score);
  flow.toggleCalcItem(0, 0);
  assert.equal(attempt.answers[grouped.id].score, grouped.rubric[1].score);
  flow.setCalcAll('ok');
  assert.equal(store.attempts[grouped.id], prior + 1);
  assert.equal(store.wrong[grouped.id], undefined);

  assert.ok(!isRight(tf, ''), '空答案不能判为“错”选项');
  assert.ok(!isRight(tf, undefined));
  const exam = start(tf, 'exam');
  flow.selectAnswer('0');
  flow.finishExam();
  assert.equal(state.lastResult.score, tf.score);
  flow.selectAnswer('1');
  assert.equal(exam.answers[tf.id].v, '0');

  const skipped = start(tf);
  flow.selectAnswer('1');
  flow.finishPractice();
  assert.doesNotMatch(questionBody(tf, skipped.answers[tf.id], true, skipped), /data-act="confirm"/);
  flow.overrideCorrect();
  assert.equal(skipped.answers[tf.id].ok, undefined);

  const blank = start(fill, 'exam');
  blank.answers[fill.id] = {v: '  '};
  flow.finishExam();
  assert.equal(state.lastResult.answered, 0);
  assert.equal(store.wrong[fill.id], undefined);
  start(fill);
  flow.submitText('错误写法');
  flow.overrideCorrect();
  assert.equal(store.wrong[fill.id], undefined, '等价写法改判后应撤销这次误记');
  console.log(site.split('/')[0], '答题、续做、交卷、重练通过');
}
