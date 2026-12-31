/* 模拟考试客观题版本：由课后习题就地改造，独立id，src指向原题。 */
export default {
  id: 'o-ch5-6',
  name: '总习题五',
  questions: [
    {
      id: 'o-ch5-6-q2',
      src: 'ch5-6-q2',
      point: ['第5章 定积分', '定积分概念与性质'],
      type: 'choice',
      score: 3,
      q: String.raw`设 $F(x)$ 是连续函数 $f(x)$ 的一个原函数，则必有（　）。`,
      opts: [String.raw`$F(x)$ 是偶函数 $\Longleftrightarrow$ $f(x)$ 是奇函数`, String.raw`$F(x)$ 是周期函数 $\Longleftrightarrow$ $f(x)$ 是周期函数`, String.raw`$F(x)$ 是奇函数 $\Longleftrightarrow$ $f(x)$ 是偶函数`, String.raw`$F(x)$ 是单调函数 $\Longleftrightarrow$ $f(x)$ 是单调函数`],
      ans: 'A',
      exp: String.raw`若$F(-x)=F(x)$，两边求导，得$-f(-x)=f(x)$。反过来，若$f$奇，$F(x)-F(0)=\int_0^xf(t)\,dt$是偶函数，加常数仍为偶函数。其他关系各有反例。$f=1+\cos x$每个周期积分为$2\pi$，所以原函数不周期。偶函数$1$有非奇的原函数$x+1$。递增的$2x$有先减后增的原函数$x^2$。`,
      rubric: []
    },
    {
      id: 'o-ch5-6-q3-s1',
      src: 'ch5-6-q3',
      point: ['第5章 定积分', '定积分概念与性质'],
      type: 'fill',
      auto: false,
      score: 2,
      q: String.raw`回答下列问题：
设函数 $f(x)$ 及 $g(x)$ 在区间 $[a,b]$ 上连续，且 $f(x)\geqslant g(x)$，则 $\displaystyle\int_a^b[f(x)-g(x)]\mathrm{d}x$ 在几何上表示什么？
______`,
      ans: String.raw`$x=a$到$x=b$之间，曲线$y=f(x)$与$y=g(x)$所夹的面积。`,
      exp: String.raw`在$x$处竖着切一条，顶部高度$f(x)$减底部高度$g(x)$，就是这条的长度。乘宽度$dx$再累加。题目保证$f\ge g$，每条的面积都非负，即使曲线都在横轴下方也一样。`,
      rubric: []
    },
    {
      id: 'o-ch5-6-q3-s2',
      src: 'ch5-6-q3',
      point: ['第5章 定积分', '定积分概念与性质'],
      type: 'fill',
      auto: false,
      score: 2,
      q: String.raw`回答下列问题：
设函数 $f(x)$ 在区间 $[a,b]$ 上连续，且 $f(x)\geqslant0$，则 $\displaystyle\int_a^b\pi f^2(x)\mathrm{d}x$ 在几何上表示什么？
______`,
      ans: String.raw`$y=f(x)$与$x$轴、$x=a,x=b$围成的区域绕$x$轴旋转一周所得的体积。`,
      exp: String.raw`固定$x$，竖线段长度是$f(x)$，绕横轴转一周扫出一个半径为$f(x)$的圆盘。$\pi f^2(x)$是截面积，再乘薄片厚度$dx$就是体积元。`,
      rubric: []
    },
    {
      id: 'o-ch5-6-q3-s3',
      src: 'ch5-6-q3',
      point: ['第5章 定积分', '定积分概念与性质'],
      type: 'fill',
      auto: false,
      score: 2,
      q: String.raw`回答下列问题：
如果在时刻 $t$ 以 $\varphi(t)$ 的流量（单位时间内流过的流体的体积或质量）向一水池注水，那么 $\displaystyle\int_{t_1}^{t_2}\varphi(t)\mathrm{d}t$ 表示什么？
______`,
      ans: String.raw`从$t_1$到$t_2$注入水池的水的总量。`,
      exp: String.raw`若流量单位是升每秒，一小段时间里注入的水约为$\varphi(t)\Delta t$升。把所有小段相加并取极限得到总体积。若流量按质量计，同样得到总质量。`,
      rubric: []
    },
    {
      id: 'o-ch5-6-q3-s4',
      src: 'ch5-6-q3',
      point: ['第5章 定积分', '定积分概念与性质'],
      type: 'fill',
      auto: false,
      score: 2,
      q: String.raw`回答下列问题：
如果某国人口增长的速率为 $u(t)$，那么 $\displaystyle\int_{T_1}^{T_2}u(t)\mathrm{d}t$ 表示什么？
______`,
      ans: String.raw`人口在$[T_1,T_2]$内的净变化量。`,
      exp: String.raw`用$N(t)$记人口，增长速率是$N'(t)$，积分得到$N(T_2)-N(T_1)$。人口减少的时段会抵消增加的时段，不能把各段的绝对值相加。`,
      rubric: []
    },
    {
      id: 'o-ch5-6-q3-s5',
      src: 'ch5-6-q3',
      point: ['第5章 定积分', '定积分概念与性质'],
      type: 'fill',
      auto: false,
      score: 2,
      q: String.raw`回答下列问题：
如果一公司经营某种产品的边际利润函数为 $P'(x)$，那么 $\displaystyle\int_{1000}^{2000}P'(x)\mathrm{d}x$ 表示什么？
______`,
      ans: String.raw`经营量从1000增至2000时，总利润的变化量$P(2000)-P(1000)$。`,
      exp: String.raw`边际利润表示多经营一个单位带来的利润变化率。积分把这些变化累加起来，起点已有的利润$P(1000)$要扣掉。若只问经营2000件的总利润，还需要知道这个起始值。`,
      rubric: []
    },
    {
      id: 'o-ch5-6-q6',
      src: 'ch5-6-q6',
      point: ['第5章 定积分', '微积分基本公式与定积分计算'],
      type: 'tf',
      score: 2,
      q: String.raw`判断对错：在整个$[-1,1]$上作$u=1/x$代换，可得$\displaystyle\int_{-1}^1\frac{dx}{1+x^2}=\left[-\arctan\frac1x\right]_{-1}^1=-\frac\pi2$。`,
      ans: false,
      exp: String.raw`被积函数处处为正，负值已经暴露了问题。$1/x$在零点断开，$-\arctan(1/x)$从左、右趋近零时分别趋于$\pi/2$、$-\pi/2$，不能跨过这一步跳跃直接代上下限。用$\arctan x$求差才得到$\pi/2$。`,
      rubric: []
    },
    {
      id: 'o-ch5-6-q9-s1',
      src: 'ch5-6-q9',
      point: ['第5章 定积分', '定积分概念与性质'],
      type: 'fill',
      auto: false,
      score: 5,
      q: String.raw`设 $f(x),g(x)$ 在区间 $[a,b]$ 上均连续，证明：
$\left(\displaystyle\int_a^bf(x)g(x)\mathrm{d}x\right)^2\leqslant\displaystyle\int_a^bf^2(x)\mathrm{d}x\cdot\int_a^bg^2(x)\mathrm{d}x$（柯西—施瓦茨不等式）
______`,
      ans: String.raw`记$A=\int_a^bf^2\,dx,B=\int_a^bg^2\,dx,C=\int_a^bfg\,dx$。对任意$t$，$A-2tC+t^2B=\int_a^b(f-tg)^2\,dx\ge0$。若$B>0$，取$t=C/B$得$C^2\le AB$。若$B=0$，连续性给出$g\equiv0$，两边均为零。`,
      exp: String.raw`目标中有三个积分，恰好能组成一个平方的展开式。让$t$可调，取使这个平方积分最小的值，就能把无关参数消掉。这也解释了等号在两函数线性相关时成立。`,
      rubric: []
    },
    {
      id: 'o-ch5-6-q9-s2',
      src: 'ch5-6-q9',
      point: ['第5章 定积分', '定积分概念与性质'],
      type: 'fill',
      auto: false,
      score: 5,
      q: String.raw`设 $f(x),g(x)$ 在区间 $[a,b]$ 上均连续，证明：
$\left(\displaystyle\int_a^b[f(x)+g(x)]^2\mathrm{d}x\right)^{\frac{1}{2}}\leqslant\left(\displaystyle\int_a^bf^2(x)\mathrm{d}x\right)^{\frac{1}{2}}+\left(\displaystyle\int_a^bg^2(x)\mathrm{d}x\right)^{\frac{1}{2}}$（闵可夫斯基不等式）.
______`,
      ans: String.raw`设$A=\sqrt{\int_a^bf^2\,dx},B=\sqrt{\int_a^bg^2\,dx}$。由柯西施瓦茨不等式，$\int_a^bfg\,dx\le AB$。因此$\int_a^b(f+g)^2\,dx\le A^2+2AB+B^2=(A+B)^2$，两边开方即得。`,
      exp: String.raw`两边都非负，可以先比较平方。展开后$f^2$和$g^2$的积分已经相同，真正要估计的是交叉项。它正是积分形式的柯西不等式能控制的那一项。`,
      rubric: []
    },
    {
      id: 'o-ch5-6-q13-s1',
      src: 'ch5-6-q13',
      point: ['第5章 定积分', '微积分基本公式与定积分计算'],
      type: 'fill',
      auto: false,
      score: 5,
      q: String.raw`设 $f(x)$ 在区间 $[a,b]$ 上连续，且 $f(x)>0$，
$$F(x)=\int_a^xf(t)\mathrm{d}t+\int_b^x\frac{\mathrm{d}t}{f(t)},\ x\in[a,b].$$
证明：
$F'(x)\geqslant2$
______`,
      ans: String.raw`$F'(x)=f(x)+1/f(x)$，故$F'(x)-2=(f(x)-1)^2/f(x)\ge0$。`,
      exp: String.raw`两个积分的上限同为$x$，下限都是常数，求导时不会因第二个下限较大而多出负号。一个正数加上它的倒数至少为$2$，恰在$f(x)=1$时取等号。`,
      rubric: []
    },
    {
      id: 'o-ch5-6-q13-s2',
      src: 'ch5-6-q13',
      point: ['第5章 定积分', '微积分基本公式与定积分计算'],
      type: 'fill',
      auto: false,
      score: 5,
      q: String.raw`设 $f(x)$ 在区间 $[a,b]$ 上连续，且 $f(x)>0$，
$$F(x)=\int_a^xf(t)\mathrm{d}t+\int_b^x\frac{\mathrm{d}t}{f(t)},\ x\in[a,b].$$
证明：
方程 $F(x)=0$ 在区间 $(a,b)$ 内有且仅有一个根.
______`,
      ans: String.raw`$F(a)=-\int_a^b\frac{dt}{f(t)}<0$，$F(b)=\int_a^bf(t)\,dt>0$。连续性保证开区间内有零点，$F'(x)=f(x)+1/f(x)>0$保证它只有一个。`,
      exp: String.raw`“有且仅有”要分开验证。代入两端时各有一个积分消失，剩下两个的方向相反，给出存在性。要排除多次过零，利用严格递增就够了。`,
      rubric: []
    }
  ]
};
