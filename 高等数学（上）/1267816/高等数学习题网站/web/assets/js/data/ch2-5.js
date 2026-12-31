/* 高等数学第2章 习题2-5 函数的微分。（12题）。 */
export default {
  id: 'ch2-5',
  name: '习题2-5 函数的微分',
  questions: [
    {
      id: 'ch2-5-q1',
      point: ['第2章 导数与微分', '微分与近似计算'],
      type: 'calc',
      score: 8,
      q: String.raw`已知 $y=x^3-x$，计算在 $x=2$ 处当 $\Delta x$ 分别等于 $1,0.1,0.01$ 时的 $\Delta y$ 及 $\mathrm{d}y$。`,
      ans: String.raw`记$h=\Delta x$，则$$\Delta y=(2+h)^3-(2+h)-(2^3-2)=11h+6h^2+h^3.$$微分只保留一次项，$dy=f'(2)h=11h$。依次代入得$$\begin{array}{c|ccc}h&\Delta y&dy&\Delta y-dy\\\hline 1&18&11&7\\0.1&1.161&1.1&0.061\\0.01&0.110601&0.11&0.000601\end{array}$$步长缩小10倍，最后一列大约缩小100倍，因为误差从二次项开始。`,
      exp: String.raw`把$\Delta x$记成$h$，只展开一次$f(2+h)-f(2)$。一次项就是微分，剩余的部分能直接看出误差怎样缩小。`,
      rubric: [
        {text: String.raw`正确展开增量到三次项`, score: 3},
        {text: String.raw`分出一次项$11h$`, score: 2},
        {text: String.raw`三组增量与微分各自算对`, score: 3}
      ]
    },
    {
      id: 'ch2-5-q2',
      fig: 'assets/img/fig2-12.png',
      point: ['第2章 导数与微分', '微分与近似计算'],
      type: 'calc',
      score: 8,
      q: String.raw`设函数 $y=f(x)$ 的图形如图 2-12，试在图 2-12(a)、(b)、(c)、(d) 中分别标出在点 $x_0$ 的 $\mathrm{d}y$、$\Delta y$ 及 $\Delta y-\mathrm{d}y$，并说明其正负。`,
      ans: String.raw`在$x_0+\Delta x$的竖线上，标出起点水平线的交点$H$、切线的交点$T$、曲线上的黑点$P$。取向上为正，$H$到$T$是$dy$，$H$到$P$是$\Delta y$，$T$到$P$才是$\Delta y-dy$。
(a)曲线和切线都升，曲线更高，$0<dy<\Delta y$，差为正。
(b)都升，曲线更低，$0<\Delta y<dy$，差为负。
(c)都降，曲线降得更多，$\Delta y<dy<0$，差为负。
(d)都降，曲线降得更少，$dy<\Delta y<0$，差为正。`,
      exp: String.raw`从左边的黑点画水平线，到右边的竖线为止。以交点为起点，一次量到切线，一次量到曲线，向上取正。`,
      rubric: [
        {text: String.raw`(a)切线上升且在曲线下方`, score: 2},
        {text: String.raw`(b)切线上升且在曲线上方`, score: 2},
        {text: String.raw`(c)切线下降且在曲线上方`, score: 2},
        {text: String.raw`(d)切线下降且在曲线下方`, score: 2}
      ]
    },
    {
      id: 'ch2-5-q3',
      point: ['第2章 导数与微分', '微分与近似计算'],
      type: 'calc',
      score: 10,
      q: String.raw`求下列函数的微分：
(1) $y=\dfrac{1}{x}+2\sqrt{x}$；　(2) $y=x\sin 2x$；
(3) $y=\dfrac{x}{\sqrt{x^2+1}}$；　(4) $y=\ln^2(1-x)$。
(5) $y=x^2\mathrm{e}^{2x}$；　(6) $y=\mathrm{e}^{-x}\cos(3-x)$；
(7) $y=\arcsin\sqrt{1-x^2}$；　(8) $y=\tan^2(1+2x^2)$；
(9) $y=\arctan\dfrac{1-x^2}{1+x^2}$；　(10) $s=A\sin(\omega t+\varphi)$（$A,\omega,\varphi$ 是常数）。`,
      ans: String.raw`(1) $\mathrm{d}y=y'\mathrm{d}x=\left(-\dfrac{1}{x^2}+\dfrac{1}{\sqrt{x}}\right)\mathrm{d}x$.
(2) $\mathrm{d}y=y'\mathrm{d}x=(\sin 2x+x\cos 2x\cdot2)\mathrm{d}x=(\sin 2x+2x\cos 2x)\mathrm{d}x$.
(3) $\mathrm{d}y=y'\mathrm{d}x=\dfrac{\sqrt{x^2+1}-x\dfrac{x}{\sqrt{1+x^2}}}{(\sqrt{x^2+1})^2}\mathrm{d}x=\dfrac{\mathrm{d}x}{(x^2+1)^{3/2}}$.
(4) $\mathrm{d}y=y'\mathrm{d}x=2\ln(1-x)\cdot\dfrac{(-1)}{1-x}\mathrm{d}x=\dfrac{2}{x-1}\ln(1-x)\mathrm{d}x$.
(5) $\mathrm{d}y=y'\mathrm{d}x=(2x\mathrm{e}^{2x}+x^2\mathrm{e}^{2x}\cdot2)\mathrm{d}x=2x(1+x)\mathrm{e}^{2x}\mathrm{d}x$.
(6) $\mathrm{d}y=y'\mathrm{d}x=\left[-\mathrm{e}^{-x}\cos(3-x)+\mathrm{e}^{-x}\sin(3-x)\right]\mathrm{d}x=\mathrm{e}^{-x}[\sin(3-x)-\cos(3-x)]\mathrm{d}x$.
(7) $\mathrm{d}y=y'\mathrm{d}x=\left[\dfrac{1}{\sqrt{1-\left(\sqrt{1-x^2}\right)^2}}\cdot\dfrac{-2x}{2\sqrt{1-x^2}}\right]\mathrm{d}x=-\dfrac{x}{|x|\sqrt{1-x^2}}\mathrm{d}x$
$$=\begin{cases}\dfrac{\mathrm{d}x}{\sqrt{1-x^2}},-1<x<0,\\[4pt]-\dfrac{\mathrm{d}x}{\sqrt{1-x^2}},0<x<1.\end{cases}$$还可写成$y=\arccos|x|$。在$x=0$处左导数为1，右导数为$-1$，没有微分。
(8) $\mathrm{d}y=y'\mathrm{d}x=\left[2\tan(1+2x^2)\cdot\sec^2(1+2x^2)\cdot4x\right]\mathrm{d}x=8x\tan(1+2x^2)\sec^2(1+2x^2)\mathrm{d}x$.
(9) $\mathrm{d}y=y'\mathrm{d}x=\dfrac{1}{1+\left(\dfrac{1-x^2}{1+x^2}\right)^2}\cdot\dfrac{(-2x)(1+x^2)-(1-x^2)\cdot2x}{(1+x^2)^2}\mathrm{d}x=-\dfrac{2x}{1+x^4}\mathrm{d}x$.
(10) $\mathrm{d}s=s'\mathrm{d}t=\left[A\cos(\omega t+\varphi)\cdot\omega\right]\mathrm{d}t=A\omega\cos(\omega t+\varphi)\mathrm{d}t$.`,
      exp: String.raw`微分是导数再乘自变量的微分。(7)会出现$\sqrt{x^2}$，检查零点两侧。(9)反正切的分母通分后，两项平方的交叉项会消掉。`,
      rubric: [
        {text: String.raw`(1)倒数和根式的幂次`, score: 1},
        {text: String.raw`(2)积的两项与倍角系数`, score: 1},
        {text: String.raw`(3)分母为$(1+x^2)^{3/2}$或等价形式`, score: 1},
        {text: String.raw`(4)对数平方的负号`, score: 1},
        {text: String.raw`(5)指数内的2`, score: 1},
        {text: String.raw`(6)余弦和指数的符号`, score: 1},
        {text: String.raw`(7)按正负分段并检查零点`, score: 1},
        {text: String.raw`(8)平方、正切、内层各求一次导数`, score: 1},
        {text: String.raw`(9)约去$(1+x^2)^2$`, score: 1},
        {text: String.raw`(10)使用$dt$并保留角频率`, score: 1}
      ]
    },
    {
      id: 'ch2-5-q4',
      point: ['第2章 导数与微分', '微分与近似计算'],
      type: 'calc',
      score: 10,
      q: String.raw`将适当的函数填入下列括号内，使等式成立：
(1) $\mathrm{d}(\quad)=2\mathrm{d}x$；　(2) $\mathrm{d}(\quad)=3x\mathrm{d}x$；
(3) $\mathrm{d}(\quad)=\cos t\mathrm{d}t$；　(4) $\mathrm{d}(\quad)=\sin\omega x\mathrm{d}x$（$\omega\neq0$）；
(5) $\mathrm{d}(\quad)=\dfrac{1}{1+x}\mathrm{d}x$；　(6) $\mathrm{d}(\quad)=\mathrm{e}^{-2x}\mathrm{d}x$；
(7) $\mathrm{d}(\quad)=\dfrac{1}{\sqrt{x}}\mathrm{d}x$；　(8) $\mathrm{d}(\quad)=\sec^2 3x\mathrm{d}x$。`,
      ans: String.raw`(1) $\mathrm{d}(2x+C)=2\mathrm{d}x$.
(2) $\mathrm{d}\left(\dfrac{3}{2}x^2+C\right)=3x\mathrm{d}x$.
(3) $\mathrm{d}(\sin t+C)=\cos t\mathrm{d}t$.
(4) $\mathrm{d}\left(-\dfrac{1}{\omega}\cos\omega x+C\right)=\sin\omega x\mathrm{d}x$.
(5) $\mathrm{d}(\ln|1+x|+C)=\dfrac{1}{1+x}\mathrm{d}x$.
(6) $\mathrm{d}\left(-\dfrac{1}{2}\mathrm{e}^{-2x}+C\right)=\mathrm{e}^{-2x}\mathrm{d}x$.
(7) $\mathrm{d}(2\sqrt{x}+C)=\dfrac{1}{\sqrt{x}}\mathrm{d}x$.
(8) $\mathrm{d}\left(\dfrac{1}{3}\tan 3x+C\right)=\sec^2 3x\mathrm{d}x$.
上述 $C$ 均为任意常数.`,
      exp: String.raw`从右往左想，括号里的函数求导后要刚好是微分前的系数。遇到$\omega x$、$-2x$或$3x$，要提前除掉内层求导会带来的倍数。`,
      rubric: [
        {text: String.raw`(1)(2)常数与一次式的原函数`, score: 2},
        {text: String.raw`(3)(4)三角函数符号及频率`, score: 2},
        {text: String.raw`(5)对数的绝对值或说明定义区间`, score: 2},
        {text: String.raw`(6)指数的负系数和(7)根式的系数`, score: 2},
        {text: String.raw`(8)正切的系数为$1/3$`, score: 2}
      ]
    },
    {
      id: 'ch2-5-q5',
      fig: 'assets/img/fig2-13.png',
      point: ['第2章 导数与微分', '微分与近似计算'],
      type: 'calc',
      score: 8,
      q: String.raw`如图 2-13 所示的电缆 $\widehat{AOB}$ 的长为 $s$，跨度为 $2l$，电缆的最低点 $O$ 与杆顶连线 $AB$ 的距离为 $f$，则电缆长可按下面公式计算
$$s=2l\left(1+\frac{2f^2}{3l^2}\right),$$
当 $f$ 变化了 $\Delta f$ 时，电缆长的变化约为多少？`,
      ans: String.raw`固定$l$，可写成$s=2l+4f^2/(3l)$。把$f$换成$f+\Delta f$并作差，得到$$\Delta s=\frac{8f}{3l}\Delta f+\frac4{3l}(\Delta f)^2.$$微小变化时舍去二次项，故$\Delta s\approx\frac{8f}{3l}\Delta f$。当$f>0$时，中间下垂得越多，同样的下垂增量对应的电缆增量就越大。`,
      exp: String.raw`跨度固定，只有$f$会变。先展开公式，把含$f^2$的那一项单独留下。`,
      rubric: [
        {text: String.raw`固定跨度，提取平方项`, score: 2},
        {text: String.raw`求出对$f$的变化率`, score: 3},
        {text: String.raw`乘$\Delta f$并保留一次项`, score: 3}
      ]
    },
    {
      id: 'ch2-5-q6',
      fig: 'assets/img/fig2-14.png',
      point: ['第2章 导数与微分', '微分与近似计算'],
      type: 'calc',
      score: 8,
      q: String.raw`设扇形的圆心角 $\alpha=60^\circ$，半径 $R=100\ \mathrm{cm}$（图 2-14）。如果 $R$ 不变，$\alpha$ 减少 $30'$，问扇形面积大约改变了多少？又如果 $\alpha$ 不变，$R$ 增加 $1\ \mathrm{cm}$，问扇形面积大约改变了多少？`,
      ans: String.raw`(1)半径不变，面积与弧度成正比。$-30'=-0.5^\circ=-\pi/360$，所以$\Delta S=\frac12\cdot100^2(-\pi/360)=-125\pi/9$平方厘米，约减少43.63平方厘米。这一步没有略掉高次项。
(2)固定$\alpha=\pi/3$，$dS=\alpha R\,dR$。半径增加1厘米，面积约增加$100\pi/3\approx104.72$平方厘米。与精确增量相比，微分少算了$\alpha(\Delta R)^2/2=\pi/6$平方厘米。`,
      exp: String.raw`把角度换成弧度，再看$S=\alpha R^2/2$。面积对圆心角是一次的，对半径是二次的，两问的近似程度有什么不同？`,
      rubric: [
        {text: String.raw`把角分换算为弧度并取负`, score: 2},
        {text: String.raw`固定半径算出面积减少量`, score: 2},
        {text: String.raw`固定角度对半径求导`, score: 2},
        {text: String.raw`代入半径增量，写出单位`, score: 2}
      ]
    },
    {
      id: 'ch2-5-q7',
      point: ['第2章 导数与微分', '微分与近似计算'],
      type: 'calc',
      score: 10,
      q: String.raw`计算下列三角函数值的近似值：
(1) $\cos 29^\circ$；　(2) $\tan 136^\circ$。`,
      ans: String.raw`角度相差$1^\circ$对应弧度$\pi/180$。
(1)在$30^\circ$处余弦的斜率是$-1/2$，向左退1度，函数值增加。$\cos29^\circ\approx\sqrt3/2+(-1/2)(-\pi/180)\approx0.87475$。
(2)在$135^\circ$处正切为$-1$，斜率为$\sec^2(3\pi/4)=2$。向右走1度，$\tan136^\circ\approx-1+2\pi/180\approx-0.96509$。`,
      exp: String.raw`29度离30度只差1度，136度离135度也只差1度。把差值写成带符号的弧度，两个切点的函数值和斜率都能心算。`,
      rubric: [
        {text: String.raw`选对两个基准角`, score: 2},
        {text: String.raw`把一度换成有正负的弧度增量`, score: 2},
        {text: String.raw`用余弦斜率算出第一问`, score: 3},
        {text: String.raw`用正切斜率算出第二问`, score: 3}
      ]
    },
    {
      id: 'ch2-5-q8',
      point: ['第2章 导数与微分', '微分与近似计算'],
      type: 'calc',
      score: 10,
      q: String.raw`计算下列反三角函数值的近似值：
(1) $\arcsin 0.500\ 2$；　(2) $\arccos 0.499\ 5$。`,
      ans: String.raw`在$x_0=1/2$处，反正弦、反余弦的导数分别为$2/\sqrt3$、$-2/\sqrt3$。导数算出的是弧度增量，换成角秒要乘$180\times3600/\pi$。
(1)$\arcsin 0.5002\approx\pi/6+0.0004/\sqrt3$。增加约$47.63''$，取整约为$30^\circ 0'48''$。
(2)$\arccos 0.4995\approx\pi/3+0.001/\sqrt3$。增加约$119.09''$，即$60^\circ 1'59''$，约为$60^\circ 2'$。`,
      exp: String.raw`两问都从$1/2$出发。反正弦递增，反余弦递减，但给定增量一正一负。先猜两问角度应往哪边变。`,
      rubric: [
        {text: String.raw`在$1/2$处求出两个导数并区分符号`, score: 3},
        {text: String.raw`写出第一问的弧度近似`, score: 2},
        {text: String.raw`写出第二问的弧度近似`, score: 2},
        {text: String.raw`角度换算与取整正确`, score: 3}
      ]
    },
    {
      id: 'ch2-5-q9',
      point: ['第2章 导数与微分', '微分与近似计算'],
      type: 'calc',
      score: 10,
      q: String.raw`当 $|x|$ 较小时，证明下列近似公式：
(1) $\tan x\approx x$（$x$ 是角的弧度值）；　(2) $\ln(1+x)\approx x$；
(3) $\sqrt[n]{1+x}\approx1+\dfrac{1}{n}x$；　(4) $\mathrm{e}^x\approx1+x$。
并计算 $\tan 45'$ 和 $\ln 1.002$ 的近似值。`,
      ans: String.raw`在0处可导的函数满足$f(x)=f(0)+f'(0)x+o(x)$。截距决定常数项，斜率决定$x$的系数。
(1)$\tan0=0$，$\sec^20=1$，所以$\tan x\approx x$，这里$x$用弧度。
(2)$\ln(1+0)=0$，$1/(1+x)$在0处为1，故$\ln(1+x)\approx x$。
(3)$(1+x)^{1/n}$在0处取1，导数为$\frac1n(1+x)^{1/n-1}$，代0得$1/n$，故$\sqrt[n]{1+x}\approx1+x/n$。
(4)$e^x$在0处函数值、导数都等于1，故$e^x\approx1+x$。
由于$45'=0.75^\circ=\pi/240$，$\tan45'\approx\pi/240\approx0.01309$。又$1.002=1+0.002$，故$\ln1.002\approx0.002$。`,
      exp: String.raw`四个近似式都可以从零点的切线得到。分别只算函数值和斜率，再把$45'$与$1.002$改成能代入的形式。`,
      rubric: [
        {text: String.raw`用可微的定义说明一次近似`, score: 2},
        {text: String.raw`求出正切和对数的截距、斜率`, score: 2},
        {text: String.raw`求出根式与指数的截距、斜率`, score: 2},
        {text: String.raw`角分换算后估算正切`, score: 2},
        {text: String.raw`找出对数里的小增量`, score: 2}
      ]
    },
    {
      id: 'ch2-5-q10',
      point: ['第2章 导数与微分', '微分与近似计算'],
      type: 'calc',
      score: 10,
      q: String.raw`计算下列各根式的近似值：
(1) $\sqrt[3]{996}$；　(2) $\sqrt[6]{65}$。`,
      ans: String.raw`由 $\sqrt[n]{1+x}\approx1+\dfrac{x}{n}$ 知
(1) $\sqrt[3]{996}=\sqrt[3]{1000-4}=10\sqrt[3]{1-\dfrac{4}{1000}}\approx10\left[1+\dfrac{1}{3}\left(-\dfrac{4}{1000}\right)\right]\approx9.987$.
(2) $\sqrt[6]{65}=\sqrt[6]{64+1}=2\sqrt[6]{1+\dfrac{1}{64}}\approx2\left(1+\dfrac{1}{6}\cdot\dfrac{1}{64}\right)\approx2.0052$.`,
      exp: String.raw`996离哪个立方数最近？65又离哪个六次方数最近？提出这个数，再让根号里面只剩$1+$一个小量。`,
      rubric: [
        {text: String.raw`找出1000和64这两个基准数`, score: 2},
        {text: String.raw`把$-4$变成相对增量并算出立方根近似`, score: 4},
        {text: String.raw`把1变成相对增量并算出六次方根近似`, score: 4}
      ]
    },
    {
      id: 'ch2-5-q11',
      point: ['第2章 导数与微分', '微分与近似计算'],
      type: 'calc',
      score: 6,
      q: String.raw`计算球体体积时，要求精确度在 $2\%$ 以内。问这时测量直径 $D$ 的相对误差不能超过多少？`,
      ans: String.raw`由$V=\pi D^3/6$得$dV/V=3\,dD/D$。按微分估算，直径的相对误差取$2\%/3\approx0.667\%$。
若要求实际误差一定不超过$2\%$，设直径相对误差的绝对值上限为$r$。同样大小的误差，测大时体积偏差更大，因为$(1+r)^3-1$比$1-(1-r)^3$多$6r^2$。解$(1+r)^3-1\le0.02$得$r\le\sqrt[3]{1.02}-1\approx0.6623\%$。`,
      exp: String.raw`体积和直径的三次方成正比。先算$dV/V$看相对误差被放大几倍，再区分微分估算和严格上限。`,
      rubric: [
        {text: String.raw`用直径表示体积`, score: 2},
        {text: String.raw`得到相对误差的三倍关系`, score: 2},
        {text: String.raw`写出微分估计并说明其精度`, score: 2}
      ]
    },
    {
      id: 'ch2-5-q12',
      point: ['第2章 导数与微分', '微分与近似计算'],
      type: 'calc',
      score: 8,
      q: String.raw`某厂生产如图 2-15 所示的扇形板，半径 $R=200\ \mathrm{mm}$，要求中心角 $\alpha$ 为 $55^\circ$。产品检验时，一般用测量弦长 $l$ 的办法来间接测量中心角 $\alpha$。如果测量弦长 $l$ 时的误差 $\delta_l=0.1\ \mathrm{mm}$，问由此而引起的中心角测量误差 $\delta_\alpha$ 是多少？`,
      ans: String.raw`由半弦长$l/2=R\sin(\alpha/2)$得$dl=R\cos(\alpha/2)\,d\alpha$。半角的导数$1/2$恰好与前面的2抵消。于是$$\delta_\alpha\approx\frac{\delta_l}{R\cos(\alpha/2)}=\frac{0.1}{200\cos27.5^\circ}\approx0.00056369\text{弧度}.$$换算时保留中间精度，乘$180\times3600/\pi$得$116.27''$，约为$1'56''$。`,
      exp: String.raw`从圆心向弦作垂线，得到半弦与半角的关系。直接对弦长关于角度求导，再反过来算角度的误差，会省去一次反三角函数运算。`,
      fig: 'assets/img/fig2-15.png',
      rubric: [
        {text: String.raw`用半角写出弦长`, score: 3},
        {text: String.raw`对角度求微分并解出角度误差`, score: 3},
        {text: String.raw`数值和弧度或角秒单位正确`, score: 2}
      ]
    }
  ]
};
