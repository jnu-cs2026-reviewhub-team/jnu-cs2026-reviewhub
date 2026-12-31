/* 高等数学第2章 习题2-1 导数概念。（20题）。 */
export default {
  id: 'ch2-1',
  name: '习题2-1 导数概念',
  questions: [
    {
      id: 'ch2-1-q1',
      point: ['第2章 导数与微分', '导数概念与可导性'],
      type: 'calc',
      score: 8,
      q: String.raw`设物体绕定轴旋转，在时间区间 $[0,t]$ 上转过角度 $\theta$，从而转角 $\theta$ 是 $t$ 的函数：$\theta=\theta(t)$。如果旋转是匀速的，那么称 $\omega=\dfrac{\theta}{t}$ 为该物体旋转的角速度。如果旋转是非匀速的，应怎样确定该物体在时刻 $t_0$ 的角速度？`,
      ans: String.raw`取一段时长$h$，这段时间转过的角度为$\theta(t_0+h)-\theta(t_0)$。用转角除以时长得到这段的平均角速度。缩短时段，若极限存在，便得到瞬时角速度$$\omega(t_0)=\lim_{h\to0}\frac{\theta(t_0+h)-\theta(t_0)}{h}=\theta'(t_0).$$若转角用弧度、时间用秒，单位就是弧度每秒。`,
      exp: String.raw`非匀速时，从出发算到$t_0$的平均速度会混进早先的运动。改用从$t_0$开始的一小段时间，让它越来越短。`,
      rubric: [
        {text: String.raw`写出从$t_0$起的转角增量`, score: 3},
        {text: String.raw`用时间增量作分母`, score: 2},
        {text: String.raw`令时长趋于0并认出导数`, score: 3}
      ]
    },
    {
      id: 'ch2-1-q2',
      point: ['第2章 导数与微分', '导数概念与可导性'],
      type: 'calc',
      score: 8,
      q: String.raw`当物体的温度高于周围介质的温度时，物体就不断冷却。若物体的温度 $T$ 与时间 $t$ 的函数关系为 $T=T(t)$，应怎样确定该物体在时刻 $t$ 的冷却速度？`,
      ans: String.raw`按本题《习题全解》的记法，冷却速度取温度对时间的变化率。先算时间$h$内的平均变化率，再取极限，$$v(t)=\lim_{h\to0}\frac{T(t+h)-T(t)}h=T'(t).$$降温时温度的变化率为负或零。若用正数表示单位时间的降温幅度，则写成$-T'(t)$。`,
      exp: String.raw`若1分钟从80度降到78度，温度变化是$-2$度，降温幅度是2度。先明确问的是带符号的变化率，还是每分钟降了几度。`,
      rubric: [
        {text: String.raw`写出同一时段的温差与时长之比`, score: 4},
        {text: String.raw`取极限得到$T'(t)$`, score: 3},
        {text: String.raw`解释变化率与降温幅度的符号`, score: 1}
      ]
    },
    {
      id: 'ch2-1-q3',
      point: ['第2章 导数与微分', '导数概念与可导性'],
      type: 'calc',
      score: 10,
      q: String.raw`设某工厂生产 $x$ 件产品的成本为
$$C(x)=2000+100x-0.1x^2$$（元），
这函数 $C(x)$ 称为成本函数，成本函数 $C(x)$ 的导数 $C'(x)$ 在经济学中称为边际成本。试求
(1) 当生产 100 件产品时的边际成本；
(2) 生产第 101 件产品的成本，并与(1)中求得的边际成本作比较，说明边际成本的实际意义。`,
      ans: String.raw`一次算出两问共用的增量，$$C(100+h)-C(100)=100h-0.1(200h+h^2)=80h-0.1h^2.$$固定成本2000元在作差时消掉了。
(1)除以$h$再令$h\to0$，得到边际成本$C'(100)=80$元/件。
(2)把$h=1$代入增量，得到第101件实际增加$79.9$元。边际成本把成本曲线在100处近似为直线，因此没有计入这一步里的$-0.1h^2$，多估了0.1元。`,
      exp: String.raw`“已经生产100件时的变化率”和“再做一整件增加的钱”是两笔不同的账。把$C(100+h)-C(100)$展开，看哪一项在取导数时消失了。`,
      rubric: [
        {text: String.raw`求出100件处的边际成本80元/件`, score: 4},
        {text: String.raw`算出第101件增量79.9元`, score: 3},
        {text: String.raw`解释导数近似单件增量及差额`, score: 3}
      ]
    },
    {
      id: 'ch2-1-q4',
      point: ['第2章 导数与微分', '导数概念与可导性'],
      type: 'calc',
      score: 6,
      q: String.raw`设 $f(x)=10x^2$，试按定义求 $f'(-1)$。`,
      ans: String.raw`$$\begin{aligned}
f'(-1)&=\lim_{\Delta x\to0}\frac{f(-1+\Delta x)-f(-1)}{\Delta x}=\lim_{\Delta x\to0}\frac{10(-1+\Delta x)^2-10(-1)^2}{\Delta x}\\
&=\lim_{\Delta x\to0}\frac{-20\Delta x+10(\Delta x)^2}{\Delta x}=\lim_{\Delta x\to0}(-20+10\Delta x)=-20.
\end{aligned}$$`,
      exp: String.raw`先算$f(-1+h)$，其中$(-1+h)^2$的交叉项是负的。差商约掉一个$h$后再令它趋于0。`,
      rubric: [
        {text: String.raw`差商以$-1$为基点`, score: 2},
        {text: String.raw`展开、相减并约去$h$`, score: 2},
        {text: String.raw`取极限得到$-20$`, score: 2}
      ]
    },
    {
      id: 'ch2-1-q5',
      point: ['第2章 导数与微分', '导数概念与可导性'],
      type: 'calc',
      score: 6,
      q: String.raw`证明 $(\cos x)'=-\sin x$。`,
      ans: String.raw`$$\begin{aligned}
(\cos x)'&=\lim_{\Delta x\to0}\frac{\cos(x+\Delta x)-\cos x}{\Delta x}=\lim_{\Delta x\to0}\frac{-2\sin\left(x+\dfrac{\Delta x}{2}\right)\sin\dfrac{\Delta x}{2}}{\Delta x}\\
&=\lim_{\Delta x\to0}\left[-\sin\left(x+\frac{\Delta x}{2}\right)\right]\frac{\sin\dfrac{\Delta x}{2}}{\dfrac{\Delta x}{2}}=-\sin x.
\end{aligned}$$`,
      exp: String.raw`定义给的是两个余弦的差，基本极限需要正弦与小角的比。和差化积恰好能把这两件事接起来。`,
      rubric: [
        {text: String.raw`写出余弦的差商`, score: 2},
        {text: String.raw`和差化积并配出$\sin(h/2)/(h/2)$`, score: 2},
        {text: String.raw`保留负号，求得$-\sin x$`, score: 2}
      ]
    },
    {
      id: 'ch2-1-q6',
      point: ['第2章 导数与微分', '导数概念与可导性'],
      type: 'calc',
      score: 10,
      q: String.raw`下列各题中均假定 $f'(x_0)$ 存在，按照导数定义观察下列极限，指出 $A$ 表示什么：
(1) $\lim\limits_{\Delta x\to0}\dfrac{f(x_0-\Delta x)-f(x_0)}{\Delta x}=A$；
(2) $\lim\limits_{x\to0}\dfrac{f(x)}{x}=A$，其中 $f(0)=0$，且 $f'(0)$ 存在；
(3) $\lim\limits_{h\to0}\dfrac{f(x_0+h)-f(x_0-h)}{h}=A$。`,
      ans: String.raw`(1) $A=\lim\limits_{\Delta x\to0}\dfrac{f(x_0-\Delta x)-f(x_0)}{\Delta x}$
$$=-\lim_{-\Delta x\to0}\frac{f(x_0+(-\Delta x))-f(x_0)}{-\Delta x}=-f'(x_0).$$
(2) 由于 $f(0)=0$，故 $A=\lim\limits_{x\to0}\dfrac{f(x)}{x}=\lim\limits_{x\to0}\dfrac{f(x)-f(0)}{x-0}=f'(0)$.
(3) $A=\lim\limits_{h\to0}\dfrac{f(x_0+h)-f(x_0-h)}{h}$
$$=\lim_{h\to0}\left[\frac{f(x_0+h)-f(x_0)}{h}-\frac{f(x_0-h)-f(x_0)}{h}\right]$$
$$=\lim_{h\to0}\frac{f(x_0+h)-f(x_0)}{h}+\lim_{-h\to0}\frac{f(x_0+(-h))-f(x_0)}{-h}$$
$$=2f'(x_0).$$`,
      exp: String.raw`认导数前，分别量出分子两次取值的横向距离。第一问走了$-\Delta x$，第三问从$x_0-h$走到$x_0+h$，分母却只写了$h$。`,
      rubric: [
        {text: String.raw`第(1)问统一增量符号，得到$-f'(x_0)$`, score: 4},
        {text: String.raw`第(2)问用$f(0)=0$补全差商`, score: 3},
        {text: String.raw`第(3)问加减$f(x_0)$拆出两个导数`, score: 3}
      ]
    },
    {
      id: 'ch2-1-q7',
      point: ['第2章 导数与微分', '导数概念与可导性'],
      type: 'calc',
      score: 8,
      q: String.raw`设
$$f(x)=\begin{cases}
\dfrac{2}{3}x^3, & x\le1,\\
x^2, & x>1,
\end{cases}$$
则 $f(x)$ 在 $x=1$ 处的（　）。
(A) 左、右导数都存在　　(B) 左导数存在，右导数不存在
(C) 左导数不存在，右导数存在　　(D) 左、右导数都不存在`,
      ans: String.raw`点值是$f(1)=2/3$。从左边计算，$$\frac{f(x)-f(1)}{x-1}=\frac23(x^2+x+1)\to2.$$从右边计算，分子$x^2-2/3$趋于$1/3$，分母$x-1$趋于$0^+$，差商趋于正无穷。右边曲线没接在点$(1,2/3)$上，不能拿$(x^2)'$在1处的值当右导数。左导数存在，右导数不存在，符合B。`,
      exp: String.raw`左右导数都从同一个点$(1,f(1))$出发。先按带等号的那一段求$f(1)$，别把右边的$x^2$直接求导后代1。`,
      rubric: [
        {text: String.raw`取对接点值$2/3$`, score: 2},
        {text: String.raw`左差商极限为2`, score: 3},
        {text: String.raw`说明右差商无有限极限`, score: 3}
      ]
    },
    {
      id: 'ch2-1-q8',
      point: ['第2章 导数与微分', '导数概念与可导性'],
      type: 'calc',
      score: 8,
      q: String.raw`设 $f(x)$ 可导，$F(x)=f(x)(1+|\sin x|)$，则 $f(0)=0$ 是 $F(x)$ 在 $x=0$ 处可导的（　）。
(A) 充分必要条件　　(B) 充分条件但非必要条件
(C) 必要条件但非充分条件　　(D) 既非充分条件又非必要条件`,
      ans: String.raw`$F(0)=f(0)$，所以$$\frac{F(x)-F(0)}x=\frac{f(x)-f(0)}x+f(x)\frac{|\sin x|}{x}.$$第一项趋于$f'(0)$。因为$f$可导，必有$f(x)\to f(0)$。在0附近，$|\sin x|/x$从右趋于1，从左趋于$-1$，所以左右导数分别是$f'(0)-f(0)$和$f'(0)+f(0)$。它们相等当且仅当$f(0)=0$，这是充分必要条件，选A。`,
      exp: String.raw`把$F$的差商拆成$f$本身的差商和$f(x)|\sin x|/x$。前者两边一致，后一项什么时候也能一致？`,
      rubric: [
        {text: String.raw`拆开差商并用可导推出连续`, score: 3},
        {text: String.raw`分别算出左右导数`, score: 3},
        {text: String.raw`由两者相等得到充分必要条件`, score: 2}
      ]
    },
    {
      id: 'ch2-1-q9',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'calc',
      score: 10,
      q: String.raw`求下列函数的导数：
(1) $y=x^4$；　(2) $y=\sqrt[3]{x^2}$；　(3) $y=x^{1.6}$；
(4) $y=\dfrac{1}{\sqrt{x}}$；　(5) $y=\dfrac{1}{x^2}$；　(6) $y=x^3\sqrt[5]{x}$；
(7) $y=\dfrac{x^2\sqrt[3]{x^2}}{\sqrt{x^5}}$.`,
      ans: String.raw`用$(x^p)'=px^{p-1}$。指数既要乘到前面，又要在原处减1。
(1)$(x^4)'=4x^3$。
(2)$y=x^{2/3}$，当$x\ne0$时$y'=\frac2{3\sqrt[3]x}$。在0处差商为$1/\sqrt[3]h$，无有限极限。
(3)$y'=1.6x^{0.6}$。
(4)$y=x^{-1/2}$，故$y'=-\frac12x^{-3/2}$，$x>0$。
(5)$y=x^{-2}$，故$y'=-2x^{-3}$，$x\ne0$。
(6)$y=x^{3+1/5}=x^{16/5}$，故$y'=\frac{16}5x^{11/5}$。
(7)分母使$x>0$，合并指数$2+2/3-5/2=1/6$，故$y'=\frac16x^{-5/6}$。`,
      exp: String.raw`先把根号和倒数写成幂，把相乘相除换成指数加减。第(7)问先看分母给$x$加了什么限制，第(2)问还要单独看0。`,
      rubric: [
        {text: String.raw`前三问幂次和系数各正确，注意立方根式在0处不可导`, score: 3},
        {text: String.raw`两个倒数改写为负指数并求导`, score: 2},
        {text: String.raw`合并第(6)问指数后求导`, score: 2},
        {text: String.raw`第(7)问说明定义域，先通分合并指数再求导`, score: 3}
      ]
    },
    {
      id: 'ch2-1-q10',
      point: ['第2章 导数与微分', '导数概念与可导性'],
      type: 'calc',
      score: 6,
      q: String.raw`已知物体的运动规律为 $s=t^3$ m，求这物体在 $t=2$ s 时的速度.`,
      ans: String.raw`$s(2)=8$米表示位移。速度是位移关于时间的导数，$v(t)=s'(t)=3t^2$，所以$v(2)=3\times2^2=12$米/秒。`,
      exp: String.raw`先判断$t=2$时的$s$和$v$哪个表示路程。要得到瞬时速度，应该先对时间做什么运算？`,
      rubric: [
        {text: String.raw`由位移求出速度函数$3t^2$`, score: 3},
        {text: String.raw`代入时刻并写对速度单位`, score: 3}
      ]
    },
    {
      id: 'ch2-1-q11',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'calc',
      score: 6,
      q: String.raw`如果 $f(x)$ 为偶函数，且 $f'(0)$ 存在，证明 $f'(0)=0$.`,
      ans: String.raw`$f(x)$ 为偶函数，故有 $f(-x)=f(x)$. 因为
$$f'(0)=\lim_{x\to0}\frac{f(x)-f(0)}{x-0}=\lim_{x\to0}\frac{f(-x)-f(0)}{x-0}$$
$$=-\lim_{-x\to0}\frac{f(-x)-f(0)}{-x-0}=-f'(0),$$
所以 $f'(0)=0$.`,
      exp: String.raw`从原点向左和向右取相同距离，函数值的增量相同，但横坐标的增量互为相反数。若两个方向算出的斜率必须相同，它只能是多少？`,
      rubric: [
        {text: String.raw`利用偶性说明左右差商互为相反数`, score: 3},
        {text: String.raw`利用导数存在说明同一个极限只能为0`, score: 3}
      ]
    },
    {
      id: 'ch2-1-q12',
      point: ['第2章 导数与微分', '导数概念与可导性'],
      type: 'calc',
      score: 8,
      q: String.raw`求曲线 $y=\sin x$ 在具有下列横坐标的各点处切线的斜率：
$$x=\frac{2}{3}\pi,\quad x=\pi.$$`,
      ans: String.raw`由导数的几何意义知
$$k_1=y'\big|_{x=\frac{2}{3}\pi}=\cos x\big|_{x=\frac{2}{3}\pi}=-\frac{1}{2},\quad k_2=y'\big|_{x=\pi}=\cos x\big|_{x=\pi}=-1.$$`,
      exp: String.raw`切线斜率读的是导函数的值。把正弦曲线画在单位圆旁，两个角所在位置都已经过了第一个最高点，斜率应取什么符号？`,
      rubric: [
        {text: String.raw`由$\cos(2\pi/3)$得到$-1/2$`, score: 4},
        {text: String.raw`由$\cos\pi$得到$-1$`, score: 4}
      ]
    },
    {
      id: 'ch2-1-q13',
      point: ['第2章 导数与微分', '导数概念与可导性'],
      type: 'calc',
      score: 8,
      q: String.raw`求曲线 $y=\cos x$ 上点 $\left(\dfrac{\pi}{3},\dfrac{1}{2}\right)$ 处的切线方程和法线方程.`,
      ans: String.raw`$y'=-\sin x$，故切线斜率$k=-\sqrt3/2$。法线与它垂直，斜率为$-1/k=2/\sqrt3$。两条直线都经过$(\pi/3,1/2)$，所以
切线为$y-\frac12=-\frac{\sqrt3}2(x-\frac\pi3)$，
法线为$y-\frac12=\frac2{\sqrt3}(x-\frac\pi3)$。`,
      exp: String.raw`两条直线共用一个点。先由导数得切线斜率，再用斜率乘积为$-1$找法线斜率，写成点斜式就够了。`,
      rubric: [
        {text: String.raw`求出切线斜率`, score: 2},
        {text: String.raw`过题给点写切线`, score: 2},
        {text: String.raw`由垂直关系算出法线斜率`, score: 2},
        {text: String.raw`过同一点写法线`, score: 2}
      ]
    },
    {
      id: 'ch2-1-q14',
      point: ['第2章 导数与微分', '导数概念与可导性'],
      type: 'calc',
      score: 6,
      q: String.raw`求曲线 $y=\mathrm{e}^x$ 在点 $(0,1)$ 处的切线方程.`,
      ans: String.raw`$y'|_{x=0}=\mathrm{e}^x|_{x=0}=1$，
故曲线在 $(0,1)$ 处的切线方程为
$$y-1=1\cdot(x-0),$$
即 $x-y+1=0$.`,
      exp: String.raw`切线经过$(0,1)$，所以截距已经知道。还需要的斜率可以直接从指数函数的导数得到。`,
      rubric: [
        {text: String.raw`求得$y'(0)=1$`, score: 3},
        {text: String.raw`结合切点得到$y=x+1$`, score: 3}
      ]
    },
    {
      id: 'ch2-1-q15',
      point: ['第2章 导数与微分', '导数概念与可导性'],
      type: 'calc',
      score: 8,
      q: String.raw`在抛物线 $y=x^2$ 上取横坐标为 $x_1=1$ 及 $x_2=3$ 的两点，作过这两点的割线. 问该抛物线上哪一点的切线平行于这条割线？`,
      ans: String.raw`割线的斜率
$$k=\frac{3^2-1^2}{3-1}=\frac{8}{2}=4.$$
假设抛物线上点 $(x_0,x_0^2)$ 处的切线平行于该割线，则有
$(x^2)'|_{x=x_0}=4$，即 $2x_0=4$.
故 $x_0=2$，由此得所求点为 $(2,4)$.`,
      exp: String.raw`割线斜率只算一次，两端点都给出了。切线斜率随切点横坐标变化，令它等于刚算出的数，再记得补回纵坐标。`,
      rubric: [
        {text: String.raw`算出割线斜率为4`, score: 3},
        {text: String.raw`解切线平行条件$2x=4$`, score: 3},
        {text: String.raw`给出切点$(2,4)$`, score: 2}
      ]
    },
    {
      id: 'ch2-1-q16',
      point: ['第2章 导数与微分', '导数概念与可导性'],
      type: 'calc',
      score: 10,
      q: String.raw`讨论下列函数在 $x=0$ 处的连续性与可导性：
(1) $y=|\sin x|$；
(2) $y=\begin{cases}x^2\sin\dfrac{1}{x}, & x\neq0,\\0, & x=0.\end{cases}$`,
      ans: String.raw`(1) $\lim\limits_{x\to0}f(x)=\lim\limits_{x\to0}|\sin x|=0=f(0)$，故 $y=|\sin x|$ 在 $x=0$ 处连续. 又
$$f'_-(0)=\lim_{x\to0^-}\frac{f(x)-f(0)}{x-0}=\lim_{x\to0^-}\frac{-\sin x}{x}=-1,$$
$$f'_+(0)=\lim_{x\to0^+}\frac{f(x)-f(0)}{x-0}=\lim_{x\to0^+}\frac{\sin x}{x}=1,$$
$f'_-(0)\neq f'_+(0)$，故 $y=|\sin x|$ 在 $x=0$ 处不可导.
(2) $\lim\limits_{x\to0}f(x)=\lim\limits_{x\to0}x^2\sin\dfrac{1}{x}=0=f(0)$，故函数在 $x=0$ 处连续. 又
$$f'(0)=\lim_{x\to0}\frac{f(x)-f(0)}{x-0}=\lim_{x\to0}\frac{x^2\sin\frac{1}{x}}{x}=\lim_{x\to0}x\sin\frac{1}{x}=0,$$
故函数在 $x=0$ 处可导.`,
      exp: String.raw`都先比较函数值与0的距离，再算差商。除掉一个$x$以后，哪一个还剩下能压住振荡或尖角的因子？`,
      rubric: [
        {text: String.raw`第(1)问判定连续，算出左右导数异号`, score: 5},
        {text: String.raw`第(2)问先证连续，再用夹逼求出差商极限0`, score: 5}
      ]
    },
    {
      id: 'ch2-1-q17',
      point: ['第2章 导数与微分', '导数概念与可导性'],
      type: 'calc',
      score: 8,
      q: String.raw`设函数
$$f(x)=\begin{cases}x^2, & x\leqslant1,\\ax+b, & x>1.\end{cases}$$
为了使函数 $f(x)$ 在 $x=1$ 处连续且可导，$a,b$ 应取什么值？`,
      ans: String.raw`要函数 $f(x)$ 在 $x=1$ 处连续，应有
$$\lim_{x\to1^-}f(x)=\lim_{x\to1^+}f(x)=f(1),$$
即 $1=a+b$.
要函数 $f(x)$ 在 $x=1$ 处可导，应有 $f'_-(1)=f'_+(1)$. 而
$$f'_-(1)=\lim_{x\to1^-}\frac{f(x)-f(1)}{x-1}=\lim_{x\to1^-}\frac{x^2-1}{x-1}=2,$$
$$f'_+(1)=\lim_{x\to1^+}\frac{f(x)-f(1)}{x-1}=\lim_{x\to1^+}\frac{ax+b-1}{x-1}$$
$$=\lim_{x\to1^+}\frac{a(x-1)+a+b-1}{x-1}=\lim_{x\to1^+}\frac{a(x-1)}{x-1}=a.$$
故 $a=2,b=-1$.`,
      exp: String.raw`右边直线要与抛物线平滑相接，既要经过接点，又要有相同的斜率。让这两条要求各给出一个方程。`,
      rubric: [
        {text: String.raw`连续性给出$a+b=1$`, score: 3},
        {text: String.raw`用左右导数相等得到$a=2$`, score: 3},
        {text: String.raw`解得$b=-1$并核对接点`, score: 2}
      ]
    },
    {
      id: 'ch2-1-q18',
      point: ['第2章 导数与微分', '导数概念与可导性'],
      type: 'calc',
      score: 8,
      q: String.raw`已知 $f(x)=\begin{cases}-x, & x<0,\\x^2, & x\geqslant0,\end{cases}$ 求 $f'_+(0)$ 及 $f'_-(0)$，又 $f'(0)$ 是否存在？`,
      ans: String.raw`$f'_-(0)=\lim\limits_{x\to0^-}\dfrac{f(x)-f(0)}{x-0}=\lim\limits_{x\to0^-}\dfrac{-x-0}{x}=-1$，
$f'_+(0)=\lim\limits_{x\to0^+}\dfrac{f(x)-f(0)}{x-0}=\lim\limits_{x\to0^+}\dfrac{x^2-0}{x}=0$.
由于 $f'_-(0)\neq f'_+(0)$，故 $f'(0)$ 不存在.`,
      exp: String.raw`把0处函数值先固定下来。再用$h<0$和$h>0$分别写差商，分段的等号只决定点值，不会替你决定两侧斜率。`,
      rubric: [
        {text: String.raw`左差商趋于$-1$`, score: 3},
        {text: String.raw`右差商趋于0`, score: 3},
        {text: String.raw`指出两者不同，导数不存在`, score: 2}
      ]
    },
    {
      id: 'ch2-1-q19',
      point: ['第2章 导数与微分', '导数概念与可导性'],
      type: 'calc',
      score: 8,
      q: String.raw`已知 $f(x)=\begin{cases}\sin x, & x<0,\\x, & x\geqslant0,\end{cases}$ 求 $f'(x)$.`,
      ans: String.raw`$f'_-(0)=\lim\limits_{x\to0^-}\dfrac{f(x)-f(0)}{x-0}=\lim\limits_{x\to0^-}\dfrac{\sin x}{x}=1$，
$f'_+(0)=\lim\limits_{x\to0^+}\dfrac{f(x)-f(0)}{x-0}=\lim\limits_{x\to0^+}\dfrac{x}{x}=1$.
由于 $f'_-(0)=f'_+(0)=1$，故 $f'(0)=1$. 因此
$$f'(x)=\begin{cases}\cos x, & x<0,\\1, & x\geqslant0.\end{cases}$$`,
      exp: String.raw`在非零点可以各求各的导数。到0要回到差商，正弦那一段会出现熟悉的$\sin h/h$。`,
      rubric: [
        {text: String.raw`写出两侧内部的导函数`, score: 3},
        {text: String.raw`证明0处左右导数都为1`, score: 3},
        {text: String.raw`将0正确并入分段结果`, score: 2}
      ]
    },
    {
      id: 'ch2-1-q20',
      point: ['第2章 导数与微分', '导数概念与可导性'],
      type: 'calc',
      score: 6,
      q: String.raw`证明：双曲线 $xy=a^2$ 上任一点处的切线与两坐标轴构成的三角形的面积都等于 $2a^2$.`,
      ans: String.raw`设切点为$(x_0,y_0)$，则$x_0y_0=a^2$。切线斜率$-a^2/x_0^2=-y_0/x_0$，所以$$y-y_0=-\frac{y_0}{x_0}(x-x_0)\iff \frac{x}{x_0}+\frac{y}{y_0}=2.$$令$y=0$和$x=0$，得到截距$2x_0,2y_0$。三角形两条直角边的长度取绝对值，因此两支双曲线上都有$S=\frac12|2x_0||2y_0|=2a^2$。`,
      exp: String.raw`别把两个截距都化成$x_0$的式子。保留$x_0,y_0$，利用$x_0y_0=a^2$，看看每个截距恰好是切点坐标的几倍。`,
      rubric: [
        {text: String.raw`利用切点关系求斜率`, score: 2},
        {text: String.raw`求出两个轴截距`, score: 2},
        {text: String.raw`用边长求面积并消去切点坐标`, score: 2}
      ]
    }
  ]
};
