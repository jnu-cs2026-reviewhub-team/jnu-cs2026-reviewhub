# 课程页的光丝背景

所有课程和C语言上机页共用[顶栏和主题面板](../README.md)。`site-theme.css`负责课程页的配色和背景图。修改课程页面时，把答题布局放在`framework/`或该课程的样式里。

[site-theme.js](site-theme.js)在浏览器空闲时检查主题。选中光丝时才加载[WebGL渲染器](ghost-fibers.js)，与导航共同读取[theme.js](../ghostfibers/theme.js)里的深浅两套参数。切换深浅色会更新已有画布，切到原版则释放它。没有WebGL2时仍能看到静态光丝图。

课程背景默认长边上限1600像素，像素比上限1.25。屏幕宽度不超过820像素或设备资源较少时，长边上限1280像素，最多30帧。预览进一步限制到960像素。

渲染器移植自David Haz的React Bits GhostFibers。请保留源码开头的许可和[第三方声明](THIRD_PARTY_NOTICES.md)。
