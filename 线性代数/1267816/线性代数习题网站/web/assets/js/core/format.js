/* 显示钩子：普通文本转义，公式交给本地KaTeX渲染。
   支持$...$、$$...$$、\(...\)、\[...\]；渲染失败时回退为转义文本。 */
import { esc } from './utils.js';

/* 矩阵与分段函数里出现分式时，KaTeX 默认 1.2em 基线间距会让相邻行的分子分母粘在一起；
   渲染前给矩阵/cases 的 row 补上行距（含 \dfrac 用 6pt，其余分式 4pt），已有更小行距也一并抬高。 */
const MATRIX_RE = /\\begin\{(pmatrix|bmatrix|Bmatrix|vmatrix|Vmatrix|matrix|smallmatrix|cases)\}([\s\S]*?)\\end\{\1\}/g;
function spaceMatrixRows(src) {
  return String(src == null ? '' : src).replace(MATRIX_RE, (whole, env, body) => {
    if (!/\\(?:d|t)?frac\b/.test(body)) return whole;
    if (/\\begin\{[a-zA-Z*]+\}/.test(body)) return whole; /* 嵌套环境交给外层处理，避免误改内层 */
    const hasDfrac = /\\dfrac\b/.test(body);
    const gap = hasDfrac ? '6pt' : '4pt';
    let spaced = body.replace(/\\\\(?!\s*\[)/g, '\\\\[' + gap + ']');
    if (hasDfrac) {
      spaced = spaced.replace(/\\\\\[\s*([0-9.]+)\s*pt\s*\]/g, (mm, num) =>
        Number(num) < 6 ? '\\\\[6pt]' : mm);
    }
    return '\\begin{' + env + '}' + spaced + '\\end{' + env + '}';
  });
}

function tex(src, display) {
  const source = spaceMatrixRows(src);
  if (!window.katex || !window.katex.renderToString) {
    return esc(display ? '$$' + source + '$$' : '$' + source + '$');
  }
  try {
    return window.katex.renderToString(source, {
      displayMode: display,
      throwOnError: false,
      strict: 'ignore',
      trust: false,
      output: 'html'
    });
  } catch (e) {
    return esc(src);
  }
}

function rich(s) {
  const str = String(s == null ? '' : s);
  const re = /\$\$([\s\S]+?)\$\$|\\\[([\s\S]+?)\\\]|\\\(([\s\S]+?)\\\)|\$([^$]+?)\$/g;
  let out = '';
  let i = 0;
  let m;
  while ((m = re.exec(str))) {
    out += esc(str.slice(i, m.index));
    if (m[1] != null) out += tex(m[1], true);
    else if (m[2] != null) out += tex(m[2], true);
    else if (m[3] != null) out += tex(m[3], false);
    else out += tex(m[4], false);
    i = re.lastIndex;
  }
  out += esc(str.slice(i));
  return out;
}

export {rich, spaceMatrixRows};
