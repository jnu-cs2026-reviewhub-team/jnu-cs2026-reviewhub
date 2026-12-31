/* 帮助只在主动打开时显示。 */
(function () {
  'use strict';
  var site = document.currentScript.getAttribute('data-site');
  var exam = ['模拟考试', '离开试卷后还会继续计时。交卷后可从首页重看最近答卷，原来的练习草稿也会保留。'];
  var math = [
    exam,
    ['分步自评', '先在草稿区写下步骤。看参考答案后，只勾选自己写对的部分。'],
    ['独立复测', '点过“看思路”的题会留在复习安排里。错题连续两次独立答对后移出。'],
    ['分问查看', '小问多的题可单独看其中一问。题号搜索能直接定位小问。']
  ];
  var guides = {
    quiz: [
      exam,
      ['填空判分', '如果写法不同但意思相同，核对解析后点“我的写法也正确”。成绩和错题本会一起更新。'],
      ['上机OJ', '点顶部的“上机OJ”试做60道编程题。自测跑样例，提交后跑完整测试。']
    ],
    gaoshu: math,
    xiandai: math,
    guobie: [
      ['课文和自测', '打开“课文与必背”看中英对照，做完自测卡可以只看没记住的部分。'],
      ['读原文', '做阅读题时可以调整字号。提交后对照解析提到的段落，检查自己漏读了哪句。'],
      ['案例分析', '模拟卷的两份案例任选一份，交卷后按得分点自评。']
    ],
    jidao: [
      ['SQL上机', '看表和查询选出结果，或自己写SQL运行。没通过时，比较实际输出与预期结果。'],
      ['整卷自测', '练习卷按原题序，模拟考试可以选章节。主观题交卷后按得分点自评。']
    ]
  };
  if (!guides[site]) return;
  var cfg = {
    name: document.querySelector('.topbar .brand').textContent.trim(),
    steps: [
      ['从哪儿开始', '打开学习路线，选知识点看例子。看懂了就练几题，答完还能回看相应的讲解。'],
      ['考前复习', '在复习安排里选考试范围和日期，再选今天能用的时间。系统会优先挑错题和同类新题。']
    ].concat(guides[site])
  };

  function ensureBtn() {
    var nav = document.getElementById('nav');
    if (!nav || nav.querySelector('[data-tutorial-open]')) return;
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.textContent = '帮助';
    btn.setAttribute('data-tutorial-open', '');
    btn.setAttribute('aria-haspopup', 'dialog');
    nav.appendChild(btn);
    btn.addEventListener('click', open);
  }

  function build() {
    ensureBtn();
    var nav = document.getElementById('nav');
    if (nav && window.MutationObserver) {
      var scheduled = false;
      new MutationObserver(function () {
        if (scheduled) return;
        scheduled = true;
        requestAnimationFrame(function () { scheduled = false; ensureBtn(); });
      }).observe(nav, { childList: true });
    }
  }

  var overlay = null, lastFocus = null;

  function open() {
    if (overlay) return;
    lastFocus = document.activeElement;
    overlay = document.createElement('div');
    overlay.className = 'tut-overlay';
    overlay.id = 'tut-overlay';
    var steps = cfg.steps.map(function (s, i) {
      return '<li class="tut-step"><span class="tut-num">' + (i + 1) + '</span><div><h3>' + s[0] + '</h3><p>' + s[1] + '</p></div></li>';
    }).join('');
    overlay.innerHTML =
      '<div class="tut-mask" data-tut-close></div>' +
      '<aside class="tut-panel" role="dialog" aria-modal="true" aria-labelledby="tut-title" tabindex="-1">' +
        '<div class="tut-head"><div><span class="tut-kicker">新手教程</span><h2 id="tut-title">' + cfg.name + '</h2></div>' +
        '<button class="tut-x" type="button" data-tut-close aria-label="关闭教程">×</button></div>' +
        '<ol class="tut-steps">' + steps + '</ol>' +
        '<div class="tut-foot"><button class="tut-ok" type="button" data-tut-close>知道了，开始使用</button></div>' +
      '</aside>';
    document.body.appendChild(overlay);
    overlay.addEventListener('click', function (e) {
      if (e.target.closest('[data-tut-close]')) close();
    });
    document.addEventListener('keydown', onKey);
    var panel = overlay.querySelector('.tut-panel');
    requestAnimationFrame(function () {
      if (!overlay) return;
      overlay.classList.add('is-open');
      if (panel) panel.focus();
    });
    var opener = document.querySelector('[data-tutorial-open]');
    if (opener) opener.setAttribute('aria-expanded', 'true');
  }

  function onKey(e) {
    if (e.key === 'Escape') { e.preventDefault(); close(); }
  }

  function close() {
    if (!overlay) return;
    var el = overlay;
    overlay = null;
    el.classList.remove('is-open');
    document.removeEventListener('keydown', onKey);
    var opener = document.querySelector('[data-tutorial-open]');
    if (opener) opener.setAttribute('aria-expanded', 'false');
    setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 320);
    if (lastFocus && typeof lastFocus.focus === 'function') lastFocus.focus();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build);
  else build();
})();
