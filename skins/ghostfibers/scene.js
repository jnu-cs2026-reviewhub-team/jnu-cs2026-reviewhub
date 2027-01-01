import {ReactDOM, React, GhostFibers, TargetCursor} from './assets/index-0ab64db6.js';
import {theme} from './theme.js';

// 默认框住整张课程卡。展开详情后，进入课程和课程文件各自吸附。
const targetSelector = '.cursor-target, .show-details .card-act a';

export function mountScene(host, preview) {
  const root = ReactDOM.createRoot(host);
  const h = React.createElement;
  function draw(paused = false) {
    const mode = theme.modes[document.documentElement.dataset.theme];
    root.render(h(React.Fragment,null,
      preview ? null : h(TargetCursor,{...mode.cursor, targetSelector}),
      h('div',{className:'page-bg','aria-hidden':true},
        h(GhostFibers,{...mode.fibers, preview, paused}),
        h('div',{className:'page-shade'}))));
  }
  return {draw, credit:theme.credit, destroy:()=>root.unmount()};
}
