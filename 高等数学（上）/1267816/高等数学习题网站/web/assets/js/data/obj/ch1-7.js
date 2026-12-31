/* 模拟考试客观题版本：由课后习题就地改造，独立id，src指向原题。 */
export default {
  id: 'o-ch1-7',
  name: '习题 1-7 无穷小的比较',
  questions: [
    {
      id: 'o-ch1-7-q1',
      src: 'ch1-7-q1',
      point: ['第1章 函数与极限', '函数极限与无穷小'],
      type: 'choice',
      score: 2,
      q: String.raw`当$x\to0$时，比较$2x-x^2$与$x^2-x^3$，其中高阶无穷小是（　）。`,
      opts: [String.raw`$x^2-x^3$`, String.raw`两者同阶但非等价`, String.raw`两者等价`, String.raw`$2x-x^2$`],
      ans: 'A',
      exp: String.raw`$2x-x^2=x(2-x)$，而$x^2-x^3=x^2(1-x)$。后者除以前者还多出一个$x$，商趋于0，所以后者消失得更快。`,
      rubric: []
    },
    {
      id: 'o-ch1-7-q2',
      src: 'ch1-7-q2',
      point: ['第1章 函数与极限', '函数极限与无穷小'],
      type: 'choice',
      score: 3,
      q: String.raw`当 $x\to0$ 时，$(1-\cos x)^2$ 与 $\sin^2x$ 相比（　）。`,
      opts: [String.raw`两者等价`, String.raw`前者是比后者高阶的无穷小`, String.raw`两者同阶但不等价`, String.raw`后者是比前者高阶的无穷小`],
      ans: 'B',
      exp: String.raw`$1-\cos x$本身约为$x^2/2$，外面还有平方。于是前者相当于$x^4/4$，后者相当于$x^2$。前后之比趋于0。`,
      rubric: []
    },
    {
      id: 'o-ch1-7-q3',
      src: 'ch1-7-q3',
      point: ['第1章 函数与极限', '函数极限与无穷小'],
      type: 'choice',
      score: 2,
      q: String.raw`当 $x\to1$ 时，$1-x$ 与 $1-x^3$ 的关系是（　）。`,
      opts: [String.raw`前者比后者高阶`, String.raw`同阶但不等价`, String.raw`同阶且等价`, String.raw`后者比前者高阶`],
      ans: 'B',
      exp: String.raw`$1-x^3=(1-x)(1+x+x^2)$，后一个因子趋于3。两者相差一个趋于3的倍数，同阶成立，等价要求的倍数1却不成立。`,
      rubric: []
    },
    {
      id: 'o-ch1-7-q4-s1',
      src: 'ch1-7-q4',
      point: ['第1章 函数与极限', '函数极限与无穷小'],
      type: 'fill',
      auto: false,
      score: 2,
      q: String.raw`令$t=\arctan x$，将$\dfrac{\arctan x}x$改写成只含$t$的正弦、余弦和$t$本身的式子，结果为______。`,
      ans: String.raw`$\dfrac{t\cos t}{\sin t}$`,
      exp: String.raw`$x=\tan t=\sin t/\cos t$，除以它要取倒数。$x\to0$时$t\to0$，$t/\sin t$和$\cos t$都趋于1，从而$\arctan x\sim x$。`,
      rubric: []
    },
    {
      id: 'o-ch1-7-q4-s2',
      src: 'ch1-7-q4',
      point: ['第1章 函数与极限', '函数极限与无穷小'],
      type: 'choice',
      score: 2,
      q: String.raw`当$x\to0$时，$\sec x-1$等价于（　）。`,
      opts: [String.raw`$x^2/2$`, String.raw`$-x^2/2$`, String.raw`$x$`, String.raw`$2x^2$`],
      ans: 'A',
      exp: String.raw`通分得$(1-\cos x)/\cos x$。分母趋于1，分子$2\sin^2(x/2)\sim2(x/2)^2=x^2/2$，符号为正。`,
      rubric: []
    },
    {
      id: 'o-ch1-7-q5-s1',
      src: 'ch1-7-q5',
      point: ['第1章 函数与极限', '极限运算与重要极限'],
      type: 'fill',
      auto: true,
      score: 2,
      q: String.raw`5. 利用等价无穷小的性质，求下列极限：
$\lim\limits_{x\to0}\dfrac{\tan3x}{2x}$
______`,
      ans: String.raw`$\frac32$`,
      exp: String.raw`$\tan u\sim u$中的$u$是整个角$3x$，不能漏掉3。分子换成$3x$后与分母$2x$相比即可。`,
      rubric: []
    },
    {
      id: 'o-ch1-7-q5-s2',
      src: 'ch1-7-q5',
      point: ['第1章 函数与极限', '极限运算与重要极限'],
      type: 'choice',
      score: 2,
      q: String.raw`设$m,n$为正整数。当$x\to0$时，$\dfrac{\sin(x^n)}{(\sin x)^m}$趋于0的充要条件是（　）。`,
      opts: [String.raw`$n>m$`, String.raw`$n=m$`, String.raw`$n<m$`, String.raw`$n\ge m$`],
      ans: 'A',
      exp: String.raw`把比式写成$\frac{\sin(x^n)}{x^n}\left(\frac{x}{\sin x}\right)^m x^{n-m}$。前两因子都趋于1，只有最后的幂次为正，结果才会趋于0。`,
      rubric: []
    },
    {
      id: 'o-ch1-7-q5-s3',
      src: 'ch1-7-q5',
      point: ['第1章 函数与极限', '极限运算与重要极限'],
      type: 'fill',
      auto: true,
      score: 2,
      q: String.raw`5. 利用等价无穷小的性质，求下列极限：
$\lim\limits_{x\to0}\dfrac{\tan x-\sin x}{\sin^3x}$
______`,
      ans: String.raw`$\frac12$`,
      exp: String.raw`先化为$\frac{1-\cos x}{\cos x\sin^2x}$，再用$\sin^2x=(1-\cos x)(1+\cos x)$约分。只剩$1/[\cos x(1+\cos x)]$，可直接代入0。`,
      rubric: []
    },
    {
      id: 'o-ch1-7-q5-s4',
      src: 'ch1-7-q5',
      point: ['第1章 函数与极限', '极限运算与重要极限'],
      type: 'choice',
      score: 2,
      q: String.raw`5. 利用等价无穷小的性质，求下列极限：
$\lim\limits_{x\to0}\dfrac{\sin x-\tan x}{(\sqrt[3]{1+x^2}-1)(\sqrt{1+\sin x}-1)}$
（　）`,
      opts: [String.raw`$3$`, String.raw`$-1/3$`, String.raw`$-3$`, String.raw`$0$`],
      ans: 'C',
      exp: String.raw`$\sin x-\tan x=-\sin x(1-\cos x)/\cos x\sim-x^3/2$。两个根式之差的因子分别等价于$x^2/3$和$x/2$，所以分母约为$x^3/6$。三次幂相消，系数之比为$-3$。`,
      rubric: []
    },
    {
      id: 'o-ch1-7-q6-s1',
      src: 'ch1-7-q6',
      point: ['第1章 函数与极限', '函数极限与无穷小'],
      type: 'fill',
      auto: true,
      score: 1,
      q: String.raw`在$\alpha$非零的去心邻域中，验证$\alpha\sim\alpha$需要计算$\lim\dfrac{\alpha}{\alpha}=$______。`,
      ans: String.raw`$1$`,
      exp: String.raw`同一个非零函数与自己相除，商在趋近过程中始终为1。$\alpha$自身趋于0，不能据此把商直接写成$0/0$再运算。`,
      rubric: []
    },
    {
      id: 'o-ch1-7-q6-s2',
      src: 'ch1-7-q6',
      point: ['第1章 函数与极限', '函数极限与无穷小'],
      type: 'choice',
      score: 1,
      q: String.raw`已知$\alpha\sim\beta$，下面哪一步直接证明$\beta\sim\alpha$？（　）`,
      opts: [String.raw`$\lim(\alpha-\beta)=0$`, String.raw`$\lim(\alpha+\beta)=0$`, String.raw`$\lim\dfrac{\beta}{\alpha}=\dfrac1{\lim(\alpha/\beta)}=1$`, String.raw`$\lim\alpha=\lim\beta=0$`],
      ans: 'C',
      exp: String.raw`等价要求比值趋于1，已有的比值极限为1，非零，所以能取倒数。其余三条对$x$和$x^2$也成立，这两个无穷小却不同阶。`,
      rubric: []
    },
    {
      id: 'o-ch1-7-q6-s3',
      src: 'ch1-7-q6',
      point: ['第1章 函数与极限', '函数极限与无穷小'],
      type: 'fill',
      auto: false,
      score: 1,
      q: String.raw`若$\alpha\sim\beta,\ \beta\sim\gamma$，把$\alpha/\gamma$拆成两个已知极限的比值之积，应写成______。`,
      ans: String.raw`$\dfrac{\alpha}{\beta}\dfrac{\beta}{\gamma}$`,
      exp: String.raw`插入同一个中间量$\beta$后，两个因子正好对应题设给出的两组等价关系。它们都趋于1，乘积也趋于1。`,
      rubric: []
    }
  ]
};
