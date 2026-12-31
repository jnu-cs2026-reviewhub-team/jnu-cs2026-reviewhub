import { TYPES } from '../config.js';

function compact(text) {
  return text.normalize('NFKC').toLowerCase().replace(/\s+/g, '');
}

export function searchIndex(questions) {
  return questions.map(q => {
    const label = q.setLabel + TYPES[q.type].name + '第' + q.num + '题';
    const answers = q.blanks.flatMap(blank => blank.a);
    const fields = [q.id, label, TYPES[q.type].short, ...q.point, q.q, q.code, ...q.opts, q.exp, q.ans, ...answers];
    return { id: q.id, label, text: compact(fields.join('\u0000')) };
  });
}

export function keywordFilter(query) {
  const words = query.trim().split(/\s+/).map(compact);
  return item => words.every(word => item.text.includes(word));
}
