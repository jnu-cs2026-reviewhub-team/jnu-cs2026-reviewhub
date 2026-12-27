/* 把按套分文件汇总为运行时加载的合并产物，减少页面启动时的模块请求数。
   题库变更后运行：node scripts/objectify/bundle-data.mjs */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const sites = [
  '高等数学（上）/1267816/高等数学习题网站/web/assets/js/data',
  '线性代数/1267816/线性代数习题网站/web/assets/js/data'
];

for (const rel of sites) {
  const dir = path.join(root, rel);
  for (const [src, out] of [['sets.js', 'all.js'], ['obj/sets.js', 'obj/all.js']]) {
    const sets = (await import(pathToFileURL(path.join(dir, src)).href)).default;
    fs.writeFileSync(path.join(dir, out),
      '/* 由 scripts/objectify/bundle-data.mjs 生成，请勿手改。 */\nexport default ' + JSON.stringify(sets) + ';\n',
      'utf8');
    if (out === 'obj/all.js') {
      const qs = sets.flatMap(s => s.questions || []);
      const meta = {
        total: qs.length,
        quick: qs.filter(q => q.auto !== false).length,
        self: qs.filter(q => q.auto === false).length,
        sourceCount: new Set(qs.map(q => q.src).filter(Boolean)).size
      };
      fs.writeFileSync(path.join(dir, 'obj/meta.js'),
        '/* 由 scripts/objectify/bundle-data.mjs 生成，请勿手改：客观题池计数，供首屏无需加载题库即可显示统计口径。 */\nexport default ' + JSON.stringify(meta) + ';\n',
        'utf8');
    }
  }
  console.log('bundled', rel);
}
