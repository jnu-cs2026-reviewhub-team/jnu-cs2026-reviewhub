import {esc} from './ui.js';
import {similarQuestion} from './plan.js';
import {afterPractice} from './notices.js';
import {mmss} from './math/core/utils.js';

// 回看原答卷再返回成绩时，留在刚才那道错题。
const reading = new WeakMap();

export function mountResults(host, {
  session, title, heading, counts, actions, links, breakdown='', command='act',
  ids, wrong, review, pool, store, start, completed, onRender
}) {
  const steps = actions.filter(Boolean);
  const root = document.createElement('div');
  root.className = 'rh-result';
  root.innerHTML = `<section class="card result-head">
    <div class="result-info">
      <p>${esc(title)}</p>
      <h1>${esc(heading)}</h1>
      <div class="rh-counts">${counts.filter(Boolean).map(text => '<span>'+esc(text)+'</span>').join('')}</div>
    </div>
    <div class="rh-steps">${steps.map(([name,label],i) =>
      `<button class="btn${i ? '' : ' primary'}" data-${command}="${name}">${esc(label)}</button>`).join('')}</div>
    ${breakdown}
  </section>
  ${wrong.length ? `<section class="rh-corrections">
    <div class="rh-review-head">
      <h2>错题回看</h2>
      ${wrong.length > 1 ? `<button data-review="prev" aria-label="上一道错题">←</button>
        <select aria-label="选择错题">${wrong.map((q,i)=>`<option value="${i}">${i+1} / ${wrong.length}</option>`).join('')}</select>
        <button data-review="next" aria-label="下一道错题">→</button>` : ''}
    </div>
    <article class="card review-item"></article>
  </section>` : ''}
  <div class="rh-result-links">${links}</div>`;
  host.replaceChildren(root);
  window.scrollTo({top:0,behavior:'instant'});
  if (wrong.length) {
    const card = root.querySelector('.review-item');
    const prev = root.querySelector('[data-review=prev]');
    const next = root.querySelector('[data-review=next]');
    const picker = root.querySelector('.rh-review-head select');
    let current = Math.max(0,wrong.findIndex(q=>q.id === reading.get(session)));
    function show(i) {
      const q = wrong[i];
      current = i;
      reading.set(session, q.id);
      if (picker) {
        picker.value = String(i);
        prev.disabled = i === 0;
        next.disabled = i === wrong.length-1;
      }
      const other = similarQuestion(q,pool,store,ids);
      const {label,content,tools} = review(q,ids.indexOf(q.id));
      card.dataset.id = q.id;
      card.innerHTML = `<div class="rh-source" aria-live="polite">${esc(label)}</div>
        ${content}
        <div class="rh-review-actions">${tools}
          ${other ? '<button class="btn sm" data-similar>换一道同考点新题</button>' : ''}
        </div>`;
      if (other) card.querySelector('[data-similar]').onclick = () => start([other.id],'同考点练习');
      onRender?.(card,q);
    }
    show(current);
    if (picker) {
      picker.onchange = () => show(Number(picker.value));
      prev.onclick = () => show(current-1);
      next.onclick = () => show(current+1);
    }
  }
  afterPractice(completed,ids.length,session.mode || 'practice',root);
  return root;
}

// C与数学题使用同一种答卷和回看操作。
export function quizResults(app, r, {note, elapsed, pool, store, start, review, breakdown, onRender}) {
  document.getElementById('toast').classList.remove('show');
  const s = r.session;
  const scored = r.totalScore != null;
  const pending = r.pendingCalc || 0;
  const skipped = r.total-r.answered-pending;
  const wrong = s.ids.filter(id => s.answers[id]?.submitted && !s.answers[id].ok).map(id => pool[id]);
  const heading = !r.answered ? (pending ? '还有'+pending+'题待自评' : '还没有提交答案')
    : scored ? (pending ? '暂得' : '得分') + r.score + '/' + r.totalScore
    : '答对'+r.ok+'/'+r.answered+'题';
  const counts = [
    scored && r.ok && '全对'+r.ok+'题', r.partial && '部分正确'+r.partial+'题', r.no && '答错'+r.no+'题',
    pending && r.answered && '待自评'+pending+'题', skipped && '未提交'+skipped+'题',
    !pending && r.answered && (scored ? '得分率'+Math.round(100*r.score/r.totalScore)+'%' : '正确率'+Math.round(100*r.ok/r.answered)+'%')
  ];
  app.innerHTML = '<div class="view"><div class="wrap"></div></div>';
  mountResults(app.firstElementChild.firstElementChild, {
    title:[s.title, note, '用时'+mmss(elapsed)].filter(Boolean).join('　'), heading, counts,
    actions:[
      pending && ['result:pending','去自评'+pending+'题'],
      wrong.length && ['result:retrywrong','重练'+wrong.length+'道错题'],
      skipped && ['result:skipped','补做'+skipped+'题'],
      ['result:review','逐题看解析']
    ],
    links:`<button class="btn ghost" data-act="home">返回题库</button>
      <button class="btn ghost" data-act="copySyncLink">复制同步链接</button>`,
    session:s, ids:s.ids, wrong, store, review, breakdown, onRender, pool:Object.values(pool),
    start:(ids,title) => start({ids,title,mode:'practice',fresh:true}),
    completed:s.ids.filter(id => s.answers[id]?.submitted && !s.answers[id].prev).length
  });
}
