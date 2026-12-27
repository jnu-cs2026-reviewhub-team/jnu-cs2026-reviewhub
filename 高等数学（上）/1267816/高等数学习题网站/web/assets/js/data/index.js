/* 题库装配：首屏只加载课后题库（all.js），客观题（obj/all.js，体积大）按需动态加载。
   客观题的 id 独立，src 指向对应原题；QMAP 在客观题加载后原地补齐，模块间共享同一引用。 */
import RAW_SETS from './all.js';
import OBJ_META from './obj/meta.js';

function build(rawSets) {
  const questions = [];
  const sets = [];
  const map = Object.create(null);
  rawSets.forEach((raw, si) => {
    const no = si + 1;
    const name = raw.name || ('第' + no + '套');
    const set = {no, id: raw.id || ('set' + no), name, ids: [], byType: {}, total: 0};
    (raw.questions || []).forEach((item, qi) => {
      const type = item.type || 'choice';
      const id = item.id || (set.id + '-' + type + '-' + (qi + 1));
      const q = {
        id,
        set: no,
        setLabel: name,
        type,
        point: Array.isArray(item.point) ? item.point : [],
        num: qi + 1,
        q: item.q || '',
        opts: item.opts || [],
        ans: item.ans,
        exp: item.exp || '',
        blanks: item.blanks || [],
        code: item.code || '',
        score: Number(item.score) || 0,
        rubric: item.rubric || [],
        auto: item.auto !== false,
        fig: item.fig || '',
        src: item.src || ''
      };
      if (map[q.id]) console.warn('重复题目id：' + q.id);
      questions.push(q);
      map[q.id] = q;
      set.ids.push(q.id);
      (set.byType[q.type] = set.byType[q.type] || []).push(q.id);
    });
    set.total = set.ids.length;
    sets.push(set);
  });
  return {questions, sets, map};
}

const practice = build(RAW_SETS);

const QUESTIONS = practice.questions;
const SETS = practice.sets;
/* 客观题相关容器保持同一引用，加载完成后原地填充，供已导入模块的 live binding 直接读取 */
const EXAM_QUESTIONS = [];
const EXAM_SETS = [];
const EXAM_QMAP = Object.create(null);
/* 客观题快刷池：只收自动判分题（单选/判断/固定答案填空）；自评填空单列。 */
const QUICK_QUESTIONS = [];
const SELF_QUESTIONS = [];
const QMAP = Object.assign(Object.create(null), practice.map);

let examPromise = null;
let examLoaded = false;
function ensureExamData() {
  if (examLoaded) return Promise.resolve(true);
  if (!examPromise) {
    examPromise = import('./obj/all.js').then(mod => {
      const exam = build(mod.default);
      EXAM_QUESTIONS.push(...exam.questions);
      EXAM_SETS.push(...exam.sets);
      Object.assign(EXAM_QMAP, exam.map);
      Object.assign(QMAP, exam.map);
      for (const q of exam.questions) {
        if (q.auto !== false) QUICK_QUESTIONS.push(q);
        else SELF_QUESTIONS.push(q);
      }
      examLoaded = true;
      return true;
    }).catch(err => {
      examPromise = null;
      throw err;
    });
  }
  return examPromise;
}
function examLoadedNow() { return examLoaded; }
function hasObjectiveRecords(store) {
  const isObj = id => /^(o-|ex-)/.test(id);
  const has = obj => obj && Object.keys(obj).some(isObj);
  if (!store) return false;
  return has(store.progress) || has(store.wrong) || has(store.fav) ||
    !!(store.session && Array.isArray(store.session.ids) && store.session.ids.some(isObj));
}

export {
  QUESTIONS, SETS, QMAP,
  EXAM_QUESTIONS, EXAM_SETS, EXAM_QMAP,
  QUICK_QUESTIONS, SELF_QUESTIONS, OBJ_META,
  ensureExamData, examLoadedNow, hasObjectiveRecords
};
