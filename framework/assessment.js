import {examPools, pointsFor} from './course.js';
import {objScore} from './grading.js';
import {recordResult} from './progress.js';

export const labels = {choice:'单选题',multi:'多选题',tf:'判断题',fill:'填空题',written:'简答题'};
export const fmt = n => String(Number(n.toFixed(2)));
export const hasAnswer = v => Array.isArray(v) ? v.some(hasAnswer) : v != null && String(v).trim() !== '';

export function practice(ids, title) {
  return {ids, title, answers: {}, index: 0, mode:'practice'};
}

// 维护者撤题后，继续看原来的题。当前题已撤时先看下一题。
export function keepQuestions(session, questions) {
  const {ids,index} = session;
  const kept = ids.filter(id => questions.has(id));
  if (ids.length === kept.length) return false;
  const next = ids.slice(index).find(id => questions.has(id));
  session.index = next ? kept.indexOf(next) : Math.max(0,kept.length-1);
  session.ids = kept;
  for (const id of ids) {
    if (!questions.has(id)) {
      delete session.answers[id];
      if (session.weights) delete session.weights[id];
    }
  }
  return true;
}

// 练习切换时按题号带回没交的答案。考试始终从空白卷开始。
export function startPractice(store, ids, title) {
  const drafts = store.drafts ??= {};
  for (const [id, a] of Object.entries(store.session?.answers || {})) {
    if (!a.status && (hasAnswer(a.value) || a.hinted)) drafts[id] = a;
  }
  const session = practice(ids, title);
  for (const id of ids) {
    if (!drafts[id]) continue;
    session.answers[id] = drafts[id];
    delete drafts[id];
  }
  store.session = session;
  return session;
}

export function timeUp(s, now = Date.now()) {
  return s?.mode === 'exam' && !s.done && now >= s.endAt;
}

function sample(items, count) {
  const pool = [...items];
  for (let i = 0; i < count; i++) {
    const j = i + Math.floor(Math.random() * (pool.length - i));
    [pool[i],pool[j]] = [pool[j],pool[i]];
  }
  return pool.slice(0,count);
}

export function examFor(course, now = Date.now()) {
  const {exam} = course;
  const ids = [], weights = {};
  for (const {candidates, count, total} of examPools(course)) {
    const take = count === candidates.length ? candidates : sample(candidates,count);
    const sum = take.reduce((s,q) => s + pointsFor(q), 0);
    const factor = total == null ? 1 : total / sum;
    // 同一阅读材料的题按原顺序排好，抽取的题号和分值随卷保存。
    const selected = new Set(take);
    for (const q of candidates) if (selected.has(q)) {
      ids.push(q.id);
      weights[q.id] = factor;
    }
  }
  return {...practice(ids, '模拟考试'), mode:'exam', weights,
    layout:exam.layout || 'single', endAt:now + exam.minutes * 60000};
}

export const weight = (session,q) => session.weights?.[q.id] ?? 1;
export const maximum = (session,q) => pointsFor(q) * weight(session,q);

export function grade(session, q, store) {
  const a = session.answers[q.id];
  if (!hasAnswer(a?.value)) return;
  const full = maximum(session,q);
  if (q.type === 'written') {
    a.revealed = true;
    if (!a.checked) return;
    const got = q.rubric.reduce((sum,r,i) => sum + (a.checked[i] ? r.points : 0),0);
    a.score = got * weight(session,q);
  } else {
    a.score = objScore(q, a.value, full, a.accepted);
  }
  a.status = Math.abs(full - a.score) < 1e-7 ? 'ok' : a.score > 0 ? 'partial' : 'no';
  return recordResult(store, q.id, a.status, a, a.score);
}

export function finish(session, questions, store, auto = false) {
  if (session.done) return;
  for (const id of session.ids) {
    if (!session.answers[id]?.status) grade(session, questions.get(id), store);
  }
  session.done = true;
  session.auto = auto;
}

export function report(session, questions) {
  const stats = {points:0, total:0, right:[], wrong:[], pending:[], skipped:[]};
  for (const id of session.ids) {
    const a = session.answers[id];
    stats.total += maximum(session, questions.get(id));
    if (a?.status) {
      stats.points += a.score;
      stats[a.status === 'ok' ? 'right' : 'wrong'].push(id);
    } else if (hasAnswer(a?.value)) stats.pending.push(id);
    else stats.skipped.push(id);
  }
  return stats;
}
