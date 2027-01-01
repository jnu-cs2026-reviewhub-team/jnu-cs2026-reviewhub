import {normalize, partLabels} from '../../search.js';
export {keywordFilter} from '../../search.js';

// 首次打开搜索时题库已加载，直接索引完整题干、选项和推导。
export function searchIndex(questions) {
  return questions.map(q => ({
    id: q.id,
    y: q.type,
    text: normalize([q.id, q.sourceLabel, q.setLabel, ...q.point, q.q, ...q.opts, q.exp, q.ans,
      ...partLabels(q)].join('|'))
  }));
}
