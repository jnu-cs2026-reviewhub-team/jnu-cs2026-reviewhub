import { createHome } from './ui/home.js';
import { createExamView } from './ui/exam.js';
import { createList } from './ui/list.js';
import { createQuiz } from './ui/quiz.js';
import { createResult } from './ui/result.js';
import { createObjquick } from './ui/objquick.js';
import { createSearch } from './ui/search.js';
import { createModal } from './ui/modal.js';
import { createQuickref } from './ui/quickref.js';
import { createRouter } from './ui/router.js';
import { createActions } from './actions.js';

export function createViews(course) {
  course.home = createHome(course);
  course.examView = createExamView(course);
  course.list = createList(course);
  course.quiz = createQuiz(course);
  course.result = createResult(course);
  course.objquick = createObjquick(course);
  course.search = createSearch(course);
  course.modal = createModal(course);
  course.quickref = createQuickref(course);
  course.router = createRouter(course);
  course.actions = createActions(course);
  return course;
}
