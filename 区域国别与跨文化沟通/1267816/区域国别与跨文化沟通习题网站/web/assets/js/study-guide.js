import {STUDY as source} from './study.js';

// 重新导入学习资料后，保留已核实的订正。只改笔记和自测卡，保留教材原文。
// https://www150.statcan.gc.ca/n1/pub/11-402-x/2012000/chap/geo/geo-eng.htm
// https://www.mfa.gov.cn/web/gjhdq_676201/gjhdqzz_681964/lhg_683094/jbqk_683096/200812/t20081224_9388211.shtml
// https://eng.sectsco.org/20241016/1573904.html
// https://eng.sectsco.org/20261009/2548754.html
// https://www.undp.org/pacific/tcap/tcap
// https://www.nma.gov.au/defining-moments/resources/mabo-decision
const edits = [
  ['Canada面积', 'Canada总面积'],
  ['五国都参加SCO，只有部分参加CIS。', '中亚五国中，土库曼斯坦曾以嘉宾身份参加上合组织会议，其余四国是成员。'],
  ['五国都参加SCO；只有Kazakhstan、Kyrgyzstan、Tajikistan是CIS成员，并非五国全是CIS成员。', '学习通选择题的participate in指参与活动。土库曼斯坦曾应邀参加上合组织会议。哈萨克斯坦、吉尔吉斯斯坦、塔吉克斯坦和乌兹别克斯坦才是中亚同时属于SCO和CIS的四个正式成员。'],
  ['五国都参加SCO，但不是都参加CIS。', '参加上合组织活动和拥有正式成员资格是两回事。'],
  ['五国都参加哪个组织？是否都参加CIS？', '中亚五国都曾参与上合组织活动，为什么不能说五国都是SCO和CIS的正式成员？'],
  ['都参加SCO；只有Kazakhstan、Kyrgyzstan、Tajikistan参加CIS。', '土库曼斯坦曾作为嘉宾出席上合组织会议。其余四国包括乌兹别克斯坦在内，才同时是这两个组织的正式成员。'],
  ['最高土地略高于海平面两米', '平均海拔不足两米'],
  ['1769 James Cook', '1770年James Cook'],
  ['1769 Captain James Cook', '1770年Captain James Cook']
];

const correct = text => edits.reduce((s, [from, to]) => s.replace(from, to), text);
const blocks = list => list.map(b => b.t === 'ul' ? {...b, items: b.items.map(correct)} : b);
const units = source.units.map(u => {
  if (![3, 5, 9].includes(u.id)) return u;
  const groups = u.questbank.groups.map(g => ({...g, blocks: blocks(g.blocks)}));
  const cards = u.cards.map(card => ({...card, q: correct(card.q), a: correct(card.a)}));
  return {...u, framework: blocks(u.framework), questbank: {...u.questbank, groups}, cards};
});
export const STUDY = {...source, units};
