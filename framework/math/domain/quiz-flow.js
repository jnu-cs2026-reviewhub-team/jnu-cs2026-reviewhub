import { isRight, isSelfAssess, judgeFill } from '../core/judge.js';

export function createFlow(course) {
  const {state} = course;
  const { store, persist } = course.local;
  const { QMAP } = course.data;
  const { record, rubricScore, statusForScore } = course.progress;
  const { curQ, clearSession, stopTimer, sessionElapsed, scoreFor, hasInput } = course.session;
  const { emit } = course.events;

  /* 答题流程域：选中、确认、提交、翻页、自评。只改数据并发事件，不碰DOM。 */

  function selectAnswer(v) {
    const s = state.session;
    const q = curQ();
    if (!s || !q) return;
    const a = s.answers[q.id] || {};
    if (s.finished || (a.submitted && s.mode === 'practice')) return;
    s.answers[q.id] = {...a, v, submitted: false};
    emit('render');
  }

  function toggleMulti(v) {
    const s = state.session;
    const q = curQ();
    if (!s || !q || q.type !== 'multi') return;
    const a = s.answers[q.id] || {};
    if (s.finished || (a.submitted && s.mode === 'practice')) return;
    const arr = Array.isArray(a.v) ? a.v.slice() : [];
    const i = arr.indexOf(v);
    if (i >= 0) arr.splice(i, 1);
    else arr.push(v);
    s.answers[q.id] = {...a, v: arr, submitted: false};
    emit('render');
  }

  function confirmAnswer() {
    const s = state.session;
    const q = curQ();
    if (!s || !q) return;
    const a = s.answers[q.id];
    if (s.finished || !a || a.submitted || !hasInput(a.v)) return;
    a.ok = isRight(q, a.v);
    a.status = a.ok ? 'ok' : 'no';
    a.submitted = true;
    if (s.mode === 'practice') record(q, a.status, a.ok ? scoreFor(q, s) : 0, false, a);
    emit('render');
    if (s.mode === 'practice') emit('feedback');
  }

  function submitText(val) {
    const s = state.session;
    const q = curQ();
    if (!s || s.finished || !q || isSelfAssess(q)) return;
    if (!hasInput(val)) return emit('toast', '请先填写答案');
    const a = s.answers[q.id] || {};
    if (a.submitted && s.mode !== 'exam') return;
    if (s.mode === 'exam' && s.revealed) return;
    const ok = isRight(q, val);
    const status = ok ? 'ok' : 'no';
    s.answers[q.id] = {...a, v: val, ok, status, score: ok ? q.score : 0, submitted: true};
    if (s.mode === 'practice') record(q, status, ok ? q.score : 0, false, s.answers[q.id]);
    emit('render');
    if (s.mode === 'practice') emit('feedback');
  }

  function submitFill(vals) {
    const s = state.session;
    const q = curQ();
    if (!s || s.finished || !q || isSelfAssess(q)) return;
    if (!hasInput(vals)) return emit('toast', '请先填写答案');
    const a = s.answers[q.id] || {};
    if (a.submitted && s.mode !== 'exam') return;
    if (s.mode === 'exam' && s.revealed) return;
    vals = Array.isArray(vals) ? vals : [vals];
    const {ok, parts} = judgeFill(q, vals);
    const status = ok ? 'ok' : 'no';
    s.answers[q.id] = {...a, v: vals, ok, status, score: ok ? q.score : 0, submitted: true, parts};
    if (s.mode === 'practice') record(q, status, ok ? q.score : 0, false, s.answers[q.id]);
    emit('render');
    if (s.mode === 'practice') emit('feedback');
  }

  /* 解答题与自评填空题：先看参考答案与评分标准，再自评给分。 */
  function revealCalc() {
    const s = state.session;
    const q = curQ();
    if (!s || s.mode !== 'practice' || s.finished || !q || !isSelfAssess(q)) return;
    const a = s.answers[q.id] || {};
    if (a.revealed) return;
    a.revealed = true;
    s.answers[q.id] = a;
    emit('render');
  }

  // 改分始终算同一次作答，勾满分后撤销本次产生的错题记录。
  function applyCalc(q, s, a, items, forced) {
    const full = scoreFor(q, s);
    const list = Array.isArray(q.rubric) ? q.rubric : [];
    let score;
    if (forced === 'ok') score = full;
    else if (forced === 'no') score = 0;
    else score = list.length ? rubricScore(q, items, full) : 0;
    const status = statusForScore(score, full);
    const wasSubmitted = a.submitted === true;
    const prevStatus = a.status || '';
    const prevScore = wasSubmitted ? Number(a.score) || 0 : -1;
    a.revealed = true;
    a.submitted = true;
    a.items = items;
    a.status = status;
    a.ok = status === 'ok';
    a.score = score;
    s.answers[q.id] = a;
    if (store.drafts?.[q.id] === a) delete store.drafts[q.id];
    if (!wasSubmitted || prevStatus !== status || prevScore !== score) {
      const own = Number(q.score) || 0;
      const recScore = full !== own && full > 0 && own > 0
        ? (status === 'ok' ? own : status === 'no' ? 0 : Math.max(0, Math.min(own, Math.round(score * own / full))))
        : score;
      record(q, status, recScore, true, a);
    }
    if (s.finished) {
      Object.assign(state.lastResult, sessionStats(s));
    }
    emit('render');
  }

  /* 进入评分项勾选前，确保该题处于可自评状态：练习需先点开参考答案，考试交卷回看时可直接自评。 */
  function calcTarget(q, s) {
    if (!s || !q || !isSelfAssess(q)) return null;
    if (s.mode === 'exam' && !s.revealed) return null;
    let a = s.answers[q.id];
    if (!a) {
      if (!s.revealed) return null;
      a = s.answers[q.id] = {};
    }
    if (!a.revealed) {
      if (!s.revealed) return null;
      a.revealed = true;
    }
    return a;
  }

  function toggleCalcItem(i, points) {
    const s = state.session;
    const q = curQ();
    const a = calcTarget(q, s);
    if (!a) return;
    const list = Array.isArray(q.rubric) ? q.rubric : [];
    if (i < 0 || i >= list.length) return;
    const items = list.map((_, k) => a.items?.[k] ?? false);
    items[i] = points ?? !items[i];
    applyCalc(q, s, a, items);
  }

  function setCalcAll(v) {
    const s = state.session;
    const q = curQ();
    const a = calcTarget(q, s);
    if (!a) return;
    const list = Array.isArray(q.rubric) ? q.rubric : [];
    const all = v === 'ok';
    applyCalc(q, s, a, list.map(() => all), all ? 'ok' : 'no');
  }

  function overrideCorrect() {
    const s = state.session;
    const q = curQ();
    if (!s || !q || !['fill', 'text'].includes(q.type) || isSelfAssess(q)) return;
    const a = s.answers[q.id];
    if (!a?.submitted || a.prev || a.ok || (s.mode === 'exam' && !s.revealed)) return;
    a.ok = true;
    a.status = 'ok';
    a.score = scoreFor(q, s);
    if (q.type === 'fill' && q.blanks && q.blanks.length) a.parts = q.blanks.map(() => true);
    record(q, 'ok', a.score, false, a);
    if (s.finished) Object.assign(state.lastResult, sessionStats(s));
    emit('render');
    emit('toast', '已记为答对');
  }

  function go(delta) {
    const s = state.session;
    if (!s) return;
    const n = s.idx + delta;
    if (n < 0) return;
    if (n >= s.ids.length) {
      if (s.finished) {
        if (state.lastResult) {
          state.lastResult = {session: s, elapsed: state.lastResult.elapsed != null ? state.lastResult.elapsed : Math.round(sessionElapsed(s)), ...sessionStats(s)};
        }
        emit('result');
        return;
      }
      if (s.mode === 'exam' && !s.revealed) {
        finishExam();
        return;
      }
      finishPractice();
      return;
    }
    s.idx = n;
    emit('render');
    window.scrollTo({top: 0, behavior: 'smooth'});
  }

  function jump(i) {
    const s = state.session;
    if (!s) return;
    s.idx = Math.max(0, Math.min(s.ids.length - 1, i));
    emit('render');
    window.scrollTo({top: 0, behavior: 'smooth'});
  }

  function needsAssessment(s, id) {
    const a = s.answers[id];
    return !a?.submitted && isSelfAssess(QMAP[id]) &&
      (s.mode === 'exam' || a?.revealed || hasInput(a?.v) || Object.values(a?.checkedParts || {}).some(Boolean));
  }

  function sessionStats(s) {
    let ok = 0, partial = 0, no = 0, answered = 0, score = 0, maxScore = 0, totalScore = 0, pendingCalc = 0;
    s.ids.forEach(id => {
      const a = s.answers[id];
      const q = QMAP[id];
      if (!q) return;
      const full = scoreFor(q, s);
      totalScore += full;
      if (!a?.submitted) {
        if (needsAssessment(s,id)) pendingCalc++;
        return;
      }
      answered++;
      const st = a.status || (a.ok === true ? 'ok' : 'no');
      if (st === 'ok') ok++;
      else if (st === 'partial') partial++;
      else no++;
      score += a.score != null ? Number(a.score) : (st === 'ok' ? full : 0);
      maxScore += full;
    });
    return {ok, partial, no, answered, score, maxScore, totalScore, pendingCalc, total: s.ids.length};
  }

  function finishPractice() {
    const s = state.session;
    if (!s) return;
    if (s.finished && state.lastResult) {
      state.lastResult = {session: s, elapsed: state.lastResult.elapsed != null ? state.lastResult.elapsed : Math.round(sessionElapsed(s)), ...sessionStats(s)};
      stopTimer();
      emit('result');
      return;
    }
    s.revealed = true;
    s.finished = true;
    state.lastResult = {session: s, elapsed: Math.round(sessionElapsed(s)), ...sessionStats(s)};
    clearSession();
    stopTimer();
    emit('result');
  }

  function finishExam(auto) {
    const s = state.session;
    if (!s || s.revealed) return;
    s.revealed = true;
    s.ids.forEach(id => {
      const a = s.answers[id];
      const q = QMAP[id];
      if (!a || !q || isSelfAssess(q)) return;
      if (hasInput(a.v)) {
        if (q.type === 'fill' && q.blanks && q.blanks.length) {
          const res = judgeFill(q, a.v);
          a.ok = res.ok;
          a.parts = res.parts;
        } else {
          a.ok = isRight(q, a.v);
        }
        a.status = a.ok ? 'ok' : 'no';
        a.submitted = true;
        a.score = a.ok ? scoreFor(q, s) : 0;
        record(q, a.status, a.score, true, a);
      } else {
        delete s.answers[id];
      }
    });
    persist();
    s.finished = true;
    state.lastResult = {session: s, elapsed: Math.round(sessionElapsed(s)), ...sessionStats(s)};
    clearSession();
    stopTimer();
    emit('result', auto ? '时间到，已自动交卷' : '');
  }

  return {selectAnswer, toggleMulti, confirmAnswer, submitText, submitFill, revealCalc, toggleCalcItem, setCalcAll, overrideCorrect, go, jump, needsAssessment, sessionStats, finishPractice, finishExam};
}
