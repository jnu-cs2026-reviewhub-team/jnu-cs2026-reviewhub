import {mmss} from './math/core/utils.js';
import {hasAnswer as hasInput} from './assessment.js';

// C与数学沿用原题号和存档。普通练习记住每题草稿，模拟考试单独保存整卷。
export function createSession({state, local, data, events}, isSelfAssess = () => false) {
  const {store,persist} = local;
  const {QMAP} = data;
  const {emit} = events;
  let timerId;
  if (store.session?.title) store.session.title = store.session.title.replace(/\s*·\s*练习模式$/, '');
  if (store.session?.mode === 'exam') {
    store.paper = store.session;
    delete store.session;
  }
  if (store.paper && !store.paper.endAt) {
    const saved = store.paper;
    saved.endAt = Date.now() + (saved.duration - (saved.elapsed || 0)) * 1000;
    persist();
  }

  function seedAnswers(ids, mode) {
    const out = {};
    if (mode === 'exam') return out;
    for (const id of ids) {
      const status = store.progress[id];
      const q = QMAP[id];
      if (!status || !q) continue;
      const ok = status === 'ok';
      const a = {submitted:true, ok, status, score:Number(store.scores[id]) || 0, prev:true, v:null};
      if (isSelfAssess(q)) {
        a.revealed = true;
        if (ok) a.items = q.rubric.map(() => true);
      } else if (q.blanks?.length) {
        if (ok) a.v = q.blanks.map(b => b.a[0]);
        a.parts = q.blanks.map(() => ok);
      } else if (ok) {
        if (q.type === 'tf') a.v = q.ans ? '1' : '0';
        else if (q.type === 'multi') a.v = [q.ans].flat();
        else a.v = Array.isArray(q.ans) ? q.ans[0] : q.ans;
      }
      out[id] = a;
    }
    return out;
  }

  const draft = a => a && !a.submitted && (a.hinted || a.revealed || a.redo || a.part || hasInput(a.v));

  function keepDrafts(answers) {
    const drafts = store.drafts ??= {};
    for (const [id,a] of Object.entries(answers)) {
      if (draft(a)) drafts[id] = a;
    }
    return drafts;
  }

  function makeSession({ids,mode,title,duration=0,baseElapsed=0,set,answers,fresh,meta}) {
    const now = Date.now();
    const exam = mode === 'exam';
    const items = answers || (fresh ? {} : seedAnswers(ids,mode));
    if (!exam && !answers) {
      for (const id of ids) {
        const saved = store.session?.answers[id] || store.drafts?.[id];
        if (draft(saved)) items[id] = {...saved};
      }
    }
    return {
      ids, mode, title, set:set || null, idx:0, answers:items, fresh:!!fresh,
      startAt:now, baseElapsed, duration, meta:meta || null,
      endAt:exam && duration ? now + (duration-baseElapsed)*1000 : undefined,
      revealed:false, finished:false
    };
  }

  function scoreFor(q, s) {
    return Number(s?.meta?.scores?.[q.id] ?? q?.score) || 0;
  }

  function startSession(opts) {
    if (opts.mode === 'exam' && store.paper) return resumeSaved(store.paper);
    const s = state.session = makeSession(opts);
    if (opts.part != null) {
      const answer = s.answers[s.ids[0]] ??= {};
      answer.part = opts.part || 1;
      answer.whole = opts.part === 0;
    }
    state.view = 'quiz';
    emit('render');
    startTimer();
    window.scrollTo({top:0, behavior:'smooth'});
  }

  function sessionElapsed(s) {
    if (s.endAt) return s.duration - Math.max(0,s.endAt-Date.now())/1000;
    return s.baseElapsed + (Date.now()-s.startAt)/1000;
  }

  function answeredCount(s) {
    return s.ids.filter(id => {
      const a = s.answers[id];
      return a?.submitted || (s.mode === 'exam' && hasInput(a?.v));
    }).length;
  }

  function persistSession() {
    const s = state.session;
    if (!s || s.finished) return false;
    const exam = s.mode === 'exam';
    if (!exam && s.ids !== store.session?.ids) {
      const started = s.idx > 0 || Object.values(s.answers).some(a => !a.prev && (a.submitted || draft(a)));
      if (!started) return false;
      const drafts = keepDrafts(store.session?.answers || {});
      for (const id of s.ids) delete drafts[id];
    }
    store[exam ? 'paper' : 'session'] = {
      ids:s.ids, mode:s.mode, title:s.title, set:s.set, idx:s.idx, answers:s.answers,
      duration:s.duration, endAt:s.endAt, fresh:s.fresh, meta:s.meta,
      elapsed:Math.round(sessionElapsed(s)), answered:answeredCount(s), savedAt:Date.now()
    };
    persist();
    return true;
  }

  function clearSession() {
    const s = state.session;
    const key = (s || store.paper)?.mode === 'exam' ? 'paper' : 'session';
    if (!store[key] || (s && store[key].ids !== s.ids)) return;
    if (key === 'session' && s?.finished) keepDrafts(s.answers);
    if (key === 'paper' && s?.finished) {
      store.lastExam = {session:s, elapsed:state.lastResult.elapsed};
    }
    delete store[key];
    persist();
  }

  function reviewLastExam(stats) {
    const {session,elapsed} = store.lastExam;
    session.ids = session.ids.filter(id => QMAP[id]);
    state.session = session;
    state.lastResult = {session,elapsed,...stats(session)};
    emit('result');
    window.scrollTo({top:0});
  }

  function resumeSaved(sv = store.paper || store.session) {
    if (!sv) return false;
    const ids = sv.ids.filter(id => QMAP[id]);
    if (!ids.length) return false;
    // 超时可以在第一次渲染前交卷，清理时要能认出当前这份存档。
    const current = sv.ids[sv.idx || 0];
    sv.ids = ids;
    const baseElapsed = sv.elapsed || 0;
    const s = makeSession({...sv, ids, baseElapsed, answers:sv.answers || {}});
    if (sv.endAt) s.endAt = sv.endAt;
    s.idx = ids.includes(current) ? ids.indexOf(current) : Math.min(sv.idx || 0,ids.length-1);
    state.session = s;
    state.view = 'quiz';
    emit('render');
    startTimer();
    return true;
  }

  function savedForSet(no, ids) {
    const sv = store.session;
    if (!sv) return null;
    if (sv.set != null) return sv.set === no ? sv : null;
    return ids && sv.ids.length === ids.length && ids.every((id,i) => id === sv.ids[i]) ? sv : null;
  }

  function curQ() {
    const s = state.session;
    return s && QMAP[s.ids[s.idx]];
  }

  function startTimer() {
    stopTimer();
    timerId = setInterval(tick,250);
    tick();
  }

  function stopTimer() {
    clearInterval(timerId);
  }

  function tick() {
    const s = state.session;
    if (!s || s.finished) return stopTimer();
    const used = sessionElapsed(s);
    const left = s.endAt ? s.duration - used : null;
    emit('tick', {text:mmss(left ?? used), warn:left != null && left < 300});
    if (left === 0) return emit('exam:timeout');
    if (!s._lastSave || Date.now() - s._lastSave > 4000) {
      s._lastSave = Date.now();
      persistSession();
    }
  }

  return {seedAnswers,makeSession,startSession,sessionElapsed,answeredCount,hasInput,
    persistSession,clearSession,resumeSaved,savedForSet,curQ,startTimer,stopTimer,scoreFor,reviewLastExam};
}
