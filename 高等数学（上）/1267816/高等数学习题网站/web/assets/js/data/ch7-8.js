/* 高等数学第7章 习题7-8 常系数非齐次线性微分方程。（6题）。 */
export default {
  id: 'ch7-8',
  name: '习题7-8 常系数非齐次线性微分方程',
  questions: [
    {
      id: 'ch7-8-q1',
      point: ['第7章 微分方程', '常系数线性微分方程与欧拉方程'],
      type: 'calc',
      score: 10,
      q: String.raw`求下列各微分方程的通解：
(1) $2y''+y'-y=2\mathrm{e}^x$；　　　　(2) $y''+a^2y=\mathrm{e}^x$；
(3) $2y''+5y'=5x^2-2x-1$；　　　　(4) $y''+3y'+2y=3x\mathrm{e}^{-x}$；
(5) $y''-2y'+5y=\mathrm{e}^x\sin 2x$；　　　　(6) $y''-6y'+9y=(x+1)\mathrm{e}^{3x}$；
(7) $y''+5y'+4y=3-2x$；　　　　(8) $y''+4y=x\cos x$；
(9) $y''+y=\mathrm{e}^x+\cos x$；　　　　(10) $y''-y=\sin^2x$.`,
      ans: String.raw`(1)特征多项式$P(r)=(2r-1)(r+1)$给出两根$1/2,-1$。把$Ae^x$代入左边，只会多出因子$P(1)=2$，与右边的系数相同，所以取$A=1$。 $y=C_1e^{x/2}+C_2e^{-x}+e^x$。
(2)$e^x$求两次导仍是自身，因而特解是$e^x/(1+a^2)$。当$a\ne0$时齐次解来自根$\pm ai$。当$a=0$时$\sin ax$恒为零，会少一个常数，要从$y''=e^x$直接积分两次。 $a\ne0$时$y=C_1\cos ax+C_2\sin ax+\frac{e^x}{1+a^2}$，$a=0$时$y=C_1+C_2x+e^x$。
(3)方程缺$y$，先设$v=y'$。对$2v'+5v=5x^2-2x-1$，设多项式特解$Ax^2+Bx+C$，依次解$5A=5,\ 4A+5B=-2,\ 2B+5C=-1$。加上$Ke^{-5x/2}$后积分，常数项别漏。 $y=C_1+C_2e^{-5x/2}+\frac{x^3}3-\frac35x^2+\frac7{25}x$。
(4)$e^{-x}$已经是齐次解。写成$y=e^{-x}u$后，原式只剩$u''+u'=3x$。由$u'=3x-3+Ke^{-x}$积分，再乘回$e^{-x}$。 $y=e^{-x}(C_1+\frac32x^2-3x)+C_2e^{-2x}$。
(5)把$e^x$提出，令$y=e^xu$，得$u''+4u=\sin2x$。单用$\sin2x$或$\cos2x$代入左边都会消掉。试$x\cos2x$，求两次导再加上自身的4倍，恰好剩$-4\sin2x$。 $y=e^x(C_1\cos2x+C_2\sin2x-\frac{x}{4}\cos2x)$。
(6)左边可写成$(D-3)^2y$，其中$D$表示求导。因为$(D-3)(e^{3x}u)=e^{3x}u'$，取$y=e^{3x}u$便只需对$u''=x+1$积分两次。 $y=e^{3x}(C_1+C_2x+\frac{x^3}6+\frac{x^2}2)$。
(7)特征多项式为$(r+1)(r+4)$，零不是根，所以直接试$Ax+B$。左边为$4Ax+5A+4B$，先比一次项得$A=-1/2$，再比常数项得$B=11/8$。 $y=C_1e^{-x}+C_2e^{-4x}-\frac{x}2+\frac{11}8$。
(8)齐次振动的频率是2。将$x\cos x$代入左边会得到$3x\cos x-2\sin x$，先除以3，再用$\sin x$抵消多出来的项。因$(\sin x)''+4\sin x=3\sin x$，要加$\frac29\sin x$。 $y=C_1\cos2x+C_2\sin2x+\frac x3\cos x+\frac29\sin x$。
(9)把右边拆开。$e^x$代入左边得$2e^x$，而$\cos x$代入得零。对后一项改试$x\sin x$，有$(x\sin x)''+x\sin x=2\cos x$。两个试解各取一半后相加。 $y=C_1\cos x+C_2\sin x+\frac12e^x+\frac x2\sin x$。
(10)先把$\sin^2x$降幂为$(1-\cos2x)/2$。左边作用在常数和$\cos2x$上分别乘以$-1$和$-5$，因此特解的两个系数为$-1/2$和$1/10$。齐次部分由$r^2-1=0$给出。 $y=C_1e^x+C_2e^{-x}-\frac12+\frac1{10}\cos2x$。`,
      exp: String.raw`先看右边的函数代入左边会剩下什么。若它恰好是齐次解，直接乘常数也只能得到零。第(4)至(6)问可以把指数因子整个提出来，看看还要对剩余部分求几次导。`,
      rubric: [
        {text: String.raw`(1)两实根及指数特解`, score: 1},
        {text: String.raw`(2)区分零根与共轭根`, score: 1},
        {text: String.raw`(3)降阶再积分`, score: 1},
        {text: String.raw`(4)指数乘二次式`, score: 1},
        {text: String.raw`(5)共振项的负号和系数`, score: 1},
        {text: String.raw`(6)二重根对应的幂次`, score: 1},
        {text: String.raw`(7)一次式的常数项`, score: 1},
        {text: String.raw`(8)补齐正弦项`, score: 1},
        {text: String.raw`(9)两个特解叠加`, score: 1},
        {text: String.raw`(10)降幂后分别求解`, score: 1}
      ]
    },
    {
      id: 'ch7-8-q2',
      point: ['第7章 微分方程', '常系数线性微分方程与欧拉方程'],
      type: 'calc',
      score: 10,
      q: String.raw`求下列各微分方程满足已给初值条件的特解：
(1) $y''+y+\sin 2x=0,\ y|_{x=\pi}=1,\ y'|_{x=\pi}=1$；
(2) $y''-3y'+2y=5,\ y|_{x=0}=1,\ y'|_{x=0}=2$；
(3) $y''-10y'+9y=\mathrm{e}^{2x},\ y|_{x=0}=\dfrac{6}{7},\ y'|_{x=0}=\dfrac{33}{7}$；
(4) $y''-y=4x\mathrm{e}^x,\ y|_{x=0}=0,\ y'|_{x=0}=1$；
(5) $y''-4y'=5,\ y|_{x=0}=1,\ y'|_{x=0}=0$.`,
      ans: String.raw`(1)把$\sin2x$移到右边后带负号，而$(\sin2x)''+\sin2x=-3\sin2x$，取特解$\sin2x/3$。加上$A\cos x+B\sin x$后在$\pi$处代入，两式为$-A=1,\ -B+2/3=1$。 $y=-\cos x-\frac13\sin x+\frac13\sin2x$。
(2)常数$5/2$能让左边等于5。减去它，剩下的齐次解是$Ae^x+Be^{2x}$。初值变成$A+B=-3/2,\ A+2B=2$，相减先解出$B=7/2$。 $y=-5e^x+\frac72e^{2x}+\frac52$。
(3)特征多项式$(r-1)(r-9)$在2处取值$-7$，所以先写$y=Ae^x+Be^{9x}-e^{2x}/7$。初值给出$A+B=1,\ A+9B=5$，两常数都是$1/2$。 $y=\frac12(e^x+e^{9x})-\frac17e^{2x}$。
(4)令$y=e^xu$消去右边的指数，得$u''+2u'=4x$。由$u(0)=0$和$u(0)+u'(0)=1$得$u'(0)=1$，故$u'=2x-1+2e^{-2x}$。从0积分到$x$再乘回$e^x$。 $y=e^x(x^2-x+1)-e^{-x}$。
(5)先求$v=y'$。由$v'-4v=5$知$v+5/4$按$e^{4x}$变化，且$v(0)=0$，故$v=5(e^{4x}-1)/4$。最后用$y=1+\int_0^x v(t)\,dt$恢复函数值。 $y=\frac{11}{16}+\frac5{16}e^{4x}-\frac54x$。`,
      exp: String.raw`算完特解先在初始点求它的值和导数，再从题给的两个初值里分别扣除。第(1)问的初始点是$\pi$，第(5)问缺$y$，可先解$y'$。`,
      rubric: [
        {text: String.raw`(1)在圆周率处代入两个初值`, score: 2},
        {text: String.raw`(2)先扣掉常数特解`, score: 2},
        {text: String.raw`(3)指数特解及其导数`, score: 2},
        {text: String.raw`(4)处理单根并代入初值`, score: 2},
        {text: String.raw`(5)由初速度求导函数再积分`, score: 2}
      ]
    },
    {
      id: 'ch7-8-q3',
      point: ['第7章 微分方程', '常系数线性微分方程与欧拉方程'],
      type: 'calc',
      score: 6,
      q: String.raw`大炮以仰角 $\alpha$、初速度 $v_0$ 发射炮弹，若不计空气阻力，求弹道曲线.`,
      ans: String.raw`以出发点为原点，水平方向取$x$轴，竖直向上取$y$轴。只有重力，所以$x''=0,\ y''=-g$。初速度的两个分量分别为$v_0\cos\alpha$和$v_0\sin\alpha$，积分得$$x=v_0t\cos\alpha,\qquad y=v_0t\sin\alpha-\tfrac12gt^2.$$当$\cos\alpha\ne0$时，用$t=x/(v_0\cos\alpha)$消元，得抛物线$$y=x\tan\alpha-\frac{gx^2}{2v_0^2\cos^2\alpha}.$$`,
      exp: String.raw`先以时间为参数，分别写水平和竖直方向的加速度。若要把高度写成水平位移的函数，再用匀速运动的那一式消去时间。`,
      rubric: [
        {text: String.raw`分解初速度并写出两个加速度`, score: 2},
        {text: String.raw`积分得到参数方程`, score: 2},
        {text: String.raw`消去时间得到轨迹或给出等价参数式`, score: 2}
      ]
    },
    {
      id: 'ch7-8-q4',
      point: ['第7章 微分方程', '常系数线性微分方程与欧拉方程'],
      type: 'calc',
      score: 8,
      q: String.raw`在 $RLC$ 含源串联电路中，电动势为 $E$ 的电源对电容器 $C$ 充电. 已知 $E=20\ \mathrm{V}$，$C=0.2\ \mu\mathrm{F},L=0.1\ \mathrm{H},R=1\,000\ \Omega$，试求合上开关 $S$ 后的电流 $i(t)$ 及电压 $u_c(t)$.`,
      ans: String.raw`记$u=u_c$。合闸前电容未充电，电流为零，故$u(0)=u'(0)=0$。回路方程$Li'+Ri+u=20$中代入$i=Cu'$和$C=2\times10^{-7}\,\mathrm F$得$$u''+10000u'+5\times10^7(u-20)=0.$$令$v=u-20$，特征根为$-5000\pm5000i$。所以$v=e^{-5000t}(A\cos5000t+B\sin5000t)$。由$v(0)=-20,\ v'(0)=0$得$A=B=-20$，因而$$u_c(t)=20[1-e^{-5000t}(\cos5000t+\sin5000t)]\,\mathrm V.$$求导时两个余弦项抵消，得到$$i(t)=0.04e^{-5000t}\sin5000t\,\mathrm A.$$`,
      exp: String.raw`电源接通很久后，电压应趋近电源电动势。先减去这个稳态值，剩下的量就满足齐次方程。用$i=Cu_c'$把初始电流换成导数条件。`,
      rubric: [
        {text: String.raw`换算电容并写出方程和零初值`, score: 3},
        {text: String.raw`求出衰减振荡的电压`, score: 3},
        {text: String.raw`对电压求导算出电流`, score: 2}
      ]
    },
    {
      id: 'ch7-8-q5',
      point: ['第7章 微分方程', '常系数线性微分方程与欧拉方程'],
      type: 'calc',
      score: 10,
      q: String.raw`一链条悬挂在一钉子上，起动时一端离开钉子 $8\ \mathrm{m}$ 另一端离开钉子 $12\ \mathrm{m}$，分别在以下两种情况下求链条滑下来所需要的时间：
(1) 若不计钉子对链条所产生的摩擦力；
(2) 若摩擦力的大小等于 $1\ \mathrm{m}$ 长的链条所受重力的大小.`,
      ans: String.raw`(1)设线密度为$\rho$，长端长$x$米。两边重量差给出$20\rho x''=(2x-20)\rho g$。令$k=\sqrt{g/10}$，则$(x-10)''=k^2(x-10)$。由$x(0)=12,\ x'(0)=0$得$x=10+2\cosh(kt)$。滑完时$x=20$，即$\cosh(kt)=5$，取正时间得$t=\sqrt{10/g}\ln(5+2\sqrt6)\,\mathrm s$。
(2)取长端向下为正，长端长$x$米，线密度为$\rho$。摩擦力抵消1米链条的重量，故$20\rho x''=(2x-21)\rho g$。令$k=\sqrt{g/10}$，由$x(0)=12,\ x'(0)=0$得$x=10.5+1.5\cosh(kt)$。令$x=20$，即$\cosh(kt)=19/3$，取正时间得$t=\sqrt{10/g}\ln\frac{19+4\sqrt{22}}3\,\mathrm s$。`,
      exp: String.raw`把长端长度记为$x$，短端就有$20-x$。两边重量的差提供拉力，运动的却是整条链。想清楚短端刚刚滑完时，$x$应取多少。`,
      rubric: [
        {text: String.raw`用整条链的质量和两端重量差列式`, score: 2},
        {text: String.raw`由初始静止和长端达到20米求出无摩擦时间`, score: 3},
        {text: String.raw`扣除1米链条的重量`, score: 2},
        {text: String.raw`修正平衡位置后求出有摩擦时间`, score: 3}
      ]
    },
    {
      id: 'ch7-8-q6',
      point: ['第7章 微分方程', '常系数线性微分方程与欧拉方程'],
      type: 'calc',
      score: 8,
      q: String.raw`设函数 $\varphi(x)$ 连续，且满足
$$\varphi(x)=\mathrm{e}^x+\int_0^x t\varphi(t)\mathrm{d}t-x\int_0^x\varphi(t)\mathrm{d}t,$$
求 $\varphi(x)$.`,
      ans: String.raw`取$x=0$得$\varphi(0)=1$。求导时两个$x\varphi(x)$抵消，剩下$\varphi'(x)=e^x-\int_0^x\varphi(t)\,dt$，故$\varphi'(0)=1$。再求一次导，积分就消去了，得到$\varphi''+\varphi=e^x$。用$\varphi=A\cos x+B\sin x+e^x/2$代入两个初值，得$A=B=1/2$，所以$$\varphi(x)=\tfrac12(\cos x+\sin x+e^x).$$`,
      exp: String.raw`把右边两个积分合为$\int_0^x(t-x)\varphi(t)\,dt$。对$x$求导时，留意上限$t=x$恰好让被积式为零。`,
      rubric: [
        {text: String.raw`首次求导抵消上限项`, score: 2},
        {text: String.raw`得到二阶方程和两个初值`, score: 2},
        {text: String.raw`求特解并定出两个常数`, score: 4}
      ]
    }
  ]
};
