// 浏览器双击HTML时无法加载ES模块，普通脚本仍能显示预览方法。
if (location.protocol === 'file:') {
  (document.getElementById('app') || document.getElementById('sites')).innerHTML = `
    <section class="wrap">
      <h2>从仓库根目录启动网站</h2>
      <pre>python -m http.server 8000</pre>
      <a href="http://localhost:8000/">打开本地课程导航</a>
    </section>`;
}
