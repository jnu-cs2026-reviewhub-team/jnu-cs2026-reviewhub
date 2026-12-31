/* 浏览器端 C 语言评测 Worker（TCC WebAssembly，本地 vendor，无外部 CDN）。
 * 仅在主页面未检测到同源 gcc 评测服务时启用，结果与 server.py 的 /api/judge 同构。
 * 引擎：tinyc-web (LGPL-2.1-or-later)，见 oj/vendor/tinyc/THIRD_PARTY_NOTICES.md。
 */
import { createCompiler, evaluate } from './engine.mjs';

self.onmessage = async ({ data }) => {
  if (data.type !== 'judge') return;
  try {
    const result = await evaluate(await createCompiler(), data);
    self.postMessage({ type: 'done', result });
  } catch (error) {
    self.postMessage({ type: 'done', result: {ok:false, error: error.message} });
  }
};
