/* 高等数学第2章 习题2-3 高阶导数。（12题）。 */
export default {
  id: 'ch2-3',
  name: '习题2-3 高阶导数',
  questions: [
    {
      id: 'ch2-3-q1',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'calc',
      score: 10,
      q: String.raw`求下列函数的二阶导数：
(1) $y=2x^2+\ln x$；　(2) $y=\mathrm{e}^{2x-1}$；
(3) $y=x\cos x$；　(4) $y=\mathrm{e}^{-t}\sin t$；
(5) $y=\sqrt{a^2-x^2}$；　(6) $y=\ln(1-x^2)$；
(7) $y=\tan x$；　(8) $y=\dfrac{1}{x^3+1}$；
(9) $y=(1+x^2)\arctan x$；　(10) $y=\dfrac{\mathrm{e}^x}{x}$；
(11) $y=x\mathrm{e}^{x^2}$；　(12) $y=\ln(x+\sqrt{1+x^2})$.`,
      ans: String.raw`(1) $y'=4x+\dfrac{1}{x}, y''=4-\dfrac{1}{x^2}$.
(2) $y'=\mathrm{e}^{2x-1}\cdot2=2\mathrm{e}^{2x-1}, y''=2\mathrm{e}^{2x-1}\cdot2=4\mathrm{e}^{2x-1}$.
(3) $y'=\cos x+x(-\sin x)=\cos x-x\sin x$,
$$y''=-\sin x-\sin x-x\cos x=-2\sin x-x\cos x.$$
(4) $y'=\mathrm{e}^{-t}(-1)\sin t+\mathrm{e}^{-t}\cos t=\mathrm{e}^{-t}(\cos t-\sin t)$,
$$y''=\mathrm{e}^{-t}(-1)(\cos t-\sin t)+\mathrm{e}^{-t}(-\sin t-\cos t)$$
$$=\mathrm{e}^{-t}(-2\cos t)=-2\mathrm{e}^{-t}\cos t.$$
(5) $y'=\dfrac{-2x}{2\sqrt{a^2-x^2}}=-\dfrac{x}{\sqrt{a^2-x^2}}$,
$$y''=-\frac{\sqrt{a^2-x^2}-x\cdot\dfrac{(-2x)}{2\sqrt{a^2-x^2}}}{\left(\sqrt{a^2-x^2}\right)^2}=-\frac{a^2}{(a^2-x^2)^{3/2}}.$$
(6) $y'=\dfrac{1}{1-x^2}\cdot(-2x)=\dfrac{2x}{x^2-1}$,
$$y''=\frac{2(x^2-1)-2x\cdot(2x)}{(x^2-1)^2}=-\frac{2(1+x^2)}{(1-x^2)^2}.$$
(7) $y'=\sec^2 x, y''=2\sec^2 x\tan x$.
(8) $y'=\dfrac{-3x^2}{(x^3+1)^2}$,
$$y''=-\frac{3\left[2x(x^3+1)^2-x^2\cdot2(x^3+1)\cdot3x^2\right]}{(x^3+1)^4}=\frac{6x(2x^3-1)}{(x^3+1)^3}.$$
(9) $y'=2x\arctan x+(1+x^2)\cdot\dfrac{1}{1+x^2}=2x\arctan x+1$,
$$y''=2\arctan x+2x\frac{1}{1+x^2}=2\arctan x+\frac{2x}{1+x^2}.$$
(10) $y'=\dfrac{x\mathrm{e}^x-\mathrm{e}^x}{x^2}=\dfrac{(x-1)\mathrm{e}^x}{x^2}$,
$$y''=\frac{\left[\mathrm{e}^x+(x-1)\mathrm{e}^x\right]x^2-2x(x-1)\mathrm{e}^x}{x^4}=\frac{\mathrm{e}^x(x^2-2x+2)}{x^3}.$$
(11) $y'=\mathrm{e}^{x^2}+x\mathrm{e}^{x^2}\cdot2x=(1+2x^2)\mathrm{e}^{x^2}$,
$$y''=4x\mathrm{e}^{x^2}+(1+2x^2)\mathrm{e}^{x^2}\cdot2x=2x(3+2x^2)\mathrm{e}^{x^2}.$$
(12) $y'=\dfrac{1}{x+\sqrt{1+x^2}}\left(1+\dfrac{2x}{2\sqrt{1+x^2}}\right)=\dfrac{1}{\sqrt{1+x^2}}$,
$$y''=-\frac{\dfrac{2x}{2\sqrt{1+x^2}}}{\left(\sqrt{1+x^2}\right)^2}=-\frac{x}{\sqrt{(1+x^2)^3}}.$$`,
      exp: String.raw`先把一阶导数化简，再求第二次。(4)提出$e^{-t}$后看哪些项会抵消。(9)的$1+x^2$能和反正切的导数约掉。(12)留意真数的导数里也有这个真数。`,
      rubric: [
        {text: String.raw`(1)到(3)幂、指数及$x\cos x$的二阶导数`, score: 2},
        {text: String.raw`(4)到(6)指数积、圆弧和对数的二阶导数`, score: 2},
        {text: String.raw`(7)(8)正割平方与分式再求导`, score: 2},
        {text: String.raw`(9)(10)化简一阶导数后正确求导`, score: 2},
        {text: String.raw`(11)(12)指数和根式里的复合求导`, score: 2}
      ]
    },
    {
      id: 'ch2-3-q2',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'calc',
      score: 6,
      q: String.raw`设 $f(x)=(x+10)^6$，求 $f'''(2)$.`,
      ans: String.raw`$f'(x)=6(x+10)^5, f''(x)=30(x+10)^4, f'''(x)=120(x+10)^3$,
$$f'''(2)=120\times12^3=207\ 360.$$`,
      exp: String.raw`把$x+10$当整体，它的导数是1。三次求导后要保留多少次幂？`,
      rubric: [
        {text: String.raw`系数连乘$6\times5\times4$`, score: 3},
        {text: String.raw`保留三次幂，代入$x=2$`, score: 3}
      ]
    },
    {
      id: 'ch2-3-q3',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'calc',
      score: 10,
      q: String.raw`设 $f''(x)$ 存在，求下列函数的二阶导数 $\dfrac{\mathrm{d}^2y}{\mathrm{d}x^2}$：
(1) $y=f(x^2)$；　(2) $y=\ln[f(x)]$.`,
      ans: String.raw`(1) $y'=f'(x^2)\cdot2x=2xf'(x^2)$,
$$y''=2f'(x^2)+2xf''(x^2)\cdot2x$$
$$=2f'(x^2)+4x^2f''(x^2).$$
(2) $y'=\dfrac{f'(x)}{f(x)}, y''=\dfrac{f''(x)f(x)-f'^2(x)}{f^2(x)}$.`,
      exp: String.raw`(1)求过一次后多了一个$2x$，下次求导别把它当成常数。(2)先写成$f'/f$再按商求导。`,
      rubric: [
        {text: String.raw`(1)链式法则得到一阶导数`, score: 2},
        {text: String.raw`(1)对两个因子分别求导`, score: 3},
        {text: String.raw`(2)对数求导得到商`, score: 2},
        {text: String.raw`(2)分子含$f''f-(f')^2$，分母为$f^2$`, score: 3}
      ]
    },
    {
      id: 'ch2-3-q4',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'calc',
      score: 10,
      q: String.raw`试从 $\dfrac{\mathrm{d}x}{\mathrm{d}y}=\dfrac{1}{y'}$ 导出：
(1) $\dfrac{\mathrm{d}^2x}{\mathrm{d}y^2}=\dfrac{-y''}{(y')^3}$；　(2) $\dfrac{\mathrm{d}^3x}{\mathrm{d}y^3}=\dfrac{3(y'')^2-y'y'''}{(y')^5}$.`,
      ans: String.raw`在$y'\ne0$处，对$x$的函数$F$有$\frac{dF}{dy}=\frac1{y'}\frac{dF}{dx}$。这一步把两种自变量接起来。
(1)令$F=(y')^{-1}$，得$\frac{d^2x}{dy^2}=\frac1{y'}[-y''(y')^{-2}]=-\frac{y''}{(y')^3}$。
(2)再用一次，先把$-y''(y')^{-3}$当成两个因子的积，$$\frac{d^3x}{dy^3}=\frac1{y'}\left[-\frac{y'''}{(y')^3}+\frac{3(y'')^2}{(y')^4}\right]=\frac{3(y'')^2-y'y'''}{(y')^5}.$$`,
      exp: String.raw`$y'$、$y''$都是$x$的函数，题目却要对$y$求导。每次求导先对$x$求，再乘$dx/dy$，看看分母的幂次怎么变。`,
      rubric: [
        {text: String.raw`说明每次对$y$求导都要乘$1/y'$`, score: 3},
        {text: String.raw`得到二阶导数和三次方分母`, score: 3},
        {text: String.raw`对二阶导数里的积求导并正确通分`, score: 4}
      ]
    },
    {
      id: 'ch2-3-q5',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'calc',
      score: 8,
      q: String.raw`已知物体的运动规律为 $s=A\sin\omega t$（$A,\omega$ 是常数），求物体运动的加速度，并验证：
$$\frac{\mathrm{d}^2s}{\mathrm{d}t^2}+\omega^2 s=0.$$`,
      ans: String.raw`$\dfrac{\mathrm{d}s}{\mathrm{d}t}=A\cos\omega t\cdot\omega=A\omega\cos\omega t,\quad\dfrac{\mathrm{d}^2s}{\mathrm{d}t^2}=-A\omega^2\sin\omega t$,
故
$$\frac{\mathrm{d}^2s}{\mathrm{d}t^2}+\omega^2s=-A\omega^2\sin\omega t+\omega^2A\sin\omega t=0.$$`,
      exp: String.raw`位移对时间求两次导数得到加速度。每次都要乘一次角频率，第二次三角函数又回到了正弦。`,
      rubric: [
        {text: String.raw`速度含一个$\omega$`, score: 2},
        {text: String.raw`加速度含$-\omega^2$`, score: 3},
        {text: String.raw`认出原位移$s$，代回等式`, score: 3}
      ]
    },
    {
      id: 'ch2-3-q6',
      point: ['第2章 导数与微分', '隐函数与参数方程求导'],
      type: 'calc',
      score: 8,
      q: String.raw`密度大的陨星进入大气层时，当它离地心为 $s\ \mathrm{km}$ 时的速度与 $\sqrt{s}$ 成反比。试证陨星的加速度与 $s^2$ 成反比。`,
      ans: String.raw`取远离地心为正方向。陨星下落，令$ds/dt=-k/\sqrt s$，其中$k>0$。速度随$s$变化，$s$又随时间变化，因此$$a=\frac{dv}{ds}\frac{ds}{dt}=\frac{k}{2s^{3/2}}\left(-\frac{k}{\sqrt s}\right)=-\frac{k^2}{2s^2}.$$负号说明加速度朝向地心，大小与$s^2$成反比。`,
      exp: String.raw`题目写的是速度与位置的关系，加速度却是速度对时间的导数。把$s$看作$t$的函数，用链式法则补上$ds/dt$。`,
      rubric: [
        {text: String.raw`写出速度与距离的关系`, score: 2},
        {text: String.raw`把对时间求导转为对距离求导再乘速度`, score: 3},
        {text: String.raw`合并幂次并解释方向`, score: 3}
      ]
    },
    {
      id: 'ch2-3-q7',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'calc',
      score: 8,
      q: String.raw`假设质点沿 $x$ 轴运动的速度为 $\dfrac{\mathrm{d}x}{\mathrm{d}t}=f(x)$，试求质点运动的加速度。`,
      ans: String.raw`把依赖关系写全，$v(t)=f(x(t))$。$f'(x)$表示每移动单位距离速度怎样变，乘上每单位时间移动的距离才是加速度。所以$$a(t)=f'(x(t))x'(t)=f'(x(t))f(x(t)).$$`,
      exp: String.raw`如果位置没有随时间变化，哪怕$f'(x)$很大，速度也不会随时间变化。想想$f'(x)$还得乘什么。`,
      rubric: [
        {text: String.raw`认出速度是时间的复合函数`, score: 3},
        {text: String.raw`求导时乘$x'(t)$`, score: 3},
        {text: String.raw`用已知关系消去$x'(t)$`, score: 2}
      ]
    },
    {
      id: 'ch2-3-q8',
      point: ['第2章 导数与微分', '微分与近似计算'],
      type: 'calc',
      score: 8,
      q: String.raw`验证函数 $y=C_1\mathrm{e}^{\lambda x}+C_2\mathrm{e}^{-\lambda x}$（$\lambda,C_1,C_2$ 是常数）满足关系式
$$y''-\lambda^2 y=0.$$`,
      ans: String.raw`$y'=C_1\lambda\mathrm{e}^{\lambda x}-C_2\lambda\mathrm{e}^{-\lambda x}, y''=C_1\lambda^2\mathrm{e}^{\lambda x}+C_2\lambda^2\mathrm{e}^{-\lambda x}$,
故
$$y''-\lambda^2y=C_1\lambda^2\mathrm{e}^{\lambda x}+C_2\lambda^2\mathrm{e}^{-\lambda x}-\lambda^2\left(C_1\mathrm{e}^{\lambda x}+C_2\mathrm{e}^{-\lambda x}\right)=0.$$`,
      exp: String.raw`单独看$e^{kx}$，求两次导数后乘数为$k^2$。比较$k=\lambda$和$k=-\lambda$的结果。`,
      rubric: [
        {text: String.raw`一阶导数中第二项的符号`, score: 3},
        {text: String.raw`二阶导数的两个乘数均为$\lambda^2$`, score: 3},
        {text: String.raw`提取公因子还原$y$`, score: 2}
      ]
    },
    {
      id: 'ch2-3-q9',
      point: ['第2章 导数与微分', '微分与近似计算'],
      type: 'calc',
      score: 6,
      q: String.raw`验证函数 $y=\mathrm{e}^x\sin x$ 满足关系式
$$y''-2y'+2y=0.$$`,
      ans: String.raw`$y'=\mathrm{e}^x\sin x+\mathrm{e}^x\cos x=\mathrm{e}^x(\sin x+\cos x)$,
$$y''=\mathrm{e}^x(\sin x+\cos x)+\mathrm{e}^x(\cos x-\sin x)=2\mathrm{e}^x\cos x,$$
故
$$y''-2y'+2y=2\mathrm{e}^x\cos x-2\mathrm{e}^x(\sin x+\cos x)+2\mathrm{e}^x\sin x=0.$$`,
      exp: String.raw`每次求导都把$e^x$提出。第二次求导后，括号里的两个正弦项会相消。`,
      rubric: [
        {text: String.raw`写出一阶导数中的正弦与余弦`, score: 2},
        {text: String.raw`得到二阶导数$2e^x\cos x$`, score: 2},
        {text: String.raw`代入后两类三角项各自抵消`, score: 2}
      ]
    },
    {
      id: 'ch2-3-q10',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'calc',
      score: 10,
      q: String.raw`求下列函数所指定的阶的导数：
(1) $y=\mathrm{e}^x\cos x$，求 $y^{(4)}$；　(2) $y=x^2\sin 2x$，求 $y^{(50)}$.`,
      ans: String.raw`(1)令$u=e^x\cos x$，则$u'=e^x(\cos x-\sin x)$，$u''=-2e^x\sin x$。同样求出$(e^x\sin x)''=2e^x\cos x$，故$u^{(4)}=-4e^x\cos x$。
(2)令$v=\sin 2x$，它每求一次导数就乘2，相位增加$\pi/2$。因$(x^2)'''=0$，50次求导只需考虑有0、1、2次落在$x^2$上，得$$y^{(50)}=x^2v^{(50)}+50(2x)v^{(49)}+\binom{50}{2}2v^{(48)}.$$48是4的倍数，所以后三个阶数对应的三角部分依次是$-\sin 2x,\cos 2x,\sin 2x$。提出$2^{50}$得$$y^{(50)}=2^{50}\left[\left(\frac{1225}2-x^2\right)\sin 2x+50x\cos 2x\right].$$`,
      exp: String.raw`(1)先求两阶，看看再求两阶会怎样。(2)求50阶时，$x^2$最多只能被求导两次，莱布尼茨公式实际只剩三项。`,
      rubric: [
        {text: String.raw`(1)两次二阶求导或正确展开四阶导数`, score: 4},
        {text: String.raw`(2)保留三项及对应的组合数`, score: 3},
        {text: String.raw`(2)确定三角函数符号和2的幂次`, score: 3}
      ]
    },
    {
      id: 'ch2-3-q11',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'calc',
      score: 10,
      q: String.raw`求下列函数的 $n$ 阶导数的一般表达式：
(1) $y=x^n+a_1x^{n-1}+a_2x^{n-2}+\cdots+a_{n-1}x+a_n$（$a_1,a_2,\cdots,a_n$ 都是常数）；
(2) $y=\sin^2 x$；　(3) $y=x\ln x$；　(4) $y=x\mathrm{e}^x$.`,
      ans: String.raw`(1)每求一次导数次数就降一。次数小于$n$的项全部消失，$x^n$的第$n$阶导数等于$n!$。
(2)由$\sin^2x=(1-\cos 2x)/2$，每次求导把角度增加$\pi/2$，系数乘2。因此$n\ge1$时$y^{(n)}=-2^{n-1}\cos(2x+n\pi/2)$。
(3)先算$y'=\ln x+1$，$y''=1/x$。对$x^{-1}$再求$n-2$次，得$y^{(n)}=(-1)^{n-2}(n-2)!/x^{n-1}$，适用于$n\ge2$。
(4)若所有求导都落在$e^x$上，得到$xe^x$。若有一次落在$x$上，有$n$种选法，各得$e^x$。更多次对$x$求导都为零，所以$y^{(n)}=(x+n)e^x$。`,
      exp: String.raw`(1)先判断低次项在第几次求导后消失。(2)用余弦倍角降幂。(3)从二阶导数开始找规律。(4)让$x$只被求导一次，数一数这种分法有几种。`,
      rubric: [
        {text: String.raw`(1)说明只剩最高次项的贡献`, score: 2},
        {text: String.raw`(2)降幂后相位和系数正确`, score: 2},
        {text: String.raw`(3)区分一阶与$n\ge2$并给出阶乘`, score: 3},
        {text: String.raw`(4)解释系数$n$的来源`, score: 3}
      ]
    },
    {
      id: 'ch2-3-q12',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'calc',
      score: 8,
      q: String.raw`求函数 $f(x)=x^2\ln(1+x)$ 在 $x=0$ 处的 $n$ 阶导数 $f^{(n)}(0)$（$n\geqslant3$）.`,
      ans: String.raw`设$u=\ln(1+x)$。在0处，$x^2$及其一阶导数都是0，三阶及以上导数也都是0，只有二阶导数为2。因此$n$次求导中，恰有两次要落在$x^2$上，这两次有$\binom n2$种选法。于是$$f^{(n)}(0)=\binom n2\,2u^{(n-2)}(0).$$由$u'=1/(1+x)$可得$u^{(k)}(0)=(-1)^{k-1}(k-1)!$。取$k=n-2\ge1$，得$$f^{(n)}(0)=n(n-1)(-1)^{n-3}(n-3)!=\frac{(-1)^{n-3}n!}{n-2}.$$例如$n=3$时为6，与首项$x^3$相符。`,
      exp: String.raw`只求零点的值，可以先筛掉含$x$的项。想一想，$x^2$要被求导几次，代入0才恰好不消失？`,
      rubric: [
        {text: String.raw`说明只剩对$x^2$求两次导数的项`, score: 3},
        {text: String.raw`计入$\binom n2$和二阶导数2`, score: 2},
        {text: String.raw`求对数在零点的$n-2$阶导数并化简`, score: 3}
      ]
    }
  ]
};
