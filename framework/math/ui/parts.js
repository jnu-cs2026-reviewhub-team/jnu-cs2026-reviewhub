import {draftAt} from '../domain/parts.js';

export function partPicker(q, n, answer) {
  const last = q.parts.length;
  const move = answer ? 'data-act="calc:part"' : '';
  return `<div class="part-picker">
    <button class="btn sm ghost" ${move} aria-label="上一问" data-step="prev" data-part="${n-1}" ${n<=1?'disabled':''}>上一问</button>
    <select ${answer ? 'id="partNumber"' : ''} aria-label="选择小问">
      ${answer ? '' : '<option value="0">整题</option>'}
      ${q.parts.map((_,i) => {
        const status = !answer ? '' : answer.checkedParts?.[i+1] ? ' 已核对' : draftAt(answer,i+1) ? ' 已写' : '';
        return `<option value="${i+1}" ${n===i+1?'selected':''}>第${i+1}/${last}问${status}</option>`;
      }).join('')}
    </select>
    <button class="btn sm ghost" ${move} aria-label="下一问" data-step="next" data-part="${n+1}" ${!n || n===last?'disabled':''}>下一问</button>
  </div>`;
}

// 搜题、错题本、成绩都只排版正在读的小问。选“整题”时才展开全文。
export function readParts(host, q, initial, body) {
  if (!q.parts.length) {
    host.innerHTML = body(q,0);
    return;
  }
  host.innerHTML = partPicker(q,initial) + '<div></div>';
  const select = host.querySelector('select');
  const [prev,next] = host.querySelectorAll('[data-part]');
  function show(n) {
    select.value = String(n);
    prev.disabled = n <= 1;
    next.disabled = !n || n === q.parts.length;
    host.lastElementChild.innerHTML = body(n ? q.parts[n-1] : q, n);
  }
  select.onchange = () => show(Number(select.value));
  prev.onclick = () => show(Number(select.value)-1);
  next.onclick = () => show(Number(select.value)+1);
  show(initial);
}
