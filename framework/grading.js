// 练习和考试用同一套逐空判分。并列的两项可交换，每个答案只匹配一次。
export function normalizeBlank(q,value) {
  const text = String(value ?? '');
  if (q.match === 'exact') return text;
  const normalized = text.normalize('NFKC').trim().toLowerCase();
  if (q.spaces === 'words') return normalized.replace(/\s+/g,' ');
  return normalized.replace(/\s+/g, q.ch === 'sql' ? ' ' : '').replace(/[。;]$/, '');
}

export function markBlanks(q, answers = [], accepted = []) {
  const norm = v => normalizeBlank(q,v);
  const free = new Set(q.blanks.keys());
  return q.blanks.map((_, i) => {
    const given = norm(answers[i]);
    if (!given) return false;
    const j = [...free].find(k => (q.unordered || k === i) && q.blanks[k].some(v => norm(v) === given));
    if (j !== undefined) free.delete(j);
    return j !== undefined || !!accepted[i];
  });
}

export function objScore(q, answer, each, accepted) {
  if (q.type === 'fill') {
    const marks = markBlanks(q, answer, accepted);
    return each * marks.filter(Boolean).length / marks.length;
  }
  const expected = q.ans ?? q.answer;
  if (q.type === 'multi') {
    const selected = new Set(answer);
    if (!selected.size || [...selected].some(k => !expected.includes(k))) return 0;
    return selected.size === expected.length ? each : each / 2;
  }
  return answer === expected ? each : 0;
}

export const objCorrect = (q, answer, accepted) => objScore(q, answer, 1, accepted) === 1;
