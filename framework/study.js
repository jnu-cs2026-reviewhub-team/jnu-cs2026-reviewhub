import {choosePractice, plan, topicState, timeFor} from './plan.js';
import {bindMedia} from './material.js';
import {keywordFilter, normalize, partLabels, requestedPart} from './search.js';
import {shortStem, topicParagraph} from './math/core/format.js';
import {esc} from './ui.js';

const asText = s => esc(s).replace(/\n/g,'<br>');
const button = (act, text, id = '', main = false) =>
  `<button type="button" data-do="${act}" data-id="${esc(id)}"${main ? ' class="btn primary"' : ''}>${esc(text)}</button>`;

function dayText({days, daily}) {
  if (days === null || days < 0) return '';
  if (days === 0) return '今天考试';
  return '还有' + days + '天' + (daily ? '，剩余题目平均每天' + daily + '题' : '');
}

export function groups(topics, render) {
  const byChapter = new Map();
  for (const topic of topics) {
    const chapter = topic.chapter || '';
    if (!byChapter.has(chapter)) byChapter.set(chapter, []);
    byChapter.get(chapter).push(topic);
  }
  return [...byChapter].map(([chapter, items]) =>
    (chapter ? `<h3>${esc(chapter)}</h3>` : '') + items.map(render).join('')).join('');
}

export function topicLink(t,store,attr='data-do') {
  const {total,done,wrong,state} = topicState(t,store);
  const label = wrong ? wrong+'道错题' : state === '未学' && total ? total+'题' :
    state === '继续练' ? done+'/'+total+'题' : state;
  return `<button class="rh-topic" ${attr}="topic" data-id="${t.id}">
    <span>${esc(t.title)}${t.optional ? '（选学）' : ''}</span>
    <span>${label} →</span></button>`;
}

export function mountStudy(el, {lib, store, persist, start, format = asText, material, more, route = {}}) {
  const settings = store.study ??= {};
  const {topics, byTopic} = lib;
  let tab = route.study === 'plan' ? 'plan' : 'learn';
  let query = '';
  let index;
  const batch = 10;
  let results = [], shown = 0;
  let topic = byTopic.get(route.topic);
  let mode = topic ? 'topic' : tab;
  let returnMode = tab;
  const trail = [];
  const items = new Map(lib.questions.map(q => [q.id, q]));
  const mins = () => settings.minutes || 15;
  const paragraph = s => topicParagraph(s,format);

  function heading() {
    if (mode === 'topic' || mode === 'settings') {
      if (!start && !trail.length) return '';
      return button('back', '← ' + (trail.length ? trail.at(-1).title : returnMode === 'plan' ? '复习安排' : '学习路线'));
    }
    return `<nav aria-label="学习方式" class="rh-tabs">${[['learn','学习路线'],['plan','复习安排']].map(([id, name]) =>
      `<button data-do="tab" data-id="${id}" aria-pressed="${id === tab}">${name}</button>`).join('')}</nav>`;
  }

  const topicRow = t => topicLink(t,store);

  function nextRows() {
    const part = requestedPart(query);
    const rows = results.slice(shown,shown+batch).map(({q}) => {
      const section = q.parts?.[part-1];
      const label = q.label || byTopic.get(q.topic).title;
      const title = label + (section ? '（'+part+'）' : '') + (q.src ? '　配套题' : section ? '　原题' : '');
      const stem = section?.q || q.parts?.[0]?.q || q.stem;
      return `<button class="rh-item" data-do="question" data-id="${esc(q.id)}"${section ? ' data-part="'+part+'"' : ''}>
        <strong>${esc(title)}</strong>
        <span>${format(shortStem(stem))}</span>
      </button>`;
    });
    shown += rows.length;
    return rows.join('') + (shown < results.length ? button('more-hits','再看'+Math.min(batch,results.length-shown)+'题') : '');
  }

  function list() {
    if (!query.trim()) return groups(topics, topicRow);
    const hit = keywordFilter(query);
    const hits = topics.filter(t => hit({text:normalize([t.title,t.chapter,t.note,t.example,t.exampleCode,
      t.recall?.prompt,t.recall?.code].join('|'))}));
    index ??= lib.questions.map(q => ({
      q, text:normalize([q.stem,q.label,q.id,q.focus,q.code,...partLabels(q)].join('|'))
    }));
    results = index.filter(hit);
    shown = 0;
    return hits.map(topicRow).join('') + (results.length ? `<h3>相关题目（${results.length}）</h3>` + nextRows() : '') ||
      '<p role="status">没找到相关知识点或题目。</p>';
  }

  function learnHTML() {
    const {next} = plan(lib, store, settings);
    const recent = byTopic.get(settings.lastTopic);
    const t = recent && !store.read?.[recent.id] ? recent : next;
    const lead = t ? `<div class="rh-feature"><div><p>${t === recent ? '上次读到' : '建议先看'}</p>
      <h2>${esc(t.title)}</h2></div>${button('topic','打开讲解',t.id,true)}</div>` : '';
    return `<input type="search" data-find placeholder="查知识点、题号或题干" aria-label="查知识点、题号或题干" value="${esc(query)}">
      ${lead}<div class="rh-list">${list()}</div>`;
  }

  const codeBlock = code => code ? '<pre><code>'+esc(code)+'</code></pre>' : '';

  function topicHTML(t) {
    const {recall} = t;
    const {read, done, total, wrong, hinted} = topicState(t, store);
    const follow = topics.filter(u => u.requires?.includes(t.id));
    const links = (title, list) => !list.length ? '' :
      `<section class="rh-linked"><span>${title}</span>${list.map(u => button('topic',u.title,u.id)).join('')}</section>`;
    const practice = choosePractice(t.questions, store, {limit: 5}).questions;
    const other = done && choosePractice(t.questions,store,{limit:5,unseenOnly:true});
    return `<article class="rh-reading">
      <h2>${esc(t.title)}</h2>
      ${links('用到', (t.requires || []).map(id => byTopic.get(id)))}
      <p>${paragraph(t.note)}</p>
      ${t.material ? material(t.material,true) : ''}
      ${t.example || t.exampleCode ? `<div class="rh-example"><h3>${esc(t.exampleTitle || '例子')}</h3>
        ${codeBlock(t.exampleCode)}
        ${t.example ? '<p>'+paragraph(t.example)+'</p>' : ''}</div>` : ''}
      ${recall ? `<div class="rh-recall">
        <h3>试一试</h3>
        <p>${paragraph(recall.prompt)}</p>
        ${codeBlock(recall.code)}
        ${recall.hint ? `<details><summary>提示</summary><p>${paragraph(recall.hint)}</p></details>` : ''}
        <details><summary>核对思路</summary>${recall.answer.split('\n').map(s => '<p>'+paragraph(s)+'</p>').join('')}</details>
      </div>` : ''}
      ${total && start ? `<section class="rh-drill">
        <div class="rh-row">
          ${button('test','练'+practice.length+'题','',true)}
          ${wrong ? button('retry','重做错题'+wrong+'题') : ''}
          ${hinted ? button('retest','不看提示再试') : ''}
          ${other && other.questions.length ? button('new','只练新题') : ''}
          ${total > practice.length ? button('all','全部'+total+'题') : ''}
        </div></section>` : ''}
      <div class="rh-row rh-resources">
        <button data-do="read" aria-pressed="${read}">${read ? '已读 ✓' : '标为已读'}</button>
        ${more ? button('more',more.label,t.id) : ''}
        ${(t.links || []).map(l => `<a class="rh-link" target="_blank" rel="noopener" href="${esc(l.url)}">${esc(l.title)} ↗</a>`).join('')}
      </div>
      ${links('接着学',follow)}
    </article>`;
  }

  function planHTML() {
    const p = plan(lib, store, settings);
    const {session, stats, next, selected} = p;
    const duration = [5,15,30,45].map(m => `<button data-do="minutes" data-id="${m}" aria-pressed="${mins() === m}">${m}分钟</button>`).join('');
    const pending = p.topics.filter(t => t.questions.some(q => store.wrong[q.id] || store.hinted?.[q.id]));
    const visible = p.topics.flatMap(t => t.questions);
    const starred = visible.filter(q => store.fav[q.id]);
    const steps = session.steps.map(step => {
      const names = [...new Set(step.questions.map(q => byTopic.get(q.topic).title))];
      const sample = names.slice(0,3).join('、') + (names.length > 3 ? '等'+names.length+'个知识点' : '');
      return `<li><div><strong>${step.name}</strong><span>${step.questions.length}题，约${step.minutes}分钟</span></div>
        <p>${esc(sample)}</p></li>`;
    }).join('');
    const scope = selected.size === topics.length ? '全部知识点' : '已选'+selected.size+'个知识点';
    const totals = stats.done ? '已练'+stats.done+'/'+stats.total+'题，答对'+stats.correct+'题' : '共'+stats.total+'题';
    const titles = session.questions.map(q => {
      const title = byTopic.get(q.topic).title;
      const label = q.label && q.label !== title ? q.label+'　'+title : title;
      return `<li>${esc(label)}${q.parts?.length ? '（共'+q.parts.length+'问）' : ''}</li>`;
    }).join('');
    return `<div class="rh-feature rh-scope">
        <div><h2>${scope}</h2><p>${totals}</p>${dayText(p) ? `<p>${dayText(p)}</p>` : ''}</div>
        ${button('settings','范围与日期')}
      </div>
      ${stats.total ? `<div class="rh-tabs rh-duration" role="group" aria-label="本次复习时长">${duration}</div>
        <div class="rh-agenda" aria-live="polite">
          ${steps ? `<ol>${steps}</ol>
            <div class="rh-feature">
              <details><summary>查看题目清单</summary><ol>${titles}</ol></details>
              ${button('session','开始练'+session.questions.length+'题','',true)}
            </div>` : '<p>这个范围里，最短的一题约需'+Math.min(...visible.map(timeFor))+'分钟。</p>'}
        </div>` : ''}
      <div class="rh-row">${stats.wrong ? button('errors','重做'+stats.wrong+'道错题') : ''}
        ${starred.length ? button('stars','练收藏的'+starred.length+'题') : ''}</div>
      ${pending.length ? '<h3>建议复测</h3>' + pending.map(topicRow).join('') : ''}
      ${next && !pending.includes(next) ? '<h3>接着学</h3>'+topicRow(next) : ''}`;
  }

  function settingsHTML() {
    const {selected} = plan(lib, store, settings);
    return `<form class="rh-settings">
      <label>考试日期<input type="date" name="date" value="${esc(settings.date)}"></label>
      <div class="rh-feature"><h2>复习范围</h2>
        <div class="rh-row">${button('select','全部','all')}${button('select','默认','default')}${button('select','清空','none')}</div></div>
      ${groups(topics, t => `<label><input type="checkbox" name="scope" value="${t.id}" ${selected.has(t.id) ? 'checked' : ''}>
        ${esc(t.title)}${t.optional ? '（选学）' : ''}</label>`)}
      <div class="rh-save"><span role="status"></span><button class="btn primary" type="submit">保存范围和日期</button></div>
    </form>`;
  }

  function draw(focus) {
    el.innerHTML = `<div class="rh-study">${heading()}${mode === 'settings' ? settingsHTML() :
      mode === 'topic' ? topicHTML(topic) : tab === 'learn' ? learnHTML() : planHTML()}</div>`;
    const head = el.closest('dialog').querySelector('.rh-dialog-head');
    const back = el.querySelector('[data-do=back]');
    head.querySelector('[data-do=back]')?.remove();
    head.querySelector('strong').hidden = !!back;
    if (back) {
      head.prepend(back);
      back.onclick = el.onclick;
    }
    if (material) bindMedia(el);
    if (focus) {
      const btn = [...el.querySelectorAll('button')].find(b => b.dataset.do === focus.do && b.dataset.id === focus.id);
      btn?.focus({preventScroll:true});
    } else {
      el.scrollTop = 0;
      const head = el.querySelector('h2');
      if (head) { head.tabIndex = -1; head.focus({preventScroll:true}); }
    }
  }

  function practice(qs, title, part) {
    if (qs.length) start(qs.map(q => q.id), title, part);
  }
  function open(t) {
    if (mode === 'topic') trail.push(topic);
    else returnMode = tab;
    mode = 'topic';
    topic = t;
    settings.lastTopic = t.id;
    persist();
    draw();
  }
  el.oninput = el.oncompositionend = e => {
    if (!e.target.matches('[data-find]') || e.isComposing || query === e.target.value) return;
    query = e.target.value;
    el.querySelector('.rh-list').innerHTML = list();
  };
  el.onsubmit = e => {
    e.preventDefault();
    const form = new FormData(e.target);
    const scope = form.getAll('scope');
    if (!scope.length) {
      e.target.querySelector('[role=status]').textContent = '请至少选一个知识点';
      return;
    }
    Object.assign(settings, {date: form.get('date'), scope});
    persist();
    mode = tab;
    draw();
  };
  el.onclick = e => {
    const btn = e.target.closest('[data-do]');
    if (!btn) return;
    const {do: act, id} = btn.dataset;
    if (act === 'tab') { mode = tab = id; draw(btn.dataset); }
    if (act === 'settings') { mode = 'settings'; returnMode = tab; draw(); }
    if (act === 'back') {
      const prev = topic;
      if (trail.length) topic = trail.pop();
      else mode = tab = returnMode;
      draw();
      if (mode === 'learn' && prev) {
        const row = el.querySelector(`[data-do="topic"][data-id="${prev.id}"].rh-topic`);
        row?.focus();
      }
    }
    if (act === 'select') for (const input of el.querySelectorAll('[name=scope]')) {
      input.checked = id === 'all' || (id === 'default' && !byTopic.get(input.value).optional);
    }
    if (act === 'minutes') { settings.minutes = Number(id); persist(); draw(btn.dataset); }
    if (act === 'topic') open(byTopic.get(id));
    if (act === 'more-hits') {
      btn.insertAdjacentHTML('afterend',nextRows());
      btn.nextElementSibling.focus({preventScroll:true});
      btn.remove();
    }
    if (act === 'question') {
      const q = items.get(id);
      practice([q],byTopic.get(q.topic).title,btn.dataset.part && Number(btn.dataset.part));
    }
    if (act === 'more') more.open(topic);
    if (act === 'read') {
      const read = store.read ??= {};
      if (read[topic.id]) delete read[topic.id]; else read[topic.id] = true;
      persist(); draw(btn.dataset);
    }
    if (act === 'session') {
      const {session} = plan(lib, store, settings);
      practice(session.questions,session.minutes+'分钟复习');
    }
    if (act === 'errors' || act === 'stars') {
      const wrong = act === 'errors';
      practice(plan(lib, store, settings).topics.flatMap(t => t.questions).filter(q => (wrong ? store.wrong : store.fav)[q.id]), wrong ? '重做错题' : '收藏练习');
    }
    if (!topic) return;
    const qs = topic.questions;
    if (act === 'test') practice(choosePractice(qs,store,{limit:5}).questions,topic.title);
    if (act === 'new') practice(choosePractice(qs,store,{limit:5,unseenOnly:true}).questions,topic.title);
    if (act === 'all') practice(qs,topic.title);
    if (act === 'retry') practice(qs.filter(q => store.wrong[q.id]),topic.title);
    if (act === 'retest') practice(qs.filter(q => store.hinted?.[q.id]),topic.title);
  };
  if (topic && start) { settings.lastTopic = topic.id; persist(); }
  draw();
  if (route.study === 'search') el.querySelector('[data-find]')?.focus();
}
