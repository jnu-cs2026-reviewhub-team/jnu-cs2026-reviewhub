/* 高等数学第4章 习题4-1 不定积分的概念与性质（7题）。 */
export default {
  id: 'ch4-1',
  name: '习题4-1 不定积分的概念与性质',
  questions: [
    {
      id: 'ch4-1-q1',
      point: ['第4章 不定积分', '不定积分概念与性质'],
      type: 'calc',
      score: 10,
      q: String.raw`利用求导运算验证下列等式：
(1) $\displaystyle\int\frac{1}{\sqrt{x^2+1}}\mathrm{d}x=\ln(x+\sqrt{x^2+1})+C$；
(2) $\displaystyle\int\frac{1}{x^2\sqrt{x^2-1}}\mathrm{d}x=\frac{\sqrt{x^2-1}}{x}+C$；
(3) $\displaystyle\int\frac{2x}{(x^2+1)(x+1)^2}\mathrm{d}x=\arctan x+\frac{1}{x+1}+C$；
(4) $\int\sec x\mathrm{d}x=\ln|\tan x+\sec x|+C$；
(5) $\int x\cos x\mathrm{d}x=x\sin x+\cos x+C$；
(6) $\int\mathrm{e}^x\sin x\mathrm{d}x=\frac{1}{2}\mathrm{e}^x(\sin x-\cos x)+C$。`,
      ans: String.raw`(1) $\dfrac{\mathrm{d}}{\mathrm{d}x}\left[\ln\left(x+\sqrt{x^2+1}\right)+C\right]=\dfrac{1}{x+\sqrt{x^2+1}}\cdot\left(1+\dfrac{x}{\sqrt{x^2+1}}\right)=\dfrac{1}{\sqrt{x^2+1}}$.
(2) $\dfrac{\mathrm{d}}{\mathrm{d}x}\left(\dfrac{\sqrt{x^2-1}}{x}+C\right)=\dfrac{\dfrac{x}{\sqrt{x^2-1}}\cdot x-\sqrt{x^2-1}}{x^2}=\dfrac{1}{x^2\sqrt{x^2-1}}$.
(3) $\dfrac{\mathrm{d}}{\mathrm{d}x}\left(\arctan x+\dfrac{1}{x+1}+C\right)=\dfrac{1}{x^2+1}-\dfrac{1}{(x+1)^2}=\dfrac{2x}{(x^2+1)(x+1)^2}$.
(4) $\dfrac{\mathrm{d}}{\mathrm{d}x}\left(\ln|\tan x+\sec x|+C\right)=\dfrac{1}{\tan x+\sec x}\cdot(\sec^2x+\sec x\tan x)=\sec x$.
(5) $\dfrac{\mathrm{d}}{\mathrm{d}x}(x\sin x+\cos x+C)=\sin x+x\cos x-\sin x=x\cos x$.
(6) $\dfrac{\mathrm{d}}{\mathrm{d}x}\left[\dfrac{1}{2}\mathrm{e}^x(\sin x-\cos x)+C\right]=\dfrac{1}{2}\mathrm{e}^x(\sin x-\cos x)+\dfrac{1}{2}\mathrm{e}^x(\cos x+\sin x)=\mathrm{e}^x\sin x$.`,
      exp: String.raw`把等号右边当作候选原函数，求导后和左边的被积函数对照。第4问把对数真数的导数提公因式，第5、6问留意乘积求导时哪些项会相消。`,
      rubric: [
        {text: String.raw`核对两道根式中的链式法则`, score: 2},
        {text: String.raw`把反正切与分式的导数通分`, score: 2},
        {text: String.raw`验证正割函数的原函数`, score: 2},
        {text: String.raw`对$x\sin x$用乘积法则`, score: 2},
        {text: String.raw`合并指数和三角函数的导数`, score: 2}
      ]
    },
    {
      id: 'ch4-1-q2',
      point: ['第4章 不定积分', '不定积分概念与性质'],
      type: 'calc',
      score: 10,
      q: String.raw`求下列不定积分：
(1) $\displaystyle\int\frac{\mathrm{d}x}{x^2}$；
(2) $\int x\sqrt{x}\mathrm{d}x$；
(3) $\displaystyle\int\frac{\mathrm{d}x}{\sqrt{x}}$；
(4) $\int x^2\sqrt[3]{x}\mathrm{d}x$；
(5) $\displaystyle\int\frac{\mathrm{d}x}{x^2\sqrt{x}}$；
(6) $\int\sqrt[m]{x^n}\mathrm{d}x$；
(7) $\int 5x^3\mathrm{d}x$；
(8) $\int(x^2-3x+2)\mathrm{d}x$；
(9) $\displaystyle\int\frac{\mathrm{d}h}{\sqrt{2gh}}$（$g$ 是常数）；
(10) $\int(x^2+1)^2\mathrm{d}x$；
(11) $\int(\sqrt{x}+1)(\sqrt{x^3}-1)\mathrm{d}x$；
(12) $\displaystyle\int\frac{(1-x)^2}{\sqrt{x}}\mathrm{d}x$；
(13) $\displaystyle\int\left(2\mathrm{e}^x+\frac{3}{x}\right)\mathrm{d}x$；
(14) $\displaystyle\int\left(\frac{3}{1+x^2}-\frac{2}{\sqrt{1-x^2}}\right)\mathrm{d}x$；
(15) $\int\mathrm{e}^x\left(1-\frac{\mathrm{e}^{-x}}{\sqrt{x}}\right)\mathrm{d}x$；
(16) $\int 3^x\mathrm{e}^x\mathrm{d}x$；
(17) $\displaystyle\int\frac{2\cdot3^x-5\cdot2^x}{3^x}\mathrm{d}x$；
(18) $\int\sec x(\sec x-\tan x)\mathrm{d}x$；
(19) $\int\cos^2\frac{x}{2}\mathrm{d}x$；
(20) $\displaystyle\int\frac{\mathrm{d}x}{1+\cos 2x}$；
(21) $\displaystyle\int\frac{\cos 2x}{\cos x-\sin x}\mathrm{d}x$；
(22) $\displaystyle\int\frac{\cos 2x}{\cos^2 x\sin^2 x}\mathrm{d}x$；
(23) $\int\cot^2 x\mathrm{d}x$；
(24) $\int\cos\theta(\tan\theta+\sec\theta)\mathrm{d}\theta$；
(25) $\displaystyle\int\frac{x^2}{x^2+1}\mathrm{d}x$；
(26) $\displaystyle\int\frac{3x^4+2x^2}{x^2+1}\mathrm{d}x$。`,
      ans: String.raw`(1) $\int\dfrac{\mathrm{d}x}{x^2}=\int x^{-2}\mathrm{d}x=\dfrac{1}{-2+1}x^{-2+1}+C=-\dfrac{1}{x}+C$.
(2) $\int x\sqrt{x}\mathrm{d}x=\int x^{\frac{3}{2}}\mathrm{d}x=\dfrac{1}{\frac{3}{2}+1}x^{\frac{3}{2}+1}+C=\dfrac{2}{5}x^{\frac{5}{2}}+C$.
(3) $\int\dfrac{\mathrm{d}x}{\sqrt{x}}=\int x^{-\frac{1}{2}}\mathrm{d}x=\dfrac{1}{-\frac{1}{2}+1}x^{-\frac{1}{2}+1}+C=2\sqrt{x}+C$.
(4) $\int x^2\sqrt[3]{x}\mathrm{d}x=\int x^{\frac{7}{3}}\mathrm{d}x=\dfrac{1}{\frac{7}{3}+1}x^{\frac{7}{3}+1}+C=\dfrac{3}{10}x^{\frac{10}{3}}+C$.
(5) $\int\dfrac{\mathrm{d}x}{x^2\sqrt{x}}=\int x^{-\frac{5}{2}}\mathrm{d}x=\dfrac{1}{-\frac{5}{2}+1}x^{-\frac{5}{2}+1}+C=-\dfrac{2}{3}x^{-\frac{3}{2}}+C$.
(6) $\int\sqrt[m]{x^n}\mathrm{d}x=\dfrac{1}{\frac{n}{m}+1}x^{\frac{n}{m}+1}+C=\dfrac{m}{m+n}x^{\frac{m+n}{m}}+C$.
(7) $\int 5x^3\mathrm{d}x=\dfrac{5}{3+1}x^{3+1}+C=\dfrac{5}{4}x^4+C$.
(8) $\int(x^2-3x+2)\mathrm{d}x=\int x^2\mathrm{d}x-3\int x\mathrm{d}x+2\int\mathrm{d}x=\dfrac{x^3}{3}-\dfrac{3}{2}x^2+2x+C$.
(9) $\int\dfrac{\mathrm{d}h}{\sqrt{2gh}}=\dfrac{1}{\sqrt{2g}}\int h^{-\frac{1}{2}}\mathrm{d}h=\dfrac{1}{\sqrt{2g}}\times2\sqrt{h}+C=\sqrt{\dfrac{2h}{g}}+C$.
(10) $\int(x^2+1)^2\mathrm{d}x=\int(x^4+2x^2+1)\mathrm{d}x=\int x^4\mathrm{d}x+2\int x^2\mathrm{d}x+\int\mathrm{d}x$
$=\dfrac{x^5}{5}+\dfrac{2}{3}x^3+x+C$.
(11) $\int(\sqrt{x}+1)(\sqrt{x^3}-1)\mathrm{d}x=\int\left(x^2+x^{\frac{3}{2}}-x^{\frac{1}{2}}-1\right)\mathrm{d}x$
$=\int x^2\mathrm{d}x+\int x^{\frac{3}{2}}\mathrm{d}x-\int x^{\frac{1}{2}}\mathrm{d}x-\int\mathrm{d}x$
$=\dfrac{x^3}{3}+\dfrac{2}{5}x^{\frac{5}{2}}-\dfrac{2}{3}x^{\frac{3}{2}}-x+C$.
(12) $\int\dfrac{(1-x)^2}{\sqrt{x}}\mathrm{d}x=\int\left(x^{\frac{3}{2}}-2x^{\frac{1}{2}}+x^{-\frac{1}{2}}\right)\mathrm{d}x$
$=\int x^{\frac{3}{2}}\mathrm{d}x-2\int x^{\frac{1}{2}}\mathrm{d}x+\int x^{-\frac{1}{2}}\mathrm{d}x$
$=\dfrac{2}{5}x^{\frac{5}{2}}-\dfrac{4}{3}x^{\frac{3}{2}}+2x^{\frac{1}{2}}+C$.
(13) $\int\left(2\mathrm{e}^x+\dfrac{3}{x}\right)\mathrm{d}x=2\int\mathrm{e}^x\mathrm{d}x+3\int\dfrac{\mathrm{d}x}{x}=2\mathrm{e}^x+3\ln|x|+C$.
(14) $\int\left(\dfrac{3}{1+x^2}-\dfrac{2}{\sqrt{1-x^2}}\right)\mathrm{d}x=3\int\dfrac{\mathrm{d}x}{1+x^2}-2\int\dfrac{\mathrm{d}x}{\sqrt{1-x^2}}$
$=3\arctan x-2\arcsin x+C$.
(15) $\int\mathrm{e}^x\left(1-\dfrac{\mathrm{e}^{-x}}{\sqrt{x}}\right)\mathrm{d}x=\int\mathrm{e}^x\mathrm{d}x-\int x^{-\frac{1}{2}}\mathrm{d}x=\mathrm{e}^x-2x^{\frac{1}{2}}+C$.
(16) $\int 3^x\mathrm{e}^x\mathrm{d}x=\int(3\mathrm{e})^x\mathrm{d}x=\dfrac{(3\mathrm{e})^x}{\ln(3\mathrm{e})}+C=\dfrac{3^x\mathrm{e}^x}{\ln 3+1}+C$.
(17) $\int\dfrac{2\cdot3^x-5\cdot2^x}{3^x}\mathrm{d}x=2\int\mathrm{d}x-5\int\left(\dfrac{2}{3}\right)^x\mathrm{d}x=2x-\dfrac{5}{\ln\frac{2}{3}}\left(\dfrac{2}{3}\right)^x+C$
$=2x-\dfrac{5}{\ln 2-\ln 3}\left(\dfrac{2}{3}\right)^x+C$.
(18) $\int\sec x(\sec x-\tan x)\mathrm{d}x=\int\sec^2x\mathrm{d}x-\int\sec x\tan x\mathrm{d}x$
$=\tan x-\sec x+C$.
(19) $\int\cos^2\dfrac{x}{2}\mathrm{d}x=\int\dfrac{1+\cos x}{2}\mathrm{d}x=\dfrac{x+\sin x}{2}+C$.
(20) $\int\dfrac{\mathrm{d}x}{1+\cos 2x}=\int\dfrac{\sec^2x}{2}\mathrm{d}x=\dfrac{\tan x}{2}+C$.
(21) $\int\dfrac{\cos 2x}{\cos x-\sin x}\mathrm{d}x=\int\dfrac{\cos^2x-\sin^2x}{\cos x-\sin x}\mathrm{d}x=\sin x-\cos x+C$.
(22) $\int\dfrac{\cos 2x}{\cos^2x\sin^2x}\mathrm{d}x=\int\dfrac{\cos^2x-\sin^2x}{\cos^2x\sin^2x}\mathrm{d}x=\int\left(\csc^2x-\sec^2x\right)\mathrm{d}x$
$=\int\csc^2x\mathrm{d}x-\int\sec^2x\mathrm{d}x=-(\cot x+\tan x)+C$.
(23) $\int\cot^2x\mathrm{d}x=\int\csc^2x\mathrm{d}x-\int\mathrm{d}x=-\cot x-x+C$.
(24) $\int\cos\theta(\tan\theta+\sec\theta)\mathrm{d}\theta=\int\sin\theta\mathrm{d}\theta+\int\mathrm{d}\theta=-\cos\theta+\theta+C$.
(25) $\int\dfrac{x^2}{x^2+1}\mathrm{d}x=\int\mathrm{d}x-\int\dfrac{1}{x^2+1}\mathrm{d}x=x-\arctan x+C$.
(26) $\int\dfrac{3x^4+2x^2}{x^2+1}\mathrm{d}x=\int 3x^2\mathrm{d}x-\int\mathrm{d}x+\int\dfrac{1}{x^2+1}\mathrm{d}x=x^3-x+\arctan x+C$.`,
      exp: String.raw`先把根式改成分数次幂。第16、17问先合并指数，第19至23问用倍角或平方关系，第25、26问先做多项式除法。`,
      rubric: [
        {text: String.raw`第1至6问按幂次积分，检查负指数`, score: 2},
        {text: String.raw`第7至12问展开乘积、提出常数`, score: 2},
        {text: String.raw`第13至17问处理指数、对数与反三角函数`, score: 2},
        {text: String.raw`第18至24问用三角恒等式化简`, score: 2},
        {text: String.raw`第25、26问分离多项式与真分式`, score: 2}
      ]
    },
    {
      id: 'ch4-1-q3',
      point: ['第4章 不定积分', '不定积分概念与性质'],
      type: 'calc',
      score: 10,
      q: String.raw`含有未知函数的导数的方程称为微分方程，例如方程 $\dfrac{\mathrm{d}y}{\mathrm{d}x}=f(x)$，其中 $\dfrac{\mathrm{d}y}{\mathrm{d}x}$ 为未知函数的导数，$f(x)$ 为已知函数。如果将函数 $y=\varphi(x)$ 代入微分方程，使微分方程成为恒等式，那么函数 $y=\varphi(x)$ 就称为该微分方程的解。求下列微分方程满足所给条件的解：
(1) $\dfrac{\mathrm{d}y}{\mathrm{d}x}=(x-2)^2$，$y\big|_{x=2}=0$；
(2) $\dfrac{\mathrm{d}^2x}{\mathrm{d}t^2}=\dfrac{2}{t^3}$，$\dfrac{\mathrm{d}x}{\mathrm{d}t}\bigg|_{t=1}=1$，$x\big|_{t=1}=1$。`,
      ans: String.raw`(1)
$$y=\int(x-2)^2\mathrm{d}x=\frac{1}{3}(x-2)^3+C,$$
由 $\left.y\right|_{x=2}=0$，得 $C=0$，于是所求的解为 $y=\dfrac{1}{3}(x-2)^3$.
(2)
$$\frac{\mathrm{d}x}{\mathrm{d}t}=\int\frac{2}{t^3}\mathrm{d}t=-\frac{1}{t^2}+C_1,$$
由 $\left.\dfrac{\mathrm{d}x}{\mathrm{d}t}\right|_{t=1}=1$，得 $C_1=2$，故 $\dfrac{\mathrm{d}x}{\mathrm{d}t}=-\dfrac{1}{t^2}+2$，
$$x=\int\left(-\frac{1}{t^2}+2\right)\mathrm{d}t=\frac{1}{t}+2t+C_2,$$
由 $\left.x\right|_{t=1}=1$，得 $C_2=-2$，于是所求的解为 $x=\dfrac{1}{t}+2t-2$.`,
      exp: String.raw`题目给的是变化率。每积分一次会多出一个常数，第二问先用速度条件确定第一个常数，再用位置条件确定第二个。`,
      rubric: [
        {text: String.raw`用$x=2$的条件确定一阶方程的解`, score: 5},
        {text: String.raw`从加速度和初速度得到$x'(t)$`, score: 3},
        {text: String.raw`用$x(1)=1$确定位置函数`, score: 2}
      ]
    },
    {
      id: 'ch4-1-q4',
      point: ['第4章 不定积分', '不定积分概念与性质'],
      type: 'calc',
      score: 10,
      q: String.raw`汽车以 20 m/s 的速度在直道上行驶，刹车后匀减速行驶了 50 m 停住，求刹车加速度。可执行下列步骤：
(1) 求微分方程 $\dfrac{\mathrm{d}^2s}{\mathrm{d}t^2}=-k$ 满足条件 $\dfrac{\mathrm{d}s}{\mathrm{d}t}\bigg|_{t=0}=20$ 及 $s\big|_{t=0}=0$ 的解；
(2) 求使 $\dfrac{\mathrm{d}s}{\mathrm{d}t}=0$ 的 $t$ 值及相应的 $s$ 值；
(3) 求使 $s=50$ 的 $k$ 值。`,
      ans: String.raw`(1) 由$s''=-k$，积分得$s'=C_1-kt$。初速度是20，所以$v(t)=20-kt$。再积分，用$s(0)=0$得$s(t)=20t-kt^2/2$。
(2) $v=0$时$t=20/k$，此时$s=400/k-200/k=200/k$。
(3) $200/k=50$给出$k=4$。加速度与初速度方向相反，故为$-4\,\mathrm{m/s^2}$。`,
      exp: String.raw`把“停住”写成速度等于0。解出的停车时间和距离属于同一时刻，用它把$k$和50米联系起来。`,
      rubric: [
        {text: String.raw`由初始条件确定速度和位移`, score: 4},
        {text: String.raw`求出停车时间及对应距离`, score: 3},
        {text: String.raw`由距离确定加速度及其符号`, score: 3}
      ]
    },
    {
      id: 'ch4-1-q5',
      point: ['第4章 不定积分', '不定积分概念与性质'],
      type: 'calc',
      score: 6,
      q: String.raw`一曲线通过点 $(\mathrm{e}^2,3)$，且在任一点处的切线的斜率等于该点横坐标的倒数，求该曲线的方程。`,
      ans: String.raw`设曲线方程为 $y=f(x)$，则点 $(x,y)$ 处的切线斜率为 $f'(x)$，由条件得
$$f'(x)=\frac{1}{x},$$
因此 $f(x)$ 为 $\dfrac{1}{x}$ 的一个原函数，故有 $f(x)=\displaystyle\int\dfrac{1}{x}\mathrm{d}x=\ln|x|+C$.
又，根据条件曲线过点 $(\mathrm{e}^2,3)$，有 $f(\mathrm{e}^2)=3$ 解得 $C=1$，即得所求曲线方程为
$$y=\ln x+1.$$`,
      exp: String.raw`把“横坐标的倒数”译成导数，积分后只剩一个待定常数。经过的点还告诉你应该取0的哪一侧。`,
      rubric: [
        {text: String.raw`写出导数并积分得到对数`, score: 3},
        {text: String.raw`用所给点确定常数及所在区间`, score: 3}
      ]
    },
    {
      id: 'ch4-1-q6',
      point: ['第4章 不定积分', '不定积分概念与性质'],
      type: 'calc',
      score: 10,
      q: String.raw`一物体由静止开始运动，经 $t$ s 后的速度是 $3t^2$ m/s，问
(1) 在 3 s 后物体离开出发点的距离是多少？
(2) 物体走完 360 m 需要多少时间？`,
      ans: String.raw`(1) 设此物体自原点沿横轴正向由静止开始运动，位移函数为 $s=s(t)$，则
$$s(t)=\int v(t)\mathrm{d}t=\int 3t^2\mathrm{d}t=t^3+C,$$
由假设可知 $s(0)=0$，故 $s(t)=t^3$，于是所求距离为 $s(3)=27\ (\mathrm{m})$.
(2) 由 $t^3=360$，得 $t=\sqrt[3]{360}\approx7.11\ (\mathrm{s})$.`,
      exp: String.raw`速度随时间变，不能把末速度当平均速度。先求从0开始的位移，第二问反过来用位移求时间。`,
      rubric: [
        {text: String.raw`积分并用出发点确定常数`, score: 4},
        {text: String.raw`计算3秒内距离`, score: 2},
        {text: String.raw`由路程反求正的时间`, score: 4}
      ]
    },
    {
      id: 'ch4-1-q7',
      point: ['第4章 不定积分', '不定积分概念与性质'],
      type: 'calc',
      score: 8,
      q: String.raw`证明函数 $\arcsin(2x-1)$，$\arccos(1-2x)$ 和 $2\arctan\sqrt{\dfrac{x}{1-x}}$ 都是 $\dfrac{1}{\sqrt{x-x^2}}$ 的原函数。`,
      ans: String.raw`在$0<x<1$上，$1-(2x-1)^2=1-(1-2x)^2=4x(1-x)$。反正弦的内层导数是2，反余弦的负号和内层导数$-2$相消，两者的导数都是$2/\sqrt{4x(1-x)}$。
对第三个函数设$u=\sqrt{x/(1-x)}$。从$u^2=x/(1-x)$得$2uu'=1/(1-x)^2$，且$1+u^2=1/(1-x)$。于是$$(2\arctan u)'=\frac{2u'}{1+u^2}=\frac1{u(1-x)}=\frac1{\sqrt{x-x^2}}.$$三个函数的导数相同，它们之间可以相差常数。`,
      exp: String.raw`先确定三个函数共同可导的区间。前两个的根号化简后相同；最后一个令$u=\sqrt{x/(1-x)}$，先化简$1+u^2$。`,
      rubric: [
        {text: String.raw`确定共同区间并化简根式`, score: 2},
        {text: String.raw`验证反正弦和反余弦的导数`, score: 3},
        {text: String.raw`计算反正切复合函数的导数`, score: 3}
      ]
    }
  ]
};
