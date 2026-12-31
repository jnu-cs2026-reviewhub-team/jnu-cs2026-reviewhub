/* 高等数学第5章 总习题五。（18题）。 */
export default {
  id: 'ch5-6',
  name: '总习题五',
  questions: [
    {
      id: 'ch5-6-q1',
      point: ['第5章 定积分', '定积分概念与性质'],
      type: 'calc',
      score: 10,
      q: String.raw`填空：
(1)函数 $f(x)$ 在 $[a,b]$ 上有界是 $f(x)$ 在 $[a,b]$ 上可积的______条件，而 $f(x)$ 在 $[a,b]$ 上连续是 $f(x)$ 在 $[a,b]$ 上可积的______条件；
(2)对 $[a,+\infty)$ 上非负、连续的函数 $f(x)$，它的变上限积分 $\displaystyle\int_a^xf(t)\mathrm{d}t$ 在 $[a,+\infty)$ 上有界是反常积分 $\displaystyle\int_a^{+\infty}f(x)\mathrm{d}x$ 收敛的______条件；
*（3）绝对收敛的反常积分 $\displaystyle\int_a^{+\infty}f(x)\mathrm{d}x$ 一定______；
(4)函数 $f(x)$ 在 $[a,b]$ 上有定义且 $|f(x)|$ 在 $[a,b]$ 上可积，此时积分 $\displaystyle\int_a^bf(x)\mathrm{d}x$ ______存在.
(5)设函数 $f(x)$ 连续，则 $\dfrac{\mathrm{d}}{\mathrm{d}x}\displaystyle\int_0^xtf(t^2-x^2)\mathrm{d}t=$______.`,
      ans: String.raw`(1)有界是必要条件，连续是充分条件。有界的狄利克雷函数不可积，而只有一个跳跃点的阶梯函数可积。
(2)充要条件。非负性使变上限积分单调不减，单调函数有上界就有有限极限，反过来也成立。
(3)收敛。任意一段尾积分的绝对值不超过同一段$|f|$的积分，后者可任意小。
(4)不一定。取有理点上$f=1$，无理点上$f=-1$，则$|f|\equiv1$可积，但每个小区间上$f$的上下确界相差$2$，上下和之差始终为$2(b-a)$。
(5)令$u=t^2-x^2$，则$t\,dt=du/2$，原积分为$\frac12\int_{-x^2}^0f(u)\,du$。求导时下限带一个负号，得$-\frac12f(-x^2)(-2x)=xf(-x^2)$。`,
      exp: String.raw`先分清区间有限时的黎曼可积和反常积分的收敛。第(4)问想想取绝对值抹掉了什么信息。第(5)问的$f$只保证连续，先换元消掉被积函数里的$x$。`,
      rubric: [
        {text: String.raw`必要与充分的方向`, score: 2},
        {text: String.raw`单调有界判收敛`, score: 2},
        {text: String.raw`绝对收敛的含义`, score: 1},
        {text: String.raw`给出绝对值可积的反例`, score: 2},
        {text: String.raw`换元后对下限求导`, score: 3}
      ]
    },
    {
      id: 'ch5-6-q2',
      point: ['第5章 定积分', '定积分概念与性质'],
      type: 'calc',
      score: 10,
      q: String.raw`以下两题中给出了四个结论，从中选出一个正确的结论：
(1)设 $I=\displaystyle\int_0^1\frac{x^4}{\sqrt{1+x}}\mathrm{d}x$，则估计 $I$ 值的大致范围为（　　）；
(A) $0\leqslant I\leqslant\dfrac{\sqrt{2}}{10}$　　　(B) $\dfrac{\sqrt{2}}{10}\leqslant I\leqslant\dfrac{1}{5}$
(C) $\dfrac{1}{5}<I<1$　　　(D) $I\geqslant1$
(2)设 $F(x)$ 是连续函数 $f(x)$ 的一个原函数，则必有（　　）.
(A) $F(x)$ 是偶函数 $\Longleftrightarrow$ $f(x)$ 是奇函数
(B) $F(x)$ 是奇函数 $\Longleftrightarrow$ $f(x)$ 是偶函数
(C) $F(x)$ 是周期函数 $\Longleftrightarrow$ $f(x)$ 是周期函数
(D) $F(x)$ 是单调函数 $\Longleftrightarrow$ $f(x)$ 是单调函数`,
      ans: String.raw`(1)选B。在$0<x<1$上有$x^4/\sqrt2<x^4/\sqrt{1+x}<x^4$，积分后得到$\sqrt2/10<I<1/5$。
(2)选A。若$F$偶，对$F(-x)=F(x)$求导得$-f(-x)=f(x)$。反过来，若$f$奇，则$F(x)-F(0)=\int_0^xf(t)\,dt$是偶函数，加回常数仍然是偶函数。B中$f=1$有原函数$x+1$，它不是奇函数。C中$f=1+\cos x$的原函数$x+\sin x$每过一个周期增加$2\pi$。D中$f=2x$递增，但$x^2$先减后增。`,
      exp: String.raw`估值时只放缩分母，保留容易积分的$x^4$。判断原函数性质时，别忘了原函数还能加任意常数。`,
      rubric: [
        {text: String.raw`保留四次幂估出上下界`, score: 4},
        {text: String.raw`证明奇偶关系的两个方向`, score: 3},
        {text: String.raw`用常数项、周期增量和单调性排除其余选项`, score: 3}
      ]
    },
    {
      id: 'ch5-6-q3',
      point: ['第5章 定积分', '定积分概念与性质'],
      type: 'calc',
      score: 10,
      q: String.raw`回答下列问题：
(1)设函数 $f(x)$ 及 $g(x)$ 在区间 $[a,b]$ 上连续，且 $f(x)\geqslant g(x)$，则 $\displaystyle\int_a^b[f(x)-g(x)]\mathrm{d}x$ 在几何上表示什么？
(2)设函数 $f(x)$ 在区间 $[a,b]$ 上连续，且 $f(x)\geqslant0$，则 $\displaystyle\int_a^b\pi f^2(x)\mathrm{d}x$ 在几何上表示什么？
(3)如果在时刻 $t$ 以 $\varphi(t)$ 的流量（单位时间内流过的流体的体积或质量）向一水池注水，那么 $\displaystyle\int_{t_1}^{t_2}\varphi(t)\mathrm{d}t$ 表示什么？
(4)如果某国人口增长的速率为 $u(t)$，那么 $\displaystyle\int_{T_1}^{T_2}u(t)\mathrm{d}t$ 表示什么？
(5)如果一公司经营某种产品的边际利润函数为 $P'(x)$，那么 $\displaystyle\int_{1000}^{2000}P'(x)\mathrm{d}x$ 表示什么？`,
      ans: String.raw`(1)竖条的高是$f(x)-g(x)$，宽是$dx$。把它们相加得到$x=a$到$x=b$间两曲线所夹的面积。
(2)绕$x$轴转一周，截面是半径$f(x)$的圆盘，面积为$\pi f^2(x)$，沿$x$轴累加得到旋转体体积。
(3)在短时间$dt$里注入约$\varphi(t)\,dt$，积分是$t_1$到$t_2$的总注水量，按流量单位计体积或质量。
(4)若人口为$N(t)$，则$u=N'$，积分给出$N(T_2)-N(T_1)$，即净增人口，下降时可为负。
(5)由牛顿莱布尼茨公式得$P(2000)-P(1000)$，即经营量从1000增加到2000时利润的变化量。`,
      exp: String.raw`想象只截取很窄的一小段。函数值乘这段宽度后，单位变成面积、体积、人数还是钱？`,
      rubric: [
        {text: String.raw`竖条面积`, score: 2},
        {text: String.raw`圆盘体积`, score: 2},
        {text: String.raw`流量累加`, score: 2},
        {text: String.raw`人口净变化`, score: 2},
        {text: String.raw`利润差的起止数量`, score: 2}
      ]
    },
    {
      id: 'ch5-6-q4',
      point: ['第5章 定积分', '定积分概念与性质'],
      type: 'calc',
      score: 10,
      q: String.raw`利用定积分的定义计算下列极限：
(1)$\lim\limits_{n\to\infty}\dfrac{1}{n}\displaystyle\sum\limits_{i=1}^n\sqrt{1+\dfrac{i}{n}}$；　（2）$\lim\limits_{n\to\infty}\dfrac{1^p+2^p+\cdots+n^p}{n^{p+1}}\ (p>0)$.`,
      ans: String.raw`(1) $\displaystyle\lim_{n\to\infty}\frac1n\sum_{i=1}^n\sqrt{1+\frac{i}{n}}=\int_0^1\sqrt{1+x}\mathrm{d}x=\left[\frac23(1+x)^{\frac32}\right]_0^1=\frac23(2\sqrt2-1).$
(2) $\displaystyle\lim_{n\to\infty}\frac{1^p+2^p+\ldots+n^p}{n^{p+1}}=\lim_{n\to\infty}\frac1n\sum_{i=1}^n\left(\frac{i}{n}\right)^p=\int_0^1x^p\mathrm{d}x=\frac{1}{p+1}.$`,
      exp: String.raw`两式都能用$[0,1]$上的等分。先从和式中提出宽度$1/n$，再看剩下的$i/n$代进了什么函数。`,
      rubric: [
        {text: String.raw`识别平方根函数的右端点和并积分`, score: 5},
        {text: String.raw`分配分母的幂次得到幂函数积分`, score: 5}
      ]
    },
    {
      id: 'ch5-6-q5',
      point: ['第5章 定积分', '微积分基本公式与定积分计算'],
      type: 'calc',
      score: 10,
      q: String.raw`求下列极限：
(1)$\lim\limits_{x\to a}\dfrac{x}{x-a}\displaystyle\int_a^xf(t)\mathrm{d}t$，其中 $f(x)$ 连续；　（2）$\lim\limits_{x\to+\infty}\dfrac{\displaystyle\int_0^x(\arctan t)^2\mathrm{d}t}{\sqrt{x^2+1}}$.`,
      ans: String.raw`(1)由积分中值定理，$\frac1{x-a}\int_a^xf(t)\,dt=f(\xi)$，其中$\xi$在$a$与$x$之间。$x\to a$时$\xi\to a$，由连续性得原极限$af(a)$。
(2)当$t\ge1$，$(\arctan t)^2\ge\pi^2/16$，故分子至少按$(x-1)\pi^2/16$增长，原式为$\infty/\infty$型。分子分母分别求导，得$\lim_{x\to\infty}(\arctan x)^2\frac{\sqrt{x^2+1}}x=\pi^2/4$。`,
      exp: String.raw`第(1)问先把外面的$x$留着，剩下的是短区间上的平均值。第(2)问用洛必达法则前，先在$t\ge1$上给分子找一个下界。`,
      rubric: [
        {text: String.raw`平均值和连续性`, score: 4},
        {text: String.raw`说明无穷比无穷`, score: 3},
        {text: String.raw`变上限求导取极限`, score: 3}
      ]
    },
    {
      id: 'ch5-6-q6',
      point: ['第5章 定积分', '微积分基本公式与定积分计算'],
      type: 'calc',
      score: 10,
      q: String.raw`下列计算是否正确，试说明理由：
(1)$\displaystyle\int_{-1}^1\frac{\mathrm{d}x}{1+x^2}=-\int_{-1}^1\frac{\mathrm{d}\left(\frac{1}{x}\right)}{1+\left(\frac{1}{x}\right)^2}=\left[-\arctan\frac{1}{x}\right]_{-1}^1=-\frac{\pi}{2}$；
(2)因为 $\displaystyle\int_{-1}^1\frac{\mathrm{d}x}{x^2+x+1}\xlongequal{x=\frac{1}{t}}-\int_{-1}^1\frac{\mathrm{d}t}{t^2+t+1}$，所以
$$\int_{-1}^1\frac{\mathrm{d}x}{x^2+x+1}=0;$$
(3)$\displaystyle\int_{-\infty}^{+\infty}\frac{x}{1+x^2}\mathrm{d}x=\lim\limits_{A\to+\infty}\int_{-A}^A\frac{x}{1+x^2}\mathrm{d}x=0$.`,
      ans: String.raw`(1)错误。$-\arctan(1/x)$在零点两侧的极限分别为$\pi/2$和$-\pi/2$，不能跨过跳跃点直接代上下限。用处处连续的原函数得$[\arctan x]_{-1}^1=\pi/2$。
(2)错误。$x=1/t$把$[-1,0)$和$(0,1]$分别送到$(-\infty,-1]$和$[1,\infty)$，新积分的区间已变。配方得原积分为$\frac2{\sqrt3}[\arctan\frac{2x+1}{\sqrt3}]_{-1}^1=\pi/\sqrt3$。
(3)错误。$\int_0^A\frac{x}{1+x^2}\,dx=\frac12\ln(1+A^2)\to+\infty$，右半边已发散。对称截取所得的$0$只是柯西主值，原反常积分发散。`,
      exp: String.raw`先看被积函数的正负。前两问的倒数换元把靠近零的点送去了哪里？第三问分别让左右端点趋向无穷，结果还会抵消吗？`,
      rubric: [
        {text: String.raw`指出原函数在零点跳跃`, score: 3},
        {text: String.raw`确定倒数换元后两段区间`, score: 3},
        {text: String.raw`区分主值与反常积分`, score: 4}
      ]
    },
    {
      id: 'ch5-6-q7',
      point: ['第5章 定积分', '定积分概念与性质'],
      type: 'calc',
      score: 8,
      q: String.raw`设 $x>0$，证明：
$$\int_0^x\frac{1}{1+t^2}\mathrm{d}t+\int_0^{\frac{1}{x}}\frac{1}{1+t^2}\mathrm{d}t=\frac{\pi}{2}.$$`,
      ans: String.raw`记 $f(x)=\displaystyle\int_0^x\frac{1}{1+t^2}\mathrm{d}t+\int_0^{\frac1x}\frac{1}{1+t^2}\mathrm{d}t$，则当 $x>0$ 时，有
$$f'(x)=\frac{1}{1+x^2}+\frac{1}{1+\frac{1}{x^2}}\cdot\left(-\frac{1}{x^2}\right)=0,$$
由拉格朗日中值定理的推论，得
$$f(x)\equiv C\quad(x>0).$$
而 $f(1)=\displaystyle\int_0^1\frac{1}{1+t^2}\mathrm{d}t+\int_0^1\frac{1}{1+t^2}\mathrm{d}t=\frac{\pi}{2}$，故 $C=\dfrac{\pi}{2}$，从而结论成立.`,
      exp: String.raw`把两个积分的和看成$x$的函数。上限互为倒数，求导后看两项能否抵消，再选两个上限相同的点定常数。`,
      rubric: [
        {text: String.raw`上限求导后相消并判为常数`, score: 5},
        {text: String.raw`代入$x=1$确定常数`, score: 3}
      ]
    },
    {
      id: 'ch5-6-q8',
      point: ['第5章 定积分', '定积分概念与性质'],
      type: 'calc',
      score: 8,
      q: String.raw`设 $p>0$，证明：
$$\frac{p}{p+1}<\int_0^1\frac{\mathrm{d}x}{1+x^p}<1.$$`,
      ans: String.raw`由于当 $p>0,0<x<1$ 时，$0<\dfrac{1}{1+x^p}<1$，因此有 $\displaystyle\int_0^1\frac{\mathrm{d}x}{1+x^p}<1$. 又
$$1-\int_0^1\frac{\mathrm{d}x}{1+x^p}=\int_0^1\frac{x^p\mathrm{d}x}{1+x^p}<\int_0^1x^p\mathrm{d}x=\frac{1}{1+p},$$
故有 $\displaystyle\int_0^1\frac{\mathrm{d}x}{1+x^p}>\frac{p}{1+p}$，原题得证.`,
      exp: String.raw`上界直接看分母。下界$p/(p+1)$很像$1-\int_0^1x^p\,dx$，所以先估计原积分和$1$的差。`,
      rubric: [
        {text: String.raw`严格上界`, score: 3},
        {text: String.raw`用幂函数控制与上界的差`, score: 3},
        {text: String.raw`积分得到严格下界`, score: 2}
      ]
    },
    {
      id: 'ch5-6-q9',
      point: ['第5章 定积分', '定积分概念与性质'],
      type: 'calc',
      score: 10,
      q: String.raw`设 $f(x),g(x)$ 在区间 $[a,b]$ 上均连续，证明：
(1)$\left(\displaystyle\int_a^bf(x)g(x)\mathrm{d}x\right)^2\leqslant\displaystyle\int_a^bf^2(x)\mathrm{d}x\cdot\int_a^bg^2(x)\mathrm{d}x$（柯西—施瓦茨不等式）；
(2)$\left(\displaystyle\int_a^b[f(x)+g(x)]^2\mathrm{d}x\right)^{\frac{1}{2}}\leqslant\left(\displaystyle\int_a^bf^2(x)\mathrm{d}x\right)^{\frac{1}{2}}+\left(\displaystyle\int_a^bg^2(x)\mathrm{d}x\right)^{\frac{1}{2}}$（闵可夫斯基不等式）.`,
      ans: String.raw`记$A=\int_a^bf^2\,dx$，$B=\int_a^bg^2\,dx$，$C=\int_a^bfg\,dx$。
(1)对任意实数$t$，$\int_a^b(f-tg)^2\,dx=A-2tC+t^2B\ge0$。若$B>0$，取使右边最小的$t=C/B$，得$A-C^2/B\ge0$，即$C^2\le AB$。若$B=0$，由连续性知$g\equiv0$，故$C=0$，结论仍成立。
(2)展开左边的平方，得$\int_a^b(f+g)^2\,dx=A+2C+B$。由第(1)问$C\le\sqrt{AB}$，上式不超过$(\sqrt A+\sqrt B)^2$，两边非负，开方即得。`,
      exp: String.raw`三个积分分别是平方项、交叉项、平方项。给其中一个函数乘上任意实数再凑平方，就能把它们放进同一个关于参数的不等式里。`,
      rubric: [
        {text: String.raw`引入参数构造非负平方积分`, score: 3},
        {text: String.raw`求最小值并处理平方积分为零的情形`, score: 3},
        {text: String.raw`展开和的平方并估计交叉项`, score: 4}
      ]
    },
    {
      id: 'ch5-6-q10',
      point: ['第5章 定积分', '定积分概念与性质'],
      type: 'calc',
      score: 8,
      q: String.raw`设 $f(x)$ 在区间 $[a,b]$ 上连续，且 $f(x)>0$. 证明：
$$\int_a^bf(x)\mathrm{d}x\cdot\int_a^b\frac{\mathrm{d}x}{f(x)}\geqslant(b-a)^2.$$`,
      ans: String.raw`$f>0$使$\sqrt f$和$1/\sqrt f$都连续。对它们用柯西施瓦茨不等式，得$(b-a)^2=(\int_a^b\sqrt f\,\frac1{\sqrt f}\,dx)^2\le\int_a^bf\,dx\int_a^b\frac{dx}{f}$。等号要求两函数成比例，即$f$为正常数。`,
      exp: String.raw`把$b-a$写成常数$1$的积分。哪两个函数乘积为$1$，平方后又恰好是左边的两个被积函数？`,
      rubric: [
        {text: String.raw`选择互为倒数的平方根`, score: 3},
        {text: String.raw`应用积分形式的柯西不等式`, score: 3},
        {text: String.raw`化简为区间长度的平方`, score: 2}
      ]
    },
    {
      id: 'ch5-6-q11',
      point: ['第5章 定积分', '微积分基本公式与定积分计算'],
      type: 'calc',
      score: 10,
      q: String.raw`计算下列积分：
(1)$\displaystyle\int_0^{\frac{\pi}{2}}\frac{x+\sin x}{1+\cos x}\mathrm{d}x$；　（2）$\displaystyle\int_0^{\frac{\pi}{4}}\ln(1+\tan x)\mathrm{d}x$；
(3)$\displaystyle\int_0^a\frac{\mathrm{d}x}{x+\sqrt{a^2-x^2}}\ (a>0)$；　（4）$\displaystyle\int_0^{\frac{\pi}{2}}\sqrt{1-\sin 2x}\mathrm{d}x$；
(5)$\displaystyle\int_0^{\frac{\pi}{2}}\frac{\mathrm{d}x}{1+\cos^2x}$；　（6）$\displaystyle\int_0^\pi x\sqrt{\cos^2x-\cos^4x}\mathrm{d}x$；
(7)$\displaystyle\int_0^\pi x^2|\cos x|\mathrm{d}x$；　（8）$\displaystyle\int_0^{+\infty}\frac{\mathrm{d}x}{\mathrm{e}^{x+1}+\mathrm{e}^{3-x}}$；
(9)$\displaystyle\int_{\frac{1}{2}}^{\frac{3}{2}}\frac{\mathrm{d}x}{\sqrt{|x^2-x|}}$；　（10）$\displaystyle\int_0^x\max\{t^3,t^2,1\}\mathrm{d}t$.`,
      ans: String.raw`(1)注意$(\tan\frac x2)'=\frac1{1+\cos x}$，且$\frac{\sin x}{1+\cos x}=\tan\frac x2$。两项正好是乘积的导数，得$[x\tan\frac x2]_0^{\pi/2}=\pi/2$。
(2)记原积分为$I$。令$x=\pi/4-u$，则$1+\tan x=2/(1+\tan u)$，故$I=\frac\pi4\ln2-I$，得到$I=\frac\pi8\ln2$。
(3)令$x=a\sin u$，得$\int_0^{\pi/2}\frac{\cos u}{\sin u+\cos u}\,du$。用余角代换得到分子为$\sin u$的同值积分，两式相加为$\pi/2$，原值$\pi/4$。
(4)根号为$|\cos x-\sin x|$，在$\pi/4$两侧对称，得$2\int_0^{\pi/4}(\cos x-\sin x)\,dx=2(\sqrt2-1)$。
(5)令$t=\tan x$，有$\cos^2x=1/(1+t^2)$，因此得$\int_0^\infty\frac{dt}{2+t^2}=\pi/(2\sqrt2)$。
(6)根号为$|\cos x|\sin x$，关于$\pi/2$对称。用$x\mapsto\pi-x$后与原式相加，得$2I=\pi\int_0^\pi|\cos x|\sin x\,dx=\pi$，故$I=\pi/2$。
(7)两次分部积分得$x^2\cos x$的原函数$F(x)=(x^2-2)\sin x+2x\cos x$。余弦在$\pi/2$处变号，所以结果为$2F(\pi/2)-F(0)-F(\pi)=\pi^2/2+2\pi-4$。
(8)令$u=e^{x-1}$，分母为$e^2(u+1/u)$，$dx=du/u$，得$e^{-2}\int_{1/e}^\infty\frac{du}{1+u^2}=e^{-2}\arctan e$。
(9)令$u=2x-1$，在$u=1$处分段，得$\int_0^1\frac{du}{\sqrt{1-u^2}}+\int_1^2\frac{du}{\sqrt{u^2-1}}=[\arcsin u]_0^1+[\ln(u+\sqrt{u^2-1})]_1^2=\frac\pi2+\ln(2+\sqrt3)$。
(10)当$t<-1$时最大的是$t^2$，在$[-1,1]$上是$1$，当$t>1$时是$t^3$。上限为负时积分反向，例如$x<-1$时先从$0$走到$-1$，再加$\int_{-1}^x t^2\,dt$。因此结果为$$\begin{cases}x^3/3-2/3,&x<-1,\\ x,&-1\le x\le1,\\ x^4/4+3/4,&x>1.\end{cases}$$`,
      exp: String.raw`先看对称性。第(2)(3)(6)问把区间左右反过来再和原式相加。遇到根号、绝对值或最大值，要先标出表达式改变的分界点。`,
      rubric: [
        {text: String.raw`半角与对称换元(1)至(3)`, score: 2},
        {text: String.raw`根号绝对值与正切代换(4)至(6)`, score: 2},
        {text: String.raw`分部积分和指数代换(7)(8)`, score: 2},
        {text: String.raw`瑕点分段(9)`, score: 2},
        {text: String.raw`确定最大项与分段常数(10)`, score: 2}
      ]
    },
    {
      id: 'ch5-6-q12',
      point: ['第5章 定积分', '微积分基本公式与定积分计算'],
      type: 'calc',
      score: 8,
      q: String.raw`设 $f(x)$ 为连续函数，证明：
$$\int_0^xf(t)(x-t)\mathrm{d}t=\int_0^x\left(\int_0^tf(u)\mathrm{d}u\right)\mathrm{d}t.$$`,
      ans: String.raw`令$H(t)=\int_0^tf(u)\,du$，由连续性得$H'(t)=f(t)$。右边分部积分，$\int_0^xH(t)\,dt=[tH(t)]_0^x-\int_0^xtf(t)\,dt=x\int_0^xf(t)\,dt-\int_0^xtf(t)\,dt$。这里$x$对积分变量$t$是常数，合并便得到左边。`,
      exp: String.raw`右边嵌套了两次积分。先给内层起个名字，对它求导就只剩$f$，因此可以对外层做分部积分。`,
      rubric: [
        {text: String.raw`求出内层积分的导数`, score: 3},
        {text: String.raw`外层分部积分`, score: 3},
        {text: String.raw`合并得到权重$x-t$`, score: 2}
      ]
    },
    {
      id: 'ch5-6-q13',
      point: ['第5章 定积分', '微积分基本公式与定积分计算'],
      type: 'calc',
      score: 10,
      q: String.raw`设 $f(x)$ 在区间 $[a,b]$ 上连续，且 $f(x)>0$，
$$F(x)=\int_a^xf(t)\mathrm{d}t+\int_b^x\frac{\mathrm{d}t}{f(t)},\ x\in[a,b].$$
证明：
(1)$F'(x)\geqslant2$；
(2)方程 $F(x)=0$ 在区间 $(a,b)$ 内有且仅有一个根.`,
      ans: String.raw`(1)$F'(x)=f(x)+1/f(x)$。由于$f(x)>0$，有$F'(x)-2=(f(x)-1)^2/f(x)\ge0$。
(2)$F(a)=-\int_a^b1/f(t)\,dt<0$，$F(b)=\int_a^bf(t)\,dt>0$。连续性和端点异号保证开区间内至少一个零点。又因$F'\ge2$，$F$严格递增，至多有一个零点。`,
      exp: String.raw`两个下限不同，但求导都只取上限的值。两个下限的作用留到判断端点符号时再看。`,
      rubric: [
        {text: String.raw`求导并证明下界`, score: 4},
        {text: String.raw`端点异号保证存在`, score: 3},
        {text: String.raw`导数严格为正保证唯一`, score: 3}
      ]
    },
    {
      id: 'ch5-6-q14',
      point: ['第5章 定积分', '微积分基本公式与定积分计算'],
      type: 'calc',
      score: 8,
      q: String.raw`求 $\displaystyle\int_0^2f(x-1)\mathrm{d}x$，其中
$$f(x)=\begin{cases}
\dfrac{1}{1+\mathrm{e}^x},&x<0,\\[4pt]
\dfrac{1}{1+x},&x\geqslant0.
\end{cases}$$`,
      ans: String.raw`令$u=x-1$，原式为$\int_{-1}^0\frac{du}{1+e^u}+\int_0^1\frac{du}{1+u}$。第一段分子分母同乘$e^{-u}$，得到$[-\ln(1+e^{-u})]_{-1}^0=\ln(1+e)-\ln2$。第二段为$\ln2$，合计$\ln(1+e)$。`,
      exp: String.raw`先找出$f$的自变量什么时候等于零。把$x-1$整体换成$u$，就能直接读出两段积分的范围。`,
      rubric: [
        {text: String.raw`平移后在零点拆分`, score: 3},
        {text: String.raw`指数分母配出对数微分`, score: 3},
        {text: String.raw`相加消去对数项`, score: 2}
      ]
    },
    {
      id: 'ch5-6-q15',
      point: ['第5章 定积分', '定积分概念与性质'],
      type: 'calc',
      score: 8,
      q: String.raw`设 $f(x)$ 在区间 $[a,b]$ 上连续，$g(x)$ 在区间 $[a,b]$ 上连续且不变号. 证明至少存在一点 $\xi\in[a,b]$，使下式成立
$$\int_a^bf(x)g(x)\mathrm{d}x=f(\xi)\int_a^bg(x)\mathrm{d}x$$（积分第一中值定理）.`,
      ans: String.raw`若$g\le0$，把$g$换成$-g$后等式两端同时变号，因此只需看$g\ge0$。设$m,M$是$f$的最小值、最大值，$G=\int_a^bg(x)\,dx$。对$mg\le fg\le Mg$积分，得$mG\le\int_a^bfg\,dx\le MG$。若$G=0$，中间也等于零，任取$\xi$即可。若$G>0$，除以$G$后所得数在$[m,M]$内，连续函数$f$必在某点$\xi$取到这个值。`,
      exp: String.raw`把目标中的$f(\xi)$看成一个加权平均值。先用$f$的最小值、最大值夹住它，再考虑权重总和为零的情况。`,
      rubric: [
        {text: String.raw`统一权重符号`, score: 2},
        {text: String.raw`以最值夹住积分并处理零权重`, score: 3},
        {text: String.raw`用介值定理找到取值点`, score: 3}
      ]
    },
    {
      id: 'ch5-6-q16',
      point: ['第5章 定积分', '反常积分'],
      type: 'calc',
      score: 8,
      q: String.raw`证明：$\displaystyle\int_0^{+\infty}x^n\mathrm{e}^{-x^2}\mathrm{d}x=\frac{n-1}{2}\int_0^{+\infty}x^{n-2}\mathrm{e}^{-x^2}\mathrm{d}x\ (n>1)$，并用它证明：
$$\int_0^{+\infty}x^{2n+1}\mathrm{e}^{-x^2}\mathrm{d}x=\frac{1}{2}\Gamma(n+1)\quad(n\in\mathbf{N}).$$`,
      ans: String.raw`当 $n>1$ 时，
$$\int_0^{+\infty}x^n\mathrm{e}^{-x^2}\mathrm{d}x=-\frac12\int_0^{+\infty}x^{n-1}\mathrm{d}(\mathrm{e}^{-x^2})$$
$$=-\frac12\left[x^{n-1}\mathrm{e}^{-x^2}\right]_0^{+\infty}+\frac{n-1}{2}\int_0^{+\infty}x^{n-2}\mathrm{e}^{-x^2}\mathrm{d}x$$
$$=\frac{n-1}{2}\int_0^{+\infty}x^{n-2}\mathrm{e}^{-x^2}\mathrm{d}x.$$
记 $\displaystyle I_n=\int_0^{+\infty}x^{2n+1}\mathrm{e}^{-x^2}\mathrm{d}x$，则
$$I_n=\int_0^{+\infty}x^{2n+1}\mathrm{e}^{-x^2}\mathrm{d}x=\frac{2n+1-1}{2}\int_0^{+\infty}x^{2n-1}\mathrm{e}^{-x^2}\mathrm{d}x$$
$$=n\int_0^{+\infty}x^{2n-1}\mathrm{e}^{-x^2}\mathrm{d}x=nI_{n-1},$$
因此有
$$I_n=n!I_0=n!\int_0^{+\infty}x\mathrm{e}^{-x^2}\mathrm{d}x=n!\left[-\frac12\mathrm{e}^{-x^2}\right]_0^{+\infty}$$
$$=\frac12n!=\frac12\Gamma(n+1).$$`,
      exp: String.raw`从$x^n$中匀出一个$x$和指数一起积分，剩下的幂再求一次导数，恰好降低两次。第二问从奇次幂一直降到一次。`,
      rubric: [
        {text: String.raw`分部积分并检查两端边界项`, score: 4},
        {text: String.raw`写出降两阶的递推式`, score: 2},
        {text: String.raw`计算一次幂初值并化成伽马函数`, score: 2}
      ]
    },
    {
      id: 'ch5-6-q17',
      point: ['第5章 定积分', '反常积分'],
      type: 'calc',
      score: 10,
      q: String.raw`判定下列反常积分的收敛性：
(1)$\displaystyle\int_0^{+\infty}\frac{\sin x}{\sqrt{x^3}}\mathrm{d}x$；　（2）$\displaystyle\int_2^{+\infty}\frac{\mathrm{d}x}{x\cdot\sqrt[3]{x^2-3x+2}}$；
(3)$\displaystyle\int_2^{+\infty}\frac{\cos x}{\ln x}\mathrm{d}x$；　（4）$\displaystyle\int_0^{+\infty}\frac{\mathrm{d}x}{\sqrt[3]{x^2(x-1)(x-2)}}$.`,
      ans: String.raw`(1)零点附近$\sin x\sim x$，故被积函数与$x^{-1/2}$等价。在无穷远绝对值不超过$x^{-3/2}$，两端都可积，绝对收敛。
(2)根号内为$(x-1)(x-2)$。在$2$右侧与$\frac12(x-2)^{-1/3}$等价，无穷远与$x^{-5/3}$等价，收敛。
(3)分部积分得$[\frac{\sin x}{\ln x}]_2^R+\int_2^R\frac{\sin x}{x\ln^2x}\,dx$。边界项有极限，余项由$\int_2^\infty\frac{dx}{x\ln^2x}=1/\ln2$控制，故收敛。它不绝对收敛，因为每段$[k\pi,(k+1)\pi]$的绝对值积分至少为$2/\ln((k+1)\pi)$，这些下界之和发散。
(4)在$0,1,2$附近，绝对值分别与到该点距离的$-2/3,-1/3,-1/3$次幂同阶，均可积。无穷远与$x^{-4/3}$等价，故绝对收敛。`,
      exp: String.raw`把每个有限瑕点和无穷远分开看。第(3)问分部积分，让缓慢下降的$1/\ln x$求导，看看剩下的积分能不能绝对收敛。`,
      rubric: [
        {text: String.raw`正弦在零点与无穷远的不同估计`, score: 2},
        {text: String.raw`二次多项式因式分解后判两端`, score: 2},
        {text: String.raw`分部积分处理振荡`, score: 3},
        {text: String.raw`检查三个瑕点和无穷远`, score: 3}
      ]
    },
    {
      id: 'ch5-6-q18',
      point: ['第5章 定积分', '反常积分'],
      type: 'calc',
      score: 10,
      q: String.raw`计算下列反常积分：
(1)$\displaystyle\int_0^{\frac{\pi}{2}}\ln\sin x\mathrm{d}x$；　（2）$\displaystyle\int_0^{+\infty}\frac{\mathrm{d}x}{(1+x^2)(1+x^\alpha)}\ (\alpha\geqslant0)$.`,
      ans: String.raw`(1)零点附近$\ln\sin x=\ln x+\ln(\sin x/x)$，后一项趋于$0$，而$\ln x$可积。记原积分为$I$，用余角换元得$I=\int_0^{\pi/2}\ln\cos x\,dx$。相加后$2I=\int_0^{\pi/2}\ln\sin2x\,dx-\frac\pi2\ln2$。令$u=2x$，前一项为$\frac12\int_0^\pi\ln\sin u\,du=I$，故$I=-\frac\pi2\ln2$。
(2)被积函数介于$0$与$1/(1+x^2)$之间，积分收敛。令$x=1/t$，得$I=\int_0^\infty\frac{t^\alpha}{(1+t^2)(1+t^\alpha)}\,dt$。与原式相加正好约掉$1+t^\alpha$，所以$2I=\int_0^\infty\frac{dt}{1+t^2}=\pi/2$，即$I=\pi/4$。`,
      exp: String.raw`两个积分都可以通过换元制造另一份同值的积分。第(1)问想怎样把对数内的乘积化成两倍角，第(2)问想怎样凑出分母中的$1+x^\alpha$。`,
      rubric: [
        {text: String.raw`判断两个反常积分收敛`, score: 2},
        {text: String.raw`余角、倍角与对称性求对数积分`, score: 4},
        {text: String.raw`倒数代换消去参数因子`, score: 4}
      ]
    }
  ]
};
