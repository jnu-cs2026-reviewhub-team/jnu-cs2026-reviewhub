/* 纯函数工具：无副作用、不碰 DOM。 */
function esc(s){
  return String(s==null?'':s)
    .replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')
    .replace(/"/g,'&quot;');
}
function pad(n){return String(n).padStart(2,'0')}
function mmss(sec){
  sec = Math.max(0, Math.floor(sec));
  const m = Math.floor(sec/60), s = sec%60;
  return pad(m)+':'+pad(s);
}
function timeAgo(ts){
  if(!ts) return '';
  const d = Math.max(0, Date.now() - ts);
  if(d < 60*1000) return '刚刚';
  if(d < 3600*1000) return Math.floor(d/60000) + '分钟前';
  if(d < 86400*1000) return Math.floor(d/3600000) + '小时前';
  return Math.floor(d/86400000) + '天前';
}
function shuffle(arr){
  const a = arr.slice();
  for(let i=a.length-1;i>0;i--){
    const j = Math.floor(Math.random()*(i+1));
    [a[i],a[j]] = [a[j],a[i]];
  }
  return a;
}

function reportUrl(site, q) {
  const repo = 'https://github.com/jnu-cs2026-reviewhub-team/jnu-cs2026-reviewhub';
  const id = q && q.id ? q.id : '';
  const title = '[题目纠错] ' + (site || 'C语言刷题站') + (id ? ' · ' + id : '');
  const page = (typeof location !== 'undefined' ? location.href.split('#')[0] : '');
  const body = ['站点：' + (site || ''), id ? ('题目 ID：' + id) : '', page ? ('页面：' + page) : '', '', '问题描述（题面 / 答案 / 解析哪里不对）：', ''].join('\n');
  return repo + '/issues/new?title=' + encodeURIComponent(title) + '&body=' + encodeURIComponent(body);
}

export { esc, pad, mmss, timeAgo, shuffle, reportUrl };
