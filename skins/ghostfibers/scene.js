import {ReactDOM, React, GhostFibers, TargetCursor} from './assets/index-0ab64db6.js';
import {theme} from './theme.js';

export function mountScene(host, preview) {
  const root = ReactDOM.createRoot(host);
  const h = React.createElement;
  function draw(paused = false) {
    const mode = theme.modes[document.documentElement.dataset.theme];
    root.render(h(React.Fragment,null,
      preview ? null : h(TargetCursor,mode.cursor),
      h('div',{className:'page-bg','aria-hidden':true},
        h(GhostFibers,{...mode.fibers, preview, paused}),
        h('div',{className:'page-shade'}))));
  }
  return {draw, credit:theme.credit, destroy:()=>root.unmount()};
}
