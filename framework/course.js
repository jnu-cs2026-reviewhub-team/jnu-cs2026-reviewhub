import {normalizeBlank} from './grading.js';

// 维护端和课程页共用同一份数据约定。
const text = value => typeof value === 'string' && !!value.trim();
const stableId = value => text(value) && /^[a-z0-9][a-z0-9_-]*$/.test(value) && !Object.hasOwn(Object.prototype, value);
const kinds = ['choice', 'multi', 'tf', 'fill', 'written'];

function check(ok, where, message) {
  if (!ok) throw Error(`${where}，${message}`);
}

function validURL(url) {
  try { new URL(url); return true; } catch { return false; }
}

function checkLinks(links = [], id) {
  check(Array.isArray(links), id, '学习资源应为列表');
  for (const link of links) {
    check(text(link.title) && /^https?:\/\//.test(link.url) && validURL(link.url), id, '资料需要标题和有效网址');
  }
}

export function validateCourse(course) {
  const { id, title, summary, tags = [], topics = [], questions = [], entry, materials = [], classes = [] } = course;
  check(stableId(id), '课程id', '用小写字母、数字、短横线或下划线，首位用字母或数字');
  check(text(title) && text(summary), id, '请填写课程标题title和简介summary');
  check(Array.isArray(tags) && tags.every(text), id, 'tags应为文字列表');
  checkLinks(course.resources, id);
  for (const key of ['group', 'author', 'name']) if (course[key] != null) check(text(course[key]), id, key + '应为文字');
  check(Array.isArray(topics) && Array.isArray(questions), id, 'topics和questions都应为列表');
  if (course.order != null) check(Number.isFinite(course.order), id, '排序值order应为数字');
  if (entry) {
    check(text(entry) && !/[:?#\\]|\.\.|^\//.test(entry) && entry.endsWith('/'), id, '原站入口应为仓库内相对目录');
  } else {
    check(topics.length, id, '请至少添加一个知识点');
  }

  const materialIds = new Set();
  check(Array.isArray(materials), id, 'materials应为列表');
  for (const m of materials) {
    check(stableId(m.id) && !materialIds.has(m.id), id, '材料id无效或重复 ' + m.id);
    check(text(m.text) || m.media, m.id, '请添加材料正文或媒体文件');
    if (m.media) {
      const {type, src, alt, from = 0, to} = m.media;
      check(['audio','video','image'].includes(type), m.id, '材料支持音频、视频和图片');
      check(text(src) && !/[\\/:?#%]/.test(src) && !src.startsWith('.') && !/\.json$/i.test(src), m.id, '媒体请与课程文件放在一起，src只填文件名');
      if (type === 'image') check(text(alt), m.id, '图片需要文字说明alt');
      if (type !== 'image') check(Number.isFinite(from) && from >= 0 && (to == null || (Number.isFinite(to) && to > from)), m.id, '片段起止按秒填写，结束时间应大于开始时间');
    }
    materialIds.add(m.id);
  }
  check(Array.isArray(classes), id, 'classes应为教学班列表');
  const classIds = new Set();
  for (const group of classes) {
    check(stableId(group.id) && !classIds.has(group.id) && text(group.title), id, '教学班需要独立的id和名称');
    classIds.add(group.id);
  }
  const index = new Map();
  for (const topic of topics) {
    check(stableId(topic.id) && !index.has(topic.id), id, '知识点id无效或重复 ' + topic.id);
    check(text(topic.title) && text(topic.note), topic.id, '请填写知识点标题和讲解');
    for (const key of ['example','exampleCode','exampleTitle']) if (topic[key] != null) check(text(topic[key]),topic.id,key+'应为文字');
    if (topic.recall != null) {
      const {prompt,hint,answer,code} = topic.recall;
      check(text(prompt) && text(answer),topic.id,'自测需要问题和解答');
      if (hint != null) check(text(hint),topic.id,'自测提示应为文字');
      if (code != null) check(text(code),topic.id,'自测代码应为文字');
    }
    check(Array.isArray(topic.requires ?? []), topic.id, 'requires应为先修知识点id列表');
    if (topic.material) check(materialIds.has(topic.material), topic.id, '找不到材料 ' + topic.material);
    checkLinks(topic.links, topic.id);
    index.set(topic.id, topic);
  }
  const done = new Set();
  function visit(topic, path) {
    if (done.has(topic.id)) return;
    check(!path.includes(topic.id), topic.id, '先修关系成环 ' + [...path, topic.id].join(' → '));
    for (const id of topic.requires || []) {
      check(index.has(id), topic.id, '找不到先修知识点 ' + id);
      visit(index.get(id), [...path, topic.id]);
    }
    done.add(topic.id);
  }
  topics.forEach(t => visit(t, []));

  for (const group of classes) {
    if (!group.topics) continue;
    check(Array.isArray(group.topics) && group.topics.length && group.topics.every(key => index.has(key)), group.id, '请填写本班使用的知识点id');
  }
  const ids = new Set();
  for (const q of questions) {
    check(stableId(q.id) && !ids.has(q.id), id, '题号无效或重复 ' + q.id);
    ids.add(q.id);
    check(index.has(q.topic), q.id, '找不到知识点 ' + q.topic);
    if (q.material) check(materialIds.has(q.material), q.id, '找不到材料 ' + q.material);
    if (q.classes) check(Array.isArray(q.classes) && q.classes.length && q.classes.every(k => classIds.has(k)), q.id, '请填写有效的教学班id');
    if (q.kind != null) check(text(q.kind), q.id, '题型名称kind应为文字');
    check(kinds.includes(q.type), q.id, '题型可选 ' + kinds.join('、'));
    check(text(q.stem) && text(q.explanation), q.id, '请填写题干stem和解析explanation');
    if (q.points != null) check(Number.isFinite(q.points) && q.points > 0, q.id, '分值应大于0');
    if (q.minutes != null) check(Number.isInteger(q.minutes) && q.minutes > 0, q.id, '预计用时按整分钟填写');
    if (q.type === 'choice' || q.type === 'multi') {
      check(Array.isArray(q.options) && q.options.length >= 2 && q.options.length <= 26 && q.options.every(text), q.id, '请填写2到26个选项');
      check(new Set(q.options.map(s => s.trim())).size === q.options.length, q.id, '选项重复');
      check(text(q.answer) && /^[A-Z]+$/.test(q.answer) && [...q.answer].every(c => c.charCodeAt(0) - 65 < q.options.length), q.id, '答案应对应选项字母');
      check(q.type === 'choice' ? q.answer.length === 1 : q.answer.length >= 2 && new Set(q.answer).size === q.answer.length, q.id, '正确选项数量与题型不符');
    } else if (q.type === 'tf') {
      check(typeof q.answer === 'boolean', q.id, '判断题答案用true或false');
    } else if (q.type === 'fill') {
      if (q.spaces != null) check(['ignore','words'].includes(q.spaces), q.id, 'spaces可选ignore或words');
      if (q.match != null) check(q.match === 'exact' && q.spaces == null, q.id, '逐字匹配只填match为exact');
      check(Array.isArray(q.blanks) && q.blanks.length && q.blanks.every(a => Array.isArray(a) && a.length && a.every(text)), q.id, '每空需要一组可接受答案');
      const seen = new Map();
      q.blanks.forEach((choices,index) => {
        for (const value of choices) {
          const key = normalizeBlank(q,value);
          check(key, q.id, '答案只含会被忽略的字符，请改用逐字匹配');
          if (q.unordered) check(!seen.has(key) || seen.get(key) === index, q.id, '不分顺序时请给每空不同的答案');
          seen.set(key,index);
        }
      });
    } else {
      check(text(q.answer) && Array.isArray(q.rubric) && q.rubric.length && q.rubric.every(item => text(item.text) && Number.isFinite(item.points) && item.points > 0), q.id, '书面题需要参考答案和各得分点');
      check(q.points == null || Math.abs(q.points - pointsFor({rubric: q.rubric})) < 1e-7, q.id, '评分项相加与总分不符');
    }
  }

  const variants = classes.length ? classes.map(c => classFor(course, c.id)) : [course];
  for (const variant of variants) if (variant.exam) checkExam(variant);
  return course;
}

export function classFor(course, id) {
  if (!course.classes?.length) return course;
  const group = course.classes.find(c => c.id === id) ?? course.classes[0];
  const topics = course.topics.filter(t => !group.topics || group.topics.includes(t.id));
  const allowed = new Set(topics.map(t => t.id));
  return {
    ...course, classId: group.id, className: group.title,
    summary: group.summary || course.summary,
    exam: group.exam === undefined ? course.exam : group.exam,
    topics: topics.map(t => ({...t, requires: t.requires?.filter(k => allowed.has(k))})),
    questions: (course.questions || []).filter(q => allowed.has(q.topic) && (!q.classes || q.classes.includes(group.id)))
  };
}

export const mediaFiles = course => [...new Set((course.materials || []).filter(m => m.media).map(m => m.media.src))];

export function examPools({topics, questions = [], exam}) {
  const allowed = new Set(topics.filter(t => !t.optional).map(t => t.id));
  const pool = questions.filter(q => allowed.has(q.topic));
  if (exam.sections) return exam.sections.map(s => ({
    ...s, candidates: pool.filter(q => (q.kind || q.type) === s.kind)
  }));
  if (exam.counts) return Object.entries(exam.counts).map(([kind, count]) => ({
    kind, count, candidates: pool.filter(q => q.type === kind)
  }));
  return [{kind:'整卷', candidates:pool, count:pool.length}];
}

function checkExam(course) {
  const {exam} = course;
  const id = course.classId || course.id;
  check(Number.isInteger(exam.minutes) && exam.minutes > 0, id, '考试时间按整分钟填写');
  if (exam.layout) check(['page','single'].includes(exam.layout), id, '试卷版式可选page或single');
  if (exam.sections) check(Array.isArray(exam.sections) && !exam.counts, id, '分大题组卷请填写sections，不同时填写counts');
  const pools = examPools(course);
  check(pools.length && new Set(pools.map(s => s.kind)).size === pools.length, id, '请填写互不重复的大题');
  for (const {kind, count, total, candidates} of pools) {
    check(text(kind) && Number.isInteger(count) && count > 0 && count <= candidates.length, id, kind + '要求抽' + count + '题，可用' + candidates.length + '题');
    if (total != null) check(Number.isFinite(total) && total > 0, id, '大题总分应大于0');
  }
}

export function pointsFor(q) {
  return q.points ?? q.rubric?.reduce((s, r) => s + r.points, 0) ?? q.blanks?.length ?? 1;
}

export function siteFor(course) {
  const {id, title, summary, author = '', tags = [], group = '课程', entry} = course;
  return {
    id, name: course.name || title, title, desc: summary, contributor: author, tags, group,
    ...(course.resources?.length && {resources:course.resources}),
    href: entry || 'learn/?course=' + id,
    repo: course.repo || 'courses/' + id
  };
}
