import {fromBank} from './plan.js';
import {mountStudy} from './study.js';
import {bindNotices} from './notices.js';
import {recent, courseTitle, isHome, popup, readJSON, readRoute} from './ui.js';
import {preview} from './progress.js';

export function reference(open) {
  return {
    label: '本章速查',
    open(t) {
      const number = t.unit || Number(t.chapter.match(/\d+/)[0]);
      open();
      requestAnimationFrame(() => document.querySelectorAll('.qr-card')[number - 1]?.scrollIntoView());
    }
  };
}

function courseMenu() {
  const nav = document.getElementById('nav');
  const menu = document.createElement('button');
  menu.className = 'rh-menu';
  menu.type = 'button';
  menu.setAttribute('aria-label','课程菜单');
  menu.setAttribute('aria-controls',nav.id);
  menu.setAttribute('aria-expanded','false');
  menu.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16"/></svg>';
  nav.before(menu);
  const close = () => menu.setAttribute('aria-expanded','false');
  menu.onclick = () => menu.setAttribute('aria-expanded',menu.getAttribute('aria-expanded') === 'false');
  document.addEventListener('click',e => {
    if (!menu.contains(e.target) && menu.getAttribute('aria-expanded') === 'true') close();
  });
  menu.parentElement.addEventListener('keydown',e => {
    if (e.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
      close();
      menu.focus();
      e.stopPropagation();
    }
  });
}

// 学习路线只把选好的原题号传给各科。
export function installStudy({id, store, persist, bank, start, format, more}) {
  if (preview) return;
  courseMenu();
  recent(id);
  bindNotices();
  let library;
  async function show(route) {
    if (!isHome() && !route.concept) return;
    const panel = popup('学习与复习', 'rh-study-dialog');
    panel.body.textContent = '正在打开课程…';
    try {
      if (!library) {
        const [course, qs] = await Promise.all([readJSON('courses/' + id + '/course.json'), bank()]);
        library = fromBank(course, qs);
      }
      if (!panel.el.open || (!isHome() && !route.concept)) return;
      if (route.concept) {
        const item = library.questions.find(q => q.id === route.concept);
        route.topic = item.topic;
      }
      const begin = (ids, title, part) => { panel.close(); start(ids, title, part); };
      if (route.study === 'mistakes') {
        const ids = library.questions.filter(q => store.wrong[q.id] > 0).map(q => q.id);
        if (ids.length) begin(ids, '错题重练');
        else panel.body.textContent = '这门课已没有需要重练的错题。';
        return;
      }
      if (route.question) {
        const q = library.questions.find(q => q.id === route.question);
        if (q) { begin([q.id], library.byTopic.get(q.topic).title); return; }
        panel.body.textContent = '题库中没有这道题。';
        return;
      }
      panel.el.querySelector('strong').textContent = courseTitle(library.course);
      mountStudy(panel.body, {
        lib: library, store, persist, format, route, start: route.concept ? null : begin,
        more: !route.concept && more && {label: more.label, open(t) { panel.close(); more.open(t); }}
      });
    } catch (error) {
      panel.body.textContent = error.message;
    }
  }
  document.addEventListener('click', e => {
    const related = e.target.closest('[data-concept]');
    if (related) { show({concept:related.dataset.concept}); return; }
    const entry = e.target.closest('[data-study]');
    if (entry) show({study:entry.dataset.study});
  });
  const route = readRoute();
  if (route.study === 'resume' || (route.study === 'mistakes' && store.paper)) {
    document.querySelector('.rh-continue [data-resume]')?.click();
    return;
  }
  if (Object.keys(route).length && (!store.exam || store.exam.result)) show(route);
}
