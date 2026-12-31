

export function createRouter(course) {
  const {state} = course;
  const { viewHome } = course.home;
  const { renderQuiz } = course.quiz;
  const { viewResult } = course.result;
  const { viewList } = course.list;
  const { viewExam } = course.examView;
  const { viewQuickRef } = course.quickref;

  /* 视图路由：按 state.view 决定渲染哪个页面。所有界面刷新都从这里进出。 */

  function rerender() {
    if (state.view === 'quiz' && state.session) renderQuiz();
    else if (state.view === 'result') viewResult();
    else if (state.view === 'wrong' || state.view === 'fav') viewList(state.view);
    else if (state.view === 'exam') viewExam();
    else if (state.view === 'quickref') viewQuickRef();
    else viewHome();
  }

  return {rerender};
}
