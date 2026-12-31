/* 高等数学第4章 习题4-3 分部积分法。（24题）。 */
export default {
  id: 'ch4-3',
  name: '习题4-3 分部积分法',
  questions: [
    {
      id: 'ch4-3-q1',
      point: ['第4章 不定积分', '分部积分法'],
      type: 'calc',
      score: 6,
      q: String.raw`求下列不定积分：
$\displaystyle\int x\sin x\mathrm{d}x$.`,
      ans: String.raw`取$u=x$，$dv=\sin x\,dx$，则$du=dx,\ v=-\cos x$。分部积分得到$-x\cos x+\int\cos x\,dx$，即$-x\cos x+\sin x+C$。第二项的加号来自两个负号相消。`,
      exp: String.raw`让$x$去求导，它就会从余下的积分里消失。正弦的原函数带一个负号。`,
      rubric: [
        {text: String.raw`确定分部积分的两个因子`, score: 3},
        {text: String.raw`处理余下余弦积分的符号`, score: 3}
      ]
    },
    {
      id: 'ch4-3-q2',
      point: ['第4章 不定积分', '分部积分法'],
      type: 'calc',
      score: 6,
      q: String.raw`求下列不定积分：
$\displaystyle\int\ln x\mathrm{d}x$.`,
      ans: String.raw`补上因子1，取$u=\ln x,\ dv=dx$。乘积项是$x\ln x$，剩余积分里$x$与$1/x$抵消，所以减去$\int1\,dx$，得$x\ln x-x+C$。`,
      exp: String.raw`只有一个对数也能分部积分，把$dx$看成另一个因子的微分。`,
      rubric: [
        {text: String.raw`将对数留作求导项`, score: 3},
        {text: String.raw`说明为什么要减$x$`, score: 3}
      ]
    },
    {
      id: 'ch4-3-q3',
      point: ['第4章 不定积分', '分部积分法'],
      type: 'calc',
      score: 6,
      q: String.raw`求下列不定积分：
$\displaystyle\int\arcsin x\mathrm{d}x$.`,
      ans: String.raw`分部积分后是$x\arcsin x-\int x\,dx/\sqrt{1-x^2}$。令$u=1-x^2$，被减去的原函数为$-\sqrt u$，所以结果是$x\arcsin x+\sqrt{1-x^2}+C$。`,
      exp: String.raw`把反正弦拿去求导，乘上分部积分出现的$x$，就能凑出根号内的微分。`,
      rubric: [
        {text: String.raw`分部得到含根式的积分`, score: 3},
        {text: String.raw`换元并处理两次负号`, score: 3}
      ]
    },
    {
      id: 'ch4-3-q4',
      point: ['第4章 不定积分', '分部积分法'],
      type: 'calc',
      score: 6,
      q: String.raw`求下列不定积分：
$\displaystyle\int x\mathrm{e}^{-x}\mathrm{d}x$.`,
      ans: String.raw`选择$u=x,\ v=-e^{-x}$。分部后为$-xe^{-x}+\int e^{-x}dx$，最后一项仍有负号，合起来得$-(x+1)e^{-x}+C$。`,
      exp: String.raw`让一次多项式求导，指数积分。每积一次$e^{-x}$都会变号。`,
      rubric: [
        {text: String.raw`正确求出$e^{-x}$的原函数`, score: 3},
        {text: String.raw`分部后合并两个指数项`, score: 3}
      ]
    },
    {
      id: 'ch4-3-q5',
      point: ['第4章 不定积分', '分部积分法'],
      type: 'calc',
      score: 6,
      q: String.raw`求下列不定积分：
$\displaystyle\int x^2\ln x\mathrm{d}x$.`,
      ans: String.raw`把$x^2dx$积成$x^3/3$，对数求导后乘上$1/x$，余下要减去$\tfrac13\int x^2dx$。这又产生一个$1/3$，故得$\frac{x^3}3\ln x-\frac{x^3}9+C$。`,
      exp: String.raw`若把$\ln x$拿去求导，余下的分母会被多项式约掉。`,
      rubric: [
        {text: String.raw`写出$x^3\ln x/3$和余下的积分`, score: 3},
        {text: String.raw`保留两次积分产生的系数`, score: 3}
      ]
    },
    {
      id: 'ch4-3-q6',
      point: ['第4章 不定积分', '分部积分法'],
      type: 'calc',
      score: 8,
      q: String.raw`求下列不定积分：
$\displaystyle\int\mathrm{e}^{-x}\cos x\mathrm{d}x$.`,
      ans: String.raw`记原积分为$I$，另记$J=\int e^{-x}\sin x\,dx$。两次都积指数，分部得到$I=-e^{-x}\cos x-J$，$J=-e^{-x}\sin x+I$。代回后右边出现$-I$，移项除以2得$\tfrac12e^{-x}(\sin x-\cos x)+C$。`,
      exp: String.raw`每次都对三角函数求导，做两次后会遇到原积分。把它当成未知数移项。`,
      rubric: [
        {text: String.raw`第一次分部引出正弦积分`, score: 3},
        {text: String.raw`再次分部找回原积分`, score: 3},
        {text: String.raw`移项后除以2`, score: 2}
      ]
    },
    {
      id: 'ch4-3-q7',
      point: ['第4章 不定积分', '分部积分法'],
      type: 'calc',
      score: 8,
      q: String.raw`求下列不定积分：
$\displaystyle\int\mathrm{e}^{-2x}\sin\frac{x}{2}\mathrm{d}x$.`,
      ans: String.raw`记原积分为$I$，把正弦换成余弦的积分记为$J$。对指数积分，得到$I=-\tfrac12e^{-2x}\sin(x/2)+J/4$，$J=-\tfrac12e^{-2x}\cos(x/2)-I/4$。消去$J$后左边为$17I/16$，解得$-\tfrac2{17}e^{-2x}(\cos\tfrac x2+4\sin\tfrac x2)+C$。`,
      exp: String.raw`每次分部都会同时遇到指数的$-2$和角度里的$1/2$。先用两个字母记正弦和余弦的积分，避免丢系数。`,
      rubric: [
        {text: String.raw`建立正弦积分与余弦积分的关系`, score: 3},
        {text: String.raw`保留角度和指数的系数并消元`, score: 3},
        {text: String.raw`求出两个三角项的系数`, score: 2}
      ]
    },
    {
      id: 'ch4-3-q8',
      point: ['第4章 不定积分', '分部积分法'],
      type: 'calc',
      score: 6,
      q: String.raw`求下列不定积分：
$\displaystyle\int x\cos\frac{x}{2}\mathrm{d}x$.`,
      ans: String.raw`$\cos(x/2)$的原函数为$2\sin(x/2)$。分部后为$2x\sin(x/2)-2\int\sin(x/2)dx$，第二次积分又带来因子2，得$2x\sin\tfrac x2+4\cos\tfrac x2+C$。`,
      exp: String.raw`余弦的角只有$x$的一半，先写出它的原函数再用分部积分。`,
      rubric: [
        {text: String.raw`求出带半角的正弦原函数项`, score: 3},
        {text: String.raw`核对第二次积分的系数和符号`, score: 3}
      ]
    },
    {
      id: 'ch4-3-q9',
      point: ['第4章 不定积分', '分部积分法'],
      type: 'calc',
      score: 6,
      q: String.raw`求下列不定积分：
$\displaystyle\int x^2\arctan x\mathrm{d}x$.`,
      ans: String.raw`对反正切求导后，原式成为$\frac{x^3}3\arctan x-\frac13\int\frac{x^3}{1+x^2}dx$。把分式写成$x-x/(1+x^2)$，后半项凑对数，得到$\tfrac{x^3}3\arctan x-\tfrac{x^2}6+\tfrac16\ln(1+x^2)+C$。`,
      exp: String.raw`分部以后分子的次数会比分母高。这时先除出一个多项式。`,
      rubric: [
        {text: String.raw`把反正切留给求导`, score: 2},
        {text: String.raw`把三次分子拆成多项式与真分式`, score: 2},
        {text: String.raw`求出对数的系数`, score: 2}
      ]
    },
    {
      id: 'ch4-3-q10',
      point: ['第4章 不定积分', '分部积分法'],
      type: 'calc',
      score: 6,
      q: String.raw`求下列不定积分：
$\displaystyle\int x\tan^2 x\mathrm{d}x$.`,
      ans: String.raw`用$\tan^2x=\sec^2x-1$。对$\int x\sec^2x\,dx$分部得到$x\tan x-\int\tan x\,dx$。因$\int\tan x\,dx=-\ln|\cos x|+C$，再减去$x^2/2$得到$x\tan x-\tfrac12x^2+\ln|\cos x|+C$。`,
      exp: String.raw`正切的平方不能直接凑成正切的导数，先补一个1再减回去。`,
      rubric: [
        {text: String.raw`把正切平方改成正割平方减1`, score: 2},
        {text: String.raw`对正割平方那项分部`, score: 2},
        {text: String.raw`求出对数项的符号`, score: 2}
      ]
    },
    {
      id: 'ch4-3-q11',
      point: ['第4章 不定积分', '分部积分法'],
      type: 'calc',
      score: 6,
      q: String.raw`求下列不定积分：
$\displaystyle\int x^2\cos x\mathrm{d}x$.`,
      ans: String.raw`先得$x^2\sin x-2\int x\sin x\,dx$。第二次分部得$\int x\sin x\,dx=-x\cos x+\sin x+C$，外面的$-2$乘到两项上，得到$x^2\sin x+2x\cos x-2\sin x+C$。`,
      exp: String.raw`让$x^2$逐次求导。第二次分部之后，积分里应当只剩三角函数。`,
      rubric: [
        {text: String.raw`首次分部降低多项式次数`, score: 3},
        {text: String.raw`第二次分部并展开外部系数`, score: 3}
      ]
    },
    {
      id: 'ch4-3-q12',
      point: ['第4章 不定积分', '分部积分法'],
      type: 'calc',
      score: 6,
      q: String.raw`求下列不定积分：
$\displaystyle\int t\mathrm{e}^{-2t}\mathrm{d}t$.`,
      ans: String.raw`取$u=t,\ dv=e^{-2t}dt$，所以$v=-e^{-2t}/2$。分部后为$-te^{-2t}/2+\tfrac12\int e^{-2t}dt$。再积一次产生$-1/4$，得$-\tfrac12 e^{-2t}(t+\tfrac12)+C$。`,
      exp: String.raw`对$t$求导，保留指数原函数的完整系数。第二项还要再积一次。`,
      rubric: [
        {text: String.raw`求出指数原函数并分部`, score: 3},
        {text: String.raw`正确处理第二个$-1/2$`, score: 3}
      ]
    },
    {
      id: 'ch4-3-q13',
      point: ['第4章 不定积分', '分部积分法'],
      type: 'calc',
      score: 6,
      q: String.raw`求下列不定积分：
$\displaystyle\int\ln^2 x\mathrm{d}x$.`,
      ans: String.raw`把$\ln^2x$求导，$dx$积成$x$。分部后$x$与导数里的分母约去，只剩$x\ln^2x-2\int\ln x\,dx$。再用$\int\ln x\,dx=x\ln x-x+C$，得$x\ln^2 x-2x\ln x+2x+C$。`,
      exp: String.raw`对数的平方求导后只剩一次对数。注意$\ln^2x$和$\ln(x^2)$的区别。`,
      rubric: [
        {text: String.raw`把对数幂次降到1`, score: 3},
        {text: String.raw`再次分部求出一次项`, score: 3}
      ]
    },
    {
      id: 'ch4-3-q14',
      point: ['第4章 不定积分', '分部积分法'],
      type: 'calc',
      score: 6,
      q: String.raw`求下列不定积分：
$\displaystyle\int x\sin x\cos x\mathrm{d}x$.`,
      ans: String.raw`先用$\sin x\cos x=\sin2x/2$。对$x$求导，$\sin2x/2$积分为$-\cos2x/4$，所以还需加上$\tfrac14\int\cos2x\,dx$，得$-\tfrac x4\cos2x+\tfrac18\sin2x+C$。`,
      exp: String.raw`先把正弦和余弦的乘积合成一个倍角函数，再让$x$求导。`,
      rubric: [
        {text: String.raw`合并三角因子`, score: 2},
        {text: String.raw`完成分部积分`, score: 2},
        {text: String.raw`保留两次倍角积分的系数`, score: 2}
      ]
    },
    {
      id: 'ch4-3-q15',
      point: ['第4章 不定积分', '分部积分法'],
      type: 'calc',
      score: 8,
      q: String.raw`求下列不定积分：
$\displaystyle\int x^2\cos^2\frac{x}{2}\mathrm{d}x$.`,
      ans: String.raw`降幂得$\tfrac12\int x^2\,dx+\tfrac12\int x^2\cos x\,dx$。后者分部两次，先出现$x^2\sin x/2-\int x\sin x\,dx$，再把后一个积分化为$-x\cos x+\sin x$，合并得$\tfrac{x^3}6+\tfrac{x^2}2\sin x+x\cos x-\sin x+C$。`,
      exp: String.raw`半角平方可以换成一次余弦。分成两项后，只有其中一项需要分部。`,
      rubric: [
        {text: String.raw`用降幂公式分成两项`, score: 2},
        {text: String.raw`连续分部降低$x^2$的次数`, score: 4},
        {text: String.raw`合并两部分并核对系数`, score: 2}
      ]
    },
    {
      id: 'ch4-3-q16',
      point: ['第4章 不定积分', '分部积分法'],
      type: 'calc',
      score: 6,
      q: String.raw`求下列不定积分：
$\displaystyle\int x\ln(x-1)\mathrm{d}x$.`,
      ans: String.raw`对$\ln(x-1)$求导，特意把$x$积成$(x^2-1)/2$。这与$x^2/2$只差常数，却能约掉$x-1$。余下减去$\tfrac12\int(x+1)dx$，得$\tfrac12(x^2-1)\ln(x-1)-\tfrac{x^2}4-\tfrac x2+C$。`,
      exp: String.raw`$x$的原函数可以差一个常数。挑一个能被$x-1$整除的，分部后就不用做长除法了。`,
      rubric: [
        {text: String.raw`分部并化简含$x-1$的分式`, score: 3},
        {text: String.raw`积分求出余下的多项式`, score: 3}
      ]
    },
    {
      id: 'ch4-3-q17',
      point: ['第4章 不定积分', '分部积分法'],
      type: 'calc',
      score: 6,
      q: String.raw`求下列不定积分：
$\displaystyle\int(x^2-1)\sin 2x\mathrm{d}x$.`,
      ans: String.raw`一次分部得$-(x^2-1)\cos2x/2+\int x\cos2x\,dx$。后一个积分再分部，得到$x\sin2x/2+\cos2x/4$。两个余弦项合并后为$-\tfrac12(x^2-\tfrac32)\cos2x+\tfrac x2\sin2x+C$。`,
      exp: String.raw`先把$x^2-1$整体求导。两次分部都有余弦项，最后再合并。`,
      rubric: [
        {text: String.raw`第一次分部得到$x\cos2x$的积分`, score: 3},
        {text: String.raw`第二次分部并合并余弦项`, score: 3}
      ]
    },
    {
      id: 'ch4-3-q18',
      point: ['第4章 不定积分', '换元积分法'],
      type: 'calc',
      score: 6,
      q: String.raw`求下列不定积分：
$\displaystyle\int\frac{\ln^3 x}{x^2}\mathrm{d}x$.`,
      ans: String.raw`记$I_n=\int x^{-2}\ln^n x\,dx$。取$v=-1/x$，分部得$I_n=-\ln^n x/x+nI_{n-1}$。由$I_0=-1/x+C$递推三次，得$-\frac{\ln^3x+3\ln^2x+6\ln x+6}{x}+C$。末两项的系数都含$3\times2$。`,
      exp: String.raw`对数次幂每求一次导数就降一次，把同形的积分记作$I_n$。注意$x^{-2}$的原函数是负的。`,
      rubric: [
        {text: String.raw`用分部积分建立降幂关系`, score: 3},
        {text: String.raw`把对数三次项逐级降到常数项`, score: 3}
      ]
    },
    {
      id: 'ch4-3-q19',
      point: ['第4章 不定积分', '换元积分法'],
      type: 'calc',
      score: 8,
      q: String.raw`求下列不定积分：
$\displaystyle\int\mathrm{e}^{\sqrt[3]{x}}\mathrm{d}x$.`,
      ans: String.raw`令$u=\sqrt[3]x$，则$x=u^3,\ dx=3u^2du$。两次分部给出$\int u^2e^u du=u^2e^u-2(ue^u-e^u)+C$。乘3再代回得$3e^{\sqrt[3]{x}}(x^{2/3}-2\sqrt[3]{x}+2)+C$。`,
      exp: String.raw`先看清指数上的根号是三次根号。用它作变量，$dx$会变成二次多项式乘$du$。`,
      rubric: [
        {text: String.raw`用立方根换元并求微分`, score: 3},
        {text: String.raw`两次分部得到二次多项式乘指数`, score: 3},
        {text: String.raw`乘回系数并还原$x$`, score: 2}
      ]
    },
    {
      id: 'ch4-3-q20',
      point: ['第4章 不定积分', '换元积分法'],
      type: 'calc',
      score: 6,
      q: String.raw`求下列不定积分：
$\displaystyle\int\cos\ln x\mathrm{d}x$.`,
      ans: String.raw`记$I=\int\cos\ln x\,dx$。把$dx$积成$x$，链式法则中的$1/x$随即消掉，得到$I=x\cos\ln x+\int\sin\ln x\,dx$。后者同样分部得$x\sin\ln x-I$，移项得到$\frac x2(\cos\ln x+\sin\ln x)+C$。`,
      exp: String.raw`对$\cos\ln x$求导会多出$1/x$，分部时恰好有$x$可以抵消它。再做一次就能回到原积分。`,
      rubric: [
        {text: String.raw`两次分部并消去链式因子`, score: 3},
        {text: String.raw`把原积分移到同一边并求解`, score: 3}
      ]
    },
    {
      id: 'ch4-3-q21',
      point: ['第4章 不定积分', '分部积分法'],
      type: 'calc',
      score: 6,
      q: String.raw`求下列不定积分：
$\displaystyle\int(\arcsin x)^2\mathrm{d}x$.`,
      ans: String.raw`令$u=\arcsin x$，原积分化为$\int u^2\cos u\,du$。分部得$u^2\sin u-2\int u\sin u\,du$，再分部得$u^2\sin u+2u\cos u-2\sin u+C$。由$\cos u=\sqrt{1-x^2}$得$x(\arcsin x)^2+2\sqrt{1-x^2}\arcsin x-2x+C$。`,
      exp: String.raw`先让反正弦成为新变量，这样平方就成了普通多项式。`,
      rubric: [
        {text: String.raw`反正弦换元`, score: 2},
        {text: String.raw`两次分部求出余弦与多项式乘积的积分`, score: 2},
        {text: String.raw`按反正弦的取值范围还原根号`, score: 2}
      ]
    },
    {
      id: 'ch4-3-q22',
      point: ['第4章 不定积分', '分部积分法'],
      type: 'calc',
      score: 6,
      q: String.raw`求下列不定积分：
$\displaystyle\int\mathrm{e}^x\sin^2 x\mathrm{d}x$.`,
      ans: String.raw`用$\sin^2x=(1-\cos2x)/2$。设$J=\int e^x\cos2x\,dx$，两次分部得$J=e^x\cos2x+2(e^x\sin2x-2J)$。故$5J=e^x(\cos2x+2\sin2x)$，代入$(e^x-J)/2$得$\frac{e^x}{10}(5-\cos2x-2\sin2x)+C$。`,
      exp: String.raw`把正弦平方改成倍角，单独计算含$e^x\cos2x$的积分。做两次分部后解出它。`,
      rubric: [
        {text: String.raw`降幂分出纯指数项`, score: 2},
        {text: String.raw`建立含原积分的等式`, score: 2},
        {text: String.raw`合并并保留降幂系数`, score: 2}
      ]
    },
    {
      id: 'ch4-3-q23',
      point: ['第4章 不定积分', '分部积分法'],
      type: 'calc',
      score: 6,
      q: String.raw`求下列不定积分：
$\displaystyle\int x\ln^2 x\mathrm{d}x$.`,
      ans: String.raw`令$u=\ln^2x$，把$x\,dx$积成$x^2/2$，得到$x^2\ln^2x/2-\int x\ln x\,dx$。再分部得$\int x\ln x\,dx=x^2\ln x/2-x^2/4+C$，相减得$\frac{x^2}2(\ln^2x-\ln x+\tfrac12)+C$。`,
      exp: String.raw`对$\ln^2x$求导，出现的$2/x$能和$x^2/2$简化。第二次按同样思路再处理一次。`,
      rubric: [
        {text: String.raw`分部化为$x\ln x$的积分`, score: 3},
        {text: String.raw`求出二次项的系数并合并`, score: 3}
      ]
    },
    {
      id: 'ch4-3-q24',
      point: ['第4章 不定积分', '换元积分法'],
      type: 'calc',
      score: 8,
      q: String.raw`求下列不定积分：
$\displaystyle\int\mathrm{e}^{\sqrt{3x+9}}\mathrm{d}x$.`,
      ans: String.raw`令$u=\sqrt{3x+9}$，由$u^2=3x+9$得$dx=2u\,du/3$。原式化成$\tfrac23\int ue^u du$，分部后是$\tfrac23(ue^u-e^u)+C$，换回得到$\tfrac23(\sqrt{3x+9}-1)e^{\sqrt{3x+9}}+C$。`,
      exp: String.raw`先用根号里的整个指数换元。由平方关系求$dx$，再对一次多项式和指数的乘积分部。`,
      rubric: [
        {text: String.raw`用新变量写出$dx$`, score: 3},
        {text: String.raw`分部求出$ue^u$的积分`, score: 3},
        {text: String.raw`换回原变量并保留$2/3$`, score: 2}
      ]
    }
  ]
};
