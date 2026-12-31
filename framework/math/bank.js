/* 题库装配：首屏只加载课后题库（all.js），客观题（obj/all.js，体积大）按需动态加载。
   客观题的 id 独立，src 指向对应原题；QMAP 在客观题加载后原地补齐，模块间共享同一引用。 */

// 题库会跳过不适合改编的题，也会把一道题拆开。数组下标只表示本次答题顺序。
function sourceOf(id, setName, position) {
  const match = id.match(/-q(\d+)([ab])?(?:-s(\d+))?$/);
  const num = match ? Number(match[1]) : position;
  const part = match?.[3] || ({a: 1, b: 2})[match?.[2]];
  const section = setName.startsWith('补充题') ? '补充题1.' + num
    : setName.replace(/^习题\s+(?=\d)/, '习题').split(' ')[0] + '第' + num + '题';
  return {num, sourceLabel: section + (part ? '（' + part + '）' : '')};
}

// 只拆题干与解答逐问对应的长题。合并讨论的几问保留整题。
function numbered(text) {
  const chunks = (' ' + text).split(/(?<=[\n；;　 ])(?=\\?\*?[（(]\d+[）)])/);
  const intro = chunks.shift().trim();
  return chunks.map((s, i) => {
    if (Number(s.match(/[（(](\d+)/)[1]) !== i + 1) return null;
    return (intro ? intro + '\n' : '') + s.trim();
  });
}

function questionParts(q) {
  const stems = numbered(q.q);
  if (stems.length < 6 || stems.includes(null)) return [];
  const answers = numbered(q.ans);
  if (answers.length !== stems.length || answers.includes(null)) return [];
  return stems.map((text, i) => ({q: text, ans: answers[i]}));
}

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
        ...sourceOf(id, name, qi + 1),
        q: (item.q || '').replace(/^\s*(\*?)\d+(?:[.．、](?!\d)|\.\d+　)\s*/, '$1'),
        opts: item.opts || [],
        ans: item.ans,
        exp: item.exp || '',
        blanks: item.blanks || [],
        code: item.code || '',
        score: Number(item.score) || 0,
        rubric: item.rubric || [],
        auto: item.auto !== false,
        fig: item.fig || '',
        answerFig: item.answerFig || '',
        src: item.src || ''
      };
      q.parts = type === 'calc' ? questionParts(q) : [];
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

export async function loadBank(base) {
  const [{default: RAW_SETS}, {default: OBJ_META}] = await Promise.all([
    import(new URL("data/all.js", base)), import(new URL("data/obj/meta.js", base))
  ]);
  const loadObjective = () => import(new URL("data/obj/all.js", base));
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
      examPromise = loadObjective().then(mod => {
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
      store.session?.ids.some(isObj) || store.paper?.ids.some(isObj) || has(store.drafts);
  }

  return {
    QUESTIONS, SETS, QMAP,
    EXAM_QUESTIONS, EXAM_SETS, EXAM_QMAP,
    QUICK_QUESTIONS, SELF_QUESTIONS, OBJ_META,
    ensureExamData, examLoadedNow, hasObjectiveRecords
  };
}
