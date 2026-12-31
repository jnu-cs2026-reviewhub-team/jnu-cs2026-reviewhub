/* 高等数学第3章 总习题三。（20题）。 */
export default {
  id: 'ch3-9',
  name: '总习题三',
  questions: [
    {
      id: 'ch3-9-q1',
      point: ['第3章 微分中值定理与导数的应用', '单调性、极值与最值'],
      type: 'calc',
      score: 8,
      q: String.raw`填空：
设常数 $k>0$，函数 $f(x)=\ln x-\dfrac{x}{\mathrm{e}}+k$ 在 $(0,+\infty)$ 内零点的个数为________。`,
      ans: String.raw`$f'(x)=1/x-1/e$在$x=e$左侧为正、右侧为负，最高处$f(e)=k>0$。当$x\to0^+$时对数趋于$-\infty$；当$x\to+\infty$时$\ln x/x\to0$，故负的一次项占主导，函数也趋于$-\infty$。连续曲线在最高点两侧各穿过横轴一次，共2个零点。`,
      exp: String.raw`想象把$y=\ln x-x/e$整体向上平移$k$。看它的最高点原来在哪里，再看两端往哪儿走。`,
      rubric: [
        {text: String.raw`分析单调区间与最大值`, score: 3},
        {text: String.raw`确定左右两端的趋势`, score: 3},
        {text: String.raw`说明两侧恰好各有一个零点`, score: 2}
      ]
    },
    {
      id: 'ch3-9-q2',
      point: ['第3章 微分中值定理与导数的应用', '微分中值定理'],
      type: 'calc',
      score: 10,
      q: String.raw`以下两题中给出了四个结论，从中选出一个正确的结论：
(1) 设在 $[0,1]$ 上 $f''(x)>0$，则 $f'(0),f'(1),f(1)-f(0)$ 或 $f(0)-f(1)$ 几个数的大小顺序为（　）；
(A) $f'(1)>f'(0)>f(1)-f(0)$　　(B) $f'(1)>f(1)-f(0)>f'(0)$
(C) $f(1)-f(0)>f'(1)>f'(0)$　　(D) $f'(1)>f(0)-f(1)>f'(0)$
(2) 设 $f'(x_0)=f''(x_0)=0,f'''(x_0)>0$，则（　）。
(A) $f'(x_0)$ 是 $f'(x)$ 的极大值　　(B) $f(x_0)$ 是 $f(x)$ 的极大值
(C) $f(x_0)$ 是 $f(x)$ 的极小值　　(D) $(x_0,f(x_0))$ 是曲线 $y=f(x)$ 的拐点`,
      ans: String.raw`(1) 平均斜率$f(1)-f(0)=f'(\xi)$，其中$0<\xi<1$。因$f''>0$，$f'$严格递增，这个斜率夹在两端斜率之间，对应B。
(2) 因$f''(x_0)=0$且$f'''(x_0)>0$，当$x$充分靠近但不等于$x_0$时，$f''(x)/(x-x_0)>0$。所以$f''$左负右正，曲线在这里改变凹凸性，对应D。此时$f'$先减后增，最小值是0，$f$在两侧都递增。`,
      exp: String.raw`第一个差值恰好是区间长度为1时的割线斜率。第二问先研究$f''$怎样经过0，分清是$f$还是$f'$取极值。`,
      rubric: [
        {text: String.raw`用中值定理比较割线和两端的切线`, score: 5},
        {text: String.raw`从三阶导数定义看出二阶导变号`, score: 5}
      ]
    },
    {
      id: 'ch3-9-q3',
      point: ['第3章 微分中值定理与导数的应用', '微分中值定理'],
      type: 'calc',
      score: 8,
      q: String.raw`列举一个函数 $f(x)$ 满足：$f(x)$ 在 $[a,b]$ 上连续，在 $(a,b)$ 内除某一点外处处可导，但在 $(a,b)$ 内不存在点 $\xi$，使 $f(b)-f(a)=f'(\xi)(b-a)$。`,
      ans: String.raw`取$f(x)=|x-(a+b)/2|$。两端函数值相等，割线斜率为0。中点左侧的导数是$-1$，右侧为$1$，中点左右导数不同。这个函数处处连续，只有中点不可导，但没有一个点的导数是0。`,
      exp: String.raw`让两个端点等高，这样目标导数就是0。想一条由两段斜线拼成的连续折线，让唯一可能的谷底恰好不可导。`,
      rubric: [
        {text: String.raw`举出只在一点不可导的连续函数`, score: 3},
        {text: String.raw`求端点割线斜率`, score: 2},
        {text: String.raw`验证各可导点都取不到这个斜率`, score: 3}
      ]
    },
    {
      id: 'ch3-9-q4',
      point: ['第3章 微分中值定理与导数的应用', '微分中值定理'],
      type: 'calc',
      score: 8,
      q: String.raw`设 $\lim\limits_{x\to\infty}f'(x)=k$，求 $\lim\limits_{x\to\infty}[f(x+a)-f(x)]$。`,
      ans: String.raw`若$a=0$，差恒为0。否则，中值定理给出$f(x+a)-f(x)=af'(x+\theta a)$，其中$0<\theta<1$。即便$\theta$随$x$改变，$|\theta a|\le |a|$，故$|x+\theta a|\ge |x|-|a|\to\infty$。所求极限为$ak$。`,
      exp: String.raw`两个自变量相差固定长度$a$。中值定理把这个长度显式提了出来，剩下要看中间点会不会也跑到无穷远。`,
      rubric: [
        {text: String.raw`用中值定理写出函数差`, score: 4},
        {text: String.raw`说明中间点也趋于无穷`, score: 2},
        {text: String.raw`求出极限并涵盖零步长`, score: 2}
      ]
    },
    {
      id: 'ch3-9-q5',
      point: ['第3章 微分中值定理与导数的应用', '微分中值定理'],
      type: 'calc',
      score: 6,
      q: String.raw`证明多项式 $f(x)=x^3-3x+a$ 在 $[0,1]$ 上不可能有两个零点。`,
      ans: String.raw`假设多项式 $f(x)=x^3-3x+a$ 在 $[0,1]$ 上有两个零点，即存在 $x_1,x_2\in[0,1]$，使 $f(x_1)=f(x_2)=0$，不妨设 $x_1<x_2$.
函数 $f(x)$ 在 $[x_1,x_2]$ 上连续，在 $(x_1,x_2)$ 内可导，由罗尔定理知至少存在一点 $\xi\in(x_1,x_2)\subset(0,1)$，使 $f'(\xi)=0$，但 $f'(x)=3x^2-3$ 在 $(0,1)$ 内恒不等于零，故多项式 $f(x)=x^3-3x+a$ 在 $[0,1]$ 上不可能有两个零点.`,
      exp: String.raw`常数$a$只会整体平移图像。若有两个零点，罗尔定理给出的水平切线必须在它们之间，端点处导数为0有用吗？`,
      rubric: [
        {text: String.raw`从两个不同零点推出开区间内有驻点`, score: 3},
        {text: String.raw`证明导数在开区间内严格为负`, score: 3}
      ]
    },
    {
      id: 'ch3-9-q6',
      point: ['第3章 微分中值定理与导数的应用', '微分中值定理'],
      type: 'calc',
      score: 8,
      q: String.raw`设 $a_0+\dfrac{a_1}{2}+\cdots+\dfrac{a_n}{n+1}=0$，证明多项式
$$f(x)=a_0+a_1x+\cdots+a_nx^n$$
在 $(0,1)$ 内至少有一个零点。`,
      ans: String.raw`取函数 $F(x)=a_0x+\dfrac{a_1}{2}x^2+\cdots+\dfrac{a_n}{n+1}x^{n+1}$. $F(x)$ 在 $[0,1]$ 上连续，在 $(0,1)$ 内可导，且 $F(0)=0$，$F(1)=a_0+\dfrac{a_1}{2}+\cdots+\dfrac{a_n}{n+1}=0$，由罗尔定理知至少存在一点 $\xi\in(0,1)$，使 $F'(\xi)=0$，即多项式 $f(x)=F'(x)=a_0+a_1x+\cdots+a_nx^n$ 在 $(0,1)$ 内至少有一个零点.`,
      exp: String.raw`系数的分母依次是$1,2,\ldots,n+1$。倒着想幂函数求导，哪个多项式求导恰好得到$f$，在1处又正好是这个和？`,
      rubric: [
        {text: String.raw`从分母构造原函数`, score: 3},
        {text: String.raw`用条件比较两端函数值`, score: 2},
        {text: String.raw`用罗尔定理推出$f$的零点`, score: 3}
      ]
    },
    {
      id: 'ch3-9-q7',
      point: ['第3章 微分中值定理与导数的应用', '微分中值定理'],
      type: 'calc',
      score: 8,
      q: String.raw`设 $f(x)$ 在 $[0,a]$ 上连续，在 $(0,a)$ 内可导，且 $f(a)=0$，证明存在一点 $\xi\in(0,a)$，使 $f(\xi)+\xi f'(\xi)=0$。`,
      ans: String.raw`取函数 $F(x)=xf(x)$. $F(x)$ 在 $[0,a]$ 上连续，在 $(0,a)$ 内可导，且 $F(0)=0$，$F(a)=af(a)=0$，由罗尔定理知至少存在一点 $\xi\in(0,a)$，使
$$F'(\xi)=[xf(x)]'\Big|_{x=\xi}=f(\xi)+\xi f'(\xi)=0.$$`,
      exp: String.raw`把结论中的$\xi$写回$x$，观察$f(x)+xf'(x)$像哪个乘积的导数。乘积的两个因子恰好能各管一个端点。`,
      rubric: [
        {text: String.raw`识别乘积$xf(x)$的导数`, score: 3},
        {text: String.raw`分别验证两端为0`, score: 2},
        {text: String.raw`由罗尔定理在区间内部取点`, score: 3}
      ]
    },
    {
      id: 'ch3-9-q8',
      point: ['第3章 微分中值定理与导数的应用', '微分中值定理'],
      type: 'calc',
      score: 8,
      q: String.raw`设 $0<a<b$，函数 $f(x)$ 在 $[a,b]$ 上连续，在 $(a,b)$ 内可导，试利用柯西中值定理，证明存在一点 $\xi\in(a,b)$，使
$$f(b)-f(a)=\xi f'(\xi)\ln\frac{b}{a}.$$`,
      ans: String.raw`取函数 $F(x)=\ln x$,$f(x)$,$F(x)$ 在 $[a,b]$ 上连续，在 $(a,b)$ 内可导，且 $F'(x)=\dfrac{1}{x}\neq0,x\in(a,b)$. 由柯西中值定理知至少存在一点 $\xi\in(a,b)$，使
$$\frac{f(b)-f(a)}{F(b)-F(a)}=\frac{f'(\xi)}{F'(\xi)}.$$
即
$$\frac{f(b)-f(a)}{\ln b-\ln a}=\frac{f'(\xi)}{\frac{1}{\xi}},$$
亦即 $f(b)-f(a)=\xi f'(\xi)\ln\dfrac{b}{a}$.`,
      exp: String.raw`把$\ln(b/a)$拆成两个端点的函数值之差。柯西中值定理中第二个函数的导数放在分母，恰好能产生因子$\xi$。`,
      rubric: [
        {text: String.raw`选择$\ln x$并检查其导数`, score: 3},
        {text: String.raw`把两组增量之比写成同一点处的导数比`, score: 3},
        {text: String.raw`整理对数与因子$\xi$`, score: 2}
      ]
    },
    {
      id: 'ch3-9-q9',
      point: ['第3章 微分中值定理与导数的应用', '单调性、极值与最值'],
      type: 'calc',
      score: 8,
      q: String.raw`设 $f(x)$、$g(x)$ 都是可导函数，且 $|f'(x)|<g'(x)$，证明：当 $x>a$ 时，$|f(x)-f(a)|<g(x)-g(a)$。`,
      ans: String.raw`由$g'(t)>|f'(t)|\ge0$，$g$严格递增。于是$x>a$时有$g(x)-g(a)>0$。用柯西中值定理在$(a,x)$中找到$\xi$，使$$\frac{|f(x)-f(a)|}{g(x)-g(a)}=\frac{|f'(\xi)|}{g'(\xi)}<1.$$乘回正的分母即可。`,
      exp: String.raw`拆开绝对值相当于同时控制两种方向的变化，也可以一次用柯西中值定理。为什么能把$g'$放在分母？`,
      rubric: [
        {text: String.raw`确认$g$的增量为正`, score: 3},
        {text: String.raw`在同一个中间点比较两导数`, score: 3},
        {text: String.raw`恢复绝对值不等式`, score: 2}
      ]
    },
    {
      id: 'ch3-9-q10',
      point: ['第3章 微分中值定理与导数的应用', '微分中值定理'],
      type: 'calc',
      score: 10,
      q: String.raw`求下列极限：
(1) $\lim\limits_{x\to1}\dfrac{x-x^x}{1-x+\ln x}$；　　(2) $\lim\limits_{x\to0}\left[\dfrac{1}{\ln(1+x)}-\dfrac{1}{x}\right]$；
(3) $\lim\limits_{x\to+\infty}\left(\dfrac{2}{\pi}\arctan x\right)^x$；　　(4) $\lim\limits_{x\to\infty}\left[\left(a_1^{\frac{1}{x}}+a_2^{\frac{1}{x}}+\cdots+a_n^{\frac{1}{x}}\right)/n\right]^{nx}$（其中 $a_1,a_2,\cdots,a_n>0$）。`,
      ans: String.raw`(1) 令$h=x-1$。因$x\ln x=h+h^2/2+o(h^2)$，再展开指数得$x^x=1+h+h^2+o(h^2)$。分子首项为$-h^2$，分母为$-h^2/2+o(h^2)$，极限为$2$。
(2) 通分得$\dfrac{x-\ln(1+x)}{x\ln(1+x)}$。上、下分别等价于$x^2/2,x^2$，极限为$1/2$。
(3) $x>0$时底数为$1-\tfrac2\pi\arctan(1/x)$。取对数后用$\ln(1-u)\sim-u$，得到$-\tfrac2\pi\lim x\arctan(1/x)=-2/\pi$，原极限为$e^{-2/\pi}$。
(4) 令$t=1/x\to0$。底数为$1+\frac{t}{n}\sum_{i=1}^n\ln a_i+o(t)$，取对数再乘$n/t$得到$\sum_{i=1}^n\ln a_i+o(1)$。两侧都适用，指数还原得$a_1a_2\cdots a_n$。`,
      exp: String.raw`前两问的低阶项会相消，先通分或展开到二次。后两问都是底数趋于1而指数无界，取对数后只需找底数偏离1的首项。`,
      rubric: [
        {text: String.raw`在1处展开并比较二次项`, score: 3},
        {text: String.raw`通分找出对数差的首项`, score: 3},
        {text: String.raw`用反正切互余关系处理指数`, score: 2},
        {text: String.raw`从平均值展开式还原乘积`, score: 2}
      ]
    },
    {
      id: 'ch3-9-q11',
      point: ['第3章 微分中值定理与导数的应用', '洛必达法则与泰勒公式'],
      type: 'calc',
      score: 10,
      q: String.raw`求下列函数在指定点 $x_0$ 处具有指定阶数及余项的泰勒公式：
(1) $f(x)=x^3\ln x,x_0=1,n=4$，拉格朗日余项；
(2) $f(x)=\arctan x,x_0=0,n=3$，佩亚诺余项；
(3) $f(x)=\mathrm{e}^{\sin x},x_0=0,n=3$，佩亚诺余项；
(4) $f(x)=\ln\cos x,x_0=0,n=6$，佩亚诺余项。`,
      ans: String.raw`(1) 记$h=x-1$。从$f'=3x^2\ln x+x^2$逐次求导得$f''=6x\ln x+5x,\ f'''=6\ln x+11,\ f^{(4)}=6/x,\ f^{(5)}=-6/x^2$。除以对应阶乘，得到$$x^3\ln x=h+\tfrac52h^2+\tfrac{11}6h^3+\tfrac14h^4-\frac{h^5}{20\xi^2},$$其中$\xi$介于1与$x$之间。
(2) $\arctan x$在0处的前三阶导数依次为$1,0,-2$，所以$\arctan x=x-x^3/3+o(x^3)$。
(3) 将$u=\sin x=x-x^3/6+o(x^3)$代入$1+u+u^2/2+u^3/6+o(u^3)$，$-x^3/6$与$x^3/6$相消，得$e^{\sin x}=1+x+x^2/2+o(x^3)$。
(4) 令$v=\cos x-1=-x^2/2+x^4/24-x^6/720+o(x^6)$。它从二次开始，故$\ln(1+v)$写到$v^3$即可。代入$v-v^2/2+v^3/3$得$\ln\cos x=-x^2/2-x^4/12-x^6/45+o(x^6)$。`,
      exp: String.raw`第一问展开中心是1，余项要保留五阶导数取值的位置。后三问可从基本展开式拼出来，尤其注意$e^{\sin x}$的两项三次幂会相消。`,
      rubric: [
        {text: String.raw`给出1处四阶多项式及拉格朗日余项`, score: 3},
        {text: String.raw`求出反正切的三次系数并写余项`, score: 3},
        {text: String.raw`说明复合指数的三次项相消`, score: 2},
        {text: String.raw`将余弦的对数展开到六次`, score: 2}
      ]
    },
    {
      id: 'ch3-9-q12',
      point: ['第3章 微分中值定理与导数的应用', '单调性、极值与最值'],
      type: 'calc',
      score: 10,
      q: String.raw`证明下列不等式：
(1) 当 $0<x_1<x_2<\dfrac{\pi}{2}$ 时，$\dfrac{\tan x_2}{\tan x_1}>\dfrac{x_2}{x_1}$；
(2) 当 $x>0$ 时，$\ln(1+x)>\dfrac{\arctan x}{1+x}$；
(3) 当 $\mathrm{e}<a<b<\mathrm{e}^2$ 时，$\ln^2 b-\ln^2 a>\dfrac{4}{\mathrm{e}^2}(b-a)$。`,
      ans: String.raw`(1) 对$F(x)=\tan x/x$求导并通分，$$F'(x)=\frac{x-\sin x\cos x}{x^2\cos^2 x}=\frac{2x-\sin 2x}{2x^2\cos^2 x}>0,$$因为$0<2x<\pi$时$\sin 2x<2x$。于是$F(x_2)>F(x_1)$，交叉相乘即得。
(2) 设$G(x)=(1+x)\ln(1+x)-\arctan x$。$G(0)=0$且$G'(x)=\ln(1+x)+x^2/(1+x^2)>0$，故$G(x)>0$，除以$1+x$即可。
(3) 令$H(x)=\ln^2x$。在$(e,e^2)$上，$H''(x)=2(1-\ln x)/x^2<0$，所以$H'$递减。中值定理给出$\dfrac{H(b)-H(a)}{b-a}=H'(\xi)>H'(e^2)=4/e^2$。`,
      exp: String.raw`(1) 把同一个自变量的量移到一边，研究$\tan x/x$。(2) 乘掉正分母再求导。(3) 右端含$b-a$，试着给割线斜率找下界。`,
      rubric: [
        {text: String.raw`用$\sin2x<2x$确定商的导数符号`, score: 4},
        {text: String.raw`构造端点值为0且递增的差函数`, score: 3},
        {text: String.raw`给中值点处的导数找下界`, score: 3}
      ]
    },
    {
      id: 'ch3-9-q13',
      point: ['第3章 微分中值定理与导数的应用', '单调性、极值与最值'],
      type: 'calc',
      score: 8,
      q: String.raw`设 $a>1,f(x)=a^x-ax$ 在 $(-\infty,+\infty)$ 内的驻点为 $x(a)$。问 $a$ 为何值时，$x(a)$ 最小？并求出最小值。`,
      ans: String.raw`由$a^x\ln a=a$，两边取对数得$x(a)=1-\ln(\ln a)/\ln a$。令$t=\ln a>0$，求$x(a)$的最小值等价于求$\ln t/t$的最大值。后者的导数为$(1-\ln t)/t^2$，在$t=e$左正右负。因此$a=e^e$时驻点的横坐标最小，为$1-1/e$。`,
      exp: String.raw`先把驻点从关于$x$的方程里解出来。换元$t=\ln a$后，只需在$t>0$上找一个对数与一次函数之商的最大值。`,
      rubric: [
        {text: String.raw`解出驻点横坐标`, score: 3},
        {text: String.raw`确定$\ln t/t$的最大值`, score: 3},
        {text: String.raw`还原参数和最小值`, score: 2}
      ]
    },
    {
      id: 'ch3-9-q14',
      point: ['第3章 微分中值定理与导数的应用', '单调性、极值与最值'],
      type: 'calc',
      score: 6,
      q: String.raw`求椭圆 $x^2-xy+y^2=3$ 上纵坐标最大和最小的点。`,
      ans: String.raw`配方得$(x-y/2)^2+3y^2/4=3$，因此$y^2\le4$，等号要求$x=y/2$。最大纵坐标为2，在$(1,2)$取得；最小纵坐标为$-2$，在$(-1,-2)$取得。`,
      exp: String.raw`只关心$y$能取多大、多小，试着把含$x$的项配成一个平方。它最小取多少？`,
      rubric: [
        {text: String.raw`由椭圆方程给出纵坐标上下界`, score: 3},
        {text: String.raw`检查等号并给出两个点`, score: 3}
      ]
    },
    {
      id: 'ch3-9-q15',
      point: ['第3章 微分中值定理与导数的应用', '微分中值定理'],
      type: 'calc',
      score: 6,
      q: String.raw`求数列 $\{\sqrt[n]{n}\}$ 的最大项。`,
      ans: String.raw`$\ln(x^{1/x})=\ln x/x$的导数为$(1-\ln x)/x^2$，先正后负，在$e$处变号。整数中只需比较2和3。取六次方，$(\sqrt2)^6=8$，$(\sqrt[3]3)^6=9$，所以最大项为第3项$\sqrt[3]3$。`,
      exp: String.raw`把$n$暂时当成正实数。连续函数最高点若不落在整数上，就要比较左右相邻的两个整数。`,
      rubric: [
        {text: String.raw`由导数缩小到两个相邻整数`, score: 3},
        {text: String.raw`准确比较第2、3项`, score: 3}
      ]
    },
    {
      id: 'ch3-9-q16',
      point: ['第3章 微分中值定理与导数的应用', '单调性、极值与最值'],
      type: 'calc',
      score: 6,
      q: String.raw`曲线弧 $y=\sin x$（$0<x<\pi$）上哪一点处的曲率半径最小？求出该点处的曲率半径。`,
      ans: String.raw`在$(0,\pi)$内$\sin x>0$，故$$\rho=\frac{(1+\cos^2x)^{3/2}}{\sin x}\ge1.$$分子至少是1，分母至多是1，二者都在$x=\pi/2$时取1。因此所求点是$(\pi/2,1)$，最小曲率半径是1。`,
      exp: String.raw`先写出曲率半径，分子和分母单独估计。检查分子最小和分母最大能否同时发生。`,
      rubric: [
        {text: String.raw`用导数写出正的曲率半径`, score: 3},
        {text: String.raw`找到能同时取等的点并算最小值`, score: 3}
      ]
    },
    {
      id: 'ch3-9-q17',
      point: ['第3章 微分中值定理与导数的应用', '微分中值定理'],
      type: 'calc',
      score: 6,
      q: String.raw`证明方程 $x^3-5x-2=0$ 只有一个正根，并求此正根的近似值，精确到 $10^{-3}$。`,
      ans: String.raw`代入$x=-2$恰好得0，因此$$x^3-5x-2=(x+2)(x^2-2x-1).$$三个根为$-2,1-\sqrt2,1+\sqrt2$，只有最后一个为正。它约为$2.41421356$，精确到$10^{-3}$为$2.414$。`,
      exp: String.raw`先试能整除常数项的整数。要求正根，找到一个负根也有用，它能让三次方程降成二次。`,
      rubric: [
        {text: String.raw`分解多项式或用单调性证明正根唯一`, score: 3},
        {text: String.raw`求出正根并按千分位取近似值`, score: 3}
      ]
    },
    {
      id: 'ch3-9-q18',
      point: ['第3章 微分中值定理与导数的应用', '微分中值定理'],
      type: 'calc',
      score: 8,
      q: String.raw`设 $f''(x_0)$ 存在，证明：
$$\lim\limits_{h\to0}\frac{f(x_0+h)+f(x_0-h)-2f(x_0)}{h^2}=f''(x_0).$$`,
      ans: String.raw`在$x_0$处作带佩亚诺余项的二阶展开，$$f(x_0\pm h)=f(x_0)\pm hf'(x_0)+\tfrac12 h^2f''(x_0)+o(h^2).$$两式相加再减去$2f(x_0)$，常数项和一次项都消失，余下$h^2f''(x_0)+o(h^2)$。除以$h^2$再令$h\to0$即得。`,
      exp: String.raw`把$x_0+h$和$x_0-h$处的函数值都在$x_0$处展开。相加后一次项抵消，两个二次项恰好拼成完整的二阶导数。`,
      rubric: [
        {text: String.raw`正确写出两个方向的二阶展开`, score: 4},
        {text: String.raw`合并偶次项并消去一次项`, score: 2},
        {text: String.raw`除以$h^2$后处理余项`, score: 2}
      ]
    },
    {
      id: 'ch3-9-q19',
      point: ['第3章 微分中值定理与导数的应用', '微分中值定理'],
      type: 'calc',
      score: 8,
      q: String.raw`设 $f(x)$ 在 $(a,b)$ 内二阶可导，且 $f''(x)\geqslant0$。证明对于 $(a,b)$ 内任意两点 $x_1$、$x_2$ 及 $0\leqslant t\leqslant1$，有
$$f[(1-t)x_1+tx_2]\leqslant(1-t)f(x_1)+tf(x_2).$$`,
      ans: String.raw`由 $x_1,x_2\in(a,b)$ 知 $x_0=(1-t)x_1+tx_2\in(a,b)$，利用泰勒公式有
$f(x_1)=f(x_0)+f'(x_0)(x_1-x_0)+\dfrac{1}{2!}f''(\xi_1)(x_1-x_0)^2,\xi_1$ 介于 $x_1$ 与 $x_0$ 之间；
$f(x_2)=f(x_0)+f'(x_0)(x_2-x_0)+\dfrac{1}{2!}f''(\xi_2)(x_2-x_0)^2,\xi_2$ 介于 $x_2$ 与 $x_0$ 之间.
由 $f''(x)\geqslant0$ 知 $f''(\xi_1)\geqslant0,f''(\xi_2)\geqslant0$，故
$f(x_1)\geqslant f(x_0)+f'(x_0)(x_1-x_0)$ 及 $f(x_2)\geqslant f(x_0)+f'(x_0)(x_2-x_0)$，
因此，
$$\begin{aligned}
(1-t)f(x_1)+tf(x_2)
&\geqslant(1-t)f(x_0)+tf(x_0)+f'(x_0)\left[(1-t)(x_1-x_0)+t(x_2-x_0)\right]\\
&=f(x_0)+f'(x_0)\left[(1-t)x_1+tx_2-x_0\right]=f(x_0),
\end{aligned}$$
即 $f[(1-t)x_1+tx_2]\leqslant(1-t)f(x_1)+tf(x_2)$.`,
      exp: String.raw`把加权平均点当展开中心。分别写两端的泰勒公式，再按相同权重相加，看看两个一次项为什么消失。`,
      rubric: [
        {text: String.raw`在加权平均点分别展开两端函数值`, score: 3},
        {text: String.raw`利用二阶导数非负估计余项`, score: 2},
        {text: String.raw`按权重合并消去一次项`, score: 3}
      ]
    },
    {
      id: 'ch3-9-q20',
      point: ['第3章 微分中值定理与导数的应用', '微分中值定理'],
      type: 'calc',
      score: 8,
      q: String.raw`试确定常数 $a$ 和 $b$，使 $f(x)=x-(a+b\cos x)\sin x$ 为当 $x\to0$ 时关于 $x$ 的 5 阶无穷小。`,
      ans: String.raw`写成$x-a\sin x-\tfrac b2\sin2x$，它是奇函数，展开到五次得$$(1-a-b)x+\frac{a+4b}{6}x^3-\frac{a+16b}{120}x^5+o(x^5).$$前两项要消失，解$a+b=1,\ a+4b=0$得$a=4/3,\ b=-1/3$。此时五次项系数为$1/30\ne0$，故恰为五阶无穷小。`,
      exp: String.raw`利用$\sin x\cos x=\tfrac12\sin2x$，只展开正弦就够了。除了消去低阶项，还要检查五次项确实留下来。`,
      rubric: [
        {text: String.raw`写出一次、三次和五次项系数`, score: 3},
        {text: String.raw`消去低阶项解出两个参数`, score: 3},
        {text: String.raw`检查五次项非零`, score: 2}
      ]
    }
  ]
};
