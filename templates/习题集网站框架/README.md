# 新增一门课

维护者或维护者的AI在仓库根目录运行命令。学生从课程导航进入，答题记录只写到自己的浏览器。

## 第一次导入

1. 把[示例课程](course.json)复制到仓库外，改掉课程编号、课名、简介、知识点和题目。媒体文件和JSON放在同一目录。
2. 用Node.js 22或更高版本预检，再导入。下面以课程编号`structures`为例。

```powershell
node scripts/sync.mjs --check D:\课程资料\course.json
node scripts/sync.mjs D:\课程资料\course.json
node scripts/check-all.mjs
python -m http.server 8000 --bind 127.0.0.1
```

3. 在[本地首页](http://127.0.0.1:8000/)点新课程，走一遍看讲解、答题、核分、刷新续做。直接链接是`learn/?course=structures`。

预检只读。导入把内容和引用到的媒体写入`courses/structures/`，导航清单自动更新，两种外观都能看到新课。再次导入相同内容不会多出一门课。同名但内容不同会停下，避免覆盖已有课程。

## 更新已有课程

编辑`courses/<课程编号>/course.json`和同目录媒体，运行`node scripts/sync.mjs`。改标题或题干时保留原编号，新题分配新编号。课程、知识点、教学班和题目各自用稳定的`id`，由小写字母、数字、短横线或下划线组成，首位用字母或数字。

## 发布课程笔记

把笔记放到`courses/<课程编号>/notes/`，如`courses/gaoshu/notes/01 极限.md`或`courses/xiandai/notes/02 矩阵.pdf`。运行`node scripts/sync.mjs`，在[课程笔记](http://127.0.0.1:8000/notes/)检查结果，随课程一起发布。新课也用同一套目录。

- MD优先显示，按文件名自然排序。用`#`写标题，`##`和`###`生成目录。公式支持`$...$`和`$$...$$`。配图放在`images/`或`assets/`，用相对路径引用。
- PDF、PNG、JPG和WebP可以单独打开，页面保留原件和GitHub链接。清单跳过`README.md`以及以`.`或`_`开头的文件和目录。
- 学习网站写在`course.json`顶层的`resources`里，例如`"resources": [{"title":"网道C语言教程","url":"https://wangdoc.com/clang/"}]`。只和某个考点有关的链接放在该知识点的`links`里。

## 最少要写什么

- 课程填写`id`、`title`、`summary`和`topics`。`name`是导航短名，`author`、`tags`、`group`、`order`分别控制作者、标签、分组和顺序。
- 知识点填写`id`、`title`、`note`。用`chapter`分章，`exampleTitle`、`example`和`exampleCode`分别写例题标题、解法和代码。先修知识点填在`requires`数组，外链填在`links`数组。每个外链有`title`和`url`。`optional: true`表示默认不考。
- 想让学生换个条件再想一遍，可以在知识点里加`recall`，填写问题`prompt`、解答`answer`。提示写在`hint`，需要保留缩进的程序片段写在`code`，两项都可选。提示和解答分别展开，自测不计分。
- 可以先发讲义。加入练习时，在`questions`中给每题写`id`、`topic`、`type`、`stem`和`explanation`。`topic`引用知识点编号。解析要讲清从哪一步得出答案。`hint`在学生点开后显示。
- 讲解、题干和答案可用`$...$`或`$$...$$`写公式。JSON中反斜线写两次。`code`放代码，`source`注明来源，`minutes`是预计用时。

| 题型 | 答案写法 |
| --- | --- |
| `choice`单选 | `options`按顺序写选项，`answer`写`"B"` |
| `multi`多选 | `answer`写`"AC"`。少选且没选错得一半分 |
| `tf`判断 | `answer`写布尔值`true`或`false` |
| `fill`填空 | `blanks`形如`[["甲","别名"],["乙"]]`，逐空给分。并列项可设`"unordered":true`，每空的别名不能和其他空重复 |
| `written`书面题 | `answer`写参考作答，`rubric`逐条写`text`和`points`。解答、论述和材料分析用`kind`区分 |

默认填空忽略大小写和空白。英语词组可填`"spaces":"words"`，把连续空白算作一个空格，区分`a part`和`apart`。大小写、空白和标点都要精确时，单独填`"match":"exact"`。同一道题只选一种匹配规则。

## 共用材料和不同教学班

把原文放在`materials`里，多道题或知识点用`material`引用同一编号。练习提交后才能看译文和听力原文，模拟考试交卷后才能看。讲义可以直接看。

```json
{
  "materials": [
    {"id":"passage","text":"阅读原文","translation":"译文"},
    {"id":"clip","media":{"type":"audio","src":"示例.mp3","from":8,"to":24},"transcript":"听力原文"},
    {"id":"work","media":{"type":"image","src":"作品.jpg","alt":"画面说明"}},
    {"id":"scene","media":{"type":"video","src":"片段.mp4","from":0,"to":15}}
  ],
  "classes": [
    {"id":"morning","title":"上午班","topics":["array","queue"]},
    {"id":"afternoon","title":"下午班","topics":["array","stack"]}
  ]
}
```

媒体片段按秒填写，配套文件只放允许公开的材料。教学班可分别指定知识点范围、`summary`和`exam`。题目省略`classes`时共享，写`"classes":["morning"]`则只在上午班出现。各班单独保存进度和答卷。链接可加`&class=morning`直达。

## 组卷

`exam.minutes`设置限时。`layout`用`single`逐题答，或用`page`整卷同页答。考试中隐藏答案和提示，到时自动交卷。

- 固定整卷只填限时和版式，按题库顺序出全部必修题。
- 按题型抽题用`counts`，见[示例课程](course.json)。
- 同一题型要分几大题时，把[主观题整卷](主观题整卷.json)作为`exam`的值。`sections`按题目的`kind`匹配，`count`指定题数，`total`按题目原分值比例分配。不同班的题量要分别够用。某班不考试就设`"exam":null`。

新课程只填内容。已有五科的题库和专项练习见[各科维护入口](../../docs/06-跨项目共性与差异矩阵.md)。
