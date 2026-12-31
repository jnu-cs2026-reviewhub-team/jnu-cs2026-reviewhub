/* 高等数学第4章 习题4-2 换元积分法。（2题）。 */
export default {
  id: 'ch4-2',
  name: '习题4-2 换元积分法',
  questions: [
    {
      id: 'ch4-2-q1',
      point: ['第4章 不定积分', '换元积分法'],
      type: 'calc',
      score: 10,
      q: String.raw`在下列各式等号右端的横线处填入适当的系数，使等式成立（例如：$\mathrm{d}x=\dfrac14\mathrm{d}(4x+7)$）：
(1) $\mathrm{d}x=\underline{\quad}\mathrm{d}(ax)$；
(2) $\mathrm{d}x=\underline{\quad}\mathrm{d}(7x-3)$；
(3) $x\mathrm{d}x=\underline{\quad}\mathrm{d}(x^2)$；
(4) $x\mathrm{d}x=\underline{\quad}\mathrm{d}(5x^2)$；
(5) $x\mathrm{d}x=\underline{\quad}\mathrm{d}(1-x^2)$；
(6) $x^3\mathrm{d}x=\underline{\quad}\mathrm{d}(3x^4-2)$；
(7) $\mathrm{e}^{2x}\mathrm{d}x=\underline{\quad}\mathrm{d}(\mathrm{e}^{2x})$；
(8) $\mathrm{e}^{-\frac{x}{2}}\mathrm{d}x=\underline{\quad}\mathrm{d}\left(1+\mathrm{e}^{-\frac{x}{2}}\right)$；
(9) $\sin\dfrac32 x\mathrm{d}x=\underline{\quad}\mathrm{d}\left(\cos\dfrac32 x\right)$；
(10) $\dfrac{\mathrm{d}x}{x}=\underline{\quad}\mathrm{d}(5\ln|x|)$；
(11) $\dfrac{\mathrm{d}x}{x}=\underline{\quad}\mathrm{d}(3-5\ln|x|)$；
(12) $\dfrac{\mathrm{d}x}{1+9x^2}=\underline{\quad}\mathrm{d}(\arctan 3x)$；
(13) $\dfrac{\mathrm{d}x}{\sqrt{1-x^2}}=\underline{\quad}\mathrm{d}(1-\arcsin x)$；
(14) $\dfrac{x\mathrm{d}x}{\sqrt{1-x^2}}=\underline{\quad}\mathrm{d}\left(\sqrt{1-x^2}\right)$.`,
      ans: String.raw`(1)至(6) 括号内的微分依次是左边的$a,7,2,10,-2,12$倍。应填$1/a$（$a\ne0$）、$1/7$、$1/2$、$1/10$、$-1/2$、$1/12$。
(7)至(9) 指数求导要乘内层斜率，余弦求导还会变号。特别是$d(1+e^{-x/2})=-\tfrac12 e^{-x/2}dx$。填$1/2,-2,-2/3$。
(10)至(12) 用$d\ln|x|=dx/x$及$d\arctan(3x)=3dx/(1+9x^2)$，填$1/5,-1/5,1/3$。
(13)至(14) $d(1-\arcsin x)=-dx/\sqrt{1-x^2}$，$d\sqrt{1-x^2}=-x\,dx/\sqrt{1-x^2}$，两空都填$-1$。`,
      exp: String.raw`先算右边括号里函数的微分，再看它比左边多乘了几倍。空里要填这个倍数的倒数，负号也跟着保留。`,
      rubric: [
        {text: String.raw`处理线性函数和$x^2$的微分`, score: 2},
        {text: String.raw`找出第4至6问幂函数的系数`, score: 2},
        {text: String.raw`保留指数与余弦内层导数的符号`, score: 2},
        {text: String.raw`处理对数和反正切的系数`, score: 2},
        {text: String.raw`核对最后两问的负号`, score: 2}
      ]
    },
    {
      id: 'ch4-2-q2',
      point: ['第4章 不定积分', '换元积分法'],
      type: 'calc',
      score: 10,
      q: String.raw`求下列不定积分（其中 $a,b,\omega,\varphi$ 均为常数）：
(1) $\displaystyle\int\mathrm{e}^{5t}\mathrm{d}t$；
(2) $\displaystyle\int(3-2x)^3\mathrm{d}x$；
(3) $\displaystyle\int\frac{\mathrm{d}x}{1-2x}$；
(4) $\displaystyle\int\frac{\mathrm{d}x}{\sqrt[3]{2-3x}}$；
(5) $\displaystyle\int\left(\sin ax-\mathrm{e}^{\frac{x}{b}}\right)\mathrm{d}x$；
(6) $\displaystyle\int\frac{\sin\sqrt{t}}{\sqrt{t}}\mathrm{d}t$；
(7) $\displaystyle\int x\mathrm{e}^{-x^2}\mathrm{d}x$；
(8) $\displaystyle\int x\cos(x^2)\mathrm{d}x$；
(9) $\displaystyle\int\frac{x}{\sqrt{2-3x^2}}\mathrm{d}x$；
(10) $\displaystyle\int\frac{3x^3}{1-x^4}\mathrm{d}x$；
(11) $\displaystyle\int\frac{x+1}{x^2+2x+5}\mathrm{d}x$；
(12) $\displaystyle\int\cos^2(\omega t+\varphi)\sin(\omega t+\varphi)\mathrm{d}t$；
(13) $\displaystyle\int\frac{\sin x}{\cos^3 x}\mathrm{d}x$；
(14) $\displaystyle\int\frac{\sin x+\cos x}{\sqrt[3]{\sin x-\cos x}}\mathrm{d}x$；
(15) $\displaystyle\int\tan^{10}x\cdot\sec^2 x\mathrm{d}x$；
(16) $\displaystyle\int\frac{\mathrm{d}x}{x\ln x\ln\ln x}$；
(17) $\displaystyle\int\frac{\mathrm{d}x}{(\arcsin x)^2\sqrt{1-x^2}}$；
(18) $\displaystyle\int\frac{10^{2\arccos x}}{\sqrt{1-x^2}}\mathrm{d}x$.
(19) $\displaystyle\int\tan\sqrt{1+x^2}\cdot\frac{x\mathrm{d}x}{\sqrt{1+x^2}}$；
(20) $\displaystyle\int\frac{\arctan\sqrt{x}}{\sqrt{x}(1+x)}\mathrm{d}x$；
(21) $\displaystyle\int\frac{1+\ln x}{(x\ln x)^2}\mathrm{d}x$；
(22) $\displaystyle\int\frac{\mathrm{d}x}{\sin x\cos x}$；
(23) $\displaystyle\int\frac{\ln\tan x}{\cos x\sin x}\mathrm{d}x$；
(24) $\displaystyle\int\cos^3 x\mathrm{d}x$
(25) $\displaystyle\int\cos^2(\omega t+\varphi)\mathrm{d}t$；
(26) $\displaystyle\int\sin 2x\cos 3x\mathrm{d}x$；
(27) $\displaystyle\int\cos x\cos\frac{x}{2}\mathrm{d}x$；
(28) $\displaystyle\int\sin 5x\sin 7x\mathrm{d}x$；
(29) $\displaystyle\int\tan^3 x\sec x\mathrm{d}x$；
(30) $\displaystyle\int\frac{\mathrm{d}x}{\mathrm{e}^x+\mathrm{e}^{-x}}$；
(31) $\displaystyle\int\frac{1-x}{\sqrt{9-4x^2}}\mathrm{d}x$；
(32) $\displaystyle\int\frac{x^3}{9+x^2}\mathrm{d}x$；
(33) $\displaystyle\int\frac{\mathrm{d}x}{2x^2-1}$；
(34) $\displaystyle\int\frac{\mathrm{d}x}{(x+1)(x-2)}$；
(35) $\displaystyle\int\frac{x}{x^2-x-2}\mathrm{d}x$；
(36) $\displaystyle\int\frac{x^2\mathrm{d}x}{\sqrt{a^2-x^2}}$（$a>0$）；
(37) $\displaystyle\int\frac{\mathrm{d}x}{x\sqrt{x^2-1}}$；
(38) $\displaystyle\int\frac{\mathrm{d}x}{\sqrt{(x^2+1)^3}}$；
(39) $\displaystyle\int\frac{\sqrt{x^2-9}}{x}\mathrm{d}x$；
(40) $\displaystyle\int\frac{\mathrm{d}x}{1+\sqrt{2x}}$；
(41) $\displaystyle\int\frac{\mathrm{d}x}{1+\sqrt{1-x^2}}$；
(42) $\displaystyle\int\frac{\mathrm{d}x}{x+\sqrt{1-x^2}}$；
(43) $\displaystyle\int\frac{x-1}{x^2+2x+3}\mathrm{d}x$；
(44) $\displaystyle\int\frac{x^3+1}{(x^2+1)^2}\mathrm{d}x$.`,
      ans: String.raw`(1) 求导时$5t$会带出因子5。反过来令$u=5t$，$dt=du/5$，所以原函数是$\tfrac15e^{5t}+C$。
(2) 令$u=3-2x$，$dx=-du/2$。把$u^3$积成$u^4/4$后还要乘$-1/2$，结果是$-\tfrac18(3-2x)^4+C$。
(3) 分母求导等于$-2$，所以$dx=-d(1-2x)/2$。对数的绝对值使$-\tfrac12\ln|1-2x|+C$在分母两侧都适用。
(4) 三次根号在分母，幂次为$-1/3$。换成$u=2-3x$后，积分系数$3/2$再乘换元系数$-1/3$，得到$-\tfrac12(2-3x)^{2/3}+C$。
(5) 分别用$u=ax$和$v=x/b$，前者$dx=du/a$，后者$dx=b\,dv$，得$-\frac{\cos(ax)}a-be^{x/b}+C$。若$a=0$，第一项直接消失，只剩$-be^{x/b}+C$。
(6) 令$u=\sqrt t$，$dt=2u\,du$，分母的$u$约去后只需积分$2\sin u$，得$-2\cos\sqrt t+C$。
(7) 取指数本身作变量，$d(-x^2)=-2x\,dx$。原来的$x\,dx$等于新微分的$-1/2$，代回得$-\tfrac12e^{-x^2}+C$。
(8) 余弦里面是$x^2$，外面的$x\,dx$刚好是$d(x^2)/2$。用$u=x^2$后积分$\cos u/2$，得$\tfrac12\sin(x^2)+C$。
(9) 取$u=2-3x^2$，则$x\,dx=-du/6$。积分$u^{-1/2}$会乘2，合起来得到$-\frac{\sqrt{2-3x^2}}3+C$。
(10) 分母的微分为$-4x^3dx$，分子是它的$-3/4$。把积分写成$-\tfrac34\int du/u$，还原得$-\tfrac34\ln|1-x^4|+C$。
(11) 分母导数$2x+2$是分子的两倍，因此取二分之一的对数。又$x^2+2x+5=(x+1)^2+4>0$，得$\tfrac12\ln(x^2+2x+5)+C$。
(12) 当$\omega\ne0$，取$u=\cos(\omega t+\varphi)$。正弦那一项和$dt$合成$-du/\omega$，余下$u^2$，得$-\frac{\cos^3(\omega t+\varphi)}{3\omega}+C$。若$\omega=0$，被积函数为常数，原函数为$t\cos^2\varphi\sin\varphi+C$。
(13) 令$u=\cos x$，分子连同$dx$为$-du$。$-\int u^{-3}du$里两个负号抵消，得$\frac1{2\cos^2 x}+C$。
(14) 分子是根号内$\sin x-\cos x$的导数。以它作$u$，$\int u^{-1/3}du$的幂次变成$2/3$，得$\tfrac32(\sin x-\cos x)^{2/3}+C$。
(15) $\sec^2x\,dx=d(\tan x)$，所以把正切整体看作$u$，直接积分$u^{10}$，得到$\tfrac1{11}\tan^{11}x+C$。
(16) $d(\ln\ln x)=dx/(x\ln x)$。分母中余下的$\ln\ln x$正是新变量，因而是$\int du/u$，得$\ln|\ln\ln x|+C$。当$1<x<e$时$\ln\ln x<0$，外层对数要保留绝对值。
(17) 把$dx/\sqrt{1-x^2}$认作$d(\arcsin x)$，余下的平方在分母，积分$u^{-2}$得到$-1/u$，所以原式为$-\frac1{\arcsin x}+C$。
(18) 取$u=2\arccos x$，得$du=-2\,dx/\sqrt{1-x^2}$。底数10的指数函数积分还要除以$\ln10$，合起来为$-\frac{10^{2\arccos x}}{2\ln10}+C$。
(19) 设$u=\sqrt{1+x^2}$，外面的$x\,dx/\sqrt{1+x^2}$恰好等于$du$。写$\tan u=\sin u/\cos u$，分子是分母导数的相反数，得$-\ln|\cos\sqrt{1+x^2}|+C$。
(20) 直接对分子求导，$d(\arctan\sqrt x)=dx/[2\sqrt x(1+x)]$。令分子为$u$，原积分变成$\int2u\,du$，得$(\arctan\sqrt x)^2+C$。
(21) 对$x\ln x$用乘积法则，得到的$1+\ln x$就在分子。分母是这个整体的平方，于是积分$u^{-2}$得到$-\frac1{x\ln x}+C$。
(22) 把分子分母同除以$\cos^2x$，得到$\sec^2x/\tan x$，这是正切的导数除以正切本身，原函数为$\ln|\tan x|+C$。
(23) 从$(\ln\tan x)'=\sec^2x/\tan x=1/(\sin x\cos x)$看出，原积分为$\int u\,du$，其中$u=\ln\tan x$。故得$\tfrac12(\ln\tan x)^2+C$。
(24) 留出$\cos x\,dx$给$d(\sin x)$，其余$\cos^2x=1-\sin^2x$。变成$\int(1-u^2)du$，得$\sin x-\tfrac13\sin^3x+C$。
(25) 降幂后为$[1+\cos(2\omega t+2\varphi)]/2$。余弦项积分再除以$2\omega$，所以当$\omega\ne0$时得$\tfrac t2+\frac{\sin(2\omega t+2\varphi)}{4\omega}+C$。若$\omega=0$，直接得$t\cos^2\varphi+C$。
(26) 积化和差得$\sin2x\cos3x=(\sin5x-\sin x)/2$。第二项为负是因为$\sin(2x-3x)=-\sin x$。两项积分得$\tfrac12\cos x-\tfrac1{10}\cos5x+C$。
(27) 积化和差得$(\cos(3x/2)+\cos(x/2))/2$。两个角的斜率不同，积分时分别乘$2/3$和2，得$\sin\tfrac x2+\tfrac13\sin\tfrac{3x}2+C$。
(28) 两个正弦相乘化为差角余弦减和角余弦的一半，即$(\cos2x-\cos12x)/2$。逐项积分得$\tfrac14\sin 2x-\tfrac1{24}\sin12x+C$。
(29) 先分出$\sec x\tan x\,dx=d(\sec x)$，剩下$\tan^2x=\sec^2x-1$，所以只需求$\int(u^2-1)du$，得$\tfrac13\sec^3x-\sec x+C$。
(30) 分子分母同乘$e^x$后，积分成为$\int e^x\,dx/(1+e^{2x})$。取$u=e^x$，分子即$du$，所以是$\arctan(e^x)+C$。
(31) 把分子拆成$1$和$-x$。前一项用$u=2x/3$凑反正弦，后一项用$d(9-4x^2)=-8x\,dx$，得到$\tfrac12\arcsin\frac{2x}3+\tfrac14\sqrt{9-4x^2}+C$。
(32) 分子写成$x(9+x^2)-9x$，除以分母后是$x-9x/(9+x^2)$。第二项的分子正比分母导数，得$\frac{x^2}2-\frac92\ln(9+x^2)+C$。
(33) 先设$u=\sqrt2 x$，再拆$1/(u^2-1)=[1/(u-1)-1/(u+1)]/2$。别漏了$dx=du/\sqrt2$，结果为$\frac1{2\sqrt2}\ln\left|\frac{\sqrt2 x-1}{\sqrt2 x+1}\right|+C$。
(34) 两因子相差3。把$1/(x-2)-1/(x+1)$通分，分子恰为3，所以拆开后要除以3，得$\frac13\ln\left|\frac{x-2}{x+1}\right|+C$。
(35) 分母为$(x-2)(x+1)$。令$x=A(x+1)+B(x-2)$，分别代$x=2,-1$得$A=2/3,\ B=1/3$，所以原函数为$\frac23\ln|x-2|+\frac13\ln|x+1|+C$。
(36) 取$x=a\sin u$，$|u|<\pi/2$，则$dx$与分母约去，剩$a^2\sin^2u\,du$。降幂后积分得$a^2(u-\sin u\cos u)/2+C$，换回得到$\frac{a^2}2\arcsin\frac xa-\frac{x\sqrt{a^2-x^2}}2+C$。
(37) 取$u=\sqrt{x^2-1}$，则$x\,dx=u\,du$。原积分化成$\int du/x^2=\int du/(1+u^2)$，得$\arctan\sqrt{x^2-1}+C$。这样在$x>1$和$x<-1$两边都成立。
(38) 取$x=\tan u$，$|u|<\pi/2$。由于$dx=\sec^2u\,du$，分母为$\sec^3u$，只剩$\int\cos u\,du=\sin u+C$。用$\tan u=x$还原得$\frac{x}{\sqrt{1+x^2}}+C$。
(39) 取$u=\sqrt{x^2-9}$，由$x\,dx=u\,du$得原积分为$\int u^2/(u^2+9)\,du$。拆成$1-9/(u^2+9)$后积分得$\sqrt{x^2-9}-3\arctan\frac{\sqrt{x^2-9}}3+C$，不必分$x$的正负。
(40) 设$u=\sqrt{2x}$，由$x=u^2/2$得$dx=u\,du$。分式$u/(1+u)$可以写成$1-1/(1+u)$，换回得$\sqrt{2x}-\ln(1+\sqrt{2x})+C$。
(41) 取$x=\sin t$，$|t|<\pi/2$。被积式化为$\cos t/(1+\cos t)=1-\tfrac12\sec^2(t/2)$，积分得$t-\tan(t/2)+C$。再用$\tan(t/2)=\sin t/(1+\cos t)$得到$\arcsin x-\frac{x}{1+\sqrt{1-x^2}}+C$。
(42) 令$x=\sin t$，$|t|<\pi/2$，积分中的分式变成$\cos t/(\sin t+\cos t)$。拆$2\cos t=(\sin t+\cos t)+(\cos t-\sin t)$，恰是分母加分母的导数，得$\tfrac12\left(\arcsin x+\ln|x+\sqrt{1-x^2}|\right)+C$。需避开$x=-1/\sqrt2$。
(43) 分母配方成$(x+1)^2+2$，分子拆成$(x+1)-2$。前一项凑分母微分，后一项凑反正切，系数是$-2/\sqrt2$。合并为$\frac12\ln(x^2+2x+3)-\sqrt2\arctan\frac{x+1}{\sqrt2}+C$。
(44) 把分子拆开。$x^3$那一项取$u=1+x^2$，得到$\tfrac12\int(1/u-1/u^2)du$。常数项用$\dfrac1{(1+x^2)^2}=\tfrac12\left[\left(\dfrac{x}{1+x^2}\right)'+\dfrac1{1+x^2}\right]$。把两部分合并得$\frac{1+x}{2(1+x^2)}+\frac12\ln(1+x^2)+\frac12\arctan x+C$。`,
      exp: String.raw`先圈出一个内层函数，看它的导数是否也在式子里。第22至29问先用三角恒等式造出这样的搭配。遇到根式，换元后要检查新变量的取值范围。`,
      rubric: [
        {text: String.raw`第1至9问凑出一次式、平方和根式的微分`, score: 2},
        {text: String.raw`第10至18问处理分母导数、三角与多层对数`, score: 2},
        {text: String.raw`第19至29问识别复合函数或先作三角变换`, score: 2},
        {text: String.raw`第30至36问拆分分式并选择换元`, score: 2},
        {text: String.raw`第37至44问还原变量并核对根号与绝对值`, score: 2}
      ]
    }
  ]
};
