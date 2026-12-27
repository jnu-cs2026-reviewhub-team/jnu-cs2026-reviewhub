/* 考前速查视图：按章陈列 C 语言语法、固定结论与易错点，供考前快速过一遍。 */
import { state } from '../core/state.js';
import { esc } from '../core/utils.js';
import { app } from '../core/dom.js';
import { markNav } from './nav.js';
import { reportUrl } from '../core/utils.js';
import QUICKREF from '../data/c-quickref.js';

function codeRich(s) {
  return esc(String(s || '')).replace(/`([^`]+)`/g, '<code>$1</code>');
}

function viewQuickRef() {
  state.view = 'quickref';
  const d = QUICKREF || { title: 'C语言考前速查', chapters: [] };
  const chapters = (d.chapters || []).map((ch, ci) => `
    <section class="card qr-card" id="qr-${esc(ch.id || ci)}">
      <div class="qr-head"><h3>${esc(ch.name)}</h3></div>
      ${(ch.blocks || []).map(b => `
        <div class="qr-block">
          <h4>${esc(b.h)}</h4>
          <ul class="qr-list">${(b.items || []).map(it => `<li>${codeRich(it)}</li>`).join('')}</ul>
        </div>`).join('')}
    </section>`).join('');
  const shortName = name => String(name || '').replace(/^第\d+章\s*/, '');
  app.innerHTML = `
  <div class="view">
    <div class="wrap">
      <div class="qr-top">
        <div>
          <h1>${esc(d.title || 'C语言考前速查')}</h1>
          <p class="qr-lead">${esc(d.lead || '')}</p>
        </div>
        <button class="btn ghost sm" data-act="home">← 返回题库</button>
      </div>
      <nav class="qr-toc" aria-label="章节跳转">
        ${(d.chapters || []).map((ch, ci) => `<a href="#qr-${esc(ch.id || ci)}">${esc(shortName(ch.name))}</a>`).join('')}
      </nav>
      ${chapters}
      <p class="qr-foot"><a class="report-link" href="${esc(reportUrl('C语言期末刷题站 · 考前速查', null))}" target="_blank" rel="noopener">发现语法或结论有误？点此提交纠错</a></p>
    </div>
  </div>`;
  markNav('home');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

export { viewQuickRef };
