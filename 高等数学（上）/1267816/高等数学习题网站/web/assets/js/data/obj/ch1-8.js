/* 模拟考试客观题版本：由课后习题就地改造，独立id，src指向原题。 */
export default {
  id: 'o-ch1-8',
  name: '习题 1-8 函数的连续性与间断点',
  questions: [
    {
      id: 'o-ch1-8-q2-s1',
      src: 'ch1-8-q2',
      point: ['第1章 函数与极限', '连续与间断'],
      type: 'choice',
      score: 3,
      q: String.raw`设$f(x)=\begin{cases}x^2,&0\le x\le1,\\2-x,&1<x\le2.\end{cases}$在$x=1$处，$f$（　）。`,
      opts: [String.raw`只有左连续`, String.raw`只有右连续`, String.raw`左右极限相等但不连续`, String.raw`连续`],
      ans: 'D',
      exp: String.raw`左边按平方算，右边按直线算。两边都趋于1，且等号归第一段，$f(1)=1$。图像虽然拐弯，函数值仍接得上。`,
      rubric: []
    },
    {
      id: 'o-ch1-8-q2-s2',
      src: 'ch1-8-q2',
      point: ['第1章 函数与极限', '连续与间断'],
      type: 'fill',
      auto: false,
      score: 3,
      q: String.raw`设$f(x)=\begin{cases}x,&-1\le x\le1,\\1,&|x|>1.\end{cases}$写出全部间断点及类型，填______。`,
      ans: String.raw`$x=-1$是跳跃间断点。`,
      exp: String.raw`在$-1$左边函数恒为1，右边沿$y=x$趋于$-1$。在1处，斜线与水平线正好接在$(1,1)$，没有第二个间断点。`,
      rubric: []
    },
    {
      id: 'o-ch1-8-q3',
      src: 'ch1-8-q3',
      point: ['第1章 函数与极限', '连续与间断'],
      type: 'choice',
      score: 3,
      q: String.raw`函数 $y=\dfrac{x^2-1}{x^2-3x+2}$ 在 $x=1$ 与 $x=2$ 处的间断点类型分别是（　）。`,
      opts: [String.raw`跳跃间断点、可去间断点`, String.raw`可去间断点、无穷间断点（第二类）`, String.raw`可去间断点、可去间断点`, String.raw`无穷间断点（第二类）、无穷间断点（第二类）`],
      ans: 'B',
      exp: String.raw`拆成$\frac{(x-1)(x+1)}{(x-1)(x-2)}$。约去$x-1$，在1处可以补上$-2$。在2处分母的零还在，分子不为0，函数绝对值无限增大。`,
      rubric: []
    },
    {
      id: 'o-ch1-8-q4',
      src: 'ch1-8-q4',
      point: ['第1章 函数与极限', '连续与间断'],
      type: 'choice',
      score: 3,
      q: String.raw`设 $f(x)=\lim\limits_{n\to\infty}\dfrac{1-x^{2n}}{1+x^{2n}}x$，则 $f(x)$ 的间断点是（　）。`,
      opts: [String.raw`$x=\pm1$，均为跳跃间断点`, String.raw`$x=1$ 为跳跃间断点，$x=-1$ 为可去间断点`, String.raw`无间断点，在 $(-\infty,+\infty)$ 内连续`, String.raw`$x=\pm1$，均为可去间断点`],
      ans: 'A',
      exp: String.raw`当$|x|<1$时$x^{2n}\to0$，得$f(x)=x$。当$|x|>1$时同除以$x^{2n}$，得$f(x)=-x$。两端点的函数值虽都为0，但左右极限分别是1和$-1$，两处都跳跃。`,
      rubric: []
    },
    {
      id: 'o-ch1-8-q5',
      src: 'ch1-8-q5',
      point: ['第1章 函数与极限', '连续与间断'],
      type: 'tf',
      score: 2,
      q: String.raw`判断：若 $|f(x)|$ 在点 $a$ 连续，则 $f(x)$ 也在点 $a$ 连续。`,
      ans: false,
      exp: String.raw`令$f(x)$在$a$左边为$-1$，从$a$起为1。取绝对值后恒为1，原来的跳跃完全消失了。`,
      rubric: []
    },
    {
      id: 'o-ch1-8-q7-s1',
      src: 'ch1-8-q7',
      point: ['第1章 函数与极限', '连续与间断'],
      type: 'choice',
      score: 3,
      q: String.raw`有理数处$f(x)=x$，无理数处$f(x)=0$。以下哪个估计能直接证明$f$在0连续？（　）`,
      opts: [String.raw`$|f(x)|\ge |x|$`, String.raw`$|f(x)|\le |x|$`, String.raw`$|f(x)|\le1+|x|$`, String.raw`$|f(x)|\ge0$`],
      ans: 'B',
      exp: String.raw`有理数处取等，无理数处左边为0，故$0\le|f(x)|\le|x|$。上界和下界一起趋于$f(0)=0$。另两个宽松的真不等式都不足以夹出0。`,
      rubric: []
    },
    {
      id: 'o-ch1-8-q7-s2',
      src: 'ch1-8-q7',
      point: ['第1章 函数与极限', '连续与间断'],
      type: 'fill',
      auto: false,
      score: 3,
      q: String.raw`有理数处$f(x)=x$，无理数处$f(x)=0$。分别沿有理数列和无理数列趋近$a\ne0$，两列函数值依次趋于______。`,
      ans: String.raw`$a$和$0$`,
      exp: String.raw`沿有理数逼近时函数值就是输入本身，沿无理数逼近时函数值始终为0。两类点在任意邻域里都有，所以任何非零点都无法拥有唯一极限。`,
      rubric: []
    }
  ]
};
