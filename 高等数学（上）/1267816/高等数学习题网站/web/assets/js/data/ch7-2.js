/* 高等数学第7章 习题7-2 可分离变量的微分方程。（7题）。 */
export default {
  id: 'ch7-2',
  name: '习题7-2 可分离变量的微分方程',
  questions: [
    {
      id: 'ch7-2-q1',
      point: ['第7章 微分方程', '微分方程基本概念与可分离变量方程'],
      type: 'calc',
      score: 10,
      q: String.raw`求下列微分方程的通解：
(1) $xy'-y\ln y=0$；　　(2) $3x^2+5x-5y'=0$；
(3) $\sqrt{1-x^2}y'=\sqrt{1-y^2}$；　　(4) $y'-xy'=a(y^2+y')$；
(5) $\sec^2 x\tan y\mathrm{d}x+\sec^2 y\tan x\mathrm{d}y=0$；　　(6) $\dfrac{\mathrm{d}y}{\mathrm{d}x}=10^{x+y}$；
(7) $(\mathrm{e}^{x+y}-\mathrm{e}^x)\mathrm{d}x+(\mathrm{e}^{x+y}+\mathrm{e}^y)\mathrm{d}y=0$；　　(8) $\cos x\sin y\mathrm{d}x+\sin x\cos y\mathrm{d}y=0$；
(9) $(y+1)^2\dfrac{\mathrm{d}y}{\mathrm{d}x}+x^3=0$；　　(10) $y\mathrm{d}x+(x^2-4x)\mathrm{d}y=0$.`,
      ans: String.raw`(1)$y>0$，令$u=\ln y$，则$xu'=u$，即$(u/x)'=0$。所以$y=e^{Cx}$，取$C=0$也包含$y=1$。
(2)$y'=3x^2/5+x$，逐项积分得$y=x^3/5+x^2/2+C$。
(3)在$|x|,|y|<1$时，$\frac{dy}{\sqrt{1-y^2}}=\frac{dx}{\sqrt{1-x^2}}$，故$\arcsin y=\arcsin x+C$。另有常值解$y=\pm1$。写成正弦时要保留反正弦的值域，不能任取下降段。
(4)先合并导数，$(1-x-a)y'=ay^2$。若$y\ne0$，积分得$-1/y=-a\ln|1-x-a|+C_1$，即$y=1/(a\ln|1-x-a|+C)$。另有$y=0$。
(5)第一项是$\tan y\,d(\tan x)$，第二项是$\tan x\,d(\tan y)$，两项合成$d(\tan x\tan y)=0$，故$\tan x\tan y=C$。
(6)分离成$10^{-y}dy=10^xdx$。两边积分后同乘$\ln10$，得$10^x+10^{-y}=C$。
(7)整理为$(e^y-1)d(e^x+1)+(e^x+1)d(e^y-1)=0$，故$(e^x+1)(e^y-1)=C$。
(8)左边恰为$d(\sin x\sin y)$，故$\sin x\sin y=C$。
(9)积分$(y+1)^2dy=-x^3dx$，得$(y+1)^3/3=-x^4/4+C_1$，即$4(y+1)^3+3x^4=C$。
(10)若$y\ne0$，$\frac{dy}y=\frac14(\frac1x+\frac1{4-x})\,dx$，故$\ln|y|=\frac14\ln|\frac x{4-x}|+C_1$。整理得$(4-x)y^4=Cx$，取$C=0$含零解。`,
      exp: String.raw`先挑出能直接看成乘积微分的几问，再做分离变量。每除掉一个含$y$的因子，回原式看一下令它为零会不会也得到解。`,
      rubric: [
        {text: String.raw`对数代换和直接积分(1)(2)`, score: 2},
        {text: String.raw`分离变量时保留常值解(3)(4)`, score: 2},
        {text: String.raw`正切乘积与指数积分(5)(6)`, score: 2},
        {text: String.raw`识别两个乘积微分(7)(8)`, score: 2},
        {text: String.raw`计算幂积分和部分分式(9)(10)`, score: 2}
      ]
    },
    {
      id: 'ch7-2-q2',
      point: ['第7章 微分方程', '微分方程基本概念与可分离变量方程'],
      type: 'calc',
      score: 10,
      q: String.raw`求下列微分方程满足所给初值条件的特解：
(1) $y'=\mathrm{e}^{2x-y},\left.y\right|_{x=0}=0$；
(2) $\cos x\sin y\mathrm{d}y=\cos y\sin x\mathrm{d}x,\left.y\right|_{x=0}=\dfrac{\pi}{4}$；
(3) $y'\sin x=y\ln y,\left.y\right|_{x=\frac{\pi}{2}}=\mathrm{e}$；
(4) $\cos y\mathrm{d}x+(1+\mathrm{e}^{-x})\sin y\mathrm{d}y=0,\left.y\right|_{x=0}=\dfrac{\pi}{4}$；
(5) $x\mathrm{d}y+2y\mathrm{d}x=0,\left.y\right|_{x=2}=1$.`,
      ans: String.raw`(1)$e^y\,dy=e^{2x}\,dx$给出$e^y=e^{2x}/2+C$。初值给$C=1/2$，故$y=\ln[(e^{2x}+1)/2]$。
(2)在初值附近除以$\cos x\cos y$，得$\tan y\,dy=\tan x\,dx$，积分后$\cos y=C\cos x$。由$y(0)=\pi/4$得$\sqrt2\cos y=\cos x$，取经过初值的分支。
(3)令$u=\ln y$，则$u'/u=1/\sin x$。利用$(\ln\tan(x/2))'=1/\sin x$得$u=C\tan(x/2)$。初值给出$u(\pi/2)=1$，故$y=e^{\tan(x/2)}$。
(4)整理成$\frac{e^x}{e^x+1}\,dx=-\tan y\,dy$，即$d\ln(e^x+1)=d\ln|\cos y|$。初值附近$\cos y>0$，代入初值，得$e^x+1=2\sqrt2\cos y$。
(5)两边乘$x$后左边是$d(x^2y)$，所以$x^2y=C$。代入$x=2,y=1$得$y=4/x^2\ (x>0)$。`,
      exp: String.raw`先让左右两边各只含一个变量。可在还没有取对数、开方或反三角函数时就代入初值，这样容易选对解的分支。`,
      rubric: [
        {text: String.raw`指数分离定常数`, score: 2},
        {text: String.raw`正切积分和初值分支`, score: 2},
        {text: String.raw`对数代换求解`, score: 2},
        {text: String.raw`识别两个对数微分`, score: 2},
        {text: String.raw`凑乘积并确定初值区间`, score: 2}
      ]
    },
    {
      id: 'ch7-2-q3',
      point: ['第7章 微分方程', '微分方程基本概念与可分离变量方程'],
      type: 'calc',
      score: 8,
      q: String.raw`有一盛满了水的圆锥形漏斗，高为 $10\ \mathrm{cm}$，顶角为 $60^\circ$，漏斗下面有面积为 $0.5\ \mathrm{cm^2}$ 的孔，按教材的孔口流量公式$Q=0.62S\sqrt{2gh}$，求水面高度$h$随时间的变化规律及流完所需时间。取$g=980\,\mathrm{cm/s^2}$，$S$为孔口面积。`,
      ans: String.raw`水面半径$r=h\tan30^\circ=h/\sqrt3$，所以水量对水深的导数为截面积$\pi h^2/3$。流出量为正，剩余水量减少，故$\frac{\pi h^2}3h'=-0.62S\sqrt{2gh}$。
移项得$h^{3/2}\,dh=-\frac{3(0.62)S\sqrt{2g}}\pi\,dt$。从$h(0)=10$积分得$h(t)=10(1-t/T)^{2/5}\,\mathrm{cm}\ (0\le t\le T)$，其中$T=\frac{2\pi\,10^{5/2}}{15(0.62)S\sqrt{2g}}$。代入$S=0.5,g=980$得$T\approx9.65\,\mathrm s$。`,
      exp: String.raw`同样下降一厘米，水面越高流出的水越多。先用半顶角求出水面半径与高度的关系，再用水量的减少率等于流出量。`,
      rubric: [
        {text: String.raw`由半顶角求截面积`, score: 2},
        {text: String.raw`流出量与水量变化符号`, score: 2},
        {text: String.raw`分离变量并代入初始高度`, score: 2},
        {text: String.raw`算出排空时间`, score: 2}
      ]
    },
    {
      id: 'ch7-2-q4',
      point: ['第7章 微分方程', '微分方程基本概念与可分离变量方程'],
      type: 'calc',
      score: 8,
      q: String.raw`质量为 $1\ \mathrm{g}$ 的质点受外力作用做直线运动，这外力和时间成正比，和质点运动的速度成反比. 在 $t=10\ \mathrm{s}$ 时，速度等于 $50\ \mathrm{cm/s}$，外力为 $4\ \mathrm{g\cdot cm/s^2}$，问从运动开始经过了 $1\ \mathrm{min}$ 后的速度是多少？`,
      ans: String.raw`设在时刻 $t$，质点运动速度为 $v=v(t)$. 据题设条件，有
$$f=mv'=k\frac{t}{v},$$
且由 $m=1,t=10,v=50,f=4$，得 $k=\dfrac{f\cdot v}{t}=20$. 故有微分方程
$$v'=20\frac{t}{v}.$$
分离变量得 $v\mathrm{d}v=20t\mathrm{d}t$，积分得 $v^2=20t^2+C$. 代入条件：$t=10,v=50$，得 $C=500$，于是有特解
$$v=\sqrt{20t^2+500}.$$
当 $t=60\ (\mathrm{s})$ 时，$v=\sqrt{20\times60^2+500}=269.3\ (\mathrm{cm/s})$.`,
      exp: String.raw`同一个时刻给的力和速度先用来求比例系数，再用速度定积分常数。题里没有说从静止出发。`,
      rubric: [
        {text: String.raw`用已知时刻确定比例系数`, score: 2},
        {text: String.raw`由牛顿第二定律分离变量`, score: 3},
        {text: String.raw`用已知速度定常数并换算一分钟`, score: 3}
      ]
    },
    {
      id: 'ch7-2-q5',
      point: ['第7章 微分方程', '微分方程基本概念与可分离变量方程'],
      type: 'calc',
      score: 8,
      q: String.raw`镭的衰变有如下的规律：镭的衰变速度与它的现存量 $R$ 成正比. 由经验材料得知，镭经过 $1\,600$ 年后，只余原始量 $R_0$ 的一半. 试求镭的现存量 $R$ 与时间 $t$ 的函数关系.`,
      ans: String.raw`设$R'=-kR$，$k>0$。分离变量得$\ln(R/R_0)=-kt$。在$t=1600$时$R/R_0=1/2$，故$k=\ln2/1600$。于是$R(t)=R_0\,2^{-t/1600}$。每过1600年，指数减少$1$，剩余量再减半。`,
      exp: String.raw`先确定变化率符号，再求出一般的指数衰减规律。把半衰期直接放进指数，能避免小数近似。`,
      rubric: [
        {text: String.raw`写衰减方程并积分`, score: 3},
        {text: String.raw`用半衰期确定速率`, score: 3},
        {text: String.raw`给出初始量对应的精确函数`, score: 2}
      ]
    },
    {
      id: 'ch7-2-q6',
      point: ['第7章 微分方程', '微分方程基本概念与可分离变量方程'],
      type: 'calc',
      score: 6,
      q: String.raw`一曲线通过点 $(2,3)$，它在两坐标轴间的任一切线线段均被切点所平分，求这曲线方程.`,
      ans: String.raw`设曲线方程为 $y=y(x)$，切点为 $(x,y)$. 依条件，切线在 $x$ 轴与 $y$ 轴上的截距分别为 $2x$ 与 $2y$，于是切线的斜率
$$y'=\frac{2y-0}{0-2x}=-\frac yx.$$
分离变量得
$$\frac{\mathrm{d}y}{y}=-\frac{\mathrm{d}x}{x}.$$
积分得 $\ln|y|=-\ln|x|+\ln C_1$，即 $xy=C$. 代入初值条件 $x=2,y=3$，得 $C=6$，故曲线方程为 $xy=6$.`,
      exp: String.raw`设切点为$(x,y)$。两截点分别有一个坐标是零，利用中点公式就能把两截距都用切点坐标表示。`,
      rubric: [
        {text: String.raw`中点条件确定截距和斜率`, score: 3},
        {text: String.raw`由乘积导数得到通式`, score: 2},
        {text: String.raw`用给定点定常数`, score: 1}
      ]
    },
    {
      id: 'ch7-2-q7',
      point: ['第7章 微分方程', '微分方程基本概念与可分离变量方程'],
      type: 'calc',
      score: 8,
      q: String.raw`小船从河边点 $O$ 处出发驶向对岸（两岸为平行直线）. 设船速为 $a$，船行方向始终与河岸垂直，又设河宽为 $h$，河中任一点处的水流速度与该点到两岸距离的乘积成正比（比例系数为 $k$）. 求小船的航行路线.`,
      ans: String.raw`以出发点为原点，$x$沿下游，$y$指向对岸。两岸距离分别为$y,h-y$，所以$\frac{dx}{dt}=ky(h-y)$，$\frac{dy}{dt}=a$。相除得$\frac{dx}{dy}=\frac ka y(h-y)$。利用$x(0)=0$积分，得$x=\frac ka(\frac h2y^2-\frac13y^3),\quad 0\le y\le h$。到达对岸时向下游漂移$kh^3/(6a)$。`,
      exp: String.raw`沿水流方向记位移$x$，过河方向记位移$y$。过河速度不变，用$y$代替时间去描述漂移量，能避开岸边流速为零的问题。`,
      rubric: [
        {text: String.raw`确定坐标与两个速度分量`, score: 3},
        {text: String.raw`消去时间得到航迹微分方程`, score: 2},
        {text: String.raw`积分并用出发点和河宽确定航迹`, score: 3}
      ]
    }
  ]
};
