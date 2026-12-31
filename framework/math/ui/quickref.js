import { esc } from '../core/utils.js';
import { rich } from '../core/format.js';
import { markNav } from './nav.js';
import { app } from '../core/dom.js';
import { reportUrl } from '../core/report.js';

export function createQuickref(course) {
  const {state} = course;
  const {QUICKREF} = course;
  const { SITE } = course.config;

  /* 考前速查视图：按章陈列公式、定理条件、易错点与考前自评，供考前快速过一遍。 */

  function blocksHtml(ch) {
    return (ch.blocks || []).map(b => `
          <div class="qr-block">
            <h4>${esc(b.h)}</h4>
            <ul class="qr-list">${(b.items || []).map(it => `<li>${rich(it)}</li>`).join('')}</ul>
          </div>`).join('');
  }

  function viewQuickRef() {
    state.view = 'quickref';
    const d = QUICKREF || { title: '考前速查', chapters: [] };
    const chapters = d.chapters || [];
    /* 首屏只立即渲染第 1 章，其余章节先占位，下一帧后统一填充，避免打开瞬间同步渲染全部公式造成卡顿 */
    const chapterHtml = (ch, ci) => `
      <section class="card qr-card" id="qr-${esc(ch.id || ci)}">
        <div class="qr-head"><h3>${esc(ch.name)}</h3>${ch.note ? `<span class="chip">${esc(ch.note)}</span>` : ''}</div>
        <div class="qr-body" data-qr="${ci}">${ci === 0 ? blocksHtml(ch) : ''}</div>
      </section>`;
    app.innerHTML = `
    <div class="view">
      <div class="wrap">
        <div class="qr-top">
          <div>
            <h1>${esc(d.title || '考前速查')}</h1>
            <p class="qr-lead">${rich(d.lead || '')}</p>
          </div>
          <button class="btn ghost sm" data-act="home">← 返回题库</button>
        </div>
        <nav class="qr-toc" aria-label="章节跳转">
          ${chapters.map((ch, ci) => `<a href="#qr-${esc(ch.id || ci)}">${esc(ch.short || ch.name)}</a>`).join('')}
        </nav>
        ${chapters.map(chapterHtml).join('')}
        ${d.foot ? `<p class="qr-foot">${rich(d.foot)}</p>` : ''}
        <p class="qr-foot"><a class="report-link" href="${esc(reportUrl(SITE.title + '考前速查', null))}" target="_blank" rel="noopener">发现公式或结论有误？点此提交纠错</a></p>
      </div>
    </div>`;
    markNav('quickref');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (chapters.length > 1) {
      setTimeout(() => {
        if (state.view !== 'quickref') return;
        chapters.forEach((ch, ci) => {
          if (ci === 0) return;
          const body = app.querySelector(`.qr-body[data-qr="${ci}"]`);
          if (body) body.innerHTML = blocksHtml(ch);
        });
      }, 40);
    }
  }

  return {viewQuickRef};
}
