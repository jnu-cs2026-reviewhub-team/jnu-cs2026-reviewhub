import {esc} from './ui.js';
import {rich} from './math/core/format.js';
import {markBlanks} from './grading.js';
import {fmt, labels, weight, maximum, hasAnswer, report} from './assessment.js';

const status = {ok:'答对', partial:'部分正确', no:'未答对'};
const letter = i => String.fromCharCode(65+i);
const isChoice = q => ['tf','choice','multi'].includes(q.type);

function choices(q, a, locked) {
  const multiple = q.type === 'multi';
  const options = q.type === 'tf' ? ['正确','错误'] : q.options;
  return `<div class="rh-options">${options.map((text,i) => {
    const key = q.type === 'tf' ? i === 0 : letter(i);
    const checked = multiple ? a.value?.includes(key) : a.value === key;
    const correct = multiple ? q.answer.includes(key) : q.answer === key;
    const state = !locked ? '' : correct ? 'right' : checked ? 'miss' : '';
    return `<label class="${state}"><input type="${multiple ? 'checkbox':'radio'}" name="answer-${q.id}" data-option value="${key}"
      ${checked ? 'checked' : ''} ${locked ? 'disabled' : ''}>${q.type === 'tf' ? '' : '<b>'+key+'</b>'}
      <span>${rich(text)}</span>${state ? `<strong>${state === 'right' ? '✓' : '×'}</strong>` : ''}</label>`;
  }).join('')}</div>`;
}

function blanks(q, a, locked) {
  const matches = markBlanks(q,a.value);
  return `<div class="rh-blanks">${q.blanks.map((answers,i) => {
    const accepted = a.accepted?.[i];
    const right = matches[i] || accepted;
    return `<div class="rh-blank">
      <label>第${i+1}空<input type="text" data-blank="${i}" value="${esc(a.value?.[i])}" autocomplete="off" autocapitalize="off" spellcheck="false" ${locked ? 'readonly' : ''}></label>
      ${locked ? `<div class="rh-row"><span class="${right ? 'right' : 'miss'}">${right ? '✓' : '×'}</span>
        ${!q.unordered ? rich(answers.join('或')) : ''}
        ${!matches[i] && hasAnswer(a.value?.[i]) ? `<button data-cmd="accept" data-index="${i}" aria-pressed="${!!accepted}">${accepted ? '撤销自评' : '我的写法也正确'}</button>` : ''}</div>` : ''}
    </div>`;
  }).join('')}${locked && q.unordered ? `<p>参考答案（顺序不限）<br>${q.blanks.map(a => rich(a.join('或'))).join('、')}</p>` : ''}</div>`;
}

function written(q,a,s,locked) {
  return `<textarea data-written aria-label="第${s.ids.indexOf(q.id)+1}题作答" rows="5" placeholder="写下你的答案" ${locked ? 'readonly' : ''}>${esc(a.value)}</textarea>
    ${locked ? `<section class="rh-reference"><h3>参考答案</h3><p>${rich(q.answer)}</p>
      ${hasAnswer(a.value) ? `<fieldset><legend>对照答案，勾选你写到的内容</legend>
        ${q.rubric.map((r,i) => `<label><input type="checkbox" data-rubric="${i}" ${(a.selection || a.checked)?.[i] ? 'checked' : ''}>
          <span>${rich(r.text)}</span><b>${fmt(r.points * weight(s,q))}分</b></label>`).join('')}
        <button class="btn${a.status ? '' : ' primary'}" data-cmd="rate">${a.status ? '更新自评' : '确认得分'}</button>
      </fieldset>` : ''}</section>` : ''}`;
}

function feedback(q,a,s) {
  const answer = q.type === 'tf' ? (q.answer ? '正确' : '错误') : q.answer;
  const title = a.status ? status[a.status] + '，' + fmt(a.score) + '/' + fmt(maximum(s,q)) + '分' :
    hasAnswer(a.value) ? '待自评' : '未作答';
  return `<section class="rh-feedback" aria-live="polite">
    <strong>${title}${isChoice(q) ? '，答案' + esc(answer) : ''}</strong>
    <p>${rich(q.explanation)}</p>
    ${q.source ? `<p>${esc(q.source)}</p>` : ''}
  </section>`;
}

export function exercise(q,index,s,store,topic) {
  const a = s.answers[q.id] || {};
  const locked = s.done || !!a.status || a.revealed;
  const practicing = s.mode === 'practice' && !s.done;
  const controls = isChoice(q) ? choices(q,a,locked) : q.type === 'fill' ? blanks(q,a,locked) : written(q,a,s,locked);
  return `<article class="rh-task" data-q="${q.id}" id="item-${q.id}">
    <div class="rh-meta"><span>第${index+1}题　${esc(q.kind || labels[q.type])}　${fmt(maximum(s,q))}分</span>
      <button data-cmd="fav" aria-pressed="${!!store.fav[q.id]}">${store.fav[q.id] ? '已收藏' : '收藏'}</button>
    </div>
    ${q.passage ? `<div class="rh-passage">${rich(q.passage)}</div>` : ''}
    <div class="rh-stem">${rich(q.stem)}</div>
    ${q.code ? `<pre><code>${esc(q.code)}</code></pre>` : ''}
    ${controls}
    ${practicing && !locked ? `<div class="rh-answer">
      ${q.hint ? `<details data-hint><summary>看思路</summary><p>${rich(q.hint)}</p></details>` : ''}
      <button class="btn primary" data-cmd="submit">${q.type === 'written' ? '看参考答案' : '提交答案'}</button>
    </div>` : ''}
    ${locked ? feedback(q,a,s) + `<div class="rh-row">
      <button data-cmd="explain" data-id="${q.topic}">回看${esc(topic.title)}</button>
      ${a.hinted ? '<span>本题看过提示</span>' : ''}</div>` : ''}
  </article>`;
}

export function answerSheet(s) {
  const marked = s.ids.filter(id => hasAnswer(s.answers[id]?.value)).length;
  return `<details class="rh-sheet"><summary>答题卡　已填${marked}/${s.ids.length}</summary>
    <div>${s.ids.map((id,i) => {
      const a = s.answers[id], current = i === s.index;
      const flag = a?.status || (hasAnswer(a?.value) ? 'given':'');
      return `<button class="${flag}" data-cmd="index" data-index="${i}" aria-current="${current}" aria-label="第${i+1}题 ${status[flag] || (flag ? '已填' : '未填')}">${i+1}</button>`;
    }).join('')}</div>
  </details>`;
}

export function summary(s,map) {
  const r = report(s,map);
  const action = (ids,label,cmd) => ids.length ? `<button data-cmd="${cmd}">${label}${ids.length}题</button>` : '';
  return `<section class="rh-result">
    <div class="rh-feature">
      <div><p>${s.auto ? '时间到，已交卷' : esc(s.title)}</p><h1>${r.pending.length ? '已评得分' : '得分'}${fmt(r.points)}/${fmt(r.total)}</h1>
        <p>答对${r.right.length}题，未全对${r.wrong.length}题，未答${r.skipped.length}题${r.pending.length ? '，待评'+r.pending.length+'题' : ''}</p></div>
      <button data-cmd="home">返回课程</button>
    </div>
    <div class="rh-row">
      ${action(r.pending,'继续自评','pending')}
      ${action(r.wrong,'重做错题','wrong')}
      ${action(r.skipped,'补做漏题','skipped')}
      <button data-cmd="again">重做整组</button>
    </div>
    <h2>查看答卷</h2>
    ${s.ids.map((id,i) => {
      const a = s.answers[id], q = map.get(id);
      const label = status[a?.status] || (hasAnswer(a?.value) ? '待评' : '未答');
      return `<button class="rh-topic" data-cmd="review" data-index="${i}">
        <span>${i+1}　${esc(q.stem.slice(0,45))}${q.stem.length>45 ? '…':''}</span>
        <span>${label} ${fmt(a?.score || 0)}/${fmt(maximum(s,q))}</span></button>`;
    }).join('')}
  </section>`;
}
