/* 模拟考试客观题版本：由课后习题就地改造，独立id，src指向原题。 */
export default {
  id: 'o-ch3-4',
  name: '习题3-4 函数的单调性与曲线的凹凸性',
  questions: [
    {
      id: 'o-ch3-4-q1',
      src: 'ch3-4-q1',
      point: ['第3章 微分中值定理与导数的应用', '单调性、极值与最值'],
      type: 'choice',
      score: 2,
      q: String.raw`函数 $f(x)=\arctan x-x$ 在 $(-\infty,+\infty)$ 内的单调性是（　）。`,
      opts: [String.raw`单调减少`, String.raw`先增后减`, String.raw`先减后增`, String.raw`单调增加`],
      ans: 'A',
      exp: String.raw`导数为$1/(1+x^2)-1=-x^2/(1+x^2)$。尽管零点处斜率为0，两边都为负，所以它在整个实数轴上严格递减，在零点没有调头。`,
      rubric: []
    },
    {
      id: 'o-ch3-4-q2',
      src: 'ch3-4-q2',
      point: ['第3章 微分中值定理与导数的应用', '单调性、极值与最值'],
      type: 'choice',
      score: 2,
      q: String.raw`函数 $f(x)=x+\cos x$ 在 $(-\infty,+\infty)$ 内的单调性是（　）。`,
      opts: [String.raw`先减后增`, String.raw`先增后减`, String.raw`单调减少`, String.raw`单调增加`],
      ans: 'D',
      exp: String.raw`$1-\sin x$永远不为负，只有在$\sin x=1$的孤立点为0。因此$x+\cos x$没有水平的一整段，在实数轴上严格递增。`,
      rubric: []
    },
    {
      id: 'o-ch3-4-q3-s1',
      src: 'ch3-4-q3',
      point: ['第3章 微分中值定理与导数的应用', '单调性、极值与最值'],
      type: 'fill',
      auto: false,
      score: 1,
      q: String.raw`确定下列函数的单调区间：
$y=2x^3-6x^2-18x-7$
______`,
      ans: String.raw`在$(-\infty,-1]$和$[3,+\infty)$递增，在$[-1,3]$递减。`,
      exp: String.raw`$y'=6(x-3)(x+1)$，这是开口向上的二次式。两根之间两因子异号，导数为负，两根外同号，导数为正。`,
      rubric: []
    },
    {
      id: 'o-ch3-4-q3-s2',
      src: 'ch3-4-q3',
      point: ['第3章 微分中值定理与导数的应用', '单调性、极值与最值'],
      type: 'choice',
      score: 1,
      q: String.raw`确定下列函数的单调区间：
$y=2x+\dfrac{8}{x}\quad(x>0)$
（　）`,
      opts: [String.raw`在$(0,4]$递减，之后递增`, String.raw`在$(0,2]$递增，之后递减`, String.raw`在$(0,2]$递减，之后递增`, String.raw`在$(0,+\infty)$递增`],
      ans: 'C',
      exp: String.raw`$y'=2-8/x^2$。导数为0要求$x^2=4$，题中只取正根2。$0<x<2$时$8/x^2>2$，所以先减后增。`,
      rubric: []
    },
    {
      id: 'o-ch3-4-q3-s3',
      src: 'ch3-4-q3',
      point: ['第3章 微分中值定理与导数的应用', '单调性、极值与最值'],
      type: 'fill',
      auto: false,
      score: 1,
      q: String.raw`确定下列函数的单调区间：
$y=\dfrac{10}{4x^3-9x^2+6x}$
______`,
      ans: String.raw`在$[1/2,1]$递增，在$(-\infty,0)$、$(0,1/2]$、$[1,+\infty)$递减。`,
      exp: String.raw`分母为$x(4x^2-9x+6)$，二次因子恒正，0处断开。导数的符号由$-(2x-1)(x-1)$决定。0两边虽然都在下降，却不能跨过无定义的点写成一个区间。`,
      rubric: []
    },
    {
      id: 'o-ch3-4-q3-s4',
      src: 'ch3-4-q3',
      point: ['第3章 微分中值定理与导数的应用', '单调性、极值与最值'],
      type: 'choice',
      score: 1,
      q: String.raw`确定下列函数的单调区间：
$y=\ln(x+\sqrt{1+x^2})$
（　）`,
      opts: [String.raw`在实数轴上递减`, String.raw`在实数轴上递增`, String.raw`在0处由减转增`, String.raw`只在正半轴有定义且递增`],
      ans: 'B',
      exp: String.raw`$\sqrt{1+x^2}>|x|$，所以$x$再小，对数的真数也为正。设$s=\sqrt{1+x^2}$，则导数为$(1+x/s)/(x+s)=1/s$，始终为正。`,
      rubric: []
    },
    {
      id: 'o-ch3-4-q3-s5',
      src: 'ch3-4-q3',
      point: ['第3章 微分中值定理与导数的应用', '单调性、极值与最值'],
      type: 'fill',
      auto: false,
      score: 1,
      q: String.raw`确定下列函数的单调区间：
$y=(x-1)(x+1)^3$
______`,
      ans: String.raw`在$(-\infty,1/2]$递减，在$[1/2,+\infty)$递增。`,
      exp: String.raw`$y'=(x+1)^2(4x-2)$。$x=-1$使导数为0，但平方因子在两边都是正的，所以单调性没有变化。只有$x=1/2$使导数变号。`,
      rubric: []
    },
    {
      id: 'o-ch3-4-q3-s6',
      src: 'ch3-4-q3',
      point: ['第3章 微分中值定理与导数的应用', '单调性、极值与最值'],
      type: 'choice',
      score: 1,
      q: String.raw`设$a>0$，$y=\sqrt[3]{(2x-a)(a-x)^2}$，其最大的单调递减区间为（　）。`,
      opts: [String.raw`$[a/2,2a/3]$`, String.raw`$[a/2,a]$`, String.raw`$[a,+\infty)$`, String.raw`$[2a/3,a]$`],
      ans: 'D',
      exp: String.raw`立方根在实数轴严格递增，可以直接看被开方数。它的导数为$2(a-x)(2a-3x)$，仅在$2a/3<x<a$为负。$a/2$是根号内的零点，却没有让单调性改变。`,
      rubric: []
    },
    {
      id: 'o-ch3-4-q3-s7',
      src: 'ch3-4-q3',
      point: ['第3章 微分中值定理与导数的应用', '单调性、极值与最值'],
      type: 'fill',
      auto: false,
      score: 1,
      q: String.raw`确定下列函数的单调区间：
$y=x^n\mathrm{e}^{-x}\quad(n>0,x\geqslant0)$
______`,
      ans: String.raw`在$[0,n]$递增，在$[n,+\infty)$递减。`,
      exp: String.raw`对$x>0$，导数为$x^{n-1}e^{-x}(n-x)$。决定符号的只有$n-x$。即便$0<n<1$，在0处的连续性也足够让递增段包含0。`,
      rubric: []
    },
    {
      id: 'o-ch3-4-q3-s8',
      src: 'ch3-4-q3',
      point: ['第3章 微分中值定理与导数的应用', '单调性、极值与最值'],
      type: 'choice',
      score: 1,
      q: String.raw`设$y=x+|\sin2x|$，它在区间$[0,\pi/2]$上由增转减的分界点是（　）。`,
      opts: [String.raw`$\pi/3$`, String.raw`$\pi/4$`, String.raw`$\pi/6$`, String.raw`$\pi/2$`],
      ans: 'A',
      exp: String.raw`这一段$\sin2x\ge0$，所以$y'=1+2\cos2x$。导数在$\cos2x=-1/2$处从正变负，故$2x=2\pi/3$。只看正弦的峰值会漏掉$x$提供的斜率1。`,
      rubric: []
    },
    {
      id: 'o-ch3-4-q5-s1',
      src: 'ch3-4-q5',
      point: ['第3章 微分中值定理与导数的应用', '单调性、极值与最值'],
      type: 'fill',
      auto: false,
      score: 2,
      q: String.raw`证明下列不等式：
当 $x>0$ 时，$1+\dfrac{1}{2}x>\sqrt{1+x}$
______`,
      ans: String.raw`对$x>0$，$(1+x/2)^2-(1+x)=x^2/4>0$，两边都是正数，故$1+x/2>\sqrt{1+x}$。`,
      exp: String.raw`左边正好是根式在0处的切线。若用单调性证明，差函数从0出发，导数$1/2-1/(2\sqrt{1+x})>0$。这里两边同号，直接平方也能保留比较方向。`,
      rubric: []
    },
    {
      id: 'o-ch3-4-q5-s2',
      src: 'ch3-4-q5',
      point: ['第3章 微分中值定理与导数的应用', '单调性、极值与最值'],
      type: 'choice',
      score: 2,
      q: String.raw`要证$x>0$时$1+x\ln(x+\sqrt{1+x^2})>\sqrt{1+x^2}$，令$F$为左边减右边，则$F'(x)=$（　）。`,
      opts: [String.raw`$\frac{x}{\sqrt{1+x^2}}$`, String.raw`$\ln(x+\sqrt{1+x^2})-\frac{x}{\sqrt{1+x^2}}$`, String.raw`$\frac1{\sqrt{1+x^2}}$`, String.raw`$\ln(x+\sqrt{1+x^2})$`],
      ans: 'D',
      exp: String.raw`给$x$乘对数的积求导，除了原对数，还多出$x/\sqrt{1+x^2}$，正好被后面根式的导数抵消。留下的对数在正半轴为正，而$F(0)=0$，从而不等式成立。`,
      rubric: []
    },
    {
      id: 'o-ch3-4-q5-s3',
      src: 'ch3-4-q5',
      point: ['第3章 微分中值定理与导数的应用', '单调性、极值与最值'],
      type: 'fill',
      auto: false,
      score: 2,
      q: String.raw`证明下列不等式：
当 $0<x<\dfrac{\pi}{2}$ 时，$\sin x+\tan x>2x$
______`,
      ans: String.raw`令$F=\sin x+\tan x-2x$。当$0<x<\pi/2$时，$F'=\tan^2x-(1-\cos x)>\cos x(1-\cos x)>0$，又$F(0)=0$，故$F(x)>0$。`,
      exp: String.raw`难点在比较$\tan^2x$和$1-\cos x$。将前者换成较小的$\sin^2x$，再用$\sin^2x=(1-\cos x)(1+\cos x)$，就看出它仍然更大。`,
      rubric: []
    },
    {
      id: 'o-ch3-4-q5-s4',
      src: 'ch3-4-q5',
      point: ['第3章 微分中值定理与导数的应用', '单调性、极值与最值'],
      type: 'choice',
      score: 2,
      q: String.raw`令$F(x)=\tan x-x-x^3/3$，$0<x<\pi/2$。把$F'(x)$因式分解得到（　）。`,
      opts: [String.raw`$(\tan x-1)(\tan x+1)$`, String.raw`$(\sec x-x)(\sec x+x)$`, String.raw`$(\tan x-x)(\tan x+x)$`, String.raw`$(\tan x-x)^2$`],
      ans: 'C',
      exp: String.raw`$F'=\sec^2x-1-x^2=\tan^2x-x^2$。两个因子中$\tan x+x>0$，而$(\tan x-x)'=\tan^2x>0$且$\tan0-0=0$，故另一因子也为正。从$F(0)=0$即得原不等式。`,
      rubric: []
    },
    {
      id: 'o-ch3-4-q5-s5',
      src: 'ch3-4-q5',
      point: ['第3章 微分中值定理与导数的应用', '单调性、极值与最值'],
      type: 'fill',
      auto: false,
      score: 2,
      q: String.raw`证明下列不等式：
当 $x>4$ 时，$2^x>x^2$
______`,
      ans: String.raw`令$F(x)=x\ln2-2\ln x$。$F(4)=0$，且当$x>4$时$F'(x)=\ln2-2/x>0$，所以$F(x)>0$，即$2^x>x^2$。`,
      exp: String.raw`取对数把指数和幂的比较化成两个增长率的比较。$2/x<1/2$，而$\ln2>1/2$可由$\ln x$在$[1,2]$上的中值定理得到，因而导数严格为正。`,
      rubric: []
    },
    {
      id: 'o-ch3-4-q7',
      src: 'ch3-4-q7',
      point: ['第3章 微分中值定理与导数的应用', '单调性、极值与最值'],
      type: 'tf',
      score: 2,
      q: String.raw`判断：单调函数的导函数必为单调函数。`,
      ans: false,
      exp: String.raw`取$f(x)=x+\sin x$。它的导数$1+\cos x$非负且只在孤立点为零，所以$f$严格递增。但导数在$0,\pi,2\pi$分别为$2,0,2$，先降后升。单调性限制的是斜率的符号。`,
      rubric: []
    },
    {
      id: 'o-ch3-4-q9-s1',
      src: 'ch3-4-q9',
      point: ['第3章 微分中值定理与导数的应用', '函数图形与曲率'],
      type: 'choice',
      score: 3,
      q: String.raw`按同济教材的凹凸定义，曲线$y=4x-x^2$（　）。`,
      opts: [String.raw`在实数轴上为凹`, String.raw`在$x=2$处由凹变凸`, String.raw`在$x=2$处由凸变凹`, String.raw`在实数轴上为凸`],
      ans: 'D',
      exp: String.raw`$y'=4-2x$在2处变号，说明那里是最高点。判断弯曲方向看$y''=-2$，它一直为负，所以整条抛物线向下弯，教材称为凸。`,
      rubric: []
    },
    {
      id: 'o-ch3-4-q9-s2',
      src: 'ch3-4-q9',
      point: ['第3章 微分中值定理与导数的应用', '函数图形与曲率'],
      type: 'fill',
      auto: false,
      score: 3,
      q: String.raw`判定下列曲线的凹凸性：
$y=\mathrm{sh}\,x$
______`,
      ans: String.raw`$(-\infty,0]$上凸，$[0,+\infty)$上凹。`,
      exp: String.raw`双曲正弦求两次导数又回到自身。$\sinh x=(e^x-e^{-x})/2$在左边为负，右边为正。因此斜率先减后增，图像在0处由向下弯转为向上弯。`,
      rubric: []
    },
    {
      id: 'o-ch3-4-q9-s3',
      src: 'ch3-4-q9',
      point: ['第3章 微分中值定理与导数的应用', '函数图形与曲率'],
      type: 'choice',
      score: 3,
      q: String.raw`按同济教材的凹凸定义，曲线$y=x+1/x$在正半轴上（　）。`,
      opts: [String.raw`始终为凸`, String.raw`始终为凹`, String.raw`在1处由凹变凸`, String.raw`在1处由凸变凹`],
      ans: 'B',
      exp: String.raw`$y'=1-1/x^2$，再求导得$y''=2/x^3$。在正半轴上斜率持续增大，图像向上弯。$x=1$是最低点，弯曲方向没有变。`,
      rubric: []
    },
    {
      id: 'o-ch3-4-q9-s4',
      src: 'ch3-4-q9',
      point: ['第3章 微分中值定理与导数的应用', '函数图形与曲率'],
      type: 'fill',
      auto: false,
      score: 3,
      q: String.raw`判定$y=x\arctan x$的凹凸性，按同济教材的定义，曲线在______。`,
      ans: String.raw`整个实数轴上为凹，$y''=2/(1+x^2)^2>0$。`,
      exp: String.raw`积求导得$y'=\arctan x+x/(1+x^2)$。第二次求导，两项通分后分子是$(1+x^2)+(1-x^2)=2$。若漏掉最前面的$x$，就会算成反正切自身的凹凸性。`,
      rubric: []
    },
    {
      id: 'o-ch3-4-q10-s1',
      src: 'ch3-4-q10',
      point: ['第3章 微分中值定理与导数的应用', '函数图形与曲率'],
      type: 'choice',
      score: 2,
      q: String.raw`曲线$y=x^3-5x^2+3x+5$的拐点为（　）。`,
      opts: [String.raw`$(1,4)$`, String.raw`$(\frac53,\frac{20}{27})$`, String.raw`$(\frac53,0)$`, String.raw`$(3,-4)$`],
      ans: 'B',
      exp: String.raw`$y''=6x-10$在$x=5/3$处由负变正。拐点的纵坐标要把$5/3$代回原式，得到$20/27$。二阶导数为0并不要求函数值也为0。`,
      rubric: []
    },
    {
      id: 'o-ch3-4-q10-s2',
      src: 'ch3-4-q10',
      point: ['第3章 微分中值定理与导数的应用', '函数图形与曲率'],
      type: 'fill',
      auto: false,
      score: 2,
      q: String.raw`求下列函数图形的拐点及凹或凸的区间：
$y=x\mathrm{e}^{-x}$
______`,
      ans: String.raw`$(-\infty,2]$上凸，$[2,+\infty)$上凹，拐点为$(2,2/e^2)$。`,
      exp: String.raw`对$xe^{-x}$求导得$(1-x)e^{-x}$，再求导得$(x-2)e^{-x}$。指数恒正，因此1处只是切线水平，2处才改变弯曲方向。`,
      rubric: []
    },
    {
      id: 'o-ch3-4-q10-s3',
      src: 'ch3-4-q10',
      point: ['第3章 微分中值定理与导数的应用', '函数图形与曲率'],
      type: 'choice',
      score: 2,
      q: String.raw`曲线$y=(x+1)^4+e^x$有几个拐点（　）？`,
      opts: [String.raw`$0$`, String.raw`$1$`, String.raw`$2$`, String.raw`$3$`],
      ans: 'A',
      exp: String.raw`二阶导数为$12(x+1)^2+e^x$。即使在$x=-1$处平方项为零，指数项也为正。整条曲线向上弯，没有拐点。`,
      rubric: []
    },
    {
      id: 'o-ch3-4-q10-s4',
      src: 'ch3-4-q10',
      point: ['第3章 微分中值定理与导数的应用', '函数图形与曲率'],
      type: 'fill',
      auto: false,
      score: 2,
      q: String.raw`求下列函数图形的拐点及凹或凸的区间：
$y=\ln(x^2+1)$
______`,
      ans: String.raw`$[-1,1]$上凹，$(-\infty,-1]$和$[1,+\infty)$上凸。拐点为$(\pm1,\ln2)$。`,
      exp: String.raw`二阶导数是$2(1-x^2)/(1+x^2)^2$。分母不参与变号，分子在$-1$和1之间为正，外面为负。原函数为偶函数，所以两个拐点等高。`,
      rubric: []
    },
    {
      id: 'o-ch3-4-q10-s5',
      src: 'ch3-4-q10',
      point: ['第3章 微分中值定理与导数的应用', '函数图形与曲率'],
      type: 'choice',
      score: 2,
      q: String.raw`曲线$y=e^{\arctan x}$的拐点为（　）。`,
      opts: [String.raw`$(0,1)$`, String.raw`$(\frac12,e^{\arctan(1/2)})$`, String.raw`$(-\frac12,e^{-\arctan(1/2)})$`, String.raw`$(1,e^{\pi/4})$`],
      ans: 'B',
      exp: String.raw`一阶导数为$e^{\arctan x}/(1+x^2)$。再次求导可提出恒正的$e^{\arctan x}/(1+x^2)^2$，只剩$1-2x$决定符号。它在$1/2$处由正变负。`,
      rubric: []
    },
    {
      id: 'o-ch3-4-q10-s6',
      src: 'ch3-4-q10',
      point: ['第3章 微分中值定理与导数的应用', '函数图形与曲率'],
      type: 'fill',
      auto: false,
      score: 2,
      q: String.raw`求下列函数图形的拐点及凹或凸的区间：
$y=x^4(12\ln x-7)$
______`,
      ans: String.raw`$(0,1]$上凸，$[1,+\infty)$上凹，拐点为$(1,-7)$。`,
      exp: String.raw`先化成$y'=16x^3(3\ln x-1)$，再求导时常数部分抵消，得到$y''=144x^2\ln x$。只有$x=1$让它变号。0不在对数的定义域内。`,
      rubric: []
    },
    {
      id: 'o-ch3-4-q11-s1',
      src: 'ch3-4-q11',
      point: ['第3章 微分中值定理与导数的应用', '单调性、极值与最值'],
      type: 'choice',
      score: 3,
      q: String.raw`若$x,y>0$且$x\ne y$，$n>1$，则曲线$z=t^n$在$t=(x+y)/2$处的高度与连接两端点的弦中点相比（　）。`,
      opts: [String.raw`相等`, String.raw`更高`, String.raw`更低`, String.raw`取决于$n$是否为整数`],
      ans: 'C',
      exp: String.raw`$n(n-1)t^{n-2}>0$，说明图像严格向上弯。弦中点的高度为$(x^n+y^n)/2$，高于曲线在同一横坐标的高度$[(x+y)/2]^n$。$x\ne y$保证两端确实是不同点。`,
      rubric: []
    },
    {
      id: 'o-ch3-4-q11-s2',
      src: 'ch3-4-q11',
      point: ['第3章 微分中值定理与导数的应用', '单调性、极值与最值'],
      type: 'fill',
      auto: false,
      score: 3,
      q: String.raw`利用函数图形的凹凸性，证明下列不等式：
$\dfrac{\mathrm{e}^x+\mathrm{e}^y}{2}>\mathrm{e}^{\frac{x+y}{2}}\quad(x\neq y)$
______`,
      ans: String.raw`$f(t)=e^t$满足$f''(t)>0$，故连接$x,y$对应点的弦中点严格高于曲线，即$(e^x+e^y)/2>e^{(x+y)/2}$。`,
      exp: String.raw`比较的两边横坐标相同，都是$(x+y)/2$。一边是先求两个函数值再平均，落在弦上。另一边是先平均再代入指数函数，落在曲线上。`,
      rubric: []
    },
    {
      id: 'o-ch3-4-q11-s3',
      src: 'ch3-4-q11',
      point: ['第3章 微分中值定理与导数的应用', '单调性、极值与最值'],
      type: 'choice',
      score: 3,
      q: String.raw`要用曲线和弦中点的高低证明$x\ln x+y\ln y>(x+y)\ln\frac{x+y}2$（$x,y>0$且不相等），应直接选哪一个函数（　）？`,
      opts: [String.raw`$\ln t$`, String.raw`$t\ln t$`, String.raw`$t^2\ln t$`, String.raw`$\frac{\ln t}t$`],
      ans: 'B',
      exp: String.raw`把原式除以2，左边是$x\ln x$和$y\ln y$的平均，右边是$m\ln m$，其中$m=(x+y)/2$。这就确定了$f(t)=t\ln t$，而$f''(t)=1/t>0$保证弦中点更高。`,
      rubric: []
    },
    {
      id: 'o-ch3-4-q16',
      src: 'ch3-4-q16',
      point: ['第3章 微分中值定理与导数的应用', '函数图形与曲率'],
      type: 'tf',
      score: 2,
      q: String.raw`判断：若 $f(x)$ 在 $x_0$ 某邻域内三阶连续可导，$f''(x_0)=0$ 且 $f'''(x_0)\ne0$，则 $(x_0,f(x_0))$ 是曲线的拐点。`,
      ans: true,
      exp: String.raw`当$h\to0$时，$f''(x_0+h)/h\to f'''(x_0)\ne0$。商在零点附近同号，因此$f''(x_0+h)$随$h$变号。两侧弯曲方向不同，正是拐点。若只有二阶导数为零，$x^4$在0处就是反例。`,
      rubric: []
    }
  ]
};
