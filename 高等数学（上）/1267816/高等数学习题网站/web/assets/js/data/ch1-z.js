/* 高等数学（上）第1章 总习题一（15题，其中第3题拆成两道选择题）。 */
export default {
  id: 'ch1-z',
  name: '总习题一',
  questions: [
    {
      id: 'ch1-z-q1',
      point: ['第1章 函数与极限', '函数极限与无穷小'],
      type: 'calc',
      score: 8,
      q: String.raw`*1. 在“充分”“必要”和“充分必要”三者中选择一个正确的填入下列空格内：
(1) 数列 $\{x_n\}$ 有界是数列 $\{x_n\}$ 收敛的______条件，数列 $\{x_n\}$ 收敛是数列 $\{x_n\}$ 有界的______条件；
(2) $f(x)$ 在 $x_0$ 的某一去心邻域内有界是 $\lim\limits_{x\to x_0}f(x)$ 存在的______条件，$\lim\limits_{x\to x_0}f(x)$ 存在是 $f(x)$ 在 $x_0$ 的某一去心邻域内有界的______条件；
(3) $f(x)$ 在 $x_0$ 的某一去心邻域内无界是 $\lim\limits_{x\to x_0}f(x)=\infty$ 的______条件，$\lim\limits_{x\to x_0}f(x)=\infty$ 是 $f(x)$ 在 $x_0$ 的某一去心邻域内无界的______条件；
(4) $f(x)$ 当 $x\to x_0$ 时的右极限 $f(x_0^+)$ 及左极限 $f(x_0^-)$ 都存在且相等是 $\lim\limits_{x\to x_0}f(x)$ 存在的______条件。`,
      ans: String.raw`(1)必要，充分。收敛能管住数列的尾部，剩余有限项也有界。反例$(-1)^n$有界却不收敛。
(2)必要，充分。取误差1，函数在足够小的去心邻域内离极限不到1。反过来，$\sin(1/x)$在0附近有界却没有极限。
(3)必要，充分。趋于无穷大意味着走得足够近后，绝对值始终超过给定常数。无界却只要求能超过它。例如$\sin(1/x)/x$在0附近无界，但沿$x=1/(n\pi)$恒为0。
(4)充分必要。双侧极限存在时，限制到任意一侧仍趋向同一个值。反过来，取两侧允许半径中较小的一个即可同时管住左右。`,
      exp: String.raw`若只能推出$P\Rightarrow Q$，则$P$足以得到$Q$，而$Q$是$P$必需的。先画箭头，再回到每个空看问的是哪一端。第(3)问尤其要分辨“有一些点”和“所有足够近的点”。`,
      rubric: [
        {text: String.raw`(1) 必要、充分，每空1分`, score: 2},
        {text: String.raw`(2) 必要、充分，每空1分`, score: 2},
        {text: String.raw`(3) 必要、充分，每空1分`, score: 2},
        {text: String.raw`(4) 充分必要，2分`, score: 2}
      ]
    },
    {
      id: 'ch1-z-q2',
      point: ['第1章 函数与极限', '连续与间断'],
      type: 'calc',
      score: 4,
      q: String.raw`*2. 已知函数
$$f(x)=\begin{cases}(\cos x)^{-x^2},&0<|x|<\dfrac{\pi}{2},\\a,&x=0\end{cases}$$
在 $x=0$ 连续，则 $a=$______。`,
      ans: String.raw`连续要求$a$等于附近函数值的极限。这里底数趋于1，指数$-x^2$也趋于0。写成$$ (\cos x)^{-x^2}=\exp[-x^2\ln(\cos x)].$$因为$\cos x\to1$，所以$\ln(\cos x)\to0$，指数中的乘积趋于0，故$a=e^0=1$。`,
      exp: String.raw`看清$x^2$前的负号。指数整体趋于0，无须按$1^\infty$处理。把幂写成指数与对数的复合，直接用连续性。`,
      rubric: [
        {text: String.raw`把连续条件写成极限等于$a$`, score: 1},
        {text: String.raw`说明底数趋于1且指数趋于0时为何可以取极限`, score: 2},
        {text: String.raw`求出$a=1$`, score: 1}
      ]
    },
    {
      id: 'ch1-z-q3a',
      point: ['第1章 函数与极限', '函数极限与无穷小'],
      type: 'choice',
      score: 4,
      q: String.raw`设 $f(x)=2^x+3^x-2$，则当 $x\to0$ 时，有（　）。`,
      opts: [
        String.raw`$f(x)$ 与 $x$ 是等价无穷小`,
        String.raw`$f(x)$ 与 $x$ 同阶但非等价无穷小`,
        String.raw`$f(x)$ 是比 $x$ 高阶的无穷小`,
        String.raw`$f(x)$ 是比 $x$ 低阶的无穷小`
      ],
      ans: 'B',
      exp: String.raw`写成$(2^x-1)+(3^x-1)$，分别除以$x$，极限是$\ln2+\ln3=\ln6$。它有限且不为0，故同阶。它又不等于1，故不等价。`,
      rubric: [
        {text: '选出正确选项得4分，错选、多选、不选不得分', score: 4}
      ]
    },
    {
      id: 'ch1-z-q3b',
      point: ['第1章 函数与极限', '连续与间断'],
      type: 'choice',
      score: 4,
      q: String.raw`设 $f(x)=\dfrac{e^{\frac{1}{x}}-1}{e^{\frac{1}{x}}+1}$，则 $x=0$ 是 $f(x)$ 的（　）。`,
      opts: [
        '可去间断点',
        '跳跃间断点',
        '第二类间断点',
        '连续点'
      ],
      ans: 'B',
      exp: String.raw`从右边靠近0，$e^{1/x}\to+\infty$，分子分母同除以它得右极限1。从左边靠近时，$e^{1/x}\to0$，直接代入得左极限$-1$。两端有限但不相等，这是跳跃间断点。`,
      rubric: [
        {text: '选出正确选项得4分，错选、多选、不选不得分', score: 4}
      ]
    },
    {
      id: 'ch1-z-q4',
      point: ['第1章 函数与极限', '函数'],
      type: 'calc',
      score: 6,
      q: String.raw`*4. 设 $f(x)$ 的定义域是 $[0,1]$，求下列函数的定义域：
(1) $f(e^x)$；
(2) $f(\ln x)$；
(3) $f(\arctan x)$；
(4) $f(\cos x)$。`,
      ans: String.raw`(1) 由 $0\le e^x\le1$ 得 $x\le0$，定义域为 $(-\infty,0]$。
(2) 由 $0\le\ln x\le1$ 得 $1\le x\le e$，定义域为 $[1,e]$。
(3) 由 $0\le\arctan x\le1$ 得 $0\le x\le\tan1$，定义域为 $[0,\tan1]$。
(4) 由 $0\le\cos x\le1$ 得 $2n\pi-\dfrac{\pi}{2}\le x\le2n\pi+\dfrac{\pi}{2}\ (n\in\mathbf{Z})$，定义域为 $\bigcup_{n\in\mathbf{Z}}\left[2n\pi-\dfrac{\pi}{2},2n\pi+\dfrac{\pi}{2}\right]$。`,
      exp: String.raw`把四个内层表达式依次放进$0\le u\le1$。前三个能用单调性反解，最后一个先在单位圆上找余弦非负的半圈，再平移整周期。`,
      rubric: [
        {text: String.raw`(1) $(-\infty,0]$，1.5分`, score: 1.5},
        {text: String.raw`(2) $[1,e]$，1.5分`, score: 1.5},
        {text: String.raw`(3) $[0,\tan1]$，1.5分`, score: 1.5},
        {text: String.raw`(4) $\bigcup_{n\in\mathbf{Z}}\left[2n\pi-\dfrac{\pi}{2},2n\pi+\dfrac{\pi}{2}\right]$，1.5分`, score: 1.5}
      ]
    },
    {
      id: 'ch1-z-q5',
      point: ['第1章 函数与极限', '函数'],
      type: 'calc',
      score: 6,
      q: String.raw`*5. 设
$$f(x)=\begin{cases}0,&x\le0,\\x,&x>0,\end{cases}\quad g(x)=\begin{cases}0,&x\le0,\\-x^2,&x>0,\end{cases}$$
求 $f[f(x)]$，$g[g(x)]$，$f[g(x)]$，$g[f(x)]$。`,
      ans: String.raw`$f$保留所有非负输入，负输入变成0。因此$f(x)$再送入$f$不会变，$f(f(x))=f(x)$。
$g$的输出都不大于0。两个函数一旦接到非正数都给出0，所以$g(g(x))=f(g(x))=0$。
最后看$g(f(x))$。若$x>0$，内层直接交出$x$。若$x\le0$，内层交出0，而$g(0)=0=g(x)$。合起来$g(f(x))=g(x)$。`,
      exp: String.raw`先列出$f$和$g$各自输出的正负范围。外层拿到的值若总在同一侧，就不用逐段代入。`,
      rubric: [
        {text: String.raw`$f[f(x)]=f(x)$，1.5分`, score: 1.5},
        {text: String.raw`$g[g(x)]=0$，1.5分`, score: 1.5},
        {text: String.raw`$f[g(x)]=0$，1.5分`, score: 1.5},
        {text: String.raw`$g[f(x)]=g(x)$，1.5分`, score: 1.5}
      ]
    },
    {
      id: 'ch1-z-q6',
      answerFig: 'assets/img/answer-1-z-6.svg',
      point: ['第1章 函数与极限', '函数'],
      type: 'calc',
      score: 6,
      q: String.raw`*6. 利用 $y=\sin x$ 的图形作出下列函数的图形：
(1) $y=|\sin x|$；
(2) $y=\sin|x|$；
(3) $y=2\sin\dfrac{x}{2}$。`,
      ans: String.raw`(1) 把 $y=\sin x$ 的图形在 $x$ 轴下方的部分关于 $x$ 轴翻折到上方，$x$ 轴上方的部分不变，得到周期为 $\pi$、值域为 $[0,1]$ 的一串拱形。
(2) 因为 $\sin|-x|=\sin|x|$ 是偶函数，先画出 $y=\sin x$ 在 $x\ge0$ 的部分，再关于 $y$ 轴对称地翻到 $x<0$ 一侧，得到关于 $y$ 轴对称的波浪形。
(3) 把 $y=\sin x$ 的振幅放大为 $2$、周期由 $2\pi$ 放大为 $4\pi$，即横坐标伸长到原来的 $2$ 倍、纵坐标伸长到原来的 $2$ 倍。`,
      exp: String.raw`绝对值放在正弦外面会改变纵坐标，放在里面会改变选用哪一边的横坐标。比较$x=3\pi/2$时前两问的高度，就能发现两幅图不一样。`,
      rubric: [
        {text: String.raw`(1) 说明“$x$ 轴下方翻折到上方”并画出正确图形，2分`, score: 2},
        {text: String.raw`(2) 说明偶函数对称性并画出正确图形，2分`, score: 2},
        {text: String.raw`(3) 说明振幅与周期变化并画出正确图形，2分`, score: 2}
      ]
    },
    {
      id: 'ch1-z-q7',
      point: ['第1章 函数与极限', '函数'],
      type: 'calc',
      score: 6,
      q: String.raw`7. 把半径为 $R$ 的一圆形铁片，自圆心处剪去圆心角为 $\alpha$ 的一扇形后围成一无底圆锥。试建立这圆锥的体积 $V$ 与角 $\alpha$ 间的函数关系。`,
      ans: String.raw`剩下的扇形弧长为 $(2\pi-\alpha)R$，围成圆锥后成为底面周长，设底面半径为 $r$，则
$$2\pi r=(2\pi-\alpha)R,\quad r=\frac{(2\pi-\alpha)R}{2\pi}.$$
圆锥母线长为 $R$，高
$$h=\sqrt{R^2-r^2}=\sqrt{R^2-\frac{(2\pi-\alpha)^2R^2}{4\pi^2}}=\frac{\sqrt{4\pi\alpha-\alpha^2}}{2\pi}R.$$
所以体积
$$V=\frac{1}{3}\pi r^2h=\frac{1}{3}\pi\cdot\frac{(2\pi-\alpha)^2R^2}{4\pi^2}\cdot\frac{\sqrt{4\pi\alpha-\alpha^2}}{2\pi}R=\frac{R^3}{24\pi^2}(2\pi-\alpha)^2\sqrt{4\pi\alpha-\alpha^2},$$
定义域为 $0<\alpha<2\pi$。`,
      exp: String.raw`沿着纸片剩下的弧摸一圈，卷起来这段弧就是圆锥底面周长。原来铁片的半径变成了母线，不能直接拿它当高。`,
      rubric: [
        {text: String.raw`由弧长等于底面周长求出 $r=\dfrac{(2\pi-\alpha)R}{2\pi}$，2分`, score: 2},
        {text: String.raw`求出高 $h=\dfrac{\sqrt{4\pi\alpha-\alpha^2}}{2\pi}R$，2分`, score: 2},
        {text: String.raw`写出体积表达式并注明 $0<\alpha<2\pi$，2分`, score: 2}
      ]
    },
    {
      id: 'ch1-z-q8',
      point: ['第1章 函数与极限', '函数极限与无穷小'],
      type: 'calc',
      score: 4,
      q: String.raw`*8. 根据函数极限的定义证明 $\lim\limits_{x\to3}\dfrac{x^2-x-6}{x-3}=5$。`,
      ans: String.raw`当 $x\ne3$ 时，
$$\left|\frac{x^2-x-6}{x-3}-5\right|=\left|\frac{(x-3)(x+2)}{x-3}-5\right|=|x+2-5|=|x-3|.$$
对任意 $\varepsilon>0$，取 $\delta=\varepsilon$，当 $0<|x-3|<\delta$ 时 $\left|\dfrac{x^2-x-6}{x-3}-5\right|<\varepsilon$，所以极限为 $5$。`,
      exp: String.raw`目标误差里有一个$-5$。把原式约分后再减5，恰好能变成输入与3的距离。注意哪一步用到了$x\ne3$。`,
      rubric: [
        {text: String.raw`约分化简得 $|x-3|$，2分`, score: 2},
        {text: String.raw`取 $\delta=\varepsilon$ 并完成证明，2分`, score: 2}
      ]
    },
    {
      id: 'ch1-z-q9',
      point: ['第1章 函数与极限', '极限运算与重要极限'],
      type: 'calc',
      score: 10,
      q: String.raw`9. 求下列极限：
(1) $\lim\limits_{x\to1}\dfrac{x^2-x+1}{(x-1)^2}$；
(2) $\lim\limits_{x\to+\infty}x(\sqrt{x^2+1}-x)$；
(3) $\lim\limits_{x\to\infty}\left(\dfrac{2x+3}{2x+1}\right)^{x+1}$；
(4) $\lim\limits_{x\to0}\dfrac{\tan x-\sin x}{x^3}$；
(5) $\lim\limits_{x\to0}\left(\dfrac{a^x+b^x+c^x}{3}\right)^{\frac{1}{x}}\ (a>0,b>0,c>0)$；
(6) $\lim\limits_{x\to\frac{\pi}{2}}(\sin x)^{\tan x}$；
(7) $\lim\limits_{x\to a}\dfrac{\ln x-\ln a}{x-a}\ (a>0)$；
(8) $\lim\limits_{x\to0}\dfrac{x\tan x}{\sqrt{1-x^2}-1}$。`,
      ans: String.raw`(1)分子趋于1，分母从正侧趋于0，故为$+\infty$。
(2)乘共轭得$\frac{x}{\sqrt{x^2+1}+x}=\frac1{\sqrt{1+1/x^2}+1}\to1/2$。
(3)底数为$1+\frac1{x+1/2}$，取对数得$(x+1)\ln(1+\frac1{x+1/2})\sim\frac{x+1}{x+1/2}\to1$，所以原式趋于$e$。
(4)$\tan x-\sin x=\sin x(1-\cos x)/\cos x\sim x^3/2$，极限为$1/2$。
(5)令$u=(a^x+b^x+c^x-3)/3$，则$$\frac ux=\frac13\left(\frac{a^x-1}x+\frac{b^x-1}x+\frac{c^x-1}x\right)\to\frac{\ln(abc)}3.$$原式的对数为$\ln(1+u)/x$。利用$\ln(1+u)=u+o(u)$，它也趋于$\ln(abc)/3$，还原得$\sqrt[3]{abc}$。若$u$恒为0，原式恒为1。
(6)令$t=x-\pi/2$。取对数后为$-\cot t\ln\cos t\sim-(1/t)(-t^2/2)\to0$，故极限为1。
(7)令$t=(x-a)/a$，化为$\frac1a\frac{\ln(1+t)}t\to1/a$。
(8)分子等价于$x^2$，分母有理化为$-x^2/(\sqrt{1-x^2}+1)$，极限为$-2$。`,
      exp: String.raw`第(5)(6)问都把幂先取对数。第(5)问拆出三个$a^x-1$这一类的量。第(6)问把角平移到0附近，比较$\ln\cos t$和$\cot t$的阶。`,
      rubric: [
        {text: String.raw`(1) $\infty$，1分`, score: 1},
        {text: String.raw`(2) $\dfrac{1}{2}$，1分`, score: 1},
        {text: String.raw`(3) $e$，1分`, score: 1},
        {text: String.raw`(4) $\dfrac{1}{2}$，1分`, score: 1},
        {text: String.raw`(5) $(abc)^{\frac{1}{3}}$（取对数或凑重要极限），2分`, score: 2},
        {text: String.raw`(6) $1$，2分`, score: 2},
        {text: String.raw`(7) $\dfrac{1}{a}$，1分`, score: 1},
        {text: String.raw`(8) $-2$，1分`, score: 1}
      ]
    },
    {
      id: 'ch1-z-q10',
      point: ['第1章 函数与极限', '连续与间断'],
      type: 'calc',
      score: 4,
      q: String.raw`10. 设
$$f(x)=\begin{cases}x\sin\dfrac{1}{x},&x>0,\\a+x^2,&x\le0.\end{cases}$$
要使 $f(x)$ 在 $(-\infty,+\infty)$ 内连续，应当怎样选择数 $a$？`,
      ans: String.raw`在 $(-\infty,0)$ 与 $(0,+\infty)$ 内 $f(x)$ 连续，只需使 $x=0$ 处连续。
$$\lim_{x\to0^+}f(x)=\lim_{x\to0^+}x\sin\frac{1}{x}=0,\quad \lim_{x\to0^-}f(x)=\lim_{x\to0^-}(a+x^2)=a,\quad f(0)=a.$$
要连续须 $a=0$。所以取 $a=0$ 时 $f(x)$ 在 $(-\infty,+\infty)$ 内连续。`,
      exp: String.raw`右段的正弦没有极限，乘上$x$后振幅却在缩小。先用夹逼算右极限，再和左极限、函数值一起比较。`,
      rubric: [
        {text: String.raw`求右极限 $\lim\limits_{x\to0^+}x\sin\dfrac{1}{x}=0$，1.5分`, score: 1.5},
        {text: String.raw`求左极限与函数值均为 $a$，1.5分`, score: 1.5},
        {text: String.raw`得出 $a=0$，1分`, score: 1}
      ]
    },
    {
      id: 'ch1-z-q11',
      point: ['第1章 函数与极限', '连续与间断'],
      type: 'calc',
      score: 5,
      q: String.raw`11. 设
$$f(x)=\lim\limits_{n\to\infty}\frac{1+x}{1+x^{2n}},$$
求 $f(x)$ 的间断点，并说明间断点所属类型。`,
      ans: String.raw`当 $|x|<1$ 时 $x^{2n}\to0$，$f(x)=1+x$；
当 $|x|>1$ 时 $x^{2n}\to+\infty$，$f(x)=0$；
当 $x=-1$ 时分子为 $0$，$f(-1)=0$；
当 $x=1$ 时 $f(1)=\dfrac{2}{2}=1$。
所以
$$f(x)=\begin{cases}1+x,&|x|<1,\\0,&|x|>1\text{ 或 }x=-1,\\1,&x=1.\end{cases}$$
$x=-1$ 处：左极限 $0$，右极限 $\lim\limits_{x\to-1^+}(1+x)=0$，且 $f(-1)=0$，连续。
$x=1$ 处：左极限 $\lim\limits_{x\to1^-}(1+x)=2$，右极限 $0$，左右极限不等，所以 $x=1$ 是跳跃间断点（第一类）。`,
      exp: String.raw`$x^{2n}$只认$|x|$，但分子$1+x$能分辨正负。把$-1$和1分开算，不能因为分母对称就断定两处都是间断点。`,
      rubric: [
        {text: String.raw`正确求出分段表达式（含 $x=\pm1$ 的取值），2分`, score: 2},
        {text: String.raw`说明 $x=-1$ 处连续，1分`, score: 1},
        {text: String.raw`$x=1$ 处左右极限为 $2$ 与 $0$，判断为跳跃间断点，2分`, score: 2}
      ]
    },
    {
      id: 'ch1-z-q12',
      point: ['第1章 函数与极限', '极限运算与重要极限'],
      type: 'calc',
      score: 4,
      q: String.raw`12. 证明
$$\lim_{n\to\infty}\left(\frac{1}{\sqrt{n^2+1}}+\frac{1}{\sqrt{n^2+2}}+\cdots+\frac{1}{\sqrt{n^2+n}}\right)=1.$$`,
      ans: String.raw`记和为$S_n$。对于$1\le k\le n$，分母随$k$增大，故$$\frac1{\sqrt{n^2+n}}\le\frac1{\sqrt{n^2+k}}\le\frac1{\sqrt{n^2+1}}.$$一共$n$项，求和后再把分母里的$n$提出，得$$\frac1{\sqrt{1+1/n}}\le S_n\le\frac1{\sqrt{1+1/n^2}}.$$两端都趋于1，夹逼即得$S_n\to1$。这里不能把每项的极限0相加，因为项数也随$n$变。`,
      exp: String.raw`不用把$n$个根号逐个相加。用最大的一项替换全部项，就有了上界。用最小的替换，就有了下界。上下界各自都要乘几次？`,
      rubric: [
        {text: String.raw`写出下界 $\dfrac{n}{\sqrt{n^2+n}}$ 与上界 $1$，2分`, score: 2},
        {text: String.raw`说明下界极限为 $1$，用夹逼准则得出结论，2分`, score: 2}
      ]
    },
    {
      id: 'ch1-z-q13',
      point: ['第1章 函数与极限', '连续与间断'],
      type: 'calc',
      score: 4,
      q: String.raw`13. 证明方程 $\sin x+x+1=0$ 在开区间 $\left(-\dfrac{\pi}{2},\dfrac{\pi}{2}\right)$ 内至少有一个根。`,
      ans: String.raw`设 $f(x)=\sin x+x+1$，则 $f(x)$ 在 $\left[-\dfrac{\pi}{2},\dfrac{\pi}{2}\right]$ 上连续，且
$$f\left(-\frac{\pi}{2}\right)=-1-\frac{\pi}{2}+1=-\frac{\pi}{2}<0,\quad f\left(\frac{\pi}{2}\right)=1+\frac{\pi}{2}+1=\frac{\pi}{2}+2>0.$$
由零点定理，存在 $\xi\in\left(-\dfrac{\pi}{2},\dfrac{\pi}{2}\right)$ 使 $f(\xi)=0$，即 $\sin\xi+\xi+1=0$，所以方程在开区间内至少有一个根。`,
      exp: String.raw`把开区间两个端点代入左边，看看符号。虽然根要求在开区间里，检验连续性时用包含两端的闭区间更方便。`,
      rubric: [
        {text: String.raw`设 $f(x)=\sin x+x+1$ 并说明连续，1分`, score: 1},
        {text: String.raw`算出 $f\left(-\dfrac{\pi}{2}\right)=-\dfrac{\pi}{2}<0$，$f\left(\dfrac{\pi}{2}\right)=\dfrac{\pi}{2}+2>0$，2分`, score: 2},
        {text: String.raw`用零点定理得出结论，1分`, score: 1}
      ]
    },
    {
      id: 'ch1-z-q14',
      point: ['第1章 函数与极限', '函数'],
      type: 'calc',
      score: 8,
      q: String.raw`14. 如果存在直线 $L:y=kx+b$，使得当 $x\to\infty$（或 $x\to+\infty$，$x\to-\infty$）时，曲线 $y=f(x)$ 上的动点 $M(x,y)$ 到直线 $L$ 的距离 $d(M,L)\to0$，则称 $L$ 为曲线 $y=f(x)$ 的渐近线。当直线 $L$ 的斜率 $k\ne0$ 时，称 $L$ 为斜渐近线。
(1) 证明：直线 $L:y=kx+b$ 为曲线 $y=f(x)$ 的渐近线的充分必要条件是
$$k=\lim_{x\to\infty}\frac{f(x)}{x},\quad b=\lim_{x\to\infty}[f(x)-kx]$$
（极限过程也可换为 $x\to+\infty$ 或 $x\to-\infty$）。
(2) 求曲线 $y=(2x-1)e^{\frac{1}{x}}$ 的斜渐近线。`,
      ans: String.raw`(1) 只证 $x\to+\infty$ 的情形，其余类似。
必要性：设 $L:y=kx+b$ 是曲线 $y=f(x)$ 当 $x\to+\infty$ 时的渐近线，则 $d(M,L)\to0$。点 $M(x,f(x))$ 到直线 $kx-y+b=0$ 的距离为
$$d=\frac{|f(x)-(kx+b)|}{\sqrt{1+k^2}},$$
所以 $d\to0$ 等价于 $\lim\limits_{x\to+\infty}[f(x)-kx-b]=0$。于是
$$\lim_{x\to+\infty}[f(x)-kx]=\lim_{x\to+\infty}\{[f(x)-kx-b]+b\}=b,$$
$$\lim_{x\to+\infty}\frac{f(x)}{x}=\lim_{x\to+\infty}\left\{\frac{1}{x}[f(x)-kx]+k\right\}=k.$$
充分性：若上述两式成立，则 $b=\lim\limits_{x\to+\infty}[f(x)-kx]$，即 $\lim\limits_{x\to+\infty}[f(x)-kx-b]=0$，从而 $d=\dfrac{|f(x)-kx-b|}{\sqrt{1+k^2}}\to0$，所以 $L$ 是渐近线。$k=0$ 时上述推导同样适用，得到水平渐近线。
(2) 对 $f(x)=(2x-1)e^{\frac{1}{x}}$，
$$k=\lim_{x\to\infty}\frac{f(x)}{x}=\lim_{x\to\infty}\left(2-\frac{1}{x}\right)e^{\frac{1}{x}}=2.$$
$$b=\lim_{x\to\infty}[f(x)-2x]=\lim_{x\to\infty}\left[(2x-1)e^{\frac{1}{x}}-2x\right]=\lim_{x\to\infty}2x\left(e^{\frac{1}{x}}-1\right)-\lim_{x\to\infty}e^{\frac{1}{x}}.$$
令 $u=\dfrac{1}{x}$，则 $2x\left(e^{\frac{1}{x}}-1\right)=2\cdot\dfrac{e^u-1}{u}\to2$，又 $e^{\frac{1}{x}}\to1$，所以 $b=2-1=1$。
故斜渐近线为 $y=2x+1$。`,
      exp: String.raw`点到直线的距离只比竖直方向的误差多一个固定因子。把$f(x)$写成$kx+b$加上趋于0的余量，先除以$x$找斜率，再减去$kx$找截距。`,
      rubric: [
        {text: String.raw`(1) 必要性：由 $d\to0$ 得 $f(x)-kx-b\to0$，再分别求出 $b$ 与 $k$，3分`, score: 3},
        {text: String.raw`(1) 充分性：由两式推出 $d\to0$，并说明 $k=0$ 也成立，2分`, score: 2},
        {text: String.raw`(2) 求出 $k=2$，1分`, score: 1},
        {text: String.raw`(2) 求出 $b=1$（含换元求极限），1.5分`, score: 1.5},
        {text: String.raw`(2) 写出斜渐近线 $y=2x+1$，0.5分`, score: 0.5}
      ]
    }
  ]
};
