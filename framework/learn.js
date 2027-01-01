import {classFor, validateCourse} from './course.js';
import {library, plan} from './plan.js';
import {openProgress, preview} from './progress.js';
import {groups, mountStudy, topicLink} from './study.js';
import {bindNotices} from './notices.js';
import {recent, esc, linkTo, popup, readJSON, readRoute, launch as courseHome} from './ui.js';
import {rich} from './math/core/format.js';
import {ensureKatex} from './math/core/katex-loader.js';
import {renderMaterial, bindMedia} from './material.js';
import {startPractice, examFor, grade, report, fmt, finish, hasAnswer, timeUp, keepQuestions} from './assessment.js';
import {mountResults} from './results.js';
import {mountBook, reviewOptions} from './book.js';
import {exercise, answerSheet, questionText, reference} from './exercise.js';

const app = document.getElementById('app');
const notice = document.getElementById('notice');
const params = new URLSearchParams(location.search);
let fade;
function tell(msg) {
  notice.textContent = msg;
  clearTimeout(fade);
  fade = setTimeout(() => notice.textContent = '',4000);
}

window.addEventListener('reviewhub:unsaved', () => tell('本机存储空间不足，刚才的记录未保存。'));

async function boot() {
  const id = params.get('course');
  const site = globalThis.REVIEWHUB_SITES.find(s => s.id === id);
  if (!site) { location.replace(linkTo('')); return; }
  if (!site.href.startsWith('learn/')) {
    const dest = new URL(linkTo(site.href));
    params.delete('course');
    dest.search = params;
    location.replace(dest);
    return;
  }
  if (!preview) { recent(id); bindNotices(); }
  const folder = 'courses/' + id + '/';
  const spec = validateCourse(await readJSON(folder + 'course.json'));
  const key = 'reviewhub.course.' + id;
  const active = params.get('class') || (!preview && localStorage.getItem(key+'.class'));
  const course = classFor(spec,active);
  if (course.classId && !preview) localStorage.setItem(key+'.class', course.classId);
  const content = JSON.stringify(course);
  if (content.includes('$') || content.includes('\\\\(') || content.includes('\\\\[')) {
    const css = document.createElement('link');
    css.rel = 'stylesheet';
    css.href = new URL('./vendor/katex/katex.min.css',import.meta.url).href;
    document.head.append(css);
    await ensureKatex();
  }
  document.title = course.title;
  document.querySelector(".brand").textContent = course.name || course.title;
  launch(course, key, file => linkTo(folder + encodeURIComponent(file)));
}

function launch(course, key, source) {
  const lib = library(course);
  const map = new Map(lib.questions.map(q => [q.id,q]));
  const sources = new Map((course.materials || []).map(m => [m.id,m]));
  const material = (id, notes) => renderMaterial(sources.get(id), source, notes);
  const {store,persist} = openProgress(key+(course.classId ? '.'+course.classId : '')+'.v1');
  const route = readRoute();
  let current, timer;
  for (const kind of ['session','paper']) {
    const saved = store[kind];
    if (saved && keepQuestions(saved,map)) {
      if (!saved.ids.length) delete store[kind];
      tell('课程更新后有原题移除，已保留其余题目的学习记录。');
    }
  }
  const jump = () => window.scrollTo(0,0);
  const answered = s => s.ids.filter(id => hasAnswer(s.answers[id]?.value)).length;
  const draftIds = () => Object.keys(store.drafts || {}).filter(id => map.has(id) && hasAnswer(store.drafts[id].value));
  const mistakes = () => lib.questions.filter(q => store.wrong[q.id] > 0).map(q => q.id);

  function study(route) {
    const panel = popup(course.title, 'rh-study-dialog');
    mountStudy(panel.body, {
      lib, store, persist, route, material, format:rich,
      start: route.concept ? null : (ids,title) => { panel.close(); begin(ids,title); }
    });
  }

  function home() {
    if (store.paper && !store.paper.done) return resume(store.paper);
    clearInterval(timer);
    current = null;
    store.active = null;
    persist();
    const {session, paper} = store;
    const {stats,next} = plan(lib,store,store.study);
    const selector = course.classes?.length ?
      `<label class="rh-class">教学班<select id="class">${course.classes.map(c =>
        `<option value="${c.id}" ${course.classId === c.id ? 'selected' : ''}>${esc(c.title)}</option>`).join('')}</select></label>` : '';
    const continuing = session && !session.done;
    const primary = continuing ? '<button class="btn primary" data-cmd="resume">继续答题</button>' :
      next ? `<button class="btn primary" data-cmd="topic" data-id="${next.id}">学习${esc(next.title)}</button>` : '';
    const shortcuts = [];
    if (lib.questions.length) shortcuts.push(['plan','复习安排','data-cmd="plan"']);
    shortcuts.push(['search',lib.questions.length ? '搜索题目' : '搜知识点','data-cmd="search"']);
    if (course.exam) shortcuts.push(['exam','模拟考试','data-cmd="exam"']);
    const progress = `${stats.total ? '<span>'+(stats.done ? '已练'+stats.done+'/' : '共')+stats.total+'题</span>' : ''}
      ${['wrong','fav'].map(k => {
        const n = lib.questions.filter(q => store[k][q.id]).length;
        return n ? `<button data-cmd="${k === 'wrong' ? 'mistakes' : 'stars'}">${k === 'wrong' ? '错题' : '收藏'}${n}</button>` : '';
      }).join('')}
      ${draftIds().length ? `<button data-cmd="drafts">草稿${draftIds().length}题</button>` : ''}
      ${session?.done ? '<button data-cmd="last">上次练习</button>' : ''}
      ${paper?.done ? '<button data-cmd="paper">上次答卷</button>' : ''}`;
    const title = continuing ? session.title : course.title;
    const summary = continuing ? '第'+(session.index+1)+'/'+session.ids.length+'题' : course.summary;
    app.innerHTML = `<div class="rh-course">
      ${courseHome({courseId:course.id,title,summary,selector,primary,shortcuts,progress})}
      <h2>学习路线</h2>
      ${groups(lib.topics, t => topicLink(t,store,'data-cmd'))}
    </div>`;
    jump();
  }

  function book(kind) {
    mountBook(app, {
      kind, store, persist, questions:lib.questions, home:'data-cmd="home"',
      source:q => lib.byTopic.get(q.topic).title,
      body:q => (q.material ? material(q.material,false) : '') + questionText(q) + reviewOptions(q,rich),
      solution:q => reference(q) + `<button data-cmd="explain" data-id="${q.topic}">回看本节讲解</button>`,
      start:begin, onRender:bindMedia
    });
    jump();
  }

  function begin(ids,title) {
    resume(startPractice(store,ids,title));
  }

  function resume(s) {
    clearInterval(timer);
    current = s;
    store.active = s.mode;
    persist();
    if (expired()) return;
    draw();
    jump();
    if (s.mode === 'exam' && !s.done) timer = setInterval(tick,500);
  }

  function expired() {
    if (!timeUp(current)) return false;
    document.querySelectorAll('dialog.rh-dialog').forEach(el => el.close());
    submitPaper(true);
    return true;
  }

  function tick() {
    if (expired()) return;
    const seconds = Math.ceil((current.endAt - Date.now()) / 1000);
    const clock = document.querySelector('#timer');
    if (clock) clock.textContent = Math.floor(seconds/60)+':'+String(seconds%60).padStart(2,'0');
  }

  function submitPaper(auto=false) {
    clearInterval(timer);
    finish(current,map,store,auto);
    persist();
    results();
  }

  function results() {
    const s = current;
    const r = report(s,map);
    const pending = r.pending.length, wrong = r.wrong.length, skipped = r.skipped.length;
    mountResults(app, {
      session:s, ids:s.ids, pool:lib.questions, store, start:begin, command:'cmd',
      completed:r.right.length+wrong,
      title:s.auto ? '时间到，已交卷' : s.title,
      heading:(pending ? '暂得' : '得分')+fmt(r.points)+'/'+fmt(r.total),
      counts:['全对'+r.right.length+'题',wrong && '未全对'+wrong+'题',skipped && '未答'+skipped+'题',pending && '待自评'+pending+'题'],
      actions:[pending && ['pending','去自评'+pending+'题'], wrong && ['wrong','重练'+wrong+'道错题'],
        skipped && ['skipped','补做'+skipped+'题'],['review','逐题看解析']],
      breakdown:answerSheet(s),
      links:'<button class="btn ghost" data-cmd="again">重做整组</button><button class="btn ghost" data-cmd="home">返回课程</button>',
      wrong:r.wrong.map(id=>map.get(id)), onRender:bindMedia,
      review(q,i) {
        const value = s.answers[q.id].value;
        const mine = q.type === 'tf' ? (value ? '正确' : '错误') : Array.isArray(value) ? value.join(' / ') : value;
        return {
          label:lib.byTopic.get(q.topic).title,
          content:(q.material ? material(q.material,true) : '') + questionText(q) + reviewOptions(q,rich) +
            `<div class="rh-mine">你的答案　${esc(mine)}</div>${reference(q)}`,
          tools:`<button class="btn sm" data-cmd="review" data-index="${i}">查看第${i+1}题作答</button>`
        };
      }
    });
  }

  function draw() {
    const s = current;
    const page = s.layout === 'page' && !s.done;
    const timed = s.mode === 'exam' && !s.done;
    const last = s.index === s.ids.length-1;
    let lastMaterial, lastLabel;
    const tasks = (page ? s.ids : [s.ids[s.index]]).map((id, i) => {
      const q = map.get(id), a = s.answers[id];
      const heading = page && q.kind && q.kind !== lastLabel ? `<h2>${esc(q.kind)}</h2>` : '';
      const passage = q.material && q.material !== lastMaterial ? material(q.material,s.done || !!a?.status || a?.revealed) : '';
      lastMaterial = q.material; lastLabel = q.kind;
      return heading + passage + exercise(q,page ? i : s.index,s,store,lib.byTopic.get(q.topic));
    }).join('');
    const back = s.done ? '<button data-cmd="results">回到成绩</button>' :
      timed ? '<button data-cmd="finish">交卷</button>' : '<button data-cmd="home">保存退出</button>';
    const answer = s.answers[s.ids[s.index]];
    const pending = !timed && !s.done && !answer?.status;
    const style = pending ? '' : ' class="btn primary"';
    const next = !last && !page ? `<button${style} data-cmd="next">${pending ? '稍后答' : '下一题 →'}</button>` :
      s.done ? '<button class="btn primary" data-cmd="results">查看成绩</button>' :
      `<button${style} data-cmd="finish">${timed ? '交卷' : '结束练习'}</button>`;
    const prior = app.querySelector('.rh-material');
    const scroll = prior?.scrollTop;
    app.innerHTML = `<div class="rh-work ${page ? 'rh-page':''}">
      <div class="rh-bar">${back}<strong>${page ? '共'+s.ids.length+'题' : (s.index+1)+'/'+s.ids.length}</strong>
        ${timed ? '<time id="timer"></time>' : `<span>${esc(s.title)}</span>`}</div>
      ${answerSheet(s)}
      <div class="rh-questions">${tasks}</div>
      <div class="rh-work-actions">
        ${!page && s.index ? '<button data-cmd="prev">← 上一题</button>' : ''}
        ${!last && !page && s.mode === 'practice' && !s.done ? '<button data-cmd="finish">结束练习</button>' : ''}
        ${next}
      </div></div>`;
    const panel = app.querySelector('.rh-material');
    if (!page && prior && prior.dataset.source === panel?.dataset.source) {
      const oldMedia = prior.querySelector('audio,video');
      if (oldMedia) panel.querySelector('audio,video').replaceWith(oldMedia);
      panel.scrollTop = scroll;
    }
    bindMedia(app);
    if (timed) tick();
  }

  function show(index) {
    if (current.layout === 'page' && !current.done) {
      app.querySelector('.rh-sheet').open = false;
      document.getElementById('item-'+current.ids[index]).scrollIntoView();
      return;
    }
    current.index = index;
    persist(); draw(); jump();
  }

  function confirmExam() {
    const panel = popup('模拟考试');
    const counts = course.exam.sections?.map(s => s.kind + s.count + '题').join('、');
    panel.body.innerHTML = `${counts ? '<p>'+esc(counts)+'</p>' : ''}<p>限时${course.exam.minutes}分钟。离开页面后继续计时，到时自动交卷。</p>
      <div class="rh-row"><button class="btn primary" id="begin">开始考试</button></div>`;
    panel.body.querySelector('#begin').onclick = () => {
      panel.close(); store.paper = examFor(course); resume(store.paper);
    };
  }

  function confirmFinish() {
    const n = current.ids.length - answered(current);
    const exam = current.mode === 'exam';
    if (!n && !exam) { submitPaper(); return; }
    const panel = popup(exam ? '确认交卷' : '结束练习');
    panel.body.innerHTML = `<p>${n ? '还有'+n+'题没答。' : '所有题都已填写。'}${exam ? '交卷后不能修改作答。' : '结束后可以补做漏题。'}</p>
      <div class="rh-row"><button id="return">继续检查</button><button id="finish" class="btn primary">${exam ? '确认交卷' : '结束练习'}</button></div>`;
    panel.body.querySelector('#return').onclick = panel.close;
    panel.body.querySelector('#finish').onclick = () => { panel.close(); submitPaper(timeUp(current)); };
  }

  function saveInput(input) {
    const id = input.closest('[data-q]')?.dataset.q;
    if (!id || expired()) return;
    const q = map.get(id), a = current.answers[id] ??= {};
    if (input.hasAttribute('data-option')) {
      if (q.type === 'tf') a.value = input.value === 'true';
      else if (q.type === 'choice') a.value = input.value;
      else a.value = [...input.closest('.rh-options').querySelectorAll(':checked')].map(el => el.value);
    } else if (input.hasAttribute('data-written')) a.value = input.value;
    else if (input.dataset.blank != null) (a.value ??= [])[input.dataset.blank] = input.value;
    else if (input.dataset.rubric != null) (a.selection ??= [...(a.checked || [])])[input.dataset.rubric] = input.checked;
    else return;
    const target = app.querySelector(`[data-cmd="index"][data-index="${current.ids.indexOf(id)}"]`);
    if (target && !a.status) {
      const given = hasAnswer(a.value);
      target.classList.toggle('given',given);
      target.setAttribute('aria-label','第'+(current.ids.indexOf(id)+1)+'题 '+(given ? '已填' : '未填'));
    }
    const sheet = app.querySelector('.rh-sheet summary');
    sheet.textContent = '答题卡　已填'+answered(current)+'/'+current.ids.length;
    persist();
  }

  document.addEventListener('visibilitychange',expired);
  window.addEventListener('pageshow',expired);
  app.addEventListener('input',e => saveInput(e.target));
  app.addEventListener('change',e => {
    if (e.target.id !== 'class') return;
    const url = new URL(location.href);
    url.searchParams.set('class', e.target.value);
    location.assign(url);
  });
  app.addEventListener('toggle',e => {
    if (!e.target.matches('[data-hint][open]') || !e.target.isConnected) return;
    const id = e.target.closest('[data-q]').dataset.q;
    (current.answers[id] ??= {}).hinted = true;
    persist();
  },true);
  app.addEventListener('click',e => {
    const btn = e.target.closest('[data-cmd]');
    if (!btn || expired()) return;
    const {cmd,id,index} = btn.dataset;
    if (cmd === 'home') return home();
    if (cmd === 'resume') return resume(store.session);
    if (cmd === 'drafts') return begin(draftIds(),'未完成的练习');
    if (cmd === 'exam') return confirmExam();
    if (cmd === 'paper' || cmd === 'last') {
      current = cmd === 'paper' ? store.paper : store.session;
      results(); return;
    }
    if (cmd === 'topic' || cmd === 'explain') return study({topic:id, concept:cmd === 'explain'});
    if (cmd === 'search' || cmd === 'plan') return study({study:cmd});
    if (cmd === 'mistakes' || cmd === 'stars') return book(cmd === 'mistakes' ? 'wrong' : 'fav');
    if (cmd === 'prev') return show(current.index-1);
    if (cmd === 'next') return show(current.index+1);
    if (cmd === 'finish') return confirmFinish();
    if (cmd === 'results') return results();
    if (cmd === 'index' || cmd === 'review') return show(Number(index || 0));
    if (cmd === 'pending') return show(current.ids.indexOf(report(current,map).pending[0]));
    if (cmd === 'wrong' || cmd === 'skipped') return begin(report(current,map)[cmd],cmd === 'wrong' ? '重做错题' : '补做漏题');
    if (cmd === 'again') return begin(current.ids,'重做练习');
    const qid = btn.closest('[data-q]').dataset.q;
    const q = map.get(qid);
    if (cmd === 'fav') {
      if (store.fav[qid]) delete store.fav[qid]; else store.fav[qid] = true;
      btn.textContent = store.fav[qid] ? '已收藏' : '收藏';
      btn.setAttribute('aria-pressed',String(!!store.fav[qid]));
      persist(); return;
    }
    const a = current.answers[qid] ??= {};
    if (!hasAnswer(a.value)) return tell('先写下你的答案。');
    if (cmd === 'accept') {
      const accepted = a.accepted ??= [];
      accepted[index] = !accepted[index];
    }
    if (cmd === 'rate') a.checked = [...(a.selection || a.checked || [])];
    const msg = grade(current,q,store);
    if (msg) tell(msg);
    persist(); draw();
    const focus = cmd !== 'rate' && q.type === 'written' ? '.rh-reference' : '.rh-feedback';
    app.querySelector(focus)?.scrollIntoView({block:'nearest'});
  });
  if (store.paper && !store.paper.done) resume(store.paper);
  else if (route.study === 'mistakes') {
    const ids = mistakes();
    if (ids.length) begin(ids,'错题重练');
    else { home(); tell('这门课已没有需要重练的错题。'); }
  }
  else if (route.question && map.has(route.question)) begin([route.question], lib.byTopic.get(map.get(route.question).topic).title);
  else if (store.session && !store.session.done &&
    (route.study === 'resume' || (store.active === 'practice' && !Object.keys(route).length))) resume(store.session);
  else if (route.study === 'resume') home();
  else {
    home();
    if (route.topic || route.study != null) study(route);
  }
}

boot().catch(e => {
  app.innerHTML = `<div class="rh-feature"><p role="alert">${esc(e.message)}</p><a href="../">返回全部课程</a></div>`;
});
