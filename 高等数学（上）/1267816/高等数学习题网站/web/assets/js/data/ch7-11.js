/* 高等数学第7章 总习题七。（12题）。 */
export default {
  id: 'ch7-11',
  name: '总习题七',
  questions: [
    {
      id: 'ch7-11-q1',
      point: ['第7章 微分方程', '微分方程综合应用'],
      type: 'calc',
      score: 10,
      q: String.raw`填空：
(1) $xy'''+2x^2y'^2+x^3y=x^4+1$ 是____阶微分方程；
(2) 一阶线性微分方程 $y'+P(x)y=Q(x)$ 的通解为________.
(3) 与积分方程 $y(x)=\displaystyle\int_{x_0}^{x}f(t,y(t))\,dt$ 等价的微分方程初值问题是________________.
(4) 已知 $y=1,y=x,y=x^2$ 是某二阶非齐次线性微分方程的三个解，则该方程的通解为________________.`,
      ans: String.raw`(1)最高阶导数是$y'''$，所以是三阶。$(y')^2$只把一阶导数平方了。
(2)记$\mu=e^{\int P(x)\,dx}$。因$\mu'=P\mu$，方程乘$\mu$便是$(\mu y)'=\mu Q$，故$y=\mu^{-1}(\int\mu Q\,dx+C)$。
(3)对上限求导得$y'=f(x,y)$。令$x=x_0$，积分上下限相同，故$y(x_0)=0$。反过来从$x_0$积分便回到原式。
(4)同一非齐次方程的两个解相减，右边消失。$x-1$和$x^2-1$次数不同，线性无关，齐次部分已经齐了。加回特解1，得$y=1+C_1(x-1)+C_2(x^2-1)$。`,
      exp: String.raw`先分清导数的阶与幂。第(2)问反向用乘积法则，第(3)问别丢掉积分下限提供的信息，第(4)问把三个解两两相减看看。`,
      rubric: [
        {text: String.raw`分清阶与幂`, score: 2},
        {text: String.raw`用积分因子写出通解`, score: 3},
        {text: String.raw`同时给出微分方程和初值`, score: 2},
        {text: String.raw`取两个独立的差并加回特解`, score: 3}
      ]
    },
    {
      id: 'ch7-11-q2',
      point: ['第7章 微分方程', '线性微分方程解的结构'],
      type: 'calc',
      score: 10,
      q: String.raw`以下两题中给出了四个结论，从中选出一个正确的结论：
(1) 设非齐次线性微分方程 $y'+P(x)y=Q(x)$ 有两个不同的解：$y_1(x)$ 与 $y_2(x)$，$C$ 为任意常数，则该方程的通解是（　　）；
(A) $C[y_1(x)-y_2(x)]$　　　　(B) $y_1(x)+C[y_1(x)-y_2(x)]$
(C) $C[y_1(x)+y_2(x)]$　　　　(D) $y_1(x)+C[y_1(x)+y_2(x)]$
(2) 具有特解 $y_1=\mathrm{e}^{-x},y_2=2x\mathrm{e}^{-x},y_3=3\mathrm{e}^x$ 的三阶常系数齐次线性微分方程是（　　）.
(A) $y'''-y''-y'+y=0$　　　　(B) $y'''+y''-y'-y=0$
(C) $y'''-6y''+11y'-6y=0$　　　　(D) $y'''-2y''-y'+2y=0$`,
      ans: String.raw`(1)选B。把$y_1,y_2$代入左边都得$Q$，相减得零，因此差的任意倍只能给齐次解，还得加回$y_1$。若改成相加，右边会多出$2CQ$。
(2)选B。$e^{-x}$和$xe^{-x}$同时出现，要求$-1$是二重根。另一个根是1，前面的常数3不改变它。展开$(r+1)^2(r-1)=r^3+r^2-r-1$就得$y'''+y''-y'-y=0$。`,
      exp: String.raw`第(1)问把选项代入方程左边，看右边能否对任意$C$都等于$Q$。第(2)问先认出重复的特征根，再展开多项式。`,
      rubric: [
        {text: String.raw`(1)保留一个特解和齐次解的任意倍`, score: 5},
        {text: String.raw`(2)辨明二重根并展开多项式`, score: 5}
      ]
    },
    {
      id: 'ch7-11-q3',
      point: ['第7章 微分方程', '微分方程综合应用'],
      type: 'calc',
      score: 10,
      q: String.raw`求以下各式所表示的函数为通解的微分方程：
(1) $(x+C)^2+y^2=1$（其中 $C$ 为任意常数）；
(2) $y=C_1\mathrm{e}^x+C_2\mathrm{e}^{2x}$（其中 $C_1,C_2$ 为任意常数）.`,
      ans: String.raw`(1)对圆的方程求导，得到$2(x+C)+2yy'=0$。原式里需要的是$(x+C)^2$，直接用$(-yy')^2$替换即可。 $y^2[1+(y')^2]=1$。
(2)导数减去原函数会消去$C_1e^x$，得到$y'-y=C_2e^{2x}$。剩下的式子求导等于自身的两倍，也就是$y''-y'=2(y'-y)$。 $y''-3y'+2y=0$。`,
      exp: String.raw`每多一个独立常数，就多求一次导。第(1)问可以把$x+C$当一个整体消去。第(2)问看两个指数能否直接认出特征根。`,
      rubric: [
        {text: String.raw`(1)对圆的方程求导并消去平移量`, score: 5},
        {text: String.raw`(2)消去两个指数的系数`, score: 5}
      ]
    },
    {
      id: 'ch7-11-q4',
      point: ['第7章 微分方程', '微分方程综合应用'],
      type: 'calc',
      score: 10,
      q: String.raw`求下列微分方程的通解：
(1) $xy'+y=2\sqrt{xy}$；　　　　(2) $xy'\ln x+y=ax(\ln x+1)$；
(3) $\dfrac{\mathrm{d}y}{\mathrm{d}x}=\dfrac{y}{2(\ln y-x)}$；　　　　*(4) $\dfrac{\mathrm{d}y}{\mathrm{d}x}+xy-x^3y^3=0$；
(5) $y''+y'^2+1=0$；　　　　(6) $yy''-y'^2-1=0$；
(7) $y''+2y'+5y=\sin 2x$；　　　　(8) $y'''+y''-2y'=x(\mathrm{e}^x+4)$；
*(9) $(y^4-3x^2)\mathrm{d}y+xy\mathrm{d}x=0$；　　　　(10) $y'+x=\sqrt{x^2+y}$.`,
      ans: String.raw`(1)令$z=xy$，则$z'=2\sqrt z$。在$z>0$处有$(\sqrt z)'=1$，故$\sqrt{xy}=x-C$，取$x\ge C$。另有$y=0$，也可以在$x=C$处由$xy=0$接到正值分支。
(2)两边除以$x$，得到$(y\ln x)'=a(x\ln x)'$。于是$y=ax+C/\ln x$，其中$x>0,\ x\ne1$。若要经过$x=1$，只有$C=0$可行。
(3)以$y>0$为自变量，得$dx/dy+2x/y=2\ln y/y$。乘$y^2$后$(y^2x)'=2y\ln y$，积分得$x=\ln y-\frac12+C/y^2$，取$\ln y\ne x$的区间。
(4)先保留$y=0$。对非零解令$z=1/y^2$，可得$z'-2xz=-2x^3$。乘$e^{-x^2}$后右边正是$[(x^2+1)e^{-x^2}]'$，所以$1/y^2=x^2+1+Ce^{x^2}$。
(5)令$p=y'$，则$p'=-(1+p^2)$。积分得$\arctan p=C_1-x$，再积一次得$y=\ln|\cos(x-C_1)|+C_2$。
(6)由$yy''=(y')^2+1$知$y$不为零。将两边乘$2y'/y^3$，得到$[((y')^2+1)/y^2]'=0$。设此正数为$k^2$，则$y''=k^2y$。写$y=Ae^{kx}+Be^{-kx}$代回原式得$4k^2AB=1$。等价地，$y=\pm\cosh[k(x-C)]/k,\ k>0$。
(7)特征根为$-1\pm2i$。试$A\cos2x+B\sin2x$，比较系数得$A+4B=0,\ B-4A=1$，因此$y=e^{-x}(C_1\cos2x+C_2\sin2x)+(\sin2x-4\cos2x)/17$。
(8)特征多项式$r(r-1)(r+2)$有单根0和1，所以给$xe^x$和$4x$试的特解都要多乘$x$。代入$x(Ax+B)e^x+x(Mx+N)$得$6Ax+8A+3B=x$和$-4Mx+2M-2N=4x$。解得$$y=C_1+C_2e^x+C_3e^{-2x}+\left(\frac{x^2}6-\frac{4x}9\right)e^x-x^2-x.$$
(9)对$y\ne0$令$z=x^2$，则$dz/dy=2x\,dx/dy$，原式成为$z'-6z/y=-2y^3$。乘$y^{-6}$后积分得$z/y^6=1/y^2+C$，故$x^2=y^4+Cy^6$。另有$y=0$。
(10)令$u=\sqrt{x^2+y}$，有$2uu'=x+u$，于是$(u-x)'=-(u-x)/(2u)$，$(2u+x)'=(2u+x)/u$。一项取平方再乘另一项，导数恰好为零，得到$(u-x)^2(2u+x)=C$。展开并用$u^2=x^2+y$，可写为$$(x^2+y)^{3/2}=x^3+\tfrac32xy+C_1.$$`,
      exp: String.raw`先看能不能凑出一个整体的导数。第(1)问左边是$(xy)'$，第(3)(9)问把$x$当作$y$的函数反而容易。第(10)问先把整个根式记成$u$，试着把$u-x$的导数也写出来。`,
      rubric: [
        {text: String.raw`(1)把乘积看作未知量并保留零解`, score: 1},
        {text: String.raw`(2)凑出乘积的导数`, score: 1},
        {text: String.raw`(3)互换自变量和因变量`, score: 1},
        {text: String.raw`(4)倒数平方换元并保留零解`, score: 1},
        {text: String.raw`(5)分离变量后再积分`, score: 1},
        {text: String.raw`(6)求出一阶关系并满足原式`, score: 1},
        {text: String.raw`(7)确定三角函数系数`, score: 1},
        {text: String.raw`(8)分别处理两个单根`, score: 1},
        {text: String.raw`(9)对平方换元并补零解`, score: 1},
        {text: String.raw`(10)找到根式与一次项的常量关系`, score: 1}
      ]
    },
    {
      id: 'ch7-11-q5',
      point: ['第7章 微分方程', '微分方程综合应用'],
      type: 'calc',
      score: 10,
      q: String.raw`求下列微分方程满足所给初值条件的特解：
*(1) $y^3\mathrm{d}x+2(x^2-xy^2)\mathrm{d}y=0,x=1$ 时 $y=1$；
(2) $y''-ay'^2=0,x=0$ 时 $y=0,y'=-1$；
(3) $2y''-\sin 2y=0,x=0$ 时 $y=\dfrac{\pi}{2},y'=1$；
(4) $y''+2y'+y=\cos x,x=0$ 时 $y=0,y'=\dfrac{3}{2}$.`,
      ans: String.raw`(1)初始点处$x^2-xy^2=0$，把$x$看成$y$的函数。方程给出$dx/dy=2x/y-2x^2/y^3$。由此$(y^2/x)'=2/y$，从1积分到$y$得$y^2=x(1+2\ln y)$。这条曲线在$(1,1)$处有竖直切线。
(2)令$p=y'$，则$p'=ap^2$。由$(-1/p)'=a$和$p(0)=-1$得$p=-1/(1+ax)$。再从0积分，$a\ne0$时$y=-\ln(1+ax)/a$，取$1+ax>0$。$a=0$时$y=-x$。
(3)乘$y'$得$[(y')^2+\frac12\cos2y]'=0$，初值使括号内等于$1/2$。所以$(y')^2=\sin^2 y$，由$y'(0)=1$取$y'=\sin y$。积分得$\ln\tan(y/2)=x$，即$y=2\arctan e^x$。
(4)齐次解是$(A+Bx)e^{-x}$。因为$\sin x$代入左边只剩$2\cos x$，加上$\sin x/2$就是通解。取$x=0$得$A=0,\ B+1/2=3/2$，故$y=xe^{-x}+\sin x/2$。`,
      exp: String.raw`第(1)问在初始点直接求$dy/dx$会遇到零分母，改求$dx/dy$。第(3)问先乘$y'$，看能否把两边都写成导数。`,
      rubric: [
        {text: String.raw`(1)以纵坐标为自变量并用过点条件`, score: 3},
        {text: String.raw`(2)求出导数再积分并处理零参数`, score: 2},
        {text: String.raw`(3)由初始斜率选定平方根的符号`, score: 3},
        {text: String.raw`(4)重根与正弦特解满足初值`, score: 2}
      ]
    },
    {
      id: 'ch7-11-q6',
      point: ['第7章 微分方程', '微分方程综合应用'],
      type: 'calc',
      score: 6,
      q: String.raw`已知某曲线经过点 $(1,1)$，它的切线在纵轴上的截距等于切点的横坐标，求它的方程.`,
      ans: String.raw`在$(x,y)$处的切线为$Y=y+y'(X-x)$。取$X=0$，题意给出$y-xy'=x$。将其改写为$(y/x)'=(xy'-y)/x^2=-1/x$，从1积分到$x$得$y/x-1=-\ln x$，所以$y=x(1-\ln x),\ x>0$。`,
      exp: String.raw`写切线方程时把切点坐标和切线上任意一点分开。令后者横坐标为零，就能读出截距。`,
      rubric: [
        {text: String.raw`把纵截距写成函数值与斜率的关系`, score: 2},
        {text: String.raw`识别商的导数或解线性方程`, score: 2},
        {text: String.raw`由过点条件定常数`, score: 2}
      ]
    },
    {
      id: 'ch7-11-q7',
      point: ['第7章 微分方程', '微分方程综合应用'],
      type: 'calc',
      score: 8,
      q: String.raw`已知某车间的容积为 $30\times30\times6\ \mathrm{m}^3$，其中的空气含 $0.12\%$ 的 $\mathrm{CO}_2$（以容积计算）. 现以含 $\mathrm{CO}_2$ $0.04\%$ 的新鲜空气输入，问每分钟应输入多少，才能在 $30\ \mathrm{min}$ 后使车间空气中 $\mathrm{CO}_2$ 的含量不超过 $0.06\%$？（假定输入的新鲜空气与原有空气很快混合均匀后，以相同的流量排出.）`,
      ans: String.raw`车间容积是$5400\,\mathrm m^3$。设流量为$v$，浓度用体积分数$c(t)$表示。每分钟进入的量减去排出的量给出$5400c'=v(0.0004-c)$。于是$$c(t)-0.0004=0.0008e^{-vt/5400}.$$30分钟后要求浓度差不超过$0.0002$，即$e^{-v/180}\le1/4$，解得$v\ge180\ln4\approx249.53\,\mathrm{m^3/min}$。若流量取整数，至少为每分钟250立方米。`,
      exp: String.raw`把浓度减去新风中的固定浓度，剩下的差值会按指数衰减。先算30分钟后这部分最多能剩下原来的几分之几。`,
      rubric: [
        {text: String.raw`按流入量减流出量列方程`, score: 3},
        {text: String.raw`写出浓度差随时间的变化`, score: 2},
        {text: String.raw`由上限算出流量下界并向上取整`, score: 3}
      ]
    },
    {
      id: 'ch7-11-q8',
      point: ['第7章 微分方程', '微分方程综合应用'],
      type: 'calc',
      score: 8,
      q: String.raw`设可导函数 $\varphi(x)$ 满足
$$\varphi(x)\cos x+2\int_0^x\varphi(t)\sin t\mathrm{d}t=x+1,$$
求 $\varphi(x)$.`,
      ans: String.raw`令$x=0$得$\varphi(0)=1$。求导后$\varphi'\cos x+\varphi\sin x=1$。在$\cos x\ne0$的区间内，$(\varphi/\cos x)'=\sec^2x$，故$\varphi=\sin x+C\cos x$。初值给出$C=1$。在$\cos x=0$处，两侧导数均须等于同一个值$-C\sin x$，所以相邻区间的常数也相同。于是$\varphi(x)=\sin x+\cos x$。`,
      exp: String.raw`求导后把两个含$\varphi(x)\sin x$的项合并。试试看再除以$\cos^2x$，左边是不是一个商的导数。`,
      rubric: [
        {text: String.raw`由原式得到初值`, score: 2},
        {text: String.raw`正确合并求导后的两项`, score: 2},
        {text: String.raw`解一阶方程并定常数`, score: 3},
        {text: String.raw`说明余弦为零时也成立`, score: 1}
      ]
    },
    {
      id: 'ch7-11-q9',
      point: ['第7章 微分方程', '微分方程综合应用'],
      type: 'calc',
      score: 8,
      q: String.raw`设光滑曲线 $y=\varphi(x)$ 过原点，且当 $x>0$ 时 $\varphi(x)>0$. 对应于 $[0,x]$ 一段曲线的弧长为 $\mathrm{e}^x-1$，求 $\varphi(x)$.`,
      ans: String.raw`对$\int_0^x\sqrt{1+[\varphi'(t)]^2}\,dt=e^x-1$求导得$|\varphi'(x)|=\sqrt{e^{2x}-1}$。在$x>0$时右边严格为正，光滑曲线的斜率不能变号。若取负号，从原点出发便落到横轴下方，故只取正号。令$u=\sqrt{e^{2t}-1}$，则$dt=u\,du/(1+u^2)$。于是$$\varphi(x)=\int_0^{\sqrt{e^{2x}-1}}\frac{u^2}{1+u^2}\,du=\sqrt{e^{2x}-1}-\arctan\sqrt{e^{2x}-1}.$$`,
      exp: String.raw`弧长函数的导数能确定斜率的绝对值。斜率在正半轴上能否变号？再用曲线过原点且在横轴上方决定取哪一支。`,
      rubric: [
        {text: String.raw`由弧长求出斜率的绝对值`, score: 2},
        {text: String.raw`论证斜率不变号并选正号`, score: 2},
        {text: String.raw`换元积分并用过原点条件`, score: 4}
      ]
    },
    {
      id: 'ch7-11-q10',
      point: ['第7章 微分方程', '线性微分方程解的结构'],
      type: 'calc',
      score: 10,
      q: String.raw`设 $y_1(x),y_2(x)$ 是二阶齐次线性方程 $y''+p(x)y'+q(x)y=0$ 的两个解，令
$$W(x)=\begin{vmatrix}y_1(x)&y_2(x)\\ y_1'(x)&y_2'(x)\end{vmatrix}=y_1(x)y_2'(x)-y_1'(x)y_2(x),$$
证明：(1) $W(x)$ 满足方程 $W'+p(x)W=0$；
(2) $W(x)=W(x_0)\mathrm{e}^{-\int_{x_0}^{x}p(t)\mathrm{d}t}$.`,
      ans: String.raw`(1)用乘积法则展开，交叉项抵消，得$W'=y_1y_2''-y_1''y_2$。将$y_i''=-py_i'-qy_i$代入，含$q$的两项也抵消，故$W'=-p(y_1y_2'-y_1'y_2)=-pW$。
(2)令$P(x)=\int_{x_0}^xp(t)\,dt$，则$(e^PW)'=e^P(W'+pW)=0$。所以$e^PW$恒等于它在$x_0$处的值$W(x_0)$，即$$W(x)=W(x_0)e^{-\int_{x_0}^xp(t)\,dt}.$$整个过程不需除以$W$，也包括$W(x_0)=0$的情形。`,
      exp: String.raw`把行列式展开再求导，两个一阶导数的乘积会抵消。第二问试着乘一个积分因子，这样即使两个解线性相关也能直接算。`,
      rubric: [
        {text: String.raw`求导消去交叉项`, score: 3},
        {text: String.raw`代回方程消去零阶项`, score: 2},
        {text: String.raw`用积分因子得到常量`, score: 3},
        {text: String.raw`在初始点确定常量`, score: 2}
      ]
    },
    {
      id: 'ch7-11-q11',
      point: ['第7章 微分方程', '常系数线性微分方程与欧拉方程'],
      type: 'calc',
      score: 10,
      q: String.raw`求下列欧拉方程的通解：
(1) $x^2y''+3xy'+y=0$；　　　　(2) $x^2y''-4xy'+6y=x$.`,
      ans: String.raw`(1)在不跨过零点的区间上，取$t=\ln|x|$，则$xy'=y_t,\ x^2y''=y_{tt}-y_t$。原式变为$y_{tt}+2y_t+y=0$，重根$-1$给出$(A+Bt)e^{-t}$。换回$x$，符号可并入常数。 $y=(C_1+C_2\ln|x|)/x,\quad x\ne0$。
(2)代入幂函数，倍数因子是$r(r-1)-4r+6=(r-2)(r-3)$。取2和3得两个齐次解。一次幂的倍数因子是2，故要产生右边的$x$，只需加$x/2$。 $y=C_1x^2+C_2x^3+x/2,\quad x\ne0$。`,
      exp: String.raw`两式都能试幂函数。第(1)问若得重根，想想换元后重复根应多乘什么。第(2)问先算左边作用在$x$上的结果。`,
      rubric: [
        {text: String.raw`(1)二重根配上对数项`, score: 5},
        {text: String.raw`(2)两个幂函数解及一次特解`, score: 5}
      ]
    },
    {
      id: 'ch7-11-q12',
      point: ['第7章 微分方程', '常系数线性微分方程与欧拉方程'],
      type: 'calc',
      score: 10,
      q: String.raw`求下列常系数线性微分方程组的通解：
(1) $\begin{cases}\dfrac{\mathrm{d}x}{\mathrm{d}t}+2\dfrac{\mathrm{d}y}{\mathrm{d}t}+y=0,\\ 3\dfrac{\mathrm{d}x}{\mathrm{d}t}+2x+4\dfrac{\mathrm{d}y}{\mathrm{d}t}+3y=t;\end{cases}$
(2) $\begin{cases}\dfrac{\mathrm{d}^2x}{\mathrm{d}t^2}+2\dfrac{\mathrm{d}x}{\mathrm{d}t}+x+\dfrac{\mathrm{d}y}{\mathrm{d}t}+y=0,\\ \dfrac{\mathrm{d}x}{\mathrm{d}t}+x+\dfrac{\mathrm{d}^2y}{\mathrm{d}t^2}+2\dfrac{\mathrm{d}y}{\mathrm{d}t}+y=\mathrm{e}^t.\end{cases}$`,
      ans: String.raw`(1)第二式减去第一式的3倍，得$2x-2y'=t$。把$x=y'+t/2$代入第一式，得$y''+2y'+y=-1/2$。重根$-1$给$(A+Bt)e^{-t}$，常数特解是$-1/2$，再由$y'$求$x$。 $y=(A+Bt)e^{-t}-\frac12,\quad x=(B-A-Bt)e^{-t}+\frac t2$。
(2)令$u=x+y,\ v=x-y$，两式相加得$u''+3u'+2u=e^t$，相减得$v''+v'=-e^t$。前者特征根$-1,-2$，后者为$0,-1$。分别代入$e^t$，左边倍数为6和2，而右边符号相反。 $x=(u+v)/2,\ y=(u-v)/2$，其中$u=Ae^{-t}+Be^{-2t}+e^t/6,\quad v=C+De^{-t}-e^t/2$。`,
      exp: String.raw`第(1)问第二式减第一式的3倍，能把$x'$消去。第(2)问两个方程左右对称，尝试分别求和与差。`,
      rubric: [
        {text: String.raw`(1)相减消元并由重根求两个函数`, score: 5},
        {text: String.raw`(2)和差各有两个常数并分别求特解`, score: 5}
      ]
    }
  ]
};
