/* 高等数学第6章 总习题六。（14题）。 */
export default {
  id: 'ch6-3',
  name: '总习题六',
  questions: [
    {
      id: 'ch6-3-q1',
      point: ['第6章 定积分的应用', '定积分的几何应用'],
      type: 'calc',
      score: 10,
      q: String.raw`填空：
(1)曲线 $y=x^3-5x^2+6x$ 与 $x$ 轴所围成的图形的面积 $A=$ ______；
(2)曲线 $y=\dfrac{\sqrt{x}}{3}(3-x)$ 上相应于 $1\leqslant x\leqslant3$ 的一段弧的长度 $s=$ ______.`,
      ans: String.raw`(1)$y=x(x-2)(x-3)$，在$(0,2)$上为正，在$(2,3)$上为负。记$F(x)=x^4/4-5x^3/3+3x^2$，面积为$[F]_0^2-[F]_2^3=8/3+5/12=37/12$。
(2)$y=\sqrt x-x^{3/2}/3$，所以$y'=(1-x)/(2\sqrt x)$。通分后$1+(y')^2=(1+x)^2/(4x)$。区间内$x>0$，故$s=\int_1^3\frac{1+x}{2\sqrt x}\,dx=[\sqrt x+x^{3/2}/3]_1^3=2\sqrt3-4/3$。`,
      exp: String.raw`第(1)问先因式分解，在变号点拆开积分。第(2)问把$1+(y')^2$通分，分子会成完全平方。`,
      rubric: [
        {text: String.raw`找出三个零点`, score: 2},
        {text: String.raw`横轴两侧面积按正值相加`, score: 3},
        {text: String.raw`化简导数平方加一`, score: 3},
        {text: String.raw`弧长积分`, score: 2}
      ]
    },
    {
      id: 'ch6-3-q2',
      point: ['第6章 定积分的应用', '定积分的物理应用'],
      type: 'calc',
      score: 10,
      q: String.raw`以下两题中给出了四个结论，从中选出一个正确的结论：
(1)设 $x$ 轴上有一长度为 $l$、线密度为常数 $\mu$ 的细棒，在与细棒右端的距离为 $a$ 处有一质量为 $m$ 的质点 $M$（图6-34），已知万有引力常量为 $G$，则质点 $M$ 与细棒之间的引力的大小为（　　）；
(A) $\displaystyle\int_{-l}^{0}\frac{Gm\mu}{(a-x)^2}\mathrm{d}x$　　(B) $\displaystyle\int_{0}^{l}\frac{Gm\mu}{(a-x)^2}\mathrm{d}x$
(C) $2\displaystyle\int_{-\frac{l}{2}}^{0}\frac{Gm\mu}{(a+x)^2}\mathrm{d}x$　　(D) $2\displaystyle\int_{0}^{\frac{l}{2}}\frac{Gm\mu}{(a+x)^2}\mathrm{d}x$
(2)设在区间 $[a,b]$ 上 $f(x)>0,f'(x)>0,f''(x)<0$. 令 $A_1=\displaystyle\int_a^b f(x)\mathrm{d}x,A_2=f(a)(b-a)$，$A_3=\dfrac{1}{2}[f(a)+f(b)](b-a)$，则有（　　）.
(A) $A_1<A_2<A_3$　　(B) $A_2<A_1<A_3$
(C) $A_3<A_1<A_2$　　(D) $A_2<A_3<A_1$`,
      ans: String.raw`(1)选A。细棒在$[-l,0]$上，质点横坐标为$a$。小段质量为$\mu\,dx$，距质点$a-x$，引力同向，可直接积得$\int_{-l}^0\frac{Gm\mu}{(a-x)^2}\,dx$。两半到质点的距离不同，不能取半根再乘二。
(2)选D。$f'>0$给出$f(b)>f(a)$，故左端矩形面积$A_2$小于梯形面积$A_3$。$f''<0$使图像在两端连线之上，所以梯形面积又小于曲线下的面积$A_1$。`,
      exp: String.raw`第(1)问先看原点放在哪一端，再写小段到质点的距离。第(2)问分别画出左端矩形、端点连成的梯形和实际曲线。`,
      fig: 'assets/img/fig6-34.png',
      rubric: [
        {text: String.raw`读出区间和距离`, score: 3},
        {text: String.raw`由质量元列引力积分`, score: 2},
        {text: String.raw`递增性比较矩形和梯形`, score: 2},
        {text: String.raw`弦与曲线的位置决定积分大小`, score: 3}
      ]
    },
    {
      id: 'ch6-3-q3',
      point: ['第6章 定积分的应用', '定积分的几何应用'],
      type: 'calc',
      score: 8,
      q: String.raw`一金属棒长 $3\ \mathrm{m}$，离棒左端 $x\ \mathrm{m}$ 处的线密度为 $\rho(x)=\dfrac{1}{\sqrt{x+1}}\ \mathrm{kg/m}$. 问 $x$ 为何值时，$[0,x]$ 一段的质量为全棒质量的一半.`,
      ans: String.raw`$[0,x]$ 一段的质量为
$$m(x)=\int_0^x\rho(x)\mathrm{d}x=\int_0^x\frac{1}{\sqrt{1+x}}\mathrm{d}x=2(\sqrt{1+x}-1),$$
总质量为 $m(3)=2$，要满足 $m(x)=\dfrac12m(3)$，求得 $x=\dfrac54$ (m).`,
      exp: String.raw`先判断答案应在中点左边还是右边。线密度沿棒递减，等质量的两段并不等长。`,
      rubric: [
        {text: String.raw`积分求出前段质量函数`, score: 3},
        {text: String.raw`求全棒质量并取一半`, score: 2},
        {text: String.raw`解出分点位置`, score: 3}
      ]
    },
    {
      id: 'ch6-3-q4',
      point: ['第6章 定积分的应用', '定积分的几何应用'],
      type: 'calc',
      score: 8,
      q: String.raw`求由曲线 $\rho=a\sin\theta,\rho=a(\cos\theta+\sin\theta)\ (a>0)$ 所围图形公共部分的面积.`,
      ans: String.raw`两圆都过极点。取非负半径时，公共角度是$0\le\theta\le3\pi/4$。第二个半径减第一个为$a\cos\theta$，因此前段取$a\sin\theta$，过$\pi/2$后换成$a(\cos\theta+\sin\theta)$。
由扇形面积得$A=\frac{a^2}2[\int_0^{\pi/2}\sin^2\theta\,d\theta+\int_{\pi/2}^{3\pi/4}(1+\sin2\theta)\,d\theta]=\frac{a^2}2(\frac\pi4+\frac\pi4-\frac12)=\frac{a^2}4(\pi-1)$。`,
      exp: String.raw`只看两条极径都非负的角度范围。在其中比较半径大小，两式之差只有一个余弦项。`,
      rubric: [
        {text: String.raw`确定公共角度范围`, score: 2},
        {text: String.raw`按较小半径分段`, score: 3},
        {text: String.raw`计算扇形面积积分`, score: 3}
      ]
    },
    {
      id: 'ch6-3-q5',
      point: ['第6章 定积分的应用', '定积分的几何应用'],
      type: 'calc',
      score: 8,
      q: String.raw`如图6-35所示，从下到上依次有三条曲线：$y=x^2,y=2x^2$ 和 $C$. 假设对曲线 $y=2x^2$ 上的任一点 $P$，所对应的面积 $A$ 和 $B$ 恒相等，求曲线 $C$ 的方程.`,
      ans: String.raw`取$P=(t,2t^2)$，$t>0$。图中$B=\int_0^t(2x^2-x^2)\,dx=t^3/3$。对$A$用水平条，同一高度$y$的左右端点为$f(y)$和$\sqrt{y/2}$，故$A=\int_0^{2t^2}(\sqrt{y/2}-f(y))\,dy$。
对恒等式$A=B$关于$t$求导，上限的导数是$4t$，所以$4t[t-f(2t^2)]=t^2$，即$f(2t^2)=3t/4$。消去$t$得$y=32x^2/9\ (x\ge0)$。`,
      exp: String.raw`用$P=(t,2t^2)$作活动端点。右侧面积适合竖切，左侧面积适合横切，先设未知曲线为$x=f(y)$。`,
      fig: 'assets/img/fig6-35.png',
      rubric: [
        {text: String.raw`按两个方向表示面积`, score: 3},
        {text: String.raw`对活动上限求导并解出横坐标`, score: 3},
        {text: String.raw`消去参数和限定曲线范围`, score: 2}
      ]
    },
    {
      id: 'ch6-3-q6',
      point: ['第6章 定积分的应用', '定积分的几何应用'],
      type: 'calc',
      score: 8,
      q: String.raw`设抛物线 $y=ax^2+bx+c$ 通过点 $(0,0)$，且当 $x\in[0,1]$ 时，$y\geqslant0$. 试确定 $a,b,c$ 的值，使得抛物线 $y=ax^2+bx+c$ 与直线 $x=1,y=0$ 所围图形的面积为 $\dfrac{4}{9}$，且使该图形绕 $x$ 轴旋转而成的旋转体的体积最小.`,
      ans: String.raw`由已知条件：抛物线 $y=ax^2+bx+c$ 通过点 $(0,0)$，可得 $c=0$. 抛物线
$y=ax^2+bx+c$ 与直线 $x=1,y=0$ 所围图形的面积为
$$S=\int_0^1(ax^2+bx)\mathrm{d}x=\frac a3+\frac b2,$$
从而得到 $\dfrac a3+\dfrac b2=\dfrac49$，即 $a=\dfrac43-\dfrac32b$. 该图形绕 $x$ 轴旋转而成的旋转体的体积为
$$V=\int_0^1\pi(ax^2+bx)^2\mathrm{d}x=\pi\left(\frac{a^2}{5}+\frac{ab}{2}+\frac{b^2}{3}\right)=\frac{\pi}{30}(b-2)^2+\frac29\pi,$$
因此当 $b=2$ 时体积为最小，此时 $a=-\dfrac53$，抛物线为
$$y=-\frac53x^2+2x=\frac x3(6-5x),$$
在区间 $[0,1]$ 上，此抛物线满足 $y\geqslant0$，故所求解：$a=-\dfrac53,b=2,c=0$ 符合题目要求.`,
      exp: String.raw`过原点和面积固定先消掉两个系数。剩下的体积是单变量二次式，配方后再验证最小值点符合非负条件。`,
      rubric: [
        {text: String.raw`确定常数项和面积约束`, score: 2},
        {text: String.raw`圆盘体积化成一个参数的二次式`, score: 3},
        {text: String.raw`配方取最小值并检查非负性`, score: 3}
      ]
    },
    {
      id: 'ch6-3-q7',
      point: ['第6章 定积分的应用', '定积分的几何应用'],
      type: 'calc',
      score: 10,
      q: String.raw`过坐标原点作曲线 $y=\ln x$ 的切线，该切线与曲线 $y=\ln x$ 及 $x$ 轴围成平面图形 $D$.
(1)求平面图形 $D$ 的面积 $A$；
(2)求平面图形 $D$ 绕直线 $x=\mathrm{e}$ 旋转一周所得旋转体的体积 $V$.`,
      ans: String.raw`(1)设切点横坐标为$t$，切线过原点给出$0=\ln t-1$，故$t=e$，切线为$y=x/e$。在$0\le y\le1$上，区域从$x=ey$到$x=e^y$，面积$A=\int_0^1(e^y-ey)\,dy=e/2-1$。
(2)绕$x=e$旋转，水平条形成外半径$e-ey$、内半径$e-e^y$的圆环。故$V=\pi\int_0^1[(e-ey)^2-(e-e^y)^2]\,dy$。第一项积分为$e^2/3$，第二项为$e^2-2e(e-1)+(e^2-1)/2$，得$V=\frac\pi6(5e^2-12e+3)$。`,
      exp: String.raw`先把切线写成过原点的直线，再用水平条同时做两问。旋转时半径要从$x=e$向左量。`,
      rubric: [
        {text: String.raw`求切点和切线`, score: 2},
        {text: String.raw`按水平条求面积`, score: 3},
        {text: String.raw`确定相对竖直轴的内外半径`, score: 3},
        {text: String.raw`算出圆环积分`, score: 2}
      ]
    },
    {
      id: 'ch6-3-q8',
      point: ['第6章 定积分的应用', '定积分的几何应用'],
      type: 'calc',
      score: 8,
      q: String.raw`求由曲线 $y=x^{\frac{3}{2}}$、直线 $x=4$ 及 $x$ 轴所围图形绕 $y$ 轴旋转而成的旋转体的体积.`,
      ans: String.raw`在$x$处柱壳周长为$2\pi x$，高为$x^{3/2}$。曲线与横轴交于原点，所以$V=2\pi\int_0^4x^{5/2}\,dx=\frac{4\pi}7[x^{7/2}]_0^4=512\pi/7$。`,
      exp: String.raw`竖着取条，绕纵轴旋转后是薄柱壳。把柱壳周长和高度分开写，检查幂次。`,
      rubric: [
        {text: String.raw`确认半径、高度和区间`, score: 3},
        {text: String.raw`建立柱壳积分`, score: 3},
        {text: String.raw`求出体积`, score: 2}
      ]
    },
    {
      id: 'ch6-3-q9',
      point: ['第6章 定积分的应用', '定积分的几何应用'],
      type: 'calc',
      score: 6,
      q: String.raw`求圆盘 $(x-2)^2+y^2\leqslant1$ 绕 $y$ 轴旋转而成的旋转体的体积.`,
      ans: String.raw`设$h=\sqrt{1-y^2}$，半径分别为$2+h,2-h$，环形截面积$\pi[(2+h)^2-(2-h)^2]=8\pi h$。对$y$从$-1$积到$1$时，$\int_{-1}^1h\,dy$正是单位半圆面积$\pi/2$，所以$V=4\pi^2$。`,
      exp: String.raw`取高度为$y$的水平弦。旋转出的截面中间有孔，内外半径的和恰好是常数。`,
      rubric: [
        {text: String.raw`两端到纵轴的距离`, score: 2},
        {text: String.raw`化简截面平方差`, score: 2},
        {text: String.raw`利用半圆面积积分`, score: 2}
      ]
    },
    {
      id: 'ch6-3-q10',
      point: ['第6章 定积分的应用', '定积分的几何应用'],
      type: 'calc',
      score: 6,
      q: String.raw`求抛物线 $y=\dfrac{1}{2}x^2$ 被圆 $x^2+y^2=3$ 所截下的有限部分的弧长.`,
      ans: String.raw`联立两曲线方程 $\begin{cases}y=\dfrac12x^2,\\x^2+y^2=3,\end{cases}$ 得到两曲线的交点为 $(-\sqrt2,1),(\sqrt2,1)$，因此
所求弧长为
$$s=\int_{-\sqrt2}^{\sqrt2}\sqrt{1+y'^2}\mathrm{d}x=\int_{-\sqrt2}^{\sqrt2}\sqrt{1+x^2}\mathrm{d}x$$
$$=\frac12\left[x\sqrt{1+x^2}+\ln(x+\sqrt{1+x^2})\right]_{-\sqrt2}^{\sqrt2}$$
$$=\sqrt6+\ln(\sqrt2+\sqrt3).$$`,
      exp: String.raw`将$x^2=2y$代入圆的方程可以直接求交点的纵坐标。弧长只需要右半段再翻倍。`,
      rubric: [
        {text: String.raw`求交点`, score: 2},
        {text: String.raw`建立弧长积分`, score: 2},
        {text: String.raw`化简根式和对数端点`, score: 2}
      ]
    },
    {
      id: 'ch6-3-q11',
      point: ['第6章 定积分的应用', '定积分的物理应用'],
      type: 'calc',
      score: 6,
      q: String.raw`半径为 $r$ 的球沉入水中，球的上部与水面相切，球的密度与水相同，现将球从水中取出，需作多少功？`,
      ans: String.raw`记共同密度为$\rho$。上提$h$后露出水面的是高为$h$的球缺，体积$\pi h^2(r-h/3)$。球重减去剩余浮力正好是这部分的重量，所以拉力为$\rho g\pi h^2(r-h/3)$。从球顶刚露出到球底刚离开水面，共上移$2r$，故$W=\pi\rho g\int_0^{2r}(rh^2-h^3/3)\,dh=\frac43\pi\rho gr^4$。`,
      exp: String.raw`球和水密度相同。缓慢上提时，露出水面多少体积，就要额外托住多少体积的重量。可以先写上升$h$时的露出体积。`,
      rubric: [
        {text: String.raw`露出体积与拉力关系`, score: 2},
        {text: String.raw`求球缺体积或等价切片`, score: 2},
        {text: String.raw`完整提升距离和含密度的功`, score: 2}
      ]
    },
    {
      id: 'ch6-3-q12',
      point: ['第6章 定积分的应用', '定积分的物理应用'],
      type: 'calc',
      score: 8,
      q: String.raw`边长为 $a$ 和 $b$ 的矩形薄板，与液面成 $\alpha$ 角斜沉于液体内，长边平行于液面而位于深 $h$ 处，设 $a>b$，液体的密度为 $\rho$，试求薄板每面所受的压力.`,
      ans: String.raw`从较浅的长边起，沿板面向下量$x$，该处水深为$h+x\sin\alpha$。平行长边的窄条面积为$a\,dx$，所以每面所受压力$F=\rho ga\int_0^b(h+x\sin\alpha)\,dx=\rho gab(h+\frac b2\sin\alpha)$。括号内正是板中心的深度。`,
      exp: String.raw`在板面上沿短边量距离$x$。面积微元用板面长度，压强要用这个距离在竖直方向的投影。`,
      rubric: [
        {text: String.raw`将板上距离换为竖直深度`, score: 3},
        {text: String.raw`面积元用板面实际宽度`, score: 2},
        {text: String.raw`积分得单面压力`, score: 3}
      ]
    },
    {
      id: 'ch6-3-q13',
      point: ['第6章 定积分的应用', '定积分的物理应用'],
      type: 'calc',
      score: 8,
      q: String.raw`设星形线 $x=a\cos^3 t,y=a\sin^3 t$ 上每一点处的线密度的大小等于该点到原点距离的立方，在原点 $O$ 处有一单位质点，求星形线在第一象限的弧段对这质点的引力.`,
      ans: String.raw`记$r=\sqrt{x^2+y^2}$。弧段质量为$r^3\,ds$，对原点单位质量的引力为$d\boldsymbol F=G\frac{r^3\,ds}{r^2}\frac{(x,y)}r=G(x,y)\,ds$。第一象限内$ds=3a\sin t\cos t\,dt$。所以$F_x=3Ga^2\int_0^{\pi/2}\cos^4t\sin t\,dt=3Ga^2/5$。由对称性$F_y=F_x$，故合力大小为$3\sqrt2Ga^2/5$，方向沿第一象限角平分线。`,
      exp: String.raw`把万有引力大小乘单位方向向量后，分母总共有三个距离因子。题给的线密度正好能把它们约掉。`,
      rubric: [
        {text: String.raw`用质量元和单位方向约去距离`, score: 3},
        {text: String.raw`求参数弧长元`, score: 2},
        {text: String.raw`分量积分及合力大小方向`, score: 3}
      ]
    },
    {
      id: 'ch6-3-q14',
      point: ['第6章 定积分的应用', '定积分的物理应用'],
      type: 'calc',
      score: 10,
      q: String.raw`某建筑工程打地基时，需用汽锤将桩打进土层. 汽锤每次击打，都要克服土层对桩的阻力作功. 设土层对桩的阻力的大小与桩被打进地下的深度成正比（比例系数为 $k,k>0$）. 汽锤第一次击打将桩打进地下 $a\ \mathrm{m}$. 根据设计方案，要求汽锤每次击打桩时所作的功与前一次击打时所作的功之比为常数 $r$（$0<r<1$）. 问
(1)汽锤击打桩 3 次后，可将桩打进地下多深？
(2)若击打次数不限，则汽锤至多能将桩打进地下多深？`,
      ans: String.raw`设前$n$锤总深度为$x_n$。阻力为$kx$，所以累计功为$\int_0^{x_n}kx\,dx=kx_n^2/2$。第一锤做功$ka^2/2$，此后每锤是前一锤的$r$倍，故$x_n^2=a^2(1+r+\cdots+r^{n-1})$。
(1)取正根得$x_3=a\sqrt{1+r+r^2}\,\mathrm m$。
(2)因$0<r<1$，$x_n=a\sqrt{(1-r^n)/(1-r)}$递增趋向$a/\sqrt{1-r}$。极限深度为$\frac a{\sqrt{1-r}}\,\mathrm m$。`,
      exp: String.raw`把前几锤做的功先加起来，直接和从零打到总深度的功比较。成等比数列的是功，要换回深度还得解一个方程。`,
      rubric: [
        {text: String.raw`总功与深度平方关系`, score: 3},
        {text: String.raw`前三锤等比和及深度`, score: 3},
        {text: String.raw`前$n$锤的累计功`, score: 2},
        {text: String.raw`极限深度`, score: 2}
      ]
    }
  ]
};
