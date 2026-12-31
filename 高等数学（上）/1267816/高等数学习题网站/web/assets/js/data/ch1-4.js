/* 高等数学（上）第1章 习题 1-4 无穷小与无穷大（8题）。 */
export default {
  id: 'ch1-4',
  name: '习题 1-4 无穷小与无穷大',
  questions: [
    {
      id: 'ch1-4-q1',
      point: ['第1章 函数与极限', '函数极限与无穷小'],
      type: 'calc',
      score: 4,
      q: String.raw`*1. 两个无穷小的商是否一定是无穷小？举例说明之。`,
      ans: String.raw`不一定。例如当 $x\to0$ 时，$\alpha(x)=2x$ 与 $\beta(x)=3x$ 都是无穷小，但
$$\frac{\alpha(x)}{\beta(x)}=\frac{2}{3},$$
它的极限是 $\dfrac{2}{3}\ne0$，不是无穷小。`,
      exp: String.raw`选两个消失得一样快的量，例如同一个非零的$x$。约分以后，还剩下会趋于0的因子吗？`,
      rubric: [
        {text: String.raw`判断“不一定”，1分`, score: 1},
        {text: String.raw`举出两个同阶无穷小之商为常数的例子，2分`, score: 2},
        {text: String.raw`说明该商不是无穷小，1分`, score: 1}
      ]
    },
    {
      id: 'ch1-4-q2',
      point: ['第1章 函数与极限', '函数极限与无穷小'],
      type: 'calc',
      score: 4,
      q: String.raw`*2. 根据定义证明：
(1) $y=\dfrac{x^2-9}{x+3}$ 为当 $x\to3$ 时的无穷小；
(2) $y=x\sin\dfrac{1}{x}$ 为当 $x\to0$ 时的无穷小。`,
      ans: String.raw`(1) 当 $x\ne-3$ 时，$\left|\dfrac{x^2-9}{x+3}\right|=|x-3|$。对任意 $\varepsilon>0$，取 $\delta=\varepsilon$，当 $0<|x-3|<\delta$ 时 $\left|\dfrac{x^2-9}{x+3}\right|<\varepsilon$，所以它是 $x\to3$ 时的无穷小。
(2) 因为 $\left|x\sin\dfrac{1}{x}\right|\le|x|$，对任意 $\varepsilon>0$，取 $\delta=\varepsilon$，当 $0<|x|<\delta$ 时 $\left|x\sin\dfrac{1}{x}\right|<\varepsilon$，所以它是 $x\to0$ 时的无穷小。`,
      exp: String.raw`这两问都要把函数的绝对值压到$\varepsilon$以内。第一问用平方差直接得到距离，第二问舍去绝对值不超过1的振荡因子。`,
      rubric: [
        {text: String.raw`(1) 化简为 $|x-3|$ 并取 $\delta=\varepsilon$，2分`, score: 2},
        {text: String.raw`(2) 用 $\left|\sin\dfrac{1}{x}\right|\le1$ 放大并取 $\delta=\varepsilon$，2分`, score: 2}
      ]
    },
    {
      id: 'ch1-4-q3',
      point: ['第1章 函数与极限', '函数极限与无穷小'],
      type: 'calc',
      score: 4,
      q: String.raw`*3. 根据定义证明：函数 $y=\dfrac{1+2x}{x}$ 为当 $x\to0$ 时的无穷大。问 $x$ 应满足什么条件，能使 $|y|>10^4$？`,
      ans: String.raw`把式子拆成$y=1/x+2$。常数2可能与$1/x$异号，最坏也只能抵消2，所以$$|y|\ge\frac1{|x|}-2.$$给定$M>0$，只要$0<|x|<1/(M+2)$，右边就大于$M$。这证明$|y|\to+\infty$，左右两侧的符号相反。
取$M=10^4$得到够用的对称范围$0<|x|<1/10002$。若要全部解，分正负两侧解$1/x+2>10000$或$1/x+2<-10000$，得$-1/10002<x<0$或$0<x<1/9998$。`,
      exp: String.raw`无穷小要找上界，无穷大要找下界。把$y$拆成$1/x+2$，想一想加2最多会让绝对值缩小多少。`,
      rubric: [
        {text: String.raw`估计下界并为任意$M$给出有效邻域`, score: 2},
        {text: String.raw`写出保证超过一万的条件，或分别解出正负两侧的范围`, score: 2}
      ]
    },
    {
      id: 'ch1-4-q4',
      point: ['第1章 函数与极限', '极限运算与重要极限'],
      type: 'calc',
      score: 4,
      q: String.raw`4. 求下列极限并说明理由：
(1) $\lim\limits_{x\to\infty}\dfrac{2x+1}{x}$；
(2) $\lim\limits_{x\to0}\dfrac{1-x^2}{1-x}$。`,
      ans: String.raw`(1) $\lim\limits_{x\to\infty}\dfrac{2x+1}{x}=\lim\limits_{x\to\infty}\left(2+\dfrac{1}{x}\right)=2$。理由：$\dfrac{1}{x}$ 是 $x\to\infty$ 时的无穷小，常数 $2$ 与无穷小之和的极限为 $2$。
(2) 当 $x\ne1$ 时 $\dfrac{1-x^2}{1-x}=1+x$，所以 $\lim\limits_{x\to0}\dfrac{1-x^2}{1-x}=\lim\limits_{x\to0}(1+x)=1$。理由：多项式函数在 $x=0$ 处连续（直接代入）。`,
      exp: String.raw`把式子写成“常数加一个会消失的量”。第(1)问分开除以$x$，第(2)问先找平方差，或看看分母能不能直接代入。`,
      rubric: [
        {text: String.raw`(1) 极限为 $2$ 并说明 $1/x$ 为无穷小，2分`, score: 2},
        {text: String.raw`(2) 约分得 $1+x$，极限为 $1$ 并说明理由，2分`, score: 2}
      ]
    },
    {
      id: 'ch1-4-q5',
      point: ['第1章 函数与极限', '函数极限与无穷小'],
      type: 'calc',
      score: 8,
      q: String.raw`*5. 根据函数极限或无穷大定义，填写下表：行依次为 $x\to x_0$、$x\to x_0^+$、$x\to x_0^-$、$x\to\infty$、$x\to+\infty$、$x\to-\infty$，列依次为 $f(x)\to A$、$f(x)\to\infty$、$f(x)\to+\infty$、$f(x)\to-\infty$，共 6 行 4 列 24 格。`,
      ans: String.raw`24格共用同一句式。对任意给定的列参数，存在正的行参数，使得每个满足行条件的$x$都满足列结论。
四列的目标分别为
$A$列给$\varepsilon>0$，要求$|f(x)-A|<\varepsilon$。
$\infty$列给$M>0$，要求$|f(x)|>M$。
$+\infty$列给$M>0$，要求$f(x)>M$。
$-\infty$列给$M>0$，要求$f(x)<-M$。
前三行选$\delta>0$，双侧、右侧、左侧的条件依次为$0<|x-x_0|<\delta$、$0<x-x_0<\delta$、$-\delta<x-x_0<0$。
后三行选$X>0$，两端、正端、负端的条件依次为$|x|>X$、$x>X$、$x<-X$。
例如左侧趋于正无穷，任给$M>0$，存在$\delta>0$，只要$-\delta<x-x_0<0$便有$f(x)>M$。负端趋于$A$时，任给$\varepsilon>0$，存在$X>0$，只要$x<-X$便有$|f(x)-A|<\varepsilon$。`,
      exp: String.raw`把每一格拆成四句。先给输出的目标，再选输入的范围，然后写“只要……就……”。先试着写$x\to x_0^-$且$f(x)\to+\infty$这一格。`,
      rubric: [
        {text: String.raw`$x\to x_0$、$x\to x_0^+$、$x\to x_0^-$ 三行的自变量条件正确，3分（每行1分）`, score: 3},
        {text: String.raw`$x\to\infty$、$x\to+\infty$、$x\to-\infty$ 三行的自变量条件正确，3分（每行1分）`, score: 3},
        {text: String.raw`四种函数趋势对应的结论不等式正确，2分`, score: 2}
      ]
    },
    {
      id: 'ch1-4-q6',
      point: ['第1章 函数与极限', '函数极限与无穷小'],
      type: 'calc',
      score: 4,
      q: String.raw`*6. 函数 $y=x\cos x$ 在 $(-\infty,+\infty)$ 内是否有界？这个函数是否为 $x\to+\infty$ 时的无穷大？为什么？`,
      ans: String.raw`无界。对任意 $M>0$，取 $x_0=2k\pi$ 充分大，则 $\cos x_0=1$，$y(x_0)=2k\pi>M$，所以 $y=x\cos x$ 在 $(-\infty,+\infty)$ 内无界。
不是 $x\to+\infty$ 时的无穷大。对任意 $M>0$ 和任意 $X>0$，取 $x_0=2k\pi+\dfrac{\pi}{2}>X$，则 $\cos x_0=0$，$y(x_0)=0<M$，不满足无穷大的定义。`,
      exp: String.raw`无界只要能找到越来越高的峰。要成为无穷大，走得足够远以后就再也不能落回0。分别让$\cos x$等于1和0试试。`,
      rubric: [
        {text: String.raw`判断无界，并用 $x=2k\pi$ 说明，2分`, score: 2},
        {text: String.raw`判断不是无穷大，并用 $x=2k\pi+\dfrac{\pi}{2}$ 说明，2分`, score: 2}
      ]
    },
    {
      id: 'ch1-4-q7',
      point: ['第1章 函数与极限', '函数极限与无穷小'],
      type: 'calc',
      score: 4,
      q: String.raw`*7. 证明：函数 $y=\dfrac{1}{x}\sin\dfrac{1}{x}$ 在区间 $(0,1]$ 内无界，但这个函数不是 $x\to0^+$ 时的无穷大。`,
      ans: String.raw`无界：对任意 $M>0$，取 $x_k=\dfrac{1}{2k\pi+\dfrac{\pi}{2}}\in(0,1]$（$k$ 充分大），则
$$y(x_k)=\left(2k\pi+\frac{\pi}{2}\right)\sin\frac{\pi}{2}=2k\pi+\frac{\pi}{2},$$
当 $k$ 充分大时 $y(x_k)>M$，所以函数在 $(0,1]$ 内无界。
不是 $x\to0^+$ 时的无穷大：对任意 $M>0$ 和任意 $\delta>0$，取 $x_k=\dfrac{1}{2k\pi}$，当 $k$ 充分大时 $0<x_k<\delta$，但
$$y(x_k)=2k\pi\sin2k\pi=0<M,$$
所以不满足无穷大的定义。`,
      exp: String.raw`令$t=1/x$，原式就变成$t\sin t$，而$t$向正无穷走。选两列角度，一列让正弦取满1，另一列让正弦恒为0，再换回$x$。`,
      rubric: [
        {text: String.raw`取 $x_k=\dfrac{1}{2k\pi+\pi/2}$ 证明无界，2分`, score: 2},
        {text: String.raw`取 $x_k=\dfrac{1}{2k\pi}$ 证明不是无穷大，2分`, score: 2}
      ]
    },
    {
      id: 'ch1-4-q8',
      point: ['第1章 函数与极限', '函数极限与无穷小'],
      type: 'calc',
      score: 4,
      q: String.raw`*8. 求函数 $f(x)=\dfrac{4}{2-x^2}$ 的图形的渐近线。`,
      ans: String.raw`分子分母同除以$x^2$得到$\frac{4/x^2}{2/x^2-1}\to0$，所以两端的水平渐近线都是$y=0$。
分母在$x=\pm\sqrt2$为0，分子恒为4。由$|x|<\sqrt2$的一侧逼近时分母为正，函数值趋于$+\infty$。由外侧逼近时分母为负，函数值趋于$-\infty$。因此两条铅直渐近线为$x=\sqrt2$和$x=-\sqrt2$。`,
      exp: String.raw`先让$|x|$越来越大找水平线，再把分母为0的两个点圈出来。靠近这些点时，分子能不能把分母的零抵消？`,
      rubric: [
        {text: String.raw`求出水平渐近线 $y=0$，2分`, score: 2},
        {text: String.raw`求出两条铅直渐近线 $x=\pm\sqrt{2}$，2分`, score: 2}
      ]
    }
  ]
};
