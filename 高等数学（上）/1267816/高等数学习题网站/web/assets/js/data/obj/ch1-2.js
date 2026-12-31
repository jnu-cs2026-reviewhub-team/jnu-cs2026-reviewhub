/* 模拟考试客观题版本：由课后习题就地改造，独立id，src指向原题。 */
export default {
  id: 'o-ch1-2',
  name: '习题 1-2 数列的极限',
  questions: [
    {
      id: 'o-ch1-2-q1',
      src: 'ch1-2-q1',
      point: ['第1章 函数与极限', '数列极限'],
      type: 'choice',
      score: 2,
      q: String.raw`下列数列中发散的是（　）。`,
      opts: [String.raw`$\left\{\dfrac{1}{2^n}\right\}$`, String.raw`$\left\{(-1)^n\dfrac{1}{n}\right\}$`, String.raw`$\left\{2+\dfrac{1}{n^2}\right\}$`, String.raw`$\{n(-1)^n\}$`],
      ans: 'D',
      exp: String.raw`先看绝对值。前三列分别趋于0、0、2。最后一列的绝对值是$n$，连有界都做不到，正负交替不能抵消这种增长。`,
      rubric: []
    },
    {
      id: 'o-ch1-2-q2',
      src: 'ch1-2-q2',
      point: ['第1章 函数与极限', '数列极限'],
      type: 'tf',
      score: 2,
      q: String.raw`判断：无界数列一定发散。`,
      ans: true,
      exp: String.raw`若数列有有限极限$a$，从某一项起就被限制在$(a-1,a+1)$内。剩下有限项也能找到共同的界，所以无界与收敛不能同时成立。`,
      rubric: []
    },
    {
      id: 'o-ch1-2-q3',
      src: 'ch1-2-q3',
      point: ['第1章 函数与极限', '极限运算与重要极限'],
      type: 'tf',
      score: 2,
      q: String.raw`判断：若对任意给定的 $\varepsilon>0$，存在 $N\in\mathbf{N}_+$，当 $n>N$ 时 $x_n-a<\varepsilon$，则 $\lim\limits_{n\to\infty}x_n=a$。`,
      ans: false,
      exp: String.raw`让$x_n=a-100$。每一项都有$x_n-a=-100<\varepsilon$，但它们离$a$一直有100这么远。漏掉绝对值就只管住了一个方向。`,
      rubric: []
    },
    {
      id: 'o-ch1-2-q5-s1',
      src: 'ch1-2-q5',
      point: ['第1章 函数与极限', '数列极限'],
      type: 'choice',
      score: 2,
      q: String.raw`为证明$1/n^2\to0$，若$\varepsilon=10^{-4}$，使所有$n>N$都有$1/n^2<\varepsilon$的最小正整数$N$为（　）。`,
      opts: [String.raw`$99$`, String.raw`$100$`, String.raw`$101$`, String.raw`$10000$`],
      ans: 'B',
      exp: String.raw`解出$n>100$。在$n=100$处误差等于给定值，不能算达标。$N=100$排除了这一项，$N=99$就不行。`,
      rubric: []
    },
    {
      id: 'o-ch1-2-q5-s2',
      src: 'ch1-2-q5',
      point: ['第1章 函数与极限', '数列极限'],
      type: 'fill',
      auto: false,
      score: 2,
      q: String.raw`设$x_n=\dfrac{3n+1}{2n+1}$。把$\left|x_n-\frac32\right|$化成分子为1的分式，结果是______。`,
      ans: String.raw`$\dfrac1{4n+2}$`,
      exp: String.raw`公分母是$2(2n+1)$，分子$2(3n+1)-3(2n+1)=-1$，绝对值把它变成1。再用$1/(4n+2)<1/(4n)$，就能倒推极限定义中的门槛。`,
      rubric: []
    },
    {
      id: 'o-ch1-2-q5-s3',
      src: 'ch1-2-q5',
      point: ['第1章 函数与极限', '数列极限'],
      type: 'choice',
      score: 2,
      q: String.raw`设$a\ne0$且$n\ge1$，将$\dfrac{\sqrt{n^2+a^2}}n-1$有理化，得到（　）。`,
      opts: [String.raw`$\dfrac{a^2}{\sqrt{n^2+a^2}+n}$`, String.raw`$\dfrac{|a|}{n(\sqrt{n^2+a^2}+n)}$`, String.raw`$\dfrac{a^2}{2n^2}$`, String.raw`$\dfrac{a^2}{n(\sqrt{n^2+a^2}+n)}$`],
      ans: 'D',
      exp: String.raw`先通分，再乘$\sqrt{n^2+a^2}+n$，平方差只留下$a^2$。分母原来的$n$要保留。$a^2/(2n^2)$是可用的上界，和原式并不相等。`,
      rubric: []
    },
    {
      id: 'o-ch1-2-q5-s4',
      src: 'ch1-2-q5',
      point: ['第1章 函数与极限', '数列极限'],
      type: 'fill',
      auto: false,
      score: 2,
      q: String.raw`小数$x_n=0.\underbrace{99\cdots9}_{n\text{个}}$与1的距离为______。`,
      ans: String.raw`$10^{-n}$`,
      exp: String.raw`例如$0.999$补上$0.001$恰好得1。一般地$x_n=(10^n-1)/10^n$，所以距离是一个末位单位，随$n$增加趋于0。`,
      rubric: []
    }
  ]
};
