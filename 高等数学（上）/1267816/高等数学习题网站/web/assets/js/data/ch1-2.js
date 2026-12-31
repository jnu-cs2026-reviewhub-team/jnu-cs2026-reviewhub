/* 高等数学（上）第1章 习题 1-2 数列的极限（8题）。 */
export default {
  id: 'ch1-2',
  name: '习题 1-2 数列的极限',
  questions: [
    {
      id: 'ch1-2-q1',
      point: ['第1章 函数与极限', '数列极限'],
      type: 'calc',
      score: 8,
      q: String.raw`下列各题中，哪些数列收敛，哪些数列发散？对收敛数列，通过观察 $\{x_n\}$ 的变化趋势，写出它们的极限：
(1) $\left\{\dfrac{1}{2^n}\right\}$；
(2) $\left\{(-1)^n\dfrac{1}{n}\right\}$；
(3) $\left\{2+\dfrac{1}{n^2}\right\}$；
(4) $\left\{\dfrac{n-1}{n+1}\right\}$；
(5) $\{n(-1)^n\}$；
(6) $\left\{\dfrac{2^n-1}{3^n}\right\}$；
(7) $\left\{n-\dfrac{1}{n}\right\}$；
(8) $\left\{[(-1)^n+1]\dfrac{n+1}{n}\right\}$。`,
      ans: String.raw`(1)每项都是前一项的一半，趋于0。
(2)虽然正负交替，绝对值$1/n\to0$，故也收敛到0。
(3)与2的距离为$1/n^2$，极限是2。
(4)改写为$1-\frac2{n+1}$，极限是1。
(5)偶数项为$n$，奇数项为$-n$，分别趋于正负无穷，发散。
(6)分开得$(2/3)^n-(1/3)^n$，两项都趋于0，故极限为0。
(7)$n-1/n\ge n-1\to+\infty$，发散。
(8)奇数项恒为0，偶数项为$2+2/n\to2$。若整列收敛，两个子列应趋于同一个数，因而它发散。`,
      exp: String.raw`先圈出$(-1)^n$，比较它前面的量能否趋于0。第(2)问的摆动越摆越小，第(8)问却会分出两列，分别只看奇数项和偶数项就能判断。`,
      rubric: [
        {text: String.raw`(1)(2)(3)(4)(6) 判断收敛且极限正确，每问1分`, score: 5},
        {text: String.raw`(5)(7) 判断发散，每问1分`, score: 2},
        {text: String.raw`(8) 判断发散并说明奇偶子列极限不同，1分`, score: 1}
      ]
    },
    {
      id: 'ch1-2-q2',
      point: ['第1章 函数与极限', '数列极限'],
      type: 'calc',
      score: 4,
      q: String.raw`(1) 数列的有界性是数列收敛的什么条件？
(2) 无界数列是否一定发散？
(3) 有界数列是否一定收敛？`,
      ans: String.raw`(1)有界是必要条件。若$x_n\to a$，取误差1，尾部各项都在$(a-1,a+1)$里。前面仅剩有限项，把它们的绝对值和$|a|+1$一起取最大值，就能管住整列。
(2)无界数列一定发散，否则就与上面的结论矛盾。
(3)有界仍可能发散。例如$x_n=(-1)^n$始终在$[-1,1]$中，却有两个极限不同的子列。`,
      exp: String.raw`先画出“收敛$\Rightarrow$有界”的箭头。反过来问有界能不能保证收敛时，试把数列放在两个固定值之间来回跳。`,
      rubric: [
        {text: String.raw`(1) 答“必要条件”，1分`, score: 1},
        {text: String.raw`(2) 答“一定发散”，1分`, score: 1},
        {text: String.raw`(3) 答“不一定”并举出正确反例，2分`, score: 2}
      ]
    },
    {
      id: 'ch1-2-q3',
      point: ['第1章 函数与极限', '极限运算与重要极限'],
      type: 'calc',
      score: 8,
      q: String.raw`下列关于数列 $\{x_n\}$ 的极限是 $a$ 的定义，哪些是对的，哪些是错的？如果是对的，试说明理由；如果是错的，试给出一个反例。
(1) 对于任意给定的 $\varepsilon>0$，存在 $N\in\mathbf{N}_+$，当 $n>N$ 时，不等式 $x_n-a<\varepsilon$ 成立；
(2) 对于任意给定的 $\varepsilon>0$，存在 $N\in\mathbf{N}_+$，当 $n>N$ 时，有无穷多项 $x_n$，使不等式 $|x_n-a|<\varepsilon$ 成立；
(3) 对于任意给定的 $\varepsilon>0$，存在 $N\in\mathbf{N}_+$，当 $n>N$ 时，不等式 $|x_n-a|<c\varepsilon$ 成立，其中 $c$ 为某个正常数；
(4) 对于任意给定的 $m\in\mathbf{N}_+$，存在 $N\in\mathbf{N}_+$，当 $n>N$ 时，不等式 $|x_n-a|<\dfrac{1}{m}$ 成立。`,
      ans: String.raw`(1)错。取$x_n=a-1$，则$x_n-a=-1<\varepsilon$对任意正数$\varepsilon$都成立，极限却是$a-1$。
(2)错。令偶数项都等于$a$，奇数项都等于$a+1$。无论从哪一项开始，都有无穷多项等于$a$，也总有项离$a$的距离为1。
(3)对。给出目标误差$\eta>0$，把条件中的$\varepsilon$选成$\eta/c$，得到的上界就是$\eta$。反过来$c\varepsilon$本身也可用作误差。
(4)对。取整数$m>1/\varepsilon$，于是$|x_n-a|<1/m$比目标还严。反过来收敛时对每个$1/m$当然也能找到这样的$N$。`,
      exp: String.raw`试用最省事的反例。少了绝对值时，让所有项一直比$a$小很多。把“所有项”改成“无穷多项”时，让一半的项达标，另一半始终不达标。`,
      rubric: [
        {text: String.raw`(1) 判断错误并给出有效反例，2分`, score: 2},
        {text: String.raw`(2) 判断错误并给出有效反例，2分`, score: 2},
        {text: String.raw`(3) 判断正确并用 $\varepsilon=\varepsilon_0/c$ 说明，2分`, score: 2},
        {text: String.raw`(4) 判断正确并说明 $\dfrac{1}{m}$ 可任意小，2分`, score: 2}
      ]
    },
    {
      id: 'ch1-2-q4',
      point: ['第1章 函数与极限', '极限运算与重要极限'],
      type: 'calc',
      score: 5,
      q: String.raw`设数列 $\{x_n\}$ 的一般项 $x_n=\dfrac{1}{n}\cos\dfrac{n\pi}{2}$。问 $\lim\limits_{n\to\infty}x_n=$？求出 $N$，使当 $n>N$ 时，$x_n$ 与其极限之差的绝对值小于正数 $\varepsilon$。当 $\varepsilon=0.001$ 时，求出数 $N$。`,
      ans: String.raw`余弦只改变符号和大小，$|x_n|\le1/n$。要使右边小于$\varepsilon$，倒推得$n>1/\varepsilon$。于是任给$\varepsilon>0$，取$N=\lceil1/\varepsilon\rceil$，当$n>N$时$|x_n-0|\le1/n<\varepsilon$，故极限为0。
取$\varepsilon=0.001$可用$N=1000$。在$n=1000$时绝对值恰为$0.001$，因此不能把$n>N$换成$n\ge N$。`,
      exp: String.raw`暂时盖住余弦。它的绝对值最大是多少？找一个不依赖奇偶性的误差上界，就不必逐项追踪正负变化。`,
      rubric: [
        {text: String.raw`指出极限为0`, score: 1},
        {text: String.raw`用余弦的界估计绝对误差`, score: 2},
        {text: String.raw`给出对任意正误差都有效的正整数$N$`, score: 1},
        {text: String.raw`给出数值例子并满足严格不等式`, score: 1}
      ]
    },
    {
      id: 'ch1-2-q5',
      point: ['第1章 函数与极限', '数列极限'],
      type: 'calc',
      score: 8,
      q: String.raw`根据数列极限的定义证明：
(1) $\lim\limits_{n\to\infty}\dfrac{1}{n^2}=0$；
(2) $\lim\limits_{n\to\infty}\dfrac{3n+1}{2n+1}=\dfrac{3}{2}$；
(3) $\lim\limits_{n\to\infty}\dfrac{\sqrt{n^2+a^2}}{n}=1$；
(4) $\lim\limits_{n\to\infty}0.\underbrace{999\cdots9}_{n\text{个}}=1$。`,
      ans: String.raw`任给$\varepsilon>0$。先把误差估成一个容易解的不等式。下列每问只要取正整数$N$不小于相应门槛，便能保证所有$n>N$时误差都小于$\varepsilon$。
(1)$1/n^2<\varepsilon$等价于$n>1/\sqrt\varepsilon$。
(2)通分后含$n$的项正好消掉，$$\left|\frac{3n+1}{2n+1}-\frac32\right|=\frac1{4n+2}<\frac1{4n}.$$使$n>1/(4\varepsilon)$即可。
(3)根号减去$n$不方便估计，乘上共轭式后分子变成常数。利用$\sqrt{n^2+a^2}\ge n$得到$$\left|\frac{\sqrt{n^2+a^2}}n-1\right|=\frac{a^2}{n(\sqrt{n^2+a^2}+n)}\le\frac{a^2}{2n^2}.$$让$n>|a|/\sqrt{2\varepsilon}$即可，$a=0$时误差恒为0。
(4)在末位再加一个单位就等于1，故误差是$10^{-n}$。解$10^{-n}<\varepsilon$得$n>\lg(1/\varepsilon)$。例如取$N=\max\{1,\lceil\lg(1/\varepsilon)\rceil\}$。`,
      exp: String.raw`先别猜$N$。把每个式子减掉目标极限，问“误差要小到这个程度，$n$多大就够”。第(3)问乘共轭，第(4)问试试$1-0.999$。`,
      rubric: [
        {text: String.raw`把平方倒数小于误差改写成$n$的下界`, score: 2},
        {text: String.raw`第二问通分并选出可用的$N$`, score: 2},
        {text: String.raw`根式有理化后给出统一上界和门槛`, score: 2},
        {text: String.raw`用末位单位表示误差，解出$n$的范围`, score: 2}
      ]
    },
    {
      id: 'ch1-2-q6',
      point: ['第1章 函数与极限', '数列极限'],
      type: 'calc',
      score: 5,
      q: String.raw`*6. 若 $\lim\limits_{n\to\infty}u_n=a$，证明 $\lim\limits_{n\to\infty}|u_n|=|a|$。并举例说明：如果数列 $\{|u_n|\}$ 有极限，但数列 $\{u_n\}$ 未必有极限。`,
      ans: String.raw`由$|u_n|\le|u_n-a|+|a|$和$|a|\le|a-u_n|+|u_n|$，相减整理两边得$$- |u_n-a|\le |u_n|-|a|\le |u_n-a|.$$于是只要$|u_n-a|<\varepsilon$，就有$\big||u_n|-|a|\big|<\varepsilon$，原来那个$N$就够用。
逆命题不成立。取$u_n=(-1)^n$，绝对值恒为1，原数列却在两点间交替。`,
      exp: String.raw`绝对值把负半轴折到右侧，两点距离只可能缩短或不变。先用三角不等式证明这一点，再想折叠时丢掉了什么信息。`,
      rubric: [
        {text: String.raw`用三角不等式完成证明，3分`, score: 3},
        {text: String.raw`举出 $(-1)^n$ 一类反例并说明，2分`, score: 2}
      ]
    },
    {
      id: 'ch1-2-q7',
      point: ['第1章 函数与极限', '函数极限与无穷小'],
      type: 'calc',
      score: 4,
      q: String.raw`*7. 设数列 $\{x_n\}$ 有界，又 $\lim\limits_{n\to\infty}y_n=0$，证明：$\lim\limits_{n\to\infty}x_ny_n=0$。`,
      ans: String.raw`因为 $\{x_n\}$ 有界，所以存在 $M>0$，使 $|x_n|\le M$ 对一切 $n$ 成立。
对任意 $\varepsilon>0$，由 $\lim\limits_{n\to\infty}y_n=0$，对 $\varepsilon_1=\dfrac{\varepsilon}{M}>0$，存在 $N$，当 $n>N$ 时 $|y_n|<\dfrac{\varepsilon}{M}$。于是
$$|x_ny_n-0|=|x_n||y_n|<M\cdot\frac{\varepsilon}{M}=\varepsilon,$$
所以 $\lim\limits_{n\to\infty}x_ny_n=0$。`,
      exp: String.raw`既然$x_n$的绝对值最多为$M>0$，乘法至多把误差放大$M$倍。要把最后的误差压到$\varepsilon$以内，该先要求$|y_n|$小于多少？`,
      rubric: [
        {text: String.raw`写出 $|x_n|\le M$，1分`, score: 1},
        {text: String.raw`对 $y_n$ 取 $\varepsilon_1=\dfrac{\varepsilon}{M}$ 并得到 $|y_n|<\dfrac{\varepsilon}{M}$，2分`, score: 2},
        {text: String.raw`推出 $|x_ny_n|<\varepsilon$ 并下结论，1分`, score: 1}
      ]
    },
    {
      id: 'ch1-2-q8',
      point: ['第1章 函数与极限', '数列极限'],
      type: 'calc',
      score: 4,
      q: String.raw`*8. 对于数列 $\{x_n\}$，若 $x_{2k-1}\to a\ (k\to\infty)$，$x_{2k}\to a\ (k\to\infty)$，证明：$x_n\to a\ (n\to\infty)$。`,
      ans: String.raw`对任意 $\varepsilon>0$，由 $x_{2k-1}\to a$，存在 $k_1$，当 $k>k_1$ 时 $|x_{2k-1}-a|<\varepsilon$；由 $x_{2k}\to a$，存在 $k_2$，当 $k>k_2$ 时 $|x_{2k}-a|<\varepsilon$。
取 $K=\max\{k_1,k_2\}$，令 $N=2K$。当 $n>N$ 时：
若 $n=2k-1$ 为奇数，则 $k>K+\dfrac{1}{2}>k_1$，$|x_n-a|=|x_{2k-1}-a|<\varepsilon$；
若 $n=2k$ 为偶数，则 $k>K\ge k_2$，$|x_n-a|=|x_{2k}-a|<\varepsilon$。
所以对一切 $n>N$ 有 $|x_n-a|<\varepsilon$，即 $\lim\limits_{n\to\infty}x_n=a$。`,
      exp: String.raw`分别给奇数列和偶数列找门槛。两个门槛用的都是子列下标$k$，合并时记得换回原数列下标$n$。试把奇偶项两两装进同一组。`,
      rubric: [
        {text: String.raw`分别写出两个子列极限的定义，2分`, score: 2},
        {text: String.raw`取 $K=\max\{k_1,k_2\}$、$N=2K$ 并分奇偶验证，2分`, score: 2}
      ]
    }
  ]
};
