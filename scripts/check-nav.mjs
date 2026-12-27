/* 站点清单一致性校验：根 index.html 的 SITES、默认皮肤 ghostfibers 内嵌站点数组
   与磁盘目录/入口文件必须一致，防止新增或修改站点只改一处。 */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const problems = [];

function extractBalanced(text, startIdx) {
  const open = text.indexOf('[', startIdx);
  if (open < 0) throw new Error('未找到数组起始 [');
  let depth = 0, quote = null, esc = false;
  for (let i = open; i < text.length; i++) {
    const ch = text[i];
    if (quote) {
      if (esc) { esc = false; continue; }
      if (ch === '\\') { esc = true; continue; }
      if (ch === quote) quote = null;
      continue;
    }
    if (ch === '"' || ch === "'" || ch === '`') { quote = ch; continue; }
    if (ch === '[') depth++;
    else if (ch === ']') { depth--; if (depth === 0) return text.slice(open, i + 1); }
  }
  throw new Error('数组括号未闭合');
}

function parseArray(expr, label) {
  try { return vm.runInNewContext('(' + expr + ')', Object.create(null), { timeout: 2000 }); }
  catch (e) { throw new Error(label + ' 数组解析失败: ' + e.message); }
}

function normHref(h) { return String(h || '').replace(/^\.\//, '').replace(/\/+$/, ''); }

// 1) 根 index.html SITES
const rootHtml = fs.readFileSync(path.join(repoRoot, 'index.html'), 'utf8');
const sitesIdx = rootHtml.indexOf('var SITES =');
if (sitesIdx < 0) throw new Error('根 index.html 未找到 var SITES');
const sites = parseArray(extractBalanced(rootHtml, sitesIdx), 'index.html SITES');
if (!Array.isArray(sites) || !sites.length) problems.push('根 index.html SITES 为空');

for (const s of sites) {
  for (const k of ['group', 'title', 'desc', 'href']) {
    if (!s[k] || typeof s[k] !== 'string') problems.push(`SITES 条目缺 ${k}: ${JSON.stringify(s).slice(0, 80)}`);
  }
  const href = normHref(s.href);
  const target = path.join(repoRoot, decodeURIComponent(href));
  if (!fs.existsSync(target)) problems.push(`SITES href 指向不存在: ${s.title} -> ${s.href}`);
  if (s.repo) {
    const repoDir = path.join(repoRoot, s.repo);
    if (!fs.existsSync(repoDir)) problems.push(`SITES repo 目录不存在: ${s.title} -> ${s.repo}`);
  }
}

// 2) 默认皮肤 ghostfibers 打包产物中的站点数组（嵌入根导航时实际渲染的数据源）
const skinAssetDir = path.join(repoRoot, 'skins/ghostfibers/assets');
const bundleFile = fs.readdirSync(skinAssetDir).find(f => /^index-.*\.js$/.test(f));
if (!bundleFile) {
  problems.push('未找到 ghostfibers 入口脚本 assets/index-*.js');
} else {
  const bundle = fs.readFileSync(path.join(skinAssetDir, bundleFile), 'utf8');
  const marker = bundle.indexOf('[{title:"');
  if (marker < 0) problems.push('ghostfibers bundle 未找到内嵌站点数组');
  else {
    const expr = extractBalanced(bundle, marker);
    const embedded = parseArray(expr, 'ghostfibers bundle');
    const rootNorm = sites.map(s => ({
      title: s.title, tags: s.tags || [], desc: s.desc, contributor: s.contributor || '',
      href: normHref(s.href), repo: s.repo || ''
    }));
    if (embedded.length !== rootNorm.length) {
      problems.push(`站点数量不一致：根 index.html ${rootNorm.length} 条，ghostfibers 皮肤 ${embedded.length} 条`);
    }
    for (const r of rootNorm) {
      const e = embedded.find(x => x.title === r.title);
      if (!e) { problems.push(`ghostfibers 皮肤缺少站点：${r.title}`); continue; }
      for (const k of ['desc', 'contributor', 'href', 'repo']) {
        const ev = k === 'href' ? normHref(e[k]) : (e[k] || '');
        if (ev !== r[k]) problems.push(`站点「${r.title}」${k} 不一致（根=${r[k]}，皮肤=${ev}）`);
      }
      if (JSON.stringify(e.tags || []) !== JSON.stringify(r.tags)) {
        problems.push(`站点「${r.title}」tags 不一致（根=${JSON.stringify(r.tags)}，皮肤=${JSON.stringify(e.tags || [])}）`);
      }
    }
    for (const e of embedded) {
      if (!rootNorm.some(r => r.title === e.title)) problems.push(`ghostfibers 皮肤存在根 index.html 未登记的站点：${e.title}`);
    }
  }
}

if (problems.length) {
  for (const p of problems) console.error('NAV PROBLEM:', p);
  console.error(`nav check failed: ${problems.length} problem(s)`);
  process.exit(1);
}
console.log(`nav sites OK: ${sites.length} sites consistent with ghostfibers skin and disk`);
