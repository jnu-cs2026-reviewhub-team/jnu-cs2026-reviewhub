/* 高等数学第4章 习题4-5 积分表的使用。（25题）。 */
export default {
  id: 'ch4-5',
  name: '习题4-5 积分表的使用',
  questions: [
    {
      id: 'ch4-5-q1',
      point: ['第4章 不定积分', '积分表应用'],
      type: 'calc',
      score: 8,
      q: String.raw`利用积分表计算下列不定积分：
$\displaystyle\int\frac{\mathrm{d}x}{\sqrt{4x^2-9}}$.`,
      ans: String.raw`表中$\int du/\sqrt{u^2-a^2}$对应$\ln|u+\sqrt{u^2-a^2}|$。这里$u=2x,\ a=3$，$dx=du/2$，故得$\tfrac12\ln\left|2x+\sqrt{4x^2-9}\right|+C$。当$x<-3/2$时对数里的和为负，绝对值不能省。`,
      exp: String.raw`先把$4x^2$看成一个整体的平方。对照表中根号内为两平方之差的条目。`,
      rubric: [
        {text: String.raw`识别$u=2x$及$a=3$`, score: 3},
        {text: String.raw`保留换元的二分之一`, score: 3},
        {text: String.raw`写出两侧区间都适用的对数`, score: 2}
      ]
    },
    {
      id: 'ch4-5-q2',
      point: ['第4章 不定积分', '积分表应用'],
      type: 'calc',
      score: 8,
      q: String.raw`利用积分表计算下列不定积分：
$\displaystyle\int\frac{1}{x^2+2x+5}\mathrm{d}x$.`,
      ans: String.raw`配方得$x^2+2x+5=(x+1)^2+2^2$，对应表中$\int du/(u^2+a^2)=\arctan(u/a)/a+C$。这里$u=x+1,\ a=2$，得$\frac12\arctan\frac{x+1}2+C$。`,
      exp: String.raw`配方后，表里的$a$是常数项的平方根。`,
      rubric: [
        {text: String.raw`配方后识别变量和参数`, score: 4},
        {text: String.raw`核对反正切的系数与自变量`, score: 4}
      ]
    },
    {
      id: 'ch4-5-q3',
      point: ['第4章 不定积分', '积分表应用'],
      type: 'calc',
      score: 8,
      q: String.raw`利用积分表计算下列不定积分：
$\displaystyle\int\frac{\mathrm{d}x}{\sqrt{5-4x+x^2}}$.`,
      ans: String.raw`根式内是$(x-2)^2+1$。令$u=x-2$，套用$\int du/\sqrt{u^2+1}$得$\ln(x-2+\sqrt{x^2-4x+5})+C$。因为$\sqrt{u^2+1}>|u|$，这个对数的真数一直为正。`,
      exp: String.raw`把二次式按降幂排列并配方。分母有平方根，应查含根式的那一栏。`,
      rubric: [
        {text: String.raw`写成平方和的根式`, score: 3},
        {text: String.raw`选择根式倒数的积分公式`, score: 3},
        {text: String.raw`还原平移后的变量`, score: 2}
      ]
    },
    {
      id: 'ch4-5-q4',
      point: ['第4章 不定积分', '积分表应用'],
      type: 'calc',
      score: 6,
      q: String.raw`利用积分表计算下列不定积分：
$\displaystyle\int\sqrt{2x^2+9}\mathrm{d}x$.`,
      ans: String.raw`令$u=\sqrt2 x$，表中$\sqrt{u^2+9}$的原函数是$\tfrac12[u\sqrt{u^2+9}+9\ln(u+\sqrt{u^2+9})]$。整个式子要除以$\sqrt2$，得$\frac x2\sqrt{2x^2+9}+\frac9{2\sqrt2}\ln(\sqrt2 x+\sqrt{2x^2+9})+C$。`,
      exp: String.raw`把$\sqrt2 x$作为变量，对照平方和根式的积分。微分产生的系数同时作用在两项上。`,
      rubric: [
        {text: String.raw`换元并正确使用平方和公式`, score: 3},
        {text: String.raw`核对两个系数并还原`, score: 3}
      ]
    },
    {
      id: 'ch4-5-q5',
      point: ['第4章 不定积分', '积分表应用'],
      type: 'calc',
      score: 6,
      q: String.raw`利用积分表计算下列不定积分：
$\displaystyle\int\sqrt{3x^2-2}\mathrm{d}x$.`,
      ans: String.raw`取$u=\sqrt3 x$。表中$\int\sqrt{u^2-a^2}\,du$的对数项系数是$-a^2/2$。此处$a^2=2$，还要乘$1/\sqrt3$，所以原式为$\frac x2\sqrt{3x^2-2}-\frac1{\sqrt3}\ln\left|\sqrt3 x+\sqrt{3x^2-2}\right|+C$。`,
      exp: String.raw`查平方差的根式公式，和平方和的公式比较一下对数项前的符号。`,
      rubric: [
        {text: String.raw`确定缩放与$a^2$的值`, score: 3},
        {text: String.raw`正确写出平方差公式中的对数项`, score: 3}
      ]
    },
    {
      id: 'ch4-5-q6',
      point: ['第4章 不定积分', '积分表应用'],
      type: 'calc',
      score: 8,
      q: String.raw`利用积分表计算下列不定积分：
$\displaystyle\int\mathrm{e}^{2x}\cos x\mathrm{d}x$.`,
      ans: String.raw`$\int e^{ax}\cos bx\,dx$的三角部分是$a\cos bx+b\sin bx$，分母为$a^2+b^2$。代入$a=2,b=1$得$\frac{e^{2x}}5(2\cos x+\sin x)+C$。求导时两个正弦项正好抵消。`,
      exp: String.raw`从指数和角度分别读出$a,b$，代入表中指数乘余弦的公式。`,
      rubric: [
        {text: String.raw`确定指数和角频率`, score: 3},
        {text: String.raw`写出三角组合并求平方和`, score: 3},
        {text: String.raw`验证求导后正弦项相消`, score: 2}
      ]
    },
    {
      id: 'ch4-5-q7',
      point: ['第4章 不定积分', '积分表应用'],
      type: 'calc',
      score: 8,
      q: String.raw`利用积分表计算下列不定积分：
$\displaystyle\int x\arcsin\frac{x}{2}\mathrm{d}x$.`,
      ans: String.raw`先分部，因$(\arcsin(x/2))'=1/\sqrt{4-x^2}$，需从$\tfrac{x^2}2\arcsin(x/2)$减去$\tfrac12\int x^2\,dx/\sqrt{4-x^2}$。后一个积分查表得$2\arcsin(x/2)-x\sqrt{4-x^2}/2$，合并得$(\tfrac{x^2}2-1)\arcsin\frac x2+\tfrac x4\sqrt{4-x^2}+C$。`,
      exp: String.raw`表里如果没有整个乘积，先对反正弦求导，把余下的积分化成表里的根式。`,
      rubric: [
        {text: String.raw`用分部积分得到根式积分`, score: 3},
        {text: String.raw`取$a=2$计算该积分`, score: 3},
        {text: String.raw`合并反正弦与根式`, score: 2}
      ]
    },
    {
      id: 'ch4-5-q8',
      point: ['第4章 不定积分', '积分表应用'],
      type: 'calc',
      score: 8,
      q: String.raw`利用积分表计算下列不定积分：
$\displaystyle\int\frac{\mathrm{d}x}{(x^2+9)^2}$.`,
      ans: String.raw`对平方分母用降幂公式，$\frac1{(x^2+9)^2}=\frac1{18}[(\frac{x}{x^2+9})'+\frac1{x^2+9}]$。第二项积分要再乘$1/3$，得到$\frac{x}{18(x^2+9)}+\frac1{54}\arctan\frac x3+C$。`,
      exp: String.raw`查$(x^2+a^2)^{-2}$的积分，区分$a$和$a^2$在有理项、反正切项里的用法。`,
      rubric: [
        {text: String.raw`把平方分母降阶`, score: 3},
        {text: String.raw`求出反正切前的系数`, score: 3},
        {text: String.raw`正确写出有理项`, score: 2}
      ]
    },
    {
      id: 'ch4-5-q9',
      point: ['第4章 不定积分', '积分表应用'],
      type: 'calc',
      score: 8,
      q: String.raw`利用积分表计算下列不定积分：
$\displaystyle\int\frac{\mathrm{d}x}{\sin^3 x}$.`,
      ans: String.raw`$1/\sin^3x=\csc^3x$。降幂后为$-\csc x\cot x/2+\tfrac12\int\csc x\,dx$。用$\csc x-\cot x=\tan(x/2)$改写对数，得到$-\frac{\cos x}{2\sin^2x}+\frac12\ln\left|\tan\frac x2\right|+C$。`,
      exp: String.raw`把分式看成余割的三次方。降幂一次后，表里还需要查余割的一次积分。`,
      rubric: [
        {text: String.raw`使用余割降幂式`, score: 3},
        {text: String.raw`求出余割的对数原函数`, score: 3},
        {text: String.raw`保留两项的相对符号`, score: 2}
      ]
    },
    {
      id: 'ch4-5-q10',
      point: ['第4章 不定积分', '积分表应用'],
      type: 'calc',
      score: 8,
      q: String.raw`利用积分表计算下列不定积分：
$\displaystyle\int\mathrm{e}^{-2x}\sin 3x\mathrm{d}x$.`,
      ans: String.raw`查指数乘正弦公式，分子为$e^{ax}(a\sin bx-b\cos bx)$。这里$a=-2,\ b=3$，故两项均为负，分母$4+9=13$。提出负号得$-\frac{e^{-2x}}{13}(2\sin3x+3\cos3x)+C$。`,
      exp: String.raw`指数系数连负号一起代入。可在$x=0$处求导检查选项，导数应为0。`,
      rubric: [
        {text: String.raw`取$a=-2,b=3$`, score: 3},
        {text: String.raw`计算正弦和余弦的系数`, score: 3},
        {text: String.raw`除以平方和`, score: 2}
      ]
    },
    {
      id: 'ch4-5-q11',
      point: ['第4章 不定积分', '积分表应用'],
      type: 'calc',
      score: 6,
      q: String.raw`利用积分表计算下列不定积分：
$\displaystyle\int\sin 3x\sin 5x\mathrm{d}x$.`,
      ans: String.raw`用积化和差把乘积写成$(\cos2x-\cos8x)/2$，再按各自的角频率积分。两个系数分别是$1/(2\times2)$和$-1/(2\times8)$，得$\frac14\sin2x-\frac1{16}\sin8x+C$。`,
      exp: String.raw`分别求两角的差与和。两个正弦相乘，降成的两项是余弦。`,
      rubric: [
        {text: String.raw`写出差角和和角对应的项`, score: 3},
        {text: String.raw`按2和8分别调整积分系数`, score: 3}
      ]
    },
    {
      id: 'ch4-5-q12',
      point: ['第4章 不定积分', '积分表应用'],
      type: 'calc',
      score: 6,
      q: String.raw`利用积分表计算下列不定积分：
$\displaystyle\int\ln^3 x\mathrm{d}x$.`,
      ans: String.raw`设$I_n=\int\ln^n x\,dx$。表中递推式$I_n=x\ln^n x-nI_{n-1}$来自分部积分。依次用$n=3,2,1$并以$I_0=x$结束，得到$x\ln^3x-3x\ln^2x+6x\ln x-6x+C$。`,
      exp: String.raw`每降一次对数幂次，系数就乘以当前幂次并变号。最后别漏掉常数1的积分。`,
      rubric: [
        {text: String.raw`按对数幂次逐级递推`, score: 3},
        {text: String.raw`保留末项并检查交替符号`, score: 3}
      ]
    },
    {
      id: 'ch4-5-q13',
      point: ['第4章 不定积分', '积分表应用'],
      type: 'calc',
      score: 8,
      q: String.raw`利用积分表计算下列不定积分：
$\displaystyle\int\frac{1}{x^2(1-x)}\mathrm{d}x$.`,
      ans: String.raw`因$1=x(1-x)+(1-x)+x^2$，分式可拆成$1/x+1/x^2+1/(1-x)$。最后一项积分为$-\ln|1-x|$，合并得$-\frac1x+\ln\left|\frac{x}{1-x}\right|+C$。`,
      exp: String.raw`分母有$x$的二重因子，拆分时给$1/x$和$1/x^2$各留一项。`,
      rubric: [
        {text: String.raw`列出三项部分分式`, score: 3},
        {text: String.raw`求出倒数及两个对数`, score: 3},
        {text: String.raw`处理$1-x$的负号`, score: 2}
      ]
    },
    {
      id: 'ch4-5-q14',
      point: ['第4章 不定积分', '积分表应用'],
      type: 'calc',
      score: 8,
      q: String.raw`利用积分表计算下列不定积分：
$\displaystyle\int\frac{\sqrt{x-1}}{x}\mathrm{d}x$.`,
      ans: String.raw`取$u=\sqrt{x-1}$，有$x=1+u^2,\ dx=2u\,du$。原式化成$2\int[1-1/(1+u^2)]du$，利用反正切公式得$2\sqrt{x-1}-2\arctan\sqrt{x-1}+C$。`,
      exp: String.raw`先用根号换元，分子分母次数相同，做一次除法就能查表。`,
      rubric: [
        {text: String.raw`得到$2u^2/(1+u^2)$`, score: 3},
        {text: String.raw`拆出常数与反正切导数`, score: 3},
        {text: String.raw`还原平方根`, score: 2}
      ]
    },
    {
      id: 'ch4-5-q15',
      point: ['第4章 不定积分', '积分表应用'],
      type: 'calc',
      score: 8,
      q: String.raw`利用积分表计算下列不定积分：
$\displaystyle\int\frac{1}{(1+x^2)^2}\mathrm{d}x$.`,
      ans: String.raw`由$(x/(1+x^2))'=(1-x^2)/(1+x^2)^2$，加上$1/(1+x^2)$后分子刚好变成2。两项各取一半积分，就得到表中的$\frac{x}{2(1+x^2)}+\frac12\arctan x+C$。`,
      exp: String.raw`从表中$(x^2+a^2)^{-2}$的情形取$a=1$。有理项和反正切项都不能少。`,
      rubric: [
        {text: String.raw`使用降幂公式或验证相应恒等式`, score: 4},
        {text: String.raw`求出有理项和反正切项的系数`, score: 4}
      ]
    },
    {
      id: 'ch4-5-q16',
      point: ['第4章 不定积分', '积分表应用'],
      type: 'calc',
      score: 8,
      q: String.raw`利用积分表计算下列不定积分：
$\displaystyle\int\frac{1}{x\sqrt{x^2-1}}\mathrm{d}x$.`,
      ans: String.raw`对$|x|>1$，令$u=\sqrt{x^2-1}$，原积分化为$\int du/(1+u^2)$。取$\theta=\arctan u$，则$\cos\theta=1/\sqrt{1+u^2}=1/|x|$。因此答案也可写作$\arccos\frac1{|x|}+C$，在负半轴仍成立。`,
      exp: String.raw`积分区间可能在$x<-1$。查表后在负半轴也检查一次导数的符号。`,
      rubric: [
        {text: String.raw`确定$|x|>1$并选用换元或积分表`, score: 3},
        {text: String.raw`正确处理绝对值或等价的反正切形式`, score: 3},
        {text: String.raw`两支的导数均符合原式`, score: 2}
      ]
    },
    {
      id: 'ch4-5-q17',
      point: ['第4章 不定积分', '积分表应用'],
      type: 'calc',
      score: 8,
      q: String.raw`利用积分表计算下列不定积分：
$\displaystyle\int\frac{x}{(2+3x)^2}\mathrm{d}x$.`,
      ans: String.raw`令$u=2+3x$。$x=(u-2)/3$和$dx=du/3$各给出一个$1/3$，得到$\frac19\int(u^{-1}-2u^{-2})du$。后项积分为正的倒数，换回得$\frac19\left(\ln|2+3x|+\frac2{2+3x}\right)+C$。`,
      exp: String.raw`设分母里面的一次式为$u$，分子里的$x$也要改成$u$的式子。`,
      rubric: [
        {text: String.raw`保留两次除以3的因子`, score: 3},
        {text: String.raw`积出对数和倒数`, score: 3},
        {text: String.raw`换回并检查倒数项的符号`, score: 2}
      ]
    },
    {
      id: 'ch4-5-q18',
      point: ['第4章 不定积分', '积分表应用'],
      type: 'calc',
      score: 6,
      q: String.raw`利用积分表计算下列不定积分：
$\displaystyle\int\cos^6 x\mathrm{d}x$.`,
      ans: String.raw`余弦的降幂式为$I_n=\cos^{n-1}x\sin x/n+(n-1)I_{n-2}/n$。从6降到4再降到2，剩余系数为$(5/6)(3/4)=5/8$。用$I_2=(2x+\sin2x)/4$，合起来得$\frac16\cos^5x\sin x+\frac5{24}\cos^3x\sin x+\frac5{32}(2x+\sin2x)+C$。`,
      exp: String.raw`每次套用余弦幂次的递推式都降低两次，降到平方时改用倍角公式。`,
      rubric: [
        {text: String.raw`写出两次降幂后各项系数`, score: 3},
        {text: String.raw`求出余弦平方的积分并合并`, score: 3}
      ]
    },
    {
      id: 'ch4-5-q19',
      point: ['第4章 不定积分', '积分表应用'],
      type: 'calc',
      score: 8,
      q: String.raw`利用积分表计算下列不定积分：
$\displaystyle\int x^2\sqrt{x^2-2}\mathrm{d}x$.`,
      ans: String.raw`表中$x^2\sqrt{x^2-a^2}$的原函数由两项组成，根式项为$x(2x^2-a^2)\sqrt{x^2-a^2}/8$，对数项系数为$-a^4/8$。这里$a^2=2$，所以$a^4=4$，得到$\frac{x(x^2-1)\sqrt{x^2-2}}4-\frac12\ln\left|x+\sqrt{x^2-2}\right|+C$。`,
      exp: String.raw`找到含$x^2$因子的根式条目。公式里若出现$a^4$，先确定题中给的是$a$还是$a^2$。`,
      rubric: [
        {text: String.raw`识别$a^2=2$对应的条目`, score: 3},
        {text: String.raw`核对根式前的多项式`, score: 3},
        {text: String.raw`算出带负号的对数系数`, score: 2}
      ]
    },
    {
      id: 'ch4-5-q20',
      point: ['第4章 不定积分', '积分表应用'],
      type: 'calc',
      score: 8,
      q: String.raw`利用积分表计算下列不定积分：
$\displaystyle\int\frac{1}{2+5\cos x}\mathrm{d}x$.`,
      ans: String.raw`令$t=\tan(x/2)$，分母是$(7-3t^2)/(1+t^2)$，微分给出$2dt/(1+t^2)$，故需积分$2/(7-3t^2)$。这是平方差的倒数，拆成两个一次分式查表得$\frac1{\sqrt{21}}\ln\left|\frac{\sqrt7+\sqrt3\tan(x/2)}{\sqrt7-\sqrt3\tan(x/2)}\right|+C$。`,
      exp: String.raw`半角换元后先看二次项的符号，再选对数公式或反正切公式。`,
      rubric: [
        {text: String.raw`半角换元求出$7-3t^2$`, score: 3},
        {text: String.raw`分解平方差并求对数`, score: 3},
        {text: String.raw`还原并保留绝对值`, score: 2}
      ]
    },
    {
      id: 'ch4-5-q21',
      point: ['第4章 不定积分', '积分表应用'],
      type: 'calc',
      score: 8,
      q: String.raw`利用积分表计算下列不定积分：
$\displaystyle\int\frac{\mathrm{d}x}{x^2\sqrt{2x-1}}$.`,
      ans: String.raw`设$u=\sqrt{2x-1}$，$x=(u^2+1)/2$，$dx=u\,du$，于是得到$4\int du/(1+u^2)^2$。查表为$2u/(1+u^2)+2\arctan u+C$，把$1+u^2$换成$2x$得$\frac{\sqrt{2x-1}}x+2\arctan\sqrt{2x-1}+C$。`,
      exp: String.raw`换元消去根式后，分母是平方和的平方。留意$x^2$里容易漏掉的$1/4$。`,
      rubric: [
        {text: String.raw`用根式换元并算出外部系数4`, score: 3},
        {text: String.raw`使用平方分母积分公式`, score: 3},
        {text: String.raw`还原有理项`, score: 2}
      ]
    },
    {
      id: 'ch4-5-q22',
      point: ['第4章 不定积分', '积分表应用'],
      type: 'calc',
      score: 8,
      q: String.raw`利用积分表计算下列不定积分：
$\displaystyle\int\sqrt{\frac{1-x}{1+x}}\mathrm{d}x$.`,
      ans: String.raw`将根式分子分母同乘$1-x$。在$-1<x<1$时，$\sqrt{(1-x)^2}=1-x$，因而分成$1/\sqrt{1-x^2}$和$-x/\sqrt{1-x^2}$。后一项正是$\sqrt{1-x^2}$的导数，得$\arcsin x+\sqrt{1-x^2}+C$。`,
      exp: String.raw`把根号里的分母凑成$1-x^2$，再检查分子开平方后的符号。`,
      rubric: [
        {text: String.raw`利用区间化简根式`, score: 3},
        {text: String.raw`识别反正弦和根式的导数`, score: 3},
        {text: String.raw`相加并核对减号`, score: 2}
      ]
    },
    {
      id: 'ch4-5-q23',
      point: ['第4章 不定积分', '积分表应用'],
      type: 'calc',
      score: 8,
      q: String.raw`利用积分表计算下列不定积分：
$\displaystyle\int\frac{x+5}{x^2-2x-1}\mathrm{d}x$.`,
      ans: String.raw`取$u=x-1$，分式成为$u/(u^2-2)+6/(u^2-2)$。第一项凑分母导数，第二项用平方差公式，对数系数为$6/(2\sqrt2)$，得到$\tfrac12\ln|x^2-2x-1|+\frac3{\sqrt2}\ln\left|\frac{x-1-\sqrt2}{x-1+\sqrt2}\right|+C$。`,
      exp: String.raw`分母配方后是平方差。分子写成两部分，分别凑分母导数和平方差的倒数。`,
      rubric: [
        {text: String.raw`平移变量并拆分分子`, score: 3},
        {text: String.raw`求两个对数的系数`, score: 3},
        {text: String.raw`还原平方差对应的比值`, score: 2}
      ]
    },
    {
      id: 'ch4-5-q24',
      point: ['第4章 不定积分', '积分表应用'],
      type: 'calc',
      score: 8,
      q: String.raw`利用积分表计算下列不定积分：
$\displaystyle\int\frac{x\mathrm{d}x}{\sqrt{1+x-x^2}}$.`,
      ans: String.raw`设$D=1+x-x^2$，则$x=(1-D')/2$。含$D'$的那项积成$-\sqrt D$；另一项用$D=5/4-(x-1/2)^2$凑反正弦，得到$-\sqrt{1+x-x^2}+\frac12\arcsin\frac{2x-1}{\sqrt5}+C$。`,
      exp: String.raw`先问分子中有多少能凑成根号内多项式的导数，再处理剩下的常数。`,
      rubric: [
        {text: String.raw`拆出根号内的导数`, score: 3},
        {text: String.raw`配方得到反正弦项`, score: 3},
        {text: String.raw`核对根式前的负号`, score: 2}
      ]
    },
    {
      id: 'ch4-5-q25',
      point: ['第4章 不定积分', '积分表应用'],
      type: 'calc',
      score: 8,
      q: String.raw`利用积分表计算下列不定积分：
$\displaystyle\int\frac{x^4}{25+4x^2}\mathrm{d}x$.`,
      ans: String.raw`长除法得$\dfrac{x^4}{25+4x^2}=\dfrac{x^2}4-\dfrac{25}{16}+\dfrac{625}{16(25+4x^2)}$。最后一项查表时再乘$1/(5\times2)$，所以原式为$\frac{x^3}{12}-\frac{25x}{16}+\frac{125}{32}\arctan\frac{2x}5+C$。`,
      exp: String.raw`把$x^2$当作长除法的变量。商容易积分，余下才用反正切公式。`,
      rubric: [
        {text: String.raw`得到商与余数`, score: 3},
        {text: String.raw`计算反正切的缩放系数`, score: 3},
        {text: String.raw`积分多项式并合并`, score: 2}
      ]
    }
  ]
};
