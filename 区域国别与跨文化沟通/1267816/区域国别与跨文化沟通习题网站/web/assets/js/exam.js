import {BANK} from './bank.js';

const {meta, choices, tfs, readings, readingQuestions, cases} = BANK;
const inScope = q => meta.examUnits.includes(q.unit);
const pool = {
  choice: choices.filter(q => inScope(q) && q.type === 'choice'),
  tf: tfs.filter(inScope),
  reading: readings.filter(inScope),
  case: cases.filter(inScope)
};

function sample(items, n = items.length) {
  const a = items.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a.slice(0, n);
}

function section(type, ratio) {
  const list = pool[type];
  return sample([
    ...sample(list.filter(q => q.origin === '学习通题库'), ratio.learning),
    ...sample(list.filter(q => q.origin === '模拟题'), ratio.mock)
  ]).map(q => ({kind: 'q', qid: q.id, sec: type}));
}

// 老师要求阅读多数题与课后题不同。每篇选5道模拟题，再补2或3道课后题。
function passages(mode) {
  const texts = kind => pool.reading.filter(r => r.kind === kind);
  const papers = mode === 'mix' ? [sample(texts('A'), 1)[0], sample(texts('B'), 1)[0]] : sample(texts(mode), 2);
  const extra = sample([2, 3]);
  return papers.flatMap((r, i) => {
    const qs = readingQuestions.filter(q => q.reading === r.id);
    const mock = qs.filter(q => q.origin === '模拟题');
    const vocab = sample(mock.filter(q => q.point.includes('词义')), 1)[0];
    return sample([
      vocab, ...sample(mock.filter(q => q !== vocab), 4),
      ...sample(qs.filter(q => q.origin === '课文题'), extra[i])
    ]).map(q => ({kind: 'q', qid: q.id, sec: 'read' + i}));
  });
}

export function makeExam(mode) {
  return {
    mode, screens: [
      ...section('choice', meta.choiceRatio), ...section('tf', meta.tfRatio),
      ...passages(mode),
      {kind: 'case', cases: sample(pool.case, meta.examStructure.casePick).map(q => q.id)}
    ],
    idx: 0, answers: {}, chosenCase: null,
    endAt: Date.now() + meta.examMinutes * 60000, result: null
  };
}

export function isCorrect(q, ans) {
  if (q.type === 'multi') return [...(ans || '')].sort().join('') === [...q.ans].sort().join('');
  return ans === q.ans;
}

export function gradeExam(exam, questions, auto) {
  const detail = exam.screens.filter(s => s.kind === 'q').map(({qid, sec}) => {
    const user = exam.answers[qid] || '';
    return {qid, sec, user, ok: isCorrect(questions[qid], user)};
  });
  const right = section => detail.filter(d => d.sec.startsWith(section) && d.ok).length;
  const choiceScore = right('choice'), tfScore = 2 * right('tf'), readScore = 2 * right('read');
  const caseId = exam.chosenCase;
  const answeredCase = !!caseId && !!exam.answers['case:' + caseId]?.trim();
  return {
    objective: choiceScore + tfScore + readScore, choiceScore, tfScore, readScore,
    detail, caseId, answeredCase, scores: caseId ? questions[caseId].rubric.map(() => 0) : [], auto
  };
}
