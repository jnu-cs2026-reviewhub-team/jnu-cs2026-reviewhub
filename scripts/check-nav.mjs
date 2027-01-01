import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {root, updateCatalog} from './catalog.mjs';
import {siteFor} from '../framework/course.js';

const sites = updateCatalog(root, true).map(siteFor);
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
const plain = read('index.html');
const ghost = read('skins/ghostfibers/index.html');
for (const page of [plain, ghost, read('learn/index.html'), read('notes/index.html'), read('framework/notes.js'), read('framework/navigation.js'), read('framework/learn.js')]) {
  assert.doesNotMatch(page, /导入课程|课程导入|type=["']file["']|showOpenFilePicker/,'课程只从维护端加入');
}
assert(read('framework/learn.js').includes('REVIEWHUB_SITES.find'), '课程页应按导航中的课程编号取资料');
const nav = read('framework/navigation.js');
assert(plain.includes('src="./framework/catalog.js"') && plain.includes('src="./framework/navigation.js"'));
assert(nav.includes('globalThis.REVIEWHUB_SITES'));
assert(!/reviewhub-skin-frame|<iframe/.test(plain+nav+read('skins/skin-loader.js')), '切换外观时保留原来的导航和课程列表');
assert(ghost.includes('location.replace(url)') && ghost.includes('ghostfibers'), '旧光丝入口应回到总导航');
const pages = ['index.html','learn/index.html','notes/index.html',...new Set(sites.filter(s => !s.href.includes('?')).map(s => s.href+'index.html'))];
pages.push(sites.find(s => s.id === 'cquiz').href + 'oj.html');
for (const file of pages) {
  const html = read(file);
  assert.equal((html.match(/skins\/skin-loader\.js/g)||[]).length,1,file+'缺少统一的外观按钮');
  assert.equal((html.match(/skins\/skins\.config\.js/g)||[]).length,1,file+'缺少外观配置');
  assert(!/reviewhub\.nav\.theme|[◐◑]/.test(html),file+'不应另写深浅模式切换');
  for (const [,uri] of html.matchAll(/(?:src|href)="([^"#?:]+)"/g)) {
    if (uri.startsWith('//')) continue;
    const dest = path.resolve(root,path.dirname(file),decodeURIComponent(uri));
    assert(fs.existsSync(dest), file+' 缺文件 '+uri);
  }
}
const origin = new URL('https://example.org/review/');
assert.equal(new Set(sites.map(s => s.href)).size, sites.length, '课程入口重复');
for (const s of sites) {
  const url = new URL(s.href, origin);
  assert(url.href.startsWith(origin.href), s.title);
  const dir = decodeURIComponent(url.pathname.slice(origin.pathname.length));
  assert(fs.existsSync(path.join(root, dir, 'index.html')), s.href);
  if (url.search) assert.equal(url.searchParams.get('course'), s.id);
  assert(fs.existsSync(path.join(root, s.repo)), s.repo);
}
console.log(`${sites.length}个课程入口、${pages.length}个页面共用外观设置，课程文件、网址与目录一致`);
