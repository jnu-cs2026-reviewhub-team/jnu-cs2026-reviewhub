/* 模拟考试客观题版本：由课后习题就地改造，独立id，src指向原题。 */
export default {
  id: 'o-ch7-1',
  name: '习题7-1 微分方程的基本概念',
  questions: [
    {
      id: 'o-ch7-1-q2',
      src: 'ch7-1-q2',
      point: ['第7章 微分方程', '微分方程基本概念与可分离变量方程'],
      type: 'tf',
      score: 2,
      q: String.raw`判断：$y=x^2\mathrm{e}^x$ 是微分方程 $y''-2y'+y=0$ 的解。`,
      ans: false,
      exp: String.raw`把方程左边写成$(y'-y)'-(y'-y)$。代入给定函数先得$y'-y=2xe^x$，再做一次相同的运算剩下$2e^x$。它不为零。这个方程能消掉的是乘在$e^x$前的一次多项式，二次项经过两次求导还剩常数。`,
      rubric: []
    },
    {
      id: 'o-ch7-1-q3-s1',
      src: 'ch7-1-q3',
      point: ['第7章 微分方程', '微分方程基本概念与可分离变量方程'],
      type: 'fill',
      auto: false,
      score: 5,
      q: String.raw`在下列各题中，验证所给二元方程所确定的函数为所给微分方程的解：
$(x-2y)y'=2x-y,x^2-xy+y^2=C$
______`,
      ans: String.raw`$2x-y-xy'+2yy'=0$，整理为$(x-2y)y'=2x-y$。`,
      exp: String.raw`常数$C$求导后消失。容易漏的是$xy$里的$y$也随$x$变，所以$(xy)'=y+xy'$。把含$y'$的项移到同一边，就能对照题中的方程。`,
      rubric: []
    },
    {
      id: 'o-ch7-1-q3-s2',
      src: 'ch7-1-q3',
      point: ['第7章 微分方程', '微分方程基本概念与可分离变量方程'],
      type: 'fill',
      auto: false,
      score: 5,
      q: String.raw`在下列各题中，验证所给二元方程所确定的函数为所给微分方程的解：
$(xy-x)y''+xy'^2+yy'-2y'=0,y=\ln(xy)$.
______`,
      ans: String.raw`一次求导得到$(xy-x)y'-y=0$，二次求导得$(xy-x)y''+x(y')^2+yy'-2y'=0$。`,
      exp: String.raw`由$y'=(y+xy')/(xy)$先清分母。第二次求导时，$(xy-x)'=y+xy'-1$，乘上$y'$后有一个$-y'$。另一个来自最后的$-y$，这就是系数$-2$的来源。`,
      rubric: []
    },
    {
      id: 'o-ch7-1-q4-s1',
      src: 'ch7-1-q4',
      point: ['第7章 微分方程', '微分方程基本概念与可分离变量方程'],
      type: 'fill',
      auto: false,
      score: 3,
      q: String.raw`在下列各题中，确定函数关系式中所含的参数，使函数满足所给的初值条件：
$x^2-y^2=C,y|_{x=0}=5$
______`,
      ans: String.raw`$C=-25$。`,
      exp: String.raw`初值直接给出曲线经过$(0,5)$。代入$x^2-y^2$时，平方的是$5$，平方项前面的减号要保留。若把曲线解出$y$，初值还选定正根。`,
      rubric: []
    },
    {
      id: 'o-ch7-1-q4-s2',
      src: 'ch7-1-q4',
      point: ['第7章 微分方程', '微分方程基本概念与可分离变量方程'],
      type: 'fill',
      auto: false,
      score: 3,
      q: String.raw`在下列各题中，确定函数关系式中所含的参数，使函数满足所给的初值条件：
$y=(C_1+C_2x)\mathrm{e}^{2x},y|_{x=0}=0,y'|_{x=0}=1$
______`,
      ans: String.raw`$C_1=0,\ C_2=1$。`,
      exp: String.raw`因$e^0=1$，代入函数值得$C_1=0$。求导要对两因子分别求导，得到$y'(0)=C_2+2C_1$。代入斜率$1$便确定了$C_2$。`,
      rubric: []
    },
    {
      id: 'o-ch7-1-q4-s3',
      src: 'ch7-1-q4',
      point: ['第7章 微分方程', '微分方程基本概念与可分离变量方程'],
      type: 'fill',
      auto: false,
      score: 3,
      q: String.raw`在下列各题中，确定函数关系式中所含的参数，使函数满足所给的初值条件：
$y=C_1\sin(x-C_2),y|_{x=\pi}=1,y'|_{x=\pi}=0$.
______`,
      ans: String.raw`$C_2=\pi/2+k\pi,\ C_1=(-1)^k\ (k\in\mathbb Z)$，曲线均为$y=-\cos x$。`,
      exp: String.raw`函数值非零，所以$C_1$不可能是零。导数在$\pi$处为零只能来自$\cos(\pi-C_2)=0$。相位每多$\pi$，正弦就反号，振幅也要反号，才能使函数值始终为$1$。`,
      rubric: []
    },
    {
      id: 'o-ch7-1-q5-s1',
      src: 'ch7-1-q5',
      point: ['第7章 微分方程', '微分方程基本概念与可分离变量方程'],
      type: 'fill',
      auto: false,
      score: 5,
      q: String.raw`写出由下列条件确定的曲线所满足的微分方程：
曲线在点 $(x,y)$ 处的切线的斜率等于该点横坐标的平方
______`,
      ans: String.raw`$y'=x^2$。`,
      exp: String.raw`切线斜率描述的是曲线在当前点的变化率，因此用$dy/dx$。题中给的是斜率随横坐标的关系，纵坐标本身不必等于$x^2$。`,
      rubric: []
    },
    {
      id: 'o-ch7-1-q5-s2',
      src: 'ch7-1-q5',
      point: ['第7章 微分方程', '微分方程基本概念与可分离变量方程'],
      type: 'fill',
      auto: false,
      score: 5,
      q: String.raw`写出由下列条件确定的曲线所满足的微分方程：
曲线上点 $P(x,y)$ 处的法线与 $x$ 轴的交点为 $Q$，且线段 $PQ$ 被 $y$ 轴平分.
______`,
      ans: String.raw`$2x+yy'=0$。`,
      exp: String.raw`中点在纵轴上，所以$P,Q$的横坐标互为相反数，$Q=(-x,0)$。向量$(2x,y)$沿法线，$(1,y')$沿切线，二者点积为零，便得到所求关系。`,
      rubric: []
    },
    {
      id: 'o-ch7-1-q6',
      src: 'ch7-1-q6',
      point: ['第7章 微分方程', '微分方程基本概念与可分离变量方程'],
      type: 'choice',
      score: 2,
      q: String.raw`压强$p$对温度$T$的变化率与$p$成正比，与$T$的平方成反比。比例常数为$k$，相应的微分方程为（　）。`,
      opts: [String.raw`$\frac{dp}{dT}=kpT^2$`, String.raw`$\frac{dp}{dT}=\frac{kp}T$`, String.raw`$\frac{dp}{dT}=\frac{kT^2}{p}$`, String.raw`$\frac{dp}{dT}=\frac{kp}{T^2}$`],
      ans: 'D',
      exp: String.raw`先固定温度看压强，$p$增大一倍时变化率也要增大一倍，故$p$作乘数。再固定压强看温度，$T$变成原来的两倍时变化率变成四分之一，故要除以$T^2$。`,
      rubric: []
    }
  ]
};
