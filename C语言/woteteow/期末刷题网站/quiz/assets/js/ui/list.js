/* 列表视图：错题本 / 收藏夹。 */
import { state } from '../core/state.js';
import { store } from '../core/store.js';
import { QMAP } from '../data/index.js';
import { TYPES } from '../config.js';
import { esc } from '../core/utils.js';
import { reviewBody } from './review.js';
import { stopTimer } from '../domain/session.js';
import { markNav } from './nav.js';
import { app, openModal } from '../core/dom.js';

function viewList(kind){
  stopTimer();
  state.view = kind;
  const ids = Object.keys(kind==='wrong'? store.wrong : store.fav).filter(id=>QMAP[id]);
  const title = kind==='wrong' ? '错题本' : '收藏夹';
  const sub = kind==='wrong' ? '答错的题会自动归入，连续2次答对后自动移出' : '你在答题时点星标收藏的题目';

  const items = ids.map(id=>{
    const q = QMAP[id];
    const wrongCount = store.wrong[id] || 0;
    return `
    <div class="card book-item">
      <div class="qhead" style="margin-bottom:10px">
        <span class="badge ${q.type}">${TYPES[q.type].name}</span>
        <span class="idx">${q.setLabel}第${q.num}题</span>
        ${kind==='wrong'&&wrongCount?`<span class="chip">错${wrongCount}次${store.streak[id]?'，再答对1次移出':''}</span>`:''}
      </div>
      ${(q.point||[]).length?`<div class="point-line">${q.point.map(p=>`<span class="point-tag">${esc(p)}</span>`).join('')}</div>`:''}
      ${reviewBody(q)}
      <div class="ft">
        <button class="btn sm" data-act="practice:one" data-id="${q.id}">单题重练</button>
        <button class="btn sm ghost" data-act="${kind==='wrong'?'unwrong':'unfav'}" data-id="${q.id}">移出${title}</button>
        ${kind==='wrong'?`<button class="btn sm ghost" data-act="fav" data-id="${q.id}" aria-pressed="${!!store.fav[q.id]}">${store.fav[q.id]?'★ 已收藏':'☆ 收藏'}</button>`:''}
      </div>
    </div>`;
  }).join('');

  app.innerHTML = `
  <div class="view">
    <div class="wrap">
      <div class="list-head">
        <h1>${title}</h1>
        <span class="chip">${ids.length} 题</span>
        <div class="spacer"></div>
        ${ids.length?`<button class="btn primary" data-act="practice:list" data-kind="${kind}">重练全部 →</button>`:''}
        <button class="btn ghost" data-act="home">返回</button>
      </div>
      <p style="color:var(--dim);font-size:13px;margin-top:8px">${sub}</p>
      <div class="book-list">
        ${ids.length? items : `
        <div class="empty">
          <div class="ico">${kind==='wrong'?'✓':'☆'}</div>
          <h3>${kind==='wrong'?'错题本是空的':'还没有收藏题目'}</h3>
          <p>${kind==='wrong'?'去练几套题，答错的会自动出现在这里':'答题时点右上角的 ☆ 就能收藏'}</p>
          <button class="btn primary" style="margin-top:18px" data-act="home">去题库练题</button>
        </div>`}
      </div>
    </div>
  </div>`;
  markNav(kind);
}

function openLookup(id){
  const q = QMAP[id];
  openModal(`<div class="sp-head"><h3>${q.setLabel}${TYPES[q.type].name}第${q.num}题</h3>
    <button class="btn sm" data-act="closeModal">关闭</button></div>
    <div class="book-item">${reviewBody(q)}</div>`);
}

export { viewList, openLookup };
