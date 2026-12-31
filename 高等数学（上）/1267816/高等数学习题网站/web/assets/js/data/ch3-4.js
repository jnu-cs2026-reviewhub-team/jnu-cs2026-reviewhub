/* 高等数学第3章 习题3-4 函数的单调性与曲线的凹凸性。（16题）。 */
export default {
  id: 'ch3-4',
  name: '习题3-4 函数的单调性与曲线的凹凸性',
  questions: [
    {
      id: 'ch3-4-q1',
      point: ['第3章 微分中值定理与导数的应用', '单调性、极值与最值'],
      type: 'calc',
      score: 6,
      q: String.raw`判定函数 $f(x)=\arctan x-x$ 的单调性。`,
      ans: String.raw`$f'(x)=1/(1+x^2)-1=-x^2/(1+x^2)$。在0两侧它都为负，只在原点等于0，所以左右两段都严格递减。由于两段在0处连续接上，整个实数轴上严格递减。`,
      exp: String.raw`把导数通分再判断符号。只有一个点斜率为0，能不能让整条曲线在某段上保持水平？`,
      rubric: [
        {text: String.raw`化简导数并确定唯一零点`, score: 3},
        {text: String.raw`说明过零点仍保持严格递减`, score: 3}
      ]
    },
    {
      id: 'ch3-4-q2',
      point: ['第3章 微分中值定理与导数的应用', '单调性、极值与最值'],
      type: 'calc',
      score: 6,
      q: String.raw`判定函数 $f(x)=x+\cos x$ 的单调性。`,
      ans: String.raw`$f'(x)=1-\sin x\ge0$，所以函数不减。若有$x_1<x_2$且函数值相等，不减性就迫使它在这整个区间为常数，导数处处为0。但斜率只在$x=\pi/2+2k\pi$处为0，无法铺满一区间。故函数在实数轴上严格递增。`,
      exp: String.raw`斜率$1-\sin x$有无穷多个零点。要区分零点有无穷多个和某一整段斜率都为0。`,
      rubric: [
        {text: String.raw`求导并列出导数零点`, score: 3},
        {text: String.raw`排除常值区间，得到严格递增`, score: 3}
      ]
    },
    {
      id: 'ch3-4-q3',
      point: ['第3章 微分中值定理与导数的应用', '单调性、极值与最值'],
      type: 'calc',
      score: 10,
      q: String.raw`确定下列函数的单调区间：
(1) $y=2x^3-6x^2-18x-7$；　(2) $y=2x+\dfrac{8}{x}\quad(x>0)$；
(3) $y=\dfrac{10}{4x^3-9x^2+6x}$；
(4) $y=\ln(x+\sqrt{1+x^2})$；
(5) $y=(x-1)(x+1)^3$；
(6) $y=\sqrt[3]{(2x-a)(a-x)^2}\quad(a>0)$；
(7) $y=x^n\mathrm{e}^{-x}\quad(n>0,x\geqslant0)$；
(8) $y=x+|\sin 2x|$。`,
      ans: String.raw`(1)$y'=6(x-3)(x+1)$。在$(-\infty,-1]$、$[3,+\infty)$递增，在$[-1,3]$递减。
(2)$y'=2-8/x^2$，在$(0,2]$递减，在$[2,+\infty)$递增。负根不在定义域内。
(3)记分母为$D=x(4x^2-9x+6)$，二次因子的判别式为$-15$，故只需排除0。$y'=-120(x-1/2)(x-1)/D^2$，在$[1/2,1]$递增，在$(-\infty,0)$、$(0,1/2]$、$[1,+\infty)$递减。前两段不能跨0合并。
(4)对数的真数在实数轴上恒正，求导约分后$y'=1/\sqrt{1+x^2}>0$，全程递增。
(5)$y'=4(x+1)^2(x-1/2)$。在$-1$处只有水平切线，斜率没有变号。故在$(-\infty,1/2]$递减，在$[1/2,+\infty)$递增。
(6)立方根保序，只需看$u=(2x-a)(a-x)^2$。$u'=2(a-x)(2a-3x)$，因而原函数在$(-\infty,2a/3]$、$[a,+\infty)$递增，在$[2a/3,a]$递减。$x=a/2$虽不可导，却没改变增减方向。
(7)$x>0$时$y'=x^{n-1}e^{-x}(n-x)$。前两因子为正，故在$[0,n]$递增，在$[n,+\infty)$递减。这里靠连续性补上端点0，不要求那里可导。
(8)写$x=k\pi/2+t$，其中$0\le t\le\pi/2$，$k$为整数。因$|\sin2x|=\sin2t$，只需研究$t+\sin2t$。其导数$1+2\cos2t$在$t=\pi/3$由正变负。故每段都在$[k\pi/2,k\pi/2+\pi/3]$递增，在$[k\pi/2+\pi/3,(k+1)\pi/2]$递减。`,
      exp: String.raw`(3)先找定义域的断点。(5)导数的平方因子不会改变正负。(6)立方根严格递增，可直接研究根号内的多项式。(8)先在$[0,\pi/2]$做，再把分段规律平移。`,
      rubric: [
        {text: String.raw`(1)区分两个驻点内外`, score: 1},
        {text: String.raw`(2)在正半轴取分界点`, score: 1},
        {text: String.raw`(3)不能跨越分母零点`, score: 1},
        {text: String.raw`(4)确认全程递增`, score: 1},
        {text: String.raw`(5)平方因子不改变增减`, score: 1},
        {text: String.raw`(6)正确找出两处变向，合并$a/2$两侧`, score: 2},
        {text: String.raw`(7)取$n$为分界点`, score: 1},
        {text: String.raw`(8)确定一段内的变向点并平移到所有区间`, score: 2}
      ]
    },
    {
      id: 'ch3-4-q4',
      fig: ['assets/img/fig3-9.png', 'assets/img/fig3-10.png'],
      point: ['第3章 微分中值定理与导数的应用', '函数图形与曲率'],
      type: 'calc',
      score: 8,
      q: String.raw`设函数 $f(x)$ 在定义域内可导，$y=f(x)$ 的图形如图 3-9 所示，则导函数 $f'(x)$ 的图形为图 3-10 中所示的四个图形中的哪一个？`,
      ans: String.raw`图3-9的左半支从左向右一直上升，哪怕函数值为负，斜率仍不为负。图3-10的(a)(c)在负半轴上都有一段低于横轴，可以排除。
右半支先升到峰顶，再降到谷底，随后又上升。峰顶和谷底之间有一段负斜率，且在靠近$0$的右侧曲线向上。图(b)刚好在零点右侧画成负斜率，图(d)才符合先正、再负、再正的顺序，所以选(d)。`,
      exp: String.raw`把图3-9横轴以下的部分也看作斜坡，向右走时是上坡还是下坡？再标出右半支两个水平切点，观察导数曲线要怎样穿过横轴。`,
      rubric: [
        {text: String.raw`用左半支的斜率排除(a)(c)`, score: 3},
        {text: String.raw`判断右半支的增减顺序及导数零点`, score: 3},
        {text: String.raw`选(d)并说明(b)错在哪里`, score: 2}
      ]
    },
    {
      id: 'ch3-4-q5',
      point: ['第3章 微分中值定理与导数的应用', '单调性、极值与最值'],
      type: 'calc',
      score: 10,
      q: String.raw`证明下列不等式：
(1) 当 $x>0$ 时，$1+\dfrac{1}{2}x>\sqrt{1+x}$；
(2) 当 $x>0$ 时，$1+x\ln(x+\sqrt{1+x^2})>\sqrt{1+x^2}$；
(3) 当 $0<x<\dfrac{\pi}{2}$ 时，$\sin x+\tan x>2x$；
(4) 当 $0<x<\dfrac{\pi}{2}$ 时，$\tan x>x+\dfrac{1}{3}x^3$；
(5) 当 $x>4$ 时，$2^x>x^2$。`,
      ans: String.raw`(1)两边都为正，平方后左减右为$(1+x/2)^2-(1+x)=x^2/4>0$，故左边较大。
(2)令$F$为左边减右边，$F(0)=0$。利用$[\ln(x+\sqrt{1+x^2})]'=1/\sqrt{1+x^2}$，乘积求导多出的$x/\sqrt{1+x^2}$与根式的导数相消，留下$F'(x)=\ln(x+\sqrt{1+x^2})>0$，故$F(x)>0$。
(3)令$G=\sin x+\tan x-2x$。$G(0)=0$，且$$G'=\tan^2x-(1-\cos x)>\sin^2x-(1-\cos x)=\cos x(1-\cos x)>0.$$这里用到$0<\cos x<1$，因此$G(x)>0$。
(4)因$(\tan x-x)'=\tan^2x>0$且零点处函数值为0，得$\tan x>x$。现在令$H=\tan x-x-x^3/3$，则$H'=(\tan x-x)(\tan x+x)>0$，又$H(0)=0$，故$H(x)>0$。
(5)两边在4处相等。令$P(x)=x\ln2-2\ln x$，则$P(4)=0$，当$x>4$时$P'(x)=\ln2-2/x>\ln2-1/2>0$。最后一步可由对$\ln t$在$[1,2]$上用中值定理得到。故$P(x)>0$，即$2^x>x^2$。`,
      exp: String.raw`先找两边相等的起点，再研究哪边增长更快。(3)导数里可以凑出$\tan^2x-(1-\cos x)$。(4)先证$\tan x>x$。(5)指数和幂相比较，取对数会简单得多。`,
      rubric: [
        {text: String.raw`(1)同号平方或作差求导`, score: 2},
        {text: String.raw`(2)看出两项导数相消`, score: 2},
        {text: String.raw`(3)证明差函数导数为正`, score: 2},
        {text: String.raw`(4)先建立正切与自变量的大小关系`, score: 2},
        {text: String.raw`(5)取对数比较并从4出发`, score: 2}
      ]
    },
    {
      id: 'ch3-4-q6',
      point: ['第3章 微分中值定理与导数的应用', '单调性、极值与最值'],
      type: 'calc',
      score: 6,
      q: String.raw`讨论方程 $\ln x=ax$（其中 $a>0$）有几个实根？`,
      ans: String.raw`因$a>0$，根只能在$x>1$。令$g(x)=(\ln x)/x$，则$g'(x)=(1-\ln x)/x^2$，所以$g$从$g(1)=0$严格上升至$g(e)=1/e$，之后严格下降并趋于0。水平线$y=a$在$0<a<1/e$时与两段各相交一次，有两个实根。$a=1/e$时只在$x=e$接触，有一个实根。$a>1/e$时无实根。`,
      exp: String.raw`除以$x$后把$a$看成一条水平线。先确定这条线在哪些范围才可能与$y=\ln x/x$相交。`,
      rubric: [
        {text: String.raw`限定根的范围并找到极大点`, score: 2},
        {text: String.raw`确认两端行为和两侧单调性`, score: 2},
        {text: String.raw`按$1/e$分三种情况`, score: 2}
      ]
    },
    {
      id: 'ch3-4-q7',
      point: ['第3章 微分中值定理与导数的应用', '单调性、极值与最值'],
      type: 'calc',
      score: 6,
      q: String.raw`单调函数的导函数是否必为单调函数？研究下面的例子：
$$f(x)=x+\sin x.$$`,
      ans: String.raw`$f'(x)=1+\cos x\ge0$，只有在奇数倍$\pi$处为零，故$f$严格递增。但$f'(0)=2$、$f'(\pi)=0$、$f'(2\pi)=2$，导数先变小再变大。原函数一直上升，不妨碍上升的速度忽快忽慢。`,
      exp: String.raw`原函数单调只说明导数的符号受到限制。分别算导数在$0,\pi,2\pi$三个点的值，看它一直朝一个方向变吗？`,
      rubric: [
        {text: String.raw`证明原函数递增`, score: 3},
        {text: String.raw`用三点或两个区间证明导数不单调`, score: 3}
      ]
    },
    {
      id: 'ch3-4-q8',
      point: ['第3章 微分中值定理与导数的应用', '单调性、极值与最值'],
      type: 'calc',
      score: 8,
      q: String.raw`设 $I$ 为任一无穷区间，函数 $f(x)$ 在区间 $I$ 上连续，$I$ 内可导。试证明：如果 $f(x)$ 在 $I$ 的任一有限的子区间上 $f'(x)\geqslant0$（或 $f'(x)\leqslant0$），且等号仅在有限多个点处成立，那么 $f(x)$ 在区间 $I$ 上单调增加（或单调减少）。`,
      ans: String.raw`只证$f'\ge0$。任取$u<v$属于$I$，在$[u,v]$上用拉格朗日中值定理得$f(v)-f(u)=f'(\xi)(v-u)\ge0$，所以$f$不减。若$f(u)=f(v)$，则对任何$u<t<v$都有$f(u)\le f(t)\le f(v)$，只能处处相等。这就让$f'$在整个$(u,v)$上为0，与有限区间内只有有限个零点矛盾。故$f(u)<f(v)$。若$f'\le0$，把刚才的证明用于$-f$即可。`,
      exp: String.raw`一次中值定理只能直接得到“不减”。假如两点同高，不减条件会迫使它们之间所有函数值怎样？`,
      rubric: [
        {text: String.raw`在任意有限区间先证不减`, score: 3},
        {text: String.raw`说明等号将迫使整段导数为零`, score: 3},
        {text: String.raw`排除等号并处理反向情况`, score: 2}
      ]
    },
    {
      id: 'ch3-4-q9',
      point: ['第3章 微分中值定理与导数的应用', '函数图形与曲率'],
      type: 'calc',
      score: 10,
      q: String.raw`判定下列曲线的凹凸性：
(1) $y=4x-x^2$；　(2) $y=\mathrm{sh}\,x$；
(3) $y=x+\dfrac{1}{x}\quad(x>0)$；　(4) $y=x\arctan x$。`,
      ans: String.raw`(1) $y'=4-2x,y''=-2<0$. 故曲线 $y=4x-x^2$ 在 $(-\infty,+\infty)$ 内是凸的.
(2) $y'=\mathrm{ch}\,x,y''=\mathrm{sh}\,x$，令 $y''=0$，得 $x=0$.
当 $-\infty<x<0$ 时，$y''<0$，曲线 $y=\mathrm{sh}\,x$ 在 $(-\infty,0]$ 上是凸的.
当 $0<x<+\infty$ 时，$y''>0$，曲线 $y=\mathrm{sh}\,x$ 在 $[0,+\infty)$ 上是凹的.
(3) $y'=1-\dfrac{1}{x^2},y''=\dfrac{2}{x^3}>0(x>0)$，故曲线 $y=x+\dfrac{1}{x}$ 在 $(0,+\infty)$ 内是凹的.
(4) $y'=\arctan x+\dfrac{x}{1+x^2},y''=\dfrac{1}{1+x^2}+\dfrac{1+x^2-x\cdot2x}{(1+x^2)^2}=\dfrac{2}{(1+x^2)^2}>0$，
故曲线 $y=x\arctan x$ 在 $(-\infty,+\infty)$ 内是凹的.`,
      exp: String.raw`先看二阶导数的符号。按本书用语，斜率递增、图像向上弯称为凹，斜率递减、图像向下弯称为凸。(4)别漏掉前面的$x$。`,
      rubric: [
        {text: String.raw`(1)二次函数的弯曲方向`, score: 2},
        {text: String.raw`(2)双曲正弦在零点两侧的符号`, score: 3},
        {text: String.raw`(3)只考虑正半轴`, score: 2},
        {text: String.raw`(4)积求两次导数并化简`, score: 3}
      ]
    },
    {
      id: 'ch3-4-q10',
      point: ['第3章 微分中值定理与导数的应用', '函数图形与曲率'],
      type: 'calc',
      score: 10,
      q: String.raw`求下列函数图形的拐点及凹或凸的区间：
(1) $y=x^3-5x^2+3x+5$；　(2) $y=x\mathrm{e}^{-x}$；
(3) $y=(x+1)^4+\mathrm{e}^x$；　(4) $y=\ln(x^2+1)$；
(5) $y=\mathrm{e}^{\arctan x}$；　(6) $y=x^4(12\ln x-7)$。`,
      ans: String.raw`(1) $y'=3x^2-10x+3,y''=6x-10$，令 $y''=0$ 得 $x=\dfrac{5}{3}$.
当 $-\infty<x<\dfrac{5}{3}$ 时，$y''<0$，因此曲线在 $\left(-\infty,\dfrac{5}{3}\right]$ 上是凸的；当 $\dfrac{5}{3}<x<+\infty$ 时，$y''>0$，因此曲线在 $\left[\dfrac{5}{3},+\infty\right)$ 上是凹的. 故点 $\left(\dfrac{5}{3},\dfrac{20}{27}\right)$ 为拐点.
(2) $y'=\mathrm{e}^{-x}-x\mathrm{e}^{-x}=(1-x)\mathrm{e}^{-x},y''=-\mathrm{e}^{-x}+(1-x)(-\mathrm{e}^{-x})=\mathrm{e}^{-x}(x-2)$.
令 $y''=0$，得 $x=2$.
当 $-\infty<x<2$ 时，$y''<0$，因此曲线在 $(-\infty,2]$ 上是凸的；当 $2<x<+\infty$ 时，$y''>0$，因此曲线在 $(2,+\infty)$ 上是凹的. 故点 $\left(2,\dfrac{2}{\mathrm{e}^2}\right)$ 为拐点.
(3) $y'=4(x+1)^3+\mathrm{e}^x,y''=12(x+1)^2+\mathrm{e}^x>0$，因此曲线在 $(-\infty,+\infty)$ 内是凹的，曲线没有拐点.
(4) $y'=\dfrac{2x}{x^2+1},y''=\dfrac{2(x^2+1)-2x\cdot2x}{(x^2+1)^2}=\dfrac{-2(x-1)(x+1)}{(x^2+1)^2}$.
令 $y''=0$，得 $x_1=-1,x_2=1$.
当 $-\infty<x<-1$ 时，$y''<0$，因此曲线在 $(-\infty,-1]$ 上是凸的；当 $-1<x<1$ 时，$y''>0$，因此曲线在 $[-1,1]$ 上是凹的；当 $1<x<+\infty$ 时，$y''<0$，因此曲线在 $[1,+\infty)$ 上是凸的. 曲线有两个拐点，分别为 $(-1,\ln 2),(1,\ln 2)$.
(5) $y'=\mathrm{e}^{\arctan x}\dfrac{1}{1+x^2},y''=\dfrac{-2\mathrm{e}^{\arctan x}\left(x-\dfrac{1}{2}\right)}{(1+x^2)^2}$，令 $y''=0$，得 $x=\dfrac{1}{2}$.
当 $-\infty<x<\dfrac{1}{2}$ 时，$y''>0$，因此曲线在 $\left(-\infty,\dfrac{1}{2}\right]$ 上是凹的；当 $\dfrac{1}{2}<x<+\infty$ 时，$y''<0$，因此曲线在 $\left[\dfrac{1}{2},+\infty\right)$ 上是凸的. 故点 $\left(\dfrac{1}{2},\mathrm{e}^{\arctan \frac{1}{2}}\right)$ 为拐点.
(6) $y'=4x^3(12\ln x-7)+x^4\cdot12\dfrac{1}{x}=4x^3(12\ln x-4)$，
$$y''=12x^2(12\ln x-4)+4x^3\cdot12\frac{1}{x}=144x^2\ln x(x>0).$$
令 $y''=0$，得 $x=1$.
当 $0<x<1$ 时，$y''<0$，因此曲线在 $(0,1]$ 上是凸的；当 $1<x<+\infty$ 时，$y''>0$，因此曲线在 $[1,+\infty)$ 上是凹的. 故点 $(1,-7)$ 为拐点.`,
      exp: String.raw`先从$y''$中去掉始终为正的因子，再判断哪几个零点真的变号。拐点的纵坐标要代回原函数。(6)还要注意对数的定义域。`,
      rubric: [
        {text: String.raw`(1)三次函数拐点和两侧凹凸`, score: 2},
        {text: String.raw`(2)从指数积中找变号点`, score: 2},
        {text: String.raw`(3)二阶导数没有零点`, score: 1},
        {text: String.raw`(4)两个拐点和中间、外侧的凹凸`, score: 2},
        {text: String.raw`(5)合并出因子$1-2x$`, score: 2},
        {text: String.raw`(6)正半轴上由对数定符号`, score: 1}
      ]
    },
    {
      id: 'ch3-4-q11',
      point: ['第3章 微分中值定理与导数的应用', '单调性、极值与最值'],
      type: 'calc',
      score: 10,
      q: String.raw`利用函数图形的凹凸性，证明下列不等式：
(1) $\dfrac{1}{2}(x^n+y^n)>\left(\dfrac{x+y}{2}\right)^n\quad(x>0,y>0,x\neq y,n>1)$；
(2) $\dfrac{\mathrm{e}^x+\mathrm{e}^y}{2}>\mathrm{e}^{\frac{x+y}{2}}\quad(x\neq y)$；
(3) $x\ln x+y\ln y>(x+y)\ln\dfrac{x+y}{2}\quad(x>0,y>0,x\neq y)$。`,
      ans: String.raw`对$f''>0$的函数，曲线在两端点连成的弦的下方。横坐标取中点$m=(x+y)/2$，弦上的高度等于两端函数值的平均，故$x\ne y$时$$\frac{f(x)+f(y)}2>f(m).$$
(1)选$f(t)=t^n$。正半轴上$f''(t)=n(n-1)t^{n-2}>0$，代入得$(x^n+y^n)/2>m^n$。
(2)选$f(t)=e^t$。因$f''(t)=e^t>0$，故$(e^x+e^y)/2>e^m$。
(3)选$f(t)=t\ln t$。由$f''(t)=1/t>0$得$(x\ln x+y\ln y)/2>m\ln m$，再把两边乘2就是原式。`,
      exp: String.raw`把每个不等式改写成“两个函数值的平均”和“平均数处的函数值”相比较。第三问先把两边除以2，才能看出要选哪个函数。`,
      rubric: [
        {text: String.raw`说明弦中点与曲线上对应点的严格高低关系`, score: 2},
        {text: String.raw`(1)验证幂函数二阶导数为正`, score: 3},
        {text: String.raw`(2)验证指数函数并代入`, score: 2},
        {text: String.raw`(3)选择$t\ln t$并消去分母2`, score: 3}
      ]
    },
    {
      id: 'ch3-4-q12',
      point: ['第3章 微分中值定理与导数的应用', '函数图形与曲率'],
      type: 'calc',
      score: 6,
      q: String.raw`试证明曲线 $y=\dfrac{x-1}{x^2+1}$ 有三个拐点位于同一直线上。`,
      ans: String.raw`两次求导得$$y'=\frac{-x^2+2x+1}{(x^2+1)^2},\qquad y''=\frac{2(x+1)(x^2-4x+1)}{(x^2+1)^3}.$$分母恒正，分子有三个不同的一次零点$-1,2-\sqrt3,2+\sqrt3$，所以每一处都变号，确有三个拐点。
要找它们共用的直线，看分子里的三次式如何除以原函数的分母。多项式除法给出$$ (x+1)(x^2-4x+1)=(x-3)(x^2+1)-4(x-1).$$在三个拐点处左边都为0。两边除以$x^2+1$，得$x-3=4y$，故三点共线。`,
      exp: String.raw`求出二阶导数后保留它的分子多项式。三个拐点的横坐标都让这个多项式为0，可以同时用它们化简$y$，不必代三次根式。`,
      rubric: [
        {text: String.raw`分解二阶导数分子`, score: 2},
        {text: String.raw`证明三个零点都变号`, score: 2},
        {text: String.raw`得到共同直线$4y=x-3$`, score: 2}
      ]
    },
    {
      id: 'ch3-4-q13',
      point: ['第3章 微分中值定理与导数的应用', '函数图形与曲率'],
      type: 'calc',
      score: 6,
      q: String.raw`问 $a,b$ 为何值时，点 $(1,3)$ 为曲线 $y=ax^3+bx^2$ 的拐点？`,
      ans: String.raw`$(1,3)$在曲线上给出$a+b=3$。多项式的二阶导数连续，若在1处改变凹凸，必有$y''(1)=6a+2b=0$。联立得$a=-3/2$、$b=9/2$。这时$y''=9(1-x)$，从正变负，确认$(1,3)$是拐点。`,
      exp: String.raw`先用点在曲线上、二阶导数在此为零列出两个一次方程。解出系数后再看二阶导数是否变号。`,
      rubric: [
        {text: String.raw`代入点坐标`, score: 2},
        {text: String.raw`用二阶导数为零解出两系数`, score: 2},
        {text: String.raw`代回验证变号`, score: 2}
      ]
    },
    {
      id: 'ch3-4-q14',
      point: ['第3章 微分中值定理与导数的应用', '函数图形与曲率'],
      type: 'calc',
      score: 8,
      q: String.raw`试决定曲线 $y=ax^3+bx^2+cx+d$ 中的 $a,b,c,d$，使得 $x=-2$ 处曲线有水平切线，$(1,-10)$ 为拐点，且点 $(-2,44)$ 在曲线上。`,
      ans: String.raw`以拐点为中心，设$u=x-1$。因$y(1)=-10$、$y''(1)=0$，三次式可写成$y=Au^3+Bu-10$。在$x=-2$处有$u=-3$。水平切线给出$27A+B=0$，点在曲线上又给出$-27A-3B=54$。联立得$A=1,B=-27$。展开为$$y=(x-1)^3-27(x-1)-10=x^3-3x^2-24x+16.$$此时$y''=6(x-1)$确实变号，所以$(a,b,c,d)=(1,-3,-24,16)$。`,
      exp: String.raw`拐点横坐标是1，改按$x-1$的幂写三次多项式，会立刻确定常数项和二次项。`,
      rubric: [
        {text: String.raw`用两个点的坐标`, score: 2},
        {text: String.raw`写出水平切线和二阶导数条件`, score: 2},
        {text: String.raw`解出四个系数`, score: 3},
        {text: String.raw`确认二阶导数变号`, score: 1}
      ]
    },
    {
      id: 'ch3-4-q15',
      point: ['第3章 微分中值定理与导数的应用', '函数图形与曲率'],
      type: 'calc',
      score: 6,
      q: String.raw`试决定 $y=k(x^2-3)^2$ 中 $k$ 的值，使曲线的拐点处的法线通过原点。`,
      ans: String.raw`$k=0$时是直线，没有拐点。$k\ne0$时$y'=4kx(x^2-3)$，$y''=12k(x-1)(x+1)$。两个单根处都变号，故拐点是$(\pm1,4k)$。在$(1,4k)$处切线斜率为$-8k$，过此点和原点的直线斜率为$4k$。垂直要求$(-8k)(4k)=-1$，解得$k=\pm\sqrt2/8$。曲线关于纵轴对称，另一拐点的法线也经过原点。`,
      exp: String.raw`曲线关于纵轴对称，算出右侧拐点就够了。连结它与原点，如果这条线是法线，斜率乘积应等于多少？`,
      rubric: [
        {text: String.raw`排除零值并确定两个拐点`, score: 2},
        {text: String.raw`列出垂直条件`, score: 2},
        {text: String.raw`保留正负两解并说明另一点也成立`, score: 2}
      ]
    },
    {
      id: 'ch3-4-q16',
      point: ['第3章 微分中值定理与导数的应用', '函数图形与曲率'],
      type: 'calc',
      score: 8,
      q: String.raw`设 $y=f(x)$ 在 $x=x_0$ 的某邻域内具有三阶连续导数，如果 $f''(x_0)=0$，而 $f'''(x_0)\neq0$，试问 $(x_0,f(x_0))$ 是否为拐点？为什么？`,
      ans: String.raw`是拐点。因为$f''(x_0)=0$，由导数定义有$$\lim_{h\to0}\frac{f''(x_0+h)}h=f'''(x_0)\ne0.$$当$h$足够小时，商的符号固定。把分母$h$乘回去，$h$变号时$f''(x_0+h)$也随之变号。因此曲线在$x_0$两侧凹凸相反。单有$f''(x_0)=0$还不够，例如$x^4$在0处就没有变号。`,
      exp: String.raw`把$f''$看作一条新曲线，它在$x_0$处经过横轴且斜率不为零。这样的曲线会从横轴一侧穿到另一侧吗？`,
      rubric: [
        {text: String.raw`由三阶导数非零确定差商符号`, score: 3},
        {text: String.raw`说明二阶导数在两侧异号`, score: 3},
        {text: String.raw`据此判定拐点`, score: 2}
      ]
    }
  ]
};
