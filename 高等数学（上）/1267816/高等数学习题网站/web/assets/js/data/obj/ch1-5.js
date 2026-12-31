/* 模拟考试客观题版本：由课后习题就地改造，独立id，src指向原题。 */
export default {
  id: 'o-ch1-5',
  name: '习题 1-5 极限运算法则',
  questions: [
    {
      id: 'o-ch1-5-q1-s1',
      src: 'ch1-5-q1',
      point: ['第1章 函数与极限', '极限运算与重要极限'],
      type: 'fill',
      auto: true,
      score: 1,
      q: String.raw`*1. 计算下列极限：
$\lim\limits_{x\to2}\dfrac{x^2+5}{x-3}$
______`,
      ans: String.raw`$-9$`,
      exp: String.raw`分母在2处是$-1$，直接代入合法。分子$2^2+5=9$，所以商为负。`,
      rubric: []
    },
    {
      id: 'o-ch1-5-q1-s2',
      src: 'ch1-5-q1',
      point: ['第1章 函数与极限', '极限运算与重要极限'],
      type: 'choice',
      score: 1,
      q: String.raw`*1. 计算下列极限：
$\lim\limits_{x\to-\sqrt{3}}\dfrac{x^2-3}{x^2+1}$
（　）`,
      opts: [String.raw`$0$`, String.raw`$-\sqrt3$`, String.raw`$1$`, String.raw`不存在`],
      ans: 'A',
      exp: String.raw`先算$(-\sqrt3)^2=3$。分子趋于0，分母却趋于4，这里没有$0/0$的不定式。`,
      rubric: []
    },
    {
      id: 'o-ch1-5-q1-s3',
      src: 'ch1-5-q1',
      point: ['第1章 函数与极限', '极限运算与重要极限'],
      type: 'fill',
      auto: true,
      score: 1,
      q: String.raw`*1. 计算下列极限：
$\lim\limits_{x\to1}\dfrac{x^2-2x+1}{x^2-1}$
______`,
      ans: String.raw`$0$`,
      exp: String.raw`分子含两个$x-1$，分母只含一个。约去一对后剩下$(x-1)/(x+1)$，分母趋于2，分子趋于0。`,
      rubric: []
    },
    {
      id: 'o-ch1-5-q1-s4',
      src: 'ch1-5-q1',
      point: ['第1章 函数与极限', '极限运算与重要极限'],
      type: 'choice',
      score: 1,
      q: String.raw`*1. 计算下列极限：
$\lim\limits_{x\to0}\dfrac{4x^3-2x^2+x}{3x^2+2x}$
（　）`,
      opts: [String.raw`$0$`, String.raw`$1$`, String.raw`$\frac12$`, String.raw`$\frac43$`],
      ans: 'C',
      exp: String.raw`分子分母同时提出$x$，得到$(4x^2-2x+1)/(3x+2)$。当$x\to0$时看余下的常数项，别按趋于无穷时的最高次项来比。`,
      rubric: []
    },
    {
      id: 'o-ch1-5-q1-s5',
      src: 'ch1-5-q1',
      point: ['第1章 函数与极限', '极限运算与重要极限'],
      type: 'fill',
      auto: false,
      score: 1,
      q: String.raw`*1. 计算下列极限：
$\lim\limits_{h\to0}\dfrac{(x+h)^2-x^2}{h}$
______`,
      ans: String.raw`$2x$`,
      exp: String.raw`分子是平方差，等于$h(2x+h)$。趋近过程中$h\ne0$，约掉它以后$h\to0$，$x$始终固定。`,
      rubric: []
    },
    {
      id: 'o-ch1-5-q1-s6',
      src: 'ch1-5-q1',
      point: ['第1章 函数与极限', '极限运算与重要极限'],
      type: 'choice',
      score: 1,
      q: String.raw`*1. 计算下列极限：
$\lim\limits_{x\to\infty}\left(2-\dfrac{1}{x}+\dfrac{1}{x^2}\right)$
（　）`,
      opts: [String.raw`$1$`, String.raw`$2$`, String.raw`$0$`, String.raw`$+\infty$`],
      ans: 'B',
      exp: String.raw`无论$x$走向哪一端，$1/x$和$1/x^2$的绝对值都趋于0。剩下的2是常数。`,
      rubric: []
    },
    {
      id: 'o-ch1-5-q1-s7',
      src: 'ch1-5-q1',
      point: ['第1章 函数与极限', '极限运算与重要极限'],
      type: 'fill',
      auto: true,
      score: 1,
      q: String.raw`*1. 计算下列极限：
$\lim\limits_{x\to\infty}\dfrac{x^2-1}{2x^2-x-1}$
______`,
      ans: String.raw`$\frac12$`,
      exp: String.raw`同除以$x^2$后得到$\frac{1-1/x^2}{2-1/x-1/x^2}$，其中所有倒数项都趋于0。分子与分母同次，结果由首项系数比决定。`,
      rubric: []
    },
    {
      id: 'o-ch1-5-q1-s8',
      src: 'ch1-5-q1',
      point: ['第1章 函数与极限', '极限运算与重要极限'],
      type: 'choice',
      score: 1,
      q: String.raw`*1. 计算下列极限：
$\lim\limits_{x\to\infty}\dfrac{x^2+x}{x^4-3x^2+1}$
（　）`,
      opts: [String.raw`$1$`, String.raw`$-1/3$`, String.raw`$+\infty$`, String.raw`$0$`],
      ans: 'D',
      exp: String.raw`分母最高次是4，分子最高次只有2。同除以$x^4$，分子趋于0，分母趋于1。`,
      rubric: []
    },
    {
      id: 'o-ch1-5-q1-s9',
      src: 'ch1-5-q1',
      point: ['第1章 函数与极限', '极限运算与重要极限'],
      type: 'fill',
      auto: true,
      score: 1,
      q: String.raw`*1. 计算下列极限：
$\lim\limits_{x\to4}\dfrac{x^2-6x+8}{x^2-5x+4}$
______`,
      ans: String.raw`$\frac23$`,
      exp: String.raw`分子分解为$(x-4)(x-2)$，分母为$(x-4)(x-1)$。除去共同的零因子，再把4代入$(x-2)/(x-1)$。`,
      rubric: []
    },
    {
      id: 'o-ch1-5-q1-s10',
      src: 'ch1-5-q1',
      point: ['第1章 函数与极限', '极限运算与重要极限'],
      type: 'choice',
      score: 1,
      q: String.raw`*1. 计算下列极限：
$\lim\limits_{x\to\infty}\left(1+\dfrac{1}{x}\right)\left(2-\dfrac{1}{x^2}\right)$
（　）`,
      opts: [String.raw`$-2$`, String.raw`$0$`, String.raw`$1$`, String.raw`$2$`],
      ans: 'D',
      exp: String.raw`两个括号分别有有限极限1和2，可以直接用乘积法则。展开只会多出几个趋于0的倒数项。`,
      rubric: []
    },
    {
      id: 'o-ch1-5-q1-s11',
      src: 'ch1-5-q1',
      point: ['第1章 函数与极限', '极限运算与重要极限'],
      type: 'fill',
      auto: true,
      score: 1,
      q: String.raw`*1. 计算下列极限：
$\lim\limits_{n\to\infty}\left(1+\dfrac{1}{2}+\dfrac{1}{4}+\cdots+\dfrac{1}{2^n}\right)$
______`,
      ans: String.raw`$2$`,
      exp: String.raw`从$2^0$的倒数加到$2^n$的倒数，一共$n+1$项。部分和为$\frac{1-2^{-(n+1)}}{1-1/2}=2-2^{-n}$，缺少的尾项趋于0。`,
      rubric: []
    },
    {
      id: 'o-ch1-5-q1-s12',
      src: 'ch1-5-q1',
      point: ['第1章 函数与极限', '极限运算与重要极限'],
      type: 'choice',
      score: 1,
      q: String.raw`*1. 计算下列极限：
$\lim\limits_{n\to\infty}\dfrac{1+2+3+\cdots+(n-1)}{n^2}$
（　）`,
      opts: [String.raw`$0$`, String.raw`$1$`, String.raw`$2$`, String.raw`$\frac12$`],
      ans: 'D',
      exp: String.raw`首尾配对，平均数为$n/2$，共$n-1$项。除以$n^2$后是$(n-1)/(2n)$，极限为一半。`,
      rubric: []
    },
    {
      id: 'o-ch1-5-q1-s13',
      src: 'ch1-5-q1',
      point: ['第1章 函数与极限', '极限运算与重要极限'],
      type: 'fill',
      auto: true,
      score: 1,
      q: String.raw`*1. 计算下列极限：
$\lim\limits_{n\to\infty}\dfrac{(n+1)(n+2)(n+3)}{5n^3}$
______`,
      ans: String.raw`$\frac15$`,
      exp: String.raw`把分母中的三个$n$分别配给分子三个括号，剩下$\frac15(1+1/n)(1+2/n)(1+3/n)$。三个括号都趋于1。`,
      rubric: []
    },
    {
      id: 'o-ch1-5-q1-s14',
      src: 'ch1-5-q1',
      point: ['第1章 函数与极限', '极限运算与重要极限'],
      type: 'choice',
      score: 1,
      q: String.raw`*1. 计算下列极限：
$\lim\limits_{x\to1}\left(\dfrac{1}{1-x}-\dfrac{3}{1-x^3}\right)$
（　）`,
      opts: [String.raw`$1$`, String.raw`$0$`, String.raw`$-3$`, String.raw`$-1$`],
      ans: 'D',
      exp: String.raw`用$1-x^3=(1-x)(1+x+x^2)$通分。分子变成$x^2+x-2=(x-1)(x+2)$，与分母的$1-x$约分要留负号。于是极限是$-3/3$。`,
      rubric: []
    },
    {
      id: 'o-ch1-5-q2-s1',
      src: 'ch1-5-q2',
      point: ['第1章 函数与极限', '函数极限与无穷小'],
      type: 'fill',
      auto: false,
      score: 1,
      q: String.raw`*2. 计算下列极限：
$\lim\limits_{x\to2}\dfrac{x^3+2x^2}{(x-2)^2}$
______`,
      ans: String.raw`$+\infty$`,
      exp: String.raw`分子在2附近接近16，分母$(x-2)^2$从左右两侧都趋于$0^+$。商的绝对值不断增大，符号也确定为正。`,
      rubric: []
    },
    {
      id: 'o-ch1-5-q2-s2',
      src: 'ch1-5-q2',
      point: ['第1章 函数与极限', '函数极限与无穷小'],
      type: 'choice',
      score: 1,
      q: String.raw`$x$分别趋于$+\infty$和$-\infty$时，$\dfrac{x^2}{2x+1}$的极限依次为（　）。`,
      opts: [String.raw`$+\infty,+\infty$`, String.raw`$+\infty,-\infty$`, String.raw`$-\infty,+\infty$`, String.raw`$\frac12,\frac12$`],
      ans: 'B',
      exp: String.raw`约去一个$x$后得$x/(2+1/x)$，分母接近正数2。所以商的符号跟$x$走，大小没有上界。`,
      rubric: []
    },
    {
      id: 'o-ch1-5-q2-s3',
      src: 'ch1-5-q2',
      point: ['第1章 函数与极限', '函数极限与无穷小'],
      type: 'fill',
      auto: false,
      score: 1,
      q: String.raw`写出$2x^3-x+1$在$x\to+\infty$和$x\to-\infty$时的极限，依次为______。`,
      ans: String.raw`$+\infty,\ -\infty$`,
      exp: String.raw`提出$x^3$，余下的$2-1/x^2+1/x^3$趋于正数2。奇次幂在左端为负，右端为正。`,
      rubric: []
    },
    {
      id: 'o-ch1-5-q3',
      src: 'ch1-5-q3',
      point: ['第1章 函数与极限', '极限运算与重要极限'],
      type: 'choice',
      score: 2,
      q: String.raw`$\lim\limits_{x\to0}x^2\sin\dfrac{1}{x}=$（　）。`,
      opts: [String.raw`$-1$`, String.raw`$0$`, String.raw`$1$`, String.raw`不存在`],
      ans: 'B',
      exp: String.raw`正弦项虽不停振荡，整个式子却夹在$-x^2$和$x^2$之间。两个边界一起缩到0。`,
      rubric: []
    },
    {
      id: 'o-ch1-5-q4',
      src: 'ch1-5-q4',
      point: ['第1章 函数与极限', '函数极限与无穷小'],
      type: 'tf',
      score: 2,
      q: String.raw`判断：设 $\{a_n\},\{b_n\},\{c_n\}$ 均为非负数列，且 $a_n\to0,\ b_n\to1,\ c_n\to\infty$，则 $\lim\limits_{n\to\infty}a_nc_n$ 一定不存在。`,
      ans: false,
      exp: String.raw`让$a_n=1/n,c_n=n,b_n=1$，三个非负数列都满足条件，但$a_nc_n=1$对每个$n$都成立。一个例子就能否定“一定不存在”。`,
      rubric: []
    },
    {
      id: 'o-ch1-5-q5',
      src: 'ch1-5-q5',
      point: ['第1章 函数与极限', '极限运算与重要极限'],
      type: 'tf',
      score: 2,
      q: String.raw`判断：若 $\lim\limits_{x\to x_0}f(x)$ 存在而 $\lim\limits_{x\to x_0}g(x)$ 不存在，则 $\lim\limits_{x\to x_0}[f(x)+g(x)]$ 必不存在。`,
      ans: true,
      exp: String.raw`假如和有极限$L$且$f$有极限$A$，写成$g=(f+g)-f$就能算出$g$的极限为$L-A$，与题设冲突。`,
      rubric: []
    }
  ]
};
