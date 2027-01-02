// 新版放在最前。年份按发布计划填写，日期变化不会触发弹窗。
export const releases = [
  {
    version:'27.2.2',
    title:'高数和线代新增12章笔记',
    items:[
      {text:'高数上第1至6章，从函数与极限到定积分的应用。',link:'看高数笔记',path:'notes/?course=gaoshu'},
      {text:'线性代数第1至6章，从行列式到二次型。',link:'看线代笔记',path:'notes/?course=xiandai'}
    ]
  },
  {
    version:'27.2.1',
    title:'精简区域国别笔记目录',
    items:[
      {text:'移除了国家概况和统计数据两个推荐链接，目录只保留9个单元。',link:'打开区域国别笔记',path:'notes/?course=quyu'}
    ]
  },
  {
    version:'27.2.0',
    title:'课程笔记、分问练习和错题筛选',
    items:[
      {text:'五门课的知识点和例题可以连着读了。按目录找考点，也能直接跳去自测。',link:'看课程笔记',path:'notes/'},
      {text:'高数和线代的长题可以一问一问核对，切换小问会保留各自的草稿。',link:'试做第1小问',course:'gaoshu',query:'question=ch1-1-q1'},
      {text:'错题本能搜题号，也能单独练多次答错的题。看成绩时，还能换一道同考点的新题。'},
      {text:'五科的77个知识点都有了自测。想不出来可以先看提示，再核对思路。',link:'试试方程组的三种情况',course:'xiandai',query:'topic=systems'}
    ]
  },
  {
    version:'27.1.2',
    title:'从首页直接重练错题',
    items:[
      {text:'课程下方会显示错题数量，点一下就能开始重练。错题本里的答案可以自己展开。'},
      {text:'小修订不再弹窗。回来继续练习时，首页会显示上次做到哪儿。'},
      {text:'五科的部分例题后可以先自己试一遍，卡住再看提示。', link:'试试矩阵分解',course:'xiandai',query:'topic=multiply'}
    ]
  },
  {
    version:'27.1.1',
    title:'关掉旧页面，保留新进度',
    items:[
      {text:'在两个标签页练同一门课的不同题目，答题记录、错题和收藏都会保留。'},
      {text:'关掉旧页面后，从首页继续答题，仍会回到刚才做的那一题。'}
    ]
  },
  {
    version:'27.1.0',
    title:'从上次没学完的地方继续',
    items:[
      {text:'首页能接着上次的题往下做。想先弄懂一个知识点，可以从例子看到对应练习。', link:'看线代的矩阵例子', course:'xiandai', query:'topic=multiply'},
      {text:'选好复习范围和今天能用的时间，先练错题和相关的新题。', link:'安排一次高数复习', course:'gaoshu', query:'study=plan'},
      {text:'C语言修正了几处参考答案。填空改判会同步更新分数和错题本。', link:'重看练习三第8题', course:'cquiz', query:'question=s3-choice-8'},
      {text:'区域国别的阅读解析能回到原文，计导的SQL练习可以运行查询。', link:'去练SQL', course:'jidao', query:'topic=sql'}
    ]
  }
];
export const current = releases[0].version;

export function nextVersion(version, change, releaseYear) {
  const [year, feature, patch] = version.split('.').map(Number);
  const future = releaseYear == null ? year : releaseYear % 100;
  if (future > year) return future + '.1.0';
  return [year,change === 'feature' ? feature+1 : feature,change === 'feature' ? 0 : patch+1].join('.');
}

export function newer(version, previous) {
  if (!previous) return true;
  const a = version.split('.').map(Number);
  const b = previous.split('.').map(Number);
  for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) return a[i] > b[i];
  return false;
}
