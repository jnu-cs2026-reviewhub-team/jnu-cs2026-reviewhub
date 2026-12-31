import {esc} from './ui.js';
import {rich} from './math/core/format.js';

// python -m http.server等静态服务器不支持拖动进度条。只有指定片段时才检查分段读取。
const clips = new Map();
async function seekableURL(src) {
  const response = await fetch(src, {headers: {Range:'bytes=0-0'}});
  if (response.status === 206) {
    await response.body.cancel();
    return src;
  }
  if (!response.ok) throw Error('找不到材料文件');
  return URL.createObjectURL(await response.blob());
}

export function renderMaterial(material, source, showNotes) {
  if (!material) return '';
  const {id, title, text, media, translation, transcript} = material;
  let visual = '';
  if (media) {
    const src = esc(source(media.src));
    if (media.type === 'image') {
      visual = `<img src="${src}" alt="${esc(media.alt)}" loading="lazy" data-enlarge>`;
    } else {
      const {type, from=0, to} = media;
      const time = to != null ? '从' + from + '秒到' + to + '秒' : from ? '从' + from + '秒开始' : '';
      visual = `<${type} controls playsinline preload="metadata" data-from="${from}" data-to="${to ?? ''}"
        ${from || to ? 'data-file' : 'src'}="${src}" aria-label="${esc(title || (type === 'audio' ? '听力材料' : '视频材料'))}"></${type}>
        <div class="rh-row"><button type="button" data-replay>重播片段</button>${time}</div>`;
    }
  }
  const notes = showNotes && (translation || transcript) ?
    `<details><summary>${transcript ? '查看文字稿' : '查看译文'}</summary>
      <p>${esc(transcript || translation)}</p>${transcript && translation ? `<p>${esc(translation)}</p>` : ''}</details>` : '';
  return `<section class="rh-material" data-source="${id}">${title ? `<h3>${esc(title)}</h3>` : ''}${visual}
    ${text ? `<p>${rich(text)}</p>` : ''}${notes}</section>`;
}

export function bindMedia(root) {
  for (const m of root.querySelectorAll('audio[data-from],video[data-from]')) {
    const start = Number(m.dataset.from);
    const end = m.dataset.to ? Number(m.dataset.to) : Infinity;
    const panel = m.closest('.rh-material');
    const replay = panel.querySelector('[data-replay]');
    const atStart = () => {
      if (start && m.currentTime < start) m.currentTime = start;
      replay.disabled = false;
    };
    let timeout;
    const stop = () => clearTimeout(timeout);
    function schedule() {
      stop();
      if (m.paused || end === Infinity) return;
      if (m.currentTime >= end) { m.pause(); return; }
      timeout = setTimeout(schedule, Math.max(20,(end-m.currentTime)*1000/m.playbackRate));
    }
    const report = () => { replay.textContent = '无法播放，请检查材料文件'; };
    m.onerror = report;
    if (m.error) report();
    m.onloadedmetadata = atStart;
    if (m.readyState) atStart();
    const file = m.dataset.file;
    if (file && !m.getAttribute('src')) {
      replay.disabled = true;
      if (!clips.has(file)) clips.set(file,seekableURL(file));
      clips.get(file).then(url => { if (m.isConnected) m.src = url; }).catch(report);
    }
    m.onplaying = m.onratechange = m.onseeked = schedule;
    m.onpause = m.onwaiting = stop;
    m.onplay = () => {
      for (const other of root.querySelectorAll('audio,video')) if (other !== m) other.pause();
      if (m.currentTime < start || m.currentTime >= end) m.currentTime = start;
    };
    replay.onclick = () => {
      m.currentTime = start;
      m.play().catch(e => { if (e.name !== 'AbortError') report(); });
    };
  }
  for (const img of root.querySelectorAll('[data-enlarge]')) {
    img.tabIndex = 0;
    img.role = 'button';
    img.onclick = () => {
      const box = document.createElement('dialog');
      box.className = 'rh-image';
      box.innerHTML = `<button type="button" aria-label="关闭大图">关闭</button><img src="${esc(img.src)}" alt="${esc(img.alt)}">`;
      box.onclick = () => box.close();
      box.onclose = () => box.remove();
      root.append(box);
      box.showModal();
    };
    img.onkeydown = e => { if (e.key === 'Enter') img.click(); };
  }
}
