/* 判题层：答案归一化与判对错。所有题型口径都在这里，改判分规则只改这个文件。 */
const SYMBOL_FIX = {
  '≠':'!=', '≥':'>=', '≤':'<=', '＝':'=', '＊':'*', '＋':'+', '－':'-', '—':'-', '–':'-',
  '％':'%', '＆':'&', '｜':'|', '！':'!', '／':'/', '＼':'\\', '＜':'<', '＞':'>', '～':'~',
  '“':'\"', '”':'\"', '‘':"'", '’':"'"
};
function fixSymbols(str){
  return String(str==null?'':str).replace(/[≠≥≤＝＊＋－—–％＆｜！／＼＜＞～“”‘’]/g, c=>SYMBOL_FIX[c]||c);
}
function normAns(s){
  // 比较C记号，保留引号中的空格、变量名大小写以及++和+ +的区别。
  const code = fixSymbols(s).replace(/（/g,'(').replace(/）/g,')')
    .replace(/，/g,',').replace(/；/g,';').trim().replace(/;$/, '');
  const tokens = code.match(/"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|[a-zA-Z_]\w*|\d+(?:\.\d*)?f?|\+\+|--|&&|\|\||[!=<>+*/%-]=|->|\S/g) || [];
  while(tokens[0] === '(' && tokens.at(-1) === ')'){
    let depth = 0;
    const end = tokens.findIndex(t => {
      if(t === '(') depth++;
      if(t === ')') depth--;
      return depth === 0;
    });
    if(end !== tokens.length - 1) break;
    tokens.pop();
    tokens.shift();
  }
  return tokens.join(' ');
}
/* 输出保留大小写和行数，忽略行末空格和最后的换行。 */
function normOutput(s){
  return fixSymbols(s).replace(/，/g,',').trim()
    .replace(/\r\n?/g,'\n')
    .split('\n')
    .map(line=>line.replace(/[ \t\u3000]+/g,' ').trim())
    .join('\n');
}
function judgeCodefill(q, vals){
  const arr = Array.isArray(vals) ? vals : [];
  const parts = (q.blanks || []).map((b,i)=> b.a.some(a=>normAns(a)===normAns(arr[i]||'')));
  return {ok: parts.length > 0 && parts.every(Boolean), parts};
}
function isRight(q, val){
  if(q.type==='choice') return val === q.ans;
  if(q.type==='tf') return q.ans ? ['1', 1, true].includes(val) : ['0', 0, false].includes(val);
  if(q.type==='fill') return q.ans.some(a=>normAns(a)===normAns(val));
  if(q.type==='output') return q.ans.some(a=>normOutput(a)===normOutput(val));
  if(q.type==='codefill') return judgeCodefill(q, val).ok;
  return false;
}
function fmtAns(q){
  if(q.type==='choice') return q.ans;
  if(q.type==='tf') return q.ans ? '正确（对）' : '错误（错）';
  if(q.type==='fill') return q.ans[0];
  if(q.type==='output') return q.ans[0];
  if(q.type==='codefill') return null;
  return '';
}

export { SYMBOL_FIX, fixSymbols, normAns, normOutput, judgeCodefill, isRight, fmtAns };
