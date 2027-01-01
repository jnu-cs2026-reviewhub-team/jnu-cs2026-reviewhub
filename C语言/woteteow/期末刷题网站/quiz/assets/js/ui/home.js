import { chapterRow } from '../../../../../../../framework/ui.js';
/* 首页视图：题库总览、套卷卡片、专项入口、我的数据。 */
import { state } from '../core/state.js';
import { store } from '../core/store.js';
import { SETS, QMAP, QUESTIONS } from '../data/index.js';
import { TYPES, TYPE_ORDER } from '../config.js';
import { setHome } from '../../../../../../../framework/set-home.js';
import { esc, reportUrl } from '../core/utils.js';
import { stats, setStats, typeStats } from '../domain/progress.js';
import { savedForSet, stopTimer } from '../domain/session.js';
import { syncSignature } from '../domain/sync.js';
import { markNav } from './nav.js';
import { app } from '../core/dom.js';
import QUICKREF from '../data/c-quickref.js';

function viewHome(){
  stopTimer();
  state.session = null;
  state.view = 'home';
  const st = stats();
  const sv = store.paper || store.session;
  const svIds = (sv && Array.isArray(sv.ids)) ? sv.ids.filter(id=>QMAP[id]) : [];
  const needSync = !!st.done && store.lastSyncSig !== syncSignature();
  const setCards = SETS.map(s=>{
    const ss = setStats(s);
    const svs = savedForSet(s.no, s.ids);
    const resumeIdx = svs ? Math.min((svs.idx||0)+1, svs.ids.length) : 0;
    return chapterRow({
        title: s.name.replace(/习题\s+(?=\d)/, '习题'),
        done: ss.done, total: s.total,
        note: resumeIdx ? '接着做第' + resumeIdx + '题' : '',
        subtitle: ss.done ? '正确率' + Math.round(ss.acc * 100) + '%' : '',
        act: `data-act="start:set" data-set="${s.no}"`
      });
  }).join('');

  const typeCards = TYPE_ORDER.map(t=>{
    const ts = typeStats(t);
    return `
    <article class="type-card" data-act="start:type" data-type="${t}">
      <span class="acc">${ts.done? Math.round(ts.acc*100)+'%' : '—'}</span>
      <div class="ic" style="background:${TYPES[t].bg};color:${TYPES[t].color}">${TYPES[t].short}</div>
      <h4>${TYPES[t].name}</h4>
      <div class="n">${ts.total}题，已练${ts.done}</div>
    </article>`;
  }).join('') + (()=>{
    const n = (QUICKREF.chapters||[]).reduce((a,c)=>a+(c.blocks||[]).reduce((b,x)=>b+(x.items||[]).length,0),0);
    return `
    <button type="button" class="type-card" data-act="view:quickref">
      <span class="acc">考前过一遍</span>
      <div class="ic" style="background:rgba(62,233,255,.12);color:var(--cyan)">查</div>
      <h4>考前速查</h4>
      <div class="n">${(QUICKREF.chapters||[]).length}章，${n}条语法与易错点</div>
    </button>`;
  })();

  app.innerHTML = `
  <div class="view">
    <div class="wrap home-wrap">
      ${setHome({
        courseId:'cquiz',
        store, questions: QUESTIONS, saved: svIds.length ? sv : null, first: '开始第一套卷',
        tools: `<button data-act="start:random">随机20题</button>
          <button data-act="start:exam">模拟考试</button>
          <button data-act="view:quickref">考前速查</button>`,
        progress: `<span>${st.done ? '已练'+st.done+'/' : '共'}${QUESTIONS.length}题</span>
          ${st.done ? '<span>答对'+st.ok+'题</span>' : ''}
          ${st.wrong ? '<button data-act="view:wrong">错题'+st.wrong+'</button>' : ''}`
      })}

      <section class="block">
        <div class="sec-head">
          <div><h2>三套练习卷</h2></div>

        </div>
        <div class="rh-chapters">${setCards}</div>
      </section>

      <section class="block">
        <div class="sec-head">
          <div><h2>按题型练习</h2></div>
        </div>
        <div class="type-grid">${typeCards}</div>
      </section>

      <section class="block">
        <div class="sec-head">
          <div><h2>我的题库</h2></div>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <button class="btn sm ${needSync?'primary':''}" data-act="copySyncLink">${needSync?'同步到其它设备（有更新）':'同步到其它设备'}</button>
            <button class="btn sm ghost" data-act="transfer:export">导出记录</button>
            <button class="btn sm ghost" data-act="transfer:import">导入记录</button>
          </div>
        </div>
        ${needSync?'<p class="sync-dirty">有新进度，复制新链接后在另一台设备打开即可同步。</p>':''}
        <div class="mine-grid">
          <article class="card mine" data-act="view:wrong">
            <div class="big-ic" style="background:rgba(255,107,133,.12);color:var(--red)">✗</div>
            <div><h4>错题本</h4><p>答错的题自动收集，连续2次答对后自动移出</p></div>
            <div class="count">${st.wrong}</div>
          </article>
          <article class="card mine" data-act="view:fav">
            <div class="big-ic" style="background:rgba(255,196,107,.12);color:var(--amber)">★</div>
            <div><h4>收藏夹</h4><p>标记重点题，考前快速过一遍</p></div>
            <div class="count">${st.fav}</div>
          </article>
        </div>
      </section>

      <footer>
        <p>快捷键：<span class="kbd">Ctrl/Cmd+K</span> 搜索，<span class="kbd">1-4</span> / <span class="kbd">A-D</span> 选择，<span class="kbd">←</span> <span class="kbd">→</span> 切题，<span class="kbd">Enter</span> 下一题，<span class="kbd">F</span> 收藏</p>
        <p><a class="report-link" href="${esc(reportUrl('C语言期末刷题站', null))}" target="_blank" rel="noopener">题目报错 / 内容反馈</a></p>
        <p class="credit">woteteow和室友共同制作，AI辅助整理</p>
      </footer>
    </div>
  </div>`;
  markNav('home');
}

export { viewHome };
