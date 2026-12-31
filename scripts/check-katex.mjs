import assert from 'node:assert/strict';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
import {collect, root} from './catalog.mjs';
import {verifyCourseMath, verifyText} from './verify-tex.mjs';
import {formulas} from '../framework/math/core/format.js';

const mixed = String.raw`支付\$2或\$5。$a$、$$b$$、\(c\)和\[d\]`;
assert.deepEqual([...formulas(mixed)].map(m => [m.source,m.display]),
  [['a',false],['b',true],['c',false],['d',true]]);
let total = 0;
for (const course of collect()) {
  total += verifyCourseMath(course);
  if (!['gaoshu','xiandai'].includes(course.id)) continue;
  const dir = path.join(root, course.entry, 'assets/js/data');
  const load = async name => (await import(pathToFileURL(path.join(dir,name)).href)).default;
  for (const rel of ['sets.js','obj/sets.js']) {
    for (const set of await load(rel)) {
      for (const q of set.questions) {
        total += verifyText(course.id + '/' + q.id, [
          q.q, q.ans, q.hint, q.exp, ...(q.rubric || []).map(r => r.text), ...(q.opts || [])
        ]);
      }
    }
  }
  const qr = await load('ch-quickref.js');
  const texts = [qr.title,qr.lead,qr.foot];
  for (const ch of qr.chapters) {
    texts.push(ch.name);
    for (const b of ch.blocks) texts.push(b.h,...(b.items || []));
  }
  total += verifyText(course.id + '/速查', texts);
}
console.log('KaTeX formulas:',total,'errors:',0);
