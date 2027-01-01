import fs from 'node:fs';
import path from 'node:path';
import {createRequire} from 'node:module';
import {noteRenderer} from '../framework/markdown.js';

const require = createRequire(import.meta.url);
const reader = noteRenderer(require('../framework/vendor/markdown-it/markdown-it.min.js'),
  require('../framework/vendor/katex/katex.min.js'),true);

export function courseNotes(folder) {
  const notes = [];
  if (!fs.existsSync(folder)) return notes;
  function walk(dir) {
    for (const file of fs.readdirSync(dir,{withFileTypes:true})) {
      if (/^[._]|^readme\.md$/i.test(file.name)) continue;
      const full = path.join(dir,file.name);
      if (file.isDirectory()) {
        if (!/^(images|assets)$/i.test(file.name)) walk(full);
        continue;
      }
      if (!file.isFile() || !/\.(md|pdf|jpe?g|png|webp)$/i.test(file.name)) continue;
      const name = path.relative(folder,full).split(path.sep).join('/');
      const ext = path.extname(name);
      let title = path.basename(name,ext);
      if (ext.toLowerCase() === '.md') {
        const text = fs.readFileSync(full,'utf8').replace(/^\uFEFF/,'');
        try {
          const tokens = reader.parse(text,{});
          const first = tokens.findIndex(t => t.type === 'heading_open' && t.tag === 'h1');
          if (first !== -1) title = tokens[first+1].content;
          reader.renderer.render(tokens,reader.options,{});
          for (const block of tokens) for (const item of block.children || []) {
            if (item.type !== 'image') continue;
            const src = item.attrGet('src');
            if (/^(?:[a-z]+:|\/)/i.test(src)) continue;
            const image = path.resolve(dir,decodeURIComponent(src.split(/[?#]/)[0]));
            if (!fs.statSync(image,{throwIfNoEntry:false})?.isFile()) throw Error('找不到配图 '+src);
          }
        } catch (err) {
          throw Error(full+' '+err.message);
        }
      }
      notes.push({file:name,title});
    }
  }
  walk(folder);
  const order = new Intl.Collator('zh-CN',{numeric:true});
  return notes.sort((a,b) => Number(!/\.md$/i.test(a.file))-Number(!/\.md$/i.test(b.file)) ||
    order.compare(a.file,b.file));
}
