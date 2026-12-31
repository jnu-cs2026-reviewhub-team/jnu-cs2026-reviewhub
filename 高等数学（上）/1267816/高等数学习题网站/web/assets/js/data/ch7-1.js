/* 高等数学第7章 习题7-1 微分方程的基本概念。（7题）。 */
export default {
  id: 'ch7-1',
  name: '习题7-1 微分方程的基本概念',
  questions: [
    {
      id: 'ch7-1-q1',
      point: ['第7章 微分方程', '微分方程基本概念与可分离变量方程'],
      type: 'calc',
      score: 10,
      q: String.raw`试说出下列各微分方程的阶数：
(1) $x(y')^2-2yy'+x=0$；　　(2) $x^2y''-xy'+y=0$；
(3) $xy'''+2y''+x^2y=0$；　　(4) $(7x-6y)\mathrm{d}x+(x+y)\mathrm{d}y=0$；
(5) $L\dfrac{\mathrm{d}^2Q}{\mathrm{d}t^2}+R\dfrac{\mathrm{d}Q}{\mathrm{d}t}+\dfrac{Q}{C}=0$；　　(6) $\dfrac{\mathrm{d}\rho}{\mathrm{d}\theta}+\rho=\sin^2\theta$.`,
      ans: String.raw`(1)一阶。$(y')^2$是把一阶导数平方，仍然只求导一次。
(2)二阶。最高导数是$y''$。
(3)三阶。首项含$y'''$。
(4)一阶。把微分式写成$(x+y)y'+7x-6y=0$即可看出。
(5)二阶。未知量是$Q(t)$，最高项为$d^2Q/dt^2$。
(6)一阶。$\rho$只对$\theta$求了一次导，右端正弦的平方与阶数无关。`,
      exp: String.raw`圈出每个方程里求导次数最多的项。导数外面还有平方时，先问它到底对未知函数求了几次导。`,
      rubric: [
        {text: String.raw`区分导数的阶与幂`, score: 3},
        {text: String.raw`从撇号判断最高阶`, score: 3},
        {text: String.raw`把微分形式还原为导数`, score: 2},
        {text: String.raw`识别电荷、极径的导数`, score: 2}
      ]
    },
    {
      id: 'ch7-1-q2',
      point: ['第7章 微分方程', '微分方程基本概念与可分离变量方程'],
      type: 'calc',
      score: 10,
      q: String.raw`指出下列各题中的函数是否为所给微分方程的解：
(1) $xy'=2y,y=5x^2$；
(2) $y''+y=0,y=3\sin x-4\cos x$；
(3) $y''-2y'+y=0,y=x^2\mathrm{e}^x$；
(4) $y''-(\lambda_1+\lambda_2)y'+\lambda_1\lambda_2y=0,y=C_1\mathrm{e}^{\lambda_1x}+C_2\mathrm{e}^{\lambda_2x}$.`,
      ans: String.raw`(1)是。$xy'=x(10x)=10x^2=2y$。
(2)是。正弦、余弦求两次导都变成自身的相反数，所以$y''=-y$。
(3)否。先算$y'-y=2xe^x$，再对它求导并减去它自身，得$y''-2y'+y=2e^x\ne0$。
(4)是。将$e^{\lambda x}$代入左边，会得到$[\lambda^2-(\lambda_1+\lambda_2)\lambda+\lambda_1\lambda_2]e^{\lambda x}=(\lambda-\lambda_1)(\lambda-\lambda_2)e^{\lambda x}$。取任一给定指数都为零，线性组合也为零。`,
      exp: String.raw`验证只需代回。遇到指数函数时，求导相当于给原函数乘一个数。遇到多项式乘$e^x$，先看看求导再减原函数还剩什么。`,
      rubric: [
        {text: String.raw`一次求导核对等式`, score: 2},
        {text: String.raw`利用二阶导数验证三角函数`, score: 2},
        {text: String.raw`求出指数乘积代入后的非零项`, score: 3},
        {text: String.raw`用指数系数多项式验证线性组合`, score: 3}
      ]
    },
    {
      id: 'ch7-1-q3',
      point: ['第7章 微分方程', '微分方程基本概念与可分离变量方程'],
      type: 'calc',
      score: 10,
      q: String.raw`在下列各题中，验证所给二元方程所确定的函数为所给微分方程的解：
(1) $(x-2y)y'=2x-y,x^2-xy+y^2=C$；
(2) $(xy-x)y''+xy'^2+yy'-2y'=0,y=\ln(xy)$.`,
      ans: String.raw`(1) 在方程 $x^2-xy+y^2=C$ 两端对 $x$ 求导，得
$$2x-(y+xy')+2yy'=0,$$
即 $(x-2y)y'=2x-y$. 故所给二元方程所确定的函数是微分方程的解.
(2) 在方程 $y=\ln(xy)$ 两端对 $x$ 求导，得
$$y'=\frac{y+xy'}{xy},$$
即 $(xy-x)y'-y=0$，再在上式两端对 $x$ 求导，得
$$(y+xy'-1)y'+(xy-x)y''-y'=0,$$
即 $(xy-x)y''+xy'^2+yy'-2y'=0$. 故所给二元方程所确定的函数是所给微分方程的解.`,
      exp: String.raw`把$y$当成$x$的函数逐次求导。第(2)问先清除分母再求第二次导数，能少用一次商法则。`,
      rubric: [
        {text: String.raw`隐式二次式求导并整理`, score: 4},
        {text: String.raw`对数求导后清除分母`, score: 3},
        {text: String.raw`再次用乘积法则还原二阶方程`, score: 3}
      ]
    },
    {
      id: 'ch7-1-q4',
      point: ['第7章 微分方程', '微分方程基本概念与可分离变量方程'],
      type: 'calc',
      score: 10,
      q: String.raw`在下列各题中，确定函数关系式中所含的参数，使函数满足所给的初值条件：
(1) $x^2-y^2=C,y|_{x=0}=5$；
(2) $y=(C_1+C_2x)\mathrm{e}^{2x},y|_{x=0}=0,y'|_{x=0}=1$；
(3) $y=C_1\sin(x-C_2),y|_{x=\pi}=1,y'|_{x=\pi}=0$.`,
      ans: String.raw`(1)代入$(0,5)$得$C=0^2-5^2=-25$，过该点的是正支$y=\sqrt{x^2+25}$。
(2)由$y(0)=C_1$得$C_1=0$。再算$y'(0)=C_2+2C_1=1$，故$C_2=1$，$y=xe^{2x}$。
(3)初值给出$C_1\sin C_2=1$和$-C_1\cos C_2=0$。因$C_1\ne0$，必有$C_2=\pi/2+k\pi$，于是$C_1=(-1)^k\ (k\in\mathbb Z)$。代回均得$y=-\cos x$。`,
      exp: String.raw`先用函数值固定一部分参数，再用导数值。第(3)问中，同一条正弦曲线可能有多组振幅和相位。`,
      rubric: [
        {text: String.raw`代入并确定分支`, score: 2},
        {text: String.raw`对指数乘积应用两个初值`, score: 3},
        {text: String.raw`解出相位、振幅及同一条曲线`, score: 5}
      ]
    },
    {
      id: 'ch7-1-q5',
      point: ['第7章 微分方程', '微分方程基本概念与可分离变量方程'],
      type: 'calc',
      score: 10,
      q: String.raw`写出由下列条件确定的曲线所满足的微分方程：
(1) 曲线在点 $(x,y)$ 处的切线的斜率等于该点横坐标的平方；
(2) 曲线上点 $P(x,y)$ 处的法线与 $x$ 轴的交点为 $Q$，且线段 $PQ$ 被 $y$ 轴平分.`,
      ans: String.raw`(1)将“斜率”换成导数，“横坐标的平方”换成$x^2$，得$y'=x^2$。
(2)设$Q=(u,0)$，中点横坐标为$(x+u)/2=0$，得到$u=-x$。法线向量$\overrightarrow{QP}=(2x,y)$与切线方向$(1,y')$正交，故$2x+yy'=0$。`,
      exp: String.raw`第(2)问先由中点条件确定$Q$的横坐标。法线方向和切线方向垂直，用向量点乘就不用除以斜率。`,
      rubric: [
        {text: String.raw`斜率写成导数`, score: 3},
        {text: String.raw`由中点找横轴交点`, score: 3},
        {text: String.raw`用法线垂直切线建立方程`, score: 4}
      ]
    },
    {
      id: 'ch7-1-q6',
      point: ['第7章 微分方程', '微分方程基本概念与可分离变量方程'],
      type: 'calc',
      score: 6,
      q: String.raw`用微分方程表示一物理命题：某种气体的压强 $p$ 对于温度 $T$ 的变化率与压强成正比，与温度的平方成反比.`,
      ans: String.raw`变化率是$dp/dT$。固定温度时，压强加倍会让变化率加倍，故分子含$p$。固定压强时，温度加倍会让变化率变为四分之一，故分母为$T^2$。合起来是$\frac{dp}{dT}=k\frac p{T^2}$。`,
      exp: String.raw`先确定谁随谁变化。把正比和反比分别写成乘法和除法，比例常数只用一个。`,
      rubric: [
        {text: String.raw`确定因变量和自变量`, score: 2},
        {text: String.raw`写出正比因子`, score: 2},
        {text: String.raw`写出反比的平方项及常数`, score: 2}
      ]
    },
    {
      id: 'ch7-1-q7',
      point: ['第7章 微分方程', '微分方程基本概念与可分离变量方程'],
      type: 'calc',
      score: 8,
      q: String.raw`一个半球体形状的雪堆，其体积融化率与半球面面积 $A$ 成正比，比例系数 $k>0$. 假设在融化过程中雪堆始终保持半球体形状，已知半径为 $r_0$ 的雪堆在开始融化的 3 小时内，融化了其体积的 $\dfrac{7}{8}$，问雪堆全部融化需要多少小时？`,
      ans: String.raw`$V=\frac23\pi r^3$，所以$V'=2\pi r^2r'$。融化时$V'=-k(2\pi r^2)$。只要雪还没化完，约去表面积得$r'=-k$，半径等速缩小。三小时后体积只剩$1/8$，对应半径为原来的一半。剩下一半半径再用三小时，故共需$6$小时。`,
      exp: String.raw`融掉七分之八之后，剩下的半径占原来的几分之几？再把体积对时间的导数写成半径变化率，看能约掉什么。`,
      rubric: [
        {text: String.raw`由体积变化和表面积得半径变化率`, score: 3},
        {text: String.raw`把剩余体积比换成半径比`, score: 3},
        {text: String.raw`按匀速求总时间`, score: 2}
      ]
    }
  ]
};
