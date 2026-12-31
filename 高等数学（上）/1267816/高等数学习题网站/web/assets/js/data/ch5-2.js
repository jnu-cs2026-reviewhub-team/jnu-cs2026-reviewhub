/* 高等数学第5章 习题5-2 微积分基本公式。（16题）。 */
export default {
  id: 'ch5-2',
  name: '习题5-2 微积分基本公式',
  questions: [
    {
      id: 'ch5-2-q1',
      point: ['第5章 定积分', '微积分基本公式与定积分计算'],
      type: 'calc',
      score: 8,
      q: String.raw`试求函数 $y=\displaystyle\int_0^x\sin t\mathrm{d}t$ 当 $x=0$ 及 $x=\dfrac{\pi}{4}$ 时的导数.`,
      ans: String.raw`$\dfrac{\mathrm{d}y}{\mathrm{d}x}=\sin x$，因此 $\left.\dfrac{\mathrm{d}y}{\mathrm{d}x}\right|_{x=0}=0$，$\left.\dfrac{\mathrm{d}y}{\mathrm{d}x}\right|_{x=\frac{\pi}{4}}=\dfrac{\sqrt{2}}{2}$.`,
      exp: String.raw`上限变动一点，积分就多出一条窄带。它的高度接近上限处的函数值，先由此写出一般的导数再代点。`,
      rubric: [
        {text: String.raw`由变上限积分得到导数函数`, score: 4},
        {text: String.raw`代入0`, score: 2},
        {text: String.raw`求出$\pi/4$处的导数`, score: 2}
      ]
    },
    {
      id: 'ch5-2-q2',
      point: ['第5章 定积分', '微积分基本公式与定积分计算'],
      type: 'calc',
      score: 8,
      q: String.raw`求由参数表达式 $x=\displaystyle\int_0^t\sin u\mathrm{d}u,\ y=\int_0^t\cos u\mathrm{d}u$ 所确定的函数对 $x$ 的导数 $\dfrac{\mathrm{d}y}{\mathrm{d}x}$.`,
      ans: String.raw`由变上限积分求导得$dx/dt=\sin t,\ dy/dt=\cos t$。当$\sin t\ne0$时，$dy/dx=\cos t/\sin t=\cot t$。若$\sin t=0$，此时$\cos t\ne0$，切线竖直，没有有限的斜率。`,
      exp: String.raw`参数$t$同时控制横纵坐标。先算每个坐标对$t$的变化率，再把纵向速度除以横向速度。`,
      rubric: [
        {text: String.raw`求出两个参数导数`, score: 4},
        {text: String.raw`按纵坐标对横坐标取比`, score: 2},
        {text: String.raw`说明斜率存在的条件`, score: 2}
      ]
    },
    {
      id: 'ch5-2-q3',
      point: ['第5章 定积分', '微积分基本公式与定积分计算'],
      type: 'calc',
      score: 8,
      q: String.raw`求由 $\displaystyle\int_0^y e^t\mathrm{d}t+\int_0^x\cos t\mathrm{d}t=0$ 所确定的隐函数对 $x$ 的导数 $\dfrac{\mathrm{d}y}{\mathrm{d}x}$.`,
      ans: String.raw`令$G(y)=\int_0^y e^t dt$，则$G'(y)=e^y$。所以$G(y(x))$对$x$的导数是$e^yy'$。原等式求导得$e^yy'+\cos x=0$，故$y'=-e^{-y}\cos x$。`,
      exp: String.raw`第一个积分的上限是$y(x)$，把它看成复合函数。对$x$求导时要乘上限自身的导数。`,
      rubric: [
        {text: String.raw`写出含$y'$的第一项导数`, score: 3},
        {text: String.raw`求出第二项导数`, score: 2},
        {text: String.raw`解出$y'$并保留负号`, score: 3}
      ]
    },
    {
      id: 'ch5-2-q4',
      point: ['第5章 定积分', '微积分基本公式与定积分计算'],
      type: 'calc',
      score: 8,
      q: String.raw`当 $x$ 为何值时，函数 $I(x)=\displaystyle\int_0^x te^{-t^2}\mathrm{d}t$ 有极值？`,
      ans: String.raw`$I'(x)=xe^{-x^2}$。指数恒正，因此当$x$由负变正时，$I'$也由负变正，$I$先减后增。它只有一个极值点$x=0$，此处取得极小值$I(0)=0$。`,
      exp: String.raw`先对上限求导，再分清哪个因子可以等于0。驻点是否为极值点，取决于左右导数的符号。`,
      rubric: [
        {text: String.raw`用上限求导得到$I'$`, score: 3},
        {text: String.raw`求出唯一驻点`, score: 2},
        {text: String.raw`验证两侧导数变号并判断极值类型`, score: 3}
      ]
    },
    {
      id: 'ch5-2-q5',
      point: ['第5章 定积分', '微积分基本公式与定积分计算'],
      type: 'calc',
      score: 10,
      q: String.raw`计算下列各导数：
(1)$\dfrac{\mathrm{d}}{\mathrm{d}x}\displaystyle\int_0^{x^2}\sqrt{1+t^2}\mathrm{d}t$；　　　　（2）$\dfrac{\mathrm{d}}{\mathrm{d}x}\displaystyle\int_{x^2}^{x^3}\frac{\mathrm{d}t}{\sqrt{1+t^4}}$；
(3)$\dfrac{\mathrm{d}}{\mathrm{d}x}\displaystyle\int_{\sin x}^{\cos x}\cos(\pi t^2)\mathrm{d}t$.`,
      ans: String.raw`(1) $\dfrac{\mathrm{d}}{\mathrm{d}x}\displaystyle\int_0^{x^2}\sqrt{1+t^2}\mathrm{d}t=2x\sqrt{1+x^4}$.
(2) $\dfrac{\mathrm{d}}{\mathrm{d}x}\displaystyle\int_{x^2}^{x^3}\dfrac{\mathrm{d}t}{\sqrt{1+t^4}}=\dfrac{\mathrm{d}}{\mathrm{d}x}\left(\int_0^{x^3}\dfrac{\mathrm{d}t}{\sqrt{1+t^4}}-\int_0^{x^2}\dfrac{\mathrm{d}t}{\sqrt{1+t^4}}\right)$
$$=\frac{3x^2}{\sqrt{1+x^{12}}}-\frac{2x}{\sqrt{1+x^8}}.$$
(3) $\dfrac{\mathrm{d}}{\mathrm{d}x}\displaystyle\int_{\sin x}^{\cos x}\cos(\pi t^2)\mathrm{d}t=\dfrac{\mathrm{d}}{\mathrm{d}x}\left[\int_0^{\cos x}\cos(\pi t^2)\mathrm{d}t-\int_0^{\sin x}\cos(\pi t^2)\mathrm{d}t\right]$
$$=-\sin x\cos(\pi\cos^2x)-\cos x\cos(\pi\sin^2x)$$
$$=-\sin x\cos(\pi-\pi\sin^2x)-\cos x\cos(\pi\sin^2x)$$
$$=(\sin x-\cos x)\cos(\pi\sin^2x).$$`,
      exp: String.raw`把上下限都在变的积分拆成两个从0出发的积分。每一项代入对应端点再乘端点的导数，别忘了下限那一项外面还有减号。`,
      rubric: [
        {text: String.raw`对平方上限使用链式法则`, score: 3},
        {text: String.raw`计算幂函数上下限的两项贡献并相减`, score: 4},
        {text: String.raw`处理正弦、余弦两个端点及其导数`, score: 3}
      ]
    },
    {
      id: 'ch5-2-q6',
      point: ['第5章 定积分', '微积分基本公式与定积分计算'],
      type: 'calc',
      score: 8,
      q: String.raw`证明 $f(x)=\displaystyle\int_1^x\sqrt{1+t^3}\mathrm{d}t$ 在 $[-1,+\infty)$ 上是单调增加函数，并求 $(f^{-1})'(0)$.`,
      ans: String.raw`对$-1\le u<v$，$f(v)-f(u)=\int_u^v\sqrt{1+t^3}\,dt>0$，因为被积函数除了可能在左端点外都为正。所以$f$严格递增。上下限相等时积分为0，即$f(1)=0$，故$f^{-1}(0)=1$。在这一点$f'(1)=\sqrt2$，因此$(f^{-1})'(0)=1/f'(1)=\sqrt2/2$。`,
      exp: String.raw`先确认函数有反函数。然后找原函数图像上纵坐标为0的点，反函数在0处的斜率要用这个点的切线来算。`,
      rubric: [
        {text: String.raw`证明整个区间严格递增`, score: 3},
        {text: String.raw`定位$f^{-1}(0)$`, score: 2},
        {text: String.raw`在正确的自变量处取导数倒数`, score: 3}
      ]
    },
    {
      id: 'ch5-2-q7',
      fig: 'assets/img/fig5-8.png',
      point: ['第5章 定积分', '微积分基本公式与定积分计算'],
      type: 'calc',
      score: 8,
      q: String.raw`设 $f(x)$ 具有三阶连续导数，$y=f(x)$ 的图形如图 5-8 所示. 问下列积分中的哪一个积分值为负？
（A）$\displaystyle\int_{-1}^3 f(x)\mathrm{d}x$
（B）$\displaystyle\int_{-1}^3 f'(x)\mathrm{d}x$
（C）$\displaystyle\int_{-1}^3 f''(x)\mathrm{d}x$
（D）$\displaystyle\int_{-1}^3 f'''(x)\mathrm{d}x$`,
      ans: String.raw`A是图中横轴上方的面积，为正。B只比较端点高度，$f(3)-f(-1)=0$。C比较斜率，图像从左端向上穿过横轴，到右端向下穿过横轴，所以$f'(3)-f'(-1)<0$。D比较二阶导数，左端附近斜率减小，右端附近斜率增大，故$f''(3)-f''(-1)>0$。只有C为负。`,
      exp: String.raw`对导数积分，会得到低一阶函数在两端的差。读图先看端点高度，再看端点斜率，最后看斜率在端点附近如何变化。`,
      rubric: [
        {text: String.raw`判断有向面积`, score: 2},
        {text: String.raw`比较两端函数值`, score: 2},
        {text: String.raw`比较两端切线斜率`, score: 2},
        {text: String.raw`比较两端曲线的凹凸性`, score: 2}
      ]
    },
    {
      id: 'ch5-2-q8',
      point: ['第5章 定积分', '微积分基本公式与定积分计算'],
      type: 'calc',
      score: 10,
      q: String.raw`计算下列各定积分：
(1)$\displaystyle\int_0^a(3x^2-x+1)\mathrm{d}x$；　　　　（2）$\displaystyle\int_1^2\left(x^2+\frac{1}{x^4}\right)\mathrm{d}x$；
(3)$\displaystyle\int_4^9\sqrt{x}(1+\sqrt{x})\mathrm{d}x$；　　　　（4）$\displaystyle\int_{\frac{1}{\sqrt{3}}}^{\sqrt{3}}\frac{\mathrm{d}x}{1+x^2}$；
(5)$\displaystyle\int_{-\frac{1}{2}}^{\frac{1}{2}}\frac{\mathrm{d}x}{\sqrt{1-x^2}}$；　　　　（6）$\displaystyle\int_0^{\sqrt{3}a}\frac{\mathrm{d}x}{a^2+x^2}$；
(7)$\displaystyle\int_0^1\frac{\mathrm{d}x}{\sqrt{4-x^2}}$；　　　　（8）$\displaystyle\int_{-1}^0\frac{3x^4+3x^2+1}{x^2+1}\mathrm{d}x$；
(9)$\displaystyle\int_{-e-1}^{-2}\frac{\mathrm{d}x}{1+x}$；　　　　（10）$\displaystyle\int_0^{\frac{\pi}{4}}\tan^2\theta\mathrm{d}\theta$；
(11)$\displaystyle\int_0^{2\pi}|\sin x|\mathrm{d}x$；
(12)$\displaystyle\int_0^2 f(x)\mathrm{d}x$，其中 $f(x)=\begin{cases}x+1,&x\leqslant1,\\\dfrac{1}{2}x^2,&x>1.\end{cases}$`,
      ans: String.raw`(1) $\displaystyle\int_0^a(3x^2-x+1)\mathrm{d}x=\left[x^3-\frac{1}{2}x^2+x\right]_0^a$
$$=a^3-\frac{1}{2}a^2+a=a\left(a^2-\frac{1}{2}a+1\right).$$
(2) $\displaystyle\int_1^2\left(x^2+\frac{1}{x^4}\right)\mathrm{d}x=\left[\frac{1}{3}x^3-\frac{1}{3x^3}\right]_1^2=\frac{21}{8}.$
(3) $\displaystyle\int_4^9\sqrt{x}(1+\sqrt{x})\mathrm{d}x=\int_4^9(\sqrt{x}+x)\mathrm{d}x=\left[\frac{2}{3}x^{\frac{3}{2}}+\frac{x^2}{2}\right]_4^9=\frac{271}{6}.$
(4) $\displaystyle\int_{\frac{1}{\sqrt{3}}}^{\sqrt{3}}\frac{\mathrm{d}x}{1+x^2}=\left[\arctan x\right]_{\frac{1}{\sqrt{3}}}^{\sqrt{3}}=\frac{\pi}{6}.$
(5) $\displaystyle\int_{-\frac{1}{2}}^{\frac{1}{2}}\frac{\mathrm{d}x}{\sqrt{1-x^2}}=\left[\arcsin x\right]_{-\frac{1}{2}}^{\frac{1}{2}}=\frac{\pi}{3}.$
(6) $\displaystyle\int_0^{\sqrt{3}a}\frac{\mathrm{d}x}{a^2+x^2}=\left[\frac{1}{a}\arctan\frac{x}{a}\right]_0^{\sqrt{3}a}=\frac{\pi}{3a}.$
(7) $\displaystyle\int_0^1\frac{\mathrm{d}x}{\sqrt{4-x^2}}=\left[\arcsin\frac{x}{2}\right]_0^1=\frac{\pi}{6}.$
(8) $\displaystyle\int_{-1}^0\frac{3x^4+3x^2+1}{x^2+1}\mathrm{d}x=\int_{-1}^0\left(3x^2+\frac{1}{x^2+1}\right)\mathrm{d}x$
$$=\left[x^3+\arctan x\right]_{-1}^0=1+\frac{\pi}{4}.$$
(9) $\displaystyle\int_{-\mathrm{e}-1}^{-2}\frac{\mathrm{d}x}{1+x}=\left[\ln|1+x|\right]_{-\mathrm{e}-1}^{-2}=-1.$
(10) $\displaystyle\int_0^{\frac{\pi}{4}}\tan^2\theta\mathrm{d}\theta=\int_0^{\frac{\pi}{4}}(\sec^2\theta-1)\mathrm{d}\theta=\left[\tan\theta-\theta\right]_0^{\frac{\pi}{4}}=1-\frac{\pi}{4}.$
(11) $\displaystyle\int_0^{2\pi}|\sin x|\mathrm{d}x=\int_0^{\pi}\sin x\mathrm{d}x+\int_{\pi}^{2\pi}(-\sin x)\mathrm{d}x$
$$=[-\cos x]_0^{\pi}+[\cos x]_{\pi}^{2\pi}=4.$$
(12) $\displaystyle\int_0^2 f(x)\mathrm{d}x=\int_0^1(x+1)\mathrm{d}x+\int_1^2\frac{1}{2}x^2\mathrm{d}x$
$$=\left[\frac{x^2}{2}+x\right]_0^1+\left[\frac{x^3}{6}\right]_1^2=\frac{8}{3}.$$`,
      exp: String.raw`第2问写成负幂再积。第8问先把三次以上的项除出去，第9问注意对数的绝对值。最后两问分别在正弦变号处和函数分界点拆开积分。`,
      rubric: [
        {text: String.raw`第1至3问用幂函数原函数计算端点差`, score: 2},
        {text: String.raw`第4至7问处理反三角函数的参数与端点`, score: 2},
        {text: String.raw`第8、9问分别化简有理式和带绝对值的对数`, score: 2},
        {text: String.raw`第10、11问化简正切平方并分段去绝对值`, score: 2},
        {text: String.raw`第12问按分界点分别积分后相加`, score: 2}
      ]
    },
    {
      id: 'ch5-2-q9',
      point: ['第5章 定积分', '微积分基本公式与定积分计算'],
      type: 'calc',
      score: 10,
      q: String.raw`设 $k\in\mathbf{N}_+$. 试证下列各题：
(1)$\displaystyle\int_{-\pi}^{\pi}\cos kx\mathrm{d}x=0$；　　　　（2）$\displaystyle\int_{-\pi}^{\pi}\sin kx\mathrm{d}x=0$；
(3)$\displaystyle\int_{-\pi}^{\pi}\cos^2kx\mathrm{d}x=\pi$；　　　　（4）$\displaystyle\int_{-\pi}^{\pi}\sin^2kx\mathrm{d}x=\pi$.`,
      ans: String.raw`(1) $\displaystyle\int_{-\pi}^{\pi}\cos kx\mathrm{d}x=\left[\frac{1}{k}\sin kx\right]_{-\pi}^{\pi}=0$.
(2) $\displaystyle\int_{-\pi}^{\pi}\sin kx\mathrm{d}x=\left[-\frac{1}{k}\cos kx\right]_{-\pi}^{\pi}=0$.
(3) $\displaystyle\int_{-\pi}^{\pi}\cos^2kx\mathrm{d}x=\frac{1}{2}\int_{-\pi}^{\pi}(1+\cos 2kx)\mathrm{d}x=\frac{1}{2}\int_{-\pi}^{\pi}\mathrm{d}x=\pi$，其中由(1)得到 $\displaystyle\int_{-\pi}^{\pi}\cos 2kx\mathrm{d}x=0$.
(4) $\displaystyle\int_{-\pi}^{\pi}\sin^2kx\mathrm{d}x=\frac{1}{2}\int_{-\pi}^{\pi}(1-\cos 2kx)\mathrm{d}x=\frac{1}{2}\int_{-\pi}^{\pi}\mathrm{d}x=\pi$，其中由(1)得到 $\displaystyle\int_{-\pi}^{\pi}\cos 2kx\mathrm{d}x=0$.`,
      exp: String.raw`正整数$k$保证区间刚好容下整周期。想想三角函数平方后为什么不再相消，降幂后哪一项会留下来？`,
      rubric: [
        {text: String.raw`验证余弦在整周期的积分`, score: 2},
        {text: String.raw`用对称性或端点计算正弦积分`, score: 2},
        {text: String.raw`降低余弦的幂并积分常数项`, score: 3},
        {text: String.raw`降低正弦的幂并积分常数项`, score: 3}
      ]
    },
    {
      id: 'ch5-2-q10',
      point: ['第5章 定积分', '微积分基本公式与定积分计算'],
      type: 'calc',
      score: 10,
      q: String.raw`设 $k,l\in\mathbf{N}_+$，且 $k\neq l$. 证明：
(1)$\displaystyle\int_{-\pi}^{\pi}\cos kx\sin lx\mathrm{d}x=0$；　　　　（2）$\displaystyle\int_{-\pi}^{\pi}\cos kx\cos lx\mathrm{d}x=0$；
(3)$\displaystyle\int_{-\pi}^{\pi}\sin kx\sin lx\mathrm{d}x=0$.`,
      ans: String.raw`(1) $\cos kx\sin lx$是奇函数，在对称区间上的积分为0。
(2)(3) 两个余弦相乘得$[\cos((k-l)x)+\cos((k+l)x)]/2$，两个正弦相乘则把中间的加号换成减号。$k-l$和$k+l$都是非零整数，所以每项在$[-\pi,\pi]$上都积成0。若$k=l$，差角项就会变成常数1，这正是必须排除的情况。`,
      exp: String.raw`第一项先看奇偶性。后两项用积化和差，检查为什么题目特意要求$k\ne l$。`,
      rubric: [
        {text: String.raw`说明正弦与余弦的乘积是奇函数`, score: 3},
        {text: String.raw`写出余弦乘积公式并积分`, score: 3},
        {text: String.raw`处理正弦乘积并说明频率不为0`, score: 4}
      ]
    },
    {
      id: 'ch5-2-q11',
      point: ['第5章 定积分', '微积分基本公式与定积分计算'],
      type: 'calc',
      score: 10,
      q: String.raw`求下列极限：
(1)$\displaystyle\lim\limits_{x\to 0}\frac{\displaystyle\int_0^x\cos t^2\mathrm{d}t}{x}$；　　　　（2）$\displaystyle\lim\limits_{x\to 0}\frac{\left(\displaystyle\int_0^x e^{t^2}\mathrm{d}t\right)^2}{\displaystyle\int_0^x te^{2t^2}\mathrm{d}t}$.`,
      ans: String.raw`(1) 令$A(x)=\int_0^x\cos(t^2)\,dt$。因$A(0)=0$，所求极限是$A'(0)=\cos0=1$。
(2) 同理$\int_0^x e^{t^2}dt\sim x$，整个分子等价于$x^2$。分母$\int_0^x te^{2t^2}dt=(e^{2x^2}-1)/4\sim x^2/2$。两者比值趋于2。`,
      exp: String.raw`第一问是一个短区间上的平均值。第二问先看分子里面的积分与$x$相比的极限，再单独处理分母，它可以直接求出来。`,
      rubric: [
        {text: String.raw`认出第一问在0处的导数`, score: 4},
        {text: String.raw`确定第二问分子的二阶主项`, score: 3},
        {text: String.raw`计算分母并求出比值极限`, score: 3}
      ]
    },
    {
      id: 'ch5-2-q12',
      point: ['第5章 定积分', '微积分基本公式与定积分计算'],
      type: 'calc',
      score: 8,
      q: String.raw`设
$$f(x)=\begin{cases}x^2,&x\in[0,1),\\x,&x\in[1,2].\end{cases}$$
求 $\Phi(x)=\displaystyle\int_0^x f(t)\mathrm{d}t$ 在 $[0,2]$ 上的表达式，并讨论 $\Phi(x)$ 在 $(0,2)$ 内的连续性.`,
      ans: String.raw`若$0\le x\le1$，积分为$\int_0^x t^2dt=x^3/3$。若$1<x\le2$，先积到1再加$\int_1^x t\,dt$，得到$1/3+(x^2-1)/2=x^2/2-1/6$。因此$$\Phi(x)=\begin{cases}x^3/3,&0\le x\le1,\\ x^2/2-1/6,&1<x\le2.\end{cases}$$两段在1处都趋于$1/3=\Phi(1)$，故在$(0,2)$内连续。`,
      exp: String.raw`当上限越过1，之前积累的面积还在。把$[0,1]$那一整段作为常数加到后面的表达式中。`,
      rubric: [
        {text: String.raw`求第一段的表达式`, score: 2},
        {text: String.raw`第二段保留已经积到1的部分`, score: 3},
        {text: String.raw`检查分界点左右极限与函数值`, score: 3}
      ]
    },
    {
      id: 'ch5-2-q13',
      point: ['第5章 定积分', '微积分基本公式与定积分计算'],
      type: 'calc',
      score: 8,
      q: String.raw`设
$$f(x)=\begin{cases}\dfrac{1}{2}\sin x,&0\leqslant x\leqslant\pi,\\0,&x<0\ \vee\ x>\pi.\end{cases}$$
求 $\Phi(x)=\displaystyle\int_0^x f(t)\mathrm{d}t$ 在 $(-\infty,+\infty)$ 内的表达式.`,
      ans: String.raw`当 $x<0$ 时，$\Phi(x)=\displaystyle\int_0^x f(t)\mathrm{d}t=0$；
当 $0\le x\le\pi$ 时，$\Phi(x)=\displaystyle\int_0^x f(t)\mathrm{d}t=\int_0^x\frac{1}{2}\sin t\mathrm{d}t=\frac{1-\cos x}{2}$；
当 $x>\pi$ 时，$\Phi(x)=\displaystyle\int_0^x f(t)\mathrm{d}t=\int_0^\pi f(t)\mathrm{d}t+\int_\pi^x f(t)\mathrm{d}t$
$$=\int_0^\pi\frac{1}{2}\sin t\mathrm{d}t=1.$$
即
$$\Phi(x)=\begin{cases}0, & x<0,\\ \dfrac{1-\cos x}{2}, & 0\le x\le\pi,\\ 1, & x>\pi.\end{cases}$$`,
      exp: String.raw`把积分看成从0走到$x$所积累的面积。走过$\pi$以后虽然不再增加面积，之前积累的部分还在。`,
      rubric: [
        {text: String.raw`处理负上限的积分`, score: 2},
        {text: String.raw`算出$[0,\pi]$上的变上限积分`, score: 3},
        {text: String.raw`确定$\pi$之后保持的常数`, score: 3}
      ]
    },
    {
      id: 'ch5-2-q14',
      point: ['第5章 定积分', '微积分基本公式与定积分计算'],
      type: 'calc',
      score: 8,
      q: String.raw`设 $f(x)$ 在 $[a,b]$ 上连续，在 $(a,b)$ 内可导且 $f'(x)\leqslant 0$，
$$F(x)=\frac{1}{x-a}\int_a^x f(t)\mathrm{d}t.$$
证明在 $(a,b)$ 内有 $F'(x)\leqslant 0$.`,
      ans: String.raw`由$F(x)(x-a)=\int_a^x f(t)dt$，两边求导得$(x-a)F'(x)=f(x)-F(x)$。当$a\le t\le x$时，$f(t)\ge f(x)$，积分并除以$x-a$得$F(x)\ge f(x)$。故$F'(x)=[f(x)-F(x)]/(x-a)\le0$。`,
      exp: String.raw`$F(x)$是$f$在$[a,x]$上的平均值。若$f$递减，新增的一小段上的值与原来平均值谁大？把这个比较写进导数里。`,
      rubric: [
        {text: String.raw`写出平均值导数与端点值的关系`, score: 3},
        {text: String.raw`利用单调性比较端点值和平均值`, score: 3},
        {text: String.raw`由$x-a>0$确定导数符号`, score: 2}
      ]
    },
    {
      id: 'ch5-2-q15',
      point: ['第5章 定积分', '微积分基本公式与定积分计算'],
      type: 'calc',
      score: 8,
      q: String.raw`设 $F(x)=\displaystyle\int_0^x\frac{\sin t}{t}\mathrm{d}t$，求 $F'(0)$.`,
      ans: String.raw`令$g(t)=\sin t/t$（$t\ne0$），补上$g(0)=1$。由$\lim_{t\to0}\sin t/t=1$，$g$在0处连续。单个点不影响积分，所以$F(x)=\int_0^xg(t)dt$。现在可以用变上限积分求导，得$F'(0)=g(0)=1$。`,
      exp: String.raw`被积函数在0处写成了$0/0$。先求它在0处的极限，单独补这个点会改变定积分吗？`,
      rubric: [
        {text: String.raw`计算可去间断点处的极限`, score: 3},
        {text: String.raw`解释补点不改变积分`, score: 2},
        {text: String.raw`求出0处导数`, score: 3}
      ]
    },
    {
      id: 'ch5-2-q16',
      point: ['第5章 定积分', '微积分基本公式与定积分计算'],
      type: 'calc',
      score: 8,
      q: String.raw`设 $f(x)$ 在 $[0,+\infty)$ 内连续，且 $\displaystyle\lim\limits_{x\to+\infty}f(x)=1$. 证明函数
$$y=e^{-x}\int_0^x e^t f(t)\mathrm{d}t$$
满足方程 $\dfrac{\mathrm{d}y}{\mathrm{d}x}+y=f(x)$，并求 $\displaystyle\lim\limits_{x\to+\infty}y(x)$.`,
      ans: String.raw`$\dfrac{\mathrm{d}y}{\mathrm{d}x}=-\mathrm{e}^{-x}\displaystyle\int_0^x\mathrm{e}^t f(t)\mathrm{d}t+\mathrm{e}^{-x}\cdot\mathrm{e}^x f(x)$
$$=-y+f(x),$$
因此 $y(x)$ 满足微分方程 $\dfrac{\mathrm{d}y}{\mathrm{d}x}+y=f(x)$.
由条件 $\displaystyle\lim_{x\to+\infty}f(x)=1$，从而存在 $X_0>0$，当 $x>X_0$ 时，有
$$f(x)>\frac{1}{2}.$$
因此，
$$\int_0^x\mathrm{e}^t f(t)\mathrm{d}t=\int_0^{X_0}\mathrm{e}^t f(t)\mathrm{d}t+\int_{X_0}^x\mathrm{e}^t f(t)\mathrm{d}t$$
$$\ge\int_0^{X_0}\mathrm{e}^t f(t)\mathrm{d}t+\int_{X_0}^x\frac{1}{2}\mathrm{e}^{X_0}\mathrm{d}t$$
$$=\int_0^{X_0}\mathrm{e}^t f(t)\mathrm{d}t+\frac{1}{2}\mathrm{e}^{X_0}(x-X_0),$$
故，当 $x\to+\infty$ 时，$\displaystyle\int_0^x\mathrm{e}^t f(t)\mathrm{d}t\to+\infty$，从而利用洛必达法则，有
$$\lim_{x\to+\infty}y(x)=\lim_{x\to+\infty}\frac{\int_0^x\mathrm{e}^t f(t)\mathrm{d}t}{\mathrm{e}^x}=\lim_{x\to+\infty}\frac{\mathrm{e}^x f(x)}{\mathrm{e}^x}=1.$$`,
      exp: String.raw`求导用乘积法则，第一项会出现$-y$。求极限时把$e^{-x}$移到分母，先用$f$最终大于某个正常数来判断分子趋势。`,
      rubric: [
        {text: String.raw`对乘积和积分上限求导验证方程`, score: 4},
        {text: String.raw`用$f(t)$的正下界证明分子趋于正无穷`, score: 2},
        {text: String.raw`计算比值极限`, score: 2}
      ]
    }
  ]
};
