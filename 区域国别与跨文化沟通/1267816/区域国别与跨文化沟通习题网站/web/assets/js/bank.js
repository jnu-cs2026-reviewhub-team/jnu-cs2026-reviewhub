import {BANK as source} from './data.js';
import {STUDY} from './study.js';
import {extra, readingNotes} from './reading.js';
import {notes, caseNotes, corrections} from './notes.js';

// 练习和中英对照共用分段。印刷页脚和来源注释不能插在英文句子中间。
const texts = new Map(source.readings.map(r => {
  const unit = STUDY.units.find(u => u.id === r.unit);
  const {blocks} = unit.reading.find(t => t.key === r.kind);
  const paragraphs = blocks.filter(b => b.k === 'p');
  return [r.id, {...r, paragraphs, text: paragraphs.map(b => b.en)}];
}));
function explain(q) {
  const edited = corrections[q.id];
  const original = q.origin === '学习通题库' ? q.exp : '';
  const originalQuestion = original && edited?.q ? q.q : '';
  const ans = q.type === 'multi' ? [...q.ans].sort().join('') : q.ans;
  return {...q, ...edited, ans, exp: notes[q.id], original, originalQuestion};
}

function locate(q) {
  const passage = texts.get(q.reading);
  const [quote, exp] = readingNotes[q.id] || [q.quote, q.exp];
  const para = quote && passage.text.findIndex(p => p.includes(quote)) + 1;
  const edited = q.origin === '课文题' && corrections[q.id];
  const source = edited ? q.source + '（选项已按正文校订）' : q.source;
  return {...q, ...corrections[q.id], source, exp, para, quote};
}

const added = extra.map(q => {
  const {unit, label} = texts.get(q.reading);
  return {...q, unit, type: 'read', origin: '模拟题', priority: '重点', source: label};
});

export const BANK = {
  ...source,
  readings: [...texts.values()],
  choices: source.choices.map(explain),
  tfs: source.tfs.map(explain),
  readingQuestions: [...source.readingQuestions, ...added].map(locate),
  cases: source.cases.map(q => {
    const note = caseNotes[q.id];
    const rubric = q.rubric.map((item, i) => ({...item, desc: note.criteria[i] || item.desc}));
    return {...q, ...corrections[q.id], theory: note.theory, rubric};
  })
};
