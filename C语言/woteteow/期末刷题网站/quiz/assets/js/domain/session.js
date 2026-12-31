import {createSession} from '../../../../../../../framework/session.js';
import {state} from '../core/state.js';
import {store, persist} from '../core/store.js';
import {QMAP} from '../data/index.js';
import {emit} from '../core/bus.js';

export const {seedAnswers, makeSession, startSession, sessionElapsed, answeredCount, hasInput,
  persistSession, clearSession, resumeSaved, savedForSet, curQ, startTimer, stopTimer, reviewLastExam} =
  createSession({state, local:{store,persist}, data:{QMAP}, events:{emit}});
