/* 高等数学第5章 习题5-1 定积分的概念与性质（13题）。 */
export default {
  id: 'ch5-1',
  name: '习题5-1 定积分的概念与性质',
  questions: [
    {
      id: 'ch5-1-q1',
      point: ['第5章 定积分', '定积分概念与性质'],
      type: 'calc',
      score: 8,
      q: String.raw`利用定积分的定义计算由抛物线 $y=x^2+1$、两直线 $x=a$、$x=b\ (b>a)$ 及 $x$ 轴所围成的图形的面积.`,
      ans: String.raw`由于函数 $f(x)=x^2+1$ 在区间 $[a,b]$ 上连续，因此可积，为计算方便，不妨把 $[a,b]$ 分成 $n$ 等份，则分点为 $x_i=a+\dfrac{i(b-a)}{n}(i=0,1,2,\cdots,n)$，每个小区间长度为 $\Delta x_i=\dfrac{b-a}{n}$，取 $\xi_i$ 为小区间的右端点 $x_i$，则
$$\sum_{i=1}^{n}f(\xi_i)\Delta x_i$$
$$=\sum_{i=1}^{n}\left[\left(a+\frac{i(b-a)}{n}\right)^2+1\right]\frac{b-a}{n}$$
$$=\frac{b-a}{n}\sum_{i=1}^{n}(a^2+1)+2\frac{a(b-a)^2}{n^2}\sum_{i=1}^{n}i+\frac{(b-a)^3}{n^3}\sum_{i=1}^{n}i^2$$
$$=(b-a)(a^2+1)+a(b-a)^2\frac{n+1}{n}+(b-a)^3\frac{(n+1)(2n+1)}{6n^2}.$$
当 $n\to\infty$ 时，上式极限为
$$(b-a)(a^2+1)+a(b-a)^2+\frac{1}{3}(b-a)^3=\frac{b^3-a^3}{3}+b-a,$$
即为所求图形的面积。`,
      exp: String.raw`先用等宽矩形逼近面积。选右端点作高度，把每项按$i$的次数展开，只会遇到自然数和与平方和。`,
      rubric: [
        {text: String.raw`等分区间并写出矩形面积和`, score: 3},
        {text: String.raw`分别计算一次和与平方和`, score: 3},
        {text: String.raw`取极限并化成只含$a,b$的式子`, score: 2}
      ]
    },
    {
      id: 'ch5-1-q2',
      point: ['第5章 定积分', '定积分概念与性质'],
      type: 'calc',
      score: 10,
      q: String.raw`利用定积分的定义计算下列积分：
(1)$\displaystyle\int_a^b x\mathrm{d}x\ (a<b)$；　　　　（2）$\displaystyle\int_0^1 e^x\mathrm{d}x$.`,
      ans: String.raw`(1) 令$h=(b-a)/n$，右端点为$a+ih$，面积和为$\sum_{i=1}^n(a+ih)h=a(b-a)+h^2n(n+1)/2$。令$n\to\infty$得$a(b-a)+(b-a)^2/2=(b^2-a^2)/2$。
(2) 取$q=e^{1/n}$。右端点给出的和从$q$开始，故$$\frac1n\sum_{i=1}^n q^i=\frac{q(q^n-1)}{n(q-1)}=\frac{e^{1/n}(e-1)}{n(e^{1/n}-1)}.$$由$e^t-1\sim t$，分母趋于1，极限为$e-1$。`,
      exp: String.raw`等分以后，第一问的矩形高是等差数列，第二问是等比数列。若取右端点，第一个指数别从0开始。`,
      rubric: [
        {text: String.raw`写出等差和并取极限`, score: 5},
        {text: String.raw`正确确定等比和的首项与项数`, score: 3},
        {text: String.raw`处理指数差的极限`, score: 2}
      ]
    },
    {
      id: 'ch5-1-q3',
      point: ['第5章 定积分', '定积分概念与性质'],
      type: 'calc',
      score: 10,
      q: String.raw`利用定积分的几何意义，证明下列等式：
(1)$\displaystyle\int_0^1 2x\mathrm{d}x=1$；　　　　（2）$\displaystyle\int_0^1\sqrt{1-x^2}\ \mathrm{d}x=\frac{\pi}{4}$；
(3)$\displaystyle\int_{-\pi}^{\pi}\sin x\mathrm{d}x=0$；　　　　（4）$\displaystyle\int_{-\frac{\pi}{2}}^{\frac{\pi}{2}}\cos x\mathrm{d}x=2\int_0^{\frac{\pi}{2}}\cos x\mathrm{d}x$.`,
      ans: String.raw`(1) $y=2x$下是底1、高2的直角三角形，面积为$1\times2/2=1$。
(2) $x^2+y^2=1$在第一象限截出单位圆的四分之一，面积为$\pi/4$。
(3) 正弦图像关于原点对称。两块面积相等，一块在横轴下、一块在横轴上，有向面积相消，积分为0。
(4) 余弦图像关于纵轴对称，这段都在横轴上方。两边的积分相等，全段积分就是右半段的两倍。`,
      exp: String.raw`先画出图像。前两问找面积公式，后两问看左右对称的图形在横轴同侧还是异侧。`,
      rubric: [
        {text: String.raw`识别直角三角形`, score: 2},
        {text: String.raw`识别单位圆的四分之一`, score: 2},
        {text: String.raw`说明正弦两侧有向面积抵消`, score: 3},
        {text: String.raw`说明余弦两侧面积相加`, score: 3}
      ]
    },
    {
      id: 'ch5-1-q4',
      point: ['第5章 定积分', '定积分概念与性质'],
      type: 'calc',
      score: 10,
      q: String.raw`利用定积分的几何意义，求下列积分：
(1)$\displaystyle\int_0^t x\mathrm{d}x\ (t>0)$；　　　　（2）$\displaystyle\int_{-2}^4\left(\frac{x}{2}+3\right)\mathrm{d}x$；
(3)$\displaystyle\int_{-1}^2|x|\mathrm{d}x$；　　　　（4）$\displaystyle\int_{-3}^3\sqrt{9-x^2}\mathrm{d}x$.`,
      ans: String.raw`(1) 两条直角边均为$t$，三角形面积$t^2/2$。
(2) 两端高度为$2,5$，横向宽度$4-(-2)=6$，梯形面积$(2+5)\times6/2=21$。
(3) $|x|$在0处折返，左右两块三角形面积之和是$1^2/2+2^2/2=5/2$。
(4) 圆$x^2+y^2=9$的上半圆半径为3，积分为$9\pi/2$。`,
      exp: String.raw`先找折点和端点处的高度。绝对值图像在0处分成两块，最后一个根号还原成圆的方程。`,
      rubric: [
        {text: String.raw`算出含$t$的三角形面积`, score: 2},
        {text: String.raw`由端点高度求梯形面积`, score: 3},
        {text: String.raw`按绝对值的折点分块`, score: 3},
        {text: String.raw`求半圆面积`, score: 2}
      ]
    },
    {
      id: 'ch5-1-q5',
      point: ['第5章 定积分', '定积分概念与性质'],
      type: 'calc',
      score: 8,
      q: String.raw`设 $a<b$，问 $a,b$ 取什么值时，积分 $\displaystyle\int_a^b(x-x^2)\mathrm{d}x$ 取得最大值？`,
      ans: String.raw`$x-x^2=x(1-x)$在$(0,1)$上为正，在两侧为负。漏掉中间的任何一段都会少算正面积，伸到外面又会计入负面积。因此恰好$a=0,b=1$时最大，最大值为$[x^2/2-x^3/3]_0^1=1/6$。`,
      exp: String.raw`移动两个积分限时，横轴上方的部分增加积分值，下方的部分会扣掉。先标出抛物线的两个零点。`,
      rubric: [
        {text: String.raw`求出抛物线的正负区间`, score: 3},
        {text: String.raw`说明怎样取区间才不损失正面积`, score: 3},
        {text: String.raw`确定两个积分限`, score: 2}
      ]
    },
    {
      id: 'ch5-1-q6',
      point: ['第5章 定积分', '定积分概念与性质'],
      type: 'calc',
      score: 8,
      q: String.raw`已知 $\ln 2=\displaystyle\int_0^1\frac{1}{1+x}\mathrm{d}x$，试用抛物线法公式(1-6)，求出 $\ln 2$ 的近似值（取 $n=10$，计算时取 4 位小数）.`,
      ans: String.raw`步长$h=0.1$，节点值为$y_i=10/(10+i)$。按四位小数计算，端点和为$1+0.5=1.5$，奇数下标之和为$0.9091+0.7692+0.6667+0.5882+0.5263=3.4595$，偶数内点之和为$0.8333+0.7143+0.6250+0.5556=2.7282$。抛物线法给出$$\ln2\approx\frac{0.1}3(1.5+4\times3.4595+2\times2.7282)\approx0.6931.$$`,
      exp: String.raw`把区间十等分，得到11个节点。先把端点、奇数下标和偶数内点分开求和，再乘各自权重。`,
      rubric: [
        {text: String.raw`按十等分计算节点值`, score: 2},
        {text: String.raw`正确分组并应用1、4、2的权重`, score: 4},
        {text: String.raw`乘步长的三分之一并保留四位小数`, score: 2}
      ]
    },
    {
      id: 'ch5-1-q7',
      point: ['第5章 定积分', '定积分概念与性质'],
      type: 'calc',
      score: 10,
      q: String.raw`设 $\displaystyle\int_{-1}^1 3f(x)\mathrm{d}x=18$，$\displaystyle\int_{-1}^3 f(x)\mathrm{d}x=4$，$\displaystyle\int_{-1}^3 g(x)\mathrm{d}x=3$. 求
(1)$\displaystyle\int_{-1}^1 f(x)\mathrm{d}x$；　　　　（2）$\displaystyle\int_1^3 f(x)\mathrm{d}x$；
(3)$\displaystyle\int_3^{-1} g(x)\mathrm{d}x$；　　　　（4）$\displaystyle\int_{-1}^3\frac{1}{5}[4f(x)+3g(x)]\mathrm{d}x$.`,
      ans: String.raw`(1) $\displaystyle\int_{-1}^{1}f(x)\mathrm{d}x=\frac{1}{3}\int_{-1}^{1}3f(x)\mathrm{d}x=6$.
(2) $\displaystyle\int_{1}^{3}f(x)\mathrm{d}x=\int_{-1}^{3}f(x)\mathrm{d}x-\int_{-1}^{1}f(x)\mathrm{d}x=-2$.
(3) $\displaystyle\int_{3}^{-1}g(x)\mathrm{d}x=-\int_{-1}^{3}g(x)\mathrm{d}x=-3$.
(4) $\displaystyle\int_{-1}^{3}\frac{1}{5}\left[4f(x)+3g(x)\right]\mathrm{d}x=\frac{4}{5}\int_{-1}^{3}f(x)\mathrm{d}x+\frac{3}{5}\int_{-1}^{3}g(x)\mathrm{d}x=5$.`,
      exp: String.raw`先把已知式里的3提出来。第二问用整段减去左段，第三问单独检查积分方向，最后一问只用整段数据。`,
      rubric: [
        {text: String.raw`用常数倍性质求左段`, score: 2},
        {text: String.raw`由区间可加性求右段`, score: 3},
        {text: String.raw`反转上下限时变号`, score: 2},
        {text: String.raw`计算线性组合`, score: 3}
      ]
    },
    {
      id: 'ch5-1-q8',
      point: ['第5章 定积分', '定积分概念与性质'],
      type: 'calc',
      score: 8,
      q: String.raw`水利工程中要计算拦水闸门所受的水压力. 已知闸门上水的压强 $p$ 与水深 $h$ 存在函数关系，且有 $p=9.8h\ \mathrm{kN/m^2}$. 若闸门高 $H=3\ \mathrm{m}$，宽 $L=2\ \mathrm{m}$，求水面与闸门顶相齐时闸门所受的水压力 $P$.`,
      ans: String.raw`水深$h$处取高$dh$的水平条，面积为$2\,dh$，压力为$dP=9.8h\times2\,dh$。从水面加到底部，$P=19.6\int_0^3h\,dh=19.6\times9/2=88.2\,\mathrm{kN}$。压强随深度线性增大，用中点深度$1.5\,\mathrm m$的压强乘总面积6也能核对。`,
      exp: String.raw`沿水深分成水平窄条，同一条上的压强才近似相同。每条受的力还要乘它的面积，不能直接拿底部压强乘整个闸门。`,
      rubric: [
        {text: String.raw`写出水平条面积与水深的关系`, score: 3},
        {text: String.raw`由压强乘面积累加成积分`, score: 3},
        {text: String.raw`计算总压力并注明单位`, score: 2}
      ]
    },
    {
      id: 'ch5-1-q9',
      point: ['第5章 定积分', '定积分概念与性质'],
      type: 'calc',
      score: 10,
      q: String.raw`证明定积分的性质：
(1)$\displaystyle\int_a^b kf(x)\mathrm{d}x=k\int_a^b f(x)\mathrm{d}x$（$k$ 是常数）；
(2)$\displaystyle\int_a^b 1\cdot\mathrm{d}x=\int_a^b\mathrm{d}x=b-a$.`,
      ans: String.raw`根据定积分的定义，在区间 $[a,b]$ 中插入 $n-1$ 个点 $a=x_0<x_1<x_2<\cdots<x_n=b$，记 $\Delta x_i=x_i-x_{i-1}$，任取 $\xi_i\in[x_{i-1},x_i]$，则
(1) $\displaystyle\int_a^b kf(x)\mathrm{d}x=\lim_{\lambda\to0}\sum_{i=1}^{n}kf(\xi_i)\Delta x_i=k\lim_{\lambda\to0}\sum_{i=1}^{n}f(\xi_i)\Delta x_i=k\int_a^b f(x)\mathrm{d}x$.
(2) $\displaystyle\int_a^b 1\cdot\mathrm{d}x=\lim_{\lambda\to0}\sum_{i=1}^{n}\Delta x_i=\lim_{\lambda\to0}(b-a)=b-a$.`,
      exp: String.raw`回到积分和。第一问把每一项共有的常数提出，第二问看所有小区间的长度加起来是多少。`,
      rubric: [
        {text: String.raw`从每个积分和提出同一个常数并取极限`, score: 5},
        {text: String.raw`说明常函数的积分和恒等于区间长度`, score: 5}
      ]
    },
    {
      id: 'ch5-1-q10',
      point: ['第5章 定积分', '定积分概念与性质'],
      type: 'calc',
      score: 10,
      q: String.raw`估计下列各积分的值：
(1)$\displaystyle\int_1^4(x^2+1)\mathrm{d}x$；　　　　（2）$\displaystyle\int_{\frac{\pi}{4}}^{\frac{5\pi}{4}}(1+\sin^2x)\mathrm{d}x$；
(3)$\displaystyle\int_{\frac{1}{\sqrt{3}}}^{\sqrt{3}}x\arctan x\mathrm{d}x$；　　　　（4）$\displaystyle\int_2^0 e^{x^2-x}\mathrm{d}x$.`,
      ans: String.raw`记四个积分分别为$I_1$至$I_4$。
(1) $2\le x^2+1\le17$，区间长3，故$6\le I_1\le51$。
(2) $1\le1+\sin^2x\le2$，区间长$\pi$，故$\pi\le I_2\le2\pi$。
(3) 在所给区间上$\pi/6\le\arctan x\le\pi/3$，且$x>0$。两边乘$x$再积分，因$\int_{1/\sqrt3}^{\sqrt3}x\,dx=4/3$，得$2\pi/9\le I_3\le4\pi/9$。
(4) 在$[0,2]$上，$x^2-x=(x-1/2)^2-1/4$的最小值为$-1/4$，最大值为2。原积分从2到0，故将正向的界取负并交换顺序，得$-2e^2\le I_4\le-2e^{-1/4}$。`,
      exp: String.raw`先给被积函数找上下界。第3问可以保留正的因子$x$，只估计反正切；第4问要先交换上下限，最后再处理负号。`,
      rubric: [
        {text: String.raw`用区间长度和二次函数的界估计`, score: 2},
        {text: String.raw`由正弦平方取值估计`, score: 2},
        {text: String.raw`保留$x$的作用并正确估计乘积`, score: 3},
        {text: String.raw`求出指数的界并处理反向积分`, score: 3}
      ]
    },
    {
      id: 'ch5-1-q11',
      point: ['第5章 定积分', '定积分概念与性质'],
      type: 'calc',
      score: 8,
      q: String.raw`设 $f(x)$ 在 $[0,1]$ 上连续，证明 $\displaystyle\int_0^1 f^2(x)\mathrm{d}x\geqslant\left(\int_0^1 f(x)\mathrm{d}x\right)^2$.`,
      ans: String.raw`记 $a=\displaystyle\int_0^1 f(x)\mathrm{d}x$，则由定积分性质 $5$，得
$$\int_0^1[f(x)-a]^2\mathrm{d}x\ge0,$$
即
$$\int_0^1[f(x)-a]^2\mathrm{d}x=\int_0^1 f^2(x)\mathrm{d}x-2a\int_0^1 f(x)\mathrm{d}x+a^2$$
$$=\int_0^1 f^2(x)\mathrm{d}x-2a^2+a^2=\int_0^1 f^2(x)\mathrm{d}x-\left[\int_0^1 f(x)\mathrm{d}x\right]^2\ge0,$$
由此结论成立。`,
      exp: String.raw`区间长度正好为1，所以$\int_0^1 f$也是平均值。算算函数与平均值的差的平方积分，展开后会出现题目的两项。`,
      rubric: [
        {text: String.raw`选取平均值并构造非负积分`, score: 3},
        {text: String.raw`展开平方并合并交叉项`, score: 3},
        {text: String.raw`整理为所求不等式`, score: 2}
      ]
    },
    {
      id: 'ch5-1-q12',
      point: ['第5章 定积分', '定积分概念与性质'],
      type: 'calc',
      score: 10,
      q: String.raw`设 $f(x)$ 及 $g(x)$ 在 $[a,b]$ 上连续，证明：
(1)若在 $[a,b]$ 上 $f(x)\geqslant 0$，且 $f(x)\not\equiv 0$，则 $\displaystyle\int_a^b f(x)\mathrm{d}x>0$；
(2)若在 $[a,b]$ 上 $f(x)\geqslant 0$，且 $\displaystyle\int_a^b f(x)\mathrm{d}x=0$，则在 $[a,b]$ 上 $f(x)\equiv 0$；
(3)若在 $[a,b]$ 上 $f(x)\leqslant g(x)$，且 $\displaystyle\int_a^b f(x)\mathrm{d}x=\int_a^b g(x)\mathrm{d}x$，则在 $[a,b]$ 上 $f(x)=g(x)$.`,
      ans: String.raw`(1) 根据条件必定存在 $x_0\in[a,b]$，使得 $f(x_0)>0$. 由函数 $f(x)$ 在 $x_0$ 连续可知，存在 $a\le\alpha<\beta\le b$，使得当 $x\in[\alpha,\beta]$ 时 $f(x)\ge\dfrac{f(x_0)}{2}$. 因此有
$$\int_a^b f(x)\mathrm{d}x=\int_a^\alpha f(x)\mathrm{d}x+\int_\alpha^\beta f(x)\mathrm{d}x+\int_\beta^b f(x)\mathrm{d}x,$$
由定积分性质得到：
$$\int_a^\alpha f(x)\mathrm{d}x\ge0,\quad \int_\alpha^\beta f(x)\mathrm{d}x\ge\int_\alpha^\beta\frac{f(x_0)}{2}\mathrm{d}x=\frac{\beta-\alpha}{2}f(x_0)>0,\quad \int_\beta^b f(x)\mathrm{d}x\ge0,$$
故得到结论 $\displaystyle\int_a^b f(x)\mathrm{d}x>0$.
(2) 用反证法. 如果 $f(x)\neq0$，则由 (1) 得到 $\displaystyle\int_a^b f(x)\mathrm{d}x>0$，与假设条件矛盾，因此结论成立.
(3) 因为 $h(x)=g(x)-f(x)\ge0$，且
$$\int_a^b h(x)\mathrm{d}x=\int_a^b g(x)\mathrm{d}x-\int_a^b f(x)\mathrm{d}x=0,$$
由 (2) 可得在 $[a,b]$ 上
$$h(x)=0,$$
从而结论成立.`,
      exp: String.raw`一点上的正值本身没有面积，连续性却能把它变成一小段都为正。后两问分别用第一问的逆否命题和差函数。`,
      rubric: [
        {text: String.raw`用连续性找到正长度区间和正下界`, score: 4},
        {text: String.raw`由积分为0排除正值点`, score: 3},
        {text: String.raw`对非负差函数应用第二问`, score: 3}
      ]
    },
    {
      id: 'ch5-1-q13',
      point: ['第5章 定积分', '定积分概念与性质'],
      type: 'calc',
      score: 10,
      q: String.raw`根据定积分的性质及第 12 题的结论，说明下列各对积分中哪一个的值较大：
(1)$\displaystyle\int_0^1 x^2\mathrm{d}x$ 还是 $\displaystyle\int_0^1 x^3\mathrm{d}x$？
(2)$\displaystyle\int_1^2 x^2\mathrm{d}x$ 还是 $\displaystyle\int_1^2 x^3\mathrm{d}x$？
(3)$\displaystyle\int_1^2\ln x\mathrm{d}x$ 还是 $\displaystyle\int_1^2(\ln x)^2\mathrm{d}x$？
(4)$\displaystyle\int_0^1 x\mathrm{d}x$ 还是 $\displaystyle\int_0^1\ln(1+x)\mathrm{d}x$？
(5)$\displaystyle\int_0^1 e^x\mathrm{d}x$ 还是 $\displaystyle\int_0^1(1+x)\mathrm{d}x$？`,
      ans: String.raw`连续函数在整段不小于另一个，且在一段上严格较大，积分也严格较大。
(1) $0<x<1$时$x^2>x^3$，前者大。
(2) $1<x<2$时$x^2<x^3$，后者大。
(3) $1<x\le2$时$0<\ln x<1$，平方后变小，前者大。
(4) $x-\ln(1+x)$在0处为0，导数$x/(1+x)$在$x>0$时为正，前者大。
(5) $e^x-1-x$在0处为0，导数$e^x-1$在$x>0$时为正，前者大。`,
      exp: String.raw`先比较同一点处的两个函数。(1)和(2)只差区间，跨过1后幂次的大小关系就反了。(3)看$\ln x$是否超过1。`,
      rubric: [
        {text: String.raw`比较小于1时的两个幂`, score: 2},
        {text: String.raw`比较大于1时的两个幂`, score: 2},
        {text: String.raw`判断对数是否在0与1之间`, score: 2},
        {text: String.raw`验证$x$与对数的不等式`, score: 2},
        {text: String.raw`验证指数与切线的不等式`, score: 2}
      ]
    }
  ]
};
