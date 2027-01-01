import {launch} from './ui.js';
import {timeAgo} from './math/core/utils.js';

export function setHome({courseId, store, questions, saved, tools, progress, first}) {
  const next = questions.find(q => !store.progress[q.id]);
  const title = (saved ? saved.title : next?.setLabel || '本轮练习已完成').replace(/习题\s+(?=\d)/,'习题');
  const at = saved ? Math.min((saved.idx || 0) + 1, saved.ids.length) : 0;
  const exam = saved?.mode === 'exam';
  const ended = exam && saved.endAt <= Date.now();
  const summary = exam ? (ended ? '时间到了，查看本次答卷' :
    '已答'+saved.answered+'/'+saved.ids.length+'题，'+new Date(saved.endAt).toLocaleTimeString('zh-CN',{hour:'2-digit',minute:'2-digit'})+'交卷') : saved ? '第'+at+'/'+saved.ids.length+'题，'+timeAgo(saved.savedAt) :
    next ? '第'+next.num+'题　'+next.point[1] : '从错题本或复习安排里选一组题再试试。';
  const text = exam ? (ended ? '查看成绩' : '继续考试') : saved ? '继续答题' : !next ? '再练一轮' : next === questions[0] ? first : '继续练习';
  return launch({
    courseId,
    title, summary, tools, search:'data-act="openSearch"',
    progress: progress + (store.lastExam && !exam ? '<button data-act="result:last">上次答卷</button>' : ''),
    primary: `<button class="btn primary" data-act="${saved ? 'resume:saved' : 'resume'}"${saved ? ' data-resume' : ''}>${text}</button>`,
    discard: saved ? '<button class="btn sm ghost" data-act="discard:saved">放弃</button>' : ''
  });
}
