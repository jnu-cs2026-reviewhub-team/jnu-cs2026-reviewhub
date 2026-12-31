/* 高等数学（上）第1章 习题 1-3 函数的极限（12题）。 */
export default {
  id: 'ch1-3',
  name: '习题 1-3 函数的极限',
  questions: [
    {
      id: 'ch1-3-q1',
      point: ['第1章 函数与极限', '极限运算与重要极限'],
      type: 'calc',
      score: 6,
      fig: 'assets/img/fig1-26.png',
      q: String.raw`对图1-26 所示的函数 $f(x)$，求下列极限，如极限不存在，说明理由。
(1) $\lim\limits_{x\to-2}f(x)$；
(2) $\lim\limits_{x\to-1}f(x)$；
(3) $\lim\limits_{x\to0}f(x)$。`,
      ans: String.raw`(1) 当 $x$ 从两侧趋于 $-2$ 时，函数图形都趋近于点 $(-2,0)$，所以 $\lim\limits_{x\to-2}f(x)=0$。
(2) 当 $x$ 从两侧趋于 $-1$ 时，函数图形都趋近于点 $(-1,-1)$，所以 $\lim\limits_{x\to-1}f(x)=-1$。
(3) 当 $x\to0^-$ 时 $f(x)\to-1$，当 $x\to0^+$ 时 $f(x)\to1$，左右极限不相等，所以 $\lim\limits_{x\to0}f(x)$ 不存在。`,
      exp: String.raw`沿图像从左右两侧各走一次，记下快到目标点时的高度。空心点可能恰好给出极限，实心点只说明这一点取什么值。`,
      rubric: [
        {text: String.raw`(1) 极限为 $0$，2分`, score: 2},
        {text: String.raw`(2) 极限为 $-1$，2分`, score: 2},
        {text: String.raw`(3) 判断不存在并指出左右极限不等（$-1$ 与 $1$），2分`, score: 2}
      ]
    },
    {
      id: 'ch1-3-q2',
      point: ['第1章 函数与极限', '函数极限与无穷小'],
      type: 'calc',
      score: 6,
      fig: 'assets/img/fig1-27.png',
      q: String.raw`对图1-27 所示的函数 $f(x)$，下列陈述中哪些是对的，哪些是错的？
(1) $\lim\limits_{x\to0}f(x)$ 不存在；
(2) $\lim\limits_{x\to0}f(x)=0$；
(3) $\lim\limits_{x\to0}f(x)=1$；
(4) $\lim\limits_{x\to1}f(x)=0$；
(5) $\lim\limits_{x\to1}f(x)$ 不存在；
(6) 对每个 $x_0\in(-1,1)$，$\lim\limits_{x\to x_0}f(x)$ 存在。`,
      ans: String.raw`(1)错，(2)对，(3)错。图上$(0,1)$的实心点给出$f(0)=1$，但原点左右两段斜线都朝$(0,0)$靠近，所以极限是0。
(4)错，(5)对。从1左侧沿下降的线段走到空心点$(1,-1)$，从右侧沿上升的线段走到$(1,0)$。两个高度不等，双侧极限不存在。
(6)对。开区间$(-1,1)$不包含刚才的跳点1。区间内除0外都在线段内部，0处的极限也已验证存在。`,
      exp: String.raw`在纸上列三栏，分别放左极限、右极限和函数值。图中0和1都标有实心点，但它们旁边的两段线接法不一样。`,
      rubric: [
        {text: String.raw`(1)(3) 判断错误并说明极限为 $0$，每问1分`, score: 2},
        {text: String.raw`(2) 判断正确，1分`, score: 1},
        {text: String.raw`(4) 判断错误并指出左右极限不等，1分`, score: 1},
        {text: String.raw`(5) 判断正确，1分`, score: 1},
        {text: String.raw`(6) 判断正确，1分`, score: 1}
      ]
    },
    {
      id: 'ch1-3-q3',
      point: ['第1章 函数与极限', '函数极限与无穷小'],
      type: 'calc',
      score: 8,
      fig: 'assets/img/fig1-28.png',
      q: String.raw`图1-28中，$1<x<2$的图像与横轴重合，$x<-1$或$x>2$时函数无定义。按双侧极限判断，下列陈述中哪些是对的，哪些是错的？
(1) $\lim\limits_{x\to-1^+}f(x)=1$；
(2) $\lim\limits_{x\to-1^-}f(x)$ 不存在；
(3) $\lim\limits_{x\to0}f(x)=0$；
(4) $\lim\limits_{x\to0}f(x)=1$；
(5) $\lim\limits_{x\to1^-}f(x)=1$；
(6) $\lim\limits_{x\to1^+}f(x)=0$；
(7) $\lim\limits_{x\to2^-}f(x)=0$；
(8) $\lim\limits_{x\to2}f(x)=0$。`,
      ans: String.raw`(1)(2)都对。沿弧线从右靠近$-1$，高度趋于1。左边没有定义域里的点，不能从左逼近。
(3)对，(4)错。弧线的两支都靠近原点，虽有$f(0)=1$，极限仍为0。
(5)(6)都对。靠近1时，左边沿弧线趋于1，右边沿横轴趋于0。
(7)对，(8)错。靠近2的左侧可以沿横轴前进，左极限为0。2的右边没有图像，按本题要求不能得到双侧极限。`,
      exp: String.raw`弧线右端下面还有一段与横轴重合的图像。先看箭头要求从哪一侧靠近，再看那一侧有没有可用的点。`,
      rubric: [
        {text: String.raw`(1)(2)(3)(5)(6)(7) 判断正确，每问1分`, score: 6},
        {text: String.raw`(4) 判断错误并说明极限为 $0$，1分`, score: 1},
        {text: String.raw`(8) 判断错误并说明右极限不存在，1分`, score: 1}
      ]
    },
    {
      id: 'ch1-3-q4',
      point: ['第1章 函数与极限', '极限运算与重要极限'],
      type: 'calc',
      score: 5,
      q: String.raw`求 $f(x)=\dfrac{x}{x}$，$\varphi(x)=\dfrac{|x|}{x}$ 当 $x\to0$ 时的左、右极限，并说明它们在 $x\to0$ 时的极限是否存在。`,
      ans: String.raw`对 $f(x)$：当 $x\ne0$ 时 $f(x)=1$，所以
$$\lim_{x\to0^+}f(x)=1,\quad \lim_{x\to0^-}f(x)=1.$$
左右极限存在且相等，故 $\lim\limits_{x\to0}f(x)=1$。
对 $\varphi(x)$：当 $x>0$ 时 $\varphi(x)=\dfrac{x}{x}=1$；当 $x<0$ 时 $\varphi(x)=\dfrac{-x}{x}=-1$，所以
$$\lim_{x\to0^+}\varphi(x)=1,\quad \lim_{x\to0^-}\varphi(x)=-1.$$
左右极限不相等，故 $\lim\limits_{x\to0}\varphi(x)$ 不存在。`,
      exp: String.raw`在0附近先把$x$分成正负两段。$x/x$两边都可以直接约，$|x|/x$得先判断分子等于$x$还是$-x$。`,
      rubric: [
        {text: String.raw`$f(x)$ 左右极限均为 $1$，1分`, score: 1},
        {text: String.raw`说明 $f(x)$ 极限存在且为 $1$，1分`, score: 1},
        {text: String.raw`$\varphi(x)$ 右极限 $1$、左极限 $-1$，2分`, score: 2},
        {text: String.raw`说明 $\varphi(x)$ 极限不存在，1分`, score: 1}
      ]
    },
    {
      id: 'ch1-3-q5',
      point: ['第1章 函数与极限', '函数极限与无穷小'],
      type: 'calc',
      score: 8,
      q: String.raw`*5. 根据函数极限的定义证明：
(1) $\lim\limits_{x\to3}(3x-1)=8$；
(2) $\lim\limits_{x\to2}(5x+2)=12$；
(3) $\lim\limits_{x\to-2}\dfrac{x^2-4}{x+2}=-4$；
(4) $\lim\limits_{x\to-\frac{1}{2}}\dfrac{1-4x^2}{2x+1}=2$。`,
      ans: String.raw`任给$\varepsilon>0$。若误差恰为$k|x-x_0|$，只要让$0<|x-x_0|<\varepsilon/k$，它就会小于$\varepsilon$。逐个找出这个倍数。
(1)$|(3x-1)-8|=3|x-3|$，取$\delta=\varepsilon/3$。
(2)$|(5x+2)-12|=5|x-2|$，取$\delta=\varepsilon/5$。
(3)$x\ne-2$时，$(x^2-4)/(x+2)=x-2$。它与$-4$的距离为$|x+2|$，取$\delta=\varepsilon$。
(4)$x\ne-1/2$时，约掉$1+2x$剩下$1-2x$。它与2的距离为$2|x+1/2|$，取$\delta=\varepsilon/2$。
四个选择都只依赖给定误差，对去心邻域内每个$x$同时成立。`,
      exp: String.raw`先算输出误差，设法把它写成$k|x-x_0|$。后两问约分需要分母非零，恰好可以用极限定义中那个容易忽略的$0<|x-x_0|$。`,
      rubric: [
        {text: String.raw`(1) 化简出 $3|x-3|$ 并取 $\delta=\varepsilon/3$，2分`, score: 2},
        {text: String.raw`(2) 化简出 $5|x-2|$ 并取 $\delta=\varepsilon/5$，2分`, score: 2},
        {text: String.raw`(3) 约分得到 $|x+2|$ 并取 $\delta=\varepsilon$，2分`, score: 2},
        {text: String.raw`(4) 约分得到 $2\left|x+\dfrac{1}{2}\right|$ 并取 $\delta=\varepsilon/2$，2分`, score: 2}
      ]
    },
    {
      id: 'ch1-3-q6',
      point: ['第1章 函数与极限', '函数极限与无穷小'],
      type: 'calc',
      score: 4,
      q: String.raw`*6. 根据函数极限的定义证明：
(1) $\lim\limits_{x\to\infty}\dfrac{1+x^3}{2x^3}=\dfrac{1}{2}$；
(2) $\lim\limits_{x\to+\infty}\dfrac{\sin x}{\sqrt{x}}=0$。`,
      ans: String.raw`(1) 因为
$$\left|\frac{1+x^3}{2x^3}-\frac{1}{2}\right|=\frac{1}{2|x|^3},$$
对任意 $\varepsilon>0$，要使 $\dfrac{1}{2|x|^3}<\varepsilon$，只要 $|x|>\dfrac{1}{\sqrt[3]{2\varepsilon}}$。取 $X=\dfrac{1}{\sqrt[3]{2\varepsilon}}$，当 $|x|>X$ 时不等式成立，故极限为 $\dfrac{1}{2}$。
(2) 因为
$$\left|\frac{\sin x}{\sqrt{x}}-0\right|\le\frac{1}{\sqrt{x}},$$
对任意 $\varepsilon>0$，要使 $\dfrac{1}{\sqrt{x}}<\varepsilon$，只要 $x>\dfrac{1}{\varepsilon^2}$。取 $X=\dfrac{1}{\varepsilon^2}$，当 $x>X$ 时不等式成立，故极限为 $0$。`,
      exp: String.raw`第(1)问减去$1/2$就只剩倒数。第(2)问不必追踪正弦的摆动，先替换成绝对值的上界。注意$x\to\infty$管两端，$x\to+\infty$只管右端。`,
      rubric: [
        {text: String.raw`(1) 化简出 $\dfrac{1}{2|x|^3}$ 并取 $X=\dfrac{1}{\sqrt[3]{2\varepsilon}}$，2分`, score: 2},
        {text: String.raw`(2) 放大为 $\dfrac{1}{\sqrt{x}}$ 并取 $X=\dfrac{1}{\varepsilon^2}$，2分`, score: 2}
      ]
    },
    {
      id: 'ch1-3-q7',
      point: ['第1章 函数与极限', '函数极限与无穷小'],
      type: 'calc',
      score: 4,
      q: String.raw`*7. 当 $x\to2$ 时，$y=x^2\to4$。问 $\delta$ 等于多少，使当 $|x-2|<\delta$ 时，$|y-4|<0.001$？`,
      ans: String.raw`要让$|x-2||x+2|<0.001$，难处是两个因子都随$x$变。先规定$|x-2|<1$，这样$1<x<3$，从而$|x+2|<5$。
再要求$|x-2|<0.001/5=0.0002$。这个条件已经比第一步更严，所以取$\delta=0.0002$即可，连$x=2$时误差也是0。题目只要求给出一种取法。`,
      exp: String.raw`$|x^2-4|=|x-2||x+2|$。你能直接控制第一项。能否先给$x$划个稍大的范围，换来第二项的固定上界？`,
      rubric: [
        {text: String.raw`把平方差转换为可由$|x-2|$控制的量`, score: 2},
        {text: String.raw`给出可用的正半径并验证误差严格小于0.001`, score: 2}
      ]
    },
    {
      id: 'ch1-3-q8',
      point: ['第1章 函数与极限', '函数极限与无穷小'],
      type: 'calc',
      score: 4,
      q: String.raw`*8. 当 $x\to\infty$ 时，$y=\dfrac{x^2-1}{x^2+3}\to1$。问 $X$ 等于多少，使当 $|x|>X$ 时，$|y-1|<0.01$？`,
      ans: String.raw`$$|y-1|=\frac4{x^2+3}<0.01\iff x^2>397.$$因此$X=\sqrt{397}$已经够用。若想取整数，$19^2<397<20^2$，选$X=20$也能保证当$|x|>X$时误差小于$0.01$。`,
      exp: String.raw`先把比值减去1，分子里的$x^2$会抵消。若只想得到一个好记的整数门槛，可以把分母里的正数3去掉，看看误差被放大到多少。`,
      rubric: [
        {text: String.raw`把误差化为$4/(x^2+3)$`, score: 2},
        {text: String.raw`解出门槛或给出一个足够大的$X$并验证`, score: 2}
      ]
    },
    {
      id: 'ch1-3-q9',
      point: ['第1章 函数与极限', '函数'],
      type: 'calc',
      score: 3,
      q: String.raw`*9. 证明函数 $f(x)=|x|$ 当 $x\to0$ 时极限为零。`,
      ans: String.raw`因为 $\big||x|-0\big|=|x|=|x-0|$，对任意 $\varepsilon>0$，取 $\delta=\varepsilon$，当 $0<|x-0|<\delta$ 时
$$\big||x|-0\big|=|x|<\varepsilon,$$
所以 $\lim\limits_{x\to0}|x|=0$。`,
      exp: String.raw`把“函数值到0的距离”和“自变量到0的距离”都写出来。两者如果相同，输入误差就不用缩小。`,
      rubric: [
        {text: String.raw`写出 $\big||x|-0\big|=|x-0|$，1分`, score: 1},
        {text: String.raw`取 $\delta=\varepsilon$ 并完成论证，2分`, score: 2}
      ]
    },
    {
      id: 'ch1-3-q10',
      point: ['第1章 函数与极限', '函数极限与无穷小'],
      type: 'calc',
      score: 4,
      q: String.raw`*10. 证明：若 $x\to+\infty$ 及 $x\to-\infty$ 时，函数 $f(x)$ 的极限都存在且都等于 $A$，则 $\lim\limits_{x\to\infty}f(x)=A$。`,
      ans: String.raw`对任意 $\varepsilon>0$，由 $\lim\limits_{x\to+\infty}f(x)=A$，存在 $X_1>0$，当 $x>X_1$ 时 $|f(x)-A|<\varepsilon$；由 $\lim\limits_{x\to-\infty}f(x)=A$，存在 $X_2>0$，当 $x<-X_2$ 时 $|f(x)-A|<\varepsilon$。
取 $X=\max\{X_1,X_2\}$，当 $|x|>X$ 时，或者 $x>X\ge X_1$，或者 $x<-X\le-X_2$，两种情形都有 $|f(x)-A|<\varepsilon$。所以 $\lim\limits_{x\to\infty}f(x)=A$。`,
      exp: String.raw`在数轴两头各画一条界线。要用同一个$X$把两边同时管住，想想$[-X,X]$应该盖住其中哪两点。`,
      rubric: [
        {text: String.raw`分别写出 $x\to+\infty$ 与 $x\to-\infty$ 的极限条件，2分`, score: 2},
        {text: String.raw`取 $X=\max\{X_1,X_2\}$ 并分两种情况说明，2分`, score: 2}
      ]
    },
    {
      id: 'ch1-3-q11',
      point: ['第1章 函数与极限', '极限运算与重要极限'],
      type: 'calc',
      score: 6,
      q: String.raw`*11. 根据函数极限的定义证明：函数 $f(x)$ 当 $x\to x_0$ 时极限存在的充分必要条件是左极限、右极限各自存在并且相等。`,
      ans: String.raw`必要性：设 $\lim\limits_{x\to x_0}f(x)=A$，则对任意 $\varepsilon>0$，存在 $\delta>0$，当 $0<|x-x_0|<\delta$ 时 $|f(x)-A|<\varepsilon$。特别地，当 $0<x-x_0<\delta$ 时也有 $|f(x)-A|<\varepsilon$，所以 $\lim\limits_{x\to x_0^+}f(x)=A$；当 $-\delta<x-x_0<0$ 时也有 $|f(x)-A|<\varepsilon$，所以 $\lim\limits_{x\to x_0^-}f(x)=A$。
充分性：设 $\lim\limits_{x\to x_0^+}f(x)=\lim\limits_{x\to x_0^-}f(x)=A$。对任意 $\varepsilon>0$，存在 $\delta_1>0$，当 $0<x-x_0<\delta_1$ 时 $|f(x)-A|<\varepsilon$；存在 $\delta_2>0$，当 $-\delta_2<x-x_0<0$ 时 $|f(x)-A|<\varepsilon$。取 $\delta=\min\{\delta_1,\delta_2\}$，当 $0<|x-x_0|<\delta$ 时，$x$ 落在 $x_0$ 的右侧或左侧，都有 $|f(x)-A|<\varepsilon$，所以 $\lim\limits_{x\to x_0}f(x)=A$。`,
      exp: String.raw`从双侧到单侧，只需缩小考察范围。反过来，左右各给了一个允许靠近的半径，要拼成对称邻域，哪边会先限制你？`,
      rubric: [
        {text: String.raw`必要性：由极限定义分别推出左、右极限为 $A$，3分`, score: 3},
        {text: String.raw`充分性：取 $\delta=\min\{\delta_1,\delta_2\}$ 并说明两侧同时成立，3分`, score: 3}
      ]
    },
    {
      id: 'ch1-3-q12',
      point: ['第1章 函数与极限', '函数极限与无穷小'],
      type: 'calc',
      score: 5,
      q: String.raw`*12. 试给出 $x\to\infty$ 时函数极限的局部有界性的定理，并加以证明。`,
      ans: String.raw`若$\lim_{x\to\infty}f(x)=A$为有限数，则存在$X,M>0$，当$|x|>X$时$|f(x)|\le M$。
证明时只需用一次极限定义。取$\varepsilon=1$，就存在$X>0$，使$|x|>X$时有$|f(x)-A|<1$。于是$$|f(x)|\le|f(x)-A|+|A|<1+|A|.$$取$M=1+|A|$即可。这里没有限制中间那段$[-X,X]$上的函数值，所以结论是局部有界。`,
      exp: String.raw`有界只要求找到一条固定宽度的带子。既然极限定义允许你任选误差，不妨选一个最方便的常数，看看带子离0最远有多远。`,
      rubric: [
        {text: String.raw`正确叙述定理（$M>0$、$X>0$ 及 $|x|>X$ 时 $|f(x)|\le M$），2分`, score: 2},
        {text: String.raw`取 $\varepsilon=1$ 得到 $|f(x)-A|<1$，1分`, score: 1},
        {text: String.raw`用三角不等式取 $M=|A|+1$ 完成证明，2分`, score: 2}
      ]
    }
  ]
};
