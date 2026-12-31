/* 宽公式自适应：行间公式与超宽的行内公式在窄屏自动缩放；
   缩到保底仍放不下时保留横向滚动，并给出可滑动提示。 */
const MIN_SCALE = 0.68;
const MIN_INLINE = 0.62;
let rafId = 0;
let resizeTid = 0;

function removeHint(d) {
  const next = d.nextElementSibling;
  if (next && next.classList && next.classList.contains('katex-hint')) next.remove();
}

function fitOne(d) {
  const k = d.querySelector(':scope > .katex') || d.querySelector('.katex');
  if (!k) return;
  d.style.fontSize = '';
  const avail = d.clientWidth;
  if (avail <= 0) return;
  const natural = Math.max(d.scrollWidth, k.getBoundingClientRect().width);
  if (!natural || natural <= 1) return;
  const ratio = avail / natural;
  let scroll = false;
  if (ratio < 1) {
    let s = Math.max(MIN_SCALE, ratio * 0.995);
    d.style.fontSize = s.toFixed(3) + 'em';
    /* 字体加载或取整可能让实际宽度略大于估算，复核一次实际滚动宽度 */
    if (d.scrollWidth > avail + 1 && s > MIN_SCALE) {
      s = Math.max(MIN_SCALE, s * (avail / d.scrollWidth) * 0.996);
      d.style.fontSize = s.toFixed(3) + 'em';
    }
    scroll = ratio < MIN_SCALE - 0.005 || d.scrollWidth > avail + 2;
  }
  d.classList.toggle('is-scroll', scroll);
  if (scroll) {
    d.setAttribute('tabindex', '0');
    d.setAttribute('aria-label', '公式较宽，可左右滑动查看完整内容');
    if (!(d.nextElementSibling && d.nextElementSibling.classList && d.nextElementSibling.classList.contains('katex-hint'))) {
      const h = document.createElement('span');
      h.className = 'katex-hint';
      h.setAttribute('aria-hidden', 'true');
      h.textContent = '左右滑动查看完整公式';
      d.insertAdjacentElement('afterend', h);
    }
  } else {
    d.removeAttribute('tabindex');
    d.removeAttribute('aria-label');
    removeHint(d);
  }
}

function hostWidth(k) {
  const host = k.closest('.qstem, .si-stem, .qr-list li, .book-opt .txt, .modal, .result-item, .fb-exp, .exp, .qfig') || k.parentElement;
  if (!host) return 0;
  const cs = getComputedStyle(host);
  const pad = (parseFloat(cs.paddingLeft) || 0) + (parseFloat(cs.paddingRight) || 0);
  return Math.max(0, host.clientWidth - pad);
}

function fitInlineBatch(list) {
  if (!list.length) return;
  /* 先统一复位，再批量读宽度，最后写字号，避免逐个读写触发反复回流 */
  const rows = [];
  for (const k of list) {
    k.style.fontSize = '';
    k.classList.remove('is-scroll');
    k.removeAttribute('title');
    if (k.dataset.fitTab === '1') { k.removeAttribute('tabindex'); delete k.dataset.fitTab; }
  }
  for (const k of list) {
    const avail = hostWidth(k);
    if (avail <= 0) continue;
    const rect = k.getBoundingClientRect();
    const natural = rect.width;
    if (!natural || natural <= 0) continue;
    if (natural > avail + 0.5) {
      const base = parseFloat(getComputedStyle(k).fontSize) || 16;
      rows.push({k, avail, natural, ratio: avail / natural, base});
    }
  }
  for (const {k, avail, ratio, base} of rows) {
    if (ratio >= MIN_INLINE) {
      k.style.fontSize = Math.max(10, base * ratio * 0.992).toFixed(2) + 'px';
      /* 极少数公式受字体替换/取整影响仍差 1–4px，再按实际宽度收紧一次 */
      const after = k.getBoundingClientRect().width;
      if (after > avail + 0.5) {
        const cur = parseFloat(k.style.fontSize) || base;
        k.style.fontSize = Math.max(9, cur * (avail / after) * 0.985).toFixed(2) + 'px';
      }
    } else {
      k.style.fontSize = Math.max(10, base * MIN_INLINE).toFixed(2) + 'px';
      k.classList.add('is-scroll');
      k.title = '公式较宽，可左右滑动查看完整内容';
      k.dataset.fitTab = '1';
      k.setAttribute('tabindex', '0');
    }
  }
}

function scanFitMath() {
  rafId = 0;
  document.querySelectorAll('.katex-display').forEach(fitOne);
  const inline = [];
  document.querySelectorAll('.katex').forEach(k => {
    if (k.closest('.katex-display')) return;
    const p = k.parentElement;
    if (p && p.closest('.katex')) return;
    inline.push(k);
  });
  fitInlineBatch(inline);
}

function scheduleFitMath() {
  if (rafId) return;
  rafId = requestAnimationFrame(scanFitMath);
}

function initFitMath() {
  document.addEventListener('toggle', scheduleFitMath, true);
  ['app', 'modal'].forEach(id => {
    const el = document.getElementById(id);
    if (el && window.MutationObserver) {
      new MutationObserver(scheduleFitMath).observe(el, { childList: true, subtree: true });
    }
  });
  window.addEventListener('resize', () => {
    clearTimeout(resizeTid);
    resizeTid = setTimeout(scheduleFitMath, 120);
  });
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(scheduleFitMath);
    if (document.fonts.addEventListener) document.fonts.addEventListener('loadingdone', scheduleFitMath);
  }
  scheduleFitMath();
}

export { initFitMath, scanFitMath };
