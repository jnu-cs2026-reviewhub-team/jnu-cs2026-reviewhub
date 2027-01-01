import {openSheet,trackHints,syncAnswer,confirmFinish,forward,quizKey} from '../quiz.js';
import { toast, closeModal, copyText, inputValue, blankValues } from './core/dom.js';
import { fixSymbols, isSelfAssess } from './core/judge.js';
import { partNumber, writeDraft } from './domain/parts.js';
import { ensureKatex } from './core/katex-loader.js';

export function createActions(course) {
  const {state} = course;
  const { store, persist } = course.local;
  const { SETS, QMAP, QUESTIONS, QUICK_QUESTIONS, SELF_QUESTIONS, ensureExamData, examLoadedNow } = course.data;
  const { SITE, EXAM, RANDOM_COUNT, CHAPTERS } = course.config;
  const { emit } = course.events;
  const { curQ, resumeSaved, savedForSet, clearSession, persistSession, stopTimer, startTimer, startSession } = course.session;
  const { selectAnswer, toggleMulti, confirmAnswer, submitText, submitFill, revealCalc, toggleCalcItem, setCalcAll, overrideCorrect, go, jump, finishExam, needsAssessment, sessionStats } = course.flow;
  const { buildSyncLink, syncSignature } = course.sync;
  const { planExam, examSessionOpts } = course.exam;
  const { viewHome } = course.home;
  const { viewList, openLookup } = course.list;
  const { viewExam, examDraft, ensureDraft, pointsOfChapters, selectedPool } = course.examView;
  const { showExport, showImport, doImport, copyCode, downloadCode } = course.modal;
  const { openSearch, setFilter, setPoint, moreResults } = course.search;
  const { openObjQuick } = course.objquick;
  const { viewQuickRef } = course.quickref;
  const { chapterOf } = course.points;
  const { pickQuestions } = course.progress;

  /* 控制器：把DOM事件翻译成领域动作。整个应用只有这一处做事件分发。 */

  function switchPart(n) {
    const s = state.session;
    const q = curQ();
    const a = s.answers[q.id] ??= {};
    a.whole = n === 0;
    a.part = n || a.part || 1;
    emit('render');
    document.getElementById('partNumber')?.focus({preventScroll:true});
    window.scrollTo(0,0);
  }

  function bindEvents() {
    trackHints(state,persistSession);
    window.addEventListener('pagehide', persistSession);
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) persistSession();
    });
    /* 记住最后聚焦的填空输入框与光标位置：Tab 到符号键按 Enter 时也能插回原输入框 */
    let lastInput = null;
    let lastSel = null;
    const remember = el => {
      if (!el || !el.matches || !el.matches('#ansInput,[data-blank]')) return;
      lastInput = el;
      const start = el.selectionStart == null ? el.value.length : el.selectionStart;
      lastSel = {start, end: el.selectionEnd == null ? start : el.selectionEnd};
    };
    document.addEventListener('focusin', e => remember(e.target));
    document.addEventListener('focusout', e => { if (e.target === lastInput) remember(e.target); });
    document.addEventListener('keyup', e => { if (e.target === lastInput) remember(e.target); });
    document.addEventListener('mouseup', e => { if (e.target === lastInput) remember(e.target); });

    /* 点符号键时保持输入框焦点与光标位置 */
    document.addEventListener('mousedown', function (e) {
      if (e.target.closest('[data-sym]')) e.preventDefault();
    });
    document.addEventListener('click', async function (e) {
      const key = e.target.closest('[data-sym]');
      if (key) {
        const s = state.session;
        const q = curQ();
        if (!s || !q || q.type !== 'fill' || q.auto === false) return;
        const a = s.answers[q.id] || {};
        if (s.finished || (a.submitted && s.mode === 'practice')) return;
        const active = document.activeElement;
        let input = active && active.matches && active.matches('#ansInput,[data-blank]') ? active : null;
        let start, end;
        if (input) {
          start = input.selectionStart == null ? input.value.length : input.selectionStart;
          end = input.selectionEnd == null ? start : input.selectionEnd;
        } else if (lastInput && document.contains(lastInput) && lastInput.matches('#ansInput,[data-blank]')) {
          input = lastInput;
          start = Math.min(lastSel ? lastSel.start : input.value.length, input.value.length);
          end = Math.min(lastSel ? lastSel.end : start, input.value.length);
        } else {
          input = document.querySelector('#ansInput,[data-blank]');
          if (!input) return;
          start = input.selectionStart == null ? input.value.length : input.selectionStart;
          end = input.selectionEnd == null ? start : input.selectionEnd;
        }
        const sym = key.dataset.sym;
        input.value = input.value.slice(0, start) + sym + input.value.slice(end);
        input.focus();
        try { input.setSelectionRange(start + sym.length, start + sym.length); } catch (err) {}
        remember(input);
        input.dispatchEvent(new Event('input', {bubbles: true}));
        return;
      }
      const el = e.target.closest('[data-act]');
      if (!el) return;
      if (el.classList.contains('modal-mask') && e.target.closest('.modal')) return;
      const act = el.dataset.act;
      /* 公式库与客观题库均按需加载，首次点击相关功能时等待就绪，避免先渲染成纯文本 */
      const instant = act === 'home' || act === 'closeModal' || act === 'copySyncLink' ||
        act === 'transfer:export' || act === 'transfer:import' || act === 'copyCode' || act === 'downloadCode';
      if (!instant) { try { await ensureKatex(); } catch (err) {} }
      const needExam = act === 'openObjQuick' || act === 'objquick:start' || act === 'view:exam' ||
        act === 'start:exam' || act === 'exam:start' || act === 'view:wrong' || act === 'view:fav' ||
        act === 'search:open' ||
        act === 'resume' || act === 'resume:saved' || act === 'discard:saved' ||
        act === 'result:last' || act === 'result:review' || act === 'result:back' || act === 'result:retrywrong';
      if (needExam && !examLoadedNow()) {
        try { await ensureExamData(); } catch (err) { toast('题库加载失败，请刷新重试'); return; }
      }
      const s = state.session;

      if (act === 'openObjQuick') {
        openObjQuick();
        return;
      }
      if (act === 'objquick:start') {
        const poolSel = document.getElementById('oqPool');
        const sel = document.getElementById('oqChapter');
        const cntEl = document.getElementById('oqCount');
        const modeSel = document.getElementById('oqMode');
        const poolKey = poolSel ? poolSel.value : 'auto';
        const ch = sel ? sel.value : 'all';
        const cnt = Math.max(5, Math.min(50, Number(cntEl && cntEl.value) || 20));
        const mode = modeSel ? modeSel.value : 'smart';
        const names = ch === 'all'
          ? CHAPTERS.map(c => c.name)
          : [((CHAPTERS.find(c => String(c.no) === ch) || {}).name || '')];
        let pool = poolKey === 'self' ? SELF_QUESTIONS : (poolKey === 'all' ? QUICK_QUESTIONS.concat(SELF_QUESTIONS) : QUICK_QUESTIONS);
        pool = pool.filter(q => names.includes(chapterOf(q)));
        if (!pool.length) { toast('这个范围暂无题目'); return; }
        const ids = pickQuestions(pool, cnt, mode);
        if (!ids.length) { toast(mode === 'wrong' ? '这个范围暂无错题' : '暂无可用题目'); return; }
        closeModal();
        const label = poolKey === 'self' ? '自评填空专项' : (poolKey === 'all' ? '客观题刷题' : '客观题快刷');
        startSession({ids, mode: 'practice', title: label + ids.length + '题', fresh: true});
        return;
      }
      if (act === 'openSearch') {
        openSearch();
        return;
      }
      if (act === 'search:filter') {
        setFilter(el.dataset.v);
        return;
      }
      if (act === 'search:point') {
        setPoint(el.dataset.point);
        return;
      }
      if (act === 'search:more') {
        moreResults();
        return;
      }
      if (act === 'search:open' && state.view === 'quiz') {
        openLookup(QMAP[el.dataset.id], Number(el.dataset.part) || 1);
        return;
      }
      if (act === 'search:open') {
        closeModal();
        startSession({ids:[el.dataset.id], mode:'practice', title:'搜题练习', fresh:true,
          part:el.dataset.part && Number(el.dataset.part)});
        return;
      }
      if (act === 'transfer:export') {
        showExport();
        return;
      }
      if (act === 'transfer:import') {
        showImport();
        return;
      }
      if (act === 'closeModal') {
        closeModal();
        return;
      }
      if (act === 'copyCode') {
        copyCode();
        return;
      }
      if (act === 'downloadCode') {
        downloadCode();
        return;
      }
      if (act === 'doImport') {
        doImport();
        return;
      }
      if (act === 'copySyncLink') {
        const link = buildSyncLink();
        store.lastSyncSig = syncSignature();
        persist();
        copyText(link, '同步链接已复制（' + link.length + '字符），在另一台设备打开即可');
        setTimeout(() => {
          if (state.view === 'home') viewHome();
        }, 50);
        return;
      }
      if (act === 'home') {
        if (state.session) persistSession();
        viewHome();
        window.scrollTo({top: 0, behavior: 'smooth'});
        return;
      }
      if (act === 'resume') {
        if (store.session && resumeSaved()) {
          window.scrollTo({top: 0, behavior: 'smooth'});
          return;
        }
        const nextQ = QUESTIONS.find(q => !store.progress[q.id]);
        const q = nextQ || QUESTIONS[0];
        if (!q) return;
        const set = SETS.find(x => x.no === q.set);
        if (!set) return;
        startSession({ids: set.ids, mode: 'practice', title: set.name});
        const idx = set.ids.indexOf(q.id);
        if (idx > 0) {
          state.session.idx = idx;
          emit('render');
        }
        return;
      }
      if (act === 'start:set') {
        const no = +el.dataset.set;
        const set = SETS.find(x => x.no === no);
        if (!set || !set.ids.length) return;
        if (savedForSet(no, set.ids) && resumeSaved(store.session)) {
          window.scrollTo({top: 0, behavior: 'smooth'});
          return;
        }
        startSession({ids: set.ids, mode: 'practice', title: set.name, set: no});
        return;
      }
      if (act === 'start:random') {
        const ids = pickQuestions(QUESTIONS, RANDOM_COUNT, 'smart');
        if (!ids.length) return;
        startSession({ids, mode: 'practice', title: '随机' + ids.length + '题快刷', fresh: true});
        return;
      }
      if (act === 'start:exam' || act === 'view:exam') {
        if (s) persistSession();
        if (store.paper) { resumeSaved(store.paper); return; }
        viewExam();
        window.scrollTo({top: 0, behavior: 'smooth'});
        return;
      }
      if (act === 'exam:start') {
        ensureDraft();
        const plan = planExam(examDraft);
        if (!plan.ok) {
          toast(plan.error || '组卷失败，请调整条件');
          return;
        }
        startSession(examSessionOpts(plan, examDraft.minutes));
        return;
      }
      if (act === 'exam:allpoints') {
        ensureDraft();
        const ch = el.dataset.ch;
        const pts = pointsOfChapters([ch]);
        if (el.dataset.on === '1') {
          pts.forEach(p => { if (!examDraft.points.includes(p)) examDraft.points.push(p); });
        } else {
          examDraft.points = examDraft.points.filter(p => !pts.includes(p));
        }
        viewExam();
        return;
      }
      if (act === 'view:wrong') {
        if (state.session) persistSession();
        viewList('wrong');
        window.scrollTo({top: 0, behavior: 'smooth'});
        return;
      }
      if (act === 'view:quickref') {
        if (state.session) persistSession();
        stopTimer();
        viewQuickRef();
        return;
      }
      if (act === 'view:fav') {
        if (state.session) persistSession();
        viewList('fav');
        window.scrollTo({top: 0, behavior: 'smooth'});
        return;
      }
      if (act === 'exit') {
        if (state.session && state.session.finished) {
          stopTimer();
          viewHome();
          window.scrollTo({top: 0, behavior: 'smooth'});
          return;
        }
        if (persistSession()) toast('进度已保存');
        stopTimer();
        viewHome();
        window.scrollTo({top: 0, behavior: 'smooth'});
        return;
      }
      if (act === 'resume:saved') {
        if (resumeSaved()) window.scrollTo({top: 0, behavior: 'smooth'});
        return;
      }
      if (act === 'discard:saved') {
        if (confirm(store.paper ? '放弃这次模拟考试？' : '放弃这组练习？已提交的记录会保留。')) {
          clearSession();
          viewHome();
        }
        return;
      }
      if (act === 'opt' || act === 'tf') {
        if (!s) return;
        selectAnswer(el.dataset.v);
        return;
      }
      if (act === 'multi') {
        if (!s) return;
        toggleMulti(el.dataset.v);
        return;
      }
      if (act === 'confirm') {
        confirmAnswer();
        return;
      }
      if (act === 'submit') {
        if (!s) return;
        const q = curQ();
        if (!q) return;
        if (q.type === 'fill' && q.auto === false) return;
        if (q.type === 'fill' && q.blanks && q.blanks.length) submitFill(blankValues());
        else submitText(inputValue('ansInput'));
        return;
      }
      if (act === 'calc:part' || act === 'calc:whole' || act === 'calc:check') {
        const q = curQ();
        const a = s.answers[q.id] ??= {};
        const n = partNumber(q,a,s);
        if (act === 'calc:part') switchPart(Number(el.dataset.part));
        if (act === 'calc:whole') switchPart(n ? 0 : a.part || 1);
        if (act === 'calc:check') {
          a.part = n;
          const checked = a.checkedParts ??= {};
          checked[n] = !checked[n];
          emit('render');
          const answer = document.querySelector('.calc-work .calc-ans');
          answer?.scrollIntoView({block:'nearest'});
        }
        return;
      }
      if (act === 'revealCalc') {
        revealCalc();
        document.querySelector('.calc-fb')?.scrollIntoView({block:'nearest'});
        return;
      }
      if (act === 'calc:item') {
        toggleCalcItem(Number(el.dataset.i));
        document.querySelector('[data-act="calc:item"][data-i="'+el.dataset.i+'"]')?.focus({preventScroll:true});
        return;
      }
      if (act === 'calc:all') {
        setCalcAll(el.dataset.v);
        return;
      }
      if (act === 'override') {
        overrideCorrect();
        return;
      }
      if (act === 'redo') {
        const q = curQ();
        if (q && s && !s.finished && s.mode === 'practice') {
          delete state.session.answers[q.id];
          persistSession();
          emit('render');
        }
        return;
      }
      if (act === 'resetrun') {
        if (!confirm('把这一卷的作答全部清空，从第1题重新做？错题本与其它卷的记录不受影响。')) return;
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
        emit('render');
        window.scrollTo({top: 0, behavior: 'smooth'});
        toast('已重置，从第1题开始');
        return;
      }
      if (act === 'next') {
        forward(s,go);
        return;
      }
      if (act === 'prev') {
        go(-1);
        return;
      }
      if (act === 'jump') {
        jump(+el.dataset.i);
        return;
      }
      if (act === 'finish') {
        if (confirmFinish(s)) finishExam();
        return;
      }
      if (act === 'fav') {
        const id = el.dataset.id || (s && curQ() ? curQ().id : null);
        if (!id) return;
        if (store.fav[id]) {
          delete store.fav[id];
          toast('已取消收藏');
        } else {
          store.fav[id] = 1;
          toast('已收藏');
        }
        persist();
        if (state.view === 'quiz') emit('render');
        return;
      }
      if (act === 'result:last') {
        course.session.reviewLastExam(sessionStats);
        return;
      }
      if (act === 'result:review' || act === 'result:pending') {
        if (!s) return;
        s.idx = act === 'result:review' ? Number(el.dataset.i || 0) : Math.max(0, s.ids.findIndex(id => needsAssessment(s,id)));
        const picker = el.closest('.review-item')?.querySelector('.part-picker select');
        if (picker) {
          const a = s.answers[s.ids[s.idx]];
          a.whole = picker.value === '0';
          a.part = Number(picker.value) || a.part || 1;
        }
        s.revealed = true;
        state.view = 'quiz';
        stopTimer();
        emit('render');
        window.scrollTo({top: 0});
        return;
      }
      if (act === 'result:back') {
        if (!state.lastResult) return;
        stopTimer();
        state.lastResult = {session: state.lastResult.session, elapsed: Math.round(state.lastResult.elapsed || 0), ...sessionStats(state.lastResult.session)};
        emit('result');
        window.scrollTo({top: 0, behavior: 'smooth'});
        return;
      }
      if (act === 'result:retrywrong' || act === 'result:skipped') {
        if (!s) return;
        const skipped = act === 'result:skipped';
        const ids = s.ids.filter(id => {
          const a = s.answers[id];
          if (skipped) return !a?.submitted && !needsAssessment(s,id);
          return a && a.submitted && !a.ok;
        });
        if (!ids.length) return;
        const answers = {};
        if (skipped) for (const id of ids) if (s.answers[id]) answers[id] = {...s.answers[id]};
        startSession({ids, mode: 'practice', title: (skipped ? '补做' : '错题重练') + ids.length + '题', fresh: true, answers});
        return;
      }
      if (act === 'sheet:jump') openSheet(s);
    });

    document.addEventListener('change', function (e) {
      if (e.target.id === 'partNumber') return switchPart(Number(e.target.value));
      if (e.target.matches('[data-credit]')) {
        const {credit} = e.target.dataset;
        toggleCalcItem(Number(credit),Number(e.target.value));
        document.querySelector('[data-credit="'+credit+'"]')?.focus({preventScroll:true});
        return;
      }
      const el = e.target.closest('[data-exam-field]');
      if (!el) return;
      ensureDraft();
      const f = el.dataset.examField;
      if (f === 'mode') { examDraft.mode = el.value; viewExam(); return; }
      if (f === 'chapter') {
        const pts = pointsOfChapters([el.value]);
        if (el.checked) {
          if (!examDraft.chapters.includes(el.value)) examDraft.chapters.push(el.value);
          pts.forEach(p => { if (!examDraft.points.includes(p)) examDraft.points.push(p); });
        } else {
          examDraft.chapters = examDraft.chapters.filter(x => x !== el.value);
          examDraft.points = examDraft.points.filter(p => !pts.includes(p));
        }
        viewExam();
        return;
      }
      if (f === 'point') {
        if (el.checked) {
          if (!examDraft.points.includes(el.value)) examDraft.points.push(el.value);
        } else {
          examDraft.points = examDraft.points.filter(x => x !== el.value);
        }
        viewExam();
        return;
      }
      if (f === 'template') { examDraft.templateId = el.value; viewExam(); return; }
      if (f === 'countMode') { examDraft.countMode = el.value; viewExam(); return; }
      if (f === 'onlyWeak') { examDraft.onlyWeak = el.checked; viewExam(); return; }
      if (f === 'weightByWeak') { examDraft.weightByWeak = el.checked; viewExam(); return; }
      if (f === 'count') {
        const v = Math.max(1, Math.min(selectedPool().length || 99, Math.round(Number(el.value) || 20)));
        examDraft.count = v;
        viewExam();
        return;
      }
      if (f === 'totalScore') {
        examDraft.totalScore = Math.max(5, Math.min(150, Math.round(Number(el.value) || 100)));
        viewExam();
        return;
      }
      if (f === 'minutes') {
        examDraft.minutes = Math.max(5, Math.min(240, Math.round(Number(el.value) || 120)));
        viewExam();
        return;
      }
    });

    document.addEventListener('input', function (e) {
      if (e.isComposing) return;
      const s = state.session;
      if (!s) return;
      const q = curQ();
      if (!q) return;
      if (e.target.id === 'ansInput' || e.target.id === 'calcDraft') {
        const a = s.answers[q.id] || {};
        if (isSelfAssess(q)) {
          if (a.revealed || s.finished) return;
        } else {
          if (a.submitted && s.mode !== 'exam') return;
          if (s.mode === 'exam' && s.revealed) return;
        }
        const fixed = fixSymbols(e.target.value);
        if (fixed !== e.target.value) {
          const pos = e.target.selectionStart;
          e.target.value = fixed;
          try {
            e.target.setSelectionRange(pos, pos);
          } catch (err) {}
        }
        if (s.mode === 'exam') a.submitted = false;
        writeDraft(a,partNumber(q,a,s),fixed);
        s.answers[q.id] = a;
        remember(e.target);
      }
      if (e.target.dataset && e.target.dataset.blank != null) {
        const a = s.answers[q.id] || {};
        if (a.submitted && s.mode !== 'exam') return;
        if (s.mode === 'exam' && s.revealed) return;
        const fixed = fixSymbols(e.target.value);
        if (fixed !== e.target.value) {
          const pos = e.target.selectionStart;
          e.target.value = fixed;
          try {
            e.target.setSelectionRange(pos, pos);
          } catch (err) {}
        }
        const parts = Array.isArray(a.v) ? a.v.slice() : q.blanks.map(() => '');
        parts[+e.target.dataset.blank] = fixed;
        if (s.mode === 'exam') a.submitted = false;
        a.v = parts;
        s.answers[q.id] = a;
      }
      if (e.target.matches('#ansInput,#calcDraft,[data-blank]')) syncAnswer(s);
    });

    document.addEventListener('keydown', function (e) {
      if (e.isComposing || e.defaultPrevented) return;
      if ((e.ctrlKey || e.metaKey) && (e.key || '').toLowerCase() === 'k') {
        e.preventDefault();
        openSearch();
        return;
      }
      if (e.key === 'Escape' && document.querySelector('#modal .modal')) {
        closeModal();
        return;
      }
      if ((e.key === 'Enter' || e.key === ' ') && e.target.matches && e.target.matches('.search-item')) {
        e.preventDefault();
        e.target.click();
        return;
      }
      if (state.view !== 'quiz' || document.querySelector('#modal .modal')) return;
      quizKey(e,toast);
    });
  }

  return {bindEvents};
}
