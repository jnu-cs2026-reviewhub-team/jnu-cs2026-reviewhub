/* 模拟考试客观题版本：由课后习题就地改造，独立id，src指向原题。 */
export default {
  id: 'o-ch4-1',
  name: '习题4-1 不定积分的概念与性质',
  questions: [
    {
      id: 'o-ch4-1-q1-s1',
      src: 'ch4-1-q1',
      point: ['第4章 不定积分', '不定积分概念与性质'],
      type: 'fill',
      score: 2,
      q: String.raw`设$F(x)=\ln(x+\sqrt{x^2+1})$。若$F'(x)=k/\sqrt{x^2+1}$，则$k=$______。`,
      ans: String.raw`1`,
      exp: String.raw`把根号记作$r$，求导得到$(1+x/r)/(x+r)$。分子通分后是$(r+x)/r$，与分母约去相同因子，只剩$1/r$。`,
      rubric: []
    },
    {
      id: 'o-ch4-1-q1-s2',
      src: 'ch4-1-q1',
      point: ['第4章 不定积分', '不定积分概念与性质'],
      type: 'choice',
      score: 2,
      q: String.raw`当$|x|>1$时，$\dfrac{d}{dx}\dfrac{\sqrt{x^2-1}}x=$（　）。`,
      opts: [String.raw`$\frac1{\sqrt{x^2-1}}$`, String.raw`$\frac{x}{\sqrt{x^2-1}}$`, String.raw`$\frac1{x^2\sqrt{x^2-1}}$`, String.raw`$-\frac1{x^2\sqrt{x^2-1}}$`],
      ans: 'C',
      exp: String.raw`用商法则，分子为$x^2/\sqrt{x^2-1}-\sqrt{x^2-1}$，通分后恰剩$1/\sqrt{x^2-1}$。整个商还要除以$x^2$。`,
      rubric: []
    },
    {
      id: 'o-ch4-1-q1-s3',
      src: 'ch4-1-q1',
      point: ['第4章 不定积分', '不定积分概念与性质'],
      type: 'fill',
      score: 2,
      q: String.raw`若$\left(\arctan x+\dfrac1{x+1}\right)'=\dfrac{kx}{(x^2+1)(x+1)^2}$，则$k=$______。`,
      ans: String.raw`2`,
      exp: String.raw`求导得到$1/(x^2+1)-1/(x+1)^2$。通分后的分子为$(x+1)^2-(x^2+1)$，平方项和常数项都消掉了，留下$2x$。`,
      rubric: []
    },
    {
      id: 'o-ch4-1-q1-s4',
      src: 'ch4-1-q1',
      point: ['第4章 不定积分', '不定积分概念与性质'],
      type: 'choice',
      score: 2,
      q: String.raw`$\dfrac{d}{dx}\ln|\tan x+\sec x|=$（　）。`,
      opts: [String.raw`$\sec x$`, String.raw`$\tan x$`, String.raw`$\sec^2x$`, String.raw`$\sec x+\tan x$`],
      ans: 'A',
      exp: String.raw`对数真数的导数为$\sec^2x+\sec x\tan x$。提出$\sec x$，括号里正好是原来的真数，所以用$(\ln|u|)'=u'/u$时能约掉。`,
      rubric: []
    },
    {
      id: 'o-ch4-1-q1-s5',
      src: 'ch4-1-q1',
      point: ['第4章 不定积分', '不定积分概念与性质'],
      type: 'choice',
      score: 2,
      q: String.raw`函数$x\sin x+\cos x$是哪一个函数的原函数（　）。`,
      opts: [String.raw`$x\cos x+\sin x$`, String.raw`$x\sin x$`, String.raw`$x\cos x$`, String.raw`$x\cos x-\sin x$`],
      ans: 'C',
      exp: String.raw`乘积求导产生$\sin x+x\cos x$，末尾$\cos x$的导数恰好抵消第一项。漏掉任一处都会多出一项正弦。`,
      rubric: []
    },
    {
      id: 'o-ch4-1-q1-s6',
      src: 'ch4-1-q1',
      point: ['第4章 不定积分', '不定积分概念与性质'],
      type: 'fill',
      score: 2,
      q: String.raw`若$\dfrac{d}{dx}\big[k e^x(\sin x-\cos x)\big]=e^x\sin x$，常数$k=$______。`,
      ans: String.raw`1/2`,
      exp: String.raw`导数中两组括号为$\sin x-\cos x$和$\cos x+\sin x$。余弦相消，正弦加倍，所以$2k=1$。`,
      rubric: []
    },
    {
      id: 'o-ch4-1-q2-s1',
      src: 'ch4-1-q2',
      point: ['第4章 不定积分', '不定积分概念与性质'],
      type: 'choice',
      score: 1,
      q: String.raw`求下列不定积分：
$\displaystyle\int\frac{\mathrm{d}x}{x^2}$
（　）`,
      opts: [String.raw`$\frac1x+C$`, String.raw`$-\frac{2}{x^3}+C$`, String.raw`$\ln|x|+C$`, String.raw`$-\frac1x+C$`],
      ans: 'D',
      exp: String.raw`$1/x^2=x^{-2}$，积分时指数加1变为$-1$，还要除以$-1$。对数对应的是被积函数$x^{-1}$。`,
      rubric: []
    },
    {
      id: 'o-ch4-1-q2-s2',
      src: 'ch4-1-q2',
      point: ['第4章 不定积分', '不定积分概念与性质'],
      type: 'fill',
      score: 1,
      q: String.raw`若$\int x\sqrt x\,dx=kx^{5/2}+C$，则$k=$______。`,
      ans: String.raw`2/5`,
      exp: String.raw`$x\sqrt x=x^{3/2}$。对$x^{5/2}$求导会带出系数$5/2$，要抵消它，原函数前应乘$2/5$。`,
      rubric: []
    },
    {
      id: 'o-ch4-1-q2-s3',
      src: 'ch4-1-q2',
      point: ['第4章 不定积分', '不定积分概念与性质'],
      type: 'choice',
      score: 1,
      q: String.raw`求下列不定积分：
$\displaystyle\int\frac{\mathrm{d}x}{\sqrt{x}}$
（　）`,
      opts: [String.raw`$2\sqrt x+C$`, String.raw`$\sqrt x+C$`, String.raw`$\frac23x^{3/2}+C$`, String.raw`$-\frac1{2x^{3/2}}+C$`],
      ans: 'A',
      exp: String.raw`根号在分母，对应幂次$-1/2$。积分后幂次是$1/2$，除以$1/2$就是乘2。`,
      rubric: []
    },
    {
      id: 'o-ch4-1-q2-s4',
      src: 'ch4-1-q2',
      point: ['第4章 不定积分', '不定积分概念与性质'],
      type: 'fill',
      score: 1,
      q: String.raw`若$\int x^2\sqrt[3]x\,dx=kx^{10/3}+C$，则$k=$______。`,
      ans: String.raw`3/10`,
      exp: String.raw`被积函数的指数为$2+1/3=7/3$。升一次幂后要除以新指数$10/3$，得到$3/10$。`,
      rubric: []
    },
    {
      id: 'o-ch4-1-q2-s5',
      src: 'ch4-1-q2',
      point: ['第4章 不定积分', '不定积分概念与性质'],
      type: 'choice',
      score: 1,
      q: String.raw`求下列不定积分：
$\displaystyle\int\frac{\mathrm{d}x}{x^2\sqrt{x}}$
（　）`,
      opts: [String.raw`$\frac23x^{-3/2}+C$`, String.raw`$-2x^{-1/2}+C$`, String.raw`$-\frac25x^{-5/2}+C$`, String.raw`$-\frac23x^{-3/2}+C$`],
      ans: 'D',
      exp: String.raw`分母$x^2\sqrt x=x^{5/2}$。改写成$x^{-5/2}$，加1后指数仍为负，$1/(-3/2)=-2/3$。`,
      rubric: []
    },
    {
      id: 'o-ch4-1-q2-s6',
      src: 'ch4-1-q2',
      point: ['第4章 不定积分', '不定积分概念与性质'],
      type: 'fill',
      score: 1,
      q: String.raw`设$m,n$为正整数，$x>0$。把$\sqrt[m]{x^n}$写成幂，积分后是$\dfrac{x^{n/m+k}}{n/m+k}+C$。则$k=$______。`,
      ans: String.raw`1`,
      exp: String.raw`根式的幂次是$n/m$。原函数求导会把指数减1，倒过来积分时就要加1，系数是新指数的倒数$m/(m+n)$。`,
      rubric: []
    },
    {
      id: 'o-ch4-1-q2-s7',
      src: 'ch4-1-q2',
      point: ['第4章 不定积分', '不定积分概念与性质'],
      type: 'choice',
      score: 1,
      q: String.raw`求下列不定积分：
$\int 5x^3\mathrm{d}x$
（　）`,
      opts: [String.raw`$15x^2+C$`, String.raw`$5x^4+C$`, String.raw`$\frac54x^4+C$`, String.raw`$\frac53x^4+C$`],
      ans: 'C',
      exp: String.raw`常数5留在积分号外。$x^3$是$x^4/4$的导数，因此分母取新指数4。`,
      rubric: []
    },
    {
      id: 'o-ch4-1-q2-s8',
      src: 'ch4-1-q2',
      point: ['第4章 不定积分', '不定积分概念与性质'],
      type: 'choice',
      score: 1,
      q: String.raw`求下列不定积分：
$\int(x^2-3x+2)\mathrm{d}x$
（　）`,
      opts: [String.raw`$\frac13x^3-3x^2+2x+C$`, String.raw`$\frac13x^3-\frac32x^2+2+C$`, String.raw`$\frac13x^3-\frac32x^2+2x+C$`, String.raw`$2x-3+C$`],
      ans: 'C',
      exp: String.raw`拆成三项分别积分，$-3x$变成$-3x^2/2$。常数2积成$2x$，只有求导时才会消失。`,
      rubric: []
    },
    {
      id: 'o-ch4-1-q2-s9',
      src: 'ch4-1-q2',
      point: ['第4章 不定积分', '不定积分概念与性质'],
      type: 'fill',
      score: 1,
      q: String.raw`设$g,h>0$，$g$为常数。若$\int\dfrac{dh}{\sqrt{2gh}}=k\sqrt{\dfrac{h}{2g}}+C$，则$k=$______。`,
      ans: String.raw`2`,
      exp: String.raw`提取$1/\sqrt{2g}$后只需积$h^{-1/2}$，得到$2\sqrt h$。分母里的2在根号内，不能直接和外面的2约掉。`,
      rubric: []
    },
    {
      id: 'o-ch4-1-q2-s10',
      src: 'ch4-1-q2',
      point: ['第4章 不定积分', '不定积分概念与性质'],
      type: 'choice',
      score: 1,
      q: String.raw`求下列不定积分：
$\int(x^2+1)^2\mathrm{d}x$
（　）`,
      opts: [String.raw`$\frac{x^5}5+\frac{2x^3}3+x+C$`, String.raw`$\frac{x^5}5+x+C$`, String.raw`$\frac{(x^2+1)^3}3+C$`, String.raw`$\frac{x^5}5+x^3+x+C$`],
      ans: 'A',
      exp: String.raw`展开成$x^4+2x^2+1$再逐项积分。直接把括号升到三次，求导会多出$2x$，原式里没有这个因子。`,
      rubric: []
    },
    {
      id: 'o-ch4-1-q2-s11',
      src: 'ch4-1-q2',
      point: ['第4章 不定积分', '不定积分概念与性质'],
      type: 'fill',
      auto: false,
      score: 1,
      q: String.raw`求下列不定积分：
$\int(\sqrt{x}+1)(\sqrt{x^3}-1)\mathrm{d}x$
______`,
      ans: String.raw`$\tfrac13x^3+\tfrac25x^{5/2}-\tfrac23x^{3/2}-x+C$`,
      exp: String.raw`先乘开。$\sqrt{x}\sqrt{x^3}=x^2$，其余三项为$x^{3/2},-x^{1/2},-1$。逐项把指数加1再除以新指数，留意末项积成$-x$。`,
      rubric: []
    },
    {
      id: 'o-ch4-1-q2-s12',
      src: 'ch4-1-q2',
      point: ['第4章 不定积分', '不定积分概念与性质'],
      type: 'choice',
      score: 1,
      q: String.raw`求下列不定积分：
$\displaystyle\int\frac{(1-x)^2}{\sqrt{x}}\mathrm{d}x$
（　）`,
      opts: [String.raw`$\frac25x^{5/2}-\frac43x^{3/2}+2\sqrt x+C$`, String.raw`$\frac25x^{5/2}-\frac23x^{3/2}+2\sqrt x+C$`, String.raw`$\frac25x^{5/2}+\frac43x^{3/2}+2\sqrt x+C$`, String.raw`$\frac25x^{5/2}-\frac43x^{3/2}+\sqrt x+C$`],
      ans: 'A',
      exp: String.raw`展开分子后每一项都除以$\sqrt{x}$，得到$x^{3/2}-2x^{1/2}+x^{-1/2}$。中间项积分产生$-2\times2/3=-4/3$。`,
      rubric: []
    },
    {
      id: 'o-ch4-1-q2-s13',
      src: 'ch4-1-q2',
      point: ['第4章 不定积分', '不定积分概念与性质'],
      type: 'fill',
      score: 1,
      q: String.raw`若$\int(2e^x+3/x)\,dx=2e^x+k\ln|x|+C$，则$k=$______。`,
      ans: String.raw`3`,
      exp: String.raw`$e^x$求导不变，$1/x$则来自$\ln|x|$。导数中$k/x$要与$3/x$相等，因此系数是3。`,
      rubric: []
    },
    {
      id: 'o-ch4-1-q2-s14',
      src: 'ch4-1-q2',
      point: ['第4章 不定积分', '不定积分概念与性质'],
      type: 'choice',
      score: 1,
      q: String.raw`求下列不定积分：
$\displaystyle\int\left(\frac{3}{1+x^2}-\frac{2}{\sqrt{1-x^2}}\right)\mathrm{d}x$
（　）`,
      opts: [String.raw`$3\arcsin x-2\arctan x+C$`, String.raw`$3\arctan x+2\arcsin x+C$`, String.raw`$3\arctan x-2\arcsin x+C$`, String.raw`$3\arctan x-2\arcsin(1-x)+C$`],
      ans: 'C',
      exp: String.raw`分母$1+x^2$对应反正切，$\sqrt{1-x^2}$对应反正弦。根号下的$1-x^2$已经是导数公式的一部分，反正弦的自变量仍为$x$。`,
      rubric: []
    },
    {
      id: 'o-ch4-1-q2-s15',
      src: 'ch4-1-q2',
      point: ['第4章 不定积分', '不定积分概念与性质'],
      type: 'fill',
      score: 1,
      q: String.raw`若$\int e^x\left(1-\dfrac{e^{-x}}{\sqrt x}\right)dx=e^x+k\sqrt x+C$，则$k=$______。`,
      ans: String.raw`-2`,
      exp: String.raw`乘开利用$e^xe^{-x}=1$，第二项只剩$-x^{-1/2}$。把它积分得到$-2\sqrt x$。`,
      rubric: []
    },
    {
      id: 'o-ch4-1-q2-s16',
      src: 'ch4-1-q2',
      point: ['第4章 不定积分', '不定积分概念与性质'],
      type: 'choice',
      score: 1,
      q: String.raw`求下列不定积分：
$\int 3^x\mathrm{e}^x\mathrm{d}x$
（　）`,
      opts: [String.raw`$\frac{3^xe^x}{1+\ln3}+C$`, String.raw`$\frac{3^xe^x}{\ln3}+C$`, String.raw`$\frac{3^xe^x}{3e}+C$`, String.raw`$3^xe^x+C$`],
      ans: 'A',
      exp: String.raw`把$3^xe^x$合成$(3e)^x$。指数函数$a^x$求导带出$\ln a$，这里应除以$\ln(3e)=\ln3+1$。`,
      rubric: []
    },
    {
      id: 'o-ch4-1-q2-s17',
      src: 'ch4-1-q2',
      point: ['第4章 不定积分', '不定积分概念与性质'],
      type: 'fill',
      auto: false,
      score: 1,
      q: String.raw`求下列不定积分：
$\displaystyle\int\frac{2\cdot3^x-5\cdot2^x}{3^x}\mathrm{d}x$
______`,
      ans: String.raw`$2x+\dfrac5{\ln(3/2)}(2/3)^x+C$`,
      exp: String.raw`先除以$3^x$得到$2-5(2/3)^x$。第二项积分时除以$\ln(2/3)$，因为$\ln(2/3)=-\ln(3/2)$，也可写成正号配$\ln(3/2)$。`,
      rubric: []
    },
    {
      id: 'o-ch4-1-q2-s18',
      src: 'ch4-1-q2',
      point: ['第4章 不定积分', '不定积分概念与性质'],
      type: 'choice',
      score: 1,
      q: String.raw`求下列不定积分：
$\int\sec x(\sec x-\tan x)\mathrm{d}x$
（　）`,
      opts: [String.raw`$\tan x+\sec x+C$`, String.raw`$\sec x-\tan x+C$`, String.raw`$\tan x-\sec x+C$`, String.raw`$\sec^2x-\tan^2x+C$`],
      ans: 'C',
      exp: String.raw`拆成$\sec^2x-\sec x\tan x$，它们分别是正切和正割的导数，顺序和减号都保留。`,
      rubric: []
    },
    {
      id: 'o-ch4-1-q2-s19',
      src: 'ch4-1-q2',
      point: ['第4章 不定积分', '不定积分概念与性质'],
      type: 'fill',
      score: 1,
      q: String.raw`若$\int\cos^2(x/2)\,dx=k(x+\sin x)+C$，则$k=$______。`,
      ans: String.raw`1/2`,
      exp: String.raw`用降幂公式$\cos^2(x/2)=(1+\cos x)/2$，两项都有系数$1/2$，积分后这个公因子仍在。`,
      rubric: []
    },
    {
      id: 'o-ch4-1-q2-s20',
      src: 'ch4-1-q2',
      point: ['第4章 不定积分', '不定积分概念与性质'],
      type: 'choice',
      score: 1,
      q: String.raw`求下列不定积分：
$\displaystyle\int\frac{\mathrm{d}x}{1+\cos 2x}$
（　）`,
      opts: [String.raw`$2\tan x+C$`, String.raw`$\tan x+C$`, String.raw`$\tfrac12\tan x+C$`, String.raw`$-\tfrac12\cot x+C$`],
      ans: 'C',
      exp: String.raw`把$1+\cos2x$改成$2\cos^2x$，取倒数后得到$\sec^2x/2$，直接识别正切的导数。`,
      rubric: []
    },
    {
      id: 'o-ch4-1-q2-s21',
      src: 'ch4-1-q2',
      point: ['第4章 不定积分', '不定积分概念与性质'],
      type: 'choice',
      score: 1,
      q: String.raw`求下列不定积分：
$\displaystyle\int\frac{\cos 2x}{\cos x-\sin x}\mathrm{d}x$
（　）`,
      opts: [String.raw`$\sin x-\cos x+C$`, String.raw`$\sin x+\cos x+C$`, String.raw`$\cos x-\sin x+C$`, String.raw`$\sin x\cos x+C$`],
      ans: 'A',
      exp: String.raw`$\cos2x=(\cos x-\sin x)(\cos x+\sin x)$。原分母不为0处约掉第一因子，余下$\cos x+\sin x$，其中$\sin x$积分要带负号。`,
      rubric: []
    },
    {
      id: 'o-ch4-1-q2-s22',
      src: 'ch4-1-q2',
      point: ['第4章 不定积分', '不定积分概念与性质'],
      type: 'fill',
      auto: false,
      score: 1,
      q: String.raw`求下列不定积分：
$\displaystyle\int\frac{\cos 2x}{\cos^2 x\sin^2 x}\mathrm{d}x$
______`,
      ans: String.raw`$-\cot x-\tan x+C$`,
      exp: String.raw`把分子写成$\cos^2x-\sin^2x$，分别除以分母得$\csc^2x-\sec^2x$。注意$(\cot x)'=-\csc^2x$，所以两项积分后都是负号。`,
      rubric: []
    },
    {
      id: 'o-ch4-1-q2-s23',
      src: 'ch4-1-q2',
      point: ['第4章 不定积分', '不定积分概念与性质'],
      type: 'choice',
      score: 1,
      q: String.raw`求下列不定积分：
$\int\cot^2 x\mathrm{d}x$
（　）`,
      opts: [String.raw`$-\cot x+C$`, String.raw`$\cot x-x+C$`, String.raw`$-\cot x-x+C$`, String.raw`$-\cot x+x+C$`],
      ans: 'C',
      exp: String.raw`由$1+\cot^2x=\csc^2x$可知被积函数为$\csc^2x-1$。积成$-\cot x$之后还要减去$x$。`,
      rubric: []
    },
    {
      id: 'o-ch4-1-q2-s24',
      src: 'ch4-1-q2',
      point: ['第4章 不定积分', '不定积分概念与性质'],
      type: 'choice',
      score: 1,
      q: String.raw`求下列不定积分：
$\int\cos\theta(\tan\theta+\sec\theta)\mathrm{d}\theta$
（　）`,
      opts: [String.raw`$\cos\theta+\theta+C$`, String.raw`$-\cos\theta+C$`, String.raw`$-\cos\theta+\theta+C$`, String.raw`$\sin\theta+\theta+C$`],
      ans: 'C',
      exp: String.raw`$\cos\theta\tan\theta=\sin\theta$，$\cos\theta\sec\theta=1$。前一项积成$-\cos\theta$，后一项积成$\theta$。`,
      rubric: []
    },
    {
      id: 'o-ch4-1-q2-s25',
      src: 'ch4-1-q2',
      point: ['第4章 不定积分', '不定积分概念与性质'],
      type: 'fill',
      score: 1,
      q: String.raw`若$\int\dfrac{x^2}{1+x^2}dx=x+k\arctan x+C$，则$k=$______。`,
      ans: String.raw`-1`,
      exp: String.raw`写$x^2=(1+x^2)-1$，相除得$1-1/(1+x^2)$。余项前面是负号，所以应减去反正切。`,
      rubric: []
    },
    {
      id: 'o-ch4-1-q2-s26',
      src: 'ch4-1-q2',
      point: ['第4章 不定积分', '不定积分概念与性质'],
      type: 'choice',
      score: 1,
      q: String.raw`求下列不定积分：
$\displaystyle\int\frac{3x^4+2x^2}{x^2+1}\mathrm{d}x$
（　）`,
      opts: [String.raw`$x^3-x+\arctan x+C$`, String.raw`$x^3+x-\arctan x+C$`, String.raw`$x^3-x-\arctan x+C$`, String.raw`$x^3+\arctan x+C$`],
      ans: 'A',
      exp: String.raw`做多项式除法，$3x^4+2x^2=(3x^2-1)(x^2+1)+1$。商积成$x^3-x$，余数1对应正的反正切项。`,
      rubric: []
    },
    {
      id: 'o-ch4-1-q3-s1',
      src: 'ch4-1-q3',
      point: ['第4章 不定积分', '不定积分概念与性质'],
      type: 'fill',
      auto: false,
      score: 5,
      q: String.raw`若$y'=(x-2)^2$且$y(2)=0$，则$y=$______。`,
      ans: String.raw`$\frac13(x-2)^3$`,
      exp: String.raw`把$x-2$整体当变量，原函数是$(x-2)^3/3+C$。在2处幂项为0，给定的函数值就是常数$C=0$。`,
      rubric: []
    },
    {
      id: 'o-ch4-1-q3-s2',
      src: 'ch4-1-q3',
      point: ['第4章 不定积分', '不定积分概念与性质'],
      type: 'choice',
      score: 5,
      q: String.raw`若$x''(t)=2/t^3$，$x'(1)=1,\ x(1)=1$，则$x(t)=$（　）。`,
      opts: [String.raw`$\frac1t+t-1$`, String.raw`$\frac1t+2t-2$`, String.raw`$-\frac1t+2t$`, String.raw`$\frac1t+2t-1$`],
      ans: 'C',
      exp: String.raw`第一次积分得$x'=-1/t^2+C_1$，由$x'(1)=1$定出$C_1=2$。再积一次得$x=1/t+2t+C_2$，由$x(1)=1$定出$C_2=-2$。`,
      rubric: []
    },
    {
      id: 'o-ch4-1-q4-s1',
      src: 'ch4-1-q4',
      point: ['第4章 不定积分', '不定积分概念与性质'],
      type: 'fill',
      auto: false,
      score: 3,
      q: String.raw`汽车从$s(0)=0$处以$20\,\mathrm{m/s}$的速度开始刹车，加速度恒为$-k$，$k>0$。停车前的位移$s(t)=$______。`,
      ans: String.raw`$20t-\frac12kt^2$`,
      exp: String.raw`加速度积分给出速度$20-kt$，再积分得到$20t-kt^2/2+C$。从零位置开始，故$C=0$。`,
      rubric: []
    },
    {
      id: 'o-ch4-1-q4-s2',
      src: 'ch4-1-q4',
      point: ['第4章 不定积分', '不定积分概念与性质'],
      type: 'choice',
      score: 3,
      q: String.raw`汽车刹车时$v(t)=20-kt$，$s(t)=20t-kt^2/2$，$k>0$。停车时间与停车距离依次为（　）。`,
      opts: [String.raw`$\frac{20}k,\frac{400}k$`, String.raw`$\frac{20}k,\frac{200}k$`, String.raw`$\frac{10}k,\frac{100}k$`, String.raw`$\frac{40}k,\frac{200}k$`],
      ans: 'B',
      exp: String.raw`停车由速度为0确定，解得$t=20/k$。代入位移式时第二项要减$200/k$，所以距离为$200/k$。也可用平均速度10乘停车时间检查。`,
      rubric: []
    },
    {
      id: 'o-ch4-1-q4-s3',
      src: 'ch4-1-q4',
      point: ['第4章 不定积分', '不定积分概念与性质'],
      type: 'fill',
      auto: true,
      score: 3,
      q: String.raw`以初速度方向为正。汽车以$20\,\mathrm{m/s}$开始匀减速，前进$50\,\mathrm m$后停下。加速度为______ $\mathrm{m/s^2}$。`,
      ans: String.raw`-4`,
      exp: String.raw`停止时速度为0，匀减速过程的平均速度为10，停车用时$50/10=5$秒。速度改变量是$-20$，所以加速度为$-20/5=-4$。`,
      rubric: []
    },
    {
      id: 'o-ch4-1-q6-s1',
      src: 'ch4-1-q6',
      point: ['第4章 不定积分', '不定积分概念与性质'],
      type: 'choice',
      score: 5,
      q: String.raw`一物体由静止开始运动，经 $t$ s 后的速度是 $3t^2$ m/s，问
在 3 s 后物体离开出发点的距离是多少？
（　）`,
      opts: [String.raw`$9\,\mathrm m$`, String.raw`$18\,\mathrm m$`, String.raw`$27\,\mathrm m$`, String.raw`$81\,\mathrm m$`],
      ans: 'C',
      exp: String.raw`从0到3秒速度不为负，路程等于位移。$3t^2$的原函数为$t^3$，代入上、下限得$3^3-0^3=27$米。把末速度乘3会算成81米。`,
      rubric: []
    },
    {
      id: 'o-ch4-1-q6-s2',
      src: 'ch4-1-q6',
      point: ['第4章 不定积分', '不定积分概念与性质'],
      type: 'fill',
      auto: false,
      score: 5,
      q: String.raw`一物体由静止开始运动，经 $t$ s 后的速度是 $3t^2$ m/s，问
物体走完 360 m 需要多少时间？
______`,
      ans: String.raw`$\sqrt[3]{360}\,\mathrm s\approx7.11\,\mathrm s$`,
      exp: String.raw`对速度积分并利用$s(0)=0$，得到$s(t)=t^3$。反求走完360米所需时间，要解$t^3=360$，取正的立方根。`,
      rubric: []
    }
  ]
};
