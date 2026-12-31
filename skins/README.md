# 网站外观

首页和课程页共用[外观配置](skins.config.js)与[深浅切换](skin-loader.js)。光丝是默认主题，原版保留静态背景。上新课程按[内容模板](../templates/习题集网站框架/README.md)导入即可。

- 改导航样式时，原版见[plain.css](plain.css)，光丝见[参数表](ghostfibers/THEME_GUIDE.md)。
- 改课程页的背景和配色，见[课程主题](site-theme/README.md)。
- 改主题面板、深浅偏好或跨标签页同步，见[主题架构和验收](../docs/03-皮肤系统与主题架构.md)。
- 改各科帮助，编辑[使用教程](site-tutorial/tutorial.js)。

## 新增主题

在`skins.config.js`的`list`里加入名称和相对本目录的导航样式路径`home`。沿用首页的课程列表和按钮，在课程样式中用`html[data-site-skin="新编号"]`指定该主题的配色。选择面板自动读取列表。

光丝和鼠标效果使用React Bits组件。保留[导航声明](ghostfibers/THIRD_PARTY_NOTICES.md)、[课程声明](site-theme/THIRD_PARTY_NOTICES.md)与原署名。
