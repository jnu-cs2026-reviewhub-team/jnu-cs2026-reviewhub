// 课程页只负责背景。偏好、按钮和预览由skin-loader统一管理。
(() => {
  const root = document.documentElement;
  const preview = root.dataset.sitePreview === 'on';
  let fibers, mount, loading, paused = false;

  function update() {
    if (root.dataset.siteSkin !== 'ghostfibers') {
      fibers?.destroy();
      fibers = null;
      delete root.dataset.siteFibers;
      return;
    }
    if (fibers) {
      fibers.setMode(root.dataset.theme);
      return;
    }
    if (!mount) {
      if (loading) return;
      loading = import('./ghost-fibers.js').then(({mountFibers}) => {
        mount = mountFibers;
        update();
      }).catch(() => { loading = null; });
      return;
    }
    fibers = mount(document.body, {mode:root.dataset.theme, preview});
    if (fibers) {
      root.dataset.siteFibers = 'on';
      if (paused) fibers.pause();
    }
  }

  window.addEventListener('reviewhub:appearance', update);
  window.addEventListener('reviewhub:pause', () => { paused = true; fibers?.pause(); });
  window.addEventListener('reviewhub:resume', () => { paused = false; fibers?.resume(); });
  if (window.requestIdleCallback) requestIdleCallback(update,{timeout:1000});
  else setTimeout(update,60);
})();
