import {createRequire} from 'node:module';
import {formulas, spaceMatrixRows} from '../framework/math/core/format.js';

const require = createRequire(import.meta.url);

export function verifyText(where, texts) {
  let count = 0;
  for (const text of texts) {
    for (const {source, display} of formulas(text)) {
      try {
        const katex = require('../framework/vendor/katex/katex.min.js');
        katex.renderToString(spaceMatrixRows(source), {
          displayMode:display, throwOnError:true, strict:'ignore', trust:false, output:'html'
        });
      } catch (e) {
        throw Error(`${where}的公式无法显示　${source}\n${e.message}`);
      }
      count++;
    }
  }
  return count;
}

export function verifyCourseMath(course) {
  let count = 0;
  for (const t of course.topics) count += verifyText(t.id, [t.note,t.example,t.recall?.prompt,t.recall?.hint,t.recall?.answer]);
  for (const m of course.materials || []) count += verifyText(m.id, [m.text]);
  for (const q of course.questions || []) {
    count += verifyText(q.id, [q.stem,q.passage,q.hint,q.explanation,
      ...(q.options || []), ...(q.blanks || []).flat(),
      q.type === 'written' ? q.answer : '', ...(q.rubric || []).map(r => r.text)]);
  }
  return count;
}
