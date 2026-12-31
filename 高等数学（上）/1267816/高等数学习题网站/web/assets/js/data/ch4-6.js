/* 高等数学第4章 总习题四。（4题）。 */
export default {
  id: 'ch4-6',
  name: '总习题四',
  questions: [
    {
      id: 'ch4-6-q1',
      point: ['第4章 不定积分', '分部积分法'],
      type: 'calc',
      score: 10,
      q: String.raw`填空：
(1) $\displaystyle\int x^3\mathrm{e}^x\mathrm{d}x=$ ________.
(2) $\displaystyle\int\frac{x+5}{x^2-6x+13}\mathrm{d}x=$ ________.`,
      ans: String.raw`(1) 把指数留给积分，依次对$x^3$求导得到$3x^2,6x,6,0$。每次分部让下一项变号，所以原函数为$e^x(x^3-3x^2+6x-6)+C$。求导时括号里的低次项恰好抵消。
(2) 分母配方成$(x-3)^2+4$，分子$x+5=(x-3)+8$。前半得到对数，后半积分时除以2，合并得$\tfrac12\ln(x^2-6x+13)+4\arctan\frac{x-3}2+C$。`,
      exp: String.raw`第一个积分里$x^3$每求一次导数就降一次，指数不变。第二个先看分子能拆出几倍的分母导数，剩下的常数再用配方处理。`,
      rubric: [
        {text: String.raw`逐次降低多项式次数并保留交替符号`, score: 5},
        {text: String.raw`拆分分子并得到对数、反正切两项`, score: 5}
      ]
    },
    {
      id: 'ch4-6-q2',
      point: ['第4章 不定积分', '不定积分概念与性质'],
      type: 'calc',
      score: 10,
      q: String.raw`以下两题中给出了四个结论，从中选出一个正确的结论：
(1) 已知 $f'(x)=\dfrac{1}{x(1+2\ln x)}$，且 $f(1)=1$，则 $f(x)$ 等于（　　）；
(A) $\ln(1+2\ln x)+1$　　(B) $\dfrac{1}{2}\ln(1+2\ln x)+1$
(C) $\dfrac{1}{2}\ln(1+2\ln x)+\dfrac{1}{2}$　　(D) $2\ln(1+2\ln x)+1$
(2) 在下列等式中，正确的结果是（　　）.
(A) $\displaystyle\int f'(x)\mathrm{d}x=f(x)$　　(B) $\displaystyle\int\mathrm{d}f(x)=f(x)$
(C) $\dfrac{\mathrm{d}}{\mathrm{d}x}\displaystyle\int f(x)\mathrm{d}x=f(x)$　　(D) $\mathrm{d}\displaystyle\int f(x)\mathrm{d}x=f(x)$`,
      ans: String.raw`(1) 设$u=1+2\ln x$，则$f'(x)dx=du/(2u)$。在包含1的区间$x>e^{-1/2}$上，$u>0$，故$f(x)=\tfrac12\ln(1+2\ln x)+C$。由$f(1)=1$得$C=1$，对应B。
(2) A、B两式左边都是原函数的全体，右边漏了$+C$。对任一原函数求导会得到$f(x)$，取微分则得到$f(x)dx$，所以C成立，D漏了$dx$。`,
      exp: String.raw`用初值只能先排除一部分选项，剩下的还要比较导数。第二问注意求导、求微分和积分这三个符号最后各留下什么。`,
      rubric: [
        {text: String.raw`同时用导数和初值确定函数`, score: 5},
        {text: String.raw`区分原函数族、导数和微分`, score: 5}
      ]
    },
    {
      id: 'ch4-6-q3',
      point: ['第4章 不定积分', '不定积分概念与性质'],
      type: 'calc',
      score: 8,
      q: String.raw`已知 $\dfrac{\sin x}{x}$ 是 $f(x)$ 的一个原函数，求 $\displaystyle\int x^3 f'(x)\mathrm{d}x$.`,
      ans: String.raw`记$F=\sin x/x$，则$f=F'=(x\cos x-\sin x)/x^2$。分部两次，$$\begin{aligned}\int x^3f'(x)\,dx&=x^3 f(x)-3\int x^2 f(x)\,dx\\&=x^3 f(x)-3x^2 F(x)+6\int xF(x)\,dx.\end{aligned}$$最后$xF(x)=\sin x$，所以结果为$x^2\cos x-4x\sin x-6\cos x+C$。`,
      exp: String.raw`已知的是$f$的原函数。先让$x^3$去求导两次，每分部一次，另一个因子就从$f'$退到$f$，再退到已知的函数。`,
      rubric: [
        {text: String.raw`由已知原函数求$f$`, score: 2},
        {text: String.raw`分部两次把$f'$还原为已知函数`, score: 4},
        {text: String.raw`计算正弦积分并合并同类项`, score: 2}
      ]
    },
    {
      id: 'ch4-6-q4',
      point: ['第4章 不定积分', '不定积分概念与性质'],
      type: 'calc',
      score: 10,
      q: String.raw`求下列不定积分（其中 $a,b$ 为常数）：
(1) $\displaystyle\int\frac{\mathrm{d}x}{\mathrm{e}^x-\mathrm{e}^{-x}}$；
(2) $\displaystyle\int\frac{x}{(1-x)^3}\mathrm{d}x$；
(3) $\displaystyle\int\frac{x^2}{a^6-x^6}\mathrm{d}x\ (a>0)$；
(4) $\displaystyle\int\frac{1+\cos x}{x+\sin x}\mathrm{d}x$；
(5) $\displaystyle\int\frac{\ln\ln x}{x}\mathrm{d}x$；
(6) $\displaystyle\int\frac{\sin x\cos x}{1+\sin^4 x}\mathrm{d}x$；
(7) $\displaystyle\int\tan^4 x\mathrm{d}x$；
(8) $\displaystyle\int\sin x\sin 2x\sin 3x\mathrm{d}x$；
(9) $\displaystyle\int\frac{\mathrm{d}x}{x(x^6+4)}$；
(10) $\displaystyle\int\sqrt{\frac{a+x}{a-x}}\mathrm{d}x\ (a>0)$；
(11) $\displaystyle\int\frac{\mathrm{d}x}{\sqrt{x(1+x)}}$；
(12) $\displaystyle\int x\cos^2 x\mathrm{d}x$；
(13) $\displaystyle\int\mathrm{e}^{ax}\cos bx\mathrm{d}x$；
(14) $\displaystyle\int\frac{\mathrm{d}x}{\sqrt{1+\mathrm{e}^x}}$；
(15) $\displaystyle\int\frac{\mathrm{d}x}{x^2\sqrt{x^2-1}}$；
(16) $\displaystyle\int\frac{\mathrm{d}x}{(a^2-x^2)^{5/2}}$；
(17) $\displaystyle\int\frac{\mathrm{d}x}{x^4\sqrt{1+x^2}}$；
(18) $\displaystyle\int\sqrt{x}\sin\sqrt{x}\mathrm{d}x$；
(19) $\displaystyle\int\ln(1+x^2)\mathrm{d}x$；
(20) $\displaystyle\int\frac{\sin^2 x}{\cos^3 x}\mathrm{d}x$；
(21) $\displaystyle\int\arctan\sqrt{x}\mathrm{d}x$；
(22) $\displaystyle\int\frac{\sqrt{1+\cos x}}{\sin x}\mathrm{d}x$；
(23) $\displaystyle\int\frac{x^3}{(1+x^8)^2}\mathrm{d}x$；
(24) $\displaystyle\int\frac{x^{11}}{x^8+3x^4+2}\mathrm{d}x$；
(25) $\displaystyle\int\frac{\mathrm{d}x}{16-x^4}$；
(26) $\displaystyle\int\frac{\sin x}{1+\sin x}\mathrm{d}x$；
(27) $\displaystyle\int\frac{x+\sin x}{1+\cos x}\mathrm{d}x$；
(28) $\displaystyle\int\mathrm{e}^{\sin x}\frac{x\cos^3 x-\sin x}{\cos^2 x}\mathrm{d}x$；
(29) $\displaystyle\int\frac{\sqrt[3]{x}}{x(\sqrt{x}+\sqrt[3]{x})}\mathrm{d}x$；
(30) $\displaystyle\int\frac{\mathrm{d}x}{(1+\mathrm{e}^x)^2}$；
(31) $\displaystyle\int\frac{\mathrm{e}^{3x}+\mathrm{e}^x}{\mathrm{e}^{4x}-\mathrm{e}^{2x}+1}\mathrm{d}x$；
(32) $\displaystyle\int\frac{x\mathrm{e}^x}{(\mathrm{e}^x+1)^2}\mathrm{d}x$；
(33) $\displaystyle\int\ln^2\left(x+\sqrt{1+x^2}\right)\mathrm{d}x$；
(34) $\displaystyle\int\frac{\ln x}{(1+x^2)^{\frac{3}{2}}}\mathrm{d}x$；
(35) $\displaystyle\int\sqrt{1-x^2}\arcsin x\mathrm{d}x$；
(36) $\displaystyle\int\frac{x^3\arccos x}{\sqrt{1-x^2}}\mathrm{d}x$；
(37) $\displaystyle\int\frac{\cot x}{1+\sin x}\mathrm{d}x$；
(38) $\displaystyle\int\frac{\mathrm{d}x}{\sin^3 x\cos x}$；
(39) $\displaystyle\int\frac{\mathrm{d}x}{(2+\cos x)\sin x}$；
(40) $\displaystyle\int\frac{\sin x\cos x}{\sin x+\cos x}\mathrm{d}x$.`,
      ans: String.raw`(1) 同乘$e^x$，令$u=e^x$，分母变成$u^2-1$，分子为$du$。拆成$[1/(u-1)-1/(u+1)]/2$，得$\frac12\ln\left|\frac{e^x-1}{e^x+1}\right|+C$。
(2) 取$u=1-x$，则$x=1-u,\ dx=-du$，原式变成$\int(u^{-2}-u^{-3})du$。积分再还原得$\frac1{2(1-x)^2}-\frac1{1-x}+C$。
(3) 用$u=x^3$，原式化为$\tfrac13\int du/[(a^3-u)(a^3+u)]$。拆一次分式时再乘$1/(2a^3)$，合并对数得到$\frac1{6a^3}\ln\left|\frac{a^3+x^3}{a^3-x^3}\right|+C$。
(4) 分母$x+\sin x$求导就是分子，所以让整个分母作$u$，原积分为$\int du/u$，得$\ln|x+\sin x|+C$。
(5) 把$dx/x$连成$d(\ln x)$，取$u=\ln x$。余下$\int\ln u\,du=u\ln u-u+C$，换回得$(\ln x)(\ln\ln x-1)+C$。
(6) $1+\sin^4x$是1加一个平方。设$u=\sin^2x$，则$du=2\sin x\cos x\,dx$，剩$\frac12\int du/(1+u^2)$，得$\tfrac12\arctan(\sin^2x)+C$。
(7) 用$\tan^4x=\tan^2x\sec^2x-\tan^2x$。第一项按正切换元，第二项改成$\sec^2x-1$再积，结果为$\frac13\tan^3x-\tan x+x+C$。
(8) 先合并首尾两因子，$\sin x\sin3x=(\cos2x-\cos4x)/2$。乘$\sin2x$后再积化和差，成为$(\sin4x-\sin6x+\sin2x)/4$，得$-\frac18\cos2x-\frac1{16}\cos4x+\frac1{24}\cos6x+C$。
(9) 在分子写$4=(x^6+4)-x^6$，则被积函数为$\tfrac14[1/x-x^5/(x^6+4)]$。后一个对数还需除以6，得$\frac14\ln|x|-\frac1{24}\ln(x^6+4)+C$。
(10) 在$-a<x<a$上，根式等于$(a+x)/\sqrt{a^2-x^2}$。分子中的$a$对应反正弦，$x$对应负的平方根，所以结果是$a\arcsin\frac xa-\sqrt{a^2-x^2}+C$。
(11) 令$u=2x+1$，由$4x(1+x)=u^2-1$，根号和微分带来的2相消，得到$\int du/\sqrt{u^2-1}$。还原为$\ln\left|2x+1+2\sqrt{x(1+x)}\right|+C$，在$x<-1$的区间也要保留绝对值。
(12) 降幂成$x/2+x\cos2x/2$。后一项分部后得到$x\sin2x/4-\tfrac14\int\sin2x\,dx$，所以合起来为$\frac{x^2}4+\frac{x}4\sin2x+\frac18\cos2x+C$。
(13) 若$a^2+b^2>0$，设原函数为$e^{ax}(A\cos bx+B\sin bx)$。求导后令$aA+bB=1,\ aB-bA=0$，解得$\frac{e^{ax}(a\cos(bx)+b\sin(bx))}{a^2+b^2}+C$。若$a=b=0$，原式为$\int1\,dx=x+C$。
(14) 令$u=\sqrt{1+e^x}>1$，则$dx=2u\,du/(u^2-1)$。消去根式后得到$2/(u^2-1)=1/(u-1)-1/(u+1)$，故得$\ln\frac{\sqrt{1+e^x}-1}{\sqrt{1+e^x}+1}+C$。
(15) 令$r=\sqrt{x^2-1}$。分母的$x^2$提示试商的导数，$(r/x)'=(x^2/r-r)/x^2=1/(x^2r)$。因此原函数为$\frac{\sqrt{x^2-1}}x+C$，不必分开讨论正负两支。
(16) 取$u=x/\sqrt{a^2-x^2}$，则$du=a^2dx/(a^2-x^2)^{3/2}$，还有$1+u^2=a^2/(a^2-x^2)$。于是原式为$a^{-4}\int(1+u^2)du$，即$(u+u^3/3)/a^4+C$，还原得$\frac{x(3a^2-2x^2)}{3a^4(a^2-x^2)^{3/2}}+C$。
(17) 设$u=\sqrt{1+x^2}/x$，则$du=-dx/(x^2\sqrt{1+x^2})$。所差的因子$1/x^2=u^2-1$，故原式为$\int(1-u^2)du$，得$\frac{\sqrt{1+x^2}}x-\frac{(1+x^2)^{3/2}}{3x^3}+C$。
(18) 取$u=\sqrt x$，原式变成$2\int u^2\sin u\,du$。分部后是$-2u^2\cos u+4\int u\cos u\,du$。再用$u\sin u+\cos u$作后者的原函数，得$-2x\cos\sqrt x+4\sqrt x\sin\sqrt x+4\cos\sqrt x+C$。
(19) 把$dx$积成$x$，分部后要从$x\ln(1+x^2)$减去$\int2x^2/(1+x^2)dx$。分式等于$2-2/(1+x^2)$，得$x\ln(1+x^2)-2x+2\arctan x+C$。
(20) 用$\sin^2x=1-\cos^2x$，被积函数化为$\sec^3x-\sec x$。对$\sec^3x$分部降幂得$\tfrac12(\sec x\tan x+\int\sec x\,dx)$，再减去一次正割积分，得$\tfrac12\sec x\tan x-\tfrac12\ln|\sec x+\tan x|+C$。
(21) 把$dx$写成$d(1+x)$，分部时$(1+x)$刚好约掉反正切求导的分母。余下减$\int dx/(2\sqrt x)$，得$(1+x)\arctan\sqrt x-\sqrt x+C$。
(22) 取$u=\sqrt{1+\cos x}$，则$\sin x\,dx=-2u\,du$且$\sin^2x=u^2(2-u^2)$。分子分母同乘$\sin x$后化为$-2\int du/(2-u^2)$，得$\frac1{\sqrt2}\ln\frac{\sqrt2-\sqrt{1+\cos x}}{\sqrt2+\sqrt{1+\cos x}}+C$。这个换元不需要猜半角余弦的符号。
(23) 取$u=x^4$，则$x^8=u^2$，原式变成$\tfrac14\int du/(1+u^2)^2$。用$2/(1+u^2)^2=[u/(1+u^2)]'+1/(1+u^2)$降幂，得$\frac{x^4}{8(1+x^8)}+\frac18\arctan(x^4)+C$。
(24) 把$x^{11}dx$写成$x^8d(x^4)/4$。用$u=x^4$后分式为$u^2/[(u+1)(u+2)]=1+1/(u+1)-4/(u+2)$，各项积分后乘$1/4$，得$\frac{x^4}4+\frac14\ln(1+x^4)-\ln(2+x^4)+C$。
(25) 拆成$\tfrac18[1/(4-x^2)+1/(4+x^2)]$。前半继续拆成两个一次分式，后半凑反正切，两部分积分分别再乘$1/4$和$1/2$，得$\frac1{32}\ln\left|\frac{2+x}{2-x}\right|+\frac1{16}\arctan\frac x2+C$。
(26) 分式等于$1-1/(1+\sin x)$。试求$[\cos x/(1+\sin x)]'$，分子化为$-(1+\sin x)$，正好得到第二项。原函数为$x+\frac{\cos x}{1+\sin x}+C$。这种写法在$\sin x=1$时也能直接代入。
(27) 注意$\sin x/(1+\cos x)=\tan(x/2)$，而$1/(1+\cos x)=\tfrac12\sec^2(x/2)=(\tan(x/2))'$。于是两项合起来是乘积$x\tan(x/2)$的导数，原式为$x\tan\frac x2+C$。
(28) 拆开为$xe^{\sin x}\cos x-e^{\sin x}\sec x\tan x$。对第一项分部后为$xe^{\sin x}-\int e^{\sin x}dx$。余下的两项正好是$-(e^{\sin x}\sec x)'$的积分，所以得$(x-\sec x)e^{\sin x}+C$。
(29) 先约去$\sqrt[3]x$，得到$1/[x(1+x^{1/6})]$。令$u=x^{1/6}$，$dx/x=6du/u$，拆成$6[1/u-1/(1+u)]$积分得$6\ln\frac{\sqrt[6]{x}}{1+\sqrt[6]{x}}+C$。
(30) 设$u=e^x$，原式变为$\int du/[u(1+u)^2]$。拆出$1/u-1/(1+u)-1/(1+u)^2$，再用$\ln u=x$，得$x-\ln(1+e^x)+\frac1{1+e^x}+C$。
(31) 分子分母同除以$e^{2x}$，得$(e^x+e^{-x})/(e^{2x}-1+e^{-2x})$。设$u=e^x-e^{-x}$，分母刚好是$1+u^2$，分子是$u'$，因此得$\arctan(e^x-e^{-x})+C$。
(32) 因$e^x/(1+e^x)^2=-[1/(1+e^x)]'$，分部后为$-x/(1+e^x)+\int dx/(1+e^x)$。后者分子分母同乘$e^{-x}$凑对数，得$-\frac{x}{1+e^x}-\ln(1+e^{-x})+C$。
(33) 记$r=\sqrt{1+x^2},\ u=\ln(x+r)$。有$du=dx/r,\ dr=x\,dx/r$。分部得$xu^2-2\int u\,dr$，再分部时$r\,du=dx$，得到$xu^2-2ru+2x+C$，即$x\ln^2(x+\sqrt{1+x^2})-2\sqrt{1+x^2}\ln(x+\sqrt{1+x^2})+2x+C$。
(34) 先认出$[x/\sqrt{1+x^2}]'=(1+x^2)^{-3/2}$。用它分部，$\ln x$求导带来的$1/x$被约掉，余下减去$\int dx/\sqrt{1+x^2}$，得$\frac{x\ln x}{\sqrt{1+x^2}}-\ln(x+\sqrt{1+x^2})+C$。
(35) 令$u=\arcsin x$，则根号和微分各贡献一个$\cos u$。积分为$\tfrac12\int u(1+\cos2u)du$，分部后得$u^2/4+u\sin(2u)/4+\cos(2u)/8+C$。用$\cos2u=1-2x^2$并合并常数，得到$\frac{(\arcsin x)^2}4+\frac{x\sqrt{1-x^2}}2\arcsin x-\frac{x^2}4+C$。
(36) 设$u=\arccos x$，原积分是$-\int u\cos^3u\,du$。记$V=\sin u-\sin^3u/3$，则$V'=\cos^3u$，分部后为$-uV+\int V\,du$。利用$V=\sin u(2+\cos^2u)/3$，后者积分为$-2\cos u/3-\cos^3u/9$，得$-\frac{(2+x^2)\sqrt{1-x^2}}3\arccos x-\frac{x(6+x^2)}9+C$。
(37) 写$\cot x=\cos x/\sin x$，令$u=\sin x$，便有$\int du/[u(1+u)]$。分成$1/u-1/(1+u)$后积分得$\ln\left|\frac{\sin x}{1+\sin x}\right|+C$。
(38) 设$u=\cot x$，$du=-dx/\sin^2x$。剩下$1/(\sin x\cos x)=\cot x+\tan x=u+1/u$，故积分为$-\int(u+1/u)du$，即$-\frac12\cot^2x-\ln|\cot x|+C$。
(39) 同乘$\sin x$，让$u=\cos x$，得到$\int du/[(u+2)(u-1)(u+1)]$。清分母后逐个代入$-2,1,-1$，对应的系数是$1/3,1/6,-1/2$。用$|u-1|=1-u$，得$\tfrac16\ln(1-\cos x)-\tfrac12\ln(1+\cos x)+\tfrac13\ln(2+\cos x)+C$。
(40) 记$s=\sin x+\cos x$。由$2\sin x\cos x=s^2-1$，被积式为$s/2-1/(2s)$。第一项直接积，第二项用$s=\sqrt2\sin(x+\pi/4)$化为余割的积分，合并得$\frac{\sin x-\cos x}2-\frac1{2\sqrt2}\ln\left|\tan\left(\frac x2+\frac{\pi}{8}\right)\right|+C$。`,
      exp: String.raw`先检查分子能否凑出分母的导数。第16、17问都可以直接拿根式与一次式的比值作变量，第27、28问适合先拆开，再倒着找乘积求导的两项。`,
      rubric: [
        {text: String.raw`第1至8问换元或降低三角函数幂次`, score: 2},
        {text: String.raw`第9至16问化简根式、分母或指数`, score: 2},
        {text: String.raw`第17至24问确定替换变量和积分系数`, score: 2},
        {text: String.raw`第25至32问拆分、配对或分部积分`, score: 2},
        {text: String.raw`第33至40问还原变量并处理定义域`, score: 2}
      ]
    }
  ]
};
