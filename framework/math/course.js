import { createProgress } from './domain/progress.js';
import { createSession } from '../session.js';
import { isSelfAssess } from './core/judge.js';
import { createPoints } from './domain/points.js';
import { createExam } from './domain/exam.js';
import { createSync } from './domain/sync.js';
import { createFlow } from './domain/quiz-flow.js';
import { openProgress } from '../progress.js';
import { createBus } from './core/bus.js';
import { loadBank } from './bank.js';

export async function loadMath(base) {
  const [config, data, {default: QUICKREF}] = await Promise.all([
    import(new URL('config.js', base)), loadBank(base), import(new URL('data/ch-quickref.js', base))
  ]);
  const course = {
    config, data, QUICKREF,
    state: {view: 'home', session: null, lastResult: null},
    local: openProgress(config.SITE.id + '.v1', {theme: null}),
    events: createBus()
  };
  course.progress = createProgress(course);
  course.session = createSession(course,isSelfAssess);
  course.points = createPoints(course);
  course.exam = createExam(course);
  course.sync = createSync(course);
  course.flow = createFlow(course);
  return course;
}
