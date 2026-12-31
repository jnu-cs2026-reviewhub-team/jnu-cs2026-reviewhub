/* 高等数学第4章 习题4-4 有理函数的积分。（24题）。 */
export default {
  id: 'ch4-4',
  name: '习题4-4 有理函数的积分',
  questions: [
    {
      id: 'ch4-4-q1',
      point: ['第4章 不定积分', '换元积分法'],
      type: 'calc',
      score: 6,
      q: String.raw`求下列不定积分：
$\displaystyle\int\frac{x^3}{x+3}\mathrm{d}x$.`,
      ans: String.raw`用$x+3$除$x^3$，商为$x^2-3x+9$。把$x=-3$代入分子可直接读出余数$-27$。逐项积分得$\frac{x^3}3-\frac32x^2+9x-27\ln|x+3|+C$。`,
      exp: String.raw`分子次数高于分母。先做除法，余数决定对数项的系数。`,
      rubric: [
        {text: String.raw`除出二次多项式并求余数`, score: 3},
        {text: String.raw`多项式和对数项分别积分`, score: 3}
      ]
    },
    {
      id: 'ch4-4-q2',
      point: ['第4章 不定积分', '换元积分法'],
      type: 'calc',
      score: 8,
      q: String.raw`求下列不定积分：
$\displaystyle\int\frac{2x+3}{x^2+3x-10}\mathrm{d}x$.`,
      ans: String.raw`分母的导数正好是$2x+3$，设$u=x^2+3x-10$便是$\int du/u$，得$\ln|x^2+3x-10|+C$。因式分解后也可以写成$\ln|x-2|+\ln|x+5|+C$。`,
      exp: String.raw`先把分母求一次导数，看看还需不需要分解。`,
      rubric: [
        {text: String.raw`识别分子与分母导数的关系`, score: 4},
        {text: String.raw`写出带绝对值的对数或等价形式`, score: 4}
      ]
    },
    {
      id: 'ch4-4-q3',
      point: ['第4章 不定积分', '换元积分法'],
      type: 'calc',
      score: 6,
      q: String.raw`求下列不定积分：
$\displaystyle\int\frac{x+1}{x^2-2x+5}\mathrm{d}x$.`,
      ans: String.raw`设$u=x-1$，分母为$u^2+4$，分子为$u+2$。第一部分$u/(u^2+4)$给出半个对数，后一部分$2/(u^2+4)$给出$\arctan(u/2)$。还原得$\tfrac12\ln(x^2-2x+5)+\arctan\frac{x-1}2+C$。`,
      exp: String.raw`分母配方后中心是1，把分子也写成$x-1$加常数的形式。`,
      rubric: [
        {text: String.raw`配方并拆分分子`, score: 2},
        {text: String.raw`计算对数项`, score: 2},
        {text: String.raw`缩放变量求反正切项`, score: 2}
      ]
    },
    {
      id: 'ch4-4-q4',
      point: ['第4章 不定积分', '换元积分法'],
      type: 'calc',
      score: 6,
      q: String.raw`求下列不定积分：
$\displaystyle\int\frac{\mathrm{d}x}{x(x^2+1)}$.`,
      ans: String.raw`在分子写$1=(x^2+1)-x^2$。分开约分后得到$1/x-x/(x^2+1)$，第二个分子是分母导数的一半，所以结果为$\ln|x|-\tfrac12\ln(x^2+1)+C$。`,
      exp: String.raw`试着把分子1拆成两个分母因子的组合，分别约去。`,
      rubric: [
        {text: String.raw`拆成两个导数与原函数之比`, score: 3},
        {text: String.raw`求出两项对数前的系数`, score: 3}
      ]
    },
    {
      id: 'ch4-4-q5',
      point: ['第4章 不定积分', '换元积分法'],
      type: 'calc',
      score: 6,
      q: String.raw`求下列不定积分：
$\displaystyle\int\frac{3}{x^3+1}\mathrm{d}x$.`,
      ans: String.raw`$x^3+1=(x+1)(x^2-x+1)$，拆成$\frac1{x+1}+\frac{2-x}{x^2-x+1}$。第二个分子为$-(2x-1)/2+3/2$，前半凑对数，后半用$x^2-x+1=(x-1/2)^2+3/4$。合并得$\ln|x+1|-\tfrac12\ln(x^2-x+1)+\sqrt3\arctan\frac{2x-1}{\sqrt3}+C$。`,
      exp: String.raw`先分解立方和。二次分母上方留一个一次式，再把它拆成分母导数的倍数加常数。`,
      rubric: [
        {text: String.raw`拆出一次因子对应的分式`, score: 2},
        {text: String.raw`由二次分母的导数得到对数项`, score: 2},
        {text: String.raw`配方后计算反正切项`, score: 2}
      ]
    },
    {
      id: 'ch4-4-q6',
      point: ['第4章 不定积分', '换元积分法'],
      type: 'calc',
      score: 8,
      q: String.raw`求下列不定积分：
$\displaystyle\int\frac{x^2+1}{(x+1)^2(x-1)}\mathrm{d}x$.`,
      ans: String.raw`$x+1$出现两次。分解为$\frac1{2(x-1)}+\frac1{2(x+1)}-\frac1{(x+1)^2}$，通分可核对分子。前两项的对数相加，末项积分为正的倒数，得$\frac1{x+1}+\tfrac12\ln|x^2-1|+C$。`,
      exp: String.raw`分母有重因子，拆分时一次和二次分母都要保留。`,
      rubric: [
        {text: String.raw`列出重因子的两项和另一简单分式`, score: 3},
        {text: String.raw`求出三个系数`, score: 3},
        {text: String.raw`积分并合并两个对数`, score: 2}
      ]
    },
    {
      id: 'ch4-4-q7',
      point: ['第4章 不定积分', '换元积分法'],
      type: 'calc',
      score: 8,
      q: String.raw`求下列不定积分：
$\displaystyle\int\frac{x\mathrm{d}x}{(x+1)(x+2)(x+3)}$.`,
      ans: String.raw`设三项为$A/(x+1),B/(x+2),D/(x+3)$。清分母后分别代入$-1,-2,-3$，得$A=-1/2,B=2,D=-3/2$。每个分式积成同系数的对数，得到$2\ln|x+2|-\tfrac12\ln|x+1|-\tfrac32\ln|x+3|+C$。`,
      exp: String.raw`清掉分母后，让某一个一次因子为0，一次就能单独求出一个系数。`,
      rubric: [
        {text: String.raw`写出三项部分分式`, score: 3},
        {text: String.raw`代入三个根求系数`, score: 3},
        {text: String.raw`写出三项对数`, score: 2}
      ]
    },
    {
      id: 'ch4-4-q8',
      point: ['第4章 不定积分', '换元积分法'],
      type: 'calc',
      score: 8,
      q: String.raw`求下列不定积分：
$\displaystyle\int\frac{x^5+x^4-8}{x^3-x}\mathrm{d}x$.`,
      ans: String.raw`多项式相除得商$x^2+x+1$，余式$x^2+x-8$。余式除以$x(x-1)(x+1)$，拆得$8/x-4/(x+1)-3/(x-1)$。积分后为$\frac{x^3}3+\frac{x^2}2+x+8\ln|x|-4\ln|x+1|-3\ln|x-1|+C$。`,
      exp: String.raw`先做除法，再把真分式的分母分解。代入0就能检查$1/x$的系数。`,
      rubric: [
        {text: String.raw`求商和余式`, score: 3},
        {text: String.raw`分解三个一次因子对应的分式`, score: 3},
        {text: String.raw`把多项式和对数项相加`, score: 2}
      ]
    },
    {
      id: 'ch4-4-q9',
      point: ['第4章 不定积分', '换元积分法'],
      type: 'calc',
      score: 8,
      q: String.raw`求下列不定积分：
$\displaystyle\int\frac{\mathrm{d}x}{(x^2+1)(x^2+x)}$.`,
      ans: String.raw`先将$x^2+x$拆开，通分比较得$\frac1x-\frac1{2(x+1)}-\frac{x+1}{2(x^2+1)}$。末项分子中的$x$产生对数，常数产生反正切，故得$\ln|x|-\tfrac12\ln|x+1|-\tfrac14\ln(x^2+1)-\tfrac12\arctan x+C$。`,
      exp: String.raw`用两个一次分母和一个二次分母分解，二次分母上方别只设常数。`,
      rubric: [
        {text: String.raw`确定一次分母的系数`, score: 3},
        {text: String.raw`求出二次分母上的一次式`, score: 3},
        {text: String.raw`分开计算对数与反正切`, score: 2}
      ]
    },
    {
      id: 'ch4-4-q10',
      point: ['第4章 不定积分', '换元积分法'],
      type: 'calc',
      score: 6,
      q: String.raw`求下列不定积分：
$\displaystyle\int\frac{1}{x^4-1}\mathrm{d}x$.`,
      ans: String.raw`先视$x^2$为一个整体来拆分，$\frac1{x^4-1}=\tfrac12(\frac1{x^2-1}-\frac1{x^2+1})$。第一项再拆成两个一次分式，得到额外的$1/2$，积分得$\tfrac14\ln\left|\frac{x-1}{x+1}\right|-\tfrac12\arctan x+C$。`,
      exp: String.raw`把四次分母写成两个平方之差，先分离出反正切的导数。`,
      rubric: [
        {text: String.raw`分离$x^2-1$和$x^2+1$两项`, score: 3},
        {text: String.raw`求对数之差和反正切`, score: 3}
      ]
    },
    {
      id: 'ch4-4-q11',
      point: ['第4章 不定积分', '换元积分法'],
      type: 'calc',
      score: 8,
      q: String.raw`求下列不定积分：
$\displaystyle\int\frac{\mathrm{d}x}{(x^2+1)(x^2+x+1)}$.`,
      ans: String.raw`因$(x+1)(x^2+1)-x(x^2+x+1)=1$，分式可写成$\frac{x+1}{x^2+x+1}-\frac{x}{x^2+1}$。前一个分子为$(2x+1)/2+1/2$，常数部分靠配方积分。结果为$\frac12\ln\frac{x^2+x+1}{x^2+1}+\frac1{\sqrt3}\arctan\frac{2x+1}{\sqrt3}+C$。`,
      exp: String.raw`两个二次式只差$x$。把分子写成它们各乘一次式后的差，再凑两个对数。`,
      rubric: [
        {text: String.raw`拆出两个一次分子`, score: 3},
        {text: String.raw`分离对数和配方后的反正切`, score: 3},
        {text: String.raw`核对合并对数时的分子分母`, score: 2}
      ]
    },
    {
      id: 'ch4-4-q12',
      point: ['第4章 不定积分', '换元积分法'],
      type: 'calc',
      score: 8,
      q: String.raw`求下列不定积分：
$\displaystyle\int\frac{(x+1)^2}{(x^2+1)^2}\mathrm{d}x$.`,
      ans: String.raw`展开$(x+1)^2=(x^2+1)+2x$，前半约掉一层分母，后半正好配成$d(x^2+1)/(x^2+1)^2$。后者积成负倒数，故得$\arctan x-\frac1{x^2+1}+C$。`,
      exp: String.raw`先展开分子，找一组能直接约掉分母的项。`,
      rubric: [
        {text: String.raw`把分子分成$x^2+1$和$2x$`, score: 3},
        {text: String.raw`分别积成反正切和负倒数`, score: 3},
        {text: String.raw`正确合并`, score: 2}
      ]
    },
    {
      id: 'ch4-4-q13',
      point: ['第4章 不定积分', '换元积分法'],
      type: 'calc',
      score: 8,
      q: String.raw`求下列不定积分：
$\displaystyle\int\frac{-x^2-2}{(x^2+x+1)^2}\mathrm{d}x$.`,
      ans: String.raw`设$D=x^2+x+1$。为消去平方分母，试写成$[(Ax+B)/D]'+K/D$。通分比较系数得$A=B=-1,\ K=-2$。再用$D=(x+1/2)^2+3/4$计算$-2\int dx/D$，得$-\frac{x+1}{x^2+x+1}-\frac4{\sqrt3}\arctan\frac{2x+1}{\sqrt3}+C$。`,
      exp: String.raw`一个一次式除以二次式后再求导，恰好产生平方分母。试着用这个导数减掉最难的那部分。`,
      rubric: [
        {text: String.raw`设有理函数的导数与简单分式的和`, score: 3},
        {text: String.raw`比较系数或用等价降幂公式`, score: 3},
        {text: String.raw`算出反正切项`, score: 2}
      ]
    },
    {
      id: 'ch4-4-q14',
      point: ['第4章 不定积分', '换元积分法'],
      type: 'calc',
      score: 6,
      q: String.raw`求下列不定积分：
$\displaystyle\int\frac{\mathrm{d}x}{3+\sin^2 x}$.`,
      ans: String.raw`分子分母同除以$\cos^2x$，取$t=\tan x$，得到$\int dt/(3+4t^2)$。再把$2t/\sqrt3$看成新变量，在正切连续的区间上得到$\frac1{2\sqrt3}\arctan\frac{2\tan x}{\sqrt3}+C$。`,
      exp: String.raw`这里只出现正弦的平方。想办法让分子成为$\sec^2x\,dx$，用正切换元。`,
      rubric: [
        {text: String.raw`化成关于正切的有理式`, score: 3},
        {text: String.raw`配成标准反正切公式`, score: 3}
      ]
    },
    {
      id: 'ch4-4-q15',
      point: ['第4章 不定积分', '换元积分法'],
      type: 'calc',
      score: 6,
      q: String.raw`求下列不定积分：
$\displaystyle\int\frac{\mathrm{d}x}{3+\cos x}$.`,
      ans: String.raw`取$t=\tan(x/2)$，有$\cos x=(1-t^2)/(1+t^2)$，$dx=2dt/(1+t^2)$。代入后约掉公因子，剩$\int dt/(2+t^2)$，得$\frac1{\sqrt2}\arctan\frac{\tan(x/2)}{\sqrt2}+C$。`,
      exp: String.raw`余弦是一次的。把$\cos x$和$dx$都用半角正切表示，分母可以直接约掉。`,
      rubric: [
        {text: String.raw`半角换元化成$dt/(2+t^2)$`, score: 3},
        {text: String.raw`核对反正切内外的两个系数`, score: 3}
      ]
    },
    {
      id: 'ch4-4-q16',
      point: ['第4章 不定积分', '换元积分法'],
      type: 'calc',
      score: 6,
      q: String.raw`求下列不定积分：
$\displaystyle\int\frac{\mathrm{d}x}{2+\sin x}$.`,
      ans: String.raw`用$t=\tan(x/2)$，代入$\sin x=2t/(1+t^2)$和$dx=2dt/(1+t^2)$，得到$\int dt/(t^2+t+1)$。因$4(t^2+t+1)=(2t+1)^2+3$，积分得$\frac2{\sqrt3}\arctan\frac{2\tan(x/2)+1}{\sqrt3}+C$。`,
      exp: String.raw`用半角正切消去正弦。新的二次分母含一次项，先配方。`,
      rubric: [
        {text: String.raw`求出二次分母的三个系数`, score: 3},
        {text: String.raw`配方积分并还原半角`, score: 3}
      ]
    },
    {
      id: 'ch4-4-q17',
      point: ['第4章 不定积分', '换元积分法'],
      type: 'calc',
      score: 8,
      q: String.raw`求下列不定积分：
$\displaystyle\int\frac{\mathrm{d}x}{1+\sin x+\cos x}$.`,
      ans: String.raw`令$t=\tan(x/2)$，则$1+\cos x=2/(1+t^2)$且$\sin x=2t/(1+t^2)$。分母为$2(1+t)/(1+t^2)$，与$dx=2dt/(1+t^2)$约分后是$\int dt/(1+t)$，得$\ln|1+\tan(x/2)|+C$。`,
      exp: String.raw`把$1+\cos x$放在一起，再写出半角正切公式。二次项正好相消。`,
      rubric: [
        {text: String.raw`化简$1+\cos x$与正弦项`, score: 3},
        {text: String.raw`约掉微分中的相同因子`, score: 3},
        {text: String.raw`写出带绝对值的对数`, score: 2}
      ]
    },
    {
      id: 'ch4-4-q18',
      point: ['第4章 不定积分', '换元积分法'],
      type: 'calc',
      score: 8,
      q: String.raw`求下列不定积分：
$\displaystyle\int\frac{\mathrm{d}x}{2\sin x-\cos x+5}$.`,
      ans: String.raw`以$t=\tan(x/2)$代换，分母变为$(6t^2+4t+4)/(1+t^2)$，再乘$dx$留下的积分为$\int dt/(3t^2+2t+2)$。用$3(3t^2+2t+2)=(3t+1)^2+5$，得$\frac1{\sqrt5}\arctan\frac{3\tan(x/2)+1}{\sqrt5}+C$。`,
      exp: String.raw`半角换元后，先把整个分母通分，再与$dx$里的因子约分，注意余弦前面的负号。`,
      rubric: [
        {text: String.raw`用半角公式得到二次式`, score: 3},
        {text: String.raw`配方并缩放变量`, score: 3},
        {text: String.raw`还原$x$并核对外部系数`, score: 2}
      ]
    },
    {
      id: 'ch4-4-q19',
      point: ['第4章 不定积分', '换元积分法'],
      type: 'calc',
      score: 8,
      q: String.raw`求下列不定积分：
$\displaystyle\int\frac{\mathrm{d}x}{1+\sqrt[3]{x+1}}$.`,
      ans: String.raw`设$u=\sqrt[3]{x+1}$，则$dx=3u^2du$。长除法给出$u^2/(1+u)=u-1+1/(1+u)$，三项都要乘3，故得$\tfrac32(x+1)^{2/3}-3\sqrt[3]{x+1}+3\ln|1+\sqrt[3]{x+1}|+C$。`,
      exp: String.raw`用三次根号整体作新变量。分母变成一次式，微分会带来二次分子。`,
      rubric: [
        {text: String.raw`立方根换元并求出微分`, score: 3},
        {text: String.raw`除出多项式和余项`, score: 3},
        {text: String.raw`把三项都换回$x$`, score: 2}
      ]
    },
    {
      id: 'ch4-4-q20',
      point: ['第4章 不定积分', '换元积分法'],
      type: 'calc',
      score: 8,
      q: String.raw`求下列不定积分：
$\displaystyle\int\frac{(\sqrt{x})^3-1}{\sqrt{x}+1}\mathrm{d}x$.`,
      ans: String.raw`取$u=\sqrt x$。分子$u^3-1$在$u=-1$处不为0，不能约掉$u+1$。乘上$dx=2u\,du$后，$2u(u^3-1)/(u+1)=2u^3-2u^2+2u-4+4/(u+1)$。逐项积分得$\frac{x^2}2-\frac23x^{3/2}+x-4\sqrt x+4\ln(1+\sqrt x)+C$。`,
      exp: String.raw`把$\sqrt x$换成$u$后，先看$u^3-1$有没有因子$u+1$，再做多项式除法。`,
      rubric: [
        {text: String.raw`换元时乘上$2u$`, score: 2},
        {text: String.raw`求商并保留非零余项`, score: 4},
        {text: String.raw`积分还原根式和对数`, score: 2}
      ]
    },
    {
      id: 'ch4-4-q21',
      point: ['第4章 不定积分', '换元积分法'],
      type: 'calc',
      score: 8,
      q: String.raw`求下列不定积分：
$\displaystyle\int\frac{\sqrt{x+1}-1}{\sqrt{x+1}+1}\mathrm{d}x$.`,
      ans: String.raw`令$u=\sqrt{x+1}$，有$dx=2u\,du$。化简$2u(u-1)/(u+1)=2u-4+4/(u+1)$，积分得$u^2-4u+4\ln(1+u)+C$。把$u^2=x+1$中的1并入常数，得$x-4\sqrt{x+1}+4\ln(1+\sqrt{x+1})+C$。`,
      exp: String.raw`同一个根号同时出现在分子分母，直接用它换元。先把$dx$换完再相除。`,
      rubric: [
        {text: String.raw`换元并正确使用$2u\,du$`, score: 3},
        {text: String.raw`分离一次式和真分式`, score: 3},
        {text: String.raw`合并常数并还原根号`, score: 2}
      ]
    },
    {
      id: 'ch4-4-q22',
      point: ['第4章 不定积分', '换元积分法'],
      type: 'calc',
      score: 8,
      q: String.raw`求下列不定积分：
$\displaystyle\int\frac{\mathrm{d}x}{\sqrt{x}+\sqrt[4]{x}}$.`,
      ans: String.raw`取$u=\sqrt[4]x$，两个根号分别为$u^2$和$u$，$dx=4u^3du$。约去$u$后$4u^2/(u+1)=4u-4+4/(u+1)$，积分得$2\sqrt x-4\sqrt[4]{x}+4\ln(1+\sqrt[4]{x})+C$。`,
      exp: String.raw`选能同时消去二次根号和四次根号的变量。分母可以先提一个公因子。`,
      rubric: [
        {text: String.raw`四次根号换元并约分`, score: 3},
        {text: String.raw`将二次分子除以一次分母`, score: 3},
        {text: String.raw`还原两个根号`, score: 2}
      ]
    },
    {
      id: 'ch4-4-q23',
      point: ['第4章 不定积分', '换元积分法'],
      type: 'calc',
      score: 8,
      q: String.raw`求下列不定积分：
$\displaystyle\int\sqrt{\frac{1-x}{1+x}}\frac{\mathrm{d}x}{x}$.`,
      ans: String.raw`在$-1<x<1,\ x\ne0$上，根式等于$(1-x)/\sqrt{1-x^2}$。拆成$\dfrac1{x\sqrt{1-x^2}}-\dfrac1{\sqrt{1-x^2}}$。令$x=\sin t$，$|t|<\pi/2$，积分变成$\int(\csc t-1)dt=\ln|\tan(t/2)|-t+C$，还原得$\ln\left|\frac{x}{1+\sqrt{1-x^2}}\right|-\arcsin x+C$。`,
      exp: String.raw`把根号里的分子分母同乘$1-x$，先让分子开得出平方根。`,
      rubric: [
        {text: String.raw`化简根式并分成两项`, score: 3},
        {text: String.raw`换元得到余割和常数项`, score: 3},
        {text: String.raw`借半角公式还原`, score: 2}
      ]
    },
    {
      id: 'ch4-4-q24',
      point: ['第4章 不定积分', '换元积分法'],
      type: 'calc',
      score: 8,
      q: String.raw`求下列不定积分：
$\displaystyle\int\frac{\mathrm{d}x}{\sqrt[3]{(x+1)^2(x-1)^4}}$.`,
      ans: String.raw`令$u=(x+1)/(x-1)$，则$du=-2\,dx/(x-1)^2$。分母内的乘积为$u^2(x-1)^6$，取立方根后正好有$(x-1)^2$。于是积分化为$-\tfrac12\int u^{-2/3}du$，得$-\tfrac32\sqrt[3]{\frac{x+1}{x-1}}+C$。`,
      exp: String.raw`根号内两个指数相加是6。提出$(x-1)^6$，余下一个分式的平方，试着用这个分式作变量。`,
      rubric: [
        {text: String.raw`分离完整的六次幂`, score: 3},
        {text: String.raw`用分式微分消去$(x-1)^2$`, score: 3},
        {text: String.raw`按负分数指数积分`, score: 2}
      ]
    }
  ]
};
