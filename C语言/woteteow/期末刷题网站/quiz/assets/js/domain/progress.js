/* 进度域：对错记录、错题本、收藏、统计。 */
import { recordResult } from '../../../../../../../framework/progress.js';
import { store, persist } from '../core/store.js';
import { QUESTIONS, QMAP } from '../data/index.js';
import { emit } from '../core/bus.js';

/* ==================== 统计 ==================== */
function stats(){
  const ids = Object.keys(store.progress).filter(id=>QMAP[id]);
  let ok = 0;
  ids.forEach(id=>{ if(store.progress[id]==='ok') ok++; });
  const wrong = Object.keys(store.wrong).filter(id=>QMAP[id]).length;
  const fav = Object.keys(store.fav).filter(id=>QMAP[id]).length;
  return {
    done: ids.length,
    ok,
    wrong,
    fav,
    acc: ids.length ? ok / ids.length : 0,
    mastery: QUESTIONS.length ? ok / QUESTIONS.length : 0
  };
}
function setStats(set){
  const done = set.ids.filter(id=>store.progress[id]).length;
  const ok = set.ids.filter(id=>store.progress[id]==='ok').length;
  return {done, ok, pct: done/set.total, acc: done? ok/done : 0};
}
function typeStats(type){
  const ids = QUESTIONS.filter(q=>q.type===type).map(q=>q.id);
  const done = ids.filter(id=>store.progress[id]).length;
  const ok = ids.filter(id=>store.progress[id]==='ok').length;
  return {total:ids.length, done, ok, acc: done? ok/done : 0};
}

// 改判要替换本次结果，不能把同一次作答算成先错后对。
function record(q, answer, silent=false){
  const message = recordResult(store, q.id, answer.ok ? 'ok' : 'no', answer);
  if (message && !silent) emit('toast', message);
  persist();
}

export { stats, setStats, typeStats, record };
