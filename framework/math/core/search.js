const symbols = {
  '∞':'infty', 'π':'pi', '√':'sqrt', 'λ':'lambda', 'α':'alpha', 'β':'beta', 'θ':'theta',
  '∫':'int', '∑':'sum', '≤':'le', '≥':'ge', '≠':'ne', '→':'to', '−':'-', '—':'-'
};

function normalize(text) {
  return text.replace(/²/g, '^2').replace(/³/g, '^3').normalize('NFKC').toLowerCase()
    .replace(/\\(?:left|right|limits|displaystyle|mathrm|operatorname|quad|qquad)\b/g, '')
    .replace(/\\(?:,|;|!|:)/g, '')
    .replace(/\\[dt]frac\b/g, 'frac')
    .replace(/[∞π√λαβθ∫∑≤≥≠→−—]/g, ch => symbols[ch])
    .replace(/[\s$\\{}]/g, '');
}

// 首次打开搜索时题库已加载，直接索引完整题干、选项和推导。
export function searchIndex(questions) {
  return questions.map(q => ({
    id: q.id,
    y: q.type,
    text: normalize([q.id, q.sourceLabel, q.setLabel, ...q.point, q.q, ...q.opts, q.exp, q.ans,
      ...q.parts.map((_, i) => q.sourceLabel + '(' + (i + 1) + ')')].join('|'))
  }));
}

export function keywordFilter(query) {
  const words = query.trim().replace(/(\d+[-－—]\d+)\s+(?=第\d+题)/g, '$1')
    .replace(/题\s+(?=[(（])/g, '题').split(/\s+/).map(normalize);
  return item => words.every(word => item.text.includes(word));
}
