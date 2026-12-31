import { recordResult } from '../../../../../../framework/progress.js';
export { markBlanks, objScore, objCorrect } from '../../../../../../framework/grading.js';

export function examQuestions(questions, type, chapters) {
  return questions.filter(q => q.type === type && chapters.has(q.ch) && (type !== 'fill' || q.blanks.length === 2));
}

export function recordOutcome(store, run, id, ok) {
  const records = run.records ??= {};
  recordResult(store, id, ok ? 'ok' : 'partial', records[id] ??= {});
}
