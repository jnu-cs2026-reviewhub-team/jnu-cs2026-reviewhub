export const preview = new URLSearchParams(globalThis.location?.search).get('preview') === '1';

export function openProgress(key, defaults = {}) {
  const store = {progress: {}, wrong: {}, fav: {}, streak: {}, scores: {}, attempts: {}, ...defaults};
  if (!preview) {
    try { Object.assign(store, JSON.parse(localStorage.getItem(key) || '{}')); }
    catch { /* 本次练习仍可在内存中进行。 */ }
  }
  function persist() {
    if (preview) return;
    try { localStorage.setItem(key, JSON.stringify(store)); }
    catch { globalThis.dispatchEvent?.(new Event('reviewhub:unsaved')); }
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
