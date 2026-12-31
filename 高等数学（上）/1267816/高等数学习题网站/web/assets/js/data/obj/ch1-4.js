/* 模拟考试客观题版本：由课后习题就地改造，独立id，src指向原题。 */
export default {
  id: 'o-ch1-4',
  name: '习题 1-4 无穷小与无穷大',
  questions: [
    {
      id: 'o-ch1-4-q1',
      src: 'ch1-4-q1',
      point: ['第1章 函数与极限', '函数极限与无穷小'],
      type: 'tf',
      score: 2,
      q: String.raw`判断：两个无穷小的商一定是无穷小。`,
      ans: false,
      exp: String.raw`当$x\to0$时，$x$与$x^2$都是无穷小。$x^2/x$趋于0，$x/x$却恒为1。商的表现取决于分子和分母各自趋近0的速度。`,
      rubric: []
    },
    {
      id: 'o-ch1-4-q2-s1',
      src: 'ch1-4-q2',
      point: ['第1章 函数与极限', '函数极限与无穷小'],
      type: 'fill',
      auto: false,
      score: 2,
      q: String.raw`当$x$充分靠近3且$x\ne3$时，$\left|\dfrac{x^2-9}{x+3}\right|$化成$x$到某个定点的距离，结果是______。`,
      ans: String.raw`$|x-3|$`,
      exp: String.raw`用平方差分解，分母$x+3$在3附近不为0。约分后取绝对值，得到的正是自变量与3的距离。`,
      rubric: []
    },
    {
      id: 'o-ch1-4-q2-s2',
      src: 'ch1-4-q2',
      point: ['第1章 函数与极限', '函数极限与无穷小'],
      type: 'choice',
      score: 2,
      q: String.raw`当$x\to0$时，下列哪个量既能作为$\left|x\sin(1/x)\right|$的上界，又趋于0？（　）`,
      opts: [String.raw`$1$`, String.raw`$|x|$`, String.raw`$x$`, String.raw`$x^2$`],
      ans: 'B',
      exp: String.raw`$\left|\sin(1/x)\right|\le1$，所以乘积的绝对值至多为$|x|$。常数1不会趋于0，$x$可为负，正弦取1时$x^2$又太小。`,
      rubric: []
    },
    {
      id: 'o-ch1-4-q4',
      src: 'ch1-4-q4',
      point: ['第1章 函数与极限', '极限运算与重要极限'],
      type: 'choice',
      score: 2,
      q: String.raw`$\displaystyle\lim_{x\to\infty}\dfrac{2x+1}x$等于（　）。`,
      opts: [String.raw`$0$`, String.raw`$1$`, String.raw`$2$`, String.raw`$+\infty$`],
      ans: 'C',
      exp: String.raw`分子里的两项分别除以$x$，得到$2+1/x$。当$|x|$增大时，只有第二项趋于0。`,
      rubric: []
    },
    {
      id: 'o-ch1-4-q6',
      src: 'ch1-4-q6',
      point: ['第1章 函数与极限', '函数极限与无穷小'],
      type: 'tf',
      score: 2,
      q: String.raw`判断：函数 $y=x\cos x$ 在 $(-\infty,+\infty)$ 内是无界函数。`,
      ans: true,
      exp: String.raw`取$x=2k\pi$时，函数值恰好等于$2k\pi$，可以突破任何固定上界。它也会反复回到0，这和无界并不冲突。`,
      rubric: []
    },
    {
      id: 'o-ch1-4-q8',
      src: 'ch1-4-q8',
      point: ['第1章 函数与极限', '函数极限与无穷小'],
      type: 'choice',
      score: 2,
      q: String.raw`函数$f(x)=\dfrac4{2-x^2}$的全部铅直渐近线是（　）。`,
      opts: [String.raw`仅$x=0$`, String.raw`$x=\pm\sqrt2$`, String.raw`仅$x=\sqrt2$`, String.raw`$x=\pm2$`],
      ans: 'B',
      exp: String.raw`解$2-x^2=0$要保留正负两个根。分子没有相应的零因子，靠近任一根时函数绝对值都能无限增大。`,
      rubric: []
    }
  ]
};
