import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {readCourse,collect} from './catalog.mjs';
import {fromBank,library,choosePractice,similarQuestion,plan,timeFor,daysLeft,firstStep,topicState} from '../framework/plan.js';
import {loadBank} from '../framework/math/bank.js';
import {recordResult,openProgress} from '../framework/progress.js';
import {validateCourse, classFor, siteFor} from '../framework/course.js';
import {examFor, practice, finish, grade, report, hasAnswer, startPractice, timeUp, keepQuestions} from '../framework/assessment.js';
import {markBlanks,objScore} from '../framework/grading.js';
import {current,nextVersion,newer,releases} from '../framework/releases.js';

const root = new URL('../',import.meta.url);
const example = readCourse(new URL('templates/习题集网站框架/course.json',root));
const list = collect();
const storage = () => openProgress('test').store;

// 推荐要换一道原题。题号不同的同源改编题、已练题、别章同名考点都不算。
{
  const store = storage();
  const q = {id:'obj', src:'base', type:'choice', point:['第一章','计算'], q:'求甲'};
  const make = (id, data={}) => ({...q, src:'', id, q:id, ...data});
  const pool = [q,make('base'),make('sibling',{src:'base'}),make('other',{point:['第二章','计算']}),
    make('tried'),make('tried-obj',{src:'tried'}),make('this-run'),make('draft'),make('copy',{q:'求甲'})];
  store.progress.tried = 'ok';
  store.drafts = {draft:{v:'草稿'}};
  const run = [q.id, 'this-run'];
  assert.equal(similarQuestion(q,pool,store,run),undefined);
  pool.push(make('written',{type:'calc'}),make('fresh'));
  assert.equal(similarQuestion(q,pool,store,run).id,'fresh');
  const next = {id:'next',topic:'array',stem:'另一个例子'};
  assert.equal(similarQuestion({id:'old',topic:'array',stem:'练习'}, [next], store, ['old']),next);
}

// 两个标签页交替保存，旧页计时和关闭都不应撤销交卷或恢复已清除的错题。
{
  const saved = new Map();
  const original = Object.getOwnPropertyDescriptor(globalThis,'localStorage');
  Object.defineProperty(globalThis,'localStorage',{configurable:true,value:{
    getItem:key => saved.get(key) ?? null, setItem:(key,value) => saved.set(key,value)
  }});
  const first = openProgress('tabs');
  first.store.paper = {ids:['a'],answers:{},elapsed:0,savedAt:1};
  const answer = {};
  recordResult(first.store,'a','no',answer);
  first.store.fav.a = true;
  first.persist();
  const second = openProgress('tabs');
  delete second.store.paper;
  second.store.lastExam = {elapsed:10};
  recordResult(second.store,'a','ok',answer);
  delete second.store.fav.a;
  second.persist();
  first.store.paper.elapsed = 12;
  first.store.paper.savedAt = 13;
  first.persist();
  first.store.fav.b = true;
  first.persist();
  const result = openProgress('tabs').store;
  assert.equal(result.paper,undefined);
  assert.deepEqual(result.lastExam,{elapsed:10});
  assert.deepEqual(result.wrong,{});
  assert.deepEqual(result.progress,{a:'ok'});
  assert.deepEqual(result.fav,{b:true});
  saved.set('broken','{');
  const recovered = openProgress('broken');
  recovered.store.fav.a = true;
  recovered.persist();
  assert.deepEqual(openProgress('broken').store.fav,{a:true},'旧存档读取失败后仍能保存新进度');
  if (original) Object.defineProperty(globalThis,'localStorage',original);
  else delete globalThis.localStorage;
}

async function source(c) {
  const base = new URL(c.entry+'assets/js/',root);
  if (c.id === 'cquiz') return (await import(new URL('data/index.js',base))).QUESTIONS;
  if (c.id === 'jidao') return (await import(new URL('data.js',base))).BANK.questions;
  if (c.id === 'quyu') {
    const {BANK} = await import(new URL('bank.js',base));
    const {choices,tfs,readingQuestions,cases,meta} = BANK;
    assert.deepEqual(c.topics.filter(t => !t.optional).map(t => t.unit),meta.examUnits);
    return [...choices,...tfs,...readingQuestions,...cases];
  }
  const bank = await loadBank(base);
  await bank.ensureExamData();
  return Object.values(bank.QMAP);
}

let questions = 0, topics = 0;
const libs = new Map();
for (const c of list) {
  const lib = c.entry ? fromBank(c,await source(c)) : library(c);
  libs.set(c.id,lib);
  if (c.id === 'gaoshu') {
    const long = lib.questions.find(q => q.id === 'ch4-2-q2');
    const review = storage();
    recordResult(review,long.id,'no');
    assert.equal(timeFor(long),44,'44问不能当成一道6分钟的计算题');
    assert.equal(timeFor({...long,minutes:60}),60);
    assert(!plan(lib,review,{minutes:15}).session.questions.includes(long));
    assert.equal(plan(lib,review,{minutes:45}).session.questions[0],long);
  }
  assert.equal(new Set(lib.questions.map(q => q.id)).size,lib.questions.length);
  const state = storage();
  for (const t of lib.topics) {
    if (c.entry) {
      assert(t.questions.length, c.title+'没有关联原题 '+t.title);
      assert(t.recall?.hint?.trim(), c.title+'缺少带提示的自测 '+t.title);
    }
    if (t.questions.some(q=>q.src)) {
      for (const q of t.questions) {
        const tried = storage();
        recordResult(tried,q.id,'no');
        const other = t.questions.filter(v=>(v.src||v.id) !== (q.src||q.id));
        const fresh = choosePractice(t.questions,tried,{limit:5,unseenOnly:true}).questions;
        assert(fresh.every(v => other.includes(v)),q.id+'的变体不应算新题');
        if (other.some(v=>v.focus === q.focus)) assert.equal(fresh[0].focus,q.focus,q.id);
      }
    }
    for (const minutes of [5,15,30,45]) {
      const p = plan(lib,state,{minutes,scope:[t.id]});
      assert.equal(p.next.id,t.id);
      assert(p.session.minutes <= minutes);
      assert(p.session.questions.every(q => q.topic === t.id));
      assert.deepEqual(p.session.steps.flatMap(s => s.questions),p.session.questions);
      assert.equal(p.session.steps.reduce((sum,s) => sum+s.minutes,0),p.session.minutes);
    }
  }
  const auto = plan(lib,state);
  assert(auto.topics.every(t => !t.optional) || lib.topics.every(t => t.optional));
  topics += lib.topics.length;
  questions += lib.questions.length;
}
console.log(`${topics}个知识点映射到${questions}道题，每个知识点的4档复习时间和范围通过`);

assert.equal(daysLeft('2027-01-01',new Date(2026,11,31,23,58)),1);
assert.equal(daysLeft('2027-01-01',new Date(2027,0,1,0,1)),0);
const lib = library(example);
const state = storage();
const all = new Map(lib.questions.map(q => [q.id,q]));
const revised = practice(['old-a','s-out','old-b','s-pop','old-c'],'撤题后继续');
revised.index = 2;
revised.answers = {'old-a':{value:'A'},'s-pop':{value:['七','九']}};
revised.weights = {'old-b':2,'s-pop':1};
assert.ok(keepQuestions(revised,all));
assert.deepEqual(revised.ids,['s-out','s-pop']);
assert.equal(revised.index,1);
assert.deepEqual(revised.answers,{'s-pop':{value:['七','九']}});
assert.deepEqual(revised.weights,{'s-pop':1});
assert.equal(keepQuestions(revised,all),false);
assert.ok(keepQuestions(revised,new Map()));
assert.deepEqual(revised.ids,[]);
const q = key => all.get(key);
assert.equal(siteFor(example).href,'learn/?course=structures');
assert.equal(firstStep(lib,state,lib.byTopic.get('bfs')).id,'array');
state.read = {array:true};
assert.equal(firstStep(lib,state,lib.byTopic.get('bfs')).id,'queue');
recordResult(state,'s-out','no');
const set = choosePractice(lib.questions,state,{limit:2});
assert.deepEqual(set.questions.map(q => q.id),['s-out','s-pop']);
assert.deepEqual(plan(lib,state,{scope:['stack']}).session.steps.map(s=>s.name),['重做错题','换同考点的新题']);
assert.equal(choosePractice([{id:'1',src:'a'},{id:'2',src:'a'},{id:'a'}],state).questions.length,1);
const linked = [
  {id:'a',topic:'c',focus:'循环',type:'calc'},
  {id:'b',topic:'c',focus:'循环',src:'a'},
  {id:'c',topic:'c',focus:'数组'},
  {id:'d',topic:'c',focus:'循环'}
];
const seen = storage();
recordResult(seen,'a','no');
assert.deepEqual(choosePractice(linked,seen,{minutes:2}).questions.map(q=>q.id),['d','c'],
  '原题超过时长时，先选同一考点的另一道题，不能把同一题的变体当作新题');
assert.deepEqual(choosePractice(linked,seen,{unseenOnly:true}).questions.map(q=>q.id),['d','c']);
const mixed = library({topics:[{id:'c',title:'示例'}]}, linked);
assert.deepEqual(plan(mixed,seen).session.steps.map(s=>s.name),['重做错题','换同考点的新题','练新题']);
recordResult(seen,'a','ok');
recordResult(seen,'a','ok');
assert.deepEqual(choosePractice(linked,seen,{unseenOnly:true}).questions.map(q=>q.id),['c','d']);
recordResult(state,'q-front','ok',{hinted:true});
assert.equal(topicState(lib.byTopic.get('queue'),state).state,'待复测');
recordResult(state,'q-front','ok');
assert.equal(topicState(lib.byTopic.get('queue'),state).hinted,0);
recordResult(state,'q-front','no');
recordResult(state,'q-front','ok',{hinted:true});
assert.equal(state.wrong['q-front'],1);
assert.equal(state.streak['q-front'],undefined,'看过提示不算独立做对');
recordResult(state,'q-front','ok');
assert.equal(state.wrong['q-front'],1);
recordResult(state,'q-front','ok');
assert.equal(state.wrong['q-front'],undefined);
const help = storage();
recordResult(help,'q-front','ok',{hinted:true});
assert.deepEqual(choosePractice(lib.questions, help, {limit:2}).questions.map(q=>q.id),['q-wrap','q-front']);
assert.equal(plan(lib, { ...help, read: Object.fromEntries(lib.topics.map(t => [t.id,true])) }).next.id,'queue');
assert.equal(plan(lib, { ...help, hinted:{}, read: Object.fromEntries(lib.topics.map(t => [t.id,true])) }).next,undefined);

assert.equal(hasAnswer(false),true);
assert.equal(hasAnswer(['  ','']),false);
assert.deepEqual(markBlanks(q('b-order'),['ｃ','B']),[true,true]);
assert.deepEqual(markBlanks(q('b-order'),['B','b']),[true,false]);
const phrase = {...q('b-order'),blanks:[['New York'],['newyork']]};
const single = item => validateCourse({...example,exam:null,questions:[item]});
assert.throws(()=>single(phrase),/每空不同/);
single({...phrase,spaces:'words'});
assert.deepEqual(markBlanks({...phrase,spaces:'words'},['NEW   YORK','newyork']),[true,true]);
assert.deepEqual(markBlanks({...phrase,spaces:'words'},['newyork','NewYork']),[true,false]);
const code = {match:'exact',blanks:[['Switch'],['Aa'],['2027;']]};
assert.deepEqual(markBlanks(code,['switch','A a','2027']),[false,false,false]);
assert.deepEqual(markBlanks(code,['Switch','Aa','2027;']),[true,true,true]);
assert.equal(objScore(q('s-out'),['C','D'],1),0.5);
assert.equal(objScore(q('s-out'),['C','A'],1),0);
assert.equal(objScore(q('s-out'),['D','C','B'],1),1);
const store = storage();
const s = examFor(example,1000);
assert.equal(s.endAt,721000);
assert.equal(timeUp(s,720999),false);
assert.equal(timeUp(s,721000),true);
assert.equal(timeUp({...s,done:true},722000),false);
const saved = storage();
const started = startPractice(saved,['s-pop','q-wrap','b-mark'],'第一组');
started.answers = {
  's-pop':{value:['七',''], hinted:true},
  'q-wrap':{value:['1'],status:'ok'},
  'b-mark':{value:'写到这里',revealed:true,selection:[true]}
};
const swapped = startPractice(saved,['s-out'],'第二组');
assert.deepEqual(swapped.answers,{});
assert.deepEqual(Object.keys(saved.drafts),['s-pop','b-mark']);
const restored = startPractice(saved,started.ids,'接着练');
assert.deepEqual(restored.answers['s-pop'],started.answers['s-pop']);
assert.deepEqual(restored.answers['b-mark'],started.answers['b-mark']);
assert.deepEqual(saved.drafts,{});
assert.equal(restored.answers['q-wrap'],undefined);
assert.deepEqual(s.answers,{});
assert.equal(s.ids.length,8);
s.answers = {
  'a-pos':{value:'C'}, 'a-shift':{value:true}, 's-out':{value:['D','B','C']},
  's-pop':{value:['另解','九']},'q-front':{value:'B'},'q-wrap':{value:['１']},
  'b-order':{value:['C','B']}, 'b-mark':{value:'草稿'}
};
finish(s,all,store,true);
assert.equal(s.auto,true);
assert.deepEqual(report(s,all).pending,['b-mark']);
assert.equal(report(s,all).points,8);
assert.equal(store.wrong['s-pop'],1);
s.answers['b-mark'].checked = [true,true,true];
grade(s,q('b-mark'),store);
s.answers['s-pop'].accepted = [true];
grade(s,q('s-pop'),store);
assert.equal(store.wrong['s-pop'],undefined);
assert.equal(store.attempts['s-pop'],1);
assert.equal(report(s,all).points,13);
const late = practice(['s-pop'],'再练');
late.answers['s-pop'] = {value:['1','0']};
finish(late,all,store);
grade(s,q('s-pop'),store);
assert.equal(store.wrong['s-pop'],1,'重评旧卷不应覆盖新的错题');
const empty = examFor(example);
finish(empty,all,store);
assert.equal(report(empty,all).skipped.length,8);
assert.equal(report(empty,all).points,0);

const withClass = validateCourse({...example,exam:null,classes:[
  {id:'a',title:'A班',topics:['stack'],exam:{minutes:10,sections:[{kind:'fill',count:1,total:10}]}},
  {id:'b',title:'B班',topics:['queue','bfs']}
]});
const a = classFor(withClass,'a'), b = classFor(withClass,'b');
assert.deepEqual(a.questions.map(q=>q.id),['s-out','s-pop']);
assert(!b.questions.some(q => q.topic === 'stack'));
const paper = examFor(a);
assert.equal(report(paper,all).total,10);
assert.equal(library(a).topics[0].requires.length,0);

// 用同一道数据结构样题验证不同大题的组卷比例，不引入真实课程材料。
const scheme = JSON.parse(readFileSync(new URL('templates/习题集网站框架/主观题整卷.json',root), 'utf8'));
const written = scheme.sections.flatMap(({kind,count}, section) =>
  Array.from({length:count}, (_, i) => ({...q('b-mark'), id:`test-${section}-${i}`, kind})));
const page = examFor(validateCourse({...example,questions:written,exam:scheme}));
assert.equal(page.layout,'page');
assert.equal(page.ids.length,8);
const pageMap = new Map(written.map(q => [q.id,q]));
assert.equal(report(page,pageMap).total,100);
for (const id of page.ids) page.answers[id] = {value:'草稿',checked:[true,true,true]};
finish(page,pageMap,storage());
assert.deepEqual(page.ids.map(id=>page.answers[id].score),[6,6,6,15,15,15,15,22]);

function invalid(fn,match) {
  const obj = structuredClone(example);
  fn(obj);
  assert.throws(() => validateCourse(obj),match);
}
invalid(c=>c.topics[0].requires=['bfs'],/成环/);
invalid(c=>c.topics[0].recall={prompt:'换个条件呢？'},/自测需要问题和解答/);
invalid(c=>c.topics[0].recall={prompt:'栈顶是谁？',hint:1,answer:'最后入栈的元素。'},/自测提示/);
invalid(c=>c.topics[0].recall={prompt:'输出什么？',code:[],answer:'0'},/自测代码/);
invalid(c=>c.questions[1].id=c.questions[0].id,/重复/);
invalid(c=>c.questions[0].answer='E',/选项字母/);
invalid(c=>c.questions[0].options[1]=c.questions[0].options[0],/选项重复/);
invalid(c=>c.exam.counts.fill=20,/可用/);
invalid(c=>c.questions[1].material='missing',/找不到材料/);
invalid(c=>c.materials[0].media={type:'video',src:'demo.webm',from:3,to:2},/片段/);
invalid(c=>c.questions[0].classes=['missing'],/教学班/);
invalid(c=>c.questions.at(-1).points=13,/总分/);
invalid(c=>c.topics[0].links=[{title:'不可用',url:'javascript:void(0)'}],/有效网址/);
assert.equal(nextVersion('27.1.0','fix'), '27.1.1');
assert.equal(nextVersion('27.1.8','feature'), '27.2.0');
assert.equal(nextVersion('27.11.1','fix',2028), '28.1.0');
assert(newer('27.10.0','27.9.3'));
assert(!newer('27.1.0','27.1.0'));
assert.equal(current,releases[0].version);
for(const [i,r] of releases.entries()) {
  assert.match(r.version,/^\d\d\.[1-9]\d*\.\d+$/);
  if(i) assert(newer(releases[i-1].version,r.version));
  for(const item of r.items) if (item.course) {
    const lib = libs.get(item.course);
    assert(lib,item.course);
    const params = new URLSearchParams(item.query);
    if(params.has('topic')) assert(lib.byTopic.has(params.get('topic')),item.query);
    if(params.has('question')) assert(lib.questions.some(q=>q.id===params.get('question')),item.query);
  }
}
console.log('课程导入、教学班、整卷、自评、错题、版本和更新入口通过');
