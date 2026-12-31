/* 高等数学（上）第1章 习题 1-10 闭区间上连续函数的性质（8题）。 */
export default {
  id: 'ch1-10',
  name: '习题 1-10 闭区间上连续函数的性质',
  questions: [
    {
      id: 'ch1-10-q1',
      point: ['第1章 函数与极限', '连续与间断'],
      type: 'calc',
      score: 5,
      q: String.raw`*1. 假设函数 $f(x)$ 在闭区间 $[0,1]$ 上连续，并且对 $[0,1]$ 上任一点 $x$ 有 $0\le f(x)\le1$。试证明 $[0,1]$ 中必存在一点 $c$，使得 $f(c)=c$（$c$ 称为函数 $f(x)$ 的不动点）。`,
      ans: String.raw`令 $F(x)=f(x)-x$，则 $F(x)$ 在 $[0,1]$ 上连续，且
$$F(0)=f(0)\ge0,\quad F(1)=f(1)-1\le0.$$
若 $F(0)=0$，则 $c=0$ 满足 $f(c)=c$；若 $F(1)=0$，则 $c=1$ 满足 $f(c)=c$。
若 $F(0)>0$ 且 $F(1)<0$，由零点定理，存在 $c\in(0,1)$ 使 $F(c)=0$，即 $f(c)=c$。
综上，$[0,1]$ 中必存在 $f(x)$ 的不动点。`,
      exp: String.raw`画出直线$y=x$，看曲线在两个端点分别位于直线哪一侧。把“相交”翻译成一个连续函数“取到0”，还要考虑端点已经相交的情形。`,
      rubric: [
        {text: String.raw`构造 $F(x)=f(x)-x$ 并说明其在 $[0,1]$ 上连续，2分`, score: 2},
        {text: String.raw`计算 $F(0)\ge0$、$F(1)\le0$，2分`, score: 2},
        {text: String.raw`分端点为零与异号两种情况用零点定理下结论，1分`, score: 1}
      ]
    },
    {
      id: 'ch1-10-q2',
      point: ['第1章 函数与极限', '连续与间断'],
      type: 'calc',
      score: 4,
      q: String.raw`*2. 证明方程 $x^5-3x=1$ 至少有一个根介于 $1$ 和 $2$ 之间。`,
      ans: String.raw`设 $f(x)=x^5-3x-1$，则 $f(x)$ 在闭区间 $[1,2]$ 上连续，且
$$f(1)=1-3-1=-3<0,\quad f(2)=32-6-1=25>0.$$
由零点定理，存在 $\xi\in(1,2)$ 使 $f(\xi)=0$，即 $\xi$ 是原方程的根。`,
      exp: String.raw`把等号右边的1移到左边。只需在给定区间的两个端点算符号，题目没有要求找出根的数值或证明唯一性。`,
      rubric: [
        {text: String.raw`设 $f(x)=x^5-3x-1$ 并指出在 $[1,2]$ 上连续，1分`, score: 1},
        {text: String.raw`算出 $f(1)=-3<0$，$f(2)=25>0$，2分`, score: 2},
        {text: String.raw`用零点定理得出结论，1分`, score: 1}
      ]
    },
    {
      id: 'ch1-10-q3',
      point: ['第1章 函数与极限', '连续与间断'],
      type: 'calc',
      score: 5,
      q: String.raw`*3. 证明方程 $x=a\sin x+b$，其中 $a>0$，$b>0$，至少有一个正根，并且它不超过 $a+b$。`,
      ans: String.raw`设 $f(x)=x-a\sin x-b$，则 $f(x)$ 在闭区间 $[0,a+b]$ 上连续，且
$$f(0)=-b<0,\quad f(a+b)=a+b-a\sin(a+b)-b=a[1-\sin(a+b)].$$
因为 $\sin(a+b)\le1$，所以 $f(a+b)\ge0$。
若 $f(a+b)>0$，由零点定理，存在 $\xi\in(0,a+b)$ 使 $f(\xi)=0$，$\xi$ 是正根且小于 $a+b$；
若 $f(a+b)=0$，则 $\xi=a+b$ 本身就是满足条件的正根。
所以方程至少有一个不超过 $a+b$ 的正根。`,
      exp: String.raw`为什么上界会是$a+b$？看看$a\sin x+b$可能取得的最大值。把方程两边的差放在0与这个上界处比较，右端点有可能刚好就是根。`,
      rubric: [
        {text: String.raw`设 $f(x)=x-a\sin x-b$ 并说明在 $[0,a+b]$ 上连续，1分`, score: 1},
        {text: String.raw`$f(0)=-b<0$，1分`, score: 1},
        {text: String.raw`$f(a+b)=a[1-\sin(a+b)]\ge0$，2分`, score: 2},
        {text: String.raw`分 $>0$ 与 $=0$ 两种情形用零点定理下结论，1分`, score: 1}
      ]
    },
    {
      id: 'ch1-10-q4',
      point: ['第1章 函数与极限', '函数'],
      type: 'calc',
      score: 5,
      q: String.raw`*4. 证明任一最高次幂的指数为奇数的代数方程
$$a_0x^{2n+1}+a_1x^{2n}+\cdots+a_{2n}x+a_{2n+1}=0$$
至少有一实根，其中 $a_0,a_1,\cdots,a_{2n+1}$ 均为常数，$n\in\mathbf{N}$。`,
      ans: String.raw`记左端多项式为$P(x)$。最高次项的系数$a_0\ne0$。对$x\ne0$，有$$P(x)=x^{2n+1}\left(a_0+\frac{a_1}x+\cdots+\frac{a_{2n+1}}{x^{2n+1}}\right).$$当$|x|$足够大时，括号内趋近$a_0$，在两端都与$a_0$同号。外面的奇次幂在$X$和$-X$处却异号，所以可取足够大的正数$X$使$P(-X)P(X)<0$。多项式在$[-X,X]$上连续，由零点定理，开区间内至少有一实根。`,
      exp: String.raw`想用零点定理，得先找到有限的两个点使多项式异号。把最高次幂提出，看剩下的括号在正负两端是否趋于同一个非零数。`,
      rubric: [
        {text: String.raw`指出 $f(x)$ 连续且最高次项系数 $a_0\ne0$，1分`, score: 1},
        {text: String.raw`说明 $x\to\pm\infty$ 时 $f(x)$ 与 $a_0x^{2n+1}$ 同号、两端异号，2分`, score: 2},
        {text: String.raw`取充分大的 $X$ 使 $f(\pm X)$ 异号并用零点定理，2分`, score: 2}
      ]
    },
    {
      id: 'ch1-10-q5',
      point: ['第1章 函数与极限', '连续与间断'],
      type: 'calc',
      score: 5,
      q: String.raw`*5. 若 $f(x)$ 在 $[a,b]$ 上连续，$a<x_1<x_2<\cdots<x_n<b\ (n\ge3)$，则在 $(x_1,x_n)$ 内至少有一点 $\xi$，使
$$f(\xi)=\frac{f(x_1)+f(x_2)+\cdots+f(x_n)}{n}.$$`,
      ans: String.raw`记这$n$个数的平均值为$c$。若它们全相同，$f(x_2)=c$，而$n\ge3$保证$x_2$确实在开区间内。
若不全相同，一定有$f(x_i)<c<f(x_j)$。否则所有值都在平均值的同一侧且至少一个严格不等，求和就不可能是$nc$。函数在$x_i$和$x_j$之间连续，介值定理给出严格介于两点之间的$\xi$使$f(\xi)=c$。无论哪一个点在左边，$\xi$都属于$(x_1,x_n)$。`,
      exp: String.raw`只比较给出的$n$个函数值就够了。若有两个不同，平均值会落在哪里？若全相同，题目给出的$n\ge3$能帮你直接挑一个内点。`,
      rubric: [
        {text: String.raw`不全相等时证明有样本值分居平均值两侧`, score: 2},
        {text: String.raw`应用介值定理并说明取值点在开区间内`, score: 2},
        {text: String.raw`处理全相等并说明$n\ge3$的作用`, score: 1}
      ]
    },
    {
      id: 'ch1-10-q6',
      point: ['第1章 函数与极限', '连续与间断'],
      type: 'calc',
      score: 6,
      q: String.raw`*6. 设函数 $f(x)$ 对于闭区间 $[a,b]$ 上的任意两点 $x,y$，恒有 $|f(x)-f(y)|\le L|x-y|$，其中 $L$ 为正常数，且 $f(a)\cdot f(b)<0$。证明：至少有一点 $\xi\in(a,b)$，使得 $f(\xi)=0$。`,
      ans: String.raw`先证 $f(x)$ 在 $[a,b]$ 上连续。任取 $x_0\in[a,b]$，对任意 $\varepsilon>0$，取 $\delta=\dfrac{\varepsilon}{L}$。当 $x\in[a,b]$ 且 $|x-x_0|<\delta$ 时，
$$|f(x)-f(x_0)|\le L|x-x_0|<L\cdot\frac{\varepsilon}{L}=\varepsilon,$$
所以 $f(x)$ 在 $x_0$ 连续。由 $x_0$ 的任意性，$f(x)$ 在 $[a,b]$ 上连续。
又 $f(a)f(b)<0$，说明 $f(a)$ 与 $f(b)$ 异号。由零点定理，存在 $\xi\in(a,b)$ 使 $f(\xi)=0$。`,
      exp: String.raw`端点异号已经给出，零点定理还缺连续性。固定$y=x_0$，看题设不等式怎样把函数值误差变成自变量误差。`,
      rubric: [
        {text: String.raw`取 $\delta=\dfrac{\varepsilon}{L}$ 并验证连续性定义，3分`, score: 3},
        {text: String.raw`指出 $f$ 在 $[a,b]$ 上连续，1分`, score: 1},
        {text: String.raw`由 $f(a)f(b)<0$ 及零点定理得 $\xi\in(a,b)$，2分`, score: 2}
      ]
    },
    {
      id: 'ch1-10-q7',
      point: ['第1章 函数与极限', '连续与间断'],
      type: 'calc',
      score: 5,
      q: String.raw`*7. 证明：若 $f(x)$ 在 $(-\infty,+\infty)$ 内连续，且 $\lim\limits_{x\to\infty}f(x)$ 存在，则 $f(x)$ 必在 $(-\infty,+\infty)$ 内有界。`,
      ans: String.raw`设 $\lim\limits_{x\to\infty}f(x)=A$。取 $\varepsilon=1$，存在 $X>0$，当 $|x|>X$ 时 $|f(x)-A|<1$，于是
$$|f(x)|\le|f(x)-A|+|A|<|A|+1.$$
又 $f(x)$ 在闭区间 $[-X,X]$ 上连续，由有界性定理，存在 $M_1>0$，使 $|f(x)|\le M_1$ 对一切 $x\in[-X,X]$ 成立。
取 $M=\max\{M_1,|A|+1\}$，则对一切 $x\in(-\infty,+\infty)$ 有 $|f(x)|\le M$，所以 $f(x)$ 在 $(-\infty,+\infty)$ 内有界。`,
      exp: String.raw`一个条件管远处，另一个条件管中间。先用有限极限圈住两端，再看没被覆盖的部分恰好是什么区间。`,
      rubric: [
        {text: String.raw`取 $\varepsilon=1$ 得 $|x|>X$ 时 $|f(x)|<|A|+1$，2分`, score: 2},
        {text: String.raw`在 $[-X,X]$ 上用有界性定理得 $|f(x)|\le M_1$，2分`, score: 2},
        {text: String.raw`取 $M=\max\{M_1,|A|+1\}$ 并下结论，1分`, score: 1}
      ]
    },
    {
      id: 'ch1-10-q8',
      point: ['第1章 函数与极限', '连续与间断'],
      type: 'calc',
      score: 5,
      q: String.raw`*8. 在什么条件下，$(a,b)$ 内的连续函数 $f(x)$ 为一致连续？`,
      ans: String.raw`在有限开区间$(a,b)$上，充要条件是$f(a^+)$和$f(b^-)$都存在且有限。
充分性。用这两个单侧极限补上端点值，得到$[a,b]$上的连续函数。闭区间上的连续函数一致连续，限制回$(a,b)$后，同一个$\delta$仍管用。
必要性。若$f$一致连续，任给$\varepsilon>0$，存在与位置无关的$\delta>0$。任意两点$x,y$只要都在$(a,b)$内且离$a$小于$\delta$，就有$|x-y|<\delta$，从而$|f(x)-f(y)|<\varepsilon$。这正是右极限存在的柯西条件。靠近$b$时也一样，故两端都能补成有限值。`,
      exp: String.raw`开区间内部已经连续，难处只可能在两端。若能给两个端点补上函数值，就能用闭区间定理。反过来想，两列都靠近左端点，函数值还能相隔很远吗？`,
      rubric: [
        {text: String.raw`给出两个有限单侧极限的条件`, score: 1},
        {text: String.raw`补齐端点并应用闭区间上的一致连续性`, score: 2},
        {text: String.raw`用端点附近任意两点的函数值之差证明必要性`, score: 2}
      ]
    }
  ]
};
