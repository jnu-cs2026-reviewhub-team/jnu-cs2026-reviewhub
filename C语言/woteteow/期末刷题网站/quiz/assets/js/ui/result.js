import { quizResults } from '../../../../../../../framework/results.js';
import { store } from '../core/store.js';
/* 结果视图：结算页与错题回看。 */
import { state } from '../core/state.js';
import { QMAP } from '../data/index.js';
import { TYPES } from '../config.js';
import { esc } from '../core/utils.js';
import { reviewBody } from './review.js';
import { sessionElapsed, startSession } from '../domain/session.js';
import { markNav } from './nav.js';
import { viewHome } from './home.js';
import { app } from '../core/dom.js';

function viewResult(note){
  state.view = 'result';
  const r = state.lastResult;
  if(!r) return viewHome();
  const s = r.session;
  quizResults(app,r,{
    note, elapsed:r.elapsed ?? Math.round(sessionElapsed(s)),
    pool:QMAP, store, start:startSession,
    review(q,i) {
      const v = s.answers[q.id].v;
      const mine = q.type === 'tf' ? (v === '1' ? '正确' : '错误') : Array.isArray(v) ? v.join(' / ') : v;
      return {
        label:[q.setLabel+TYPES[q.type].name+'第'+q.num+'题',...q.point.slice(1)].join('　'),
        content:reviewBody(q, v == null ? '' : `<div class="rh-mine">你的答案　${esc(mine)}</div>`),
        tools:`<button class="btn sm" data-act="result:review" data-i="${i}">查看第${i+1}题作答</button>`
      };
    }
  });
  markNav('');
}

export { viewResult };
