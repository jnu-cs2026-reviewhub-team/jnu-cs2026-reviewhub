/* 模拟考试客观题版本：由课后习题就地改造，独立id，src指向原题。 */
export default {
  id: 'o-ch1-6',
  name: '习题 1-6 极限存在准则 两个重要极限',
  questions: [
    {
      id: 'o-ch1-6-q1-s1',
      src: 'ch1-6-q1',
      point: ['第1章 函数与极限', '极限运算与重要极限'],
      type: 'choice',
      score: 1,
      q: String.raw`1. 计算下列极限：
$\lim\limits_{x\to0}\dfrac{\sin\omega x}{x}$
（　）`,
      opts: [String.raw`$0$`, String.raw`$1$`, String.raw`$\omega$`, String.raw`$\omega^2$`],
      ans: 'C',
      exp: String.raw`当$\omega\ne0$，分母补成$\omega x$，外面就要乘$\omega$补偿。$\sin(\omega x)/(\omega x)\to1$。若$\omega=0$，分子恒为0，也符合。`,
      rubric: []
    },
    {
      id: 'o-ch1-6-q1-s2',
      src: 'ch1-6-q1',
      point: ['第1章 函数与极限', '极限运算与重要极限'],
      type: 'fill',
      auto: true,
      score: 1,
      q: String.raw`1. 计算下列极限：
$\lim\limits_{x\to0}\dfrac{\tan3x}{x}$
______`,
      ans: String.raw`$3$`,
      exp: String.raw`写成$3\cdot\frac{\sin3x}{3x}\cdot\frac1{\cos3x}$。后两个因子都趋于1，三倍角带来的系数3不会消失。`,
      rubric: []
    },
    {
      id: 'o-ch1-6-q1-s3',
      src: 'ch1-6-q1',
      point: ['第1章 函数与极限', '极限运算与重要极限'],
      type: 'choice',
      score: 1,
      q: String.raw`1. 计算下列极限：
$\lim\limits_{x\to0}\dfrac{\sin2x}{\sin5x}$
（　）`,
      opts: [String.raw`$5/2$`, String.raw`$2/5$`, String.raw`$1$`, String.raw`$0$`],
      ans: 'B',
      exp: String.raw`先看$\sin2x/(2x)$和$\sin5x/(5x)$，它们都趋于1。剩下的是两个角的比$2x/(5x)$，分子分母别倒置。`,
      rubric: []
    },
    {
      id: 'o-ch1-6-q1-s4',
      src: 'ch1-6-q1',
      point: ['第1章 函数与极限', '极限运算与重要极限'],
      type: 'fill',
      auto: true,
      score: 1,
      q: String.raw`1. 计算下列极限：
$\lim\limits_{x\to0}x\cot x$
______`,
      ans: String.raw`$1$`,
      exp: String.raw`$\cot x=\cos x/\sin x$，乘回$x$就有$(x/\sin x)\cos x$。基本极限不为0，可以取倒数。`,
      rubric: []
    },
    {
      id: 'o-ch1-6-q1-s5',
      src: 'ch1-6-q1',
      point: ['第1章 函数与极限', '极限运算与重要极限'],
      type: 'choice',
      score: 1,
      q: String.raw`1. 计算下列极限：
$\lim\limits_{x\to0}\dfrac{1-\cos2x}{x\sin x}$
（　）`,
      opts: [String.raw`$1/2$`, String.raw`$1$`, String.raw`$2$`, String.raw`$4$`],
      ans: 'C',
      exp: String.raw`分母已经有$\sin x$，所以优先用$1-\cos2x=2\sin^2x$。消去一份后只剩$2\sin x/x$。`,
      rubric: []
    },
    {
      id: 'o-ch1-6-q1-s6',
      src: 'ch1-6-q1',
      point: ['第1章 函数与极限', '极限运算与重要极限'],
      type: 'fill',
      auto: false,
      score: 1,
      q: String.raw`1. 计算下列极限：
$\lim\limits_{n\to\infty}2^n\sin\dfrac{x}{2^n}$（$x$ 为不等于零的常数）
______`,
      ans: String.raw`$x$`,
      exp: String.raw`变小的是角$t=x/2^n$，而$x$固定。把$2^n$改写成$x/t$，得到$x(\sin t/t)$，括号趋于1。`,
      rubric: []
    },
    {
      id: 'o-ch1-6-q2-s1',
      src: 'ch1-6-q2',
      point: ['第1章 函数与极限', '极限运算与重要极限'],
      type: 'choice',
      score: 1,
      q: String.raw`2. 计算下列极限：
$\lim\limits_{x\to0}(1-x)^{\frac{1}{x}}$
（　）`,
      opts: [String.raw`$e^{-1}$`, String.raw`$e$`, String.raw`$1$`, String.raw`$0$`],
      ans: 'A',
      exp: String.raw`令$u=-x$，此时指数$1/x=-1/u$。原式是$(1+u)^{1/u}$的倒数，故极限为$1/e$。`,
      rubric: []
    },
    {
      id: 'o-ch1-6-q2-s2',
      src: 'ch1-6-q2',
      point: ['第1章 函数与极限', '极限运算与重要极限'],
      type: 'fill',
      auto: false,
      score: 1,
      q: String.raw`2. 计算下列极限：
$\lim\limits_{x\to0}(1+2x)^{\frac{1}{x}}$
______`,
      ans: String.raw`$e^2$`,
      exp: String.raw`底数多出的$2x$应与指数$1/(2x)$配对。$1/x=2/(2x)$，所以先算$(1+2x)^{1/(2x)}$的极限$e$，再平方。`,
      rubric: []
    },
    {
      id: 'o-ch1-6-q2-s3',
      src: 'ch1-6-q2',
      point: ['第1章 函数与极限', '极限运算与重要极限'],
      type: 'choice',
      score: 1,
      q: String.raw`2. 计算下列极限：
$\lim\limits_{x\to\infty}\left(\dfrac{1+x}{x}\right)^{2x}$
（　）`,
      opts: [String.raw`$e$`, String.raw`$e^2$`, String.raw`$e^{1/2}$`, String.raw`$1$`],
      ans: 'B',
      exp: String.raw`先将底数拆为$1+1/x$，整个幂就是$[(1+1/x)^x]^2$。内层趋于$e$，外层平方。`,
      rubric: []
    },
    {
      id: 'o-ch1-6-q2-s4',
      src: 'ch1-6-q2',
      point: ['第1章 函数与极限', '极限运算与重要极限'],
      type: 'fill',
      auto: false,
      score: 1,
      q: String.raw`2. 计算下列极限：
$\lim\limits_{x\to\infty}\left(1-\dfrac{1}{x}\right)^{kx}$（$k$ 为正整数）
______`,
      ans: String.raw`$e^{-k}$`,
      exp: String.raw`令$t=-x$，底数变成$1+1/t$，指数变成$-kt$。因此先有$(1+1/t)^t\to e$，再取$-k$次幂。`,
      rubric: []
    },
    {
      id: 'o-ch1-6-q4-s1',
      src: 'ch1-6-q4',
      point: ['第1章 函数与极限', '极限运算与重要极限'],
      type: 'choice',
      score: 2,
      q: String.raw`用夹逼准则求$\sqrt{1+1/n}$的极限，下面哪组下界和上界既对所有正整数$n$有效，又趋于同一个数？（　）`,
      opts: [String.raw`$0$与$1+1/n$`, String.raw`$1$与$2$`, String.raw`$1+1/n$与$1+2/n$`, String.raw`$1$与$1+1/n$`],
      ans: 'D',
      exp: String.raw`大于1的数开平方会变小，但仍大于1。所以$1<\sqrt{1+1/n}<1+1/n$，两端都趋于1。只有上、下界都合拢，夹逼才给出唯一极限。`,
      rubric: []
    },
    {
      id: 'o-ch1-6-q4-s2',
      src: 'ch1-6-q4',
      point: ['第1章 函数与极限', '极限运算与重要极限'],
      type: 'fill',
      auto: false,
      score: 2,
      q: String.raw`用最小项和最大项估计$S_n=n\displaystyle\sum_{j=1}^n\frac1{n^2+j\pi}$，得到的下界和上界依次为______。`,
      ans: String.raw`$\dfrac{n}{n+\pi}$与$\dfrac{n^2}{n^2+\pi}$`,
      exp: String.raw`分母随$j$增大，最小项取$j=n$，最大项取$j=1$。和里有$n$项，和外还有因子$n$，所以分别乘$n^2$。两界都趋于1。`,
      rubric: []
    },
    {
      id: 'o-ch1-6-q4-s3',
      src: 'ch1-6-q4',
      point: ['第1章 函数与极限', '极限运算与重要极限'],
      type: 'choice',
      score: 2,
      q: String.raw`已知$x_1=\sqrt2$，$x_{n+1}=\sqrt{2+x_n}$，则该数列的极限为（　）。`,
      opts: [String.raw`$2$`, String.raw`$-1$`, String.raw`$\sqrt2$`, String.raw`不存在`],
      ans: 'A',
      exp: String.raw`$0<x_n<2$会推出$0<x_{n+1}<2$，所以2是上界。又$x_{n+1}^2-x_n^2=(2-x_n)(x_n+1)>0$，数列递增，因而收敛。极限满足$L^2=2+L$，负根舍去。`,
      rubric: []
    },
    {
      id: 'o-ch1-6-q4-s4',
      src: 'ch1-6-q4',
      point: ['第1章 函数与极限', '极限运算与重要极限'],
      type: 'fill',
      auto: false,
      score: 2,
      q: String.raw`固定整数$n\ge2$，当$-1<x<0$时，将$\sqrt[n]{1+x}$、$1+x$和1从小到大排列，得到______。`,
      ans: String.raw`$1+x<\sqrt[n]{1+x}<1$`,
      exp: String.raw`$1+x$介于0与1之间，开方会把它拉向1。例如$1/4$开平方为$1/2$。两侧的量都趋于1，便能夹出左极限。`,
      rubric: []
    },
    {
      id: 'o-ch1-6-q4-s5',
      src: 'ch1-6-q4',
      point: ['第1章 函数与极限', '极限运算与重要极限'],
      type: 'choice',
      score: 2,
      q: String.raw`记$\lfloor t\rfloor$为不超过$t$的最大整数。当$x\to0^+$时，$x\lfloor1/x\rfloor$趋于（　）。`,
      opts: [String.raw`$0$`, String.raw`$+\infty$`, String.raw`不存在`, String.raw`$1$`],
      ans: 'D',
      exp: String.raw`向下取整时损失小于1，所以$1/x-1<\lfloor1/x\rfloor\le1/x$。乘正数$x$得$1-x<x\lfloor1/x\rfloor\le1$，两端同趋于1。`,
      rubric: []
    }
  ]
};
