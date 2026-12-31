/* 独立OJ分页入口：不参与理论题库路由。 */
import { handleOJClick, bindOJEvents, viewOJ, openProblem } from './ui.js';

document.addEventListener('click', function(e){
  const el = e.target.closest('[data-act]');
  if(!el) return;
  if(el.classList.contains('modal-mask') && e.target.closest('.modal')) return;
  const act = el.dataset.act;
  if(act && act.startsWith('oj:')){ handleOJClick(act, el); return; }
});

bindOJEvents();
viewOJ(false);

function openDirect(){
  const m = (location.hash || '').match(/^#oj\/(OJ-\d+)$/);
  if(m) openProblem(m[1]);
}
window.addEventListener('hashchange', openDirect);
