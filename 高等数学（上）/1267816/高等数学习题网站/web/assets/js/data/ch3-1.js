/* 高等数学第3章 习题3-1 微分中值定理（15题）。 */
export default {
  id: 'ch3-1',
  name: '习题3-1 微分中值定理',
  questions: [
    {
      id: 'ch3-1-q1',
      point: ['第3章 微分中值定理与导数的应用', '微分中值定理'],
      type: 'calc',
      score: 8,
      q: String.raw`验证罗尔定理对函数 $y=\ln\sin x$ 在区间 $\left[\dfrac{\pi}{6},\dfrac{5\pi}{6}\right]$ 上的正确性。`,
      ans: String.raw`在$[\pi/6,5\pi/6]$上，$\sin x\ge1/2$，所以对数有定义且连续，内部可导。两端正弦都等于$1/2$，故两端函数值相同。此时罗尔定理预言区间内有水平切线。实际算出$f'(x)=\cos x/\sin x$，令分子为0，在该区间内恰得$\xi=\pi/2$。`,
      exp: String.raw`先看$\sin x$在整段上是否始终为正。端点函数值相等后，还得找到一条水平切线，才能完成验证。`,
      rubric: [
        {text: String.raw`说明正弦为正及连续、可导条件`, score: 3},
        {text: String.raw`验证端点等值`, score: 2},
        {text: String.raw`求导并找到区间内的零点`, score: 3}
      ]
    },
    {
      id: 'ch3-1-q2',
      point: ['第3章 微分中值定理与导数的应用', '微分中值定理'],
      type: 'calc',
      score: 6,
      q: String.raw`验证拉格朗日中值定理对函数 $y=4x^3-5x^2+x-2$ 在区间 $[0,1]$ 上的正确性。`,
      ans: String.raw`多项式在$[0,1]$上连续、内部可导。因$f(0)=f(1)=-2$，割线斜率为0。与它平行的切线满足$12\xi^2-10\xi+1=0$，解得$\xi=(5\pm\sqrt{13})/12$。两根都在$(0,1)$内，这个例子也说明中值点可以不止一个。`,
      exp: String.raw`先算连接两端的割线斜率。这里两个端点恰好等高，接下来只需求导数的零点。`,
      rubric: [
        {text: String.raw`算出割线斜率为0并检查条件`, score: 2},
        {text: String.raw`列出导数的二次方程`, score: 2},
        {text: String.raw`求出并检验两个中值点`, score: 2}
      ]
    },
    {
      id: 'ch3-1-q3',
      point: ['第3章 微分中值定理与导数的应用', '微分中值定理'],
      type: 'calc',
      score: 8,
      q: String.raw`对函数 $f(x)=\sin x$ 及 $F(x)=x+\cos x$ 在区间 $\left[0,\dfrac{\pi}{2}\right]$ 上验证柯西中值定理的正确性。`,
      ans: String.raw`两个函数在闭区间连续、开区间可导，$F'(x)=1-\sin x$在开区间内为正。右端点处为0不影响定理。端点增量分别是1与$\pi/2-1$，要找的点满足$$\frac{\cos\xi}{1-\sin\xi}=\frac2{\pi-2}.$$令$t=\tan(\xi/2)$。因$0<\xi<\pi/2$，有$0<t<1$，左边化为$(1-t^2)/(1-2t+t^2)=(1+t)/(1-t)$。解得$t=(4-\pi)/\pi$，确实在$(0,1)$内。所求$\xi=2\arctan((4-\pi)/\pi)$。`,
      exp: String.raw`把端点增量之比写出来。求中值点时，$\cos\xi/(1-\sin\xi)$适合用半角代换，分子分母都能约去同一个因子。`,
      rubric: [
        {text: String.raw`检查分母导数在开区间非零`, score: 2},
        {text: String.raw`算出两个函数的增量之比`, score: 2},
        {text: String.raw`化简三角方程并解出半角正切`, score: 2},
        {text: String.raw`还原并检查中值点`, score: 2}
      ]
    },
    {
      id: 'ch3-1-q4',
      point: ['第3章 微分中值定理与导数的应用', '微分中值定理'],
      type: 'calc',
      score: 6,
      q: String.raw`试证明对函数 $y=px^2+qx+r$ 应用拉格朗日中值定理时所求得的点 $\xi$ 总是位于区间的正中间。`,
      ans: String.raw`设区间为$[a,b]$，$a<b$。多项式满足中值定理条件。两端割线的斜率是$$\frac{f(b)-f(a)}{b-a}=p(a+b)+q.$$切线斜率为$2p\xi+q$。两者相等就有$p(2\xi-a-b)=0$。当$p\ne0$时唯一解为$\xi=(a+b)/2$。若$p=0$，函数退化为直线或常数，任意内点都满足，中点仍然可取，但不再唯一。`,
      exp: String.raw`从割线斜率中的$b^2-a^2$提出$b-a$，就会出现端点和$a+b$。最后看看除以$p$需要什么条件。`,
      rubric: [
        {text: String.raw`化简割线斜率`, score: 2},
        {text: String.raw`与切线斜率相等并解出中点`, score: 2},
        {text: String.raw`分清二次函数和$p=0$的情形`, score: 2}
      ]
    },
    {
      id: 'ch3-1-q5',
      point: ['第3章 微分中值定理与导数的应用', '微分中值定理'],
      type: 'calc',
      score: 8,
      q: String.raw`不用求出函数 $f(x)=(x-1)(x-2)(x-3)(x-4)$ 的导数，说明方程 $f'(x)=0$ 有几个实根，并指出它们所在的区间。`,
      ans: String.raw`函数 $f(x)$ 分别在 $[1,2],[2,3],[3,4]$ 上连续，分别在 $(1,2),(2,3),(3,4)$ 内可导，且 $f(1)=f(2)=f(3)=f(4)=0$. 由罗尔定理知至少存在 $\xi_1\in(1,2),\xi_2\in(2,3)$，$\xi_3\in(3,4)$，使
$$f'(\xi_1)=f'(\xi_2)=f'(\xi_3)=0.$$
即方程 $f'(x)=0$ 至少有三个实根，又方程 $f'(x)=0$ 为三次方程，故它至多有三个实根，因此方程 $f'(x)=0$ 有且仅有三个实根，它们分别位于区间 $(1,2),(2,3),(3,4)$ 内.`,
      exp: String.raw`相邻两个零点之间至少有几个导数零点？这只给了下限，还要从多项式次数找上限。`,
      rubric: [
        {text: String.raw`找出四个零点`, score: 2},
        {text: String.raw`在三个互不重叠的开区间内各用一次罗尔定理`, score: 3},
        {text: String.raw`由导数为三次多项式排除更多实根`, score: 3}
      ]
    },
    {
      id: 'ch3-1-q6',
      point: ['第3章 微分中值定理与导数的应用', '微分中值定理'],
      type: 'calc',
      score: 8,
      q: String.raw`证明恒等式：$\arcsin x+\arccos x=\dfrac{\pi}{2}$（$-1\leqslant x\leqslant1$）。`,
      ans: String.raw`设$F(x)=\arcsin x+\arccos x$。在$(-1,1)$内，两项导数为$\pm1/\sqrt{1-x^2}$，恰好相消。任取区间内两点，拉格朗日中值定理给出它们的函数值之差为0，所以$F$为常数。取$x=0$得$F(0)=\pi/2$。两项在端点都连续，故等式也延伸到$x=\pm1$。`,
      exp: String.raw`把两个反三角函数的和看作一个函数。导数能确定它是否变化，具体的常数要靠代入一点来确定。注意两个端点。`,
      rubric: [
        {text: String.raw`在开区间内证明导数恒为0`, score: 3},
        {text: String.raw`由中值定理推出常数并代点定值`, score: 3},
        {text: String.raw`用连续性补上端点`, score: 2}
      ]
    },
    {
      id: 'ch3-1-q7',
      point: ['第3章 微分中值定理与导数的应用', '微分中值定理'],
      type: 'calc',
      score: 8,
      q: String.raw`若方程 $a_0x^n+a_1x^{n-1}+\cdots+a_{n-1}x=0$ 有一个正根 $x=x_0$，证明方程 $a_0nx^{n-1}+a_1(n-1)x^{n-2}+\cdots+a_{n-1}=0$ 必有一个小于 $x_0$ 的正根。`,
      ans: String.raw`取函数 $f(x)=a_0x^n+a_1x^{n-1}+\cdots+a_{n-1}x$. $f(x)$ 在 $[0,x_0]$ 上连续，在 $(0,x_0)$ 内可导，且 $f(0)=f(x_0)=0$，由罗尔定理知至少存在一点 $\xi\in(0,x_0)$，使 $f'(\xi)=0$，即方程 $a_0nx^{n-1}+a_1(n-1)x^{n-2}+\cdots+a_{n-1}=0$ 必有一个小于 $x_0$ 的正根.`,
      exp: String.raw`第二个多项式正是第一个的导数。要用罗尔定理还差另一个零点，观察原多项式的常数项。`,
      rubric: [
        {text: String.raw`识别导数多项式`, score: 2},
        {text: String.raw`找到$0,x_0$两个等值点`, score: 2},
        {text: String.raw`在两点之间用罗尔定理，得到正根的范围`, score: 4}
      ]
    },
    {
      id: 'ch3-1-q8',
      point: ['第3章 微分中值定理与导数的应用', '微分中值定理'],
      type: 'calc',
      score: 8,
      q: String.raw`若函数 $f(x)$ 在 $(a,b)$ 内具有二阶导数，且 $f(x_1)=f(x_2)=f(x_3)$，其中 $a<x_1<x_2<x_3<b$，证明：在 $(x_1,x_3)$ 内至少有一点 $\xi$，使得 $f''(\xi)=0$。`,
      ans: String.raw`先在$[x_1,x_2]$和$[x_2,x_3]$上分别用罗尔定理。端点等高，所以得到$u\in(x_1,x_2)$、$v\in(x_2,x_3)$，满足$f'(u)=f'(v)=0$。分开取区间很重要，这保证了$u<v$。由于$f$二阶可导，$f'$在$[u,v]$上连续且内部可导，再用罗尔定理得到$\xi\in(u,v)\subset(x_1,x_3)$，使$f''(\xi)=0$。`,
      exp: String.raw`想得到$f''$的零点，先找$f'$的两个零点。三个等高点能分成哪两个相邻的小区间？`,
      rubric: [
        {text: String.raw`在两个区间分别找到一阶导数零点`, score: 3},
        {text: String.raw`保证两点不同并说明$f'$连续可导`, score: 2},
        {text: String.raw`再用罗尔定理并给出$\xi$范围`, score: 3}
      ]
    },
    {
      id: 'ch3-1-q9',
      point: ['第3章 微分中值定理与导数的应用', '微分中值定理'],
      type: 'calc',
      score: 6,
      q: String.raw`设 $a>b>0,n>1$，证明：
$$nb^{n-1}(a-b)<a^n-b^n<na^{n-1}(a-b).$$`,
      ans: String.raw`取函数 $f(x)=x^n,f(x)$ 在 $[b,a]$ 上连续，在 $(b,a)$ 内可导，由拉格朗日中值定理知，至少存在一点 $\xi\in(b,a)$，使
$$f(a)-f(b)=f'(\xi)(a-b),$$
即 $a^n-b^n=n\xi^{n-1}(a-b)$. 又 $0<b<\xi<a,n>1$，故
$$0<b^{n-1}<\xi^{n-1}<a^{n-1}.$$
因此
$$nb^{n-1}(a-b)<n\xi^{n-1}(a-b)<na^{n-1}(a-b),$$
即 $nb^{n-1}(a-b)<a^n-b^n<na^{n-1}(a-b)$.`,
      exp: String.raw`把不等式三边除以正数$a-b$。中间是一条割线的斜率，左右两边刚好是两个端点的切线斜率。`,
      rubric: [
        {text: String.raw`对$x^n$使用拉格朗日中值定理`, score: 2},
        {text: String.raw`由$n>1$判断导数递增`, score: 2},
        {text: String.raw`用端点导数夹住割线斜率`, score: 2}
      ]
    },
    {
      id: 'ch3-1-q10',
      point: ['第3章 微分中值定理与导数的应用', '微分中值定理'],
      type: 'calc',
      score: 8,
      q: String.raw`设 $a>b>0$，证明：
$$\frac{a-b}{a}<\ln\frac{a}{b}<\frac{a-b}{b}.$$`,
      ans: String.raw`取函数 $f(x)=\ln x,f(x)$ 在 $[b,a]$ 上连续，在 $(b,a)$ 内可导，由拉格朗日中值定理知，至少存在一点 $\xi\in(b,a)$，使
$$f(a)-f(b)=f'(\xi)(a-b),$$
即 $\ln a-\ln b=\dfrac{1}{\xi}(a-b)$. 又 $0<b<\xi<a$，故 $0<\dfrac{1}{a}<\dfrac{1}{\xi}<\dfrac{1}{b}$，因此
$$\frac{a-b}{a}<\frac{a-b}{\xi}<\frac{a-b}{b},$$
即 $\dfrac{a-b}{a}<\ln\dfrac{a}{b}<\dfrac{a-b}{b}$.`,
      exp: String.raw`把对数的商改成两个对数之差。比较$\ln x$的割线和切线斜率时，注意倒数在正半轴上递减。`,
      rubric: [
        {text: String.raw`用$\ln a-\ln b$写出中值定理等式`, score: 3},
        {text: String.raw`从$b<\xi<a$推出$1/a<1/\xi<1/b$`, score: 3},
        {text: String.raw`乘回正的区间长度`, score: 2}
      ]
    },
    {
      id: 'ch3-1-q11',
      point: ['第3章 微分中值定理与导数的应用', '单调性、极值与最值'],
      type: 'calc',
      score: 10,
      q: String.raw`证明下列不等式：
(1) $|\arctan a-\arctan b|\leqslant|a-b|$；
(2) 当 $x>1$ 时，$\mathrm{e}^x>\mathrm{e}x$。`,
      ans: String.raw`(1) 当 $a=b$ 时，显然成立. 当 $a\neq b$ 时，取函数 $f(x)=\arctan x,f(x)$ 在 $[a,b]$ 或 $[b,a]$ 上连续，在 $(a,b)$ 或 $(b,a)$ 内可导，由拉格朗日中值定理知，至少存在一点 $\xi\in(a,b)$ 或 $(b,a)$，使
$$f(a)-f(b)=f'(\xi)(a-b),$$
即 $\arctan a-\arctan b=\dfrac{1}{1+\xi^2}(a-b)$，故
$$|\arctan a-\arctan b|=\frac{1}{1+\xi^2}|a-b|\leqslant|a-b|.$$
(2) 取函数 $f(t)=\mathrm{e}^t,f(t)$ 在 $[1,x]$ 上连续，在 $(1,x)$ 内可导. 由拉格朗日中值定理知，至少存在一点 $\xi\in(1,x)$，使
$$f(x)-f(1)=f'(\xi)(x-1),$$
即 $\mathrm{e}^x-\mathrm{e}=\mathrm{e}^{\xi}(x-1)$. 又，$1<\xi<x$，故 $\mathrm{e}^{\xi}>\mathrm{e}$，因此
$$\mathrm{e}^x-\mathrm{e}>\mathrm{e}(x-1),$$
即 $\mathrm{e}^x>x\cdot\mathrm{e}$.`,
      exp: String.raw`(1)要控制函数值之差，先找导数绝对值的上界。(2)把$e^x$与$ex$看成曲线和一条直线，观察它们在哪一点相切。`,
      rubric: [
        {text: String.raw`(1)处理相等情形，写出中值点`, score: 2},
        {text: String.raw`(1)用导数绝对值不超过1估计`, score: 3},
        {text: String.raw`(2)选区间$[1,x]$`, score: 2},
        {text: String.raw`(2)用$e^\xi>e$推出严格不等式`, score: 3}
      ]
    },
    {
      id: 'ch3-1-q12',
      point: ['第3章 微分中值定理与导数的应用', '微分中值定理'],
      type: 'calc',
      score: 6,
      q: String.raw`证明方程 $x^5+x-1=0$ 只有一个正根。`,
      ans: String.raw`设$F(x)=x^5+x-1$，它连续且$F(0)=-1<0<F(1)=1$，故$(0,1)$内有一正根。如果还有另一个根，由罗尔定理，两根之间就应有一点满足$F'=0$。但$F'(x)=5x^4+1\ge1$，不可能为零。所以找到的正根是唯一的。`,
      exp: String.raw`“只有一个”分两件事。先代两个简单的数找到变号区间，再想两个不同零点会迫使导数在哪里取什么值。`,
      rubric: [
        {text: String.raw`用连续性和异号证明存在正根`, score: 3},
        {text: String.raw`用导数恒正或罗尔定理证明唯一`, score: 3}
      ]
    },
    {
      id: 'ch3-1-q13',
      point: ['第3章 微分中值定理与导数的应用', '微分中值定理'],
      type: 'calc',
      score: 8,
      q: String.raw`设 $f(x),g(x)$ 在 $[a,b]$ 上连续，在 $(a,b)$ 内可导，证明在 $(a,b)$ 内有一点 $\xi$，使
$$\begin{vmatrix}f(a)&f(b)\\g(a)&g(b)\end{vmatrix}=(b-a)\begin{vmatrix}f(a)&f'(\xi)\\g(a)&g'(\xi)\end{vmatrix}.$$`,
      ans: String.raw`右边两个导数要在同一点取值，因此把它们放进同一个函数处理。固定行列式的第一列，只让第二列变化，令$$F(x)=f(a)g(x)-g(a)f(x).$$这样$F(a)=0$，而$F(b)$正是左边的行列式。它在$[a,b]$上连续、内部可导，由拉格朗日中值定理有$$F(b)-F(a)=(b-a)[f(a)g'(\xi)-g(a)f'(\xi)].$$把括号写回二阶行列式就是所求，且两个导数共用一个$\xi\in(a,b)$。`,
      exp: String.raw`如果分别对$f$和$g$用中值定理，找到的点未必相同。想办法让整个行列式成为一个函数，且在$a$处自动为0。`,
      rubric: [
        {text: String.raw`固定第一列构造一个函数`, score: 3},
        {text: String.raw`说明其两个端点值和导数`, score: 2},
        {text: String.raw`用一次中值定理得到同一个$\xi$`, score: 3}
      ]
    },
    {
      id: 'ch3-1-q14',
      point: ['第3章 微分中值定理与导数的应用', '微分中值定理'],
      type: 'calc',
      score: 8,
      q: String.raw`证明：若函数 $f(x)$ 在 $(-\infty,+\infty)$ 内满足关系式 $f'(x)=f(x)$，且 $f(0)=1$，则 $f(x)=\mathrm{e}^x$。`,
      ans: String.raw`尝试给$f$乘一个函数$u$。希望$(uf)'=u(f'-f)$，对比$u'f+uf'$就要求$u'=-u$，所以选$u=e^{-x}$。这样$(e^{-x}f(x))'=e^{-x}(f'-f)=0$。由中值定理，$e^{-x}f(x)$在实数轴上是常数，代入0得常数为1，故$f(x)=e^x$。`,
      exp: String.raw`把条件改成$f'-f=0$。要让它看起来像一个乘积的导数，另一个因子应满足“求导后等于自身的相反数”。`,
      rubric: [
        {text: String.raw`构造能消去$f'-f$的乘积或商`, score: 3},
        {text: String.raw`说明导数为0故为常数`, score: 3},
        {text: String.raw`代入初值得到原函数`, score: 2}
      ]
    },
    {
      id: 'ch3-1-q15',
      point: ['第3章 微分中值定理与导数的应用', '微分中值定理'],
      type: 'calc',
      score: 8,
      q: String.raw`设函数 $y=f(x)$ 在 $x=0$ 的某邻域内具有 $n$ 阶导数，且 $f(0)=f'(0)=\cdots=f^{(n-1)}(0)=0$，试用柯西中值定理证明：
$$\frac{f(x)}{x^n}=\frac{f^{(n)}(\theta x)}{n!}\quad(0<\theta<1).$$`,
      ans: String.raw`取邻域内$x\ne0$，记$t_0=x$。因为$f(0)=0$，第一次对$f(t)$和$t^n$用柯西中值定理，得$$\frac{f(x)}{x^n}=\frac{f'(t_1)}{nt_1^{n-1}},$$其中$t_1$在0与$x$之间。若$n=1$，第一步已经完成。若$n>1$，则$f'(0)=0$，所以还能在0与$t_1$之间继续用同一办法。
一般地，在第$k$步用$f^{(k-1)}(t)$和$t^{n-k+1}$。二者在0处都为0，后者的导数在开区间内不为0。每一步引入一个更靠近0的$t_k$，分母多一个系数$n-k+1$，幂次少一。做满$n$次得到$f^{(n)}(t_n)/n!$。因为$t_n$严格介于0与$x$之间，即使$x<0$也有$0<t_n/x<1$。令$\theta=t_n/x$即得结论。`,
      exp: String.raw`分子和分母在0处同时为0。用一次柯西中值定理后，分母幂次降一，分子导数阶数升一。哪些条件能让这个过程重复下去？`,
      rubric: [
        {text: String.raw`把原商写成两增量之比`, score: 2},
        {text: String.raw`正确写出第一次柯西中值定理`, score: 2},
        {text: String.raw`说明可重复的条件和阶乘来源`, score: 3},
        {text: String.raw`两种符号下都得到$0<\theta<1$`, score: 1}
      ]
    }
  ]
};
