import {root, updateCatalog, importCourse} from './catalog.mjs';

const args = process.argv.slice(2);
const check = args[0] === '--check';
if (check) args.shift();
try {
  if (args.length > 1 || args[0]?.startsWith('-')) throw Error('用法：node scripts/sync.mjs [--check] [课程文件.json]');
  if (args[0]) {
    const {course, exists, files} = importCourse(args[0], {check});
    const verb = exists ? '课程已存在，内容相同' : check ? '可导入' : '已导入';
    console.log(`${verb}：${course.title}，${course.topics.length}个知识点，${course.questions?.length ?? 0}题，${files}份配套文件`);
  }
  const courses = updateCatalog(root, check);
  if (!check && !args[0]) await import('./objectify/bundle-data.mjs');
  console.log(`${courses.length}门课程${check ? '清单一致' : '已同步'}，${courses.map(c => c.name || c.title).join('、')}`);
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
