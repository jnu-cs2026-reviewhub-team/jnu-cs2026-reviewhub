/* 为没出过配套题的习题生成草稿。正式题库在data/obj/逐题维护。 */
import fs from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { markSelfFill } from './mark-self-fill.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '../..');
const sites = {
  gs: path.join(root, '高等数学（上）/1267816/高等数学习题网站/web/assets/js/data'),
  xd: path.join(root, '线性代数/1267816/线性代数习题网站/web/assets/js/data')
};
const base = (await import('./objectify-map.mjs')).default;
const more = (await import('./objectify-more.mjs')).default;
const angles = (await import('./objectify-angles.mjs')).default;
const { splitSubquestions } = await import('./split-subquestions.mjs');
const map = Object.fromEntries(['gs', 'xd'].map(k => [k, Object.assign({}, base[k], more[k], angles[k])]));

const raw = s => 'String.raw`' + s + '`';
const ansCode = (v, type) => typeof v === 'boolean' ? String(v) : type === 'choice' ? "'" + v + "'" : raw(v);
const BLOCK = /\n    \{\n      id: '([^']+)',[\s\S]*?\n    \}/g;

function mapped(block, item) {
  let out = block
    .replace(/type: '\w+'/, () => "type: '" + item.type + "'")
    .replace(/score: [\d.]+/, () => 'score: ' + item.score)
    .replace(/q: String\.raw`[\s\S]*?`/, () => 'q: ' + raw(item.q))
    .replace(/ans: (?:String\.raw`[\s\S]*?`|'[^']*'|true|false)/, () => 'ans: ' + ansCode(item.ans, item.type))
    .replace(/,\s*\n\s*rubric: \[[\s\S]*?\n      \]/, () => ',\n      rubric: []');
  if (item.exp) out = out.replace(/exp: String\.raw`[\s\S]*?`/, () => 'exp: ' + raw(item.exp));
  if (item.opts) {
    const opts = 'opts: [' + item.opts.map(o => raw(o)).join(', ') + ']';
    if (/opts: \[[\s\S]*?\],/.test(out)) out = out.replace(/opts: \[[\s\S]*?\],/, () => opts + ',');
    else out = out.replace(/(\n      q: String\.raw`[\s\S]*?`,)/, m => m + '\n      ' + opts + ',');
  } else {
    out = out.replace(/,\s*\n\s*opts: \[[\s\S]*?\],/, () => '');
  }
  return out;
}

/* 第4章不定积分计算题与查积分表单题就地转为填空。 */
function ch4Fill(block, id) {
  if (id === 'ch4-4-q23' || id === 'ch4-5-q1' || !/^ch4-/.test(id)) return block;
  const qm = block.match(/q: String\.raw`([\s\S]*?)`/);
  const am = block.match(/ans: String\.raw`([\s\S]*?)`/);
  if (!qm || !am) return block;
  const q = qm[1], a = am[1];
  const fixAns = {'ch4-3-q19': String.raw`$2\mathrm{e}^{\sqrt{x}}\left(\sqrt{x}-1\right)+C$`};
  let expr = null, ans = null;
  const m1 = q.match(/^求下列不定积分：\s*\n(\$\\displaystyle\\int[\s\S]+?)\.$/);
  if (m1 && (/^\$[\s\S]+\$\.$/.test(a) || fixAns[id])) {
    expr = m1[1];
    ans = fixAns[id] || a.replace(/\.$/, '');
  } else if (/^ch4-5-q\d+$/.test(id)) {
    const m2 = q.match(/^利用积分表计算下列不定积分：\s*(\$[\s\S]+\$)\.?\s*$/);
    if (m2 && /^\$[\s\S]+\$\.?\s*$/.test(a)) { expr = m2[1]; ans = a.replace(/\.$/, ''); }
  }
  if (!expr) return block;
  return block
    .replace(/type: 'calc'/, () => "type: 'fill'")
    .replace(/score: \d+/, () => 'score: 2')
    .replace(/q: String\.raw`[\s\S]*?`/, () => 'q: String.raw`填空：' + expr + '=______`')
    .replace(/ans: String\.raw`[\s\S]*?`/, () => 'ans: String.raw`' + ans + '`')
    .replace(/,\s*\n\s*rubric: \[[\s\S]*?\]\s*\n\s*\}/, () => ',\n      rubric: []\n    }');
}

const rawCode = s => 'String.raw`' + s + '`';
/* 从原题块里提取原始字段，拆出的小题直接复用，不重写题干与解答。 */
function splitBlock(block) {
  const qm = block.match(/q: String\.raw`([\s\S]*?)`/);
  const am = block.match(/ans: String\.raw`([\s\S]*?)`/);
  const em = block.match(/exp: String\.raw`([\s\S]*?)`/);
  const sm = block.match(/score: ([\d.]+)/);
  const pm = block.match(/point: (\[[^\]]*\])/);
  const fm = block.match(/fig: '([^']*)'/);
  if (!qm || !am || !sm || !pm) return [];
  const fields = [qm[1], am[1], em ? em[1] : ''];
  if (fields.some(s => /`|\$\{/.test(s))) return [];
  return splitSubquestions({
    id: block.match(/id: '([^']+)'/)[1],
    q: qm[1], ans: am[1], exp: em ? em[1] : '',
    score: Number(sm[1]), point: pm[1], fig: fm ? fm[1] : ''
  }).map(o => {
    const ansCode = o.type === 'tf' ? String(o.ans) : o.type === 'choice' ? "'" + o.ans + "'" : rawCode(o.ans);
    const opts = Array.isArray(o.opts) ? ',\n      opts: [' + o.opts.map(rawCode).join(', ') + ']' : '';
    return '\n    {\n      id: \'' + o.id + '\',\n      src: \'' + o.src + '\',\n'
      + '      point: ' + o.point + ',\n      type: \'' + o.type + '\',\n      score: ' + o.score + ',\n'
      + '      q: ' + rawCode(o.q) + opts + ',\n      ans: ' + ansCode + ',\n'
      + '      exp: ' + rawCode(o.exp) + ',\n      rubric: []'
      + (o.fig ? ',\n      fig: \'' + o.fig + '\'' : '') + '\n    }';
  });
}

let draft, total = 0;
for (const [site, dir] of Object.entries(sites)) {
  const sets = (await import(pathToFileURL(path.join(dir, 'obj/sets.js')))).default;
  const existing = new Set(sets.flatMap(s => s.questions.map(q => q.src)));
  const items = map[site];
  for (const f of fs.readdirSync(dir).filter(x => /^ch\d.*\.js$/.test(x)).sort()) {
    const text = fs.readFileSync(path.join(dir, f), 'utf8').replace(/\r\n/g, '\n');
    const head = text.slice(0, text.indexOf('\n    {'));
    const setId = (head.match(/id: '([^']+)'/) || [])[1] || f.replace(/\.js$/, '');
    const setName = (head.match(/name: '([^']+)'/) || [])[1] || setId;
    const blocks = [];
    for (const m of text.matchAll(BLOCK)) {
      let block = m[0], id = m[1];
      if (existing.has(id)) continue;
      let keep = false;
      if (items[id]) block = mapped(block, items[id]);
      else if (/type: '(?:choice|fill|tf)'/.test(block)) keep = true; /* 教材原有客观题 */
      else block = ch4Fill(block, id);
      if (block === m[0] && !keep) {
        blocks.push(...splitBlock(block));
        continue;
      }
      block = block.replace(/id: '([^']+)'/, (mm, oid) => "id: 'o-" + oid + "',\n      src: '" + oid + "'");
      blocks.push(block);
    }
    if (!blocks.length) continue;
    total += blocks.length;
    draft ??= fs.mkdtempSync(path.join(tmpdir(), 'reviewhub-'));
    const objDir = path.join(draft, site);
    fs.mkdirSync(objDir, { recursive: true });
    const out = "/* 草稿，逐题核实后再收录。 */\n"
      + "export default {\n  id: 'o-" + setId + "',\n  name: '" + setName + "',\n  questions: ["
      + blocks.map(markSelfFill).join(',') + '\n  ]\n};\n';
    fs.writeFileSync(path.join(objDir, f), out, 'utf8');
  }
}
console.log(draft ? total + '道配套题草稿已写入' + draft : '没有新增的配套题草稿。');
