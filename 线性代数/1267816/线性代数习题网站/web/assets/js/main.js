/* 应用入口：装配依赖、接事件、启动。这里是唯一把domain和ui接起来的地方。 */
import { SITE } from './config.js';
import { store, persist } from './core/store.js';
import { on } from './core/bus.js';
import { toast, setTimerText, scrollToFeedback, syncThemeBtn } from './core/dom.js';
import { state } from './core/state.js';
import { viewHome } from './ui/home.js';
import { viewResult } from './ui/result.js';
import { rerender } from './ui/router.js';
import { finishExam } from './domain/quiz-flow.js';
import { mergeProgress, decodeSyncCode, syncSignature } from './domain/sync.js';
import { bindEvents } from './actions.js';
import { initFitMath } from './core/fitmath.js';
import { ensureKatex } from './core/katex-loader.js';
import { ensureExamData, hasObjectiveRecords } from './data/index.js';

/* 领域事件 -> 视图动作。domain只广播，DOM细节全部在这里收口。 */
on('render', rerender);
on('result', note => viewResult(note));
on('exam:timeout', () => finishExam(true));
on('toast', msg => toast(msg));
on('tick', p => setTimerText(p.text, p.warn));
on('feedback', scrollToFeedback);

const THEME_KEY = SITE.themeKey || (SITE.id + '.theme');
function savedTheme() {
  try {
    const t = localStorage.getItem(THEME_KEY);
    if (t === 'light' || t === 'dark') return t;
  } catch (e) {}
  return null;
}
function resolveTheme() {
  const saved = savedTheme();
  if (saved) return saved;
  if (store.theme === 'light' || store.theme === 'dark') return store.theme;
  return (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) ? 'dark' : 'light';
}
function applyTheme() {
  document.documentElement.dataset.theme = resolveTheme();
  syncThemeBtn();
}
applyTheme();
window.addEventListener('storage', e => {
  if (e.key === THEME_KEY) applyTheme();
});
if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').addEventListener) {
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
    if (!savedTheme()) applyTheme();
  });
}

function applySyncFromHash() {
  const m = (location.hash || '').match(/sync=([^&]+)/);
  if (!m) return 0;
  let n = 0;
  try {
    n = mergeProgress(decodeSyncCode(m[1]));
    store.lastSyncSig = syncSignature();
    persist();
  } catch (e) {
    history.replaceState(null, '', location.pathname + location.search);
    setTimeout(() => toast(e && e.message ? e.message : '同步链接无效'), 600);
    return 0;
  }
  history.replaceState(null, '', location.pathname + location.search);
  if (n) viewHome();
  setTimeout(() => toast(n ? ('已同步' + n + '题记录') : '记录已是最新'), 600);
  return n;
}

function warmBackground() {
  /* 首屏渲染后再空闲加载公式库与客观题库，避免阻塞首屏；点击时若尚未就绪会等待加载完成 */
  const warm = () => {
    ensureKatex().then(() => {
      if (state.view === 'quickref' || state.view === 'wrong' || state.view === 'fav' ||
          state.view === 'exam' || state.view === 'result' || (state.view === 'quiz' && state.session)) {
        rerender();
      }
    }).catch(() => {});
    ensureExamData().catch(() => {});
  };
  if ('requestIdleCallback' in window) requestIdleCallback(warm, {timeout: 900});
  else setTimeout(warm, 80);
}

bindEvents();
(async function boot() {
  /* 本机已有客观题记录或同步链接时，先补齐客观题库再渲染，保证统计与同步解析准确；其余首屏不等待 */
  const needObj = hasObjectiveRecords(store) || /sync=/.test(location.hash || '');
  if (needObj) {
    try { await ensureExamData(); } catch (e) {}
  }
  applySyncFromHash();
  viewHome();
  initFitMath();
  warmBackground();
})();
