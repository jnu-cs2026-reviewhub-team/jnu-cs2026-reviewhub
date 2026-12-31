import { openProgress, recordResult } from '../../../../../../../framework/progress.js';
import { QMAP } from '../data/index.js';
import { isRight } from './judge.js';

// 旧版没有作答次数。只用当时实际提交的选项重判，保留填空自评和收藏。
export function upgradeAnswers(data) {
  if (data.attempts) return false;
  data.attempts = {};
  const s = data.session;
  // 旧题问单条语句，新题问语句组合，原字母没有对应选项。
  const changed = 's3-choice-15';
  if (!s && !data.progress[changed] && !data.wrong[changed]) return false;
  delete data.progress[changed];
  delete data.wrong[changed];
  delete data.streak[changed];
  if (!s) return true;
  delete s.answers[changed];
  for (const id of ['s1-tf-10', 's3-choice-8', 's3-tf-4']) {
    const a = s.answers[id];
    if (a?.prev) delete s.answers[id];
    if (s.mode !== 'practice' || !a?.submitted || a.prev || a.v == null) continue;
    const ok = isRight(QMAP[id], a.v);
    if (a.ok === ok) continue;
    const current = data.progress[id] === (a.ok ? 'ok' : 'no');
    a.ok = ok;
    a.status = ok ? 'ok' : 'no';
    if (!current) continue;
    if (ok && data.wrong[id]) data.wrong[id]--;
    recordResult(data, id, a.status, a);
  }
  s.answered = Object.values(s.answers).filter(a => a.submitted || a.v != null).length;
  return true;
}

export const {LSKEY, store, persist} = openProgress('cquiz.v1', {theme:'dark', attempts:null});
if (upgradeAnswers(store)) persist();
