// 导航与各科只挂一份预览。教学班、计时和作答仍留在原页面。
export function openAppearance({active, apply, setMode, preview, pause, resume, trigger}) {
  const root = document.documentElement;
  const {list} = window.REVIEWHUB_SKINS;
  const dialog = document.createElement('dialog');
  dialog.id = 'rh-skin-overlay';
  dialog.setAttribute('aria-label','主题');
  dialog.innerHTML = `
    <div class="appearance-head">
      <strong>主题</strong>
      <div class="appearance-modes">
        <button class="rh-mode" data-mode="light">浅色</button>
        <button class="rh-mode" data-mode="dark">深色</button>
      </div>
      <button class="rh-close" aria-label="关闭主题面板" autofocus>关闭</button>
    </div>
    <div class="appearance-choices">${Object.entries(list).map(([key,skin]) => `
      <button type="button" class="rh-card" data-skin="${key}">
        <i aria-hidden="true"></i>${skin.name}
      </button>`).join('')}
    </div>
    <div class="rh-live"><iframe title="主题预览" tabindex="-1" inert></iframe></div>`;
  const frame = dialog.querySelector('iframe');
  const area = frame.parentElement;
  const size = new ResizeObserver(() => {
    const width = innerWidth <= 650 ? innerWidth : 1120;
    const scale = area.clientWidth / width;
    if (scale === 0) return;
    frame.style.width = width+'px';
    frame.style.height = Math.ceil(area.clientHeight/scale)+'px';
    frame.style.transform = 'scale('+scale+')';
  });
  function refresh() {
    const theme = root.dataset.theme;
    const skin = active();
    for (const btn of dialog.querySelectorAll('button[data-skin],button[data-mode]')) {
      const on = btn.dataset.mode === theme || btn.dataset.skin === skin;
      btn.setAttribute('aria-pressed', String(on));
    }
    const url = preview(skin, theme);
    if (url === frame.getAttribute('src')) return;
    frame.title = list[skin].name+'预览';
    frame.setAttribute('src',url);
  }
  dialog.addEventListener('click', e => {
    if (e.target === dialog) {
      const r = dialog.getBoundingClientRect();
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) dialog.close();
    }
    const btn = e.target.closest('button');
    if (!btn) return;
    if (btn.dataset.mode) setMode(btn.dataset.mode);
    else if (btn.dataset.skin) apply(btn.dataset.skin,true);
    else dialog.close();
  });
  dialog.addEventListener('keydown',e=>e.stopPropagation());
  dialog.addEventListener('close', () => {
    size.disconnect();
    dialog.remove();
    trigger()?.setAttribute('aria-expanded','false');
    resume();
  },{once:true});
  pause();
  trigger()?.setAttribute('aria-expanded','true');
  document.body.append(dialog);
  dialog.showModal();
  size.observe(area);
  refresh();
  return {refresh,close:()=>dialog.close()};
}
