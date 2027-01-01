/* 列表视图：错题本 / 收藏夹。 */
import { esc } from '../core/utils.js';
import { state } from '../core/state.js';
import { store, persist } from '../core/store.js';
import { QMAP } from '../data/index.js';
import { TYPES } from '../config.js';
import { mountBook } from '../../../../../../../framework/book.js';
import { reviewQuestion, reviewAnswer } from './review.js';
import { stopTimer, startSession } from '../domain/session.js';
import { markNav } from './nav.js';
import { app, openModal } from '../core/dom.js';

function viewList(kind){
  stopTimer();
  state.view = kind;
  app.innerHTML = '<div class="view"><div class="wrap"></div></div>';
  mountBook(app.querySelector('.wrap'), {
    kind, store, persist, questions:Object.values(QMAP), home:'data-act="home"',
    source:q => q.setLabel + TYPES[q.type].name + '第' + q.num + '题',
    body:reviewQuestion,
    solution:q => `<div class="rh-source">${esc(q.point.join('　'))}</div>${reviewAnswer(q)}`,
    start:(ids, title) => startSession({ids, title, mode:'practice', fresh:true})
  });
  markNav(kind);
}

function openLookup(id){
  const q = QMAP[id];
  openModal(`<div class="sp-head"><h3>${q.setLabel}${TYPES[q.type].name}第${q.num}题</h3>
    <button class="btn sm" data-act="closeModal">关闭</button></div>
    <div class="book-item">${reviewQuestion(q)}<details class="rh-review" data-hint-for="${esc(q.id)}"><summary>查看解答</summary><div class="rh-solution">${reviewAnswer(q)}</div></details></div>`);
}

export { viewList, openLookup };
