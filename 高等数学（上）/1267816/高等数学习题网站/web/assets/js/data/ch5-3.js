/* 高等数学第5章 习题5-3 定积分的换元法和分部积分法。（7题）。 */
export default {
  id: 'ch5-3',
  name: '习题5-3 定积分的换元法和分部积分法',
  questions: [
    {
      id: 'ch5-3-q1',
      point: ['第5章 定积分', '微积分基本公式与定积分计算'],
      type: 'calc',
      score: 10,
      q: String.raw`计算下列定积分：
(1)$\displaystyle\int_{\frac{\pi}{3}}^{\pi}\sin\left(x+\frac{\pi}{3}\right)\mathrm{d}x$；　（2）$\displaystyle\int_{-2}^1\frac{\mathrm{d}x}{(11+5x)^3}$；
(3)$\displaystyle\int_0^{\frac{\pi}{2}}\sin\varphi\cos^3\varphi\mathrm{d}\varphi$；　（4）$\displaystyle\int_0^\pi(1-\sin^3\theta)\mathrm{d}\theta$；
(5)$\displaystyle\int_{\frac{\pi}{6}}^{\frac{\pi}{2}}\cos^2 u\mathrm{d}u$；　（6）$\displaystyle\int_0^{\sqrt{2}}\sqrt{2-x^2}\mathrm{d}x$；
(7)$\displaystyle\int_{-\sqrt{2}}^{\sqrt{2}}\sqrt{8-2y^2}\mathrm{d}y$；　（8）$\displaystyle\int_{\frac{1}{\sqrt{2}}}^1\frac{\sqrt{1-x^2}}{x^2}\mathrm{d}x$；
(9)$\displaystyle\int_0^a x^2\sqrt{a^2-x^2}\mathrm{d}x\ (a>0)$；　（10）$\displaystyle\int_1^{\sqrt{3}}\frac{\mathrm{d}x}{x^2\sqrt{1+x^2}}$；
(11)$\displaystyle\int_{-1}^1\frac{x\mathrm{d}x}{\sqrt{5-4x}}$；　（12）$\displaystyle\int_1^4\frac{\mathrm{d}x}{1+\sqrt{x}}$；
(13)$\displaystyle\int_{\frac{3}{4}}^1\frac{\mathrm{d}x}{\sqrt{1-x}-1}$；　（14）$\displaystyle\int_0^{\sqrt{2}a}\frac{x\mathrm{d}x}{\sqrt{3a^2-x^2}}\ (a>0)$；
(15)$\displaystyle\int_0^1 t\mathrm{e}^{-\frac{t^2}{2}}\mathrm{d}t$；　（16）$\displaystyle\int_1^{\mathrm{e}^2}\frac{\mathrm{d}x}{x\sqrt{1+\ln x}}$；
(17)$\displaystyle\int_{-2}^0\frac{(x+2)\mathrm{d}x}{x^2+2x+2}$；　（18）$\displaystyle\int_0^2\frac{x\mathrm{d}x}{(x^2-2x+2)^2}$；
(19)$\displaystyle\int_{-\pi}^{\pi}x^4\sin x\mathrm{d}x$；　（20）$\displaystyle\int_{-\frac{\pi}{2}}^{\frac{\pi}{2}}4\cos^4\theta\mathrm{d}\theta$；
(21)$\displaystyle\int_{-\frac{1}{2}}^{\frac{1}{2}}\frac{(\arcsin x)^2}{\sqrt{1-x^2}}\mathrm{d}x$；　（22）$\displaystyle\int_{-5}^5\frac{x^3\sin^2 x}{x^4+2x^2+1}\mathrm{d}x$；
(23)$\displaystyle\int_{-\frac{\pi}{2}}^{\frac{\pi}{2}}\cos x\cos 2x\mathrm{d}x$；　（24）$\displaystyle\int_{-\frac{\pi}{2}}^{\frac{\pi}{2}}\sqrt{\cos x-\cos^3 x}\mathrm{d}x$；
(25)$\displaystyle\int_0^\pi\sqrt{1+\cos 2x}\mathrm{d}x$；　（26）$\displaystyle\int_0^{2\pi}|\sin(x+1)|\mathrm{d}x$.`,
      ans: String.raw`(1)$[-\cos(x+\pi/3)]_{\pi/3}^{\pi}=0$，两端的余弦都等于$-1/2$。
(2)令$u=11+5x$，得$\frac15\int_1^{16}u^{-3}\,du=\frac1{10}(1-16^{-2})=\frac{51}{512}$。
(3)令$u=\cos\varphi$，得$\int_0^1u^3\,du=\frac14$。
(4)留一个$\sin\theta$与$d\theta$配对，得$\pi-\int_{-1}^1(1-u^2)\,du=\pi-\frac43$，其中$u=\cos\theta$。
(5)用$\cos^2u=(1+\cos2u)/2$，得$[u/2+\sin(2u)/4]_{\pi/6}^{\pi/2}=\frac\pi6-\frac{\sqrt3}8$。
(6)这是半径$\sqrt2$的四分之一圆的面积，等于$\pi/2$。
(7)令$y=2\sin u$，两端对应$\pm\pi/4$。积分为$4\sqrt2\int_{-\pi/4}^{\pi/4}\cos^2u\,du=\sqrt2(\pi+2)$。
(8)令$x=\sin u$，得$\int_{\pi/4}^{\pi/2}(\csc^2u-1)\,du=[-\cot u-u]_{\pi/4}^{\pi/2}=1-\frac\pi4$。
(9)令$x=a\sin u$，得$a^4\int_0^{\pi/2}\sin^2u\cos^2u\,du$。积化成$(1-\cos4u)/8$，结果为$\pi a^4/16$。
(10)令$u=1/x$，有$dx/x^2=-du$，得$\int_{1/\sqrt3}^1\frac{u}{\sqrt{1+u^2}}\,du=\sqrt2-\frac2{\sqrt3}$。
(11)令$u=\sqrt{5-4x}$，则$x=(5-u^2)/4$，积分为$\frac18\int_1^3(5-u^2)\,du=\frac16$。
(12)令$u=\sqrt x$，得$2\int_1^2(1-\frac1{1+u})\,du=2-2\ln\frac32$。
(13)令$u=\sqrt{1-x}$，得$2\int_0^{1/2}(1+\frac1{u-1})\,du=1-2\ln2$。原分母为负，结果也应为负。
(14)分子正好能凑根号内的微分，$[-\sqrt{3a^2-x^2}]_0^{\sqrt2a}=(\sqrt3-1)a$。
(15)$d(-t^2/2)=-t\,dt$，故$[-e^{-t^2/2}]_0^1=1-e^{-1/2}$。
(16)令$u=1+\ln x$，得$\int_1^3u^{-1/2}\,du=2(\sqrt3-1)$。
(17)令$u=x+1$，在$[-1,1]$上分子$u+1$中的奇函数项积分为零，剩$[\arctan u]_{-1}^1=\pi/2$。
(18)令$u=x-1$，上下限变为$-1,1$，分子变为$u+1$。其中$u/(1+u^2)^2$为奇函数，积分为零，再令$u=\tan v$，得$\int_{-1}^1\frac{du}{(1+u^2)^2}=\int_{-\pi/4}^{\pi/4}\cos^2v\,dv=\frac12+\frac\pi4$。
(19)$x^4$偶、$\sin x$奇，乘积在对称区间上积分为$0$。
(20)$4\cos^4\theta=(3+4\cos2\theta+\cos4\theta)/2$，后两项在整周期内积分为零，得$3\pi/2$。
(21)令$u=\arcsin x$，得$2\int_0^{\pi/6}u^2\,du=\pi^3/324$。
(22)除$x^3$外各因子都为偶函数，积分为$0$。
(23)令$u=\sin x$，把$\cos2x$写成$1-2u^2$，得$\int_{-1}^1(1-2u^2)\,du=2/3$。
(24)根号化成$\sqrt{\cos x}|\sin x|$，利用偶性得$2\int_0^{\pi/2}\sqrt{\cos x}\sin x\,dx=2\int_0^1\sqrt u\,du=4/3$。
(25)$\sqrt{1+\cos2x}=\sqrt2|\cos x|$，在$\pi/2$处变号的是$\cos x$。两半面积相等，得$2\sqrt2\int_0^{\pi/2}\cos x\,dx=2\sqrt2$。
(26)$|\sin x|$的周期为$\pi$，平移不改变两个完整周期的积分，得$2\int_0^\pi\sin x\,dx=4$。`,
      exp: String.raw`先看区间。对称时找奇函数，跨过零点时想清楚根号开出来有没有绝对值。第(17)(18)问配方后，区间也会变得对称。`,
      rubric: [
        {text: String.raw`常见微分与降幂(1)至(6)`, score: 2},
        {text: String.raw`根式换元和上下限(7)至(13)`, score: 2},
        {text: String.raw`凑微分与配方(14)至(18)`, score: 2},
        {text: String.raw`奇偶性与三角恒等式(19)至(23)`, score: 2},
        {text: String.raw`绝对值与周期(24)至(26)`, score: 2}
      ]
    },
    {
      id: 'ch5-3-q2',
      point: ['第5章 定积分', '微积分基本公式与定积分计算'],
      type: 'calc',
      score: 8,
      q: String.raw`设 $f(x)$ 在 $[a,b]$ 上连续，证明：
$$\int_a^b f(x)\mathrm{d}x=\int_a^b f(a+b-x)\mathrm{d}x.$$`,
      ans: String.raw`令 $x=a+b-u$，则
$$\int_a^b f(x)\mathrm{d}x=-\int_b^a f(a+b-u)\mathrm{d}u=\int_a^b f(a+b-u)\mathrm{d}u$$
$$=\int_a^b f(a+b-x)\mathrm{d}x.$$`,
      exp: String.raw`把区间对折，找出和$x$到中点等距的另一个点。换元时上下限会互换。`,
      rubric: [
        {text: String.raw`用关于区间中点的反射换元`, score: 4},
        {text: String.raw`互换端点消去负号`, score: 4}
      ]
    },
    {
      id: 'ch5-3-q3',
      point: ['第5章 定积分', '微积分基本公式与定积分计算'],
      type: 'calc',
      score: 8,
      q: String.raw`证明：$\displaystyle\int_x^1\frac{\mathrm{d}t}{1+t^2}=\int_1^{\frac{1}{x}}\frac{\mathrm{d}t}{1+t^2}\ (x>0)$.`,
      ans: String.raw`$\displaystyle\int_x^1\frac{\mathrm{d}t}{1+t^2}\stackrel{t=\frac{1}{u}}{=}-\int_{\frac{1}{x}}^1\frac{\mathrm{d}u}{1+u^2}=\int_1^{\frac{1}{x}}\frac{\mathrm{d}u}{1+u^2}=\int_1^{\frac{1}{x}}\frac{\mathrm{d}t}{1+t^2}.$`,
      exp: String.raw`两个积分共有端点$1$，另两个端点互为倒数。试让新旧变量也互为倒数，观察分母怎样约掉微分中的因子。`,
      rubric: [
        {text: String.raw`倒数代换并化简分式`, score: 5},
        {text: String.raw`端点和积分方向正确`, score: 3}
      ]
    },
    {
      id: 'ch5-3-q4',
      point: ['第5章 定积分', '微积分基本公式与定积分计算'],
      type: 'calc',
      score: 8,
      q: String.raw`证明：$\displaystyle\int_0^1 x^m(1-x)^n\mathrm{d}x=\int_0^1 x^n(1-x)^m\mathrm{d}x\ (m,n\in\mathbf{N})$.`,
      ans: String.raw`令 $x=1-u$，则
$$\int_0^1 x^m(1-x)^n\mathrm{d}x=\int_1^0-(1-u)^m u^n\mathrm{d}u=\int_0^1 x^n(1-x)^m\mathrm{d}x.$$`,
      exp: String.raw`两边只交换了$x$和$1-x$。让其中一个直接当新变量，看看两个端点会去哪里。`,
      rubric: [
        {text: String.raw`代换后幂次交换`, score: 4},
        {text: String.raw`处理负号和积分方向`, score: 4}
      ]
    },
    {
      id: 'ch5-3-q5',
      point: ['第5章 定积分', '微积分基本公式与定积分计算'],
      type: 'calc',
      score: 8,
      q: String.raw`设 $f(x)$ 在 $[0,1]$ 上连续，$n\in\mathbf{Z}$，证明：
$$\int_{\frac{n}{2}\pi}^{\frac{n+1}{2}\pi}f(|\sin x|)\mathrm{d}x=\int_{\frac{n}{2}\pi}^{\frac{n+1}{2}\pi}f(|\cos x|)\mathrm{d}x=\int_0^{\frac{\pi}{2}}f(\sin x)\mathrm{d}x.$$`,
      ans: String.raw`令$x=n\pi/2+u$，则$0\le u\le\pi/2$。若$n$为偶数，$(|\sin x|,|\cos x|)=(\sin u,\cos u)$，若$n$为奇数，两者交换。只需比较$\int_0^{\pi/2}f(\sin u)\,du$和$\int_0^{\pi/2}f(\cos u)\,du$。令$v=\pi/2-u$，正弦变余弦，互换上下限抵消微分的负号，两个积分相等。`,
      exp: String.raw`先把每段平移到第一象限，再想办法把正弦的积分换成余弦的积分。`,
      rubric: [
        {text: String.raw`平移区间`, score: 3},
        {text: String.raw`按奇偶化简绝对值`, score: 3},
        {text: String.raw`余角换元证相等`, score: 2}
      ]
    },
    {
      id: 'ch5-3-q6',
      point: ['第5章 定积分', '微积分基本公式与定积分计算'],
      type: 'calc',
      score: 8,
      q: String.raw`若 $f(t)$ 是连续的奇函数，证明 $\displaystyle\int_0^x f(t)\mathrm{d}t$ 是偶函数；若 $f(t)$ 是连续的偶函数，证明 $\displaystyle\int_0^x f(t)\mathrm{d}t$ 是奇函数.`,
      ans: String.raw`记 $F(x)=\displaystyle\int_0^x f(t)\mathrm{d}t$，则有
$$F(-x)=\int_0^{-x}f(t)\mathrm{d}t\stackrel{t=-u}{=}-\int_0^xf(-u)\mathrm{d}u,$$
当 $f(x)$ 为奇函数时，$F(-x)=\displaystyle\int_0^xf(u)\mathrm{d}u=F(x)$，故 $\displaystyle\int_0^xf(t)\mathrm{d}t$ 是偶函数.
当 $f(x)$ 为偶函数时，$F(-x)=\displaystyle-\int_0^xf(u)\mathrm{d}u=-F(x)$，故 $\displaystyle\int_0^xf(t)\mathrm{d}t$ 是奇函数.`,
      exp: String.raw`从$F(-x)$出发，换元把上限变回$x$。微分自带一个负号，另一个符号取决于$f$。`,
      rubric: [
        {text: String.raw`写出反向上限换元后的积分`, score: 4},
        {text: String.raw`奇函数的两个负号相消`, score: 2},
        {text: String.raw`偶函数保留负号`, score: 2}
      ]
    },
    {
      id: 'ch5-3-q7',
      point: ['第5章 定积分', '微积分基本公式与定积分计算'],
      type: 'calc',
      score: 10,
      q: String.raw`计算下列定积分：
(1)$\displaystyle\int_0^1 x\mathrm{e}^{-x}\mathrm{d}x$；　（2）$\displaystyle\int_1^{\mathrm{e}}x\ln x\mathrm{d}x$；
(3)$\displaystyle\int_0^{\frac{2\pi}{\omega}}t\sin\omega t\mathrm{d}t$（$\omega$ 为常数）；　（4）$\displaystyle\int_{\frac{\pi}{4}}^{\frac{\pi}{3}}\frac{x}{\sin^2 x}\mathrm{d}x$；
(5)$\displaystyle\int_1^4\frac{\ln x}{\sqrt{x}}\mathrm{d}x$；　（6）$\displaystyle\int_0^1x\arctan x\mathrm{d}x$；
(7)$\displaystyle\int_0^{\frac{\pi}{2}}\mathrm{e}^{2x}\cos x\mathrm{d}x$；　（8）$\displaystyle\int_1^2 x\log_2 x\mathrm{d}x$；
(9)$\displaystyle\int_0^\pi(x\sin x)^2\mathrm{d}x$；　（10）$\displaystyle\int_1^{\mathrm{e}}\sin(\ln x)\mathrm{d}x$；
(11)$\displaystyle\int_{\frac{1}{\mathrm{e}}}^{\mathrm{e}}|\ln x|\mathrm{d}x$；　（12）$\displaystyle\int_0^1(1-x^2)^{\frac{m}{2}}\mathrm{d}x\ (m\in\mathbf{N}_+)$；
(13)$J_m=\displaystyle\int_0^\pi x\sin^m x\mathrm{d}x\ (m\in\mathbf{N}_+)$.`,
      ans: String.raw`(1)让$x$求导，得$[-xe^{-x}]_0^1+\int_0^1e^{-x}\,dx=1-2/e$。
(2)对$\ln x$求导能约掉一个$x$，得$[\frac{x^2}2\ln x]_1^e-\frac12\int_1^ex\,dx=(e^2+1)/4$。
(3)先对$\sin\omega t$积分，得$[-\frac{t\cos\omega t}{\omega}+\frac{\sin\omega t}{\omega^2}]_0^{2\pi/\omega}=-2\pi/\omega^2$，其中$\omega\ne0$。
(4)用$d(-\cot x)=\csc^2x\,dx$，得$[-x\cot x+\ln\sin x]_{\pi/4}^{\pi/3}=\frac\pi4-\frac{\pi}{3\sqrt3}+\frac12\ln\frac32$。
(5)把$dx/\sqrt x$积成$2\sqrt x$，得$[2\sqrt x\ln x-4\sqrt x]_1^4=8\ln2-4$。
(6)把$x$积成$x^2/2$，得$[\frac{x^2}2\arctan x]_0^1-\frac12\int_0^1(1-\frac1{1+x^2})\,dx=\frac\pi4-\frac12$。
(7)记原积分为$I$。先积余弦，再积正弦，得$I=e^\pi-2\int_0^{\pi/2}e^{2x}\sin x\,dx=e^\pi-2(1+2I)$，故$I=(e^\pi-2)/5$。
(8)用$\log_2x=\ln x/\ln2$，得$\frac1{\ln2}[\frac{x^2}2\ln x-\frac{x^2}4]_1^2=2-\frac3{4\ln2}$。
(9)降幂后得$\pi^3/6-\frac12\int_0^\pi x^2\cos2x\,dx$。分部积分两次，后一积分为$-\int_0^\pi x\sin2x\,dx=\pi/2$，故结果为$\pi^3/6-\pi/4$。
(10)令$u=\ln x$，得$\int_0^1e^u\sin u\,du$。两次分部积分后移项，得$[\frac12e^u(\sin u-\cos u)]_0^1=\frac{e(\sin1-\cos1)+1}2$。
(11)在$x=1$处分段，$-[x\ln x-x]_{1/e}^1+[x\ln x-x]_1^e=2-2/e$。
(12)令$x=\sin u$，多出一个$\cos u$，故结果为$A_{m+1}$，其中$A_k=\int_0^{\pi/2}\cos^ku\,du$。对$k\ge2$留一个$\cos u$积分，其余求导，得到$A_k=(k-1)(A_{k-2}-A_k)$。所以$A_k=\frac{k-1}kA_{k-2}$，从$A_0=\pi/2,A_1=1$即可算到任意次幂，即$A_{2r}=\frac{(2r-1)!!}{(2r)!!}\frac\pi2$，$A_{2r+1}=\frac{(2r)!!}{(2r+1)!!}$。
(13)令$u=\pi-x$，得$J_m=\int_0^\pi(\pi-u)\sin^mu\,du$。两式相加，$2J_m=\pi\int_0^\pi\sin^m x\,dx=2\pi A_m$，故$J_m=\pi A_m$，代入上问的奇偶公式即可。`,
      exp: String.raw`分部积分时，选求导后变简单的因子去求导。遇到指数乘三角函数，可以连续做两次，再把原积分移到左边。最后两问共用同一个降幂公式。`,
      rubric: [
        {text: String.raw`前三问的边界项`, score: 2},
        {text: String.raw`对数、反三角函数分部积分(4)至(6)`, score: 2},
        {text: String.raw`循环积分与降幂(7)至(10)`, score: 2},
        {text: String.raw`绝对值分段(11)`, score: 1},
        {text: String.raw`幂次递推与对称换元(12)(13)`, score: 3}
      ]
    }
  ]
};
