/* 高等数学第3章 习题3-7 曲率。（11题）。 */
export default {
  id: 'ch3-7',
  name: '习题3-7 曲率',
  questions: [
    {
      id: 'ch3-7-q1',
      point: ['第3章 微分中值定理与导数的应用', '函数图形与曲率'],
      type: 'calc',
      score: 6,
      q: String.raw`求椭圆 $4x^2+y^2=4$ 在点 $(0,2)$ 处的曲率。`,
      ans: String.raw`对$4x^2+y^2=4$求导得$4x+yy'=0$，在$(0,2)$处有$y'=0$。再求导得$4+(y')^2+yy''=0$，代入得$y''=-2$。此时分母为1，曲率$K=|y''|/(1+y'^2)^{3/2}=2$。`,
      exp: String.raw`椭圆顶端切线水平。对方程求导两次，每次只代入这个点，能省去化简整个椭圆的导数。`,
      rubric: [
        {text: String.raw`求出顶点处的斜率`, score: 2},
        {text: String.raw`对$yy'$用乘积法则求出二阶导`, score: 2},
        {text: String.raw`取绝对值得到曲率`, score: 2}
      ]
    },
    {
      id: 'ch3-7-q2',
      point: ['第3章 微分中值定理与导数的应用', '函数图形与曲率'],
      type: 'calc',
      score: 6,
      q: String.raw`求曲线 $y=\ln\sec x$ 在点 $(x,y)$ 处的曲率及曲率半径。`,
      ans: String.raw`原式要求$\sec x>0$，因此$\cos x>0$。写成$y=-\ln\cos x$，有$y'=\tan x,\ y''=\sec^2x$。于是$$K=\frac{\sec^2x}{(1+\tan^2x)^{3/2}}=\frac1{\sec x}=\cos x,\qquad \rho=\frac1K=\sec x.$$`,
      exp: String.raw`先看$\ln$要求$\cos x$取什么符号。求导后用$1+\tan^2x=\sec^2x$，分母的三次方就好处理了。`,
      rubric: [
        {text: String.raw`由对数求出两阶导数`, score: 2},
        {text: String.raw`用三角恒等式化简曲率`, score: 2},
        {text: String.raw`在定义域内求出半径`, score: 2}
      ]
    },
    {
      id: 'ch3-7-q3',
      point: ['第3章 微分中值定理与导数的应用', '函数图形与曲率'],
      type: 'calc',
      score: 6,
      q: String.raw`求抛物线 $y=x^2-4x+3$ 在其顶点处的曲率及曲率半径。`,
      ans: String.raw`抛物线的顶点为 $(2,-1)$，$y'=2x-4,y''=2$.
抛物线 $y=x^2-4x+3$ 在其顶点处的曲率
$$K=\frac{|y''|}{(1+y'^2)^{3/2}}\Big|_{(2,-1)}=2,$$
曲率半径 $\rho=\dfrac{1}{K}=\dfrac{1}{2}$.`,
      exp: String.raw`把抛物线配方，先找切线水平的位置。曲率和曲率半径互为倒数，算出其中一个即可。`,
      rubric: [
        {text: String.raw`定位顶点$(2,-1)$`, score: 2},
        {text: String.raw`在顶点用$y'=0,y''=2$算曲率`, score: 2},
        {text: String.raw`取倒数求半径`, score: 2}
      ]
    },
    {
      id: 'ch3-7-q4',
      point: ['第3章 微分中值定理与导数的应用', '函数图形与曲率'],
      type: 'calc',
      score: 6,
      q: String.raw`求曲线 $x=a\cos^3 t,y=a\sin^3 t$ 在 $t=t_0$ 相应的点处的曲率。`,
      ans: String.raw`$x'_t=-3a\cos^2t\sin t,\ y'_t=3a\sin^2t\cos t$。在正则点，斜率为$-\tan t$，所以切线倾角$\alpha$在局部可写为$-t+k\pi$，有$|d\alpha/dt|=1$。又$ds/dt=\sqrt{(x'_t)^2+(y'_t)^2}=3|a\sin t\cos t|$，于是$$K=\left|\frac{d\alpha}{ds}\right|_{t=t_0}=\frac{2}{3|a\sin 2t_0|}.$$当$a\ne0$且$\sin 2t_0=0$时曲线有尖点，沿曲线靠近它时曲率趋于无穷大。`,
      exp: String.raw`沿参数$t$走一小段，曲率就是切线方向改变的快慢除以走过的速度。先把$y'_t/x'_t$约成一个三角函数。`,
      rubric: [
        {text: String.raw`对参数求导并求出速度`, score: 2},
        {text: String.raw`求出倾角变化率或等价的二阶导数`, score: 2},
        {text: String.raw`给出正则点曲率并处理绝对值`, score: 2}
      ]
    },
    {
      id: 'ch3-7-q5',
      point: ['第3章 微分中值定理与导数的应用', '单调性、极值与最值'],
      type: 'calc',
      score: 6,
      q: String.raw`对数曲线 $y=\ln x$ 上哪一点处的曲率半径最小？求出该点处的曲率半径。`,
      ans: String.raw`由$y'=1/x,\ y''=-1/x^2$和$x>0$得$\rho=(1+x^2)^{3/2}/x$。取对数后求导，$$\frac{\rho'}{\rho}=\frac{3x}{1+x^2}-\frac1x=\frac{2x^2-1}{x(1+x^2)}.$$半径为正，故在$x=1/\sqrt2$左侧递减、右侧递增。最小半径为$3\sqrt3/2$，对应的点为$(1/\sqrt2,-\tfrac12\ln2)$。`,
      exp: String.raw`先把半径写成$x$的函数。若不想对分式求导，可以对$\ln\rho$求导。最后别忘了用$x$找回纵坐标。`,
      rubric: [
        {text: String.raw`把半径写成$x$的函数`, score: 2},
        {text: String.raw`比较驻点两侧的变化趋势`, score: 2},
        {text: String.raw`求出点的两个坐标和最小半径`, score: 2}
      ]
    },
    {
      id: 'ch3-7-q6',
      point: ['第3章 微分中值定理与导数的应用', '单调性、极值与最值'],
      type: 'calc',
      score: 8,
      q: String.raw`证明曲线 $y=a\operatorname{ch}\dfrac{x}{a}$ 在点 $(x,y)$ 处的曲率半径为 $\dfrac{y^2}{a}$。`,
      ans: String.raw`设$u=x/a$。求导得$y'=\operatorname{sh}u,\ y''=\operatorname{ch}u/a$。由于$\operatorname{ch}u>0$，$$\rho=\frac{(1+\operatorname{sh}^2u)^{3/2}}{|\operatorname{ch}u/a|}=|a|\operatorname{ch}^2u=\frac{y^2}{|a|}.$$题中结论取$a>0$，此时$\rho=y^2/a$。`,
      exp: String.raw`令$u=x/a$，用$\operatorname{ch}^2u-\operatorname{sh}^2u=1$凑出$1+y'^2$。半径一定为正，留意$a$的符号。`,
      rubric: [
        {text: String.raw`求出双曲函数的一阶和二阶导数`, score: 3},
        {text: String.raw`用双曲恒等式化简半径`, score: 3},
        {text: String.raw`用$y$表示并说明$a$的符号`, score: 2}
      ]
    },
    {
      id: 'ch3-7-q7',
      point: ['第3章 微分中值定理与导数的应用', '函数图形与曲率'],
      type: 'calc',
      score: 8,
      q: String.raw`一飞机沿抛物线路径 $y=\dfrac{x^2}{10\ 000}$（$y$ 轴铅直向上，单位为 $\mathrm{m}$）做俯冲飞行。在坐标原点 $O$ 处飞机的速度为 $v=200\ \mathrm{m/s}$。飞行员体重 $G=70\ \mathrm{kg}$。求飞机俯冲至最低点即原点 $O$ 处时座椅对飞行员的反力。`,
      ans: String.raw`原点处$y'=0,\ y''=1/5000$，所以$\rho=5000\,\mathrm m$。飞机在这里开始向上转弯，加速度向上，大小为$v^2/\rho=200^2/5000=8\,\mathrm{m/s^2}$。对质量为$70\,\mathrm{kg}$的飞行员列式，座椅支持力$N$与重力满足$N-mg=mv^2/\rho$，因此$N=70(9.8+8)=1246\,\mathrm N$，方向竖直向上。`,
      exp: String.raw`最低点的速度水平，曲率中心在上方。画飞行员的受力图，哪个力向上，哪个向下？向心力由它们的差提供。`,
      rubric: [
        {text: String.raw`求出最低点的曲率半径`, score: 3},
        {text: String.raw`向上为正列出$N-mg=mv^2/\rho$`, score: 3},
        {text: String.raw`算出反力的大小和方向`, score: 2}
      ]
    },
    {
      id: 'ch3-7-q8',
      point: ['第3章 微分中值定理与导数的应用', '函数图形与曲率'],
      type: 'calc',
      score: 8,
      q: String.raw`汽车连同载重共 $5\ \mathrm{t}$，在抛物线拱桥上行驶，速度为 $21.6\ \mathrm{km/h}$，桥的跨度为 $10\ \mathrm{m}$，拱的矢高为 $0.25\ \mathrm{m}$（图3-37）。求汽车越过桥顶时对桥的压力。`,
      ans: String.raw`从桥顶向下量高度差，设$y=ax^2$。半跨为$5\,\mathrm m$，故$25a=0.25$，得$a=0.01$。桥顶$y'=0,\ y''=0.02$，曲率半径为$50\,\mathrm m$。车速$21.6\,\mathrm{km/h}=6\,\mathrm{m/s}$。向心加速度向下，故$mg-N=mv^2/\rho$。车对桥的压力和桥对车的支持力等大，大小为$5000(9.8-36/50)=45400\,\mathrm N$，方向向下。`,
      exp: String.raw`取桥顶为原点，跨度的一半与矢高确定抛物线。汽车在桥顶时向下转弯，桥的支持力应该比车重更大还是更小？`,
      fig: 'assets/img/fig3-37.png',
      rubric: [
        {text: String.raw`用半跨和矢高确定桥形并求顶点曲率半径`, score: 3},
        {text: String.raw`换算车速并列出向下的合力`, score: 3},
        {text: String.raw`求出车对桥的压力`, score: 2}
      ]
    },
    {
      id: 'ch3-7-q9',
      point: ['第3章 微分中值定理与导数的应用', '函数图形与曲率'],
      type: 'calc',
      score: 6,
      q: String.raw`求曲线 $y=\ln x$ 在与 $x$ 轴交点处的曲率圆方程。`,
      ans: String.raw`解方程组 $\begin{cases}y=\ln x,\\y=0,\end{cases}$ 得曲线与 $x$ 轴的交点为 $(1,0)$.
$y'=\dfrac{1}{x},y''=-\dfrac{1}{x^2}$，故 $y'\Big|_{x=1}=1,y''\Big|_{x=1}=-1$.
设曲线在点 $(1,0)$ 处的曲率中心为 $(\alpha,\beta)$，则
$$\alpha=\left[x-\frac{y'(1+y'^2)}{y''}\right]_{(1,0)}=1-\frac{1\cdot(1+1^2)}{-1}=3,$$
$$\beta=\left[y+\frac{1+y'^2}{y''}\right]_{(1,0)}=0+\frac{1+1^2}{-1}=-2.$$
曲率半径
$$\rho=\frac{1}{K}\Big|_{x=1}=\frac{(1+y'^2)^{\frac{3}{2}}}{|y''|}\Big|_{x=1}=\frac{(1+1^2)^{\frac{3}{2}}}{1}=\sqrt8,$$
因此所求的曲率圆方程为 $(\xi-3)^2+(\eta+2)^2=8$.`,
      exp: String.raw`先找与横轴的交点。圆心在法线上，而且在曲线弯向的一侧。画出法线后，可以用这个方向检查圆心坐标的正负。`,
      rubric: [
        {text: String.raw`求交点及其一阶、二阶导数`, score: 2},
        {text: String.raw`确定圆心$(3,-2)$和半径`, score: 2},
        {text: String.raw`写出曲率圆并核对它过$(1,0)$`, score: 2}
      ]
    },
    {
      id: 'ch3-7-q10',
      point: ['第3章 微分中值定理与导数的应用', '函数图形与曲率'],
      type: 'calc',
      score: 6,
      q: String.raw`求曲线 $y=\tan x$ 在点 $\left(\dfrac{\pi}{4},1\right)$ 处的曲率圆方程。`,
      ans: String.raw`在$x=\pi/4$处，$y'=\sec^2x=2,\ y''=2\sec^2x\tan x=4$。半径$\rho=5\sqrt5/4$。因$y''>0$，圆心在左上方，沿法线的位移为$\rho(-2,1)/\sqrt5=(-5/2,5/4)$。加到切点上得到圆心$((\pi-10)/4,9/4)$。圆的方程为$$\left(\xi-\frac{\pi-10}4\right)^2+\left(\eta-\frac94\right)^2=\frac{125}{16}.$$`,
      exp: String.raw`点上切线斜率为正，曲线向上弯。把法向量$(-y',1)$单位化，再沿这个方向走一个曲率半径。`,
      rubric: [
        {text: String.raw`求出切点处的两阶导数和半径`, score: 2},
        {text: String.raw`沿法线找到圆心`, score: 2},
        {text: String.raw`用半径的平方写出方程`, score: 2}
      ]
    },
    {
      id: 'ch3-7-q11',
      point: ['第3章 微分中值定理与导数的应用', '函数图形与曲率'],
      type: 'calc',
      score: 6,
      q: String.raw`求抛物线 $y^2=2px$ 的渐屈线方程。`,
      ans: String.raw`设$t=y$，则$x=t^2/(2p)$，有$dx/dt=t/p,\ d^2x/dt^2=1/p$。交换横纵坐标使用曲率中心公式，中心的横向位移为$h=[1+(t/p)^2]/(1/p)=p+t^2/p$，纵向位移为$-(t/p)h$。因此$$\alpha=p+\frac{3t^2}{2p},\qquad\beta=-\frac{t^3}{p^2}.$$一个含$t^2$，一个含$t^3$，把$\alpha-p$立方、$\beta$平方就都含$t^6$。消元得$27p\beta^2=8(\alpha-p)^3$。`,
      exp: String.raw`渐屈线是各点曲率中心走出的轨迹。把$x$看成$y$的函数，连顶点也能一起算。`,
      rubric: [
        {text: String.raw`选参数并求导`, score: 2},
        {text: String.raw`求出曲率中心的参数式`, score: 2},
        {text: String.raw`消去参数得到渐屈线`, score: 2}
      ]
    }
  ]
};
