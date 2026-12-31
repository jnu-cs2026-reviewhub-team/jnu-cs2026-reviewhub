/* 模拟考试客观题版本：由课后习题就地改造，独立id，src指向原题。 */
export default {
  id: 'o-ch2-4',
  name: '习题2-4 隐函数及由参数方程所确定的函数的导数',
  questions: [
    {
      id: 'o-ch2-4-q1-s1',
      src: 'ch2-4-q1',
      point: ['第2章 导数与微分', '隐函数与参数方程求导'],
      type: 'fill',
      auto: false,
      score: 3,
      q: String.raw`求由下列方程所确定的隐函数的导数 $\dfrac{\mathrm{d}y}{\mathrm{d}x}$：
$y^2-2xy+9=0$
______`,
      ans: String.raw`$\frac y{y-x}$`,
      exp: String.raw`$xy$里两个因子都在变，所以$(xy)'=y+xy'$。两边求导约去2后得到$yy'-y-xy'=0$，含$y'$的两项合并成$(y-x)y'=y$。`,
      rubric: []
    },
    {
      id: 'o-ch2-4-q1-s2',
      src: 'ch2-4-q1',
      point: ['第2章 导数与微分', '隐函数与参数方程求导'],
      type: 'choice',
      score: 3,
      q: String.raw`求由下列方程所确定的隐函数的导数 $\dfrac{\mathrm{d}y}{\mathrm{d}x}$：
$x^3+y^3-3axy=0$
（　）`,
      opts: [String.raw`$\frac{x^2-ay}{y^2-ax}$`, String.raw`$\frac{ay-x^2}{y^2}$`, String.raw`$\frac{ay-x^2}{y^2+ax}$`, String.raw`$\frac{ay-x^2}{y^2-ax}$`],
      ans: 'D',
      exp: String.raw`对$x$求导再除以3，得$x^2+y^2y'=a(y+xy')$。把$axy'$移到左侧、$x^2$移到右侧，就能看出分母是$y^2-ax$，分子是$ay-x^2$。`,
      rubric: []
    },
    {
      id: 'o-ch2-4-q1-s3',
      src: 'ch2-4-q1',
      point: ['第2章 导数与微分', '隐函数与参数方程求导'],
      type: 'fill',
      auto: false,
      score: 3,
      q: String.raw`求由下列方程所确定的隐函数的导数 $\dfrac{\mathrm{d}y}{\mathrm{d}x}$：
$xy=\mathrm{e}^{x+y}$
______`,
      ans: String.raw`$\frac{e^{x+y}-y}{x-e^{x+y}}$`,
      exp: String.raw`左边的导数为$y+xy'$，右边指数里还有一个$y$，故导数为$e^{x+y}(1+y')$。把所有含$y'$的项移到左边，它的系数是$x-e^{x+y}$。`,
      rubric: []
    },
    {
      id: 'o-ch2-4-q1-s4',
      src: 'ch2-4-q1',
      point: ['第2章 导数与微分', '隐函数与参数方程求导'],
      type: 'choice',
      score: 3,
      q: String.raw`求由下列方程所确定的隐函数的导数 $\dfrac{\mathrm{d}y}{\mathrm{d}x}$：
$y=1-x\mathrm{e}^y$.
（　）`,
      opts: [String.raw`$-\frac{e^y}{1-xe^y}$`, String.raw`$-\frac{e^y}{1+xe^y}$`, String.raw`$-e^y$`, String.raw`$\frac{e^y}{1+xe^y}$`],
      ans: 'B',
      exp: String.raw`对$-xe^y$用乘积法则得$-e^y-xe^yy'$。移项后$(1+xe^y)y'=-e^y$，负号只留在右侧。`,
      rubric: []
    },
    {
      id: 'o-ch2-4-q3-s1',
      src: 'ch2-4-q3',
      point: ['第2章 导数与微分', '隐函数与参数方程求导'],
      type: 'fill',
      auto: false,
      score: 3,
      q: String.raw`求由下列方程所确定的隐函数的二阶导数 $\dfrac{\mathrm{d}^2y}{\mathrm{d}x^2}$：
$x^2-y^2=1$
______`,
      ans: String.raw`$-\frac1{y^3}$`,
      exp: String.raw`先得$yy'=x$，再求导得$(y')^2+yy''=1$。把$y'=x/y$代回，分子会出现$y^2-x^2$。原式给的是$x^2-y^2=1$，所以分子是$-1$。`,
      rubric: []
    },
    {
      id: 'o-ch2-4-q3-s2',
      src: 'ch2-4-q3',
      point: ['第2章 导数与微分', '隐函数与参数方程求导'],
      type: 'choice',
      score: 3,
      q: String.raw`求由下列方程所确定的隐函数的二阶导数 $\dfrac{\mathrm{d}^2y}{\mathrm{d}x^2}$：
$b^2x^2+a^2y^2=a^2b^2$
（　）`,
      opts: [String.raw`$-\frac{b^2}{a^2y}$`, String.raw`$\frac{b^4}{a^2y^3}$`, String.raw`$-\frac{b^4}{a^2y^3}$`, String.raw`$-\frac{b^2}{a^4y^3}$`],
      ans: 'C',
      exp: String.raw`由$b^2x+a^2yy'=0$得$y'=-b^2x/(a^2y)$。再求导，$y''=-b^2/(a^2y)-(y')^2/y$。通分后分子中的$a^2y^2+b^2x^2$可以直接换成$a^2b^2$。`,
      rubric: []
    },
    {
      id: 'o-ch2-4-q3-s3',
      src: 'ch2-4-q3',
      point: ['第2章 导数与微分', '隐函数与参数方程求导'],
      type: 'fill',
      auto: false,
      score: 3,
      q: String.raw`求由下列方程所确定的隐函数的二阶导数 $\dfrac{\mathrm{d}^2y}{\mathrm{d}x^2}$：
$y=\tan(x+y)$
______`,
      ans: String.raw`$-\frac{2(1+y^2)}{y^5}$`,
      exp: String.raw`用$\sec^2(x+y)=1+y^2$，一阶关系变为$y'=(1+y^2)(1+y')$。先解出$y'=-1-y^{-2}$，再求得$y''=2y^{-3}y'$。代回便可消去$y'$。`,
      rubric: []
    },
    {
      id: 'o-ch2-4-q3-s4',
      src: 'ch2-4-q3',
      point: ['第2章 导数与微分', '隐函数与参数方程求导'],
      type: 'choice',
      score: 3,
      q: String.raw`设$y=1+xe^y$，则$y''=$（　）。`,
      opts: [String.raw`$\frac{e^{2y}(3-y)}{(2-y)^3}$`, String.raw`$\frac{e^{2y}(3-y)}{(2-y)^2}$`, String.raw`$\frac{e^y}{2-y}$`, String.raw`$\frac{e^{2y}(1-y)}{(2-y)^3}$`],
      ans: 'A',
      exp: String.raw`由$y'=e^y+xe^yy'$和$xe^y=y-1$得到$y'=e^y/(2-y)$。先对$y$求右端的导数，得到$e^y(3-y)/(2-y)^2$。再乘$y'$才是对$x$的导数，因此分母是三次方。`,
      rubric: []
    },
    {
      id: 'o-ch2-4-q4-s1',
      src: 'ch2-4-q4',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'fill',
      auto: false,
      score: 3,
      q: String.raw`用对数求导法求下列函数的导数：
$y=\left(\dfrac{x}{1+x}\right)^x$
______`,
      ans: String.raw`$y\left(\ln\frac{x}{1+x}+\frac1{1+x}\right)$`,
      exp: String.raw`底数和指数都在变。取对数得到$\ln y=x\ln\frac{x}{1+x}$，右边求导时第二项为$x(\frac1x-\frac1{1+x})=1/(1+x)$。左边得到的是$y'/y$，最后乘回$y$。`,
      rubric: []
    },
    {
      id: 'o-ch2-4-q4-s2',
      src: 'ch2-4-q4',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'choice',
      score: 3,
      q: String.raw`设$y=\sqrt[5]{\frac{x-5}{\sqrt[5]{x^2+2}}}$，$x\ne5$，则$y'/y=$（　）。`,
      opts: [String.raw`$\frac1{5(x-5)}-\frac{2x}{5(x^2+2)}$`, String.raw`$\frac1{5(x-5)}-\frac{2x}{25(x^2+2)}$`, String.raw`$\frac1{x-5}-\frac{2x}{25(x^2+2)}$`, String.raw`$\frac1{5(x-5)}+\frac{2x}{25(x^2+2)}$`],
      ans: 'B',
      exp: String.raw`分母经历了内外两次开五次方，取对数后系数为$-1/25$。$\ln|y|=\frac15\ln|x-5|-\frac1{25}\ln(x^2+2)$，第二项求导时还要乘$2x$。`,
      rubric: []
    },
    {
      id: 'o-ch2-4-q4-s3',
      src: 'ch2-4-q4',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'fill',
      auto: false,
      score: 3,
      q: String.raw`用对数求导法求下列函数的导数：
$y=\dfrac{\sqrt{x+2}(3-x)^4}{(x+1)^5}$
______`,
      ans: String.raw`$y\left(\frac1{2(x+2)}-\frac4{3-x}-\frac5{x+1}\right)$，另有$y'(3)=0$。`,
      exp: String.raw`取$\ln|y|$后，$(3-x)^4$变成$4\ln|3-x|$，内层导数给负号。分母$(x+1)^5$的负号则来自对数之差。$x=3$处不能取对数，回到原式，四次因子求一次导后仍为0。`,
      rubric: []
    },
    {
      id: 'o-ch2-4-q4-s4',
      src: 'ch2-4-q4',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'choice',
      score: 3,
      q: String.raw`设$y=\sqrt{x\sin x\sqrt{1-e^x}}$，$-\pi<x<0$，则$y'/y=$（　）。`,
      opts: [String.raw`$\frac1{2x}+\frac12\cot x+\frac{e^x}{4(1-e^x)}$`, String.raw`$\frac1{2x}+\frac12\cot x-\frac{e^x}{4(1-e^x)}$`, String.raw`$\frac1{2x}+\frac12\cot x-\frac{e^x}{2(1-e^x)}$`, String.raw`$\frac1x+\cot x-\frac{e^x}{2(1-e^x)}$`],
      ans: 'B',
      exp: String.raw`这里$x$和$\sin x$都为负，拆对数要写$\ln|x|$和$\ln|\sin x|$。两层根号使$\ln(1-e^x)$的系数为$1/4$，而$(1-e^x)'=-e^x$，故末项为负。`,
      rubric: []
    },
    {
      id: 'o-ch2-4-q5-s1',
      src: 'ch2-4-q5',
      point: ['第2章 导数与微分', '隐函数与参数方程求导'],
      type: 'choice',
      score: 5,
      q: String.raw`设$x=at^2,\ y=bt^3$且$at\ne0$，则$dy/dx=$（　）。`,
      opts: [String.raw`$\frac{3bt^2}{2a}$`, String.raw`$\frac{3bt}{2a}$`, String.raw`$\frac{2a}{3bt}$`, String.raw`$\frac{bt}{a}$`],
      ans: 'B',
      exp: String.raw`斜率为$(dy/dt)/(dx/dt)$。分子是$3bt^2$，分母是$2at$。约去一个$t$，还剩一个$t$，不能直接把$y$和$x$相除。`,
      rubric: []
    },
    {
      id: 'o-ch2-4-q5-s2',
      src: 'ch2-4-q5',
      point: ['第2章 导数与微分', '隐函数与参数方程求导'],
      type: 'fill',
      score: 5,
      q: String.raw`设$x=\theta(1-\sin\theta)$，$y=\theta\cos\theta$。当$\theta=\pi$时，$(1+\pi)\frac{dy}{dx}=$______。`,
      ans: String.raw`$-1$`,
      exp: String.raw`乘积求导得$x'=1-\sin\theta-\theta\cos\theta$，$y'=\cos\theta-\theta\sin\theta$。在$\pi$处两者分别为$1+\pi$和$-1$。取$y'/x'$再乘$1+\pi$，得到$-1$。`,
      rubric: []
    },
    {
      id: 'o-ch2-4-q7-s1',
      src: 'ch2-4-q7',
      point: ['第2章 导数与微分', '隐函数与参数方程求导'],
      type: 'choice',
      score: 5,
      q: String.raw`曲线$x=\sin t,\ y=\cos 2t$在$t=\pi/4$处的切线、法线斜率依次为（　）。`,
      opts: [String.raw`$(-2\sqrt2,\frac1{2\sqrt2})$`, String.raw`$(\frac1{2\sqrt2},-2\sqrt2)$`, String.raw`$(-\sqrt2,\frac1{\sqrt2})$`, String.raw`$(2\sqrt2,-\frac1{2\sqrt2})$`],
      ans: 'A',
      exp: String.raw`消去参数得$y=1-2x^2$。在$x=\sqrt2/2$处，切线斜率$-4x=-2\sqrt2$，法线斜率是其负倒数。两条直线都经过$(\sqrt2/2,0)$。`,
      rubric: []
    },
    {
      id: 'o-ch2-4-q7-s2',
      src: 'ch2-4-q7',
      point: ['第2章 导数与微分', '隐函数与参数方程求导'],
      type: 'fill',
      auto: false,
      score: 5,
      q: String.raw`写出下列曲线在所给参数值相应的点处的切线方程和法线方程：
$\begin{cases}x=\dfrac{3at}{1+t^2},\\[2pt]y=\dfrac{3at^2}{1+t^2},\end{cases}$ 在 $t=2$ 处
______`,
      ans: String.raw`切线$4x+3y-12a=0$，法线$3x-4y+6a=0$。`,
      exp: String.raw`两个导数都有公因子$3a/(1+t^2)^2$，作比后只剩$2t/(1-t^2)$。代2得到斜率$-4/3$，法线斜率为$3/4$。用切点$(6a/5,12a/5)$分别写点斜式。`,
      rubric: []
    },
    {
      id: 'o-ch2-4-q8-s1',
      src: 'ch2-4-q8',
      point: ['第2章 导数与微分', '隐函数与参数方程求导'],
      type: 'choice',
      score: 3,
      q: String.raw`求下列参数方程所确定的函数的二阶导数 $\dfrac{\mathrm{d}^2y}{\mathrm{d}x^2}$：
$\begin{cases}x=\dfrac{t^2}{2},\\[2pt]y=1-t;\end{cases}$
（　）`,
      opts: [String.raw`$\frac1{t^3}$`, String.raw`$\frac1{t^2}$`, String.raw`$-\frac1{t^3}$`, String.raw`$0$`],
      ans: 'A',
      exp: String.raw`先得$dy/dx=-1/t$，对$t$求导为$1/t^2$。求的是对$x$的二阶导数，还要除以$dx/dt=t$。这就是多出一个$t$的原因。`,
      rubric: []
    },
    {
      id: 'o-ch2-4-q8-s2',
      src: 'ch2-4-q8',
      point: ['第2章 导数与微分', '隐函数与参数方程求导'],
      type: 'fill',
      auto: false,
      score: 3,
      q: String.raw`求下列参数方程所确定的函数的二阶导数 $\dfrac{\mathrm{d}^2y}{\mathrm{d}x^2}$：
$\begin{cases}x=a\cos t,\\[2pt]y=b\sin t;\end{cases}$
______`,
      ans: String.raw`$-\frac b{a^2\sin^3t}$`,
      exp: String.raw`先算$dy/dx=-b\cot t/a$。对$t$求导得到$b/(a\sin^2t)$，再除以$-a\sin t$，所以分母中正弦是三次方，而且结果带负号。`,
      rubric: []
    },
    {
      id: 'o-ch2-4-q8-s3',
      src: 'ch2-4-q8',
      point: ['第2章 导数与微分', '隐函数与参数方程求导'],
      type: 'choice',
      score: 3,
      q: String.raw`求下列参数方程所确定的函数的二阶导数 $\dfrac{\mathrm{d}^2y}{\mathrm{d}x^2}$：
$\begin{cases}x=3\mathrm{e}^{-t},\\[2pt]y=2\mathrm{e}^{t};\end{cases}$
（　）`,
      opts: [String.raw`$-\frac49e^{3t}$`, String.raw`$\frac49e^{3t}$`, String.raw`$-\frac43e^{2t}$`, String.raw`$\frac49e^{2t}$`],
      ans: 'B',
      exp: String.raw`$xy=6$，所以直接用$y=6/x$比连续对参数求导更短。两次求导得$12/x^3$，代入$x=3e^{-t}$就得到$12e^{3t}/27$。`,
      rubric: []
    },
    {
      id: 'o-ch2-4-q8-s4',
      src: 'ch2-4-q8',
      point: ['第2章 导数与微分', '隐函数与参数方程求导'],
      type: 'fill',
      auto: false,
      score: 3,
      q: String.raw`设$x=f'(t)$，$y=tf'(t)-f(t)$，且$f''(t)$存在并且不为零。则$d^2y/dx^2=$______。`,
      ans: String.raw`$\frac1{f''(t)}$`,
      exp: String.raw`给$y$求导时，$f'(t)$和$-f'(t)$抵消，余下$tf''(t)$。除以$x'(t)=f''(t)$，得到$dy/dx=t$。再对$x$求导就是$dt/dx=1/f''(t)$。`,
      rubric: []
    },
    {
      id: 'o-ch2-4-q9-s1',
      src: 'ch2-4-q9',
      point: ['第2章 导数与微分', '隐函数与参数方程求导'],
      type: 'choice',
      score: 5,
      q: String.raw`求下列参数方程所确定的函数的三阶导数 $\dfrac{\mathrm{d}^3y}{\mathrm{d}x^3}$：
$\begin{cases}x=1-t^2,\\[2pt]y=t-t^3;\end{cases}$
（　）`,
      opts: [String.raw`$\frac{3(1+t^2)}{8t^5}$`, String.raw`$-\frac{3(1+t^2)}{4t^4}$`, String.raw`$-\frac{3(1+t^2)}{8t^5}$`, String.raw`$-\frac{3(1-t^2)}{8t^5}$`],
      ans: 'C',
      exp: String.raw`从$dy/dx=(3t-1/t)/2$开始，每次对$t$求导后除以$-2t$。二阶是$-(t^{-3}+3t^{-1})/4$，再做一次得到$-3(t^{-5}+t^{-3})/8$。`,
      rubric: []
    },
    {
      id: 'o-ch2-4-q9-s2',
      src: 'ch2-4-q9',
      point: ['第2章 导数与微分', '隐函数与参数方程求导'],
      type: 'fill',
      auto: false,
      score: 5,
      q: String.raw`求下列参数方程所确定的函数的三阶导数 $\dfrac{\mathrm{d}^3y}{\mathrm{d}x^3}$：
$\begin{cases}x=\ln(1+t^2),\\[2pt]y=t-\arctan t.\end{cases}$
______`,
      ans: String.raw`$\frac{t^4-1}{8t^3}$`,
      exp: String.raw`$y'(t)=t^2/(1+t^2)$与$x'(t)=2t/(1+t^2)$作比得$t/2$。再对$x$求导得$(t+1/t)/4$。最后把$(1-1/t^2)/4$除以$2t/(1+t^2)$，分子出现平方差$(t^2-1)(t^2+1)$。`,
      rubric: []
    }
  ]
};
