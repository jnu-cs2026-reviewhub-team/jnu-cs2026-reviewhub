const symbols = {
  '∞':'infty', 'π':'pi', '√':'sqrt', 'λ':'lambda', 'α':'alpha', 'β':'beta', 'θ':'theta',
  '∫':'int', '∑':'sum', '≤':'le', '≥':'ge', '≠':'ne', '→':'to', '−':'-', '—':'-'
};

function fold(text) {
  return text.replace(/²/g, '^2').replace(/³/g, '^3').normalize('NFKC').toLowerCase();
}

export function normalize(text) {
  return fold(text)
    .replace(/\\(?:left|right|limits|displaystyle|mathrm|operatorname|quad|qquad)\b/g, '')
    .replace(/\\(?:,|;|!|:)/g, '')
    .replace(/\\[dt]frac\b/g, 'frac')
    .replace(/[∞π√λαβθ∫∑≤≥≠→−—]/g, ch => symbols[ch])
    .replace(/[\s$\\{}]/g, '');
}

// “习题4-2第2题（44）”和“4-2 第2题 第44问”指同一问。
function queryText(query) {
  return fold(query.trim()).replace(/(\d+[-—]\d+)\s+(?=第\d+题)/g, '$1')
    .replace(/题\s*第\s*(\d+)\s*小?问/g, '题($1)')
    .replace(/题\s*\(\s*(\d+)\s*\)/g, '题($1)');
}

export function requestedPart(query) {
  return Number(queryText(query).match(/题\((\d+)\)/)?.[1]);
}

export function partLabels(q) {
  return q.parts?.map((_,i) => (q.sourceLabel || q.label)+'('+(i+1)+')') || [];
}

export function keywordFilter(query) {
  const words = queryText(query).split(/\s+/).map(normalize);
  return item => words.every(word => item.text.includes(word));
}
