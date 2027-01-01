import { reviewOptions } from '../../../../../../../framework/book.js';
import { CIRCLED } from '../config.js';
import { esc } from '../core/utils.js';
import { codeBlock } from '../core/highlight.js';
import { fmtAns } from '../core/judge.js';

function solution(q){
  if(q.type === 'codefill'){
    return '<pre>' + esc(q.blanks.map((b,i)=>CIRCLED[i]+' '+b.a[0]).join('\n')) + '</pre>';
  }
  if(q.type === 'output') return '<pre>'+esc(q.ans[0])+'</pre>';
  return '<b>'+esc(fmtAns(q))+'</b>';
}

function reviewQuestion(q){
  return `<div class="qstem">${esc(q.q)}</div>
    ${q.code ? codeBlock(q.code, q.type === 'codefill') : ''}
    ${reviewOptions(q, esc)}`;
}

function reviewAnswer(q){
  return `<div class="fb-line">答案　${solution(q)}</div>
    <div class="exp">${esc(q.exp)}</div>`;
}

function reviewBody(q, mine){
  return reviewQuestion(q) + mine + reviewAnswer(q);
}

export { solution, reviewBody, reviewQuestion, reviewAnswer };
