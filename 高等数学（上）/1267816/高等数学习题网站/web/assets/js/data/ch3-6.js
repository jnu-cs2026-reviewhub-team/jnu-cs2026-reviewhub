/* 高等数学第3章 习题3-6 函数图形的描绘。（5题）。 */
export default {
  id: 'ch3-6',
  name: '习题3-6 函数图形的描绘',
  questions: [
    {
      id: 'ch3-6-q1',
      answerFig: 'assets/img/answer-3-6-1.svg',
      point: ['第3章 微分中值定理与导数的应用', '函数图形与曲率'],
      type: 'calc',
      score: 6,
      q: String.raw`描绘下列函数的图形：
$y=\dfrac{1}{5}(x^4-6x^2+8x+7)$；`,
      ans: String.raw`两端由$x^4/5$主导，都向上。求导得$$y'=\frac45(x+2)(x-1)^2,\qquad y''=\frac{12}5(x+1)(x-1).$$曲线从左边下降到最低点$(-2,-17/5)$，随后一直上升。经过$x=1$时切线水平，但平方因子没有改变$y'$的符号。
$y''$在$x<-1$和$x>1$为正，在$-1<x<1$为负。按同济教材的说法，曲线先凹、后凸、再凹。标出两个拐点$(-1,-6/5)$和$(1,2)$，后一个点要画成水平着穿过去。`,
      exp: String.raw`把一阶导数因式分解。两个零点中有一个是二重根，斜率经过它不变号。再用二阶导数看看它为什么仍值得标出来。`,
      rubric: [
        {text: String.raw`分解导数并找到最低点`, score: 2},
        {text: String.raw`定位两个拐点，区分水平拐点与极值点`, score: 2},
        {text: String.raw`画出两端走向和中间曲线`, score: 2}
      ]
    },
    {
      id: 'ch3-6-q2',
      answerFig: 'assets/img/answer-3-6-2.svg',
      point: ['第3章 微分中值定理与导数的应用', '函数图形与曲率'],
      type: 'calc',
      score: 6,
      q: String.raw`描绘下列函数的图形：
$y=\dfrac{x}{1+x^2}$；`,
      ans: String.raw`函数是奇函数，两端都趋于0，横轴是水平渐近线。只画右半支，再绕原点转半周。$$y'=\frac{1-x^2}{(1+x^2)^2},\qquad y''=\frac{2x(x^2-3)}{(1+x^2)^3}.$$从原点出发，斜率为1。先上升到$(1,1/2)$，随后下降。直到$x=\sqrt3$前$y''<0$，此后$y''>0$，曲线向上弯，逐渐贴近横轴。
左半支有最低点$(-1,-1/2)$。整条曲线的三个拐点是$(-\sqrt3,-\sqrt3/4)$、$(0,0)$和$(\sqrt3,\sqrt3/4)$。`,
      exp: String.raw`先用奇偶性减掉一半工作量。正半轴上函数先经过最高点还是先改变弯曲方向？看一、二阶导数的零点谁更小。`,
      rubric: [
        {text: String.raw`用奇对称和水平渐近线确定两端`, score: 2},
        {text: String.raw`在$\pm1$处标出极值点`, score: 2},
        {text: String.raw`画出三个拐点及弯曲方向`, score: 2}
      ]
    },
    {
      id: 'ch3-6-q3',
      answerFig: 'assets/img/answer-3-6-3.svg',
      point: ['第3章 微分中值定理与导数的应用', '函数图形与曲率'],
      type: 'calc',
      score: 6,
      q: String.raw`描绘下列函数的图形：
$y=\mathrm{e}^{-(x-1)^2}$；`,
      ans: String.raw`令$u=x-1$，则$y=e^{-u^2}$。图像关于$x=1$对称，始终在横轴上方，两端都趋近横轴。$$y'=-2u e^{-u^2},\qquad y''=(4u^2-2)e^{-u^2}.$$一阶导数先正后负，最高点是$(1,1)$。当$|u|<1/\sqrt2$时二阶导数为负，中间向下弯，两翼向上弯。两个拐点的横坐标是$1\pm1/\sqrt2$，高度都是$e^{-1/2}=1/\sqrt e$。`,
      exp: String.raw`先把$x-1$记为$u$。这样对称轴、最高点和两端去向都能从$e^{-u^2}$看出来。只需求导找出两侧的拐点。`,
      rubric: [
        {text: String.raw`对称轴、正值与两端走向`, score: 2},
        {text: String.raw`导数符号和最高点`, score: 2},
        {text: String.raw`标出两个等高拐点并完成图像`, score: 2}
      ]
    },
    {
      id: 'ch3-6-q4',
      answerFig: 'assets/img/answer-3-6-4.svg',
      point: ['第3章 微分中值定理与导数的应用', '函数图形与曲率'],
      type: 'calc',
      score: 6,
      q: String.raw`描绘下列函数的图形：
$y=x^2+\dfrac{1}{x}$；`,
      ans: String.raw`定义域不含0。$x\to0^-$时$y\to-\infty$，$x\to0^+$时$y\to+\infty$，所以$x=0$是竖直渐近线。两端有$y-x^2=1/x\to0$。
由$y'=(2x^3-1)/x^2$，左支始终下降。右支先降后升，在$a=1/\sqrt[3]2$处取最小值$a^2+1/a=3a^2$。
又$y''=2(x^3+1)/x^3$，在$(-\infty,-1)$和$(0,+\infty)$为正，在$(-1,0)$为负，唯一拐点为$(-1,0)$。零点两侧虽然弯曲方向不同，中间没有曲线上的点，不能把$x=0$算作拐点。`,
      exp: String.raw`先把$x=0$两侧分开画。离0很近时由$1/x$决定方向，离0很远时和抛物线$x^2$比较。`,
      rubric: [
        {text: String.raw`分开两支并画出竖直渐近线`, score: 2},
        {text: String.raw`左支递减，右支标出最小值点`, score: 2},
        {text: String.raw`确定拐点和两端趋势`, score: 2}
      ]
    },
    {
      id: 'ch3-6-q5',
      answerFig: 'assets/img/answer-3-6-5.svg',
      point: ['第3章 微分中值定理与导数的应用', '函数图形与曲率'],
      type: 'calc',
      score: 6,
      q: String.raw`描绘下列函数的图形：
$y=\dfrac{\cos x}{\cos 2x}$.`,
      ans: String.raw`因$f(-x)=f(x)$、$f(x+\pi)=-f(x)$，先画$[0,\pi]$再镜像，按$2\pi$重复。$x=\pi/4+k\pi/2$处余弦分母为0而分子不为0，逐条画出竖直渐近线。
记$c=\cos x$，则$y=c/(2c^2-1)$，求导得$$y'=\frac{(2c^2+1)\sin x}{(2c^2-1)^2}.$$在$(0,\pi)$内有定义的三段都递增。第一段从$(0,1)$升到正无穷，第二段从负无穷穿过$(\pi/2,0)$升到正无穷，第三段从负无穷升到$(\pi,-1)$。
要核对弯曲方向，再求导得$$y''=\frac{c(11-4c^2-4c^4)}{(2c^2-1)^3}.$$括号至少为3，符号只看$c$与$\cos2x$。在$0,\pi/4,\pi/2,3\pi/4,\pi$分隔的四段上，$y''$依次为正、负、正、负。中间的$(\pi/2,0)$是拐点，另两处分界线不属于图像。`,
      exp: String.raw`这是偶函数，平移$\pi$后函数值恰好变号。先画$[0,\pi]$，标出分母为0的两处，再看导数能否提出恒正因子。`,
      rubric: [
        {text: String.raw`确定对称、周期和渐近线`, score: 2},
        {text: String.raw`画对三支的单调性和无穷处走向`, score: 2},
        {text: String.raw`找出真正的拐点，用对称性补全图形`, score: 2}
      ]
    }
  ]
};
