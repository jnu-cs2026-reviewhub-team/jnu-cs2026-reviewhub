/* 模拟考试客观题版本：由课后习题就地改造，独立id，src指向原题。 */
export default {
  id: 'o-ch7-11',
  name: '总习题七',
  questions: [
    {
      id: 'o-ch7-11-q1-s1',
      src: 'ch7-11-q1',
      point: ['第7章 微分方程', '微分方程综合应用'],
      type: 'fill',
      score: 3,
      q: String.raw`微分方程$xy'''+2x^2(y')^2+x^3y=x^4+1$是______阶方程。`,
      ans: String.raw`3`,
      exp: String.raw`看最高阶的导数$y'''$。$(y')^2$表示把一阶导数平方，$x^4$是自变量的幂，两者都不决定方程的阶。`,
      rubric: []
    },
    {
      id: 'o-ch7-11-q1-s2',
      src: 'ch7-11-q1',
      point: ['第7章 微分方程', '微分方程综合应用'],
      type: 'choice',
      score: 3,
      q: String.raw`记$\mu=e^{\int P(x)\,dx}$。一阶线性方程$y'+P(x)y=Q(x)$的通解是（　）。`,
      opts: [String.raw`$y=\mu(\int Q/\mu\,dx+C)$`, String.raw`$y=\mu^{-1}(\int \mu Q\,dx+C)$`, String.raw`$y=\mu^{-1}(\int Q\,dx+C)$`, String.raw`$y=\mu^{-1}\int\mu Q\,dx+C$`],
      ans: 'B',
      exp: String.raw`希望把左边凑成一个乘积的导数，就需要$\mu'=P\mu$。两边同乘$\mu$后得到$(\mu y)'=\mu Q$。先积分，再把包括常数$C$在内的右边整体除以$\mu$。`,
      rubric: []
    },
    {
      id: 'o-ch7-11-q1-s3',
      src: 'ch7-11-q1',
      point: ['第7章 微分方程', '微分方程综合应用'],
      type: 'fill',
      auto: false,
      score: 3,
      q: String.raw`积分方程$y(x)=\int_{x_0}^x f(t,y(t))\,dt$等价的微分方程初值问题是______。`,
      ans: String.raw`$y'=f(x,y),\quad y(x_0)=0$`,
      exp: String.raw`求导能读出变化率，但会丢掉一个常数。把$x=x_0$代回原式，上下限重合，积分为零。这就是缺少的初值。`,
      rubric: []
    },
    {
      id: 'o-ch7-11-q1-s4',
      src: 'ch7-11-q1',
      point: ['第7章 微分方程', '微分方程综合应用'],
      type: 'fill',
      auto: false,
      score: 3,
      q: String.raw`已知$1,x,x^2$是同一二阶非齐次线性微分方程的三个解，它的通解是______。`,
      ans: String.raw`$y=1+C_1(x-1)+C_2(x^2-1)$`,
      exp: String.raw`留下1作特解，另两个解都减去1，方程右边便相消。所得$x-1$和$x^2-1$次数不同，不可能互为常数倍。二阶齐次方程恰好需要这两个独立的解。`,
      rubric: []
    },
    {
      id: 'o-ch7-11-q2',
      src: 'ch7-11-q2',
      point: ['第7章 微分方程', '线性微分方程解的结构'],
      type: 'choice',
      score: 3,
      q: String.raw`设非齐次线性微分方程 $y'+P(x)y=Q(x)$ 有两个不同的解 $y_1(x),y_2(x)$，$C$ 为任意常数，则该方程的通解是（　）。`,
      opts: [String.raw`$y_1(x)+C[y_1(x)+y_2(x)]$`, String.raw`$C[y_1(x)-y_2(x)]$`, String.raw`$C[y_1(x)+y_2(x)]$`, String.raw`$y_1(x)+C[y_1(x)-y_2(x)]$`],
      ans: 'D',
      exp: String.raw`若把$y_1,y_2$作线性组合，代回左边就会得到同样系数组合的$Q$。要让右边仍为$Q$，两个系数之和必须是1。写成$(1+C)y_1-Cy_2$，恰好既保留一个特解，又允许两个解的差任意伸缩。`,
      rubric: []
    },
    {
      id: 'o-ch7-11-q3-s1',
      src: 'ch7-11-q3',
      point: ['第7章 微分方程', '微分方程综合应用'],
      type: 'fill',
      auto: false,
      score: 5,
      q: String.raw`求以下各式所表示的函数为通解的微分方程：
$(x+C)^2+y^2=1$（其中 $C$ 为任意常数）
______`,
      ans: String.raw`$y^2[1+(y')^2]=1$`,
      exp: String.raw`对圆的方程求导，得到$2(x+C)+2yy'=0$。原式里需要的是$(x+C)^2$，直接用$(-yy')^2$替换即可。`,
      rubric: []
    },
    {
      id: 'o-ch7-11-q3-s2',
      src: 'ch7-11-q3',
      point: ['第7章 微分方程', '微分方程综合应用'],
      type: 'fill',
      auto: false,
      score: 5,
      q: String.raw`求以下各式所表示的函数为通解的微分方程：
$y=C_1\mathrm{e}^x+C_2\mathrm{e}^{2x}$（其中 $C_1,C_2$ 为任意常数）.
______`,
      ans: String.raw`$y''-3y'+2y=0$`,
      exp: String.raw`导数减去原函数会消去$C_1e^x$，得到$y'-y=C_2e^{2x}$。剩下的式子求导等于自身的两倍，也就是$y''-y'=2(y'-y)$。`,
      rubric: []
    },
    {
      id: 'o-ch7-11-q11-s1',
      src: 'ch7-11-q11',
      point: ['第7章 微分方程', '常系数线性微分方程与欧拉方程'],
      type: 'fill',
      auto: false,
      score: 5,
      q: String.raw`求下列欧拉方程的通解：
$x^2y''+3xy'+y=0$
______`,
      ans: String.raw`$y=(C_1+C_2\ln|x|)/x,\quad x\ne0$`,
      exp: String.raw`在不跨过零点的区间上，取$t=\ln|x|$，则$xy'=y_t,\ x^2y''=y_{tt}-y_t$。原式变为$y_{tt}+2y_t+y=0$，重根$-1$给出$(A+Bt)e^{-t}$。换回$x$，符号可并入常数。`,
      rubric: []
    },
    {
      id: 'o-ch7-11-q11-s2',
      src: 'ch7-11-q11',
      point: ['第7章 微分方程', '常系数线性微分方程与欧拉方程'],
      type: 'fill',
      auto: false,
      score: 5,
      q: String.raw`求下列欧拉方程的通解：
$x^2y''-4xy'+6y=x$.
______`,
      ans: String.raw`$y=C_1x^2+C_2x^3+x/2,\quad x\ne0$`,
      exp: String.raw`代入幂函数，倍数因子是$r(r-1)-4r+6=(r-2)(r-3)$。取2和3得两个齐次解。一次幂的倍数因子是2，故要产生右边的$x$，只需加$x/2$。`,
      rubric: []
    },
    {
      id: 'o-ch7-11-q12-s1',
      src: 'ch7-11-q12',
      point: ['第7章 微分方程', '常系数线性微分方程与欧拉方程'],
      type: 'fill',
      auto: false,
      score: 5,
      q: String.raw`求下列常系数线性微分方程组的通解：
$\begin{cases}\dfrac{\mathrm{d}x}{\mathrm{d}t}+2\dfrac{\mathrm{d}y}{\mathrm{d}t}+y=0,\\ 3\dfrac{\mathrm{d}x}{\mathrm{d}t}+2x+4\dfrac{\mathrm{d}y}{\mathrm{d}t}+3y=t;\end{cases}$
______`,
      ans: String.raw`$y=(A+Bt)e^{-t}-\frac12,\quad x=(B-A-Bt)e^{-t}+\frac t2$`,
      exp: String.raw`第二式减去第一式的3倍，得$2x-2y'=t$。把$x=y'+t/2$代入第一式，得$y''+2y'+y=-1/2$。重根$-1$给$(A+Bt)e^{-t}$，常数特解是$-1/2$，再由$y'$求$x$。`,
      rubric: []
    },
    {
      id: 'o-ch7-11-q12-s2',
      src: 'ch7-11-q12',
      point: ['第7章 微分方程', '常系数线性微分方程与欧拉方程'],
      type: 'fill',
      auto: false,
      score: 5,
      q: String.raw`求下列常系数线性微分方程组的通解：
$\begin{cases}\dfrac{\mathrm{d}^2x}{\mathrm{d}t^2}+2\dfrac{\mathrm{d}x}{\mathrm{d}t}+x+\dfrac{\mathrm{d}y}{\mathrm{d}t}+y=0,\\ \dfrac{\mathrm{d}x}{\mathrm{d}t}+x+\dfrac{\mathrm{d}^2y}{\mathrm{d}t^2}+2\dfrac{\mathrm{d}y}{\mathrm{d}t}+y=\mathrm{e}^t.\end{cases}$
______`,
      ans: String.raw`$x=(u+v)/2,\ y=(u-v)/2$，其中$u=Ae^{-t}+Be^{-2t}+e^t/6,\quad v=C+De^{-t}-e^t/2$`,
      exp: String.raw`令$u=x+y,\ v=x-y$，两式相加得$u''+3u'+2u=e^t$，相减得$v''+v'=-e^t$。前者特征根$-1,-2$，后者为$0,-1$。分别代入$e^t$，左边倍数为6和2，而右边符号相反。`,
      rubric: []
    }
  ]
};
