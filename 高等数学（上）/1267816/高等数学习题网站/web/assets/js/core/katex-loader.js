/* 本地 KaTeX 按需加载：首页无公式时不阻塞首屏，进入题目/速查/搜索时再加载；
   路径相对本模块解析，静态离线可用。 */
let promise = null;

function ensureKatex() {
  if (window.katex && typeof window.katex.renderToString === 'function') return Promise.resolve(window.katex);
  if (promise) return promise;
  promise = new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = new URL('../../vendor/katex/katex.min.js', import.meta.url).href;
    s.async = true;
    s.onload = () => {
      if (window.katex && typeof window.katex.renderToString === 'function') resolve(window.katex);
      else { promise = null; reject(new Error('KaTeX 未初始化')); }
    };
    s.onerror = () => { promise = null; reject(new Error('KaTeX 加载失败')); };
    document.head.appendChild(s);
  });
  return promise;
}

export { ensureKatex };
