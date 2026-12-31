# 光丝主题参数

导航从[navigation.css](navigation.css)依次载入[布局](layout.css)和[配色](theme.css)。[scene.js](scene.js)只创建背景与鼠标效果，课程列表来自[共用导航](../../framework/navigation.js)。[theme.js](theme.js)里的光丝参数也会影响课程页。

从仓库根目录运行`python -m http.server 8000 --bind 127.0.0.1`后，分别打开[浅色预览](http://127.0.0.1:8000/?preview=1&theme=light&skin=ghostfibers)和[深色预览](http://127.0.0.1:8000/?preview=1&theme=dark&skin=ghostfibers)。预览会隐藏鼠标特效，检查实际交互时回到[首页](http://127.0.0.1:8000/)。

## 配色

`:root`给出深色和共用变量，`html[data-theme='light']`覆盖浅色值。

| 变量 | 含义 |
| --- | --- |
| `--bg` | 页面底色 |
| `--text` | 主文字、主按钮底色 |
| `--muted` / `--faint` | 次级文字 / 更淡的元信息与署名 |
| `--meta-color` | 卡片「贡献者」一行文字色 |
| `--line` / `--line-h` | 细边框 / 悬停边框 |
| `--hover-bg` | 按钮悬停高亮底色 |
| `--c1` / `--c2` / `--c3` | 课程的强调色，控制标签、主按钮和顶部色线 |
| `--shade-radial` | 中央径向遮罩，让光丝不干扰文字 |
| `--shade-top` / `--shade-mid` / `--shade-bottom` | 上/中/下线性遮罩 |
| `--topbar-bg` / `--topbar-line` / `--navbtn-bg` | 顶栏底色、分隔线、按钮底色 |
| `--hero-title` / `--hero-lead` | 首页标题与副标颜色 |
| `--hero-title-size` / `--hero-title-weight` / `--hero-lead-size` | 首页标题字号与字重、副标字号 |
| `--hero-shadow` / `--lead-shadow` | 首页文字阴影（浅色用白色柔光，深色用黑色） |
| `--btn-radius` | 所有按钮圆角 |
| `--on-solid` / `--solid-hover-bg` / `--on-accent` | 实心按钮上的文字色 / 悬停底色 / 卡片强调按钮文字色 |
| `--btn-outline-bg` / `--btn-outline-line` / `--btn-outline-hover-line` | 描边按钮底色与边框 |
| `--btn-ghost-bg` | 幽灵按钮底色 |
| `--card-radius` / `--card-blur` | 卡片圆角与毛玻璃模糊度 |
| `--card-bg-top` / `--card-bg-bottom` | 卡片上下渐变底色（半透明才能透出光丝） |
| `--card-bg-hover-top` / `--card-bg-hover-bottom` | 卡片悬停底色 |
| `--card-shadow` / `--card-top-line` | 卡片投影 / 悬停顶部色线高度 |
| `--footer-bg` / `--credit-opacity` / `--credit-size` | 页脚底色、署名透明度与字号 |

## 光丝

`theme.modes.dark`和`theme.modes.light`各有一组`fibers`和`cursor`。首次深浅模式由[加载器](../skin-loader.js)决定。`theme.credit`保留页脚署名。

### fibers


| 参数 | 含义 | 建议范围 |
| --- | --- | --- |
| `lightMode` | 浅色渲染开关 | 深色 `false`，**浅色必须 `true`** |
| `glowColor` | 主光晕颜色 | 与当前模式 `--c1` 呼应 |
| `secondaryColor` | 副光晕颜色 | 与 `--c2` 或 `--c3` 呼应 |
| `lineColor` | 光丝本体颜色 | 深色偏白，浅色偏柔和蓝灰 |
| `layers` | 光丝层数 | `2`–`4` |
| `threads` | 光丝数量 | `48`–`100`，越多越密 |
| `twist` | 扭转强度 | `0.8`–`2.0` |
| `fiberStyle` | 光丝样式 | `'dots'` 点阵 / `'dashes'`短线 / `'lines'`连续线 |
| `depthOfField` | 景深虚化 | `0.6`–`1` |
| `glow` / `brightness` | 发光强度 / 整体亮度 | 深色 `0.7`–`0.9`，浅色 `0.3`–`0.6` |
| `vignette` | 边缘压暗 | 深色 `0.3`–`0.5`，浅色 `0.05`–`0.15` |
| `grain` / `particles` | 颗粒感 / 漂浮粒子 | `0`–`0.6` |
| `speed` / `flow` | 运动速度 / 流动感 | `0.2`–`0.6` |
| `hoverEffect` | 悬停聚焦 | `'focus'` / `'none'` |
| `mouseInteraction` / `intro` | 鼠标交互 / 入场动画 | `true` / `false` |

### cursor

| 参数 | 含义 |
| --- | --- |
| `cursorColor` | 深色为白色，浅色为红色。浅色准星还在`theme.css`中用`--cursor-light`指定 |
| `cursorColorOnTarget` | 悬停到 `.cursor-target` 元素时的颜色，建议与当前模式 `--c1` 一致 |
| `blendMode` | 深色使用`difference`，浅色用`normal`保留红色 |
| `spinDuration` | 准星自转周期（秒） |
| `parallaxOn` | 是否带视差 |
| `hideDefaultCursor` | 是否隐藏系统光标 |

## 署名

GhostFibers和TargetCursor来自David Haz的React Bits，采用MIT + Commons Clause License Condition v1.0。保留页脚署名、源码许可和[第三方声明](THIRD_PARTY_NOTICES.md)。
