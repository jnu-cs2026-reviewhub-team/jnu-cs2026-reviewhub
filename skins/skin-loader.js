// 在样式加载前读偏好。导航、课程、上机页使用同一对按钮。
(() => {
  const {defaultSkin, storageKey, list} = window.REVIEWHUB_SKINS;
  const modeKey = 'reviewhub.nav.theme';
  const root = document.documentElement;
  const script = document.currentScript;
  const params = new URLSearchParams(location.search);
  const home = script.hasAttribute('data-home');
  const preview = params.get('preview') === '1';
  const system = matchMedia('(prefers-color-scheme: dark)');
  const isMode = key => key === 'light' || key === 'dark';
  const isSkin = key => Object.hasOwn(list,key);
  const palette = home && document.getElementById('nav-skin');
  let switcher, trigger, overlay;
  let override = isSkin(params.get('skin')) ? params.get('skin') : null;

  function read(key) {
    try { return localStorage.getItem(key); } catch { return null; }
  }

  function write(key, value) {
    if (preview) return;
    try { localStorage.setItem(key,value); } catch {}
  }

  function initialMode() {
    if (preview && isMode(params.get('theme'))) return params.get('theme');
    const saved = read(modeKey);
    if (isMode(saved)) return saved;
    const legacy = script.dataset.legacy;
    if (legacy) {
      try {
        const old = JSON.parse(read(legacy))?.theme;
        if (isMode(old) && (legacy !== 'cquiz.v1' || old === 'light')) return old;
      } catch {}
    }
    return system.matches ? 'dark' : 'light';
  }

  function active() {
    return home ? root.dataset.skin : root.dataset.siteSkin;
  }

  const icons = {
    dark: '<path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5a8.5 8.5 0 1 0 10.7 10.7Z"/>',
    light: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>'
  };
  const next = () => root.dataset.theme === 'dark' ? 'light' : 'dark';

  function label() {
    const mode = next();
    const name = mode === 'dark' ? '深色' : '浅色';
    switcher.title = '切换到' + name + '模式';
    switcher.setAttribute('aria-label',switcher.title);
    switcher.dataset.cursorLabel = name;
    switcher.innerHTML = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${icons[mode]}</svg>`;
  }

  function refresh() {
    overlay?.refresh();
    window.dispatchEvent(new Event('reviewhub:appearance'));
  }

  function setMode(mode, persist = true) {
    if (persist) write(modeKey,mode);
    if (root.dataset.theme === mode) return;
    root.dataset.theme = mode;
    if (switcher) label();
    refresh();
  }

  function apply(skin, persist = false) {
    if (persist) {
      if (override) {
        const url = new URL(location.href);
        url.searchParams.delete('skin');
        history.replaceState(null,'',url);
        override = null;
      }
      write(storageKey,skin);
    }
    if (active() === skin) return;
    if (home) {
      root.dataset.skin = skin;
      palette.href = new URL(list[skin].home,script.src);
    } else {
      root.dataset.siteSkin = skin;
    }
    refresh();
  }

  function restore() {
    setMode(initialMode(),false);
    const saved = override || read(storageKey) || read('reviewhub.site.skin');
    apply(isSkin(saved) ? saved : defaultSkin);
  }

  function previewURL(skin, theme) {
    const url = new URL(location.pathname,location.href);
    for (const key of ['course','class']) if (params.has(key)) url.searchParams.set(key,params.get(key));
    const group = document.getElementById('class');
    if (group) url.searchParams.set('class',group.value);
    url.searchParams.set('preview','1');
    url.searchParams.set('theme',theme);
    url.searchParams.set('skin',skin);
    return url.href;
  }

  async function open() {
    const {openAppearance} = await import('./appearance.js');
    if (overlay) return;
    overlay = openAppearance({
      active, apply, setMode, preview:previewURL, trigger:()=>trigger,
      pause() { window.dispatchEvent(new Event('reviewhub:pause')); },
      resume() {
        overlay = null;
        window.dispatchEvent(new Event('reviewhub:resume'));
        trigger.focus({preventScroll:true});
      }
    });
  }

  function mount() {
    const host = document.querySelector(home ? '.top-act' : '.topbar-in');
    const actions = document.createElement('div');
    actions.className = 'rh-appearance';
    actions.innerHTML = `<button type="button" class="theme-toggle cursor-target" id="themeBtn" data-act="theme"></button>
      <button type="button" class="skin-toggle cursor-target" id="${home?'reviewhub-skin-btn':'rh-site-theme-btn'}" title="选择网站主题" aria-haspopup="dialog" aria-expanded="false" data-cursor-label="主题">主题</button>`;
    switcher = actions.firstElementChild;
    trigger = actions.lastElementChild;
    label();
    switcher.onclick = e => { e.stopPropagation(); setMode(next()); };
    trigger.onclick = open;
    if (home) host.prepend(actions);
    else host.append(actions);
  }

  if (!home) root.dataset.siteTheme = 'on';
  if (preview) root.dataset.sitePreview = 'on';
  restore();
  if (!preview) {
    document.addEventListener('DOMContentLoaded',mount,{once:true});
    window.addEventListener('pageshow',e => { if (e.persisted) restore(); });
    window.addEventListener('storage',e => { if (e.key === modeKey || e.key === storageKey || e.key === null) restore(); });
    system.addEventListener('change',() => { if (!read(modeKey)) setMode(initialMode(),false); });
  }
})();
