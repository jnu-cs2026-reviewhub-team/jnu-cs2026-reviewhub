/* 模拟考试客观题版本：由课后习题就地改造，独立id，src指向原题。 */
export default {
  id: 'o-ch2-6',
  name: '总习题二',
  questions: [
    {
      id: 'o-ch2-6-q1',
      src: 'ch2-6-q1',
      point: ['第2章 导数与微分', '导数概念与可导性'],
      type: 'choice',
      score: 2,
      q: String.raw`$f(x)$ 在点 $x_0$ 可导是 $f(x)$ 在点 $x_0$ 连续的（　）。`,
      opts: [String.raw`充分必要条件`, String.raw`充分而不必要条件`, String.raw`既不充分也不必要条件`, String.raw`必要而不充分条件`],
      ans: 'B',
      exp: String.raw`可导时$f(x_0+h)-f(x_0)=f'(x_0)h+o(h)$趋于0，因此可导足以推出连续。反过来看，$|x|$在0处连续，左右斜率却不同，可见连续并不要求可导。`,
      rubric: []
    },
    {
      id: 'o-ch2-6-q2',
      src: 'ch2-6-q2',
      point: ['第2章 导数与微分', '导数概念与可导性'],
      type: 'choice',
      score: 2,
      q: String.raw`设 $f(x)=x(x+1)(x+2)\cdots(x+n)$（$n\geqslant2$），则 $f'(0)=$（　）。`,
      opts: [String.raw`$0$`, String.raw`$(n-1)!$`, String.raw`$n!$`, String.raw`$(n+1)!$`],
      ans: 'C',
      exp: String.raw`$f(0)=0$，写差商$f(h)/h$时最前面的$h$消掉了。其余因子依次趋于$1,2,\ldots,n$。一共有$n$个因子留下，最大一个是$n$。`,
      rubric: []
    },
    {
      id: 'o-ch2-6-q3',
      src: 'ch2-6-q3',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'choice',
      score: 3,
      q: String.raw`设 $f(x)$ 在 $x=a$ 的某邻域内有定义，则 $f(x)$ 在 $x=a$ 处可导的一个充分条件是（　）。`,
      opts: [String.raw`$\lim\limits_{h\to0}\dfrac{f(a+2h)-f(a+h)}{h}$ 存在`, String.raw`$\lim\limits_{h\to0}\dfrac{f(a)-f(a-h)}{h}$ 存在`, String.raw`$\lim\limits_{h\to0}\dfrac{f(a+h)-f(a-h)}{2h}$ 存在`, String.raw`$\lim\limits_{h\to+\infty}h\left[f\left(a+\dfrac{1}{h}\right)-f(a)\right]$ 存在`],
      ans: 'B',
      exp: String.raw`把$\frac{f(a)-f(a-h)}h$的分子分母同时变号，再令$t=-h$，就得到两侧差商。只让$1/h$从右趋零只说明右可导。其余两式都没用到$f(a)$，改掉这一个点的值不影响它们，却能破坏连续性。`,
      rubric: []
    },
    {
      id: 'o-ch2-6-q6-s1',
      src: 'ch2-6-q6',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'fill',
      auto: false,
      score: 5,
      q: String.raw`求下列函数 $f(x)$ 的 $f'_+(0)$ 及 $f'_-(0)$，又 $f'(0)$ 是否存在：
$f(x)=\begin{cases}
\sin x, & x<0,\\
\ln(1+x), & x\geqslant0;
\end{cases}$
______`,
      ans: String.raw`$f'_+(0)=f'_-(0)=1$，故$f'(0)=1$。`,
      exp: String.raw`先从包含0的分支取$f(0)=\ln1=0$。右差商为$\ln(1+h)/h$，左差商为$\sin h/h$，两个基本极限都是1。两段表达式不同，仍可以有相同切线。`,
      rubric: []
    },
    {
      id: 'o-ch2-6-q6-s2',
      src: 'ch2-6-q6',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'choice',
      score: 5,
      q: String.raw`设$f(0)=0$，$x\ne0$时$f(x)=x/(1+e^{1/x})$。按右导数、左导数的顺序，$(f'_+(0),f'_-(0))$为（　）。`,
      opts: [String.raw`$(0,1)$`, String.raw`$(1,0)$`, String.raw`$(1,1)$`, String.raw`$(0,0)$`],
      ans: 'A',
      exp: String.raw`差商约成$1/(1+e^{1/h})$。从右边靠近时$1/h\to+\infty$，差商趋于0。从左边靠近时指数函数趋于0，差商趋于1。两侧不等，$f'(0)$不存在。`,
      rubric: []
    },
    {
      id: 'o-ch2-6-q8-s1',
      src: 'ch2-6-q8',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'choice',
      score: 2,
      q: String.raw`在$\cos x\ne0$时，$y=\arcsin(\sin x)$的导数为（　）。`,
      opts: [String.raw`$1$`, String.raw`$-1$`, String.raw`$\frac{\cos x}{|\cos x|}$`, String.raw`$\frac{\sin x}{|\sin x|}$`],
      ans: 'C',
      exp: String.raw`反正弦只在主值区间能与正弦直接抵消。求导得$\cos x/\sqrt{1-\sin^2x}$，分母为$|\cos x|$。例如$x=\pi$处斜率为$-1$，所以不能处处写1。`,
      rubric: []
    },
    {
      id: 'o-ch2-6-q8-s2',
      src: 'ch2-6-q8',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'fill',
      score: 2,
      q: String.raw`设$y=\arctan\frac{1+x}{1-x}$，则$y'(-1)=$______。`,
      ans: String.raw`$\frac12$`,
      exp: String.raw`内层导数为$2/(1-x)^2$，在$-1$处为$1/2$。此时内层的值是0，外层反正切在0处斜率为1，所以结果是$1\times1/2$。一般式为$1/(1+x^2)$，$x\ne1$。`,
      rubric: []
    },
    {
      id: 'o-ch2-6-q8-s3',
      src: 'ch2-6-q8',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'choice',
      score: 2,
      q: String.raw`求下列函数的导数：
$y=\ln\tan\dfrac{x}{2}-\cos x\cdot\ln\tan x$
（　）`,
      opts: [String.raw`$\csc x+\sin x\ln\tan x$`, String.raw`$-\sin x\ln\tan x$`, String.raw`$\cos x\ln\tan x$`, String.raw`$\sin x\ln\tan x$`],
      ans: 'D',
      exp: String.raw`$\ln\tan(x/2)$的导数为$\csc x$，而$-\cos x$乘上$\ln\tan x$的导数给出$-\cos x/(\sin x\cos x)=-\csc x$。两项相消，剩下的是对$-\cos x$求导产生的那一项。`,
      rubric: []
    },
    {
      id: 'o-ch2-6-q8-s4',
      src: 'ch2-6-q8',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'fill',
      score: 2,
      q: String.raw`设$y=\ln(e^x+\sqrt{1+e^{2x}})$，则$[y'(0)]^2=$______。`,
      ans: String.raw`$\frac12$`,
      exp: String.raw`记$u=e^x$，容易约去$\ln(u+\sqrt{1+u^2})$求导时的公共因子，得到$y'=u'/\sqrt{1+u^2}$。当$x=0$时$u=u'=1$，所以导数为$1/\sqrt2$，再平方。`,
      rubric: []
    },
    {
      id: 'o-ch2-6-q8-s5',
      src: 'ch2-6-q8',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'choice',
      score: 2,
      q: String.raw`求下列函数的导数：
$y=x^{\frac{1}{x}}$（$x>0$）
（　）`,
      opts: [String.raw`$\frac1x x^{1/x-1}$`, String.raw`$-x^{1/x-2}\ln x$`, String.raw`$x^{1/x-1}(1-\ln x)$`, String.raw`$x^{1/x-2}(1-\ln x)$`],
      ans: 'D',
      exp: String.raw`指数$1/x$也在变，普通幂函数公式会漏项。由$\ln y=(\ln x)/x$得$y'/y=(1-\ln x)/x^2$，乘回$x^{1/x}$后幂指数相减。`,
      rubric: []
    },
    {
      id: 'o-ch2-6-q9-s1',
      src: 'ch2-6-q9',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'fill',
      auto: false,
      score: 5,
      q: String.raw`求下列函数的二阶导数：
$y=\cos^2 x\cdot\ln x$
______`,
      ans: String.raw`$-2\cos 2x\ln x-\frac{2\sin 2x}x-\frac{\cos^2x}{x^2}$`,
      exp: String.raw`令$u=\cos^2x$，则$u'=-\sin 2x$，$u''=-2\cos 2x$。对$u\ln x$求两次导数得$u''\ln x+2u'/x-u/x^2$，中间的2源于两次求导各有一次落在不同因子上。`,
      rubric: []
    },
    {
      id: 'o-ch2-6-q9-s2',
      src: 'ch2-6-q9',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'choice',
      score: 5,
      q: String.raw`求下列函数的二阶导数：
$y=\dfrac{x}{\sqrt{1-x^2}}$
（　）`,
      opts: [String.raw`$\frac{3x}{(1-x^2)^{5/2}}$`, String.raw`$-\frac{3x}{(1-x^2)^{5/2}}$`, String.raw`$\frac1{(1-x^2)^{3/2}}$`, String.raw`$\frac{3x}{(1-x^2)^{3/2}}$`],
      ans: 'A',
      exp: String.raw`$y=x(1-x^2)^{-1/2}$求一次导数，通分后分子为$1-x^2+x^2=1$。再对$(1-x^2)^{-3/2}$求导，系数$(-3/2)(-2x)=3x$，幂指数再减一。`,
      rubric: []
    },
    {
      id: 'o-ch2-6-q10-s1',
      src: 'ch2-6-q10',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'fill',
      auto: false,
      score: 5,
      q: String.raw`求下列函数的 $n$ 阶导数：
$y=\sqrt[m]{1+x}$
______`,
      ans: String.raw`$\left[\prod_{j=0}^{n-1}(\frac1m-j)\right](1+x)^{1/m-n}$`,
      exp: String.raw`原指数为$1/m$。每次求导先把当前指数移到前面当系数，再将指数减1。第$n$次移出来的系数是$1/m-n+1$，留在幂上的则是$1/m-n$。`,
      rubric: []
    },
    {
      id: 'o-ch2-6-q10-s2',
      src: 'ch2-6-q10',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'choice',
      score: 5,
      q: String.raw`求下列函数的 $n$ 阶导数：
$y=\dfrac{1-x}{1+x}$
（　）`,
      opts: [String.raw`$\frac{(-1)^nn!}{(1+x)^{n+1}}$`, String.raw`$\frac{2(-1)^{n-1}n!}{(1+x)^{n+1}}$`, String.raw`$\frac{2(-1)^n(n-1)!}{(1+x)^n}$`, String.raw`$\frac{2(-1)^nn!}{(1+x)^{n+1}}$`],
      ans: 'D',
      exp: String.raw`$1-x=2-(1+x)$，所以分式等于$-1+2(1+x)^{-1}$。从一阶起常数项消失，每次求导依次带出$-1,-2,\ldots,-n$。代$n=1$可验得$-2/(1+x)^2$。`,
      rubric: []
    },
    {
      id: 'o-ch2-6-q12-s1',
      src: 'ch2-6-q12',
      point: ['第2章 导数与微分', '隐函数与参数方程求导'],
      type: 'fill',
      auto: false,
      score: 5,
      q: String.raw`求下列由参数方程所确定的函数的一阶导数 $\dfrac{\mathrm{d}y}{\mathrm{d}x}$ 及二阶导数 $\dfrac{\mathrm{d}^2y}{\mathrm{d}x^2}$：
$\begin{cases}x=a\cos^3\theta,\\[2pt]y=a\sin^3\theta;\end{cases}$
______`,
      ans: String.raw`$\frac{dy}{dx}=-\tan\theta$，$\frac{d^2y}{dx^2}=\frac1{3a\cos^4\theta\sin\theta}$。`,
      exp: String.raw`把$3a\sin^2\theta\cos\theta$除以$-3a\cos^2\theta\sin\theta$，得到$-\tan\theta$。再把$-\sec^2\theta$除以同一个$x'(\theta)$，两个负号相消。以上在$x'(\theta)\ne0$处成立。`,
      rubric: []
    },
    {
      id: 'o-ch2-6-q12-s2',
      src: 'ch2-6-q12',
      point: ['第2章 导数与微分', '隐函数与参数方程求导'],
      type: 'choice',
      score: 5,
      q: String.raw`设$x=\ln\sqrt{1+t^2}$，$y=\arctan t$且$t\ne0$。则$(dy/dx,\ d^2y/dx^2)$为（　）。`,
      opts: [String.raw`$(\frac1t,-\frac{1+t^2}{t^3})$`, String.raw`$(\frac1t,-\frac1{t^2})$`, String.raw`$(t,\frac{1+t^2}t)$`, String.raw`$(\frac1t,\frac{1+t^2}{t^3})$`],
      ans: 'A',
      exp: String.raw`先写$x=\frac12\ln(1+t^2)$。$x'=t/(1+t^2)$和$y'=1/(1+t^2)$作比得$1/t$。对$t$求导后得到$-1/t^2$，还要除以$x'$才能得到二阶导数。`,
      rubric: []
    },
    {
      id: 'o-ch2-6-q17',
      src: 'ch2-6-q17',
      point: ['第2章 导数与微分', '微分与近似计算'],
      type: 'choice',
      score: 2,
      q: String.raw`按微分近似$\sqrt[3]{1.02}$，保留三位小数得到（　）。`,
      opts: [String.raw`$1.020$`, String.raw`$1.010$`, String.raw`$1.060$`, String.raw`$1.007$`],
      ans: 'D',
      exp: String.raw`在1处立方根的导数为$1/3$，因此输入增加$0.02$，输出约增加$0.00667$。最后加回函数值1，四舍五入。`,
      rubric: []
    }
  ]
};
