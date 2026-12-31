/* 模拟考试客观题版本：由课后习题就地改造，独立id，src指向原题。 */
export default {
  id: 'o-ch2-2',
  name: '习题2-2 函数的求导法则',
  questions: [
    {
      id: 'o-ch2-2-q2-s1',
      src: 'ch2-2-q2',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'choice',
      score: 1,
      q: String.raw`求下列函数的导数：
$y=x^3+\dfrac{7}{x^4}-\dfrac{2}{x}+12$
（　）`,
      opts: [String.raw`$3x^2+\frac{28}{x^5}+\frac2{x^2}$`, String.raw`$3x^2-\frac{28}{x^5}-\frac2{x^2}$`, String.raw`$3x^2-\frac{28}{x^3}+\frac2{x^2}$`, String.raw`$3x^2-\frac{28}{x^5}+\frac2{x^2}$`],
      ans: 'D',
      exp: String.raw`把分式写成$7x^{-4}-2x^{-1}$。指数减一后分别为$-5,-2$，系数变成$7(-4)=-28$和$(-2)(-1)=2$。常数12求导为0。`,
      rubric: []
    },
    {
      id: 'o-ch2-2-q2-s2',
      src: 'ch2-2-q2',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'choice',
      score: 1,
      q: String.raw`求下列函数的导数：
$y=5x^3-2^x+3\mathrm{e}^x$
（　）`,
      opts: [String.raw`$15x^2-2^x+3e^x$`, String.raw`$15x^2-2x+3e^x$`, String.raw`$15x^2+2^x\ln 2+3e^x$`, String.raw`$15x^2-2^x\ln 2+3e^x$`],
      ans: 'D',
      exp: String.raw`$5x^3$的指数固定，按幂函数求导。$2^x$的指数是变量，写成$e^{x\ln 2}$就看得出要多乘$\ln 2$，前面的负号保留。`,
      rubric: []
    },
    {
      id: 'o-ch2-2-q2-s3',
      src: 'ch2-2-q2',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'choice',
      score: 1,
      q: String.raw`求下列函数的导数：
$y=2\tan x+\sec x-1$
（　）`,
      opts: [String.raw`$2\sec^2x+\sec x\tan x$`, String.raw`$2\sec^2x-\sec x\tan x$`, String.raw`$2\tan^2x+\sec x\tan x$`, String.raw`$2\sec^2x+\tan x$`],
      ans: 'A',
      exp: String.raw`$\tan x$贡献$2\sec^2x$。把$\sec x$写成$1/\cos x$，导数为$\sin x/\cos^2x=\sec x\tan x$，并没有负号。`,
      rubric: []
    },
    {
      id: 'o-ch2-2-q2-s4',
      src: 'ch2-2-q2',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'choice',
      score: 1,
      q: String.raw`求下列函数的导数：
$y=\sin x\cos x$
（　）`,
      opts: [String.raw`$\sin 2x$`, String.raw`$\frac12\cos 2x$`, String.raw`$-\cos 2x$`, String.raw`$\cos 2x$`],
      ans: 'D',
      exp: String.raw`积的导数是$\cos x\cos x+\sin x(-\sin x)$，正好是余弦的二倍角公式。若先写成$\frac12\sin 2x$，内层的2会抵消前面的半。`,
      rubric: []
    },
    {
      id: 'o-ch2-2-q2-s5',
      src: 'ch2-2-q2',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'choice',
      score: 1,
      q: String.raw`求下列函数的导数：
$y=x^2\ln x$
（　）`,
      opts: [String.raw`$x(2\ln x+1)$`, String.raw`$2x\ln x$`, String.raw`$x(\ln x+2)$`, String.raw`$2$`],
      ans: 'A',
      exp: String.raw`两个因子都随$x$变化。$x^2$求导给出$2x\ln x$，$\ln x$求导还给出$x^2/x=x$。漏掉后一项会让导数在$x=1$处错成0。`,
      rubric: []
    },
    {
      id: 'o-ch2-2-q2-s6',
      src: 'ch2-2-q2',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'choice',
      score: 1,
      q: String.raw`求下列函数的导数：
$y=3\mathrm{e}^x\cos x$
（　）`,
      opts: [String.raw`$3e^x(\cos x-\sin x)$`, String.raw`$3e^x(\cos x+\sin x)$`, String.raw`$-3e^x\sin x$`, String.raw`$3e^x\cos x$`],
      ans: 'A',
      exp: String.raw`$e^x$求导不变，因此第一项保留原式。再加上对余弦求导的$-3e^x\sin x$，提取公因子$3e^x$。`,
      rubric: []
    },
    {
      id: 'o-ch2-2-q2-s7',
      src: 'ch2-2-q2',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'choice',
      score: 1,
      q: String.raw`求下列函数的导数：
$y=\dfrac{\ln x}{x}$
（　）`,
      opts: [String.raw`$\frac{1-\ln x}{x^2}$`, String.raw`$\frac{\ln x-1}{x^2}$`, String.raw`$\frac{1-\ln x}x$`, String.raw`$\frac1{x^2}$`],
      ans: 'A',
      exp: String.raw`把函数看成$x^{-1}\ln x$，可避开商法则的先后次序。两项为$-x^{-2}\ln x$和$x^{-1}/x$，通分后分子为$1-\ln x$。`,
      rubric: []
    },
    {
      id: 'o-ch2-2-q2-s8',
      src: 'ch2-2-q2',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'choice',
      score: 1,
      q: String.raw`求下列函数的导数：
$y=\dfrac{\mathrm{e}^x}{x^2}+\ln 3$
（　）`,
      opts: [String.raw`$\frac{e^x(x+2)}{x^3}$`, String.raw`$\frac{e^x(x-2)}{x^2}$`, String.raw`$\frac{e^x(x-2)}{x^3}$`, String.raw`$\frac{e^x(x-2)}{x^3}+\frac13$`],
      ans: 'C',
      exp: String.raw`$\ln 3$和$x$无关。剩下的$e^xx^{-2}$求导得到$e^xx^{-2}-2e^xx^{-3}$，提取$e^xx^{-3}$后括号里是$x-2$。`,
      rubric: []
    },
    {
      id: 'o-ch2-2-q2-s9',
      src: 'ch2-2-q2',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'fill',
      auto: false,
      score: 1,
      q: String.raw`求下列函数的导数：
$y=x^2\ln x\cos x$
______`,
      ans: String.raw`$x(2\ln x+1)\cos x-x^2\ln x\sin x$`,
      exp: String.raw`把$x^2\ln x$打包成$u$，先算$u'=2x\ln x+x$。现在$(u\cos x)'=u'\cos x-u\sin x$，这样不容易漏掉中间的$x\cos x$。`,
      rubric: []
    },
    {
      id: 'o-ch2-2-q2-s10',
      src: 'ch2-2-q2',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'choice',
      score: 1,
      q: String.raw`求下列函数的导数：
$s=\dfrac{1+\sin t}{1+\cos t}$.
（　）`,
      opts: [String.raw`$\frac{\cos t-\sin t}{(1+\cos t)^2}$`, String.raw`$\frac{1+\sin t+\cos t}{(1+\cos t)^2}$`, String.raw`$\frac{1+\sin t+\cos t}{1+\cos t}$`, String.raw`$\frac{1+\cos t-\sin t}{(1+\cos t)^2}$`],
      ans: 'B',
      exp: String.raw`分母导数为$-\sin t$，商法则中的减号把它变成加号。分子是$\cos t(1+\cos t)+(1+\sin t)\sin t$，两项平方加成1。`,
      rubric: []
    },
    {
      id: 'o-ch2-2-q3-s1',
      src: 'ch2-2-q3',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'fill',
      auto: false,
      score: 3,
      q: String.raw`求下列函数在给定点处的导数：
$y=\sin x-\cos x$，求 $y'|_{x=\frac{\pi}{6}}$ 和 $y'|_{x=\frac{\pi}{4}}$
______`,
      ans: String.raw`$\frac{1+\sqrt3}2,\ \sqrt2$`,
      exp: String.raw`$-\cos x$的导数是正的$\sin x$，所以两次代值都用$\sin x+\cos x$。在$\pi/6$处两项分别为$1/2,\sqrt3/2$，到$\pi/4$处两项相等。`,
      rubric: []
    },
    {
      id: 'o-ch2-2-q3-s2',
      src: 'ch2-2-q3',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'choice',
      score: 3,
      q: String.raw`求下列函数在给定点处的导数：
$\rho=\theta\sin\theta+\dfrac{1}{2}\cos\theta$，求 $\left.\dfrac{\mathrm{d}\rho}{\mathrm{d}\theta}\right|_{\theta=\frac{\pi}{4}}$
（　）`,
      opts: [String.raw`$\frac{\sqrt2}4$`, String.raw`$\frac{\sqrt2}4(1-\frac\pi2)$`, String.raw`$\frac{\sqrt2}4(2+\frac\pi2)$`, String.raw`$\frac{\sqrt2}4(1+\frac\pi2)$`],
      ans: 'D',
      exp: String.raw`不能提前把$\theta$换成$\pi/4$。求导时$\theta\sin\theta$给出$\sin\theta+\theta\cos\theta$，再减掉半个$\sin\theta$。最后代入$\sin(\pi/4)=\cos(\pi/4)=\sqrt2/2$。`,
      rubric: []
    },
    {
      id: 'o-ch2-2-q3-s3',
      src: 'ch2-2-q3',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'fill',
      auto: false,
      score: 3,
      q: String.raw`求下列函数在给定点处的导数：
$f(x)=\dfrac{3}{5-x}+\dfrac{x^2}{5}$，求 $f'(0)$ 和 $f'(2)$.
______`,
      ans: String.raw`$\frac3{25},\ \frac{17}{15}$`,
      exp: String.raw`$3(5-x)^{-1}$求导时负指数和内层的负号相消，所以$f'(x)=3/(5-x)^2+2x/5$。代0只剩$3/25$，代2得到$1/3+4/5=17/15$。`,
      rubric: []
    },
    {
      id: 'o-ch2-2-q4',
      src: 'ch2-2-q4',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'choice',
      score: 2,
      q: String.raw`以初速 $v_0$ 竖直上抛的物体，上升高度 $s=v_0t-\dfrac{1}{2}gt^2$，则达到最高点的时刻为（　）。`,
      opts: [String.raw`$\frac{v_0}{2g}$`, String.raw`$\frac{v_0}g$`, String.raw`$\frac{2v_0}g$`, String.raw`$\frac{v_0}{\sqrt2g}$`],
      ans: 'B',
      exp: String.raw`最高点是速度由正变负的时刻。由$s'=v_0-gt=0$求出$t=v_0/g$。若解$s=0$会算出出发和回到原高度的时刻。`,
      rubric: []
    },
    {
      id: 'o-ch2-2-q5',
      src: 'ch2-2-q5',
      point: ['第2章 导数与微分', '导数概念与可导性'],
      type: 'choice',
      score: 3,
      q: String.raw`曲线 $y=2\sin x+x^2$ 在 $x=0$ 对应点处的切线方程为（　）。`,
      opts: [String.raw`$x+2y=0$`, String.raw`$2x-y=0$`, String.raw`$2x+y=0$`, String.raw`$x-2y=0$`],
      ans: 'B',
      exp: String.raw`切点是原点，斜率$2\cos 0+2\cdot0=2$，所以切线是$y=2x$。斜率为$-1/2$的那条是法线。`,
      rubric: []
    },
    {
      id: 'o-ch2-2-q6-s1',
      src: 'ch2-2-q6',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'choice',
      score: 1,
      q: String.raw`求下列函数的导数：
$y=(2x+5)^4$
（　）`,
      opts: [String.raw`$4(2x+5)^3$`, String.raw`$8(2x+5)^4$`, String.raw`$8(2x+5)^3$`, String.raw`$4(2x+5)^2$`],
      ans: 'C',
      exp: String.raw`把$2x+5$记作$u$。外层给出$4u^3$，内层每变化一个单位$x$就变化2，故还要乘$u'=2$。`,
      rubric: []
    },
    {
      id: 'o-ch2-2-q6-s2',
      src: 'ch2-2-q6',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'choice',
      score: 1,
      q: String.raw`求下列函数的导数：
$y=\cos(4-3x)$
（　）`,
      opts: [String.raw`$-3\sin(4-3x)$`, String.raw`$3\sin(4-3x)$`, String.raw`$-\sin(4-3x)$`, String.raw`$3\cos(4-3x)$`],
      ans: 'B',
      exp: String.raw`余弦求导给出$-\sin(4-3x)$，括号求导再乘$-3$。两个负号相消。`,
      rubric: []
    },
    {
      id: 'o-ch2-2-q6-s3',
      src: 'ch2-2-q6',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'choice',
      score: 1,
      q: String.raw`求下列函数的导数：
$y=\mathrm{e}^{-3x^2}$
（　）`,
      opts: [String.raw`$-6xe^{-3x^2}$`, String.raw`$-3xe^{-3x^2}$`, String.raw`$6xe^{-3x^2}$`, String.raw`$-6xe^{-6x}$`],
      ans: 'A',
      exp: String.raw`对$e^u$求导时指数原样保留，$u'$放在指数函数外面。这里$u=-3x^2$，所以乘数是$-6x$。`,
      rubric: []
    },
    {
      id: 'o-ch2-2-q6-s4',
      src: 'ch2-2-q6',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'choice',
      score: 1,
      q: String.raw`求下列函数的导数：
$y=\ln(1+x^2)$
（　）`,
      opts: [String.raw`$\frac1{1+x^2}$`, String.raw`$\frac{2x}{1+x^2}$`, String.raw`$\frac1{2x}$`, String.raw`$\frac{2}{1+x^2}$`],
      ans: 'B',
      exp: String.raw`$\ln u$求导为$u'/u$。分母保留$1+x^2$，分子取它的导数$2x$。原函数是偶函数，导数应为奇函数。`,
      rubric: []
    },
    {
      id: 'o-ch2-2-q6-s5',
      src: 'ch2-2-q6',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'choice',
      score: 1,
      q: String.raw`求下列函数的导数：
$y=\sin^2 x$
（　）`,
      opts: [String.raw`$\sin 2x$`, String.raw`$\cos^2x$`, String.raw`$2\cos x$`, String.raw`$2x\cos(x^2)$`],
      ans: 'A',
      exp: String.raw`$\sin^2 x$是把$\sin x$平方。先降幂得到$2\sin x$，再乘$\cos x$，即$\sin 2x$。$2x\cos(x^2)$对应的是$\sin(x^2)$。`,
      rubric: []
    },
    {
      id: 'o-ch2-2-q6-s6',
      src: 'ch2-2-q6',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'choice',
      score: 1,
      q: String.raw`求下列函数的导数：
$y=\sqrt{a^2-x^2}$
（　）`,
      opts: [String.raw`$\frac{x}{\sqrt{a^2-x^2}}$`, String.raw`$-\frac{1}{2\sqrt{a^2-x^2}}$`, String.raw`$-\frac{x}{\sqrt{a^2-x^2}}$`, String.raw`$-\frac{2x}{\sqrt{a^2-x^2}}$`],
      ans: 'C',
      exp: String.raw`$a$固定不动。根号外层给出$1/(2\sqrt{a^2-x^2})$，内层给出$-2x$。乘起来约掉2，保留负号。`,
      rubric: []
    },
    {
      id: 'o-ch2-2-q6-s7',
      src: 'ch2-2-q6',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'choice',
      score: 1,
      q: String.raw`求下列函数的导数：
$y=\tan x^2$
（　）`,
      opts: [String.raw`$2\tan x\sec^2x$`, String.raw`$\sec^2(x^2)$`, String.raw`$2x\sec^2(x^2)$`, String.raw`$2x\tan^2(x^2)$`],
      ans: 'C',
      exp: String.raw`自变量是$x^2$，先让正切变为$\sec^2(x^2)$，再乘$2x$。$2\tan x\sec^2x$是给$(\tan x)^2$求导的结果。`,
      rubric: []
    },
    {
      id: 'o-ch2-2-q6-s8',
      src: 'ch2-2-q6',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'choice',
      score: 1,
      q: String.raw`求下列函数的导数：
$y=\arctan(\mathrm{e}^x)$
（　）`,
      opts: [String.raw`$\frac{e^x}{1+e^{2x}}$`, String.raw`$\frac1{1+e^{2x}}$`, String.raw`$\frac{e^x}{1+e^x}$`, String.raw`$\frac{e^x}{\sqrt{1-e^{2x}}}$`],
      ans: 'A',
      exp: String.raw`反正切的导数是$1/(1+u^2)$。取$u=e^x$时，分母里的平方是$e^{2x}$，分子还要乘内层导数$e^x$。`,
      rubric: []
    },
    {
      id: 'o-ch2-2-q6-s9',
      src: 'ch2-2-q6',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'fill',
      score: 1,
      q: String.raw`设$y=(\arcsin x)^2$，若$y'=k\frac{\arcsin x}{\sqrt{1-x^2}}$，则$k=$______。`,
      ans: String.raw`$2$`,
      exp: String.raw`设$u=\arcsin x$。由$(u^2)'=2uu'$，一个因子保留为反正弦，另一个变为$1/\sqrt{1-x^2}$。系数2来自外面的平方。`,
      rubric: []
    },
    {
      id: 'o-ch2-2-q6-s10',
      src: 'ch2-2-q6',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'choice',
      score: 1,
      q: String.raw`求下列函数的导数：
$y=\ln\cos x$.
（　）`,
      opts: [String.raw`$\tan x$`, String.raw`$-\tan x$`, String.raw`$\cot x$`, String.raw`$-\sec x$`],
      ans: 'B',
      exp: String.raw`在$\cos x>0$的区间内，导数等于真数的导数除以真数，即$-\sin x/\cos x$。`,
      rubric: []
    },
    {
      id: 'o-ch2-2-q7-s1',
      src: 'ch2-2-q7',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'choice',
      score: 1,
      q: String.raw`求下列函数的导数：
$y=\arcsin(1-2x)$
（　）`,
      opts: [String.raw`$\frac1{\sqrt{x-x^2}}$`, String.raw`$-\frac2{\sqrt{x-x^2}}$`, String.raw`$-\frac1{\sqrt{x-x^2}}$`, String.raw`$-\frac1{2\sqrt{x-x^2}}$`],
      ans: 'C',
      exp: String.raw`内层导数为$-2$。分母$\sqrt{1-(1-2x)^2}=\sqrt{4x(1-x)}$可提出2，正好和分子约掉，负号还在。`,
      rubric: []
    },
    {
      id: 'o-ch2-2-q7-s2',
      src: 'ch2-2-q7',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'fill',
      score: 1,
      q: String.raw`设$y=1/\sqrt{1-x^2}$，若$y'=x(1-x^2)^p$，则$p=$______。`,
      ans: String.raw`$-\frac32$`,
      exp: String.raw`把$y$写成$(1-x^2)^{-1/2}$，指数求导后减一变成$-3/2$，前面的$-1/2$与内层导数$-2x$相乘得$x$。`,
      rubric: []
    },
    {
      id: 'o-ch2-2-q7-s3',
      src: 'ch2-2-q7',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'choice',
      score: 1,
      q: String.raw`求下列函数的导数：
$y=\mathrm{e}^{-\frac{x}{2}}\cos 3x$
（　）`,
      opts: [String.raw`$-\frac12e^{-x/2}(\cos 3x-6\sin 3x)$`, String.raw`$-\frac12e^{-x/2}(\cos 3x+6\sin 3x)$`, String.raw`$-\frac12e^{-x/2}(\cos 3x+3\sin 3x)$`, String.raw`$-3e^{-x/2}\sin 3x$`],
      ans: 'B',
      exp: String.raw`两项分别是$-\frac12e^{-x/2}\cos 3x$和$-3e^{-x/2}\sin 3x$。提出$-\frac12e^{-x/2}$之后，第二项的系数变成6。`,
      rubric: []
    },
    {
      id: 'o-ch2-2-q7-s4',
      src: 'ch2-2-q7',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'fill',
      score: 1,
      q: String.raw`设$y=\arccos(1/x)$，则$y'(-2)\sqrt3=$______。`,
      ans: String.raw`$\frac12$`,
      exp: String.raw`反余弦和倒数求导各带一个负号。$y'=1/(x^2\sqrt{1-1/x^2})=1/(|x|\sqrt{x^2-1})$，这里$\sqrt{x^2}=|x|$。代入$-2$得到$1/(2\sqrt3)$，乘$\sqrt3$后为正。`,
      rubric: []
    },
    {
      id: 'o-ch2-2-q7-s5',
      src: 'ch2-2-q7',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'choice',
      score: 1,
      q: String.raw`求下列函数的导数：
$y=\dfrac{1-\ln x}{1+\ln x}$
（　）`,
      opts: [String.raw`$\frac{-2}{x(1+\ln x)}$`, String.raw`$\frac{2}{x(1+\ln x)^2}$`, String.raw`$-\frac{2\ln x}{x(1+\ln x)^2}$`, String.raw`$-\frac2{x(1+\ln x)^2}$`],
      ans: 'D',
      exp: String.raw`分子与分母加起来是2，所以原式可拆为$2/(1+\ln x)-1$。倒数求导带负号和分母平方，内层再贡献一个$1/x$。`,
      rubric: []
    },
    {
      id: 'o-ch2-2-q7-s6',
      src: 'ch2-2-q7',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'choice',
      score: 1,
      q: String.raw`求下列函数的导数：
$y=\dfrac{\sin 2x}{x}$
（　）`,
      opts: [String.raw`$\frac{x\cos 2x-\sin 2x}{x^2}$`, String.raw`$\frac{2x\cos 2x-\sin 2x}{x^2}$`, String.raw`$\frac{2x\cos 2x+\sin 2x}{x^2}$`, String.raw`$\frac{2\cos 2x}{x}$`],
      ans: 'B',
      exp: String.raw`令$u=\sin 2x$，便有$(u/x)'=(xu'-u)/x^2$。$u'=2\cos 2x$里的2来自角度$2x$，分子第二项还要减掉原来的$\sin 2x$。`,
      rubric: []
    },
    {
      id: 'o-ch2-2-q7-s7',
      src: 'ch2-2-q7',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'fill',
      score: 1,
      q: String.raw`设$y=\arcsin\sqrt x$，则$y'(1/2)=$______。`,
      ans: String.raw`$1$`,
      exp: String.raw`从外到内两层导数为$1/\sqrt{1-x}$和$1/(2\sqrt x)$，乘积是$1/(2\sqrt{x(1-x)})$。当$x=1/2$时根号内为$1/4$。`,
      rubric: []
    },
    {
      id: 'o-ch2-2-q7-s8',
      src: 'ch2-2-q7',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'choice',
      score: 1,
      q: String.raw`求下列函数的导数：
$y=\ln(x+\sqrt{a^2+x^2})$
（　）`,
      opts: [String.raw`$\frac1{x+\sqrt{a^2+x^2}}$`, String.raw`$\frac1{\sqrt{a^2+x^2}}$`, String.raw`$\frac{x}{a^2+x^2}$`, String.raw`$\frac{x}{\sqrt{a^2+x^2}}$`],
      ans: 'B',
      exp: String.raw`记$s=\sqrt{a^2+x^2}$。真数$x+s$的导数$1+x/s=(s+x)/s$恰好含有真数本身。除以$x+s$，只剩$1/s$。`,
      rubric: []
    },
    {
      id: 'o-ch2-2-q7-s9',
      src: 'ch2-2-q7',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'choice',
      score: 1,
      q: String.raw`求下列函数的导数：
$y=\ln(\sec x+\tan x)$
（　）`,
      opts: [String.raw`$\tan x$`, String.raw`$\sec x\tan x$`, String.raw`$\sec^2x$`, String.raw`$\sec x$`],
      ans: 'D',
      exp: String.raw`求真数的导数，$\sec x\tan x+\sec^2x=\sec x(\tan x+\sec x)$。对数求导时分母刚好约去括号。`,
      rubric: []
    },
    {
      id: 'o-ch2-2-q7-s10',
      src: 'ch2-2-q7',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'choice',
      score: 1,
      q: String.raw`求下列函数的导数：
$y=\ln(\csc x-\cot x)$.
（　）`,
      opts: [String.raw`$-\csc x$`, String.raw`$\cot x$`, String.raw`$-\cot x$`, String.raw`$\csc x$`],
      ans: 'D',
      exp: String.raw`$(-\cot x)'=+\csc^2x$，因此真数的导数是$\csc x(\csc x-\cot x)$。除以原来的真数，就能看出结果的符号。`,
      rubric: []
    },
    {
      id: 'o-ch2-2-q8-s1',
      src: 'ch2-2-q8',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'fill',
      score: 1,
      q: String.raw`设$y=(\arcsin(x/2))^2$，若$y'=k\frac{\arcsin(x/2)}{\sqrt{4-x^2}}$，则$k=$______。`,
      ans: String.raw`$2$`,
      exp: String.raw`$\arcsin(x/2)$的导数是$\frac{1/2}{\sqrt{1-x^2/4}}=1/\sqrt{4-x^2}$。根号提出的$1/2$已经与内层导数抵消，平方求导产生的2要保留。`,
      rubric: []
    },
    {
      id: 'o-ch2-2-q8-s2',
      src: 'ch2-2-q8',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'choice',
      score: 1,
      q: String.raw`求下列函数的导数：
$y=\ln\tan\dfrac{x}{2}$
（　）`,
      opts: [String.raw`$\csc x$`, String.raw`$\sec x$`, String.raw`$\frac12\csc x$`, String.raw`$2\csc x$`],
      ans: 'A',
      exp: String.raw`令$u=x/2$，链式法则给出$y'=\sec^2u/(2\tan u)$。把正切和正割换成正弦、余弦后，分母是$2\sin u\cos u=\sin x$。`,
      rubric: []
    },
    {
      id: 'o-ch2-2-q8-s3',
      src: 'ch2-2-q8',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'fill',
      score: 1,
      q: String.raw`设$y=\sqrt{1+\ln^2x}$，则$y'(1)=$______。`,
      ans: String.raw`$0$`,
      exp: String.raw`对根式求导，分子出现$(\ln^2 x)'=2\ln x/x$，所以$y'=\ln x/(x\sqrt{1+\ln^2x})$。在1处$\ln1=0$，分母为1。这里也恰好是函数的最低点。`,
      rubric: []
    },
    {
      id: 'o-ch2-2-q8-s4',
      src: 'ch2-2-q8',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'choice',
      score: 1,
      q: String.raw`求下列函数的导数：
$y=\mathrm{e}^{\arctan\sqrt{x}}$
（　）`,
      opts: [String.raw`$\frac{e^{\arctan\sqrt{x}}}{1+x}$`, String.raw`$\frac{e^{\arctan\sqrt{x}}}{2\sqrt x(1+x)}$`, String.raw`$\frac{e^{\arctan\sqrt{x}}}{2\sqrt x(1+x^2)}$`, String.raw`$\frac{e^{\arctan\sqrt{x}}}{2\sqrt x}$`],
      ans: 'B',
      exp: String.raw`指数函数求导后原样保留，再乘$(\arctan\sqrt x)'$。反正切的分母里$(\sqrt x)^2=x$，最后还要乘根号的导数$1/(2\sqrt x)$。`,
      rubric: []
    },
    {
      id: 'o-ch2-2-q8-s5',
      src: 'ch2-2-q8',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'fill',
      auto: false,
      score: 1,
      q: String.raw`求下列函数的导数：
$y=\sin^n x\cos nx$
______`,
      ans: String.raw`$n\sin^{n-1}x\cos((n+1)x)$`,
      exp: String.raw`对两因子分别求导，都能提出$n\sin^{n-1}x$。余下$\cos x\cos nx-\sin x\sin nx$，中间是减号，对应和角$x+nx$的余弦。`,
      rubric: []
    },
    {
      id: 'o-ch2-2-q8-s6',
      src: 'ch2-2-q8',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'choice',
      score: 1,
      q: String.raw`求下列函数的导数：
$y=\arctan\dfrac{x+1}{x-1}$
（　）`,
      opts: [String.raw`$\frac1{1+x^2}$`, String.raw`$-\frac2{1+x^2}$`, String.raw`$-\frac1{1+x^2}$`, String.raw`$-\frac2{(x-1)^2}$`],
      ans: 'C',
      exp: String.raw`内层分式的导数为$-2/(x-1)^2$。再除以$1+((x+1)/(x-1))^2$时，分母化成$(x-1)^2+(x+1)^2=2(1+x^2)$。原函数在$x=1$处仍然没有定义。`,
      rubric: []
    },
    {
      id: 'o-ch2-2-q8-s7',
      src: 'ch2-2-q8',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'fill',
      auto: false,
      score: 1,
      q: String.raw`求下列函数的导数：
$y=\dfrac{\arcsin x}{\arccos x}$
______`,
      ans: String.raw`$\frac{\pi}{2\sqrt{1-x^2}(\arccos x)^2}$`,
      exp: String.raw`分子换成$\pi/2-\arccos x$，原式就是$\pi/(2\arccos x)-1$。求导时倒数和反余弦的负号相消，常数项消失。`,
      rubric: []
    },
    {
      id: 'o-ch2-2-q8-s8',
      src: 'ch2-2-q8',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'choice',
      score: 1,
      q: String.raw`设$y=\ln\ln\ln x$，则$y'=$（　）。`,
      opts: [String.raw`$\frac1{x\ln x\ln\ln x}$`, String.raw`$\frac1{x\ln x}$`, String.raw`$\frac1{\ln x\ln\ln x}$`, String.raw`$\frac1{x\ln\ln x}$`],
      ans: 'A',
      exp: String.raw`从最外层看，$y=\ln u$，其中$u=\ln\ln x$。先算$u'=1/(x\ln x)$，再除以$u$。只写$1/(x\ln x)$少求了一层。`,
      rubric: []
    },
    {
      id: 'o-ch2-2-q8-s9',
      src: 'ch2-2-q8',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'choice',
      score: 1,
      q: String.raw`设$y=\frac{\sqrt{1+x}-\sqrt{1-x}}{\sqrt{1+x}+\sqrt{1-x}}$，记$s=\sqrt{1-x^2}$，则$y'=$（　）。`,
      opts: [String.raw`$\frac1{1+s}$`, String.raw`$\frac{x}{s(1+s)}$`, String.raw`$\frac1{(1+s)^2}$`, String.raw`$\frac1{s(1+s)}$`],
      ans: 'D',
      exp: String.raw`上下同乘$\sqrt{1+x}+\sqrt{1-x}$，分子变成$2x$，分母变成$2+2s$。由$s'=-x/s$得$y'=(1+s+x^2/s)/(1+s)^2$，用$s^2+x^2=1$约分。这里没有除以$x$，零点也适用。`,
      rubric: []
    },
    {
      id: 'o-ch2-2-q8-s10',
      src: 'ch2-2-q8',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'fill',
      auto: false,
      score: 1,
      q: String.raw`求下列函数的导数：
$y=\arcsin\sqrt{\dfrac{1-x}{1+x}}$.
______`,
      ans: String.raw`$-\frac1{(1+x)\sqrt{2x(1-x)}}\quad(0<x<1)$`,
      exp: String.raw`令$u=(1-x)/(1+x)$。反正弦与根号合起来的导数是$u'/(2\sqrt{u(1-u)})$。代入$u'=-2/(1+x)^2$与$1-u=2x/(1+x)$，可约掉一个$1+x$。负号与原函数递减一致。`,
      rubric: []
    },
    {
      id: 'o-ch2-2-q10-s1',
      src: 'ch2-2-q10',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'choice',
      score: 5,
      q: String.raw`设 $f(x)$ 可导，求下列函数的导数 $\dfrac{\mathrm{d}y}{\mathrm{d}x}$：
$y=f(x^2)$
（　）`,
      opts: [String.raw`$f'(x^2)$`, String.raw`$2xf'(x)$`, String.raw`$2f'(x^2)$`, String.raw`$2xf'(x^2)$`],
      ans: 'D',
      exp: String.raw`$f$接到的输入是$x^2$，所以外层导数要在$x^2$处取值。输入本身的变化率为$2x$，两者相乘。`,
      rubric: []
    },
    {
      id: 'o-ch2-2-q10-s2',
      src: 'ch2-2-q10',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'choice',
      score: 5,
      q: String.raw`设 $f(x)$ 可导，求下列函数的导数 $\dfrac{\mathrm{d}y}{\mathrm{d}x}$：
$y=f(\sin^2 x)+f(\cos^2 x)$.
（　）`,
      opts: [String.raw`$\sin 2x[f'(\sin^2x)-f'(\cos^2x)]$`, String.raw`$\sin 2x[f'(\sin^2x)+f'(\cos^2x)]$`, String.raw`$f'(\sin^2x)+f'(\cos^2x)$`, String.raw`$0$`],
      ans: 'A',
      exp: String.raw`内层$\sin^2x,\cos^2x$的导数分别是$\sin 2x,-\sin 2x$。虽然二者的和恒为1，经过$f$之后未必还能相加成常数，因为$f'$在两个输入处未必相等。`,
      rubric: []
    },
    {
      id: 'o-ch2-2-q11-s1',
      src: 'ch2-2-q11',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'fill',
      score: 1,
      q: String.raw`设$y=e^{-x}(x^2-2x+3)$，则$y'(0)=$______。`,
      ans: String.raw`$-5$`,
      exp: String.raw`记$P=x^2-2x+3$，则$(e^{-x}P)'=e^{-x}(P'-P)$。在零点，$P'(0)=-2$，$P(0)=3$，所以导数为$1\cdot(-2-3)$。`,
      rubric: []
    },
    {
      id: 'o-ch2-2-q11-s2',
      src: 'ch2-2-q11',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'choice',
      score: 1,
      q: String.raw`设$y=\sin^2x\sin(x^2)$，已知$y'=\sin 2x\sin(x^2)+R$，则$R=$（　）。`,
      opts: [String.raw`$2x\sin^2x\cos(x^2)$`, String.raw`$2x\sin^2x\cos^2x$`, String.raw`$\sin^2x\cos(x^2)$`, String.raw`$2x\sin 2x\cos(x^2)$`],
      ans: 'A',
      exp: String.raw`题中给出的第一项来自$(\sin^2x)'\sin(x^2)$。第二项要把$\sin^2x$原样保留，给$\sin(x^2)$求导得到$2x\cos(x^2)$。`,
      rubric: []
    },
    {
      id: 'o-ch2-2-q11-s3',
      src: 'ch2-2-q11',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'fill',
      score: 1,
      q: String.raw`设$y=(\arctan(x/2))^2$，则$y'(2)/\pi=$______。`,
      ans: String.raw`$\frac18$`,
      exp: String.raw`令$u=\arctan(x/2)$，则$u'=2/(4+x^2)$。在$x=2$处，$u=\pi/4$且$u'=1/4$，所以$y'=2uu'=\pi/8$。`,
      rubric: []
    },
    {
      id: 'o-ch2-2-q11-s4',
      src: 'ch2-2-q11',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'choice',
      score: 1,
      q: String.raw`求下列函数的导数：
$y=\dfrac{\ln x}{x^n}$
（　）`,
      opts: [String.raw`$\frac{1-n\ln x}{x^n}$`, String.raw`$\frac{1-n\ln x}{x^{n+1}}$`, String.raw`$\frac{1+n\ln x}{x^{n+1}}$`, String.raw`$\frac{n-\ln x}{x^{n+1}}$`],
      ans: 'B',
      exp: String.raw`写成$x^{-n}\ln x$，可直接提出公因子$x^{-n-1}$。对负幂求导给$-n\ln x$，对对数求导给1。`,
      rubric: []
    },
    {
      id: 'o-ch2-2-q11-s5',
      src: 'ch2-2-q11',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'fill',
      auto: false,
      score: 1,
      q: String.raw`求下列函数的导数：
$y=\dfrac{\mathrm{e}^t-\mathrm{e}^{-t}}{\mathrm{e}^t+\mathrm{e}^{-t}}$
______`,
      ans: String.raw`$\frac4{(e^t+e^{-t})^2}$`,
      exp: String.raw`记分子为$u$，分母为$v$，会发现$u'=v$，$v'=u$。商的导数为$(v^2-u^2)/v^2$。分子用平方差公式得到$2e^t\cdot2e^{-t}=4$。`,
      rubric: []
    },
    {
      id: 'o-ch2-2-q11-s6',
      src: 'ch2-2-q11',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'choice',
      score: 1,
      q: String.raw`求下列函数的导数：
$y=\ln\cos\dfrac{1}{x}$
（　）`,
      opts: [String.raw`$\frac1{x^2}\tan\frac1x$`, String.raw`$-\frac1{x^2}\tan\frac1x$`, String.raw`$-\tan\frac1x$`, String.raw`$\frac1x\tan\frac1x$`],
      ans: 'A',
      exp: String.raw`先对$\ln\cos u$求导得到$-\tan u$，再乘$(1/x)'=-1/x^2$。两个负号相消，角度仍为$1/x$。`,
      rubric: []
    },
    {
      id: 'o-ch2-2-q11-s7',
      src: 'ch2-2-q11',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'fill',
      score: 1,
      q: String.raw`设$y=e^{-\sin^2(1/x)}$，若$\frac{y'}y=\frac{k}{x^2}\sin\frac2x$，则$k=$______。`,
      ans: String.raw`$1$`,
      exp: String.raw`$y'/y$就是指数的导数。$-\sin^2u$求导给出$-\sin 2u$，乘上$u'=-1/x^2$后为正。平方降幂产生的2已经用在倍角公式里。`,
      rubric: []
    },
    {
      id: 'o-ch2-2-q11-s8',
      src: 'ch2-2-q11',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'choice',
      score: 1,
      q: String.raw`求下列函数的导数：
$y=\sqrt{x+\sqrt{x}}$
（　）`,
      opts: [String.raw`$\frac1{2\sqrt{x+\sqrt x}}$`, String.raw`$\frac1{4\sqrt x\sqrt{x+\sqrt x}}$`, String.raw`$\frac{1+\sqrt x}{2\sqrt{x+\sqrt x}}$`, String.raw`$\frac{2\sqrt x+1}{4\sqrt x\sqrt{x+\sqrt x}}$`],
      ans: 'D',
      exp: String.raw`外层根号求导后，要乘整个$x+\sqrt x$的导数$1+1/(2\sqrt x)$。合成一个分式时分子是$2\sqrt x+1$。`,
      rubric: []
    },
    {
      id: 'o-ch2-2-q11-s9',
      src: 'ch2-2-q11',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'fill',
      auto: false,
      score: 1,
      q: String.raw`求下列函数的导数：
$y=x\arcsin\dfrac{x}{2}+\sqrt{4-x^2}$
______`,
      ans: String.raw`$\arcsin(x/2)$`,
      exp: String.raw`积求导后得到$\arcsin(x/2)+x/\sqrt{4-x^2}$。后面根式的导数是$-x/\sqrt{4-x^2}$，两项恰好相消。`,
      rubric: []
    },
    {
      id: 'o-ch2-2-q11-s10',
      src: 'ch2-2-q11',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'choice',
      score: 1,
      q: String.raw`设$y=\arcsin\frac{2t}{1+t^2}$，当$|t|>1$时，$y'=$（　）。`,
      opts: [String.raw`$-\frac2{1+t^2}$`, String.raw`$\frac2{1+t^2}$`, String.raw`$\frac{2(1-t^2)}{(1+t^2)^2}$`, String.raw`$-\frac2{t^2-1}$`],
      ans: 'A',
      exp: String.raw`链式法则给出$y'=\frac{2(1-t^2)}{(1+t^2)\sqrt{(1-t^2)^2}}$。关键是$\sqrt{(1-t^2)^2}=|1-t^2|$，当$|t|>1$时它等于$t^2-1$，约分会留下负号。`,
      rubric: []
    },
    {
      id: 'o-ch2-2-q12-s1',
      src: 'ch2-2-q12',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'choice',
      score: 1,
      q: String.raw`求下列函数的导数：
$y=\mathrm{ch}(\mathrm{sh}\ x)$
（　）`,
      opts: [String.raw`$\cosh(\sinh x)\cosh x$`, String.raw`$\sinh(\sinh x)\sinh x$`, String.raw`$\sinh(\sinh x)\cosh x$`, String.raw`$\cosh(\cosh x)\sinh x$`],
      ans: 'C',
      exp: String.raw`教材用$\mathrm{sh},\mathrm{ch}$表示$\sinh,\cosh$。最外层$\cosh$求导变成$\sinh$，自变量保留$\sinh x$，内层求导再乘$\cosh x$。`,
      rubric: []
    },
    {
      id: 'o-ch2-2-q12-s2',
      src: 'ch2-2-q12',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'choice',
      score: 1,
      q: String.raw`求下列函数的导数：
$y=\mathrm{sh}\ x\cdot\mathrm{e}^{\mathrm{ch}\ x}$
（　）`,
      opts: [String.raw`$e^{\cosh x}\cosh x$`, String.raw`$e^{\cosh x}(\cosh x-\sinh^2x)$`, String.raw`$e^{\cosh x}(\cosh x+\sinh x)$`, String.raw`$e^{\cosh x}(\cosh x+\sinh^2x)$`],
      ans: 'D',
      exp: String.raw`对$\sinh x$求导产生$\cosh x$。对$e^{\cosh x}$求导多出一个$\sinh x$，与原来的$\sinh x$相乘得到平方。两项都含$e^{\cosh x}$。`,
      rubric: []
    },
    {
      id: 'o-ch2-2-q12-s3',
      src: 'ch2-2-q12',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'choice',
      score: 1,
      q: String.raw`求下列函数的导数：
$y=\mathrm{th}(\ln x)$
（　）`,
      opts: [String.raw`$\frac1{x\cosh^2(\ln x)}$`, String.raw`$\frac{x}{\cosh^2(\ln x)}$`, String.raw`$\frac1{\cosh^2(\ln x)}$`, String.raw`$\frac1{x\sinh^2(\ln x)}$`],
      ans: 'A',
      exp: String.raw`$\tanh u=\sinh u/\cosh u$求导时分子为$\cosh^2u-\sinh^2u=1$。代入$u=\ln x$，再乘$1/x$。`,
      rubric: []
    },
    {
      id: 'o-ch2-2-q12-s4',
      src: 'ch2-2-q12',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'choice',
      score: 1,
      q: String.raw`求下列函数的导数：
$y=\mathrm{sh}^3 x+\mathrm{ch}^2 x$
（　）`,
      opts: [String.raw`$\sinh x\cosh x(3\sinh x-2)$`, String.raw`$\sinh x\cosh x(3\cosh x+2)$`, String.raw`$3\sinh^2x+2\cosh x$`, String.raw`$\sinh x\cosh x(3\sinh x+2)$`],
      ans: 'D',
      exp: String.raw`两项的导数分别是$3\sinh^2x\cosh x$和$2\cosh x\sinh x$。双曲余弦求导为正的双曲正弦，所以提取公因式后是加号。`,
      rubric: []
    },
    {
      id: 'o-ch2-2-q12-s5',
      src: 'ch2-2-q12',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'fill',
      score: 1,
      q: String.raw`设$y=\tanh(1-x^2)$，则$y'(1)=$______。`,
      ans: String.raw`$-2$`,
      exp: String.raw`$y'=-2x/\cosh^2(1-x^2)$。代入$x=1$，双曲余弦的自变量为0，$\cosh0=1$，只剩内层导数$-2$。`,
      rubric: []
    },
    {
      id: 'o-ch2-2-q12-s6',
      src: 'ch2-2-q12',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'choice',
      score: 1,
      q: String.raw`求下列函数的导数：
$y=\mathrm{arsh}(x^2+1)$
（　）`,
      opts: [String.raw`$\frac{2x}{\sqrt{x^4+2x^2}}$`, String.raw`$\frac1{\sqrt{x^4+2x^2+2}}$`, String.raw`$\frac{2x}{\sqrt{x^4+2x^2+2}}$`, String.raw`$\frac{2x}{x^2+2}$`],
      ans: 'C',
      exp: String.raw`反双曲正弦的导数是$1/\sqrt{1+u^2}$。代入$u=x^2+1$，根号内是$1+(x^2+1)^2=x^4+2x^2+2$，分子乘上$2x$。`,
      rubric: []
    },
    {
      id: 'o-ch2-2-q12-s7',
      src: 'ch2-2-q12',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'fill',
      score: 1,
      q: String.raw`设$y=\mathrm{arch}(e^{2x})$，$x>0$。若$y'=ke^{2x}/\sqrt{e^{4x}-1}$，则$k=$______。`,
      ans: String.raw`$2$`,
      exp: String.raw`由$\cosh y=e^{2x}$得$\sinh y\cdot y'=2e^{2x}$。这里$y>0$，所以$\sinh y=\sqrt{\cosh^2 y-1}=\sqrt{e^{4x}-1}$。分子中的2来自指数$2x$。`,
      rubric: []
    },
    {
      id: 'o-ch2-2-q12-s8',
      src: 'ch2-2-q12',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'choice',
      score: 1,
      q: String.raw`求下列函数的导数：
$y=\arctan(\mathrm{th}\ x)$
（　）`,
      opts: [String.raw`$\frac1{1+\tanh^2x}$`, String.raw`$\frac1{\cosh^2x}$`, String.raw`$1$`, String.raw`$\frac1{1+2\sinh^2x}$`],
      ans: 'D',
      exp: String.raw`把反正切与双曲正切的导数相乘得$1/[(1+\tanh^2x)\cosh^2x]$。分母等于$\cosh^2x+\sinh^2x=1+2\sinh^2x$。`,
      rubric: []
    },
    {
      id: 'o-ch2-2-q12-s9',
      src: 'ch2-2-q12',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'fill',
      auto: false,
      score: 1,
      q: String.raw`求下列函数的导数：
$y=\ln\mathrm{ch}\ x+\dfrac{1}{2\mathrm{ch}^2 x}$
______`,
      ans: String.raw`$\tanh^3x$`,
      exp: String.raw`前一项求导为$\tanh x$，后一项为$-\sinh x/\cosh^3 x$。提出$\tanh x$后，剩下$1-1/\cosh^2x=\tanh^2x$。`,
      rubric: []
    },
    {
      id: 'o-ch2-2-q12-s10',
      src: 'ch2-2-q12',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'choice',
      score: 1,
      q: String.raw`设$u=\frac{x-1}{x+1}$，$y=\cosh^2u$，则$\frac{dy}{dx}=$（　）。`,
      opts: [String.raw`$\sinh(2u)$`, String.raw`$\frac{\sinh(2u)}{(x+1)^2}$`, String.raw`$-\frac2{(x+1)^2}\sinh(2u)$`, String.raw`$\frac2{(x+1)^2}\sinh(2u)$`],
      ans: 'D',
      exp: String.raw`$2\cosh u\sinh u=\sinh(2u)$给出外层导数。内层写成$u=1-2/(x+1)$，易得$u'=2/(x+1)^2$，两者相乘即可。`,
      rubric: []
    }
  ]
};
