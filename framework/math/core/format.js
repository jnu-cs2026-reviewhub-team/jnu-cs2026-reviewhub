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

// 页面和导入检查使用相同的分隔符。正文中的 \$ 表示货币符号。
export function* formulas(str) {
  const re = /\\\$|\$\$([\s\S]+?)\$\$|\\\[([\s\S]+?)\\\]|\\\(([\s\S]+?)\\\)|\$((?:\\\$|[^$])+?)\$/g;
  for (const m of String(str ?? '').matchAll(re)) {
    if (m[0] === '\\$') continue;
    yield {source:m[1] ?? m[2] ?? m[3] ?? m[4], display:!!(m[1] || m[2]), start:m.index, end:m.index + m[0].length};
  }
}

// 搜索只排版题干开头，截断点不能落在公式内部。
export function shortStem(text, limit = 180) {
  if (text.length <= limit) return text;
  for (const {start,end} of formulas(text)) {
    if (start >= limit) break;
    if (end > limit) {
      limit = start < 8 ? end : start;
      break;
    }
  }
  return text.slice(0,limit) + (limit < text.length ? '…' : '');
}

function rich(s, {prose = false} = {}) {
  const str = String(s ?? '');
  const text = v => esc(v.replaceAll('\\$', '$'));
  let out = '', i = 0;
  for (const {source, display, start, end} of formulas(str)) {
    out += text(str.slice(i, start));
    const formula = tex(source, display);
    i = end;
    if (prose && !display && /[。，、？！；：]/.test(str[end])) {
      out += '<span class="rh-math-end">' + formula + str[end] + '</span>';
      i++;
    } else out += formula;
  }
  return out + text(str.slice(i));
}

function figures(paths, altText = '题目配图') {
  if (!paths) return '';
  return [paths].flat().map(src => {
    const label = src.match(/fig(\d+-\d+)/);
    const alt = label ? '图' + label[1] : altText;
    return `<figure class="qfig"><a href="${esc(src)}" target="_blank" rel="noopener" title="查看原图"><img src="${esc(src)}" alt="${alt}" loading="lazy"></a></figure>`;
  }).join('');
}

export function topicParagraph(s, format = rich) {
  return s.split(/(\x60[^\x60\n]+\x60)/g).map((part, i) =>
    i % 2 ? '<code>' + esc(part.slice(1,-1)) + '</code>' : format(part,{prose:true})).join('');
}

export {rich, spaceMatrixRows, figures};
