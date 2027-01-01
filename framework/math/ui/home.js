import { chapterRow } from '../../ui.js';
import { setHome } from '../../set-home.js';
import { esc } from '../core/utils.js';
import { markNav } from './nav.js';
import { app } from '../core/dom.js';
import { reportUrl } from '../core/report.js';

export function createHome(course) {
  const {state} = course;
  const { store } = course.local;
  const { SETS, QMAP, QUESTIONS } = course.data;
  const { SITE, RANDOM_COUNT } = course.config;
  const { stats, quickStats, setStats } = course.progress;
  const { savedForSet, stopTimer } = course.session;
  const { syncSignature } = course.sync;

  /* 首页视图：题库总览、章节/套卷卡片、模拟考试入口、我的数据。 */

  function viewHome() {
    stopTimer();
    state.session = null;
    state.view = 'home';
    const st = stats();
    const qs = quickStats();
    const sv = store.paper || store.session;
    const svIds = (sv && Array.isArray(sv.ids)) ? sv.ids.filter(id => QMAP[id]) : [];
    const needSync = !!st.done && store.lastSyncSig !== syncSignature();
    const setCards = SETS.map(s => {
      const ss = setStats(s);
      const svs = savedForSet(s.no, s.ids);
      const resumeIdx = svs ? Math.min((svs.idx || 0) + 1, svs.ids.length) : 0;
      return chapterRow({
        title: s.name.replace(/习题\s+(?=\d)/, '习题'),
        done: ss.done, total: s.total,
        note: resumeIdx ? '接着做第' + resumeIdx + '题' : '',
        subtitle: ss.done ? '得分' + ss.score + '/' + ss.maxScore : '',
        act: `data-act="start:set" data-set="${s.no}"`
      });
    }).join('');

    app.innerHTML = `
    <div class="view">
      <div class="wrap home-wrap">
        ${setHome({
          courseId:SITE.id,
          store, questions: QUESTIONS, saved: svIds.length ? sv : null, first: '开始第一章',
          tools: `<button data-act="openObjQuick">客观题快刷</button>
            <button data-act="view:quickref">考前速查</button>
            <button data-act="start:random">随机${RANDOM_COUNT}题</button>`,
          progress: `<span>课后题${st.done ? st.done+'/' : ''}${QUESTIONS.length}题</span>
            <span>快刷${qs.done ? qs.done+'/' : ''}${qs.total}题</span>
            ${st.wrong ? '<button data-act="view:wrong">错题'+st.wrong+'</button>' : ''}`
        })}

        <section class="block block-sets">
          <div class="sec-head">
            <div><h2>${esc(SITE.setsTitle)}</h2></div>
          </div>
          <div class="rh-chapters">${setCards}</div>
        </section>

        <section class="block block-mine">
          <div class="sec-head">
            <div><h2>我的题库</h2></div>
            <div style="display:flex;gap:8px;flex-wrap:wrap">
              <button class="btn sm ${needSync ? 'primary' : ''}" data-act="copySyncLink">${needSync ? '同步到其它设备（有更新）' : '同步到其它设备'}</button>
              <button class="btn sm ghost" data-act="transfer:export">导出记录</button>
              <button class="btn sm ghost" data-act="transfer:import">导入记录</button>
            </div>
          </div>
          <p class="sync-note"><span class="i">i</span>同步只带当前进度，换到另一台设备后再点一次即可更新</p>
          ${needSync ? '<p class="sync-dirty"><span class="dot"></span>有新的作答，点「同步到其它设备」更新链接</p>' : ''}
          <div class="mine-grid">
            <button type="button" class="card mine" data-act="view:wrong">
              <div class="big-ic" style="background:rgba(255,107,133,.12);color:var(--red)">✗</div>
              <div><h4>错题本</h4><p>没答对和部分答对的题会收进这里，连续2次独立答对后移出</p></div>
              <div class="count">${st.wrong}</div>
            </button>
            <button type="button" class="card mine" data-act="view:fav">
              <div class="big-ic" style="background:rgba(255,196,107,.12);color:var(--amber)">★</div>
              <div><h4>收藏夹</h4><p>标记重点题，考前快速过一遍</p></div>
              <div class="count">${st.fav}</div>
            </button>
          </div>
        </section>

        <footer>
          <p>快捷键：<span class="kbd">Ctrl/Cmd+K</span> 搜索，<span class="kbd">1-4</span> / <span class="kbd">A-D</span> 选择，<span class="kbd">←</span> <span class="kbd">→</span> 切题，<span class="kbd">Enter</span> 下一题，<span class="kbd">F</span> 收藏</p>
          <p><a class="report-link" href="${esc(reportUrl(SITE.title, null))}" target="_blank" rel="noopener">题目报错 / 内容反馈</a></p>
          <p class="credit">${esc(SITE.footerCredit)}</p>
        </footer>
      </div>
    </div>`;
    markNav('home');
  }

  return {viewHome};
}
