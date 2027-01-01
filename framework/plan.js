import {summarize} from './progress.js';

export function library(course, questions = course.questions ?? []) {
  const topics = course.topics.map(t => ({...t, questions: []}));
  const byTopic = new Map(topics.map(t => [t.id, t]));
  for (const q of questions) {
    const topic = byTopic.get(q.topic);
    if (!topic) throw Error(`${course.title}的${q.id}找不到知识点${q.topic}`);
    topic.questions.push(q);
  }
  return {course, topics, byTopic, questions};
}

// 原题号继续用于读写进度。旧站按章节或考点名归类，新课程直接给出topic。
export function fromBank(course, bank) {
  const keys = new Map(course.topics.map(t => [t.unit ?? t.title, t.id]));
  return library(course, bank.map(q => {
    const unit = q.unit ?? q.ch ?? (course.id === 'cquiz' ? Number(q.point[0].match(/\d+/)[0]) : q.point[1]);
    const key = Array.isArray(q.point) ? q.point[1] : q.point;
    return {
      id: q.id, type: q.type, topic: keys.get(unit), stem: q.q || q.title, code:q.code,
      label: q.sourceLabel || [q.setLabel, key].filter(Boolean).join(' '),
      src: q.src, auto: q.auto, focus:key, minutes:q.minutes, parts:q.parts,
      priority: q.priority === '重点' || q.priority === '必背'
    };
  }));
}

// 按本地日历比较日期，避免临近午夜时显示差一天。
export function daysLeft(date, now = new Date()) {
  if (!date) return null;
  const today = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  return Math.round((Date.parse(date) - today) / 86400000);
}

export function topicState(topic, store) {
  const stats = summarize(topic.questions.map(q => q.id), store);
  const read = !!store.read?.[topic.id];
  const state = stats.wrong ? '错题' : stats.hinted ? '待复测' : stats.correct === stats.total && stats.total ? '已全对' :
    stats.done ? '继续练' : read ? '已读' : '未学';
  return {...stats, read, state};
}

export function firstStep(library, store, topic, selected) {
  for (const id of topic.requires ?? []) {
    const prev = library.byTopic.get(id);
    if (selected && !selected.has(id)) continue;
    const state = topicState(prev, store);
    if (!state.read && state.correct === state.hinted) return firstStep(library, store, prev, selected);
  }
  return topic;
}

export function timeFor(question) {
  if (question.minutes) return question.minutes;
  if (question.type === 'case') return 15;
  if (question.parts?.length) return Math.max(6,question.parts.length);
  if (['calc', 'written', 'comp','sqlwrite'].includes(question.type) || question.auto === false) return 6;
  if (['noun', 'short', 'codefill', 'read'].includes(question.type)) return 3;
  return question.type === 'fill' ? 2 : 1;
}

// 同章的题不一定考同一件事。数学题的原题和从中拆出的小问也不能互当新题。
const source = q => q.src || q.id;
const focus = q => q.topic + '/' + (q.focus || '');

function subject(q) {
  if (q.topic) return focus(q);
  if (Array.isArray(q.point)) return q.point.length > 1 ? q.point.join('/') : '';
  return q.point ? [q.unit ?? q.ch, q.point].join('/') : '';
}

export function similarQuestion(q, pool, store, ids) {
  const key = subject(q);
  if (!key) return;
  const run = new Set(ids);
  const seen = new Set([source(q)]);
  const candidates = [];
  for (const other of pool) {
    const id = other.id;
    if (run.has(id) || store.progress[id] || store.wrong[id] || store.attempts[id] ||
        store.drafts?.[id] || store.session?.answers?.[id] || store.resume?.sel?.[id]) {
      seen.add(source(other));
    } else if (key === subject(other)) candidates.push(other);
  }
  const text = item => [item.stem || item.q || item.title, item.code].join('').replace(/\s+/g,'');
  const stem = text(q);
  const fresh = candidates.filter(item => !seen.has(source(item)) && text(item) !== stem);
  return fresh.find(item => item.type === q.type) || fresh[0];
}

export function choosePractice(questions, store, {minutes = Infinity, limit = Infinity, unseenOnly = false} = {}) {
  const weak = new Set(), seen = new Set();
  for (const q of questions) {
    if (store.wrong[q.id] || store.hinted?.[q.id]) weak.add(focus(q));
    if (store.progress[q.id]) seen.add(source(q));
  }
  const groups = [
    '重做错题', '不看提示再做', '换同考点的新题', '不看提示再做',
    '练新题', '练新题', '同一道题换个问法', '回顾旧题'
  ].map(name => ({name, pool:[]}));
  function rank(q) {
    const hinted = store.hinted?.[q.id];
    if (store.wrong[q.id]) return hinted ? 1 : 0;
    if (hinted) return 3;
    if (store.progress[q.id]) return 7;
    if (seen.has(source(q))) return 6;
    if (weak.has(focus(q))) return 2;
    return q.priority ? 4 : 5;
  }
  for (const q of questions) {
    if (!unseenOnly || !seen.has(source(q))) groups[rank(q)].pool.push(q);
  }
  const compare = (a, b) =>
    (store.wrong[b.id] || 0) - (store.wrong[a.id] || 0) ||
    (store.attempts?.[a.id] || 0) - (store.attempts?.[b.id] || 0) ||
    timeFor(a) - timeFor(b);
  const chosen = [], sources = new Set(), steps = [];
  let spent = 0;
  // 每组按知识点轮换，记录实际选题顺序，清单和用时直接从这里读取。
  for (let {name,pool} of groups) {
    pool.sort(compare);
    while (pool.length && chosen.length < limit && spent < minutes) {
      const next = [], covered = new Set();
      for (const q of pool) {
        const cost = timeFor(q);
        if (sources.has(source(q)) || spent + cost > minutes) continue;
        if (covered.has(q.topic)) { next.push(q); continue; }
        covered.add(q.topic);
        sources.add(source(q));
        chosen.push(q);
        spent += cost;
        if (steps.at(-1)?.name !== name) steps.push({name,questions:[],minutes:0});
        const step = steps.at(-1);
        step.questions.push(q);
        step.minutes += cost;
        if (chosen.length === limit) break;
      }
      pool = next;
    }
  }
  return {questions:chosen, minutes:spent, reviews:chosen.filter(q => store.wrong[q.id]).length, steps};
}

export function plan(lib, store, settings = {}) {
  const available = settings.scope?.filter(id => lib.byTopic.has(id));
  const defaults = lib.topics.filter(t => !t.optional);
  const selected = new Set(available?.length ? available : (defaults.length ? defaults : lib.topics).map(t => t.id));
  const topics = lib.topics.filter(t => selected.has(t.id));
  const questions = topics.flatMap(t => t.questions);
  const stats = summarize(questions.map(q => q.id), store);
  const days = daysLeft(settings.date);
  const session = choosePractice(questions, store, {minutes: settings.minutes || 15});
  const unread = topics.find(t => !store.read?.[t.id] && !topicState(t, store).correct);
  const next = unread ? firstStep(lib, store, unread, selected) :
    topics.find(t => t.questions.some(q => store.wrong[q.id] || store.hinted?.[q.id]));
  const remaining = questions.filter(q => !store.progress[q.id] || store.wrong[q.id] || store.hinted?.[q.id]);
  const daily = days > 0 ? Math.ceil(remaining.length / days) : null;
  return {selected, days, daily, stats, session, next, topics};
}
