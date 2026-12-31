/* 模拟考试客观题版本：由课后习题就地改造，独立id，src指向原题。 */
export default {
  id: 'o-ch3-1',
  name: '习题3-1 微分中值定理',
  questions: [
    {
      id: 'o-ch3-1-q1',
      src: 'ch3-1-q1',
      point: ['第3章 微分中值定理与导数的应用', '微分中值定理'],
      type: 'choice',
      score: 2,
      q: String.raw`对 $f(x)=\ln\sin x$ 在 $\left[\dfrac{\pi}{6},\dfrac{5\pi}{6}\right]$ 上应用罗尔定理，满足 $f'(\xi)=0$ 的 $\xi=$（　）。`,
      opts: [String.raw`$\pi/6$`, String.raw`$\pi/2$`, String.raw`$2\pi/3$`, String.raw`$5\pi/6$`],
      ans: 'B',
      exp: String.raw`两端函数值都是$\ln(1/2)$。闭区间内$\sin x$为正，导数$\cos x/\sin x$为零只可能是分子等于零。区间内唯一这样的点是$\pi/2$。`,
      rubric: []
    },
    {
      id: 'o-ch3-1-q11-s1',
      src: 'ch3-1-q11',
      point: ['第3章 微分中值定理与导数的应用', '单调性、极值与最值'],
      type: 'fill',
      auto: false,
      score: 5,
      q: String.raw`证明下列不等式：
$|\arctan a-\arctan b|\leqslant|a-b|$
______`,
      ans: String.raw`当$a\ne b$时，两点间存在$\xi$使$|\arctan a-\arctan b|=|a-b|/(1+\xi^2)\le|a-b|$。$a=b$时两边都为0。`,
      exp: String.raw`这道题要求函数值之差不超过自变量之差，也就是割线斜率的绝对值不超过1。用中值定理把割线斜率换成导数，再观察$1/(1+x^2)$的最大值。`,
      rubric: []
    },
    {
      id: 'o-ch3-1-q11-s2',
      src: 'ch3-1-q11',
      point: ['第3章 微分中值定理与导数的应用', '单调性、极值与最值'],
      type: 'choice',
      score: 5,
      q: String.raw`当$x>1$时，要用拉格朗日中值定理证明$e^x>ex$，能直接给出这个不等式的是（　）。`,
      opts: [String.raw`$e^x-1=e^\xi(x-1)$，$1<\xi<x$`, String.raw`$e^x-e=e^\xi x$，$1<\xi<x$`, String.raw`$e^x-e=e^\xi(x-1)$，$0<\xi<1$`, String.raw`$e^x-e=e^\xi(x-1)$，$1<\xi<x$`],
      ans: 'D',
      exp: String.raw`$e^x$和$ex$在1处相等，所以从1算增量。中值点在1和$x$之间，有$e^\xi>e$。把它乘正数$x-1$，得$e^x-e>e(x-1)$，两边加$e$即可。`,
      rubric: []
    }
  ]
};
