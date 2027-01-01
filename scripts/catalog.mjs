import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {siteFor, validateCourse, mediaFiles} from '../framework/course.js';
import {verifyCourseMath} from './verify-tex.mjs';
import {syncText} from './generated.mjs';
import {courseNotes} from './notes.mjs';

export const root = fileURLToPath(new URL('../', import.meta.url));

export function readCourse(file) {
  if (file instanceof URL) file = fileURLToPath(file);
  try {
    const data = validateCourse(JSON.parse(fs.readFileSync(file, 'utf8').replace(/^\uFEFF/, '')));
    verifyCourseMath(data);
    for (const name of mediaFiles(data)) {
      const src = path.join(path.dirname(file),name);
      if (!fs.statSync(src, {throwIfNoEntry:false})?.isFile()) throw Error('没有找到配套文件 ' + name);
    }
    return data;
  } catch (e) {
    throw Error(`${file}\n${e.message}`);
  }
}

// 只接收课程内容。现有课程直接改仓库内的原件，避免误把同名外部文件当成更新。
export function importCourse(file, {base = root, check = false} = {}) {
  const course = readCourse(file);
  if (course.entry || course.repo) throw Error('导入课程只需填写内容，入口和目录会自动生成');
  const courses = collect(base);
  const dir = path.join(base, 'courses', course.id);
  const existing = courses.find(c => c.id === course.id);
  const media = mediaFiles(course);
  if (existing) {
    if (JSON.stringify(existing) !== JSON.stringify(course)) throw Error(`已有同名课程，请直接编辑courses/${course.id}/course.json`);
    for (const name of media) {
      const src = path.resolve(path.dirname(file),name);
      const dest = path.join(dir,name);
      if (src !== dest && !fs.readFileSync(src).equals(fs.readFileSync(dest))) {
        throw Error(`配套文件内容不同，请直接更新courses/${course.id}/${name}`);
      }
    }
  } else if (!check) {
    fs.mkdirSync(dir);
    for (const name of media) fs.copyFileSync(path.join(path.dirname(file),name), path.join(dir,name));
    fs.copyFileSync(file, path.join(dir,'course.json'));
  }
  return {course, exists:!!existing, files:media.length};
}

export function collect(base = root) {
  const courses = [];
  for (const dir of fs.readdirSync(path.join(base, 'courses'), {withFileTypes: true})) {
    if (!dir.isDirectory()) continue;
    const file = path.join(dir.parentPath, dir.name, 'course.json');
    const course = readCourse(file);
    if (course.id !== dir.name) throw Error(file + ' 的id必须和目录名相同');
    if (course.entry && !fs.existsSync(path.join(base, course.entry, 'index.html'))) throw Error(file + ' 找不到站点入口');
    if (course.repo && !fs.existsSync(path.join(base, course.repo))) throw Error(file + ' 找不到仓库目录');
    courses.push(course);
  }
  return courses.sort((a, b) => (a.order ?? Infinity) - (b.order ?? Infinity) || a.id.localeCompare(b.id));
}

export function output(courses, base = root) {
  const sites = courses.map(course => {
    const site = siteFor(course);
    const notes = courseNotes(path.join(base,'courses',course.id,'notes'));
    if (notes.length) site.notes = notes;
    return site;
  });
  return '// 由node scripts/sync.mjs汇总，课程内容在courses/。\n' +
    'globalThis.REVIEWHUB_SITES = ' + JSON.stringify(sites, null, 2) + ';\n';
}

export function updateCatalog(base = root, check = false) {
  const courses = collect(base);
  const file = path.join(base, 'framework/catalog.js');
  syncText(file,output(courses,base),check && '课程清单已过期，请运行node scripts/sync.mjs');
  return courses;
}
