/* 高等数学第3章 习题3-3 泰勒公式。（10题）。 */
export default {
  id: 'ch3-3',
  name: '习题3-3 泰勒公式',
  questions: [
    {
      id: 'ch3-3-q1',
      point: ['第3章 微分中值定理与导数的应用', '洛必达法则与泰勒公式'],
      type: 'calc',
      score: 6,
      q: String.raw`按 $(x-4)$ 的幂展开多项式 $f(x)=x^4-5x^3+x^2-3x+4$。`,
      ans: String.raw`因为
$$\begin{aligned}
f'(x)&=4x^3-15x^2+2x-3,\quad f''(x)=12x^2-30x+2,\\
f'''(x)&=24x-30,\quad f^{(4)}(x)=24,\quad f^{(n)}(x)=0\ (n\geqslant5),\\
f(4)&=-56,\quad f'(4)=21,\quad f''(4)=74,\quad f'''(4)=66,\quad f^{(4)}(4)=24,
\end{aligned}$$
故
$$\begin{aligned}
x^4-5x^3+x^2-3x+4
&=f(4)+f'(4)(x-4)+\frac{f''(4)}{2!}(x-4)^2+\frac{f'''(4)}{3!}(x-4)^3+\frac{f^{(4)}(4)}{4!}(x-4)^4\\
&=-56+21(x-4)+37(x-4)^2+11(x-4)^3+(x-4)^4.
\end{aligned}$$`,
      exp: String.raw`按$(x-4)$的幂展开，就是把展开中心移到4。常数项和一次项可以分别用$f(4)$和$f'(4)$检查。`,
      rubric: [
        {text: String.raw`算出4处各阶导数`, score: 2},
        {text: String.raw`每阶系数除以对应阶乘`, score: 2},
        {text: String.raw`按$(x-4)$的幂写出完整多项式`, score: 2}
      ]
    },
    {
      id: 'ch3-3-q2',
      point: ['第3章 微分中值定理与导数的应用', '洛必达法则与泰勒公式'],
      type: 'calc',
      score: 6,
      q: String.raw`应用麦克劳林公式，按 $x$ 的幂展开函数 $f(x)=(x^2-3x+1)^3$。`,
      ans: String.raw`令$u=x^2-3x$。函数$g(u)=(1+u)^3$在0处的函数值、一至三阶导数依次为$1,3,6,6$，更高阶导数为0。因此$g(u)=1+3u+3u^2+u^3$。代回时，$$3u^2=3x^4-18x^3+27x^2,\quad u^3=x^6-9x^5+27x^4-27x^3.$$与$1+3x^2-9x$相加得$$1-9x+30x^2-45x^3+30x^4-9x^5+x^6.$$代$x=1$，系数和为$-1$，与原式一致。`,
      exp: String.raw`直接对整个三次方连求六次导数很长。把$x^2-3x$当作一个量$u$，先写$(1+u)^3$在0处的麦克劳林公式。`,
      rubric: [
        {text: String.raw`写出关于$u$的有限展开或求各阶导数`, score: 2},
        {text: String.raw`正确合并二至四次项`, score: 2},
        {text: String.raw`按$x$的幂排列并补全首尾`, score: 2}
      ]
    },
    {
      id: 'ch3-3-q3',
      point: ['第3章 微分中值定理与导数的应用', '微分中值定理'],
      type: 'calc',
      score: 6,
      q: String.raw`求函数 $f(x)=\sqrt{x}$ 按 $(x-4)$ 的幂展开的带有拉格朗日余项的 3 阶泰勒公式。`,
      ans: String.raw`因为 $f(x)=\sqrt{x}$, $f'(x)=\dfrac{1}{2}x^{-\frac{1}{2}}$, $f''(x)=-\dfrac{1}{4}x^{-\frac{3}{2}}$, $f'''(x)=\dfrac{3}{8}x^{-\frac{5}{2}}$，
$$f^{(4)}(x)=-\frac{15}{16}x^{-\frac{7}{2}}, f(4)=2, f'(4)=\frac{1}{4}, f''(4)=-\frac{1}{32}, f'''(4)=\frac{3}{256}.$$
故
$$\begin{aligned}
\sqrt{x}&=f(4)+f'(4)(x-4)+\frac{f''(4)}{2!}(x-4)^2+\frac{f'''(4)}{3!}(x-4)^3+\frac{f^{(4)}(\xi)}{4!}(x-4)^4\\
&=2+\frac{1}{4}(x-4)-\frac{1}{64}(x-4)^2+\frac{1}{512}(x-4)^3-\frac{15}{384\xi^{7/2}}(x-4)^4,
\end{aligned}$$
其中 $\xi$ 介于 $x$ 与 $4$ 之间.`,
      exp: String.raw`三阶公式的多项式用到三阶导数，拉格朗日余项还需要四阶导数。前者在4处取值，后者在哪个点取值？`,
      rubric: [
        {text: String.raw`算出4处的一至三阶导数`, score: 2},
        {text: String.raw`写出含阶乘的三次多项式`, score: 2},
        {text: String.raw`四阶导数写在$x$与4之间的$\xi$处`, score: 2}
      ]
    },
    {
      id: 'ch3-3-q4',
      point: ['第3章 微分中值定理与导数的应用', '微分中值定理'],
      type: 'calc',
      score: 6,
      q: String.raw`求函数 $f(x)=\ln x$ 按 $(x-2)$ 的幂展开的带有佩亚诺余项的 $n$ 阶泰勒公式。`,
      ans: String.raw`因为
$$f^{(n)}(x)=\frac{(-1)^{n-1}(n-1)!}{x^n},\quad f^{(n)}(2)=\frac{(-1)^{n-1}(n-1)!}{2^n},$$
故
$$\begin{aligned}
\ln x&=f(2)+f'(2)(x-2)+\frac{f''(2)}{2!}(x-2)^2+\frac{f'''(2)}{3!}(x-2)^3+\cdots+\frac{f^{(n)}(2)}{n!}(x-2)^n+o[(x-2)^n]\\
&=\ln 2+\frac{1}{2}(x-2)-\frac{1}{2^3}(x-2)^2+\frac{1}{3\cdot2^3}(x-2)^3+\cdots+(-1)^{n-1}\frac{1}{n\cdot2^n}(x-2)^n+o[(x-2)^n].
\end{aligned}$$`,
      exp: String.raw`把$\ln x$写成$\ln2+\ln(1+(x-2)/2)$，会直接看出每一阶为什么都多了一个2的幂。`,
      rubric: [
        {text: String.raw`给出对数的通项导数或等价换元`, score: 2},
        {text: String.raw`系数为$(-1)^{k-1}/(k2^k)$`, score: 2},
        {text: String.raw`保留常数项和$o((x-2)^n)$`, score: 2}
      ]
    },
    {
      id: 'ch3-3-q5',
      point: ['第3章 微分中值定理与导数的应用', '微分中值定理'],
      type: 'calc',
      score: 6,
      q: String.raw`求函数 $f(x)=\dfrac{1}{x}$ 按 $(x+1)$ 的幂展开的带有拉格朗日余项的 $n$ 阶泰勒公式。`,
      ans: String.raw`在$x<0$时，$x$和展开中心$-1$之间没有奇点。由$f^{(k)}(x)=(-1)^k k!/x^{k+1}$得$f^{(k)}(-1)=-k!$，所以展开系数全是$-1$。按拉格朗日余项公式，$$\frac1x=-\sum_{k=0}^n(x+1)^k+\frac{(-1)^{n+1}}{\xi^{n+2}}(x+1)^{n+1},$$其中$\xi$在$-1$与$x$之间。余项的分母仍含$\xi$，不能也把它直接换成$-1$。`,
      exp: String.raw`$(x+1)$说明中心是$-1$。先算前两项检查符号。写余项时，连接展开点和$x$的区间不能穿过0。`,
      rubric: [
        {text: String.raw`找到中心并求通项导数`, score: 2},
        {text: String.raw`各阶系数取负`, score: 2},
        {text: String.raw`写出对应余项和适用区间`, score: 2}
      ]
    },
    {
      id: 'ch3-3-q6',
      point: ['第3章 微分中值定理与导数的应用', '洛必达法则与泰勒公式'],
      type: 'calc',
      score: 6,
      q: String.raw`求函数 $f(x)=\tan x$ 的带有佩亚诺余项的 3 阶麦克劳林公式。`,
      ans: String.raw`设$y=\tan x$。因为$y(0)=0$且$y'=1+y^2$，可得$y'(0)=1$。再求两次导数，$$y''=2yy',\quad y'''=2(y')^2+2yy''.$$代入0得到$y''(0)=0$、$y'''(0)=2$。三次项系数为$2/3!=1/3$，所以$\tan x=x+x^3/3+o(x^3)$。`,
      exp: String.raw`$\tan x$是奇函数，常数项和二次项都为零。用$y'=1+y^2$求三阶导数在0处的值，可以避开高次三角式。`,
      rubric: [
        {text: String.raw`求出零点的函数值和一阶导数`, score: 2},
        {text: String.raw`求得二、三阶导数在零点的值`, score: 2},
        {text: String.raw`除以阶乘并写佩亚诺余项`, score: 2}
      ]
    },
    {
      id: 'ch3-3-q7',
      point: ['第3章 微分中值定理与导数的应用', '洛必达法则与泰勒公式'],
      type: 'calc',
      score: 6,
      q: String.raw`求函数 $f(x)=x\mathrm{e}^x$ 的带有佩亚诺余项的 $n$ 阶麦克劳林公式。`,
      ans: String.raw`将$e^x$展开到$n-1$次，得$e^x=\sum_{k=0}^{n-1}x^k/k!+o(x^{n-1})$。乘上$x$后，各项次数都增加1，阶乘不变，余项也多了一个$x$。因此$$xe^x=\sum_{j=1}^n\frac{x^j}{(j-1)!}+o(x^n).$$`,
      exp: String.raw`前面已有一个$x$。要把整个乘积保留到$n$次，指数函数自身需要保留到几次？`,
      rubric: [
        {text: String.raw`确定指数函数要展开到$n-1$次`, score: 2},
        {text: String.raw`得到通项系数$1/(j-1)!$`, score: 2},
        {text: String.raw`说明余项随$x$一起升阶`, score: 2}
      ]
    },
    {
      id: 'ch3-3-q8',
      point: ['第3章 微分中值定理与导数的应用', '洛必达法则与泰勒公式'],
      type: 'calc',
      score: 8,
      q: String.raw`验证当 $0<x\leqslant\dfrac{1}{2}$ 时，按公式 $\mathrm{e}^x\approx1+x+\dfrac{x^2}{2}+\dfrac{x^3}{6}$ 计算 $\mathrm{e}^x$ 的近似值时，所产生的误差小于 $0.01$，并求 $\sqrt{\mathrm{e}}$ 的近似值，使误差小于 $0.01$。`,
      ans: String.raw`三次麦克劳林多项式为$P_3(x)=1+x+x^2/2+x^3/6$。余项$R_3=e^\xi x^4/24$，其中$0<\xi<x\le1/2$。因此$$0<R_3<\frac{2}{24}\left(\frac12\right)^4=\frac1{192}<0.01.$$取$x=1/2$，有$\sqrt e\approx P_3(1/2)=79/48\approx1.64583$。若写成1.646，舍入误差不到0.0002，加上$1/192$仍小于0.01。`,
      exp: String.raw`要控制整段的误差，就在余项中同时把$x$和中间点$\xi$往大处估。最后用$\sqrt e=e^{1/2}$代入。`,
      rubric: [
        {text: String.raw`写出四阶拉格朗日余项`, score: 3},
        {text: String.raw`找出整个区间共用的误差上界`, score: 3},
        {text: String.raw`把$x=1/2$代入多项式`, score: 2}
      ]
    },
    {
      id: 'ch3-3-q9',
      point: ['第3章 微分中值定理与导数的应用', '洛必达法则与泰勒公式'],
      type: 'calc',
      score: 10,
      q: String.raw`应用 3 阶泰勒公式求下列各数的近似值，并估计误差：
(1) $\sqrt[3]{30}$；
(2) $\sin18^\circ$。`,
      ans: String.raw`(1)令$t=1/9$，有$\sqrt[3]{30}=3(1+t)^{1/3}$。将$(1+t)^{1/3}$在0处展开，得到$$P=3\left(1+\frac t3-\frac{t^2}9+\frac{5t^3}{81}\right)\approx3.10724991.$$因四阶导数为$-\frac{80}{81}(1+\xi)^{-11/3}$且$0<\xi<t$，原数与$P$之差满足$$|R|<3\frac{80}{81\cdot24}\left(\frac19\right)^4<1.89\times10^{-5}.$$上界也乘了3，因为开头先把3提了出来。
(2)令$u=\pi/10$，则$\sin18^\circ\approx u-u^3/6\approx0.30899155$。正弦在0处四阶导数为0，四阶多项式仍是这个三次式。用五阶余项得$|R|\le u^5/120<2.56\times10^{-5}$。`,
      exp: String.raw`(1)离30最近的立方数是27，先提出它，留意误差也要乘回3。(2)把18度转成弧度。正弦的四次项为0，可以用更高一阶余项给同一个多项式估计误差。`,
      rubric: [
        {text: String.raw`(1)选对展开点并算出三次近似`, score: 2},
        {text: String.raw`(1)估计四阶导数并把误差乘回3`, score: 3},
        {text: String.raw`(2)以弧度写出三次近似`, score: 2},
        {text: String.raw`(2)用四阶或五阶余项正确估计误差`, score: 3}
      ]
    },
    {
      id: 'ch3-3-q10',
      point: ['第3章 微分中值定理与导数的应用', '洛必达法则与泰勒公式'],
      type: 'calc',
      score: 10,
      q: String.raw`利用泰勒公式求下列极限：
(1) $\lim\limits_{x\to+\infty}\left(\sqrt[3]{x^3+3x^2}-\sqrt[4]{x^4-2x^3}\right)$；
(2) $\lim\limits_{x\to0}\dfrac{\cos x-\mathrm{e}^{-\frac{x^2}{2}}}{x^2[x+\ln(1-x)]}$。
(3) $\lim\limits_{x\to0}\dfrac{1+\frac{1}{2}x^2-\sqrt{1+x^2}}{(\cos x-\mathrm{e}^{x^2})\sin x^2}$；
(4) $\lim\limits_{x\to\infty}\left[x-x^2\ln\left(1+\dfrac{1}{x}\right)\right]$。`,
      ans: String.raw`(1)正无穷处从两个根号中都提出$x$。括号内两项分别为$1+1/x+o(1/x)$和$1-1/(2x)+o(1/x)$。相减后再乘$x$，得到极限$3/2$。
(2)$x+\ln(1-x)=-x^2/2+o(x^2)$，所以分母从四次项开始。分子也要保留到四次，$$\cos x-e^{-x^2/2}=\left(\frac1{24}-\frac18\right)x^4+o(x^4).$$两者除以$x^4$，极限为$(-1/12)/(-1/2)=1/6$。
(3)$\sqrt{1+x^2}=1+x^2/2-x^4/8+o(x^4)$，故分子是$x^4/8+o(x^4)$。分母两个因子分别从$-3x^2/2$和$x^2$起步，乘积为$-3x^4/2+o(x^4)$。极限为$-1/12$。
(4)写成$x^2[1/x-\ln(1+1/x)]$。令$t=1/x$，则$\ln(1+t)=t-t^2/2+o(t^2)$。原式为$[t-\ln(1+t)]/t^2\to1/2$。`,
      exp: String.raw`先判断哪些低次项会相消，再决定展开到哪一阶。(1)提出$x$。(2)(3)先看分母的最低次幂。(4)外面乘着$x^2$，所以对数得留到$1/x^2$。`,
      rubric: [
        {text: String.raw`(1)提取公因子后保留一阶小量`, score: 2},
        {text: String.raw`(2)保留四次项并得$1/6$`, score: 3},
        {text: String.raw`(3)确定分子、分母的四次项系数`, score: 3},
        {text: String.raw`(4)展开对数到二次项`, score: 2}
      ]
    }
  ]
};
