export const preview = new URLSearchParams(globalThis.location?.search).get('preview') === '1';

const byId = new Set(['progress','wrong','streak','wrongStreak','scores','attempts','hinted',
  'fav','read','drafts','answers','caseAnswers','caseScores','cardState']);

function content(key, value) {
  // 后台计时和退出时的自动保存不算新的作答。
  if ((key === 'session' || key === 'paper') && value) {
    const {elapsed, savedAt, ...work} = value;
    return JSON.stringify(work);
  }
  return JSON.stringify(value);
}

// 只在别的页面也写过同一科时合并。逐题保留增删，当前页面仍操作原来的答卷。
function mergePages(base, local, latest) {
  const result = {...local};
  for (const key of new Set([...Object.keys(base), ...Object.keys(latest)])) {
    if (byId.has(key)) {
      const old = base[key] || {}, incoming = latest[key] || {};
      const entries = local[key] ??= {};
      for (const id of new Set([...Object.keys(old), ...Object.keys(incoming)])) {
        if (JSON.stringify(entries[id]) !== JSON.stringify(old[id])) continue;
        if (Object.hasOwn(incoming,id)) entries[id] = incoming[id];
        else delete entries[id];
      }
      result[key] = entries;
    } else if (content(key,local[key]) === content(key,base[key])) {
      if (Object.hasOwn(latest,key)) result[key] = latest[key];
      else delete result[key];
    }
  }
  return result;
}

function readPage(raw) {
  try { return JSON.parse(raw) || {}; }
  catch { return {}; }
}

export function openProgress(key, defaults = {}) {
  const store = {progress: {}, wrong: {}, fav: {}, streak: {}, scores: {}, attempts: {}, ...defaults};
  let previous;
  if (!preview) {
    try {
      previous = localStorage.getItem(key);
      Object.assign(store, readPage(previous));
    } catch { /* 本次练习仍可在内存中进行。 */ }
  }
  previous ??= JSON.stringify(store);
  function persist() {
    if (preview) return;
    try {
      const raw = localStorage.getItem(key);
      const updated = raw && raw !== previous
        ? mergePages(readPage(previous), store, readPage(raw)) : store;
      const next = JSON.stringify(updated);
      if (raw !== next) localStorage.setItem(key, next);
      previous = updated === store ? next : JSON.stringify(store);
    } catch { globalThis.dispatchEvent?.(new Event('reviewhub:unsaved')); }
  }
  return {store, persist, LSKEY: key};
}

// 一份作答只占一次记录。重评旧卷时保留后来做题的进度。
export function recordResult(store, id, status, attempt = {}, score) {
  const streak = store.wrongStreak || store.streak;
  const counts = store.attempts ??= {};
  const count = counts[id] || 0;
  const before = attempt.before;
  if (before?.count != null && count !== before.count + 1) return;
  const prev = attempt.before ??= {count, wrong: store.wrong[id] || 0, streak: streak[id] || 0};
  counts[id] = (prev.count ?? count) + 1;
  store.progress[id] = status;
  if (status === 'ok' && attempt.hinted) (store.hinted ??= {})[id] = true;
  else if (store.hinted) delete store.hinted[id];
  if (score != null) store.scores[id] = score;
  if (status !== 'ok') {
    store.wrong[id] = prev.wrong + 1;
    delete streak[id];
  } else if (attempt.hinted) {
    if (prev.wrong) store.wrong[id] = prev.wrong;
    else delete store.wrong[id];
    delete streak[id];
    return '看过提示，稍后独立做一次';
  } else if (prev.wrong && !prev.streak) {
    store.wrong[id] = prev.wrong;
    streak[id] = 1;
    return '再答对1次移出错题本';
  } else {
    delete store.wrong[id];
    delete streak[id];
    if (prev.wrong) return '连续两次答对，已移出错题本';
  }
}

export function summarize(ids, store) {
  let done = 0, correct = 0, wrong = 0, favorites = 0, hinted = 0;
  for (const id of ids) {
    if (store.progress[id]) done++;
    if (store.progress[id] === 'ok') correct++;
    if (store.wrong[id]) wrong++;
    if (store.fav[id]) favorites++;
    if (store.hinted?.[id]) hinted++;
  }
  return {total: ids.length, done, correct, wrong, favorites, hinted};
}
