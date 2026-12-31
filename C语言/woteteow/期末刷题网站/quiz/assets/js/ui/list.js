/* 列表视图：错题本 / 收藏夹。 */
import { state } from '../core/state.js';
import { store } from '../core/store.js';
import { QMAP } from '../data/index.js';
import { TYPES } from '../config.js';
import { bookView } from '../../../../../../../framework/book.js';
import { reviewQuestion, reviewAnswer } from './review.js';
import { stopTimer } from '../domain/session.js';
import { markNav } from './nav.js';
import { app, openModal } from '../core/dom.js';

function viewList(kind){
  stopTimer();
  state.view = kind;
  app.innerHTML = bookView(kind, store, QMAP, q => ({
    source: q.setLabel + TYPES[q.type].name + '第' + q.num + '题',
    body: reviewQuestion(q),
    solution: reviewAnswer(q)
  }));
  markNav(kind);
}

function openLookup(id){
  const q = QMAP[id];
  openModal(`<div class="sp-head"><h3>${q.setLabel}${TYPES[q.type].name}第${q.num}题</h3>
    <button class="btn sm" data-act="closeModal">关闭</button></div>
    <div class="book-item">${reviewQuestion(q)}<details class="rh-review"><summary>查看解答</summary><div class="rh-solution">${reviewAnswer(q)}</div></details></div>`);
}

export { viewList, openLookup };
