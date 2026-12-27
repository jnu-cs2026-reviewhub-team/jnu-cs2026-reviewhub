/* 站内纠错链接：预填站点、题目 ID 与当前页面地址，直接打开仓库 GitHub Issue。 */
const REPO_URL = 'https://github.com/jnu-cs2026-reviewhub-team/jnu-cs2026-reviewhub';

function reportUrl(site, q) {
  const id = q && q.id ? q.id : '';
  const title = '[题目纠错] ' + (site || '复习资料') + (id ? ' · ' + id : '');
  const page = (typeof location !== 'undefined' ? location.href.split('#')[0] : '');
  const lines = [
    '站点：' + (site || ''),
    id ? ('题目 ID：' + id) : '',
    page ? ('页面：' + page) : '',
    q && q.num ? ('位置：' + (q.setLabel || '') + ' 第' + q.num + '题') : '',
    '',
    '问题描述（题面 / 答案 / 解析哪里不对）：',
    ''
  ].filter((x, i) => x || i >= 4);
  return REPO_URL + '/issues/new?title=' + encodeURIComponent(title) + '&body=' + encodeURIComponent(lines.join('\n'));
}

export { reportUrl };
