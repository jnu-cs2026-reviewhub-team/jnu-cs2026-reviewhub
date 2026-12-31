// 草稿里只给单个数值默认开启自动判分。其他写法由编题人决定。
export function markSelfFill(block) {
  if (!block.includes("type: 'fill'") || block.includes('auto:')) return block;
  const ans = block.match(/ans: (?:String\.raw`|')([^`']+)[`']/)?.[1].replace(/\$/g, '').trim();
  if (/^[+-]?\d+(?:[./]\d+)?$/.test(ans)) return block;
  return block.replace("type: 'fill',", "type: 'fill',\n      auto: false,");
}
