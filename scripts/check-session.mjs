// 用旧存档和真实的切换顺序验证共用练习与考试计时。
import assert from 'node:assert/strict';
import {createSession} from '../framework/session.js';

globalThis.window = {scrollTo() {}};
const state = {};
const store = {progress:{}, scores:{}, session:{
  mode:'exam', ids:['a','b'], answers:{a:{v:'B'}}, idx:1, duration:600, elapsed:90
}};
let snapshot;
const local = {store, persist:()=>{ snapshot = structuredClone(store); }};
const QMAP = Object.fromEntries(['a','b','c','d'].map(id=>[id,{id,type:'choice'}]));
const events = {emit(type) {
  if (type === 'exam:timeout') {
    state.session.finished = true;
    state.lastResult = {elapsed:session.sessionElapsed(state.session)};
    session.clearSession();
  }
}};
let now = 1000000;
Date.now = () => now;
const session = createSession({state, local, events, data:{QMAP}});
assert.equal(snapshot.session, undefined);
assert.equal(snapshot.paper.endAt, now+510000);

try {
  const a = {ids:['a','b'], mode:'practice', title:'第一组', set:1};
  session.startSession(a);
  assert(!state.session.answers.a, '考试答案不能带进普通练习');
  state.session.answers.a = {v:'A'};
  session.persistSession();
  session.startSession({...a, ids:['c','d'], set:2});
  assert.equal(snapshot.session.set, 1, '打开新练习还没作答时保留原来的进度');
  state.session.answers.c = {v:'C'};
  session.persistSession();
  assert.equal(snapshot.drafts.a.v,'A');
  session.startSession(a);
  assert.equal(state.session.answers.a.v,'A');
  assert.equal(snapshot.drafts.c.v,'C');
  assert.equal(session.savedForSet(1,a.ids), store.session);
  store.session.set = null;
  assert.equal(session.savedForSet(2,['a','c']), null, '题数和第一题相同的两组题不能混用');
  now += 350000;
  session.resumeSaved();
  assert.equal(state.session.mode,'exam');
  assert.equal(state.session.idx,1);
  assert.equal(state.session.answers.a.v,'B');
  assert.equal(session.sessionElapsed(state.session),440);
  session.persistSession();
  now += 170000;
  session.resumeSaved();
  assert.equal(snapshot.paper, undefined, '离开期间到时的试卷只交一次');
  assert.equal(snapshot.lastExam.elapsed,600);
  session.reviewLastExam(() => ({score:8}));
  assert.equal(state.lastResult.score,8);
  assert.equal(state.session.answers.a.v,'B');
  session.resumeSaved();
  assert.equal(state.session.answers.a.v,'A','交卷后还能恢复原草稿');
  assert.equal(snapshot.drafts.c.v,'C');
} finally {
  session.stopTimer();
}
console.log('旧卷迁移、两组草稿、答卷隔离、超时与重看成绩通过');
