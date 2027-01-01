// 0表示整题。旧草稿和未交卷的考试继续按整题作答。
export function partNumber(q, a, s) {
  if (!q.parts.length || (s.mode === 'exam' && !s.revealed) || a.whole) return 0;
  if (a.part) return a.part;
  return typeof a.v === 'string' && a.v ? 0 : 1;
}

// 只写过整题时沿用原来的字符串。分问草稿按原题小问序号存，整题草稿放在第0项。
export function draftAt(a, n) {
  return (Array.isArray(a.v) ? a.v[n] : n ? '' : a.v) || '';
}

export function writeDraft(a, n, value) {
  if (!n && !Array.isArray(a.v)) {
    a.v = value;
    return;
  }
  if (!Array.isArray(a.v)) a.v = [a.v || ''];
  a.v[n] = value;
}

export function draftText(value) {
  if (!Array.isArray(value)) return value;
  return value.map((text,i) => text && i ? '(' + i + ') ' + text : text).filter(Boolean).join('\n');
}
