import {openSheet,syncAnswer,confirmFinish,forward,quizKey} from '../../../../../../framework/quiz.js';
import {updateStar} from '../../../../../../framework/book.js';
/* 控制器：把 DOM 事件翻译成领域动作。整个应用只有这一处做事件分发，
   所以"按钮点了干什么"永远只需要看这个文件。 */
import { state } from './core/state.js';
import { store, persist } from './core/store.js';
import { SETS, QMAP, QUESTIONS } from './data/index.js';
import { TYPES, TYPE_ORDER, SET_NAMES, EXAM, RANDOM_COUNT } from './config.js';
import { shuffle } from './core/utils.js';
import { toast, closeModal, copyText, inputValue, blankValues } from './core/dom.js';
import { emit } from './core/bus.js';
import { fixSymbols } from './core/judge.js';
import { curQ, resumeSaved, savedForSet, clearSession, persistSession, reviewLastExam,
         stopTimer, startTimer, startSession } from './domain/session.js';
import { selectAnswer, confirmAnswer, submitText, submitCodefill,
         overrideCorrect, go, jump, finishExam, sessionStats } from './domain/quiz-flow.js';
import { buildSyncLink, syncSignature } from './domain/sync.js';
import { viewHome } from './ui/home.js';
import { viewList, openLookup } from './ui/list.js';
import { showExport, showImport, doImport, copyCode, downloadCode } from './ui/modal.js';
import { openSearch, setFilter, moreResults } from './ui/search.js';
import { viewQuickRef } from './ui/quickref.js';

function search(){
  const s = state.session;
  if(s && !s.finished && s.mode === 'exam') return toast('交卷后可以搜题');
  openSearch();
}

export function bindEvents(){
window.addEventListener('pagehide', persistSession);
document.addEventListener('visibilitychange', ()=>{
  if(document.hidden) persistSession();
});
document.addEventListener('click', function(e){
  const el = e.target.closest('[data-act]');
  if(!el) return;
  if(el.classList.contains('modal-mask') && e.target.closest('.modal')) return;
  const act = el.dataset.act;
  const s = state.session;

  if(act === 'openSearch'){ search(); return; }
  if(act === 'search:filter'){ setFilter(el.dataset.v); return; }
  if(act === 'search:more'){ moreResults(); return; }
  if(act === 'search:open'){
    if(state.view === 'quiz') return openLookup(el.dataset.id);
    closeModal();
    startSession({ids:[el.dataset.id], mode:'practice', title:'搜题练习', fresh:true});
    return;
  }
  if(act === 'transfer:export'){ showExport(); return; }
  if(act === 'transfer:import'){ showImport(); return; }
  if(act === 'closeModal'){ closeModal(); return; }
  if(act === 'copyCode'){ copyCode(); return; }
  if(act === 'downloadCode'){ downloadCode(); return; }
  if(act === 'doImport'){ doImport(); return; }
  if(act === 'copySyncLink'){
    const link = buildSyncLink();
    store.lastSyncSig = syncSignature();
    persist();
    copyText(link, '同步链接已复制（' + link.length + ' 字符），在另一台设备打开即可');
    setTimeout(()=>{ if(state.view==='home') viewHome(); }, 50);
    return;
  }
  if(act === 'home'){ if(state.session) persistSession(); viewHome(); window.scrollTo({top:0,behavior:'smooth'}); return; }
  if(act === 'resume'){
    if(store.session && resumeSaved()){ window.scrollTo({top:0,behavior:'smooth'}); return; }
    const nextQ = QUESTIONS.find(q=>!store.progress[q.id]);
    const q = nextQ || QUESTIONS[0];
    const setIds = QUESTIONS.filter(x=>x.set===q.set).map(x=>x.id);
    startSession({ids: setIds, mode:'practice', title: SET_NAMES[q.set]+'　练习模式'});
    const idx = setIds.indexOf(q.id);
    if(idx>0){ state.session.idx = idx; emit('render'); }
    return;
  }
  if(act === 'start:set'){
    const no = +el.dataset.set;
    const set = SETS.find(x=>x.no===no);
    if(!set) return;
    if(savedForSet(no, set.ids) && resumeSaved(store.session)){ window.scrollTo({top:0, behavior:'smooth'}); return; }
    startSession({ids: set.ids, mode:'practice', title: set.name+'　练习模式', set: no});
    return;
  }
  if(act === 'start:type'){
    const t = el.dataset.type;
    const ids = QUESTIONS.filter(q=>q.type===t).map(q=>q.id);
    const title = TYPES[t].name+'　专项练习';
    const sv = store.session;
    if(sv && sv.mode==='practice' && sv.title === title && resumeSaved(sv)){ window.scrollTo({top:0,behavior:'smooth'}); return; }
    startSession({ids, mode:'practice', title});
    return;
  }
  if(act === 'start:random'){
    const ids = shuffle(QUESTIONS.map(q=>q.id)).slice(0, RANDOM_COUNT);
    startSession({ids, mode:'practice', title:'随机 ' + RANDOM_COUNT + ' 题　快刷', fresh:true});
    return;
  }
  if(act === 'start:exam'){
    const counts = EXAM.counts || {};
    let ids = [];
    TYPE_ORDER.forEach(t=>{
      const pool = shuffle(QUESTIONS.filter(q=>q.type===t).map(q=>q.id));
      ids = ids.concat(pool.slice(0, counts[t] || 0));
    });
    ids = shuffle(ids);
    const examTotal = ids.length;
    startSession({ids, mode:'exam', title:'模拟考试　' + examTotal + ' 题 / ' + EXAM.minutes + ' 分钟', duration: EXAM.minutes*60});
    toast(EXAM.minutes + ' 分钟内完成 ' + examTotal + ' 道题');
    return;
  }
  if(act === 'view:quickref'){ if(state.session) persistSession(); stopTimer(); viewQuickRef(); return; }
  if(act === 'view:wrong'){ if(state.session) persistSession(); viewList('wrong'); window.scrollTo({top:0,behavior:'smooth'}); return; }
  if(act === 'view:fav'){ if(state.session) persistSession(); viewList('fav'); window.scrollTo({top:0,behavior:'smooth'}); return; }
  if(act === 'exit'){
    if(state.session && state.session.finished){
      stopTimer(); viewHome(); window.scrollTo({top:0,behavior:'smooth'}); return;
    }
    if(persistSession()) toast('进度已保存');
    stopTimer(); viewHome(); window.scrollTo({top:0,behavior:'smooth'}); return;
  }
  if(act === 'resume:saved'){
    if(resumeSaved()) window.scrollTo({top:0, behavior:'smooth'});
    return;
  }
  if(act === 'discard:saved'){
    if(confirm(store.paper ? '放弃这次模拟考试？' : '放弃这组练习？已提交的记录会保留。')){
      clearSession(); viewHome();
    }
    return;
  }
  if(act === 'opt'){
    if(!s) return;
    selectAnswer(el.dataset.v); return;
  }
  if(act === 'tf'){
    if(!s) return;
    selectAnswer(el.dataset.v); return;
  }
  if(act === 'confirm'){ confirmAnswer(); return; }
  if(act === 'submit'){
    if(!s) return;
    if(curQ().type==='codefill') submitCodefill(blankValues());
    else submitText(inputValue('ansInput'));
    return;
  }
  if(act === 'override'){ overrideCorrect(); return; }
  if(act === 'redo'){
    const q = curQ();
    if(q && !s.finished){
      s.answers[q.id] = {redo:true};
      persistSession(); emit('render');
    }
    return;
  }
  if(act === 'resetrun'){
    if(!confirm('把这一卷的作答全部清空，从第 1 题重新做？错题本与其它卷的记录不受影响。')) return;
    clearSession();
    state.session.answers = {};
    state.session.fresh = true;
    state.session.idx = 0;
    state.session.baseElapsed = 0;
    state.session.startAt = Date.now();
    state.session.revealed = false;
    state.session.finished = false;
    state.session._lastSave = 0;
    startTimer();
    emit('render'); window.scrollTo({top:0, behavior:'smooth'});
    toast('已重置，从第 1 题开始');
    return;
  }
  if(act === 'next'){ forward(s,go); return; }
  if(act === 'prev'){ go(-1); return; }
  if(act === 'jump'){ jump(+el.dataset.i); return; }
  if(act === 'finish'){
    if (confirmFinish(s)) finishExam();
    return;
  }
  if(act === 'fav'){
    const id = el.dataset.id || (s && curQ() ? curQ().id : null);
    if(!id) return;
    if(store.fav[id]){ delete store.fav[id]; toast('已取消收藏'); }
    else { store.fav[id] = 1; toast('已收藏 ★'); }
    persist();
    if(state.view==='quiz') emit('render');
    else if(state.view==='wrong') updateStar(el, !!store.fav[id]);
    return;
  }
  if(act === 'unwrong'){ delete store.wrong[el.dataset.id]; delete store.streak[el.dataset.id]; persist(); viewList('wrong'); return; }
  if(act === 'unfav'){ delete store.fav[el.dataset.id]; persist(); viewList('fav'); return; }
  if(act === 'practice:one'){
    startSession({ids:[el.dataset.id], mode:'practice', title:'单题重练', fresh:true});
    return;
  }
  if(act === 'practice:list'){
    const kind = el.dataset.kind;
    const ids = Object.keys(kind==='wrong'? store.wrong : store.fav).filter(id=>QMAP[id]);
    if(!ids.length) return;
    startSession({ids, mode:'practice', title:(kind==='wrong'?'错题重练':'收藏重练')+'　'+ids.length+' 题', fresh:true});
    return;
  }
  if(act === 'result:last'){ reviewLastExam(sessionStats); return; }
  if(act === 'result:review'){
    if(!s) return;
    s.idx = Number(el.dataset.i || 0); s.revealed = true; state.view='quiz'; stopTimer(); emit('render');
    return;
  }
  if(act === 'result:back'){ emit('result'); return; }
  if(act === 'result:skipped'){
    const ids = s.ids.filter(id => !s.answers[id]?.submitted);
    const answers = Object.fromEntries(ids.filter(id=>s.answers[id]).map(id=>[id, {...s.answers[id]}]));
    startSession({ids, answers, mode:'practice', title:'补做未提交的题', fresh:true});
    return;
  }
  if(act === 'result:retrywrong'){
    if(!s) return;
    const ids = s.ids.filter(id=>{
      const a = s.answers[id];
      return a && a.submitted && !a.ok;
    });
    if(!ids.length) return;
    startSession({ids, mode:'practice', title:'错题重练　'+ids.length+' 题', fresh:true});
    return;
  }
  if (act === 'sheet:jump') openSheet(s);
});

document.addEventListener('input', function(e){
  const s = state.session;
  if(!s) return;
  const q = curQ();
  if(!q) return;
  if(s.finished || e.isComposing) return;
  const blank = e.target.dataset.blank;
  if(e.target.id !== 'ansInput' && blank == null) return;
  const a = s.answers[q.id] || {};
  if(a.submitted && s.mode==='practice') return;
  const value = fixSymbols(e.target.value);
  if(blank != null){
    const parts = Array.isArray(a.v) ? a.v.slice() : q.blanks.map(()=>'');
    parts[+blank] = value;
    s.answers[q.id] = {v:parts};
  }else s.answers[q.id] = {v:value};
  syncAnswer(s);
});

document.addEventListener('keydown', function(e){
  if(e.isComposing || e.keyCode===229) return;
  if((e.ctrlKey || e.metaKey) && (e.key||'').toLowerCase() === 'k'){
    e.preventDefault();
    search();
    return;
  }
  if(e.key === 'Escape' && document.querySelector('#modal .modal')){
    closeModal();
    return;
  }
  if(state.view !== 'quiz' || document.querySelector('#modal .modal')) return;
  quizKey(e,toast);
});
}
