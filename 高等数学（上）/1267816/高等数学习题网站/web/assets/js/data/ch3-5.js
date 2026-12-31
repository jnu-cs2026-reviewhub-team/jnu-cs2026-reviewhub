/* 高等数学第3章 习题3-5 函数的极值与最大值最小值。（18题）。 */
export default {
  id: 'ch3-5',
  name: '习题3-5 函数的极值与最大值最小值',
  questions: [
    {
      id: 'ch3-5-q1',
      point: ['第3章 微分中值定理与导数的应用', '单调性、极值与最值'],
      type: 'calc',
      score: 10,
      q: String.raw`求下列函数的极值：
(1) $y=2x^3-6x^2-18x+7$；
(2) $y=x-\ln(1+x)$；
(3) $y=-x^4+2x^2$；
(4) $y=x+\sqrt{1-x}$；
(5) $y=\dfrac{1+3x}{\sqrt{4+5x^2}}$；
(6) $y=\dfrac{3x^2+4x+4}{x^2+x+1}$；
(7) $y=\mathrm{e}^x\cos x$；
(8) $y=x^{\frac{1}{x}}$；
(9) $y=3-2(x+1)^{\frac{1}{3}}$；
(10) $y=x+\tan x$.`,
      ans: String.raw`(1)$y'=6(x+1)(x-3)$，符号依次为正、负、正。极大值$y(-1)=17$，极小值$y(3)=-47$。
(2)$x>-1$，$y'=x/(1+x)$在0处由负变正，极小值为0。
(3)$y'=4x(1-x^2)$，符号依次为正、负、正、负。$x=\pm1$处极大值均为1，$x=0$处极小值为0。
(4)定义域为$x\le1$，内部$x<1$时$y'=1-1/(2\sqrt{1-x})$，在$x=3/4$由正变负，极大值为$5/4$。按教材的内点定义，端点1不列为极值点。
(5)$y'=(12-5x)/(4+5x^2)^{3/2}$。先增后减，在$x=12/5$处极大值为$\sqrt{205}/10$。
(6)$y'=-x(x+2)/(x^2+x+1)^2$。在$-2$处由减转增，极小值为$8/3$。在0处由增转减，极大值为4。
(7)$y'=e^x(\cos x-\sin x)$，驻点$x_k=\pi/4+k\pi$，$k\in\mathbb Z$。$y''(x_k)=-2e^{x_k}\sin x_k$，所以$k$为偶数时极大值为$e^{x_k}/\sqrt2$，为奇数时极小值为$-e^{x_k}/\sqrt2$。
(8)在$x>0$上取对数求导得$y'=x^{1/x-2}(1-\ln x)$。在$e$处由增转减，极大值为$e^{1/e}$。
(9)立方根严格递增，乘以$-2$后严格递减。$x=-1$虽然不可导，经过它仍一直下降，无极值。
(10)正切在$x=\pi/2+k\pi$处无定义。每一支都有$y'=1+\sec^2x>0$，故无极值。不能跨渐近线声称在整个实数轴上递增。`,
      exp: String.raw`先记下定义域，再把导数为0和导数不存在的点分开。(9)问的是极值，立方根在零点斜率虽不存在，增减方向变了吗？(10)检查正切的每一支。`,
      rubric: [
        {text: String.raw`(1)辨别两驻点的极值`, score: 1},
        {text: String.raw`(2)对数定义域内的极小值`, score: 1},
        {text: String.raw`(3)对称的两个极大点和一个极小点`, score: 1},
        {text: String.raw`(4)根式内部的驻点和极大值`, score: 1},
        {text: String.raw`(5)消去正分母后判断变号`, score: 1},
        {text: String.raw`(6)两个极值的类型和数值`, score: 1},
        {text: String.raw`(7)区分两组驻点`, score: 1},
        {text: String.raw`(8)对数求导后求极大值`, score: 1},
        {text: String.raw`(9)排除不可导点处的极值`, score: 1},
        {text: String.raw`(10)逐支检查正切的定义域`, score: 1}
      ]
    },
    {
      id: 'ch3-5-q2',
      point: ['第3章 微分中值定理与导数的应用', '单调性、极值与最值'],
      type: 'calc',
      score: 6,
      q: String.raw`试证明：如果函数 $y=ax^3+bx^2+cx+d$ 满足条件 $b^2-3ac<0$，那么这函数没有极值。`,
      ans: String.raw`$y'=3ax^2+2bx+c$. 由 $b^2-3ac<0$ 知 $a\neq0,c\neq0$，$y'$ 是二次三项式，
$$\Delta=(2b)^2-4(3a)\cdot c=4(b^2-3ac)<0.$$
当 $a>0$ 时，$y'$ 的图像开口向上，且在 $x$ 轴上方，故 $y'>0$，从而所给函数在 $(-\infty,+\infty)$ 内单调增加. 当 $a<0$ 时，$y'$ 的图像开口向下，且在 $x$ 轴下方，故 $y'<0$，从而所给函数在 $(-\infty,+\infty)$ 内单调减少. 因此，只要条件 $b^2-3ac<0$ 成立，所给函数在 $(-\infty,+\infty)$ 内单调，故函数在 $(-\infty,+\infty)$ 内无极值.`,
      exp: String.raw`三次多项式的导数是二次式。题设的$b^2-3ac$与这个二次式的判别式有什么关系？`,
      rubric: [
        {text: String.raw`求出导数及判别式`, score: 2},
        {text: String.raw`判断导数没有实根且始终同号`, score: 2},
        {text: String.raw`由严格单调排除极值`, score: 2}
      ]
    },
    {
      id: 'ch3-5-q3',
      point: ['第3章 微分中值定理与导数的应用', '单调性、极值与最值'],
      type: 'calc',
      score: 8,
      q: String.raw`试问 $a$ 为何值时，函数 $f(x)=a\sin x+\dfrac{1}{3}\sin 3x$ 在 $x=\dfrac{\pi}{3}$ 处取得极值？它是极大值还是极小值？并求此极值。`,
      ans: String.raw`$f'(x)=a\cos x+\cos 3x$，函数在 $x=\dfrac{\pi}{3}$ 处取得极值，则 $f'\left(\dfrac{\pi}{3}\right)=0$，即 $a\cos\dfrac{\pi}{3}+\cos\pi=0$，故 $a=2$.
又 $f''(x)=-2\sin x-3\sin 3x$，$f''\left(\dfrac{\pi}{3}\right)=-2\sin\dfrac{\pi}{3}-3\sin\pi=-\sqrt3<0$，因此
$f\left(\dfrac{\pi}{3}\right)=2\sin\dfrac{\pi}{3}+\dfrac{1}{3}\sin\pi=\sqrt3$ 为极大值.`,
      exp: String.raw`先由指定点的斜率为0反求参数，再检验那一点是峰、谷还是都不是。最后回到原函数算高度。`,
      rubric: [
        {text: String.raw`令$f'(\pi/3)=0$求出参数`, score: 3},
        {text: String.raw`验证二阶导数为负`, score: 3},
        {text: String.raw`给出极大值的数值`, score: 2}
      ]
    },
    {
      id: 'ch3-5-q4',
      point: ['第3章 微分中值定理与导数的应用', '单调性、极值与最值'],
      type: 'calc',
      score: 10,
      q: String.raw`设函数 $f(x)$ 在 $x_0$ 处有 $n$ 阶导数，且 $f'(x_0)=f''(x_0)=\cdots=f^{(n-1)}(x_0)=0,f^{(n)}(x_0)\neq0$，证明：
(1) 当 $n$ 为奇数时，$f(x)$ 在 $x_0$ 处不取得极值；
(2) 当 $n$ 为偶数时，$f(x)$ 在 $x_0$ 处取得极值，且当 $f^{(n)}(x_0)<0$ 时，$f(x_0)$ 为极大值，当 $f^{(n)}(x_0)>0$ 时，$f(x_0)$ 为极小值。`,
      ans: String.raw`令$h=x-x_0$，由佩亚诺余项公式，低阶项全部消失，得到$$f(x_0+h)-f(x_0)=h^n\left[\frac{f^{(n)}(x_0)}{n!}+o(1)\right].$$设方括号里的常数为$c\ne0$。只要$|h|$充分小，$|o(1)|<|c|/2$，因此括号与$c$同号。
(1)$n$为奇数时，$h^n$在两侧异号，函数值一侧高于$f(x_0)$、另一侧低于它，不取极值。
(2)$n$为偶数时，$h\ne0$就有$h^n>0$。若$c<0$，附近两侧函数值都较低，$f(x_0)$为极大值。若$c>0$，两侧都较高，$f(x_0)$为极小值。`,
      exp: String.raw`把增量按泰勒公式写出，提出$(x-x_0)^n$后，剩下的因子趋于一个非零常数。这样就能说明余项为什么不会改变符号。`,
      rubric: [
        {text: String.raw`展开并提出$h^n$`, score: 3},
        {text: String.raw`说明剩余因子在附近同号`, score: 2},
        {text: String.raw`奇数阶时两侧增量异号`, score: 2},
        {text: String.raw`偶数阶时由系数正负确定极值类型`, score: 3}
      ]
    },
    {
      id: 'ch3-5-q5',
      point: ['第3章 微分中值定理与导数的应用', '单调性、极值与最值'],
      type: 'calc',
      score: 8,
      q: String.raw`试利用习题 4 的结论，讨论函数 $f(x)=\mathrm{e}^x+\mathrm{e}^{-x}+2\cos x$ 的极值。`,
      ans: String.raw`函数为偶函数，先试$x=0$。$f'=e^x-e^{-x}-2\sin x$，$f''=e^x+e^{-x}-2\cos x$，故$f'(0)=f''(0)=0$。三阶导数在0处也为0，而$f^{(4)}=f$，所以$f^{(4)}(0)=4>0$。由首次非零导数的阶数判别法，$f(0)=4$为极小值。
有没有别的极值？$x\ne0$时$e^x+e^{-x}>2\ge2\cos x$，所以$f''>0$，$f'$严格递增，只有0这一个零点。故4也是全局最小值，无极大值。`,
      exp: String.raw`先找使$f'$为0的对称中心。若二阶导数也为0，继续找第一个非零导数。最后还要排除其他驻点。`,
      rubric: [
        {text: String.raw`验证零点前三阶导数为零`, score: 2},
        {text: String.raw`利用正的四阶导数判定极小值为4`, score: 3},
        {text: String.raw`检查其他驻点，排除其余极值`, score: 3}
      ]
    },
    {
      id: 'ch3-5-q6',
      point: ['第3章 微分中值定理与导数的应用', '单调性、极值与最值'],
      type: 'calc',
      score: 10,
      q: String.raw`求下列函数的最大值、最小值：
(1) $y=2x^3-3x^2,-1\leqslant x\leqslant4$；
(2) $y=x^4-8x^2+2,-1\leqslant x\leqslant3$；
(3) $y=x+\sqrt{1-x},-5\leqslant x\leqslant1$.`,
      ans: String.raw`(1)$y'=6x(x-1)$。依次在$-1,0,1,4$处取值$-5,0,-1,80$，故最大值为$y(4)=80$，最小值为$y(-1)=-5$。
(2)$y'=4x(x-2)(x+2)$。$-2$在区间外，只比较$-1,0,2,3$，函数值依次为$-5,2,-14,11$。最大值$y(3)=11$，最小值$y(2)=-14$。
(3)$y'=1-1/(2\sqrt{1-x})$，在内部只有$x=3/4$使导数为0。比较$y(-5)=\sqrt6-5$，$y(3/4)=5/4$，$y(1)=1$，最大值为$5/4$，最小值为$\sqrt6-5$。`,
      exp: String.raw`闭区间的最大、最小值要把端点也放进候选表。(2)有一个驻点落在区间外。(3)在右端虽然不可导，函数值仍须比较。`,
      rubric: [
        {text: String.raw`(1)比较两端点和两个驻点`, score: 3},
        {text: String.raw`(2)舍去区间外的根并比较四个值`, score: 3},
        {text: String.raw`(3)求出内部驻点并与两个端点比较`, score: 4}
      ]
    },
    {
      id: 'ch3-5-q7',
      point: ['第3章 微分中值定理与导数的应用', '单调性、极值与最值'],
      type: 'calc',
      score: 8,
      q: String.raw`问函数 $y=2x^3-6x^2-18x-7\ (1\leqslant x\leqslant4)$ 在何处取得最大值？并求出它的最大值。`,
      ans: String.raw`函数在 $[1,4]$ 上可导，且 $y'=6x^2-12x-18=6(x+1)(x-3)$.
令 $y'=0$，得驻点 $x_1=-1$（舍去），$x_2=3$. 比较 $y|_{x=1}=-29,y|_{x=3}=-61$，$y|_{x=4}=-47$，得函数在 $x=1$ 处取得最大值，且最大值为 $y|_{x=1}=-29$.`,
      exp: String.raw`区间内唯一的驻点如果恰是极小值点，最大值还能出现在哪里？`,
      rubric: [
        {text: String.raw`筛出区间内的驻点3`, score: 3},
        {text: String.raw`算出两个端点值并比较`, score: 3},
        {text: String.raw`写出取得最大值的位置和数值`, score: 2}
      ]
    },
    {
      id: 'ch3-5-q8',
      point: ['第3章 微分中值定理与导数的应用', '单调性、极值与最值'],
      type: 'calc',
      score: 6,
      q: String.raw`问函数 $y=x^2-\dfrac{54}{x}\ (x<0)$ 在何处取得最小值？`,
      ans: String.raw`在$x<0$上，$y'=2x+54/x^2=2(x^3+27)/x^2$。当$x<-3$时为负，$-3<x<0$时为正，所以先减后增，在$x=-3$处取得最小值$9+18=27$。`,
      exp: String.raw`把导数通分，分母在负半轴始终为正。只要看$x^3+27$什么时候变号，就能同时判定是不是全局最小值。`,
      rubric: [
        {text: String.raw`求导后找出负根`, score: 2},
        {text: String.raw`在整个负半轴检查单调性`, score: 2},
        {text: String.raw`写出最小值点`, score: 2}
      ]
    },
    {
      id: 'ch3-5-q9',
      point: ['第3章 微分中值定理与导数的应用', '单调性、极值与最值'],
      type: 'calc',
      score: 6,
      q: String.raw`问函数 $y=\dfrac{x}{x^2+1}\ (x\geqslant0)$ 在何处取得最大值？`,
      ans: String.raw`由$(x-1)^2\ge0$得$x^2+1\ge2x$，故$x/(x^2+1)\le1/2$。等号恰在$x=1$取得，所以最大值是$1/2$。
用导数也能看出这一点，$y'=(1-x^2)/(1+x^2)^2$，在正半轴上先正后负。`,
      exp: String.raw`分母$x^2+1$和$2x$只差一个完全平方。能直接找出上界和取等位置吗？`,
      rubric: [
        {text: String.raw`找出上界或单调区间`, score: 3},
        {text: String.raw`定位等号成立或导数变号的位置`, score: 2},
        {text: String.raw`给出最大值`, score: 1}
      ]
    },
    {
      id: 'ch3-5-q10',
      point: ['第3章 微分中值定理与导数的应用', '单调性、极值与最值'],
      type: 'calc',
      score: 8,
      q: String.raw`某车间靠墙壁要盖一间长方形小屋，现有存砖只够砌 $20\ \mathrm{m}$ 长的墙壁。问应围成怎样的长方形才能使这间小屋的面积最大？`,
      ans: String.raw`设垂直于墙的边长$x$米，另一条要新砌的边长$20-2x$米，$0<x<10$。面积$$S=x(20-2x)=50-2(x-5)^2.$$所以宽5米、沿墙长10米时，面积最大，为50平方米。用20米作为四边周长就会把已有墙壁重复算进去。`,
      exp: String.raw`靠墙的一边不消耗砖。若两条垂直于墙的边各长$x$，剩下的砖能砌出多长的第三边？`,
      rubric: [
        {text: String.raw`列出三边总长约束`, score: 3},
        {text: String.raw`化为一个变量并确定最大点`, score: 3},
        {text: String.raw`写出两边长度和方向`, score: 2}
      ]
    },
    {
      id: 'ch3-5-q11',
      point: ['第3章 微分中值定理与导数的应用', '单调性、极值与最值'],
      type: 'calc',
      score: 8,
      q: String.raw`要造一圆柱形油罐，体积为 $V$，问底半径 $r$ 和高 $h$ 各等于多少时，才能使表面积最小？这时底直径与高的比是多少？`,
      ans: String.raw`已知 $\pi r^2h=V$，即 $h=\dfrac{V}{\pi r^2}$. 圆柱形油罐的表面积
$$A=2\pi r^2+2\pi rh=2\pi r^2+2\pi r\cdot\frac{V}{\pi r^2}$$
$$=2\pi r^2+\frac{2V}{r},\quad r\in(0,+\infty).$$
$$A'=4\pi r-\frac{2V}{r^2},\quad A''=4\pi+\frac{4V}{r^3}.$$
令 $A'=0$，得 $r=\sqrt[3]{\dfrac{V}{2\pi}}$. 由 $A''|_{r=\sqrt[3]{\frac{V}{2\pi}}}=4\pi+8\pi=12\pi>0$，知 $r=\sqrt[3]{\dfrac{V}{2\pi}}$ 为极小值点，又驻点惟一，故极小值点就是最小值点. 此时 $h=\dfrac{V}{\pi r^2}=2\sqrt[3]{\dfrac{V}{2\pi}}=2r$，即 $2r:h=1:1$，所以当底半径为 $r=\sqrt[3]{\dfrac{V}{2\pi}}$ 和高 $h=2\sqrt[3]{\dfrac{V}{2\pi}}$ 时，才能使表面积最小. 这时底直径与高的比为 $1:1$.`,
      exp: String.raw`体积固定后，高可以用半径表示。表面积中两个底面随半径增大而变大，侧面反而变小，最省材料时导数为0。`,
      rubric: [
        {text: String.raw`用体积关系消去高度，计入两底面`, score: 3},
        {text: String.raw`求得并验证最小表面积对应的半径`, score: 3},
        {text: String.raw`算出高度并给出直径与高之比`, score: 2}
      ]
    },
    {
      id: 'ch3-5-q12',
      point: ['第3章 微分中值定理与导数的应用', '单调性、极值与最值'],
      type: 'calc',
      score: 8,
      q: String.raw`某地区防空洞的截面拟建成矩形加半圆（图3-19）。截面的面积为 $5\ \mathrm{m}^2$。问底宽 $x$ 为多少时才能使截面的周长最小，从而使建造时所用的材料最省？`,
      ans: String.raw`设截面的周长为 $l$，已知 $l=x+2y+\dfrac{\pi x}{2}$ 及 $xy+\dfrac{\pi}{2}\left(\dfrac{x}{2}\right)^2=5$，即 $y=\dfrac{5}{x}-\dfrac{\pi x}{8}$. 故
$$l=x+\frac{\pi x}{4}+\frac{10}{x},\quad x\in\left(0,\sqrt{\frac{40}{\pi}}\right).$$
$$l'=1+\frac{\pi}{4}-\frac{10}{x^2},\quad l''=\frac{20}{x^3}.$$
令 $l'=0$，得驻点 $x=\sqrt{\dfrac{40}{4+\pi}}$. 由 $l''\Big|_{x=\sqrt{\frac{40}{4+\pi}}}=\dfrac{20}{\left(\frac{40}{4+\pi}\right)^{3/2}}>0$ 知 $x=\sqrt{\dfrac{40}{4+\pi}}$ 为极小值点，又驻点惟一，故极小值点就是最小值点. 所以当截面的底宽为 $x=\sqrt{\dfrac{40}{4+\pi}}$ 时，才能使截面的周长最小，从而使建造时所用的材料最省.`,
      exp: String.raw`半圆的直径就是矩形的宽。计算周长时，半圆和矩形接触的那一段在内部，不能再算一次。`,
      fig: 'assets/img/fig3-19.png',
      rubric: [
        {text: String.raw`用面积约束表示矩形高度`, score: 3},
        {text: String.raw`外边界只算一条底边、两条直边和半圆弧`, score: 2},
        {text: String.raw`求出最小周长对应的底宽并检验可行性`, score: 3}
      ]
    },
    {
      id: 'ch3-5-q13',
      point: ['第3章 微分中值定理与导数的应用', '单调性、极值与最值'],
      type: 'calc',
      score: 8,
      q: String.raw`设有质量为 $5\ \mathrm{kg}$ 的物体，置于水平面上，受力 $F$ 的作用而开始移动（图3-20）。设摩擦系数 $\mu=0.25$，问力 $F$ 与水平线的交角 $\alpha$ 为多少时，才可使力 $F$ 的大小为最小。`,
      ans: String.raw`记重力为$P$，拉力大小为$F$。支持力为$P-F\sin\alpha$，刚要滑动时$F\cos\alpha=\mu(P-F\sin\alpha)$，即$$F=\frac{\mu P}{\cos\alpha+\mu\sin\alpha}.$$要让拉力尽量小，就要让分母尽量大。因分母为$\sqrt{1+\mu^2}\cos(\alpha-\arctan\mu)$，当$\alpha=\arctan\mu$时最大。代入$\mu=0.25$，得到约$14.04^\circ$。重力影响力的大小，不影响最佳角度。`,
      exp: String.raw`向上拉有两个作用，沿水平的分力拉动物体，竖直分力减小地面支持力。先把这两项写进起动时的平衡式。`,
      fig: 'assets/img/fig3-20.png',
      rubric: [
        {text: String.raw`计入向上分力对摩擦的影响`, score: 3},
        {text: String.raw`把最小拉力转化为分母最大并求角度`, score: 3},
        {text: String.raw`代入摩擦系数`, score: 2}
      ]
    },
    {
      id: 'ch3-5-q14',
      point: ['第3章 微分中值定理与导数的应用', '单调性、极值与最值'],
      type: 'calc',
      score: 8,
      q: String.raw`有一杠杆，支点在它的一端。在距支点 $0.1\ \mathrm{m}$ 处挂一质量为 $49\ \mathrm{kg}$ 的物体。加力于杠杆的另一端使杠杆保持水平（图3-21）。如果杠杆的线密度为 $5\ \mathrm{kg/m}$，求最省力的杆长？`,
      ans: String.raw`如图3-21，设最省力的杆长为 $x\ (\mathrm{m})$，则此时杠杆的重力为 $5gx$，由力矩平衡公式
$$x|F|=49g\times0.1+5gx\cdot\frac{x}{2}\quad(x>0),$$
知
$$|F|=\frac{4.9}{x}g+\frac{5}{2}gx,\quad |F|'=-\frac{4.9}{x^2}g+\frac{5}{2}g,$$
$$|F|''=\frac{9.8}{x^3}g.$$
令 $|F|'=0$，得驻点 $x=1.4$. 又 $|F|''\Big|_{x=1.4}=\dfrac{9.8}{(1.4)^3}g>0$，故 $x=1.4$ 为极小值点，又驻点惟一，因此 $x=1.4$ 也是最小值点，即杆长为 $1.4\ \mathrm{m}$ 时最省力.`,
      exp: String.raw`加长杠杆可以省力，但杆本身也更重。别漏掉均匀杆的重力，它的作用点在杆的中点。`,
      fig: 'assets/img/fig3-21.png',
      rubric: [
        {text: String.raw`计入重物和杆自身的力矩`, score: 3},
        {text: String.raw`化为杆长的函数`, score: 2},
        {text: String.raw`解出1.4米并判断为最小值点`, score: 3}
      ]
    },
    {
      id: 'ch3-5-q15',
      point: ['第3章 微分中值定理与导数的应用', '单调性、极值与最值'],
      type: 'calc',
      score: 8,
      q: String.raw`从一块半径为 $R$ 的圆铁片上剪去一个扇形做成一个漏斗（图3-22）。问留下的扇形的圆心角 $\varphi$ 取多大时，做成的漏斗的容积最大？`,
      ans: String.raw`设漏斗口半径为$r$，母线长$R$，则$h^2=R^2-r^2$。由于$V>0$，可以改求$V^2$最大。令$u=r^2$，有$$V^2=\frac{\pi^2}9u^2(R^2-u),\qquad0<u<R^2.$$去掉正系数后求导得$u(2R^2-3u)$，在$u=2R^2/3$由正变负。这时$r=R\sqrt{2/3}$。留下的扇形弧长$R\varphi$就是圆周长$2\pi r$，所以$\varphi=2\pi\sqrt{2/3}$弧度。`,
      exp: String.raw`留下的弧长变成漏斗口的周长，铁片半径变成母线。先用漏斗口半径$r$表示容积，最大化容积的平方能去掉根号。`,
      fig: 'assets/img/fig3-22.png',
      rubric: [
        {text: String.raw`用母线长确定锥高`, score: 2},
        {text: String.raw`得到体积最大的半径并说明是最大值`, score: 3},
        {text: String.raw`用保留部分的弧长换算圆心角`, score: 3}
      ]
    },
    {
      id: 'ch3-5-q16',
      point: ['第3章 微分中值定理与导数的应用', '单调性、极值与最值'],
      type: 'calc',
      score: 8,
      q: String.raw`某吊车的车身高为 $1.5\ \mathrm{m}$，吊臂长 $15\ \mathrm{m}$。现在要把一个 $6\ \mathrm{m}$ 宽 $2\ \mathrm{m}$ 高的屋架（如图3-23(a)），水平地吊到 $6\ \mathrm{m}$ 高的柱子上（如图3-23(b)），问能否吊得上去？`,
      ans: String.raw`从吊臂顶点向左移半个屋架宽度，即3米，吊臂所在直线的高度减少$3\tan\varphi$。再扣去屋架高2米，屋架底面高度的上限是$$h=1.5+15\sin\varphi-3\tan\varphi-2.$$取$\varphi=45^\circ$，得$h=15/\sqrt2-3.5\approx7.11$米，大于6米，所以按图中的模型能吊上去。
若还想求最大高度，令$h'=15\cos\varphi-3/\cos^2\varphi=0$，解得$\cos^3\varphi=1/5$。在这个角度前后$h'$由正变负，最大高度约7.51米。`,
      exp: String.raw`只需回答能不能吊上去，找到一个可行角度就够了。看图中屋架左上角到吊臂顶点的水平距离，试试$45^\circ$。`,
      fig: 'assets/img/fig3-23.png',
      rubric: [
        {text: String.raw`由半宽算出高度损失`, score: 3},
        {text: String.raw`写出屋架底面高度并找到可行角度`, score: 3},
        {text: String.raw`与6米比较，作出结论`, score: 2}
      ]
    },
    {
      id: 'ch3-5-q17',
      point: ['第3章 微分中值定理与导数的应用', '单调性、极值与最值'],
      type: 'calc',
      score: 8,
      q: String.raw`一房地产公司有 $50$ 套公寓要出租。当月租金定为 $4\,000$ 元时，公寓会全部租出去。当月租金每增加 $200$ 元时，就会多一套公寓租不出去，而租出去的公寓平均每月需花费 $400$ 元的维修费。试问房租定为多少可获得最大收入？`,
      ans: String.raw`设提价$n$次，每次200元，则出租$50-n$套，每套扣除维修费后净收入为$3600+200n$元。月净收入为$$P=(50-n)(3600+200n)=231200-200(n-16)^2.$$当$n=16$时取最大值，这个步数是可行整数。每套租金为$4000+16\times200=7200$元，出租34套，月净收入为$34\times6800=231200$元。`,
      exp: String.raw`把调高200元算作一步，步数是整数。每多一步，每套净收入增加，但出租套数会少一套。`,
      rubric: [
        {text: String.raw`同时表示出租套数和每套净收入`, score: 3},
        {text: String.raw`求出净收入最大时的提价次数`, score: 3},
        {text: String.raw`换算成租金并核对整数条件`, score: 2}
      ]
    },
    {
      id: 'ch3-5-q18',
      point: ['第3章 微分中值定理与导数的应用', '单调性、极值与最值'],
      type: 'calc',
      score: 8,
      q: String.raw`已知制作一个背包的成本为 $40$ 元。如果每一个背包的售出价为 $x$ 元，售出的背包数由
$$n=\frac{a}{x-40}+b(80-x)$$
给出，其中 $a,b$ 为正常数。问什么样的售出价格能带来最大利润？`,
      ans: String.raw`设利润函数为 $p(x)$，则
$$p(x)=(x-40)n=a+b(x-40)(80-x).$$
$$p'(x)=b(120-2x),$$
令 $p'(x)=0$，得 $x=60$（元）. 由 $p''(x)=-2b<0$ 知 $x=60$ 为极大值点，又驻点惟一，这极大值点就是最大值点，即售出价格定在 60 元时能带来最大利润.`,
      exp: String.raw`利润是每只背包赚的钱乘销量。先把单件利润写出来，再看销量函数里的分母会发生什么。`,
      rubric: [
        {text: String.raw`单件利润为$x-40$`, score: 2},
        {text: String.raw`化简总利润并求驻点`, score: 3},
        {text: String.raw`用$b>0$确认最大值点并给出售价`, score: 3}
      ]
    }
  ]
};
