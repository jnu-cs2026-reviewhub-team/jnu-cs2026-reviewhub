/* 高等数学（上）第1章 习题 1-8 函数的连续性与间断点（8题）。 */
export default {
  id: 'ch1-8',
  name: '习题 1-8 函数的连续性与间断点',
  questions: [
    {
      id: 'ch1-8-q1',
      point: ['第1章 函数与极限', '连续与间断'],
      type: 'calc',
      score: 6,
      fig: 'assets/img/fig1-39.png',
      q: String.raw`1. 设 $y=f(x)$ 的图形如图1-39 所示，试指出 $f(x)$ 的全部间断点，并对可去间断点补充或修改函数值的定义，使它成为连续点。`,
      ans: String.raw`由图形可知，$f(x)$ 的全部间断点为 $x=-1,0,1,2$。
$x=0$ 处，左极限为 $-1$，右极限为 $0$，左右极限不等，是跳跃间断点（第一类）。
$x=-1$ 处，$\lim\limits_{x\to-1}f(x)=0$，而 $f(-1)$ 无定义，是可去间断点，补充定义 $f(-1)=0$ 后连续。
$x=1$ 处，$\lim\limits_{x\to1}f(x)=2$，而 $f(1)=1$，是可去间断点，修改定义为 $f(1)=2$ 后连续。
$x=2$ 处，$\lim\limits_{x\to2}f(x)=0$，而 $f(2)$ 无定义，是可去间断点，补充定义 $f(2)=0$ 后连续。`,
      exp: String.raw`把图上所有空心点的横坐标列出来。先问两侧会不会走到同一高度，再看实心点是否已经占据这个高度。只有前一问答“会”，改一个点才有用。`,
      rubric: [
        {text: String.raw`指出全部间断点 $x=-1,0,1,2$，2分`, score: 2},
        {text: String.raw`判断 $x=0$ 为跳跃间断点（左右极限 $-1$ 与 $0$），1分`, score: 1},
        {text: String.raw`判断 $-1,1,2$ 为可去间断点并求出极限值 $0,2,0$，1.5分`, score: 1.5},
        {text: String.raw`给出补充或修改定义：$f(-1)=0$，$f(1)=2$，$f(2)=0$，1.5分`, score: 1.5}
      ]
    },
    {
      id: 'ch1-8-q2',
      answerFig: 'assets/img/answer-1-8-2.svg',
      point: ['第1章 函数与极限', '连续与间断'],
      type: 'calc',
      score: 6,
      q: String.raw`2. 研究下列函数的连续性，并画出函数的图形：
(1) $f(x)=\begin{cases}x^2,&0\le x\le1,\\2-x,&1<x\le2;\end{cases}$
(2) $f(x)=\begin{cases}x,&-1\le x\le1,\\1,&x<-1\text{ 或 }x>1.\end{cases}$`,
      ans: String.raw`(1) 在 $[0,1)$ 与 $(1,2]$ 内 $f(x)$ 分别与初等函数 $x^2$、$2-x$ 相同，连续。在 $x=1$ 处，
$$\lim_{x\to1^-}f(x)=1,\quad \lim_{x\to1^+}f(x)=1,\quad f(1)=1,$$
左右极限相等且等于函数值，所以在 $x=1$ 处连续。因此 $f(x)$ 在 $[0,2]$ 上连续。图形为：$[0,1]$ 上是抛物线 $y=x^2$ 的一段，$(1,2]$ 上是直线 $y=2-x$ 的一段，两段在 $(1,1)$ 处相接。
(2) 在 $(-\infty,-1)$ 与 $(1,+\infty)$ 内 $f(x)=1$ 连续，在 $[-1,1]$ 内 $f(x)=x$ 连续。在 $x=-1$ 处，
$$\lim_{x\to-1^-}f(x)=1,\quad \lim_{x\to-1^+}f(x)=-1,\quad f(-1)=-1,$$
左右极限不等，$x=-1$ 是跳跃间断点，但 $f$ 在 $x=-1$ 处右连续。在 $x=1$ 处，
$$\lim_{x\to1^-}f(x)=1,\quad \lim_{x\to1^+}f(x)=1,\quad f(1)=1,$$
连续。图形为：$x<-1$ 与 $x>1$ 时是水平线 $y=1$；$[-1,1]$ 上是线段 $y=x$，端点为 $(-1,-1)$ 与 $(1,1)$；在 $x=-1$ 处水平线与线段断开（跳跃），在 $x=1$ 处相接。`,
      exp: String.raw`分别画出每一段，暂时不画端点。给分段处标上左右极限，最后用题设中的等号决定实心点在哪一侧。特别检查第(2)问的$-1$和1。`,
      rubric: [
        {text: String.raw`(1) 判断在 $[0,1)$、$(1,2]$ 内连续，1分；验证 $x=1$ 处左右极限均为 $1$ 且连续，1分`, score: 2},
        {text: String.raw`(1) 图形正确（两段在 $(1,1)$ 相接），1分`, score: 1},
        {text: String.raw`(2) 判断区间内连续，1分；验证 $x=-1$ 处左右极限不等为跳跃间断点、$x=1$ 处连续，1分`, score: 2},
        {text: String.raw`(2) 图形正确（含 $(-1,-1)$ 实点与水平线），1分`, score: 1}
      ]
    },
    {
      id: 'ch1-8-q3',
      point: ['第1章 函数与极限', '连续与间断'],
      type: 'calc',
      score: 8,
      q: String.raw`3. 下列函数在指出的点处间断，说明这些间断点属于哪一类。如果是可去间断点，那么补充或改变函数的定义使它连续：
(1) $y=\dfrac{x^2-1}{x^2-3x+2}$，$x=1,x=2$；
(2) $y=\dfrac{x}{\tan x}$，$x=k\pi$，$x=k\pi+\dfrac{\pi}{2}\ (k=0,\pm1,\pm2,\cdots)$；
(3) $y=\cos^2\dfrac{1}{x}$，$x=0$；
(4) $y=\begin{cases}x-1,&x\le1,\\3-x,&x>1,\end{cases}$ $x=1$。`,
      ans: String.raw`(1)约分后为$(x+1)/(x-2)$。在1处极限为$-2$，补$f(1)=-2$可连续。在2处分子趋于3，分母趋于0，是第二类的无穷间断点。
(2)在原式有意义处，$x/\tan x=x\cos x/\sin x$。在0处由$\sin x/x\to1$知极限为1，补$f(0)=1$。在$k\pi\ (k\ne0)$处分子非零，分母趋于0，是无穷间断点。在$k\pi+\pi/2$处，余弦趋于0而正弦趋于$\pm1$，补函数值0可连续。
(3)令$x_n=1/(n\pi)$、$t_n=1/(n\pi+\pi/2)$。两列都从右趋于0，函数值却分别恒为1和0，右极限都不存在。这是第二类的振荡间断点。
(4)在1处，左极限为$1-1=0$，右极限为$3-1=2$，属于第一类的跳跃间断点。改变$f(1)$无法把两侧接上。`,
      exp: String.raw`能约掉的零因子与约不掉的要分开。第(2)问把正切放回正弦、余弦的商，$k=0$时分子也为0，得从其他$k$中单独拿出来。`,
      rubric: [
        {text: String.raw`(1) $x=1$ 为可去间断点并补充 $f(1)=-2$，1.5分；$x=2$ 为无穷间断点，0.5分`, score: 2},
        {text: String.raw`(2) $x=0$ 为可去并补充 $f(0)=1$，1分；$x=k\pi\ (k\ne0)$ 为无穷间断点，1分；$x=k\pi+\dfrac{\pi}{2}$ 为可去并补充 $f=0$，1分`, score: 3},
        {text: String.raw`(3) 判断为第二类（振荡）间断点，1.5分`, score: 1.5},
        {text: String.raw`(4) 求出左右极限 $0$ 与 $2$ 并判断为跳跃间断点，1.5分`, score: 1.5}
      ]
    },
    {
      id: 'ch1-8-q4',
      point: ['第1章 函数与极限', '连续与间断'],
      type: 'calc',
      score: 5,
      q: String.raw`4. 讨论函数 $f(x)=\lim\limits_{n\to\infty}\dfrac{1-x^{2n}}{1+x^{2n}}x$ 的连续性，若有间断点，则判别其类型。`,
      ans: String.raw`按 $|x|$ 与 $1$ 的大小分类：
当 $|x|<1$ 时 $x^{2n}\to0$，$f(x)=x$；
当 $|x|=1$ 时 $x^{2n}=1$，$f(x)=0$；
当 $|x|>1$ 时 $x^{2n}\to+\infty$，$f(x)=-x$。
所以
$$f(x)=\begin{cases}-x,&|x|>1,\\0,&|x|=1,\\x,&|x|<1.\end{cases}$$
在 $x=-1$ 处，$\lim\limits_{x\to-1^-}(-x)=1$，$\lim\limits_{x\to-1^+}x=-1$，左右极限不等，是跳跃间断点。
在 $x=1$ 处，$\lim\limits_{x\to1^-}x=1$，$\lim\limits_{x\to1^+}(-x)=-1$，左右极限不等，是跳跃间断点。
在 $(-\infty,-1)$、$(-1,1)$、$(1,+\infty)$ 内函数为一次函数，连续。`,
      exp: String.raw`做两次极限，次序不能换。先固定$x$，只让$n$变大，按$|x|$和1的大小写成分段函数。再让$x$从两侧靠近分界点。`,
      rubric: [
        {text: String.raw`正确求出分段表达式（三段），2分`, score: 2},
        {text: String.raw`$x=-1$ 处左右极限 $1$ 与 $-1$，判断为跳跃间断点，1.5分`, score: 1.5},
        {text: String.raw`$x=1$ 处左右极限 $1$ 与 $-1$，判断为跳跃间断点，1.5分`, score: 1.5}
      ]
    },
    {
      id: 'ch1-8-q5',
      point: ['第1章 函数与极限', '连续与间断'],
      type: 'calc',
      score: 4,
      q: String.raw`5. 下列陈述中，哪些是对的，哪些是错的？如果是对的，说明理由；如果是错的，试给出一个反例。
(1) 如果函数 $f(x)$ 在 $a$ 连续，那么 $|f(x)|$ 也在 $a$ 连续；
(2) 如果函数 $|f(x)|$ 在 $a$ 连续，那么 $f(x)$ 也在 $a$ 连续。`,
      ans: String.raw`(1) 对。因为 $\big||f(x)|-|f(a)|\big|\le|f(x)-f(a)|$，由 $f(x)$ 在 $a$ 连续得 $|f(x)-f(a)|\to0$，从而 $\big||f(x)|-|f(a)|\big|\to0$，所以 $|f(x)|$ 在 $a$ 连续。
(2) 错。例如
$$f(x)=\begin{cases}1,&x\ge0,\\-1,&x<0,\end{cases}$$
则 $|f(x)|=1$ 在 $x=0$ 处连续，但 $f(x)$ 在 $x=0$ 处左右极限为 $-1$ 与 $1$，不连续。`,
      exp: String.raw`取绝对值把横轴下方的图像向上翻折。原来一高一低的两段有没有可能翻到同一条水平线上？试试只取$1$和$-1$的函数。`,
      rubric: [
        {text: String.raw`(1) 判断正确并用不等式证明，2分`, score: 2},
        {text: String.raw`(2) 判断错误并给出反例，2分`, score: 2}
      ]
    },
    {
      id: 'ch1-8-q6',
      point: ['第1章 函数与极限', '连续与间断'],
      type: 'calc',
      score: 4,
      q: String.raw`*6. 证明：若函数 $f(x)$ 在点 $x_0$ 连续且 $f(x_0)\ne0$，则存在 $x_0$ 的某一邻域 $U(x_0)$，当 $x\in U(x_0)$ 时，$f(x)\ne0$。`,
      ans: String.raw`要让$f(x)$碰不到0，允许它偏离$f(x_0)$的距离必须小于$|f(x_0)|$。例如取$\varepsilon=|f(x_0)|/2>0$。由连续性，存在$\delta>0$，当$|x-x_0|<\delta$时，$|f(x)-f(x_0)|<\varepsilon$。于是$$|f(x)|\ge|f(x_0)|-|f(x)-f(x_0)|>\frac{|f(x_0)|}{2}>0.$$这个邻域内函数值甚至不会变号。`,
      exp: String.raw`$f(x_0)$与0相距多远？给函数值留一个小于这段距离的活动范围，它就碰不到0。绝对值能把正负两种情况一起处理。`,
      rubric: [
        {text: String.raw`选出正的误差范围并由连续性得到邻域`, score: 2},
        {text: String.raw`证明邻域内的函数值与0保持正距离`, score: 2}
      ]
    },
    {
      id: 'ch1-8-q7',
      point: ['第1章 函数与极限', '连续与间断'],
      type: 'calc',
      score: 5,
      q: String.raw`*7. 设
$$f(x)=\begin{cases}x,&x\in\mathbf{Q},\\0,&x\in\mathbf{R}\setminus\mathbf{Q},\end{cases}$$
证明：(1) $f(x)$ 在 $x=0$ 连续；(2) $f(x)$ 在非零的 $x$ 处都不连续。`,
      ans: String.raw`(1)$f(0)=0$。不论$x$属于哪一类，总有$|f(x)|\le|x|$。任给$\varepsilon>0$，取$\delta=\varepsilon$，则$|x|<\delta$时$|f(x)-f(0)|<\varepsilon$。
(2)任取$a\ne0$。任意小区间里都有有理数和无理数，所以能分别选$r_n,s_n\in(a,a+1/n)$，使$r_n$为有理数、$s_n$为无理数。两列都趋于$a$，但$$f(r_n)=r_n\to a,\qquad f(s_n)=0\to0.$$这两个值不同，极限不存在。论证只用了$a\ne0$，不用再按$a$本身的有理性分类。`,
      exp: String.raw`每个区间都有有理数和无理数。沿两类点走向同一个$a$，函数值会分别走向哪里？这两个去向恰好相同的点，还要单独证明连续。`,
      rubric: [
        {text: String.raw`用同一条不等式证明在0连续`, score: 2},
        {text: String.raw`说明两类点都能任意接近每个非零点`, score: 1},
        {text: String.raw`比较两列函数值的极限并得出矛盾`, score: 2}
      ]
    },
    {
      id: 'ch1-8-q8',
      point: ['第1章 函数与极限', '连续与间断'],
      type: 'calc',
      score: 4,
      q: String.raw`*8. 试举出具有以下性质的函数 $f(x)$ 的例子：
$x=0,\pm1,\pm2,\pm\dfrac{1}{2},\cdots,\pm n,\pm\dfrac{1}{n},\cdots$ 是 $f(x)$ 的所有间断点，且它们都是无穷间断点。`,
      ans: String.raw`整数能让$\sin(\pi x)$变成0，整数的倒数能让$\sin(\pi/x)$变成0。为了让两种发散在重合点也不会相互抵消，先取平方再取倒数。定义$$h(t)=\begin{cases}1/\sin^2(\pi t),&t\notin\mathbb Z,\\0,&t\in\mathbb Z,\end{cases}\qquad f(x)=\begin{cases}h(x)+h(1/x),&x\ne0,\\0,&x=0.\end{cases}$$
靠近任一整数时，第一项趋于$+\infty$。靠近任一非零整数的倒数时，第二项趋于$+\infty$。两项都非负，所以在$\pm1$处即便同时发散也不会相消。在0附近即使$1/x$恰是整数，第一项仍趋于$+\infty$。
其余各点两项都连续，因而没有别的间断点。`,
      exp: String.raw`把整数和整数的倒数看成两组零点。用$\sin(\pi x)$制造第一组，把$x$换成$1/x$制造第二组。两组在$\pm1$重合，要防止两个发散项一正一负恰好抵消。`,
      rubric: [
        {text: String.raw`构造出在整数及非零整数倒数处都能发散的函数`, score: 2},
        {text: String.raw`检查重合点和聚点0处仍为无穷间断`, score: 1},
        {text: String.raw`说明其他点都连续`, score: 1}
      ]
    }
  ]
};
