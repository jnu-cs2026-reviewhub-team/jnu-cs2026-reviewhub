/* 模拟考试客观题版本：由课后习题就地改造，独立id，src指向原题。 */
export default {
  id: 'o-ch1-z',
  name: '总习题一',
  questions: [
    {
      id: 'o-ch1-z-q1',
      src: 'ch1-z-q1',
      point: ['第1章 函数与极限', '函数极限与无穷小'],
      type: 'choice',
      score: 2,
      q: String.raw`数列 $\{x_n\}$ 有界是数列 $\{x_n\}$ 收敛的（　）。`,
      opts: [String.raw`充分必要条件`, String.raw`充分而不必要条件`, String.raw`必要而不充分条件`, String.raw`既不充分也不必要条件`],
      ans: 'C',
      exp: String.raw`收敛后尾部挤在极限附近，开头有限项也有界，故有界必需。反过来$(-1)^n$一直在界内，却没有极限，所以有界不够。`,
      rubric: []
    },
    {
      id: 'o-ch1-z-q3a',
      src: 'ch1-z-q3a',
      point: ['第1章 函数与极限', '函数极限与无穷小'],
      type: 'choice',
      score: 4,
      q: String.raw`设 $f(x)=2^x+3^x-2$，则当 $x\to0$ 时，有（　）。`,
      opts: [String.raw`$f(x)$ 与 $x$ 同阶但非等价无穷小`, String.raw`$f(x)$ 是比 $x$ 高阶的无穷小`, String.raw`$f(x)$ 是比 $x$ 低阶的无穷小`, String.raw`$f(x)$ 与 $x$ 是等价无穷小`],
      ans: 'A',
      exp: String.raw`用$\lim_{x\to0}(a^x-1)/x=\ln a$分两项算，得$f(x)/x\to\ln6$。同阶允许任意非零有限常数，等价才要求比值趋于1。`,
      rubric: []
    },
    {
      id: 'o-ch1-z-q3b',
      src: 'ch1-z-q3b',
      point: ['第1章 函数与极限', '连续与间断'],
      type: 'choice',
      score: 4,
      q: String.raw`设 $f(x)=\dfrac{e^{\frac{1}{x}}-1}{e^{\frac{1}{x}}+1}$，则 $x=0$ 是 $f(x)$ 的（　）。`,
      opts: [String.raw`连续点`, String.raw`可去间断点`, String.raw`跳跃间断点`, String.raw`第二类间断点`],
      ans: 'C',
      exp: String.raw`对$x\to0^+$，分子分母同除以$e^{1/x}$，极限是1。对$x\to0^-$，指数函数趋于0，极限为$-1$。两个单侧极限存在却不同，所以是第一类中的跳跃间断点。`,
      rubric: []
    },
    {
      id: 'o-ch1-z-q4-s1',
      src: 'ch1-z-q4',
      point: ['第1章 函数与极限', '函数'],
      type: 'choice',
      score: 2,
      q: String.raw`设$f$的定义域为$[0,1]$，则$f(e^x)$的定义域为（　）。`,
      opts: [String.raw`$[0,+\infty)$`, String.raw`$(-\infty,0)$`, String.raw`$(-\infty,0]$`, String.raw`$[0,1]$`],
      ans: 'C',
      exp: String.raw`$e^x$已经大于0，只需$e^x\le1=e^0$。指数函数递增，解得$x\le0$，其中$x=0$送入的正是允许的端点1。`,
      rubric: []
    },
    {
      id: 'o-ch1-z-q4-s2',
      src: 'ch1-z-q4',
      point: ['第1章 函数与极限', '函数'],
      type: 'fill',
      auto: false,
      score: 2,
      q: String.raw`设$f$的定义域为$[0,1]$，则$f(\ln x)$的定义域为______。`,
      ans: String.raw`$[1,e]$`,
      exp: String.raw`写出$0\le\ln x\le1$，三边取指数后顺序不变，得到$e^0\le x\le e^1$，也自动满足对数定义条件。`,
      rubric: []
    },
    {
      id: 'o-ch1-z-q4-s3',
      src: 'ch1-z-q4',
      point: ['第1章 函数与极限', '函数'],
      type: 'choice',
      score: 2,
      q: String.raw`设$f$的定义域为$[0,1]$，则$f(\arctan x)$的定义域是（　）。`,
      opts: [String.raw`$[0,\arctan1]$`, String.raw`$[0,\tan1]$`, String.raw`$[0,1]$`, String.raw`$[0,\pi/2)$`],
      ans: 'B',
      exp: String.raw`$0\le\arctan x\le1$中的1是弧度，且小于$\pi/2$。在主值区间两端取正切，得到$0\le x\le\tan1$。`,
      rubric: []
    },
    {
      id: 'o-ch1-z-q4-s4',
      src: 'ch1-z-q4',
      point: ['第1章 函数与极限', '函数'],
      type: 'fill',
      auto: false,
      score: 2,
      q: String.raw`设$f$的定义域为$[0,1]$，则$f(\cos x)$的定义域为______。`,
      ans: String.raw`$\displaystyle\bigcup_{k\in\mathbb Z}[2k\pi-\pi/2,2k\pi+\pi/2]$`,
      exp: String.raw`余弦最多为1，剩下的要求是非负。单位圆右半边对应$[-\pi/2,\pi/2]$，加上所有整周期，端点的余弦是0，也能取。`,
      rubric: []
    },
    {
      id: 'o-ch1-z-q6-s1',
      src: 'ch1-z-q6',
      point: ['第1章 函数与极限', '函数'],
      type: 'choice',
      score: 2,
      q: String.raw`将$y=\sin x$的图像改为$y=|\sin x|$，新函数的值域为（　）。`,
      opts: [String.raw`$[-1,1]$`, String.raw`$[0,1]$`, String.raw`$(-1,1)$`, String.raw`$[0,2]$`],
      ans: 'B',
      exp: String.raw`下半部分向上翻折，纵坐标变成原来高度的绝对值，最低点为0，最高点仍为1。取绝对值没有把振幅加倍。`,
      rubric: []
    },
    {
      id: 'o-ch1-z-q6-s2',
      src: 'ch1-z-q6',
      point: ['第1章 函数与极限', '函数'],
      type: 'fill',
      auto: false,
      score: 2,
      q: String.raw`保留$y=\sin x$在$x\ge0$的部分，要得到$y=\sin|x|$的左半图，应将所保留部分关于______对称。`,
      ans: String.raw`$y$轴`,
      exp: String.raw`输入为$-t$与$t$时，先取绝对值都变成$t$，所以相反的横坐标对应相同高度。这正是左右镜像。`,
      rubric: []
    },
    {
      id: 'o-ch1-z-q6-s3',
      src: 'ch1-z-q6',
      point: ['第1章 函数与极限', '函数'],
      type: 'choice',
      score: 2,
      q: String.raw`$y=2\sin(x/2)$的振幅和最小正周期依次是（　）。`,
      opts: [String.raw`$2,\pi$`, String.raw`$2,4\pi$`, String.raw`$1,4\pi$`, String.raw`$1/2,2\pi$`],
      ans: 'B',
      exp: String.raw`外面的2使高度翻倍。要让角$x/2$走完$2\pi$，横坐标要走$4\pi$。两个2管的是不同方向。`,
      rubric: []
    },
    {
      id: 'o-ch1-z-q9-s1',
      src: 'ch1-z-q9',
      point: ['第1章 函数与极限', '极限运算与重要极限'],
      type: 'fill',
      auto: false,
      score: 1,
      q: String.raw`9. 求下列极限：
$\lim\limits_{x\to1}\dfrac{x^2-x+1}{(x-1)^2}$
______`,
      ans: String.raw`$+\infty$`,
      exp: String.raw`在1处分子取1，附近保持为正。分母是平方，在两侧都从正值趋于0，因而没有左右异号的问题。`,
      rubric: []
    },
    {
      id: 'o-ch1-z-q9-s2',
      src: 'ch1-z-q9',
      point: ['第1章 函数与极限', '极限运算与重要极限'],
      type: 'choice',
      score: 1,
      q: String.raw`9. 求下列极限：
$\lim\limits_{x\to+\infty}x(\sqrt{x^2+1}-x)$
（　）`,
      opts: [String.raw`$0$`, String.raw`$1/2$`, String.raw`$1$`, String.raw`$+\infty$`],
      ans: 'B',
      exp: String.raw`先利用平方差消去两个大数的差。分子变为$x$，分母为$\sqrt{x^2+1}+x$，再同除以$x>0$，得$1/(\sqrt{1+1/x^2}+1)\to1/2$。`,
      rubric: []
    },
    {
      id: 'o-ch1-z-q9-s3',
      src: 'ch1-z-q9',
      point: ['第1章 函数与极限', '极限运算与重要极限'],
      type: 'fill',
      auto: false,
      score: 1,
      q: String.raw`9. 求下列极限：
$\lim\limits_{x\to\infty}\left(\dfrac{2x+3}{2x+1}\right)^{x+1}$
______`,
      ans: String.raw`$e$`,
      exp: String.raw`底数减去1是$2/(2x+1)$，它与指数$x+1$的乘积趋于1。对原式取对数，用$\ln(1+u)\sim u$即得对数极限为1，原式趋于$e$。`,
      rubric: []
    },
    {
      id: 'o-ch1-z-q9-s4',
      src: 'ch1-z-q9',
      point: ['第1章 函数与极限', '极限运算与重要极限'],
      type: 'choice',
      score: 1,
      q: String.raw`9. 求下列极限：
$\lim\limits_{x\to0}\dfrac{\tan x-\sin x}{x^3}$
（　）`,
      opts: [String.raw`$0$`, String.raw`$-1/2$`, String.raw`$1/2$`, String.raw`$1$`],
      ans: 'C',
      exp: String.raw`先提$\sin x$，分子变成$\sin x(1-\cos x)/\cos x$。三个因子分别相当于$x$、$x^2/2$、1，正好抵消分母的三次幂。`,
      rubric: []
    },
    {
      id: 'o-ch1-z-q9-s5',
      src: 'ch1-z-q9',
      point: ['第1章 函数与极限', '极限运算与重要极限'],
      type: 'fill',
      auto: false,
      score: 1,
      q: String.raw`9. 求下列极限：
$\lim\limits_{x\to0}\left(\dfrac{a^x+b^x+c^x}{3}\right)^{\frac{1}{x}}\ (a>0,b>0,c>0)$
______`,
      ans: String.raw`$\sqrt[3]{abc}$`,
      exp: String.raw`令$u=(a^x+b^x+c^x-3)/3$，则$u/x\to(\ln a+\ln b+\ln c)/3$。原幂的对数为$\ln(1+u)/x$，与$u/x$有相同极限。取指数就得到三数的几何平均值。`,
      rubric: []
    },
    {
      id: 'o-ch1-z-q9-s6',
      src: 'ch1-z-q9',
      point: ['第1章 函数与极限', '极限运算与重要极限'],
      type: 'choice',
      score: 1,
      q: String.raw`9. 求下列极限：
$\lim\limits_{x\to\frac{\pi}{2}}(\sin x)^{\tan x}$
（　）`,
      opts: [String.raw`$0$`, String.raw`$e$`, String.raw`$1$`, String.raw`左右极限不等`],
      ans: 'C',
      exp: String.raw`置$t=x-\pi/2$。取对数得$-\cot t\ln\cos t$，其中$\cot t\sim1/t$，$\ln\cos t\sim-t^2/2$。相乘后趋于0，即使左右符号不同也都趋于0。还原得1。`,
      rubric: []
    },
    {
      id: 'o-ch1-z-q9-s7',
      src: 'ch1-z-q9',
      point: ['第1章 函数与极限', '极限运算与重要极限'],
      type: 'fill',
      auto: false,
      score: 1,
      q: String.raw`9. 求下列极限：
$\lim\limits_{x\to a}\dfrac{\ln x-\ln a}{x-a}\ (a>0)$
______`,
      ans: String.raw`$1/a$`,
      exp: String.raw`把分子合成$\ln(x/a)$，再令$t=x/a-1$。此时$x-a=at$，化成$\frac1a\frac{\ln(1+t)}t\to1/a$。`,
      rubric: []
    },
    {
      id: 'o-ch1-z-q9-s8',
      src: 'ch1-z-q9',
      point: ['第1章 函数与极限', '极限运算与重要极限'],
      type: 'choice',
      score: 1,
      q: String.raw`9. 求下列极限：
$\lim\limits_{x\to0}\dfrac{x\tan x}{\sqrt{1-x^2}-1}$
（　）`,
      opts: [String.raw`$-2$`, String.raw`$2$`, String.raw`$-1/2$`, String.raw`$0$`],
      ans: 'A',
      exp: String.raw`分母乘共轭后等于$-x^2/(\sqrt{1-x^2}+1)$，原式变成$-(\tan x/x)(\sqrt{1-x^2}+1)$。负号和趋于2的根式和都要保留。`,
      rubric: []
    },
    {
      id: 'o-ch1-z-q14-s1',
      src: 'ch1-z-q14',
      point: ['第1章 函数与极限', '函数'],
      type: 'fill',
      auto: false,
      score: 4,
      q: String.raw`已知$y=kx+b$是曲线$y=f(x)$在$x\to+\infty$时的渐近线，用$f$写出求$k$和$b$的两个极限，填______。`,
      ans: String.raw`$k=\lim_{x\to+\infty}f(x)/x,\quad b=\lim_{x\to+\infty}[f(x)-kx]$`,
      exp: String.raw`距离趋于0等价于$f(x)-kx-b\to0$。所以$f(x)-kx$趋于$b$。再把$f(x)$除以$x$，有限的截距和趋于0的误差都被除掉，只剩斜率。`,
      rubric: []
    },
    {
      id: 'o-ch1-z-q14-s2',
      src: 'ch1-z-q14',
      point: ['第1章 函数与极限', '函数'],
      type: 'choice',
      score: 4,
      q: String.raw`曲线$y=(2x-1)e^{1/x}$的斜渐近线是（　）。`,
      opts: [String.raw`$y=2x+1$`, String.raw`$y=2x-1$`, String.raw`$y=2x$`, String.raw`$y=x+1$`],
      ans: 'A',
      exp: String.raw`先算$y/x=(2-1/x)e^{1/x}\to2$。再看$y-2x=2x(e^{1/x}-1)-e^{1/x}$。第一项趋于2而不是0，故截距是$2-1=1$。`,
      rubric: []
    }
  ]
};
