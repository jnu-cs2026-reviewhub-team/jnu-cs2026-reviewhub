/* 高等数学第2章 习题2-2 函数的求导法则。（7题）。 */
export default {
  id: 'ch2-2',
  name: '习题2-2 函数的求导法则',
  questions: [
    {
      id: 'ch2-2-q1',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'calc',
      score: 8,
      q: String.raw`推导余切函数及余割函数的导数公式：$(\cot x)'=-\csc^2 x,\quad(\csc x)'=-\csc x\cot x.$`,
      ans: String.raw`$(\cot x)'=\left(\dfrac{\cos x}{\sin x}\right)'=\dfrac{-\sin x\sin x-\cos x\cos x}{\sin^2 x}=-\dfrac{1}{\sin^2 x}=-\csc^2 x.$
$(\csc x)'=\left(\dfrac{1}{\sin x}\right)'=\dfrac{-\cos x}{\sin^2 x}=-\csc x\cot x.$`,
      exp: String.raw`把两个函数都改写成分母为$\sin x$的分式。余切用商法则，余割直接求倒数的导数。`,
      rubric: [
        {text: String.raw`余切的分子化成$-(\sin^2x+\cos^2x)$`, score: 4},
        {text: String.raw`余割的导数拆成$-\csc x\cot x$`, score: 4}
      ]
    },
    {
      id: 'ch2-2-q2',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'calc',
      score: 10,
      q: String.raw`求下列函数的导数：
(1) $y=x^3+\dfrac{7}{x^4}-\dfrac{2}{x}+12$；　(2) $y=5x^3-2^x+3\mathrm{e}^x$；
(3) $y=2\tan x+\sec x-1$；　(4) $y=\sin x\cos x$；
(5) $y=x^2\ln x$；　(6) $y=3\mathrm{e}^x\cos x$；
(7) $y=\dfrac{\ln x}{x}$；　(8) $y=\dfrac{\mathrm{e}^x}{x^2}+\ln 3$；
(9) $y=x^2\ln x\cos x$；　(10) $s=\dfrac{1+\sin t}{1+\cos t}$.`,
      ans: String.raw`(1) $y'=3x^2-\dfrac{28}{x^5}+\dfrac{2}{x^2}$.
(2) $y'=15x^2-2^x\ln 2+3\mathrm{e}^x$.
(3) $y'=2\sec^2 x+\sec x\tan x=\sec x(2\sec x+\tan x)$.
(4) $y'=\left(\dfrac{1}{2}\sin 2x\right)'=\dfrac{1}{2}\cdot 2\cos 2x=\cos 2x$.
(5) $y'=2x\ln x+x^2\cdot\dfrac{1}{x}=x(2\ln x+1)$.
(6) $y'=3\mathrm{e}^x\cos x-3\mathrm{e}^x\sin x=3\mathrm{e}^x(\cos x-\sin x)$.
(7) $y'=\dfrac{\frac{1}{x}\cdot x-\ln x}{x^2}=\dfrac{1-\ln x}{x^2}$.
(8) $y'=\dfrac{\mathrm{e}^x\cdot x^2-2x\mathrm{e}^x}{x^4}=\dfrac{\mathrm{e}^x(x-2)}{x^3}$.
(9) $y'=2x\ln x\cos x+x^2\cdot\dfrac{1}{x}\cos x+x^2\ln x(-\sin x)$
$=2x\ln x\cos x+x\cos x-x^2\ln x\sin x$.
(10) $s'=\dfrac{\cos t(1+\cos t)-(1+\sin t)(-\sin t)}{(1+\cos t)^2}=\dfrac{1+\sin t+\cos t}{(1+\cos t)^2}$.`,
      exp: String.raw`(1)先改写成负指数幂。(4)用二倍角可以少求一次积的导数。(9)有三个因子，每次只对一个求导。(10)分母求导带负号，商法则里再减一次。`,
      rubric: [
        {text: String.raw`(1)两项负幂的系数和符号`, score: 1},
        {text: String.raw`(2)保留$\ln 2$`, score: 1},
        {text: String.raw`(3)正切和正割分别求导`, score: 1},
        {text: String.raw`(4)化成二倍角或等价结果`, score: 1},
        {text: String.raw`(5)积的两项都在`, score: 1},
        {text: String.raw`(6)余弦的导数取负`, score: 1},
        {text: String.raw`(7)商的分子为$1-\ln x$`, score: 1},
        {text: String.raw`(8)常数项消失，分式求导正确`, score: 1},
        {text: String.raw`(9)三个因子各求导一次`, score: 1},
        {text: String.raw`(10)分子合并$\sin^2t+\cos^2t$`, score: 1}
      ]
    },
    {
      id: 'ch2-2-q3',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'calc',
      score: 10,
      q: String.raw`求下列函数在给定点处的导数：
(1) $y=\sin x-\cos x$，求 $y'|_{x=\frac{\pi}{6}}$ 和 $y'|_{x=\frac{\pi}{4}}$；
(2) $\rho=\theta\sin\theta+\dfrac{1}{2}\cos\theta$，求 $\left.\dfrac{\mathrm{d}\rho}{\mathrm{d}\theta}\right|_{\theta=\frac{\pi}{4}}$；
(3) $f(x)=\dfrac{3}{5-x}+\dfrac{x^2}{5}$，求 $f'(0)$ 和 $f'(2)$.`,
      ans: String.raw`(1) $y'=\cos x+\sin x, y'|_{x=\frac{\pi}{6}}=\cos\dfrac{\pi}{6}+\sin\dfrac{\pi}{6}=\dfrac{\sqrt{3}+1}{2}$，
$y'|_{x=\frac{\pi}{4}}=\cos\dfrac{\pi}{4}+\sin\dfrac{\pi}{4}=\sqrt{2}$.
(2) $\dfrac{\mathrm{d}\rho}{\mathrm{d}\theta}=\sin\theta+\theta\cos\theta+\dfrac{1}{2}(-\sin\theta)=\dfrac{1}{2}\sin\theta+\theta\cos\theta$，
$\left.\dfrac{\mathrm{d}\rho}{\mathrm{d}\theta}\right|_{\theta=\frac{\pi}{4}}=\dfrac{1}{2}\sin\dfrac{\pi}{4}+\dfrac{\pi}{4}\cos\dfrac{\pi}{4}=\dfrac{\sqrt{2}}{4}\left(1+\dfrac{\pi}{2}\right)$.
(3) $f'(x)=\dfrac{3}{(5-x)^2}+\dfrac{2}{5}x$, $f'(0)=\dfrac{3}{25}$, $f'(2)=\dfrac{1}{3}+\dfrac{4}{5}=\dfrac{17}{15}$.`,
      exp: String.raw`先求关于自变量的导函数，再代入给定值。(2)里的$\theta$也在变。(3)给$(5-x)^{-1}$求导时有两个负号。`,
      rubric: [
        {text: String.raw`(1)求导并代入两角`, score: 3},
        {text: String.raw`(2)展开$\theta\sin\theta$的导数后合并同类项并代值`, score: 3},
        {text: String.raw`(3)分式求导后算出两个点的值`, score: 4}
      ]
    },
    {
      id: 'ch2-2-q4',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'calc',
      score: 10,
      q: String.raw`以初速 $v_0$ 竖直上抛的物体，其上升高度 $s$ 与时间 $t$ 的关系是 $s=v_0t-\dfrac{1}{2}gt^2$. 求：
(1) 该物体的速度 $v(t)$；(2) 该物体达到最高点的时刻.`,
      ans: String.raw`(1)每秒的高度变化率就是速度。对$t$求导，得$v(t)=s'(t)=v_0-gt$。
(2)解$v_0-gt=0$得$t=v_0/g$。在此之前$v>0$，之后$v<0$，所以这时高度最大。`,
      exp: String.raw`物体从上升变为下落，速度会怎么变号？先把高度对时间求导。`,
      rubric: [
        {text: String.raw`由高度求速度`, score: 4},
        {text: String.raw`解出速度为零的时刻`, score: 3},
        {text: String.raw`由速度变号或抛物线开口判断是最高点`, score: 3}
      ]
    },
    {
      id: 'ch2-2-q5',
      point: ['第2章 导数与微分', '导数概念与可导性'],
      type: 'calc',
      score: 6,
      q: String.raw`求曲线 $y=2\sin x+x^2$ 上横坐标为 $x=0$ 的点处的切线方程和法线方程.`,
      ans: String.raw`$y'=2\cos x+2x, y'|_{x=0}=2, y|_{x=0}=0$，
因此曲线在点 $(0,0)$ 处的切线方程为
$y-0=2(x-0)$，
即 $2x-y=0$，法线方程为
$y-0=-\dfrac{1}{2}(x-0)$，
即 $x+2y=0$.`,
      exp: String.raw`先找切点，再找斜率。切线和法线都要过这个点，两条直线的斜率乘积为$-1$。`,
      rubric: [
        {text: String.raw`得到切点$(0,0)$和切线斜率`, score: 2},
        {text: String.raw`写出切线`, score: 2},
        {text: String.raw`用负倒数写出法线`, score: 2}
      ]
    },
    {
      id: 'ch2-2-q6',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'calc',
      score: 10,
      q: String.raw`求下列函数的导数：
(1) $y=(2x+5)^4$；　(2) $y=\cos(4-3x)$；
(3) $y=\mathrm{e}^{-3x^2}$；　(4) $y=\ln(1+x^2)$；
(5) $y=\sin^2 x$；　(6) $y=\sqrt{a^2-x^2}$；
(7) $y=\tan x^2$；　(8) $y=\arctan(\mathrm{e}^x)$；
(9) $y=(\arcsin x)^2$；　(10) $y=\ln\cos x$.`,
      ans: String.raw`(1) $y'=4(2x+5)^3\cdot2=8(2x+5)^3$.
(2) $y'=-\sin(4-3x)(-3)=3\sin(4-3x)$.
(3) $y'=\mathrm{e}^{-3x^2}\cdot(-6x)=-6x\mathrm{e}^{-3x^2}$.
(4) $y'=\dfrac{1}{1+x^2}\cdot2x=\dfrac{2x}{1+x^2}$.
(5) $y'=2\sin x\cos x=\sin 2x$.
(6) $y'=\dfrac{1}{2\sqrt{a^2-x^2}}(-2x)=-\dfrac{x}{\sqrt{a^2-x^2}}$.
(7) $y'=\sec^2 x^2\cdot2x=2x\sec^2 x^2$.
(8) $y'=\dfrac{1}{1+(\mathrm{e}^x)^2}\cdot\mathrm{e}^x=\dfrac{\mathrm{e}^x}{1+\mathrm{e}^{2x}}$.
(9) $y'=2\arcsin x\cdot\dfrac{1}{\sqrt{1-x^2}}=\dfrac{2}{\sqrt{1-x^2}}\arcsin x$.
(10) $y'=\dfrac{1}{\cos x}(-\sin x)=-\tan x$.`,
      exp: String.raw`区分$\sin^2x=(\sin x)^2$和$\tan(x^2)$。前者先对平方求导，后者先对正切求导。每拆掉外面一层，都要乘里面一层的导数。`,
      rubric: [
        {text: String.raw`(1)乘上内层的2`, score: 1},
        {text: String.raw`(2)两个负号抵消`, score: 1},
        {text: String.raw`(3)指数求导得$-6x$`, score: 1},
        {text: String.raw`(4)分子是内层导数`, score: 1},
        {text: String.raw`(5)外层平方求导`, score: 1},
        {text: String.raw`(6)根号求导后乘$-2x$`, score: 1},
        {text: String.raw`(7)正割平方的自变量是$x^2$`, score: 1},
        {text: String.raw`(8)分母含$e^{2x}$`, score: 1},
        {text: String.raw`(9)保留一个$\arcsin x$`, score: 1},
        {text: String.raw`(10)化为负正切`, score: 1}
      ]
    },
    {
      id: 'ch2-2-q7',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'calc',
      score: 10,
      q: String.raw`求下列函数的导数：
(1) $y=\arcsin(1-2x)$；　(2) $y=\dfrac{1}{\sqrt{1-x^2}}$；
(3) $y=\mathrm{e}^{-\frac{x}{2}}\cos 3x$；　(4) $y=\arccos\dfrac{1}{x}$；
(5) $y=\dfrac{1-\ln x}{1+\ln x}$；　(6) $y=\dfrac{\sin 2x}{x}$；
(7) $y=\arcsin\sqrt{x}$；　(8) $y=\ln(x+\sqrt{a^2+x^2})$；
(9) $y=\ln(\sec x+\tan x)$；　(10) $y=\ln(\csc x-\cot x)$.`,
      ans: String.raw`(1) $y'=\dfrac{1}{\sqrt{1-(1-2x)^2}}\cdot(-2)=-\dfrac{1}{\sqrt{x-x^2}}$.
(2) $y'=\dfrac{-\frac{(-2x)}{2\sqrt{1-x^2}}}{(\sqrt{1-x^2})^2}=\dfrac{x}{\sqrt{(1-x^2)^3}}$.
(3) $y'=-\dfrac{1}{2}\mathrm{e}^{-\frac{x}{2}}\cos 3x-3\mathrm{e}^{-\frac{x}{2}}\sin 3x$
$=-\dfrac{1}{2}\mathrm{e}^{-\frac{x}{2}}(\cos 3x+6\sin 3x)$.
(4) $y'=-\dfrac{1}{\sqrt{1-\left(\frac{1}{x}\right)^2}}\cdot\left(-\dfrac{1}{x^2}\right)=\dfrac{|x|}{x^2\sqrt{x^2-1}}$.
(5) $y'=\dfrac{-\frac{1}{x}(1+\ln x)-(1-\ln x)\cdot\frac{1}{x}}{(1+\ln x)^2}=-\dfrac{2}{x(1+\ln x)^2}$.
(6) $y'=\dfrac{2x\cos 2x-\sin 2x}{x^2}$.
(7) $y'=\dfrac{1}{\sqrt{1-(\sqrt{x})^2}}\cdot\dfrac{1}{2\sqrt{x}}=\dfrac{1}{2\sqrt{x-x^2}}$.
(8) $y'=\dfrac{1}{x+\sqrt{a^2+x^2}}\left(1+\dfrac{2x}{2\sqrt{a^2+x^2}}\right)=\dfrac{1}{x+\sqrt{a^2+x^2}}\cdot\dfrac{x+\sqrt{a^2+x^2}}{\sqrt{a^2+x^2}}$
$=\dfrac{1}{\sqrt{a^2+x^2}}$.
(9) $y'=\dfrac{1}{\sec x+\tan x}(\sec x\tan x+\sec^2 x)=\sec x$.
(10) $y'=\dfrac{1}{\csc x-\cot x}(-\csc x\cot x+\csc^2 x)=\csc x$.`,
      exp: String.raw`(2)把分母写成$-1/2$次幂。(4)注意$\sqrt{x^2}=|x|$。(8)到(10)都是对数，看看真数的导数里能否提出真数本身。`,
      rubric: [
        {text: String.raw`(1)根号内配出$4x(1-x)$`, score: 1},
        {text: String.raw`(2)幂指数减一并乘内层导数`, score: 1},
        {text: String.raw`(3)指数和余弦各贡献一项`, score: 1},
        {text: String.raw`(4)保留绝对值或等价形式`, score: 1},
        {text: String.raw`(5)商的分子化为$-2/x$`, score: 1},
        {text: String.raw`(6)分子乘上内层系数2`, score: 1},
        {text: String.raw`(7)两个根式因子齐全`, score: 1},
        {text: String.raw`(8)约去对数的真数`, score: 1},
        {text: String.raw`(9)提出正割`, score: 1},
        {text: String.raw`(10)提出余割`, score: 1}
      ]
    },
    {
      id: 'ch2-2-q8',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'calc',
      score: 10,
      q: String.raw`求下列函数的导数：
(1) $y=\left(\arcsin\dfrac{x}{2}\right)^2$；　(2) $y=\ln\tan\dfrac{x}{2}$；
(3) $y=\sqrt{1+\ln^2 x}$；　(4) $y=\mathrm{e}^{\arctan\sqrt{x}}$；
(5) $y=\sin^n x\cos nx$；　(6) $y=\arctan\dfrac{x+1}{x-1}$；
(7) $y=\dfrac{\arcsin x}{\arccos x}$；　(8) $y=\ln\ln\ln x$；
(9) $y=\dfrac{\sqrt{1+x}-\sqrt{1-x}}{\sqrt{1+x}+\sqrt{1-x}}$；　(10) $y=\arcsin\sqrt{\dfrac{1-x}{1+x}}$.`,
      ans: String.raw`(1)令$u=\arcsin(x/2)$，则$u'=1/\sqrt{4-x^2}$，所以$y'=2u u'=\frac{2\arcsin(x/2)}{\sqrt{4-x^2}}$。
(2)令$u=x/2$，则$y'=\frac{\sec^2u}{2\tan u}=\frac1{2\sin u\cos u}=\csc x$。
(3)由外向内求导，$y'=\frac{2\ln x}{2\sqrt{1+\ln^2 x}}\frac1x=\frac{\ln x}{x\sqrt{1+\ln^2x}}$。
(4)指数的导数为$\frac1{1+x}\frac1{2\sqrt x}$，故$y'=\frac{e^{\arctan\sqrt{x}}}{2\sqrt x(1+x)}$。
(5)用积的求导法则，$y'=n\sin^{n-1}x(\cos x\cos nx-\sin x\sin nx)=n\sin^{n-1}x\cos((n+1)x)$。
(6)内层导数是$-2/(x-1)^2$，所以$y'=\frac{-2}{(x-1)^2+(x+1)^2}=-\frac1{1+x^2}$，仍要排除$x=1$。
(7)写成$y=\frac{\pi}{2\arccos x}-1$，对倒数求导得到$y'=\frac{\pi}{2\sqrt{1-x^2}(\arccos x)^2}$。
(8)最外层的真数是$\ln\ln x$，它的导数是$1/(x\ln x)$。三层合起来得$y'=\frac1{\ln\ln x}\frac1{\ln x}\frac1x=\frac1{x\ln x\ln\ln x}$，其中$x>e$。
(9)分子分母同乘$\sqrt{1+x}+\sqrt{1-x}$，得$y=\frac{2x}{2+2\sqrt{1-x^2}}$。记$s=\sqrt{1-x^2}$，则$s'=-x/s$，故$$y'=\frac{1+s+x^2/s}{(1+s)^2}=\frac1{s(1+s)}.$$最后一步用了$s^2+x^2=1$。这个形式在$x=0$也能直接算出$y'(0)=1/2$。
(10)令$u=(1-x)/(1+x)$。在$0<x<1$时，$u'=-2/(1+x)^2$，$1-u=2x/(1+x)$，所以$$y'=\frac{u'}{2\sqrt u\sqrt{1-u}}=-\frac1{(1+x)\sqrt{2x(1-x)}}.$$`,
      exp: String.raw`(5)先提出$n\sin^{n-1}x$，辨认和角公式。(7)用$\arcsin x+\arccos x=\pi/2$。(8)数清有几层对数。(9)给分子配上它的共轭式，免去对四个根式分别求导。`,
      rubric: [
        {text: String.raw`(1)平方与半角的系数`, score: 1},
        {text: String.raw`(2)分母化成$\sin x$`, score: 1},
        {text: String.raw`(3)对数平方求导`, score: 1},
        {text: String.raw`(4)指数内两层求导`, score: 1},
        {text: String.raw`(5)积求导的两项及符号`, score: 1},
        {text: String.raw`(6)内层分式的导数和最后化简`, score: 1},
        {text: String.raw`(7)反余弦的负号抵消`, score: 1},
        {text: String.raw`(8)三层对数都计入`, score: 1},
        {text: String.raw`(9)结果在零点也成立或单列零点`, score: 1},
        {text: String.raw`(10)根式、分式的系数及符号`, score: 1}
      ]
    },
    {
      id: 'ch2-2-q9',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'calc',
      score: 8,
      q: String.raw`设函数 $f(x)$ 和 $g(x)$ 可导，且 $f^2(x)+g^2(x)\neq0$，试求函数 $y=\sqrt{f^2(x)+g^2(x)}$ 的导数.`,
      ans: String.raw`$f^2+g^2>0$使根号函数在这里可导，且$y>0$。两边平方再求导，$2yy'=2ff'+2gg'$。除以$2y$得到$$y'=\frac{f(x)f'(x)+g(x)g'(x)}{\sqrt{f^2(x)+g^2(x)}}.$$`,
      exp: String.raw`把$y$看成直角三角形的斜边。直接对$y^2=f^2+g^2$求导，题设的非零条件在哪一步用到？`,
      rubric: [
        {text: String.raw`判断根式可导且分母非零`, score: 3},
        {text: String.raw`两个平方项都用链式法则`, score: 3},
        {text: String.raw`解出$y'$`, score: 2}
      ]
    },
    {
      id: 'ch2-2-q10',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'calc',
      score: 10,
      q: String.raw`设 $f(x)$ 可导，求下列函数的导数 $\dfrac{\mathrm{d}y}{\mathrm{d}x}$：
(1) $y=f(x^2)$；　(2) $y=f(\sin^2 x)+f(\cos^2 x)$.`,
      ans: String.raw`(1) $y'=f'(x^2)2x=2xf'(x^2)$.
(2) $y'=f'(\sin^2 x)2\sin x\cos x+f'(\cos^2 x)2\cos x(-\sin x)$
$=\sin 2x[f'(\sin^2 x)-f'(\cos^2 x)]$.`,
      exp: String.raw`只知道$f$可导，就把外层的导数保留为$f'$，括号里填原来的内层函数。第二问两个内层相加等于1，导数正好相反。`,
      rubric: [
        {text: String.raw`(1)在$x^2$处取$f'$并乘$2x$`, score: 4},
        {text: String.raw`(2)分别写出两个$f'$的自变量`, score: 3},
        {text: String.raw`(2)乘上符号相反的内层导数`, score: 3}
      ]
    },
    {
      id: 'ch2-2-q11',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'calc',
      score: 10,
      q: String.raw`求下列函数的导数：
(1) $y=\mathrm{e}^{-x}(x^2-2x+3)$；　(2) $y=\sin^2 x\cdot\sin(x^2)$；
(3) $y=\left(\arctan\dfrac{x}{2}\right)^2$；　(4) $y=\dfrac{\ln x}{x^n}$；
(5) $y=\dfrac{\mathrm{e}^t-\mathrm{e}^{-t}}{\mathrm{e}^t+\mathrm{e}^{-t}}$；　(6) $y=\ln\cos\dfrac{1}{x}$；
(7) $y=\mathrm{e}^{-\sin^2\frac{1}{x}}$；　(8) $y=\sqrt{x+\sqrt{x}}$；
(9) $y=x\arcsin\dfrac{x}{2}+\sqrt{4-x^2}$；　(10) $y=\arcsin\dfrac{2t}{1+t^2}$.`,
      ans: String.raw`(1) $y'=-\mathrm{e}^{-x}(x^2-2x+3)+\mathrm{e}^{-x}(2x-2)=\mathrm{e}^{-x}(-x^2+4x-5)$.
(2) $y'=2\sin x\cos x\cdot\sin(x^2)+\sin^2 x\cos(x^2)\cdot2x$
$=\sin 2x\sin(x^2)+2x\sin^2 x\cos(x^2)$.
(3) $y'=2\arctan\dfrac{x}{2}\cdot\dfrac{1}{1+\left(\dfrac{x}{2}\right)^2}\cdot\dfrac{1}{2}=\dfrac{4}{4+x^2}\arctan\dfrac{x}{2}$.
(4) $y'=\dfrac{\dfrac{1}{x}x^n-nx^{n-1}\ln x}{x^{2n}}=\dfrac{1-n\ln x}{x^{n+1}}$.
(5) $y'=\dfrac{(\mathrm{e}^t+\mathrm{e}^{-t})(\mathrm{e}^t+\mathrm{e}^{-t})-(\mathrm{e}^t-\mathrm{e}^{-t})(\mathrm{e}^t-\mathrm{e}^{-t})}{(\mathrm{e}^t+\mathrm{e}^{-t})^2}$
$=\dfrac{4}{(\mathrm{e}^t+\mathrm{e}^{-t})^2}$.
或 $y'=(\mathrm{th}\ t)'=\dfrac{1}{\mathrm{ch}^2 t}$.
(6) $y'=\dfrac{1}{\cos\frac{1}{x}}\left(-\sin\dfrac{1}{x}\right)\cdot\left(-\dfrac{1}{x^2}\right)=\dfrac{1}{x^2}\tan\dfrac{1}{x}$.
(7) $y'=\mathrm{e}^{-\sin^2\frac{1}{x}}\left(-2\sin\dfrac{1}{x}\cos\dfrac{1}{x}\right)\cdot\left(-\dfrac{1}{x^2}\right)=\dfrac{1}{x^2}\sin\dfrac{2}{x}\mathrm{e}^{-\sin^2\frac{1}{x}}$.
(8) $y'=\dfrac{1}{2\sqrt{x+\sqrt{x}}}\left(1+\dfrac{1}{2\sqrt{x}}\right)=\dfrac{2\sqrt{x}+1}{4\sqrt{x}\sqrt{x+\sqrt{x}}}$.
(9) $$y'=\arcsin\frac{x}{2}+x\cdot\frac{1}{\sqrt{1-\left(\frac{x}{2}\right)^2}}\cdot\frac{1}{2}+\frac{-2x}{2\sqrt{4-x^2}}$$
$$=\arcsin\frac{x}{2}+\frac{x}{\sqrt{4-x^2}}-\frac{x}{\sqrt{4-x^2}}=\arcsin\frac{x}{2}.$$
(10) $$y'=\frac{1}{\sqrt{1-\left(\frac{2t}{1+t^2}\right)^2}}\cdot\frac{2(1+t^2)-2t\cdot2t}{(1+t^2)^2}$$
$$=\frac{1+t^2}{\sqrt{(1-t^2)^2}}\cdot\frac{2(1-t^2)}{(1+t^2)^2}=\frac{2(1-t^2)}{|1-t^2|(1+t^2)}$$
$$=\begin{cases}\dfrac{2}{1+t^2}, & |t|<1,\\[4pt]-\dfrac{2}{1+t^2}, & |t|>1.\end{cases}$$在$t=\pm1$处，左右两边的导数分别趋向相反的值。由函数连续和单侧中值定理，左右导数也取这两个不同的值，所以这两点不可导。`,
      exp: String.raw`(1)对$e^{-x}P(x)$求导后可提出$e^{-x}$。(9)先别通分，留意两项的抵消。(10)根号里是完全平方，去掉根号后要保留绝对值。`,
      rubric: [
        {text: String.raw`(1)多项式导数减自身`, score: 1},
        {text: String.raw`(2)区分正弦平方和平方的正弦`, score: 1},
        {text: String.raw`(3)反正切的内层系数`, score: 1},
        {text: String.raw`(4)分母幂次和分子符号`, score: 1},
        {text: String.raw`(5)利用平方差化简`, score: 1},
        {text: String.raw`(6)两次负号抵消`, score: 1},
        {text: String.raw`(7)指数的三个内层因子`, score: 1},
        {text: String.raw`(8)内层两个加数都求导`, score: 1},
        {text: String.raw`(9)消去互为相反数的项`, score: 1},
        {text: String.raw`(10)分清绝对值两侧，说明分界点不可导`, score: 1}
      ]
    },
    {
      id: 'ch2-2-q12',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'calc',
      score: 10,
      q: String.raw`求下列函数的导数：
(1) $y=\mathrm{ch}(\mathrm{sh}\ x)$；　(2) $y=\mathrm{sh}\ x\cdot\mathrm{e}^{\mathrm{ch}\ x}$；
(3) $y=\mathrm{th}(\ln x)$；　(4) $y=\mathrm{sh}^3 x+\mathrm{ch}^2 x$；
(5) $y=\mathrm{th}(1-x^2)$；　(6) $y=\mathrm{arsh}(x^2+1)$；
(7) $y=\mathrm{arch}(\mathrm{e}^{2x})$；　(8) $y=\arctan(\mathrm{th}\ x)$；
(9) $y=\ln\mathrm{ch}\ x+\dfrac{1}{2\mathrm{ch}^2 x}$；　(10) $y=\mathrm{ch}^2\left(\dfrac{x-1}{x+1}\right)$.`,
      ans: String.raw`(1) $y'=\mathrm{sh}(\mathrm{sh}\ x)\cdot\mathrm{ch}\ x=\mathrm{ch}\ x\mathrm{sh}(\mathrm{sh}\ x)$.
(2) $y'=\mathrm{ch}\ x\mathrm{e}^{\mathrm{ch}\ x}+\mathrm{sh}\ x\mathrm{e}^{\mathrm{ch}\ x}\mathrm{sh}\ x=\mathrm{e}^{\mathrm{ch}\ x}(\mathrm{ch}\ x+\mathrm{sh}^2 x)$.
(3) $y'=\dfrac{1}{\mathrm{ch}^2(\ln x)}\cdot\dfrac{1}{x}=\dfrac{1}{x\mathrm{ch}^2(\ln x)}$.
(4) $y'=3\mathrm{sh}^2 x\mathrm{ch}\ x+2\mathrm{ch}\ x\mathrm{sh}\ x=\mathrm{sh}\ x\mathrm{ch}\ x(3\mathrm{sh}\ x+2)$.
(5) $y'=\dfrac{1}{\mathrm{ch}^2(1-x^2)}\cdot(-2x)=-\dfrac{2x}{\mathrm{ch}^2(1-x^2)}$.
(6) $y'=\dfrac{1}{\sqrt{1+(x^2+1)^2}}\cdot2x=\dfrac{2x}{\sqrt{x^4+2x^2+2}}$.
(7) $y'=\dfrac{1}{\sqrt{(\mathrm{e}^{2x})^2-1}}\cdot\mathrm{e}^{2x}\cdot2=\dfrac{2\mathrm{e}^{2x}}{\sqrt{\mathrm{e}^{4x}-1}}$.
(8) $y'=\dfrac{1}{1+(\mathrm{th}\ x)^2}\cdot\dfrac{1}{\mathrm{ch}^2 x}=\dfrac{1}{1+\dfrac{\mathrm{sh}^2 x}{\mathrm{ch}^2 x}}\cdot\dfrac{1}{\mathrm{ch}^2 x}=\dfrac{1}{\mathrm{ch}^2 x+\mathrm{sh}^2 x}$
$=\dfrac{1}{1+2\mathrm{sh}^2 x}$.
(9) $y'=\dfrac{1}{\mathrm{ch}\ x}\mathrm{sh}\ x-\dfrac{1}{(2\mathrm{ch}^2 x)^2}\cdot4\mathrm{ch}\ x\mathrm{sh}\ x=\dfrac{\mathrm{sh}\ x}{\mathrm{ch}\ x}-\dfrac{\mathrm{sh}\ x}{\mathrm{ch}^3 x}$
$=\dfrac{\mathrm{sh}\ x(\mathrm{ch}^2 x-1)}{\mathrm{ch}^3 x}=\dfrac{\mathrm{sh}^3 x}{\mathrm{ch}^3 x}=\mathrm{th}^3 x$.
(10) $y'=2\mathrm{ch}\left(\dfrac{x-1}{x+1}\right)\mathrm{sh}\left(\dfrac{x-1}{x+1}\right)\cdot\dfrac{x+1-(x-1)}{(x+1)^2}$
$=\dfrac{2}{(x+1)^2}\mathrm{sh}\left(2\cdot\dfrac{x-1}{x+1}\right)$.`,
      exp: String.raw`把$\mathrm{sh}$和$\mathrm{ch}$看成一对互为导数的函数。化简时用$\mathrm{ch}^2x-\mathrm{sh}^2x=1$，尤其注意(8)和(9)。`,
      rubric: [
        {text: String.raw`(1)内外两层双曲函数`, score: 1},
        {text: String.raw`(2)积的两项`, score: 1},
        {text: String.raw`(3)乘上对数的导数`, score: 1},
        {text: String.raw`(4)两项分别降幂`, score: 1},
        {text: String.raw`(5)内层给出负号`, score: 1},
        {text: String.raw`(6)反双曲正弦的根式内加1`, score: 1},
        {text: String.raw`(7)反双曲余弦的根式内减1`, score: 1},
        {text: String.raw`(8)化简两个分母`, score: 1},
        {text: String.raw`(9)用平方差恒等式合并`, score: 1},
        {text: String.raw`(10)内层分式求导后再用倍角`, score: 1}
      ]
    },
    {
      id: 'ch2-2-q13',
      point: ['第2章 导数与微分', '导数概念与可导性'],
      type: 'calc',
      score: 8,
      q: String.raw`设函数 $f(x)$ 和 $g(x)$ 均在点 $x_0$ 的某一邻域内有定义，$f(x)$ 在 $x_0$ 处可导，$f(x_0)=0$，$g(x)$ 在 $x_0$ 处连续，试讨论 $f(x)g(x)$ 在 $x_0$ 处的可导性.`,
      ans: String.raw`由 $f(x)$ 在 $x_0$ 处可导，且 $f(x_0)=0$，则有
$$f'(x_0)=\lim_{x\to x_0}\frac{f(x)-f(x_0)}{x-x_0}=\lim_{x\to x_0}\frac{f(x)}{x-x_0};$$
由 $g(x)$ 在 $x_0$ 处连续，则有 $\lim\limits_{x\to x_0}g(x)=g(x_0)$，故
$$\lim_{x\to x_0}\frac{f(x)g(x)-f(x_0)g(x_0)}{x-x_0}=\lim_{x\to x_0}\frac{f(x)}{x-x_0}g(x)=f'(x_0)g(x_0),$$
即 $f(x)g(x)$ 在 $x_0$ 处可导，其导数为 $f'(x_0)g(x_0)$.`,
      exp: String.raw`$g$只有连续性，不能直接写出$g'(x_0)$。把乘积的差商写出来，看看$f(x_0)=0$能消去哪一项。`,
      rubric: [
        {text: String.raw`借零点把乘积差商拆开`, score: 3},
        {text: String.raw`分别使用$f$的可导性和$g$的连续性`, score: 3},
        {text: String.raw`得到导数$f'(x_0)g(x_0)$`, score: 2}
      ]
    },
    {
      id: 'ch2-2-q14',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'calc',
      score: 10,
      q: String.raw`设函数 $f(x)$ 满足下列条件：
(1) $f(x+y)=f(x)\cdot f(y)$，对一切 $x,y\in\mathbf{R}$；
(2) $f(x)=1+xg(x)$，而 $\lim\limits_{x\to0}g(x)=1$.
试证明 $f(x)$ 在 $\mathbf{R}$ 上处处可导，且 $f'(x)=f(x)$.`,
      ans: String.raw`条件(1)给出$f(x+h)-f(x)=f(x)(f(h)-1)$。现在差商里只剩一个需要在0附近研究的因子。由条件(2)，$h\ne0$时$$\frac{f(x+h)-f(x)}h=f(x)\frac{f(h)-1}h=f(x)g(h).$$固定$x$让$h\to0$，右边趋于$f(x)$。对每个实数$x$这个极限都存在，即$f'(x)=f(x)$。`,
      exp: String.raw`条件(2)只给了零点附近的信息。用条件(1)把任意点$x$的增量改写成含$f(h)-1$的式子，就能用上它。`,
      rubric: [
        {text: String.raw`把增量化为$f(x)(f(h)-1)$`, score: 4},
        {text: String.raw`把差商写成$f(x)g(h)$`, score: 3},
        {text: String.raw`对任意固定的$x$取极限`, score: 3}
      ]
    }
  ]
};
