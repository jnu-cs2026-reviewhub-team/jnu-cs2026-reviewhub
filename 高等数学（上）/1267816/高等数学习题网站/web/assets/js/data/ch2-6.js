/* 高等数学第2章 总习题二。（18题）。 */
export default {
  id: 'ch2-6',
  name: '总习题二',
  questions: [
    {
      id: 'ch2-6-q1',
      point: ['第2章 导数与微分', '导数概念与可导性'],
      type: 'calc',
      score: 10,
      q: String.raw`在“充分”“必要”和“充分必要”三者中选择一个正确的填入下列空格内：
(1) $f(x)$ 在点 $x_0$ 可导是 $f(x)$ 在点 $x_0$ 连续的________条件。$f(x)$ 在点 $x_0$ 连续是 $f(x)$ 在点 $x_0$ 可导的________条件。
(2) $f(x)$ 在点 $x_0$ 的左导数 $f'_-(x_0)$ 及右导数 $f'_+(x_0)$ 都存在且相等是 $f(x)$ 在点 $x_0$ 可导的________条件。
(3) $f(x)$ 在点 $x_0$ 可导是 $f(x)$ 在点 $x_0$ 可微的________条件。`,
      ans: String.raw`(1)可导时，增量有$f(x_0+h)-f(x_0)=f'(x_0)h+o(h)$，趋于0，所以可导推出连续。$|x|$在0处连续却不可导，说明反向不成立。两空依次为“充分”“必要”。
(2)导数是双侧差商的极限。极限存在当且仅当左、右极限都存在且相等，填“充分必要”。
(3)一元函数可微即$\Delta y=Ah+o(h)$。除以$h$取极限得导数$A$。反过来可导就有(1)的增量式。因此填“充分必要”。`,
      exp: String.raw`先用箭头写出“可导、连续、可微”的关系，再把箭头读成条件。用$|x|$在0处的表现检验哪个箭头不能反过来。`,
      rubric: [
        {text: String.raw`判断可导与连续的两个方向，举出反例`, score: 4},
        {text: String.raw`把可导性与两侧差商对应起来`, score: 3},
        {text: String.raw`用增量说明一元可导等价于可微`, score: 3}
      ]
    },
    {
      id: 'ch2-6-q2',
      point: ['第2章 导数与微分', '导数概念与可导性'],
      type: 'calc',
      score: 8,
      q: String.raw`设 $f(x)=x(x+1)(x+2)\cdots(x+n)$（$n\geqslant2$），则 $f'(0)=$________。`,
      ans: String.raw`$f'(0)=\lim\limits_{x\to0}\dfrac{f(x)-f(0)}{x-0}=\lim\limits_{x\to0}[(x+1)(x+2)\cdots(x+n)]=n!$.`,
      exp: String.raw`乘积里已经有因子$x$，所以$f(0)=0$。如果直接写零点差商，这个因子会和什么约掉？`,
      rubric: [
        {text: String.raw`得到$f(0)=0$`, score: 2},
        {text: String.raw`差商消去$x$或积求导时删去含$x$的项`, score: 3},
        {text: String.raw`剩余因子在零点相乘`, score: 3}
      ]
    },
    {
      id: 'ch2-6-q3',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'calc',
      score: 8,
      q: String.raw`下述题中给出了四个结论，从中选出一个正确的结论：
设 $f(x)$ 在 $x=a$ 的某个邻域内有定义，则 $f(x)$ 在 $x=a$ 处可导的一个充分条件是
(　)。
(A) $\lim\limits_{h\to+\infty}h\left[f\left(a+\dfrac{1}{h}\right)-f(a)\right]$ 存在
(B) $\lim\limits_{h\to0}\dfrac{f(a+2h)-f(a+h)}{h}$ 存在
(C) $\lim\limits_{h\to0}\dfrac{f(a+h)-f(a-h)}{2h}$ 存在
(D) $\lim\limits_{h\to0}\dfrac{f(a)-f(a-h)}{h}$ 存在`,
      ans: String.raw`由 $\lim\limits_{h\to+\infty}h\left[f\left(a+\dfrac{1}{h}\right)-f(a)\right]=\lim\limits_{h\to+\infty}\dfrac{f\left(a+\frac{1}{h}\right)-f(a)}{\frac{1}{h}}$ 存在，仅可知 $f'_+(a)$ 存在，故不能选（A）.
取 $f(x)=\begin{cases}1,&x\neq0,\\0,&x=0.\end{cases}$ 显然，$\lim\limits_{h\to0}\dfrac{f(0+2h)-f(0+h)}{h}=0$，但 $f(x)$ 在 $x=0$ 处不可导，故不能选（B）.
取 $f(x)=|x|$，显然，$\lim\limits_{h\to0}\dfrac{f(0+h)-f(0-h)}{2h}=0$. 但 $f(x)$ 在 $x=0$ 处不可导，故不能选（C）.
而 $\lim\limits_{h\to0}\dfrac{f(a)-f(a-h)}{h}=\lim\limits_{h\to0}\dfrac{f(a+(-h))-f(a)}{-h}$ 存在，按导数定义知 $f'(a)$ 存在，故选择（D）.`,
      exp: String.raw`可导要求以$a$为固定点，从两侧逼近。把每个选项中的两个采样点写出来，检查是否真的用到了$f(a)$和两个方向。`,
      rubric: [
        {text: String.raw`把D换元为两侧导数定义`, score: 3},
        {text: String.raw`指出A只看右边`, score: 2},
        {text: String.raw`用改动单点值的函数否定B`, score: 2},
        {text: String.raw`用尖点否定对称差商C`, score: 1}
      ]
    },
    {
      id: 'ch2-6-q4',
      point: ['第2章 导数与微分', '导数概念与可导性'],
      type: 'calc',
      score: 8,
      q: String.raw`设有一根细棒，取棒的一端作为原点，棒上任意点的坐标为 $x$，于是分布在区间 $[0,x]$ 上细棒的质量 $m$ 与 $x$ 存在函数关系 $m=m(x)$。应怎样确定细棒在点 $x_0$ 处的线密度（对于均匀细棒来说，单位长度细棒的质量叫做这细棒的线密度）？`,
      ans: String.raw`在区间 $[x_0,x_0+\Delta x]$ 上的平均线密度为
$$\bar{\rho}=\dfrac{\Delta m}{\Delta x}=\dfrac{m(x_0+\Delta x)-m(x_0)}{\Delta x}.$$
在点 $x_0$ 处的线密度为
$$\rho(x_0)=\lim_{\Delta x\to0}\dfrac{m(x_0+\Delta x)-m(x_0)}{\Delta x}=\left.\dfrac{\mathrm{d}m}{\mathrm{d}x}\right|_{x=x_0}.$$`,
      exp: String.raw`总质量除以总长度只能得到平均值。把取样区间缩到$x_0$附近，先算这一小段有多重。`,
      rubric: [
        {text: String.raw`用质量函数的差表示局部质量`, score: 3},
        {text: String.raw`除以小段长度得到平均线密度`, score: 2},
        {text: String.raw`令长度趋零得到$m'(x_0)$`, score: 3}
      ]
    },
    {
      id: 'ch2-6-q5',
      point: ['第2章 导数与微分', '导数概念与可导性'],
      type: 'calc',
      score: 6,
      q: String.raw`根据导数的定义，求 $f(x)=\dfrac{1}{x}$ 的导数。`,
      ans: String.raw`由导数的定义知，当 $x\neq0$ 时，
$$\left(\dfrac{1}{x}\right)'=\lim_{\Delta x\to0}\dfrac{\frac{1}{x+\Delta x}-\frac{1}{x}}{\Delta x}=\lim_{\Delta x\to0}\dfrac{-1}{x(x+\Delta x)}=-\dfrac{1}{x^2}.$$`,
      exp: String.raw`把两个倒数先通分，再除以增量。分子里恰好会剩下一个带负号的增量。`,
      rubric: [
        {text: String.raw`写出$x\ne0$时的差商`, score: 2},
        {text: String.raw`通分得到$-h$并约分`, score: 2},
        {text: String.raw`取极限得到负的平方倒数`, score: 2}
      ]
    },
    {
      id: 'ch2-6-q6',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'calc',
      score: 10,
      q: String.raw`求下列函数 $f(x)$ 的 $f'_+(0)$ 及 $f'_-(0)$，又 $f'(0)$ 是否存在：
(1) $f(x)=\begin{cases}
\sin x, & x<0,\\
\ln(1+x), & x\geqslant0;
\end{cases}$
(2) $f(x)=\begin{cases}
\dfrac{x}{1+\mathrm{e}^{\frac{1}{x}}}, & x\neq0,\\
0, & x=0.
\end{cases}$`,
      ans: String.raw`(1) $f'_-(0)=\lim\limits_{x\to0^-}\dfrac{f(x)-f(0)}{x-0}=\lim\limits_{x\to0^-}\dfrac{\sin x}{x}=1$，
$f'_+(0)=\lim\limits_{x\to0^+}\dfrac{f(x)-f(0)}{x-0}=\lim\limits_{x\to0^+}\dfrac{\ln(1+x)}{x}=1$.
由 $f'_-(0)=f'_+(0)=1$ 知 $f'(0)=f'_-(0)=f'_+(0)=1$.
(2) $f'_-(0)=\lim\limits_{x\to0^-}\dfrac{f(x)-f(0)}{x-0}=\lim\limits_{x\to0^-}\dfrac{\frac{x}{1+\mathrm{e}^{\frac{1}{x}}}-0}{x}=\lim\limits_{x\to0^-}\dfrac{1}{1+\mathrm{e}^{\frac{1}{x}}}=1$，
$f'_+(0)=\lim\limits_{x\to0^+}\dfrac{f(x)-f(0)}{x-0}=\lim\limits_{x\to0^+}\dfrac{\frac{x}{1+\mathrm{e}^{\frac{1}{x}}}-0}{x}=\lim\limits_{x\to0^+}\dfrac{1}{1+\mathrm{e}^{\frac{1}{x}}}=0$.
由 $f'_-(0)\neq f'_+(0)$ 知 $f'(0)$ 不存在.`,
      exp: String.raw`两问都有$f(0)=0$。先约掉差商的分母，再区分$1/x$在零点左右分别趋向哪个无穷大。`,
      rubric: [
        {text: String.raw`(1)算出正弦和对数的两侧差商`, score: 2},
        {text: String.raw`(1)两侧相等，写出导数`, score: 2},
        {text: String.raw`(2)分别求出左、右导数`, score: 3},
        {text: String.raw`(2)用两个值比较可导性`, score: 3}
      ]
    },
    {
      id: 'ch2-6-q7',
      point: ['第2章 导数与微分', '导数概念与可导性'],
      type: 'calc',
      score: 8,
      q: String.raw`讨论函数
$$f(x)=\begin{cases}
x\sin\dfrac{1}{x}, & x\neq0,\\
0, & x=0
\end{cases}$$
在 $x=0$ 处的连续性与可导性。`,
      ans: String.raw`因为$|x\sin(1/x)|\le|x|$，当$x\to0$时函数值趋于0，等于$f(0)$，所以连续。
考察导数时须除以$x$，差商恰是$\sin(1/x)$。沿$x_n=1/(2n\pi+\pi/2)$趋近0，差商始终为1。沿$z_n=1/(2n\pi+3\pi/2)$趋近0，差商始终为$-1$。同一侧都不能得到唯一极限，所以不可导。`,
      exp: String.raw`连续性看函数值，可导性看差商。对$\sin(1/x)$起限制作用的那个$x$，在差商里还剩下吗？`,
      rubric: [
        {text: String.raw`夹逼函数值并与零点值比较`, score: 3},
        {text: String.raw`写出差商并约掉$x$`, score: 2},
        {text: String.raw`说明振荡使差商无极限`, score: 3}
      ]
    },
    {
      id: 'ch2-6-q8',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'calc',
      score: 10,
      q: String.raw`求下列函数的导数：
(1) $y=\arcsin(\sin x)$；　(2) $y=\arctan\dfrac{1+x}{1-x}$；
(3) $y=\ln\tan\dfrac{x}{2}-\cos x\cdot\ln\tan x$；　(4) $y=\ln\left(\mathrm{e}^x+\sqrt{1+\mathrm{e}^{2x}}\right)$；
(5) $y=x^{\frac{1}{x}}$（$x>0$）。`,
      ans: String.raw`(1)在$\cos x\ne0$处，$y'=\frac{\cos x}{\sqrt{1-\sin^2x}}=\frac{\cos x}{|\cos x|}$。当$x=\pi/2+k\pi$时，图像在斜率1与$-1$之间折返，这些点不可导。
(2)括号内的分式求导得$2/(1-x)^2$。再除以$1+[(1+x)/(1-x)]^2$，得到$y'=2/[(1-x)^2+(1+x)^2]=1/(1+x^2)$，$x\ne1$。
(3)第一项的导数为$1/\sin x$。第二项连同负号求导得到$\sin x\ln\tan x-\cos x/(\sin x\cos x)$。分式正好抵消，故$y'=\sin x\ln\tan x$。
(4)令$u=e^x$，$s=\sqrt{1+u^2}$，则$s'=u^2/s$。所以$y'=(u+u^2/s)/(u+s)=u/s=e^x/\sqrt{1+e^{2x}}$。
(5)由$\ln y=(\ln x)/x$得$y'/y=(1-\ln x)/x^2$，乘回$y$得到$y'=x^{1/x-2}(1-\ln x)$。`,
      exp: String.raw`(1)反正弦只返回主值，先看$\cos x$的符号。(3)留意两个对数项求导后的抵消。(5)底数和指数都有$x$，先取对数。`,
      rubric: [
        {text: String.raw`(1)处理绝对值和转折点`, score: 2},
        {text: String.raw`(2)正负号与原式定义域`, score: 2},
        {text: String.raw`(3)用倍角公式约掉两项`, score: 2},
        {text: String.raw`(4)约去真数`, score: 2},
        {text: String.raw`(5)对数求导后恢复原函数`, score: 2}
      ]
    },
    {
      id: 'ch2-6-q9',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'calc',
      score: 10,
      q: String.raw`求下列函数的二阶导数：
(1) $y=\cos^2 x\cdot\ln x$；　(2) $y=\dfrac{x}{\sqrt{1-x^2}}$。`,
      ans: String.raw`(1) $y'=2\cos x(-\sin x)\ln x+\cos^2 x\cdot\dfrac{1}{x}=-\sin 2x\cdot\ln x+\dfrac{\cos^2 x}{x}$.
$$y''=-2\cos 2x\cdot\ln x-\sin 2x\cdot\frac{1}{x}+\frac{2\cos x(-\sin x)\cdot x-\cos^2 x}{x^2}$$
$$=-2\cos 2x\cdot\ln x-\frac{2\sin 2x}{x}-\frac{\cos^2 x}{x^2}.$$
(2) $y'=\dfrac{\sqrt{1-x^2}-x\dfrac{(-2x)}{2\sqrt{1-x^2}}}{(\sqrt{1-x^2})^2}=\dfrac{1}{(1-x^2)^{3/2}}.$
$$y''=-\frac{3}{2}\cdot(1-x^2)^{-\frac{5}{2}}\cdot(-2x)=\frac{3x}{(1-x^2)^{5/2}}.$$`,
      exp: String.raw`第一问有两个因子，二阶导数的交叉项要出现两次。第二问先把根式写成负幂，一阶导数就能约成一个幂。`,
      rubric: [
        {text: String.raw`(1)正确求出一阶导数`, score: 2},
        {text: String.raw`(1)二阶导数含两次交叉项`, score: 3},
        {text: String.raw`(2)一阶导数分子约成1`, score: 2},
        {text: String.raw`(2)再次降幂并乘内层导数`, score: 3}
      ]
    },
    {
      id: 'ch2-6-q10',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'calc',
      score: 10,
      q: String.raw`求下列函数的 $n$ 阶导数：
(1) $y=\sqrt[m]{1+x}$；　(2) $y=\dfrac{1-x}{1+x}$。`,
      ans: String.raw`(1) $y'=\dfrac{1}{m}(1+x)^{\frac{1}{m}-1},y''=\dfrac{1}{m}\left(\dfrac{1}{m}-1\right)(1+x)^{\frac{1}{m}-2},\cdots$，
$$y^{(n)}=\frac{1}{m}\left(\frac{1}{m}-1\right)\cdots\left(\frac{1}{m}-n+1\right)(1+x)^{\frac{1}{m}-n}.$$
(2) 由 $\left(\dfrac{1}{1+x}\right)^{(n)}=\dfrac{(-1)^n n!}{(1+x)^{n+1}}$ 知
$$y^{(n)}=\left(\frac{1-x}{1+x}\right)^{(n)}=\left(-1+\frac{2}{x+1}\right)^{(n)}=2\left(\frac{1}{x+1}\right)^{(n)}$$
$$=\frac{2\cdot(-1)^n n!}{(1+x)^{n+1}}.$$`,
      exp: String.raw`根式写成$(1+x)^{1/m}$。第二问把分子写成$2-(1+x)$，两问就都变成了对同一类幂函数反复求导。`,
      rubric: [
        {text: String.raw`(1)写出$n$个逐次递减的系数`, score: 3},
        {text: String.raw`(1)幂指数为$1/m-n$`, score: 2},
        {text: String.raw`(2)拆出常数和倒数项`, score: 2},
        {text: String.raw`(2)写出交替符号、阶乘和分母`, score: 3}
      ]
    },
    {
      id: 'ch2-6-q11',
      point: ['第2章 导数与微分', '隐函数与参数方程求导'],
      type: 'calc',
      score: 6,
      q: String.raw`设函数$y=y(x)$由方程$e^y+xy=e$确定，求$y''(0)$。`,
      ans: String.raw`原式代入$x=0$得$e^{y(0)}=e$，所以$y(0)=1$。先对原式求一次导数，$(e^y+x)y'+y=0$。代入零点得$ey'(0)+1=0$，即$y'(0)=-1/e$。
再对含$x$的等式求导，$$ (e^y+x)y''+e^y(y')^2+2y'=0.$$两个$y'$分别来自$xy'$和$y$。代入刚才两个值，得到$ey''(0)+1/e-2/e=0$，所以$y''(0)=1/e^2$。`,
      exp: String.raw`二阶方程会同时用到$y(0)$和$y'(0)$。每求一阶导数就代入一次0，记下这些中间值，但要保留含$x$的等式供下次求导。`,
      rubric: [
        {text: String.raw`求出$y(0)=1$`, score: 1},
        {text: String.raw`求出$y'(0)=-1/e$`, score: 2},
        {text: String.raw`第二次求导保留平方项和两个$y'$`, score: 2},
        {text: String.raw`解出$y''(0)$`, score: 1}
      ]
    },
    {
      id: 'ch2-6-q12',
      point: ['第2章 导数与微分', '隐函数与参数方程求导'],
      type: 'calc',
      score: 10,
      q: String.raw`求下列由参数方程所确定的函数的一阶导数 $\dfrac{\mathrm{d}y}{\mathrm{d}x}$ 及二阶导数 $\dfrac{\mathrm{d}^2y}{\mathrm{d}x^2}$：
(1) $\begin{cases}x=a\cos^3\theta,\\[2pt]y=a\sin^3\theta;\end{cases}$　(2) $\begin{cases}x=\ln\sqrt{1+t^2},\\[2pt]y=\arctan t.\end{cases}$`,
      ans: String.raw`(1) $\dfrac{\mathrm{d}y}{\mathrm{d}x}=\dfrac{\dfrac{\mathrm{d}y}{\mathrm{d}\theta}}{\dfrac{\mathrm{d}x}{\mathrm{d}\theta}}=\dfrac{3a\sin^2\theta\cos\theta}{3a\cos^2\theta(-\sin\theta)}=-\tan\theta$，
$$\frac{\mathrm{d}^2y}{\mathrm{d}x^2}=\frac{\dfrac{\mathrm{d}}{\mathrm{d}\theta}\left(\dfrac{\mathrm{d}y}{\mathrm{d}x}\right)}{\dfrac{\mathrm{d}x}{\mathrm{d}\theta}}=\frac{-\sec^2\theta}{-3a\cos^2\theta\sin\theta}=\frac{1}{3a}\sec^4\theta\csc\theta.$$
(2) $\dfrac{\mathrm{d}y}{\mathrm{d}x}=\dfrac{\dfrac{\mathrm{d}y}{\mathrm{d}t}}{\dfrac{\mathrm{d}x}{\mathrm{d}t}}=\dfrac{\dfrac{1}{1+t^2}}{\dfrac{t}{1+t^2}}=\dfrac{1}{t}$，
$$\frac{\mathrm{d}^2y}{\mathrm{d}x^2}=\frac{\dfrac{\mathrm{d}}{\mathrm{d}t}\left(\dfrac{\mathrm{d}y}{\mathrm{d}x}\right)}{\dfrac{\mathrm{d}x}{\mathrm{d}t}}=\frac{-\dfrac{1}{t^2}}{\dfrac{t}{1+t^2}}=-\frac{1+t^2}{t^3}.$$`,
      exp: String.raw`把$x$和$y$对同一个参数的导数作比，先约到最简。再求一次时要重新除以$x$对参数的导数。`,
      rubric: [
        {text: String.raw`(1)一阶导数约成负正切`, score: 2},
        {text: String.raw`(1)正确处理余弦幂次和正弦因子`, score: 3},
        {text: String.raw`(2)一阶导数约成$1/t$`, score: 2},
        {text: String.raw`(2)再除以$t/(1+t^2)$`, score: 3}
      ]
    },
    {
      id: 'ch2-6-q13',
      point: ['第2章 导数与微分', '隐函数与参数方程求导'],
      type: 'calc',
      score: 8,
      q: String.raw`求曲线 $\begin{cases}x=2\mathrm{e}^t,\\[2pt]y=\mathrm{e}^{-t}\end{cases}$ 在 $t=0$ 相应的点处的切线方程及法线方程。`,
      ans: String.raw`$\dfrac{\mathrm{d}y}{\mathrm{d}x}=\dfrac{\dfrac{\mathrm{d}y}{\mathrm{d}t}}{\dfrac{\mathrm{d}x}{\mathrm{d}t}}=\dfrac{-\mathrm{e}^{-t}}{2\mathrm{e}^t}=-\dfrac{1}{2\mathrm{e}^{2t}}$，$\left.\dfrac{\mathrm{d}y}{\mathrm{d}x}\right|_{t=0}=-\dfrac{1}{2}$.
$t=0$ 对应的点为 $(2,1)$，故曲线在点 $(2,1)$ 处的切线方程为
$$y-1=-\frac{1}{2}(x-2),$$
即 $x+2y-4=0$. 法线方程为 $y-1=2(x-2)$，即 $2x-y-3=0$.`,
      exp: String.raw`两个参数方程相乘会消去指数。用得到的$xy$关系或参数求导都能找到斜率。`,
      rubric: [
        {text: String.raw`求得$t=0$对应点$(2,1)$`, score: 2},
        {text: String.raw`得到斜率$-1/2$`, score: 2},
        {text: String.raw`切线经过指定点`, score: 2},
        {text: String.raw`法线斜率为2且过同一点`, score: 2}
      ]
    },
    {
      id: 'ch2-6-q14',
      point: ['第2章 导数与微分', '导数概念与可导性'],
      type: 'calc',
      score: 8,
      q: String.raw`已知 $f(x)$ 是周期为 $5$ 的连续函数，它在 $x=0$ 的某个邻域内满足关系式
$$f(1+\sin x)-3f(1-\sin x)=8x+o(x),$$
且 $f(x)$ 在 $x=1$ 处可导，求曲线 $y=f(x)$ 在点 $(6,f(6))$ 处的切线方程。`,
      ans: String.raw`函数每隔5重复一次，$f(6+h)=f(1+h)$，故两处函数值和导数都相同。
令$x\to0$，题设等式给出$-2f(1)=0$。又因在1处可导，$f(1+h)=f(1)+f'(1)h+o(h)$。取$h=\pm\sin x$，并用$\sin x=x+o(x)$，原式左侧变成$$f'(1)x-3[-f'(1)x]+o(x)=4f'(1)x+o(x).$$与$8x+o(x)$比较，得$f'(1)=2$。切点是$(6,0)$，故切线为$y=2(x-6)$。`,
      exp: String.raw`6和1正好差一个周期。先取极限找$f(1)$，然后在1处展开$f(1+h)$，分别让$h$取$\sin x$和$-\sin x$。`,
      rubric: [
        {text: String.raw`由周期把6处的问题移到1处`, score: 2},
        {text: String.raw`取极限得$f(1)=0$`, score: 2},
        {text: String.raw`从两个相反增量得到$4f'(1)=8$`, score: 3},
        {text: String.raw`写出切线方程`, score: 1}
      ]
    },
    {
      id: 'ch2-6-q15',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'calc',
      score: 8,
      q: String.raw`当正在高度 $H$ 水平飞行的飞机开始向机场跑道下降时，如图2-16所示从飞机到机场的水平地面距离为 $L$。假设飞机下降的路径为三次函数 $y=ax^3+bx^2+cx+d$ 的图形，其中 $y|_{x=-L}=H,\ y|_{x=0}=0$。若飞机开始下降和接地时的切线都水平，试确定降落路径。`,
      ans: String.raw`设立坐标系如图2-16所示. 根据题意，可知
$$\left.y\right|_{x=0}=0\Rightarrow d=0,$$
$$\left.y\right|_{x=-L}=H\Rightarrow -aL^3+bL^2-cL=H.$$
为使飞机平稳降落，尚需满足
$$\left.y'\right|_{x=0}=0\Rightarrow c=0,$$
$$\left.y'\right|_{x=-L}=0\Rightarrow 3aL^2-2bL=0.$$
解得 $a=\dfrac{2H}{L^3},b=\dfrac{3H}{L^2}$. 故飞机的降落路径为
$$y=H\left[2\left(\frac{x}{L}\right)^3+3\left(\frac{x}{L}\right)^2\right].$$`,
      exp: String.raw`四个待定系数需要四个条件。高度给两个函数值，飞行方向给两个导数值。先用$x=0$这端消去两个系数。`,
      fig: 'assets/img/fig2-16.png',
      rubric: [
        {text: String.raw`由接地点的高度和斜率得$c=d=0$`, score: 2},
        {text: String.raw`在起点列高度、斜率两个方程`, score: 3},
        {text: String.raw`解出$a,b$并写出路径`, score: 3}
      ]
    },
    {
      id: 'ch2-6-q16',
      point: ['第2章 导数与微分', '隐函数与参数方程求导'],
      type: 'calc',
      score: 8,
      q: String.raw`甲船以 $6\ \mathrm{km/h}$ 的速率向东行驶，乙船以 $8\ \mathrm{km/h}$ 的速率向南行驶。在中午十二点整，乙船位于甲船之北 $16\ \mathrm{km}$ 处。问下午一点整两船相离的速率为多少？`,
      ans: String.raw`以中午12点为$t=0$，时间单位为小时。两船东西相差$6t$千米，南北相差$16-8t$千米。设间距为$s$，则$$s^2=(6t)^2+(16-8t)^2,\qquad 2ss'=72t-16(16-8t).$$下午1点时$t=1$，两条直角边长为6和8，故$s=10$。代入得$s'=(72-128)/20=-2.8$千米/小时。也就是说，此时两船正以2.8千米/小时的速率靠近。`,
      exp: String.raw`取正东、正北为两个坐标方向。距离平方比距离本身更容易求导。负的变化率表示两船在靠近。`,
      rubric: [
        {text: String.raw`列出距离平方与时间的关系`, score: 3},
        {text: String.raw`对时间求导并代入1小时`, score: 3},
        {text: String.raw`说明距离变化率为负和实际靠近速率`, score: 2}
      ]
    },
    {
      id: 'ch2-6-q17',
      point: ['第2章 导数与微分', '微分与近似计算'],
      type: 'calc',
      score: 6,
      q: String.raw`利用函数的微分代替函数的增量求 $\sqrt[3]{1.02}$ 的近似值。`,
      ans: String.raw`令$f(t)=\sqrt[3]t$，则$f(1)=1$，$f'(1)=1/3$。切线估计为$f(1.02)\approx1+0.02/3=1.00666\ldots$，保留三位小数约为1.007。`,
      exp: String.raw`把$1.02$拆成基准值1和微小增量0.02。切线的斜率要在1处求。`,
      rubric: [
        {text: String.raw`选在1处线性化`, score: 2},
        {text: String.raw`增量乘$1/3$`, score: 2},
        {text: String.raw`加回基准值并取近似`, score: 2}
      ]
    },
    {
      id: 'ch2-6-q18',
      point: ['第2章 导数与微分', '微分与近似计算'],
      type: 'calc',
      score: 8,
      q: String.raw`已知单摆的振动周期 $T=2\pi\sqrt{\dfrac{l}{g}}$，其中 $g=980\ \mathrm{cm/s^2}$，$l$ 为摆长（单位为 $\mathrm{cm}$）。设原摆长为 $20\ \mathrm{cm}$，为使周期 $T$ 增大 $0.05\ \mathrm{s}$，摆长约需加长多少？`,
      ans: String.raw`由 $\Delta T\approx\mathrm{d}T=\dfrac{\pi}{\sqrt{gl}}\Delta l$，得
$$\Delta l=\frac{\sqrt{gl}}{\pi}\mathrm{d}T\approx\frac{\sqrt{gl}}{\pi}\Delta T,$$
故
$$\left.\Delta l\right|_{l=20}\approx\frac{\sqrt{980\times20}}{3.14}\times0.05\approx2.23\ (\mathrm{cm}).$$
即摆长约需加长 $2.23\ \mathrm{cm}$.`,
      exp: String.raw`先从$T$对$l$求导，算出摆长每增加1厘米，周期大约增加多少。现在已知周期增量，倒过来求摆长增量。`,
      rubric: [
        {text: String.raw`求出$dT/dl=\pi/\sqrt{gl}$`, score: 3},
        {text: String.raw`用周期增量反求摆长增量`, score: 2},
        {text: String.raw`代入原摆长和重力加速度，得到厘米数`, score: 3}
      ]
    }
  ]
};
