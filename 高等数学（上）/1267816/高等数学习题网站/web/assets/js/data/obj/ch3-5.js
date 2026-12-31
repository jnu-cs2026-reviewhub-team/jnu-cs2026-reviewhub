/* 模拟考试客观题版本：由课后习题就地改造，独立id，src指向原题。 */
export default {
  id: 'o-ch3-5',
  name: '习题3-5 函数的极值与最大值最小值',
  questions: [
    {
      id: 'o-ch3-5-q1',
      src: 'ch3-5-q1',
      point: ['第3章 微分中值定理与导数的应用', '单调性、极值与最值'],
      type: 'choice',
      score: 2,
      q: String.raw`函数 $y=2x^3-6x^2-18x+7$ 的极大值为（　）。`,
      opts: [String.raw`$-47$`, String.raw`$-1$`, String.raw`$3$`, String.raw`$17$`],
      ans: 'D',
      exp: String.raw`导数为$6(x+1)(x-3)$，在$-1$处由正变负，在3处由负变正。题目问极大值，要把$-1$代回原函数，得到$-2-6+18+7=17$。$-1$本身是极大值点的横坐标。`,
      rubric: []
    },
    {
      id: 'o-ch3-5-q4-s1',
      src: 'ch3-5-q4',
      point: ['第3章 微分中值定理与导数的应用', '单调性、极值与最值'],
      type: 'fill',
      auto: false,
      score: 5,
      q: String.raw`设$f$在$x_0$处的首个非零导数为奇数阶$n$。用泰勒公式说明为什么这里不是极值点，填______。`,
      ans: String.raw`$f(x_0+h)-f(x_0)=h^n[f^{(n)}(x_0)/n!+o(1)]$，在两侧异号。`,
      exp: String.raw`括号趋于非零常数，所以在足够小的邻域里不变号。奇次幂$h^n$在左右两侧符号相反，函数值便一侧高、一侧低，不可能同时压在$f(x_0)$的同一边。`,
      rubric: []
    },
    {
      id: 'o-ch3-5-q4-s2',
      src: 'ch3-5-q4',
      point: ['第3章 微分中值定理与导数的应用', '单调性、极值与最值'],
      type: 'choice',
      score: 5,
      q: String.raw`若$f$在$x_0$处的首个非零导数为偶数阶$n$，且$f^{(n)}(x_0)<0$，则$x_0$是（　）。`,
      opts: [String.raw`极小值点`, String.raw`拐点且无极值`, String.raw`无法判断的驻点`, String.raw`极大值点`],
      ans: 'D',
      exp: String.raw`增量的首项为$f^{(n)}(x_0)h^n/n!$。因$n$为偶数，非零小量$h$的正负不影响$h^n$为正。系数为负，余项比首项小一个量级，附近两侧的函数值都比中心低。`,
      rubric: []
    },
    {
      id: 'o-ch3-5-q6-s1',
      src: 'ch3-5-q6',
      point: ['第3章 微分中值定理与导数的应用', '单调性、极值与最值'],
      type: 'fill',
      auto: false,
      score: 3,
      q: String.raw`求下列函数的最大值、最小值：
$y=2x^3-3x^2,-1\leqslant x\leqslant4$
______`,
      ans: String.raw`最大值$80$在$x=4$处取得，最小值$-5$在$x=-1$处取得。`,
      exp: String.raw`导数$6x(x-1)$给出候选点0和1，但闭区间还要看两端。按$-1,0,1,4$的顺序代入得到$-5,0,-1,80$。这道题的最值恰好都在端点。`,
      rubric: []
    },
    {
      id: 'o-ch3-5-q6-s2',
      src: 'ch3-5-q6',
      point: ['第3章 微分中值定理与导数的应用', '单调性、极值与最值'],
      type: 'choice',
      score: 3,
      q: String.raw`函数$y=x^4-8x^2+2$在$[-1,3]$上的最大值和最小值依次为（　）。`,
      opts: [String.raw`$2,-14$`, String.raw`$11,-5$`, String.raw`$11,-14$`, String.raw`$2,-5$`],
      ans: 'C',
      exp: String.raw`$y'=4x(x-2)(x+2)$，$-2$不在区间内。连续函数要比较端点与内部驻点，代入$-1,0,2,3$分别得$-5,2,-14,11$，最大值出现在右端。`,
      rubric: []
    },
    {
      id: 'o-ch3-5-q6-s3',
      src: 'ch3-5-q6',
      point: ['第3章 微分中值定理与导数的应用', '单调性、极值与最值'],
      type: 'fill',
      auto: false,
      score: 3,
      q: String.raw`求下列函数的最大值、最小值：
$y=x+\sqrt{1-x},-5\leqslant x\leqslant1$.
______`,
      ans: String.raw`最大值$5/4$在$x=3/4$处取得，最小值$\sqrt6-5$在$x=-5$处取得。`,
      exp: String.raw`令$u=\sqrt{1-x}$，则$0\le u\le\sqrt6$，原式变成$1-u^2+u=5/4-(u-1/2)^2$。离$1/2$最近的点给最大值，最远的端点$\sqrt6$给最小值。再换回$x=1-u^2$。`,
      rubric: []
    },
    {
      id: 'o-ch3-5-q7',
      src: 'ch3-5-q7',
      point: ['第3章 微分中值定理与导数的应用', '单调性、极值与最值'],
      type: 'choice',
      score: 2,
      q: String.raw`函数 $y=2x^3-6x^2-18x-7\ (1\leqslant x\leqslant4)$ 在 $[1,4]$ 上的最大值为（　）。`,
      opts: [String.raw`$-61$`, String.raw`$-47$`, String.raw`$-29$`, String.raw`$17$`],
      ans: 'C',
      exp: String.raw`$y'=6(x+1)(x-3)$，在$[1,4]$上先降后升，故3处为最小值。最大值只需比较端点，$y(1)=-29$比$y(4)=-47$大。`,
      rubric: []
    },
    {
      id: 'o-ch3-5-q18',
      src: 'ch3-5-q18',
      point: ['第3章 微分中值定理与导数的应用', '单调性、极值与最值'],
      type: 'choice',
      score: 2,
      q: String.raw`制作一个背包的成本为 $40$ 元，售出价为 $x$ 元时售出数 $n=\dfrac{a}{x-40}+b(80-x)$（$a,b>0$），带来最大利润的售出价为（　）元。`,
      opts: [String.raw`$40$`, String.raw`$50$`, String.raw`$60$`, String.raw`$80$`],
      ans: 'C',
      exp: String.raw`单件利润为$x-40$，乘销量后总利润化为$a+b(x-40)(80-x)=a+400b-b(x-60)^2$。因$b>0$，平方项为0时利润最大。`,
      rubric: []
    }
  ]
};
