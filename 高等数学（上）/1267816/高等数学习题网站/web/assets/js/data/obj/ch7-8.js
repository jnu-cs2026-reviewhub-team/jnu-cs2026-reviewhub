/* 模拟考试客观题版本：由课后习题就地改造，独立id，src指向原题。 */
export default {
  id: 'o-ch7-8',
  name: '习题7-8 常系数非齐次线性微分方程',
  questions: [
    {
      id: 'o-ch7-8-q1-s1',
      src: 'ch7-8-q1',
      point: ['第7章 微分方程', '常系数线性微分方程与欧拉方程'],
      type: 'fill',
      auto: false,
      score: 1,
      q: String.raw`求下列各微分方程的通解：
$2y''+y'-y=2\mathrm{e}^x$
______`,
      ans: String.raw`$y=C_1e^{x/2}+C_2e^{-x}+e^x$`,
      exp: String.raw`特征多项式$P(r)=(2r-1)(r+1)$给出两根$1/2,-1$。把$Ae^x$代入左边，只会多出因子$P(1)=2$，与右边的系数相同，所以取$A=1$。`,
      rubric: []
    },
    {
      id: 'o-ch7-8-q1-s2',
      src: 'ch7-8-q1',
      point: ['第7章 微分方程', '常系数线性微分方程与欧拉方程'],
      type: 'fill',
      auto: false,
      score: 1,
      q: String.raw`求下列各微分方程的通解：
$y''+a^2y=\mathrm{e}^x$
______`,
      ans: String.raw`$a\ne0$时$y=C_1\cos ax+C_2\sin ax+\frac{e^x}{1+a^2}$，$a=0$时$y=C_1+C_2x+e^x$`,
      exp: String.raw`$e^x$求两次导仍是自身，因而特解是$e^x/(1+a^2)$。当$a\ne0$时齐次解来自根$\pm ai$。当$a=0$时$\sin ax$恒为零，会少一个常数，要从$y''=e^x$直接积分两次。`,
      rubric: []
    },
    {
      id: 'o-ch7-8-q1-s3',
      src: 'ch7-8-q1',
      point: ['第7章 微分方程', '常系数线性微分方程与欧拉方程'],
      type: 'fill',
      auto: false,
      score: 1,
      q: String.raw`求下列各微分方程的通解：
$2y''+5y'=5x^2-2x-1$
______`,
      ans: String.raw`$y=C_1+C_2e^{-5x/2}+\frac{x^3}3-\frac35x^2+\frac7{25}x$`,
      exp: String.raw`方程缺$y$，先设$v=y'$。对$2v'+5v=5x^2-2x-1$，设多项式特解$Ax^2+Bx+C$，依次解$5A=5,\ 4A+5B=-2,\ 2B+5C=-1$。加上$Ke^{-5x/2}$后积分，常数项别漏。`,
      rubric: []
    },
    {
      id: 'o-ch7-8-q1-s4',
      src: 'ch7-8-q1',
      point: ['第7章 微分方程', '常系数线性微分方程与欧拉方程'],
      type: 'fill',
      auto: false,
      score: 1,
      q: String.raw`求下列各微分方程的通解：
$y''+3y'+2y=3x\mathrm{e}^{-x}$
______`,
      ans: String.raw`$y=e^{-x}(C_1+\frac32x^2-3x)+C_2e^{-2x}$`,
      exp: String.raw`$e^{-x}$已经是齐次解。写成$y=e^{-x}u$后，原式只剩$u''+u'=3x$。由$u'=3x-3+Ke^{-x}$积分，再乘回$e^{-x}$。`,
      rubric: []
    },
    {
      id: 'o-ch7-8-q1-s5',
      src: 'ch7-8-q1',
      point: ['第7章 微分方程', '常系数线性微分方程与欧拉方程'],
      type: 'fill',
      auto: false,
      score: 1,
      q: String.raw`求下列各微分方程的通解：
$y''-2y'+5y=\mathrm{e}^x\sin 2x$
______`,
      ans: String.raw`$y=e^x(C_1\cos2x+C_2\sin2x-\frac{x}{4}\cos2x)$`,
      exp: String.raw`把$e^x$提出，令$y=e^xu$，得$u''+4u=\sin2x$。单用$\sin2x$或$\cos2x$代入左边都会消掉。试$x\cos2x$，求两次导再加上自身的4倍，恰好剩$-4\sin2x$。`,
      rubric: []
    },
    {
      id: 'o-ch7-8-q1-s6',
      src: 'ch7-8-q1',
      point: ['第7章 微分方程', '常系数线性微分方程与欧拉方程'],
      type: 'fill',
      auto: false,
      score: 1,
      q: String.raw`求下列各微分方程的通解：
$y''-6y'+9y=(x+1)\mathrm{e}^{3x}$
______`,
      ans: String.raw`$y=e^{3x}(C_1+C_2x+\frac{x^3}6+\frac{x^2}2)$`,
      exp: String.raw`左边可写成$(D-3)^2y$，其中$D$表示求导。因为$(D-3)(e^{3x}u)=e^{3x}u'$，取$y=e^{3x}u$便只需对$u''=x+1$积分两次。`,
      rubric: []
    },
    {
      id: 'o-ch7-8-q1-s7',
      src: 'ch7-8-q1',
      point: ['第7章 微分方程', '常系数线性微分方程与欧拉方程'],
      type: 'fill',
      auto: false,
      score: 1,
      q: String.raw`求下列各微分方程的通解：
$y''+5y'+4y=3-2x$
______`,
      ans: String.raw`$y=C_1e^{-x}+C_2e^{-4x}-\frac{x}2+\frac{11}8$`,
      exp: String.raw`特征多项式为$(r+1)(r+4)$，零不是根，所以直接试$Ax+B$。左边为$4Ax+5A+4B$，先比一次项得$A=-1/2$，再比常数项得$B=11/8$。`,
      rubric: []
    },
    {
      id: 'o-ch7-8-q1-s8',
      src: 'ch7-8-q1',
      point: ['第7章 微分方程', '常系数线性微分方程与欧拉方程'],
      type: 'fill',
      auto: false,
      score: 1,
      q: String.raw`求下列各微分方程的通解：
$y''+4y=x\cos x$
______`,
      ans: String.raw`$y=C_1\cos2x+C_2\sin2x+\frac x3\cos x+\frac29\sin x$`,
      exp: String.raw`齐次振动的频率是2。将$x\cos x$代入左边会得到$3x\cos x-2\sin x$，先除以3，再用$\sin x$抵消多出来的项。因$(\sin x)''+4\sin x=3\sin x$，要加$\frac29\sin x$。`,
      rubric: []
    },
    {
      id: 'o-ch7-8-q1-s9',
      src: 'ch7-8-q1',
      point: ['第7章 微分方程', '常系数线性微分方程与欧拉方程'],
      type: 'fill',
      auto: false,
      score: 1,
      q: String.raw`求下列各微分方程的通解：
$y''+y=\mathrm{e}^x+\cos x$
______`,
      ans: String.raw`$y=C_1\cos x+C_2\sin x+\frac12e^x+\frac x2\sin x$`,
      exp: String.raw`把右边拆开。$e^x$代入左边得$2e^x$，而$\cos x$代入得零。对后一项改试$x\sin x$，有$(x\sin x)''+x\sin x=2\cos x$。两个试解各取一半后相加。`,
      rubric: []
    },
    {
      id: 'o-ch7-8-q1-s10',
      src: 'ch7-8-q1',
      point: ['第7章 微分方程', '常系数线性微分方程与欧拉方程'],
      type: 'fill',
      auto: false,
      score: 1,
      q: String.raw`求下列各微分方程的通解：
$y''-y=\sin^2x$.
______`,
      ans: String.raw`$y=C_1e^x+C_2e^{-x}-\frac12+\frac1{10}\cos2x$`,
      exp: String.raw`先把$\sin^2x$降幂为$(1-\cos2x)/2$。左边作用在常数和$\cos2x$上分别乘以$-1$和$-5$，因此特解的两个系数为$-1/2$和$1/10$。齐次部分由$r^2-1=0$给出。`,
      rubric: []
    },
    {
      id: 'o-ch7-8-q2-s1',
      src: 'ch7-8-q2',
      point: ['第7章 微分方程', '常系数线性微分方程与欧拉方程'],
      type: 'fill',
      auto: false,
      score: 2,
      q: String.raw`求下列各微分方程满足已给初值条件的特解：
$y''+y+\sin 2x=0,\ y|_{x=\pi}=1,\ y'|_{x=\pi}=1$
______`,
      ans: String.raw`$y=-\cos x-\frac13\sin x+\frac13\sin2x$`,
      exp: String.raw`把$\sin2x$移到右边后带负号，而$(\sin2x)''+\sin2x=-3\sin2x$，取特解$\sin2x/3$。加上$A\cos x+B\sin x$后在$\pi$处代入，两式为$-A=1,\ -B+2/3=1$。`,
      rubric: []
    },
    {
      id: 'o-ch7-8-q2-s2',
      src: 'ch7-8-q2',
      point: ['第7章 微分方程', '常系数线性微分方程与欧拉方程'],
      type: 'fill',
      auto: false,
      score: 2,
      q: String.raw`求下列各微分方程满足已给初值条件的特解：
$y''-3y'+2y=5,\ y|_{x=0}=1,\ y'|_{x=0}=2$
______`,
      ans: String.raw`$y=-5e^x+\frac72e^{2x}+\frac52$`,
      exp: String.raw`常数$5/2$能让左边等于5。减去它，剩下的齐次解是$Ae^x+Be^{2x}$。初值变成$A+B=-3/2,\ A+2B=2$，相减先解出$B=7/2$。`,
      rubric: []
    },
    {
      id: 'o-ch7-8-q2-s3',
      src: 'ch7-8-q2',
      point: ['第7章 微分方程', '常系数线性微分方程与欧拉方程'],
      type: 'fill',
      auto: false,
      score: 2,
      q: String.raw`求下列各微分方程满足已给初值条件的特解：
$y''-10y'+9y=\mathrm{e}^{2x},\ y|_{x=0}=\dfrac{6}{7},\ y'|_{x=0}=\dfrac{33}{7}$
______`,
      ans: String.raw`$y=\frac12(e^x+e^{9x})-\frac17e^{2x}$`,
      exp: String.raw`特征多项式$(r-1)(r-9)$在2处取值$-7$，所以先写$y=Ae^x+Be^{9x}-e^{2x}/7$。初值给出$A+B=1,\ A+9B=5$，两常数都是$1/2$。`,
      rubric: []
    },
    {
      id: 'o-ch7-8-q2-s4',
      src: 'ch7-8-q2',
      point: ['第7章 微分方程', '常系数线性微分方程与欧拉方程'],
      type: 'fill',
      auto: false,
      score: 2,
      q: String.raw`求下列各微分方程满足已给初值条件的特解：
$y''-y=4x\mathrm{e}^x,\ y|_{x=0}=0,\ y'|_{x=0}=1$
______`,
      ans: String.raw`$y=e^x(x^2-x+1)-e^{-x}$`,
      exp: String.raw`令$y=e^xu$消去右边的指数，得$u''+2u'=4x$。由$u(0)=0$和$u(0)+u'(0)=1$得$u'(0)=1$，故$u'=2x-1+2e^{-2x}$。从0积分到$x$再乘回$e^x$。`,
      rubric: []
    },
    {
      id: 'o-ch7-8-q2-s5',
      src: 'ch7-8-q2',
      point: ['第7章 微分方程', '常系数线性微分方程与欧拉方程'],
      type: 'fill',
      auto: false,
      score: 2,
      q: String.raw`求下列各微分方程满足已给初值条件的特解：
$y''-4y'=5,\ y|_{x=0}=1,\ y'|_{x=0}=0$.
______`,
      ans: String.raw`$y=\frac{11}{16}+\frac5{16}e^{4x}-\frac54x$`,
      exp: String.raw`先求$v=y'$。由$v'-4v=5$知$v+5/4$按$e^{4x}$变化，且$v(0)=0$，故$v=5(e^{4x}-1)/4$。最后用$y=1+\int_0^x v(t)\,dt$恢复函数值。`,
      rubric: []
    },
    {
      id: 'o-ch7-8-q5-s1',
      src: 'ch7-8-q5',
      point: ['第7章 微分方程', '常系数线性微分方程与欧拉方程'],
      type: 'fill',
      auto: false,
      score: 5,
      q: String.raw`一链条悬挂在一钉子上，起动时一端离开钉子 $8\ \mathrm{m}$ 另一端离开钉子 $12\ \mathrm{m}$，分别在以下两种情况下求链条滑下来所需要的时间：
若不计钉子对链条所产生的摩擦力
______`,
      ans: String.raw`$t=\sqrt{10/g}\ln(5+2\sqrt6)\,\mathrm s$`,
      exp: String.raw`设线密度为$\rho$，长端长$x$米。两边重量差给出$20\rho x''=(2x-20)\rho g$。令$k=\sqrt{g/10}$，则$(x-10)''=k^2(x-10)$。由$x(0)=12,\ x'(0)=0$得$x=10+2\cosh(kt)$。滑完时$x=20$，即$\cosh(kt)=5$，取正时间得`,
      rubric: []
    },
    {
      id: 'o-ch7-8-q5-s2',
      src: 'ch7-8-q5',
      point: ['第7章 微分方程', '常系数线性微分方程与欧拉方程'],
      type: 'fill',
      auto: false,
      score: 5,
      q: String.raw`一链条悬挂在一钉子上，起动时一端离开钉子 $8\ \mathrm{m}$ 另一端离开钉子 $12\ \mathrm{m}$，分别在以下两种情况下求链条滑下来所需要的时间：
若摩擦力的大小等于 $1\ \mathrm{m}$ 长的链条所受重力的大小.
______`,
      ans: String.raw`$t=\sqrt{10/g}\ln\frac{19+4\sqrt{22}}3\,\mathrm s$`,
      exp: String.raw`取长端向下为正，长端长$x$米，线密度为$\rho$。摩擦力抵消1米链条的重量，故$20\rho x''=(2x-21)\rho g$。令$k=\sqrt{g/10}$，由$x(0)=12,\ x'(0)=0$得$x=10.5+1.5\cosh(kt)$。令$x=20$，即$\cosh(kt)=19/3$，取正时间得`,
      rubric: []
    }
  ]
};
