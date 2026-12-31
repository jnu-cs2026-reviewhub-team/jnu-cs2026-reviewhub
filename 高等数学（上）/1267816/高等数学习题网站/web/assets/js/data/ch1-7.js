/* 高等数学（上）第1章 习题 1-7 无穷小的比较（6题）。 */
export default {
  id: 'ch1-7',
  name: '习题 1-7 无穷小的比较',
  questions: [
    {
      id: 'ch1-7-q1',
      point: ['第1章 函数与极限', '函数极限与无穷小'],
      type: 'calc',
      score: 3,
      q: String.raw`1. 当 $x\to0$ 时，$2x-x^2$ 与 $x^2-x^3$ 相比，哪一个是高阶无穷小？`,
      ans: String.raw`因为
$$\lim_{x\to0}\frac{x^2-x^3}{2x-x^2}=\lim_{x\to0}\frac{x(1-x)}{2-x}=0,$$
所以当 $x\to0$ 时，$x^2-x^3$ 是比 $2x-x^2$ 高阶的无穷小。`,
      exp: String.raw`两个式子都含$x$，先各提一个$x$出来。若把还剩$x$因子的那个式子放在分子，商会趋向哪里？`,
      rubric: [
        {text: String.raw`正确作比并求出极限为 $0$，2分`, score: 2},
        {text: String.raw`结论：$x^2-x^3$ 是高阶无穷小，1分`, score: 1}
      ]
    },
    {
      id: 'ch1-7-q2',
      point: ['第1章 函数与极限', '函数极限与无穷小'],
      type: 'calc',
      score: 3,
      q: String.raw`2. 当 $x\to0$ 时，$(1-\cos x)^2$ 与 $\sin^2x$ 相比，哪一个是高阶无穷小？`,
      ans: String.raw`利用$\sin^2x=(1-\cos x)(1+\cos x)$，在0附近约掉公共因子得$$\frac{(1-\cos x)^2}{\sin^2x}=\frac{1-\cos x}{1+\cos x}\longrightarrow\frac02=0.$$所以$(1-\cos x)^2$比$\sin^2x$更快趋于0，是高阶无穷小。`,
      exp: String.raw`这里有两个平方。先用$1-\cos^2x$替换$\sin^2x$，就能在分母里找到与分子相同的因子。`,
      rubric: [
        {text: String.raw`正确作比，化简并求出比值极限`, score: 2},
        {text: String.raw`指出趋于0更快的是$(1-\cos x)^2$`, score: 1}
      ]
    },
    {
      id: 'ch1-7-q3',
      point: ['第1章 函数与极限', '函数极限与无穷小'],
      type: 'calc',
      score: 4,
      q: String.raw`3. 当 $x\to1$ 时，无穷小 $1-x$ 和 (1) $1-x^3$，(2) $\dfrac{1}{2}(1-x^2)$ 是否同阶，是否等价？`,
      ans: String.raw`(1) $\lim\limits_{x\to1}\dfrac{1-x}{1-x^3}=\lim\limits_{x\to1}\dfrac{1}{1+x+x^2}=\dfrac{1}{3}$，是同阶无穷小，但不等价。
(2) $\lim\limits_{x\to1}\dfrac{1-x}{\frac{1}{2}(1-x^2)}=\lim\limits_{x\to1}\dfrac{2}{1+x}=1$，是同阶无穷小，也是等价无穷小。`,
      exp: String.raw`同阶只要求比值趋于非零常数，等价还要求这个常数恰为1。把两处分母都分解出$1-x$，剩下的系数决定区别。`,
      rubric: [
        {text: String.raw`(1) 比值极限为 $\dfrac{1}{3}$，判断同阶不等价，2分`, score: 2},
        {text: String.raw`(2) 比值极限为 $1$，判断同阶且等价，2分`, score: 2}
      ]
    },
    {
      id: 'ch1-7-q4',
      point: ['第1章 函数与极限', '函数极限与无穷小'],
      type: 'calc',
      score: 4,
      q: String.raw`4. 证明：当 $x\to0$ 时，有
(1) $\arctan x\sim x$；
(2) $\sec x-1\sim\dfrac{x^2}{2}$。`,
      ans: String.raw`(1) 令 $x=\tan t$，则 $t=\arctan x$，当 $x\to0$ 时 $t\to0$。于是
$$\lim_{x\to0}\frac{\arctan x}{x}=\lim_{t\to0}\frac{t}{\tan t}=\lim_{t\to0}\left(\frac{t}{\sin t}\cdot\cos t\right)=1,$$
所以 $\arctan x\sim x\ (x\to0)$。
(2) 因为
$$\sec x-1=\frac{1-\cos x}{\cos x},$$
而 $1-\cos x\sim\dfrac{x^2}{2}$，$\lim\limits_{x\to0}\cos x=1$，所以
$$\lim_{x\to0}\frac{\sec x-1}{\frac{x^2}{2}}=\lim_{x\to0}\frac{1-\cos x}{\frac{x^2}{2}}\cdot\frac{1}{\cos x}=1,$$
即 $\sec x-1\sim\dfrac{x^2}{2}\ (x\to0)$。`,
      exp: String.raw`遇到反正切，直接把它命名为一个小角，换元后就能用$\sin t/t$。遇到正割，先写成余弦的倒数，通分后会出现$1-\cos x$。`,
      rubric: [
        {text: String.raw`(1) 正确换元并求出比值极限为 $1$，2分`, score: 2},
        {text: String.raw`(2) 化为 $\dfrac{1-\cos x}{\cos x}$ 并求出比值极限为 $1$，2分`, score: 2}
      ]
    },
    {
      id: 'ch1-7-q5',
      point: ['第1章 函数与极限', '极限运算与重要极限'],
      type: 'calc',
      score: 8,
      q: String.raw`5. 利用等价无穷小的性质，求下列极限：
(1) $\lim\limits_{x\to0}\dfrac{\tan3x}{2x}$；
(2) $\lim\limits_{x\to0}\dfrac{\sin(x^n)}{(\sin x)^m}$（$n,m$ 为正整数）；
(3) $\lim\limits_{x\to0}\dfrac{\tan x-\sin x}{\sin^3x}$；
(4) $\lim\limits_{x\to0}\dfrac{\sin x-\tan x}{(\sqrt[3]{1+x^2}-1)(\sqrt{1+\sin x}-1)}$。`,
      ans: String.raw`(1)$\tan3x\sim3x$，约去$x$得$3/2$。
(2)分子等价于$x^n$，分母等价于$x^m$，所以只需看$x^{n-m}$。$n>m$时极限为0，$n=m$时为1。$n<m$时绝对值趋于无穷，若$m-n$为偶数，两侧都趋于$+\infty$，若为奇数，左负右正。
(3)若直接把$\tan x$和$\sin x$都换成$x$，相减后恰好把需要比较的量抹掉了。先提公因子，$$\tan x-\sin x=\sin x\frac{1-\cos x}{\cos x}\sim x\frac{x^2}2.$$分母$\sin^3x\sim x^3$，故极限为$1/2$。
(4)分子与(3)仅差一个负号，等价于$-x^3/2$。用立方差和平方差分别处理分母，令$u=\sqrt[3]{1+x^2}$，则$$u-1=\frac{x^2}{u^2+u+1}\sim\frac{x^2}3,\qquad\sqrt{1+\sin x}-1=\frac{\sin x}{\sqrt{1+\sin x}+1}\sim\frac x2.$$分母等价于$x^3/6$，极限为$(-1/2)/(1/6)=-3$。`,
      exp: String.raw`第(3)(4)问只差分子的正负号。先把正切与正弦的差改写成乘积，再替换等价无穷小。若一开始就把两项都换成$x$，那一减到底丢了什么？`,
      rubric: [
        {text: String.raw`保留三倍角的系数`, score: 1},
        {text: String.raw`化成$x^{n-m}$并分三种大小关系讨论`, score: 2},
        {text: String.raw`先提取$\sin x$再化简，算出三阶项的系数`, score: 2},
        {text: String.raw`反转分子符号，分解两个根式的差并求比值`, score: 3}
      ]
    },
    {
      id: 'ch1-7-q6',
      point: ['第1章 函数与极限', '函数极限与无穷小'],
      type: 'calc',
      score: 4,
      q: String.raw`6. 证明无穷小的等价关系具有下列性质：
(1) $\alpha\sim\alpha$（自反性）；
(2) 若 $\alpha\sim\beta$，则 $\beta\sim\alpha$（对称性）；
(3) 若 $\alpha\sim\beta$，$\beta\sim\gamma$，则 $\alpha\sim\gamma$（传递性）。`,
      ans: String.raw`(1) 因为 $\lim\dfrac{\alpha}{\alpha}=1$，所以 $\alpha\sim\alpha$。
(2) 由 $\alpha\sim\beta$ 得 $\lim\dfrac{\alpha}{\beta}=1$，于是 $\lim\dfrac{\beta}{\alpha}=\dfrac{1}{\lim\frac{\alpha}{\beta}}=1$，所以 $\beta\sim\alpha$。
(3) 由 $\alpha\sim\beta$、$\beta\sim\gamma$ 得 $\lim\dfrac{\alpha}{\beta}=1$，$\lim\dfrac{\beta}{\gamma}=1$，于是
$$\lim\frac{\alpha}{\gamma}=\lim\left(\frac{\alpha}{\beta}\cdot\frac{\beta}{\gamma}\right)=\lim\frac{\alpha}{\beta}\cdot\lim\frac{\beta}{\gamma}=1,$$
所以 $\alpha\sim\gamma$。`,
      exp: String.raw`先把$\alpha\sim\beta$译成比值趋于1。交换次序就是取倒数，从$\alpha$跨到$\gamma$则可以把中间的$\beta$同时放进分子和分母。`,
      rubric: [
        {text: String.raw`(1) 自反性证明，1分`, score: 1},
        {text: String.raw`(2) 对称性证明，1分`, score: 1},
        {text: String.raw`(3) 传递性证明，2分`, score: 2}
      ]
    }
  ]
};
