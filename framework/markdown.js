import {spaceMatrixRows} from './math/core/format.js';

// 在Markdown解析转义、星号和下划线前取出公式，代码块仍由Markdown处理。
export function noteRenderer(markdownIt, katex, check = false) {
  const md = markdownIt({html:false});
  const tex = (tokens,i) => katex.renderToString(spaceMatrixRows(tokens[i].content), {
    displayMode:tokens[i].type === 'math_block', throwOnError:check, strict:'ignore', trust:false, output:'html'
  });
  md.renderer.rules.math_inline = tex;
  md.renderer.rules.math_block = tex;
  md.inline.ruler.before('escape','math_inline',(state,silent) => {
    const {src,pos} = state;
    if (src[pos] !== '$' && src[pos] !== '\\') return false;
    const open = src.slice(pos,pos+2);
    const close = ({'$$':'$$','\\(':'\\)','\\[':'\\]'})[open] || (src[pos]==='$' ? '$' : '');
    if (!close) return false;
    const begin = pos+close.length;
    let end = src.indexOf(close,begin);
    while (end >= 0 && src[end-1] === '\\') end = src.indexOf(close,end+1);
    if (end <= begin || end >= state.posMax) return false;
    if (!silent) {
      const token = state.push(close==='$$'||close==='\\]' ? 'math_block' : 'math_inline','math',0);
      token.content = src.slice(begin,end);
    }
    state.pos = end+close.length;
    return true;
  });
  md.block.ruler.before('fence','math_block',(state,start,end,silent) => {
    const line = n => state.src.slice(state.bMarks[n]+state.tShift[n],state.eMarks[n]).trim();
    const open = line(start);
    if (open !== '$$' && open !== '\\[') return false;
    const close = open === '$$' ? open : '\\]';
    let last = start+1;
    while (last < end && line(last) !== close) last++;
    if (last === end) return false;
    if (silent) return true;
    const token = state.push('math_block','math',0);
    token.content = state.getLines(start+1,last,state.blkIndent,false);
    state.line = last+1;
    return true;
  },{alt:['paragraph']});
  return md;
}
