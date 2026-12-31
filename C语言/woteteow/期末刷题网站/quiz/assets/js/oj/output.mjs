// 与本地GCC评测一致，保留行首空格，忽略每行末尾的空格和制表符。
export function cleanOutput(text){
  return String(text ?? '').replace(/\r\n?/g, '\n').replace(/\n+$/, '')
    .split('\n').map(line => line.replace(/[ \t]+$/, '')).join('\n');
}
