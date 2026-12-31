import { esc } from '../core/utils.js';
import { openModal } from '../core/dom.js';

export function createObjquick(course) {
  const { CHAPTERS } = course.config;
  const { QUESTIONS, QUICK_QUESTIONS, SELF_QUESTIONS, OBJ_META } = course.data;
  const { quickStats } = course.progress;

  /* 客观题刷题弹窗：自动判分快刷、自评填空专项、按章节/策略抽题。 */

  function openObjQuick() {
    const qs = quickStats();
    const mainIds = new Set(QUESTIONS.map(q => q.id));
    const covered = new Set(QUICK_QUESTIONS.map(q => q.src).filter(id => mainIds.has(id))).size;
    const opts = CHAPTERS.map(c =>
      `<option value="${c.no}">${esc(c.name)}${c.no === 6 ? '（带*）' : ''}</option>`).join('');
    openModal(`
      <h3>客观题刷题</h3>
      <p>自动判分池 ${qs.total} 题（覆盖课后题 ${covered}/${QUESTIONS.length} 道），作答确认后立即判分看解析；自评填空池 ${qs.selfTotal} 题，先自己写出答案，再对照评分要点自评。错题都会进入错题本。已练 ${qs.done}/${qs.total} 题。</p>
      <div class="oq-grid">
        <label class="oq-field"><span>题库</span>
          <select id="oqPool" class="sp-select">
            <option value="auto">自动判分${qs.total}题</option>
            <option value="self">自评填空${qs.selfTotal}题</option>
            <option value="all">全部客观题${qs.total + qs.selfTotal}题</option>
          </select>
        </label>
        <label class="oq-field"><span>范围</span>
          <select id="oqChapter" class="sp-select">
            <option value="all">全部章节</option>
            ${opts}
          </select>
        </label>
        <label class="oq-field"><span>题量</span>
          <select id="oqCount" class="sp-select">
            <option value="10">10题</option>
            <option value="20" selected>20题</option>
            <option value="30">30题</option>
          </select>
        </label>
        <label class="oq-field"><span>抽题策略</span>
          <select id="oqMode" class="sp-select">
            <option value="smart">优先错题和未练</option>
            <option value="random">完全随机</option>
            <option value="wrong">只抽错题</option>
          </select>
        </label>
      </div>
      <div class="modal-actions">
        <button class="btn ghost" data-act="closeModal">取消</button>
        <button class="btn primary" data-act="objquick:start">开始刷题 →</button>
      </div>`);
  }

  return {openObjQuick};
}
