/* 模拟考试客观题版本：由课后习题就地改造，独立id，src指向原题。 */
export default {
  id: 'o-ch3-3',
  name: '习题3-3 泰勒公式',
  questions: [
    {
      id: 'o-ch3-3-q6',
      src: 'ch3-3-q6',
      point: ['第3章 微分中值定理与导数的应用', '洛必达法则与泰勒公式'],
      type: 'choice',
      score: 3,
      q: String.raw`$f(x)=\tan x$ 带佩亚诺余项的 3 阶麦克劳林公式为（　）。`,
      opts: [String.raw`$x-\frac{x^3}3+o(x^3)$`, String.raw`$x+\frac{x^3}6+o(x^3)$`, String.raw`$x+\frac{x^3}3+o(x^3)$`, String.raw`$x+2x^3+o(x^3)$`],
      ans: 'C',
      exp: String.raw`设$y=\tan x$。由$y'=1+y^2$和$y''=2yy'$得$y'''(0)=2[y'(0)]^2=2$。三次项要用导数值除以$3!$，所以系数是$1/3$。奇函数的偶次项都消失。`,
      rubric: []
    },
    {
      id: 'o-ch3-3-q9-s1',
      src: 'ch3-3-q9',
      point: ['第3章 微分中值定理与导数的应用', '洛必达法则与泰勒公式'],
      type: 'fill',
      auto: false,
      score: 5,
      q: String.raw`应用 3 阶泰勒公式求下列各数的近似值，并估计误差：
$\sqrt[3]{30}$
______`,
      ans: String.raw`设$t=1/9$，三次近似为$3(1+t/3-t^2/9+5t^3/81)\approx3.10724991$，截断误差小于$1.89\times10^{-5}$。`,
      exp: String.raw`$\sqrt[3]{30}=3(1+1/9)^{1/3}$。在0和$1/9$之间，$(1+t)^{1/3}$的四阶导数绝对值小于$80/81$。余项上界应取$3(80/81)(1/9)^4/4!$，最前面的3和原式一样。`,
      rubric: []
    },
    {
      id: 'o-ch3-3-q9-s2',
      src: 'ch3-3-q9',
      point: ['第3章 微分中值定理与导数的应用', '洛必达法则与泰勒公式'],
      type: 'choice',
      score: 5,
      q: String.raw`令$u=\pi/10$，用$u-u^3/6$近似$\sin18^\circ$。四次项为零，利用五阶拉格朗日余项及$|\cos\xi|\le1$直接得到的误差上界是（　）。`,
      opts: [String.raw`$u^3/6$`, String.raw`$u^4/24$`, String.raw`$u^5/24$`, String.raw`$u^5/120$`],
      ans: 'D',
      exp: String.raw`正弦在0处的四阶导数为0，所以保留到四阶时近似值不变。下一项余项为$\cos\xi\,u^5/5!$，取绝对值后不超过$u^5/120$，约为$2.55\times10^{-5}$。`,
      rubric: []
    },
    {
      id: 'o-ch3-3-q10-s1',
      src: 'ch3-3-q10',
      point: ['第3章 微分中值定理与导数的应用', '洛必达法则与泰勒公式'],
      type: 'fill',
      auto: true,
      score: 3,
      q: String.raw`利用泰勒公式求下列极限：
$\lim\limits_{x\to+\infty}\left(\sqrt[3]{x^3+3x^2}-\sqrt[4]{x^4-2x^3}\right)$
______`,
      ans: String.raw`$\frac32$`,
      exp: String.raw`两个根式提出$x$后，分别是$x(1+1/x+o(1/x))$和$x(1-1/(2x)+o(1/x))$。两项中的$x$相消，常数项相减为$1-(-1/2)$。只用根式都等价于$x$无法算出差。`,
      rubric: []
    },
    {
      id: 'o-ch3-3-q10-s2',
      src: 'ch3-3-q10',
      point: ['第3章 微分中值定理与导数的应用', '洛必达法则与泰勒公式'],
      type: 'choice',
      score: 3,
      q: String.raw`利用泰勒公式求下列极限：
$\lim\limits_{x\to0}\dfrac{\cos x-\mathrm{e}^{-\frac{x^2}{2}}}{x^2[x+\ln(1-x)]}$
（　）`,
      opts: [String.raw`$\frac16$`, String.raw`$-\frac16$`, String.raw`$\frac1{12}$`, String.raw`$0$`],
      ans: 'A',
      exp: String.raw`分子中的常数项和二次项相消，四次项系数是$1/24-1/8=-1/12$。分母中$x+\ln(1-x)$先消去一次项，再乘$x^2$，得到$-x^4/2+o(x^4)$。取四次项系数之比。`,
      rubric: []
    },
    {
      id: 'o-ch3-3-q10-s3',
      src: 'ch3-3-q10',
      point: ['第3章 微分中值定理与导数的应用', '洛必达法则与泰勒公式'],
      type: 'fill',
      auto: true,
      score: 3,
      q: String.raw`利用泰勒公式求下列极限：
$\lim\limits_{x\to0}\dfrac{1+\frac{1}{2}x^2-\sqrt{1+x^2}}{(\cos x-\mathrm{e}^{x^2})\sin x^2}$
______`,
      ans: String.raw`$-\frac1{12}$`,
      exp: String.raw`根式展开到$-x^4/8$，外面还有减号，分子首项为正的$x^4/8$。分母中$\cos x-e^{x^2}$从$-3x^2/2$开始，乘上$\sin(x^2)\sim x^2$，得到$-3x^4/2$。相除便得负的极限。`,
      rubric: []
    },
    {
      id: 'o-ch3-3-q10-s4',
      src: 'ch3-3-q10',
      point: ['第3章 微分中值定理与导数的应用', '洛必达法则与泰勒公式'],
      type: 'choice',
      score: 3,
      q: String.raw`利用泰勒公式求下列极限：
$\lim\limits_{x\to\infty}\left[x-x^2\ln\left(1+\dfrac{1}{x}\right)\right]$
（　）`,
      opts: [String.raw`$0$`, String.raw`$-\frac12$`, String.raw`$\frac12$`, String.raw`$1$`],
      ans: 'C',
      exp: String.raw`令$t=1/x$，原式为$[t-\ln(1+t)]/t^2$。将对数展开为$t-t^2/2+o(t^2)$，前面的$t$正好抵消，剩下正的二次项。`,
      rubric: []
    }
  ]
};
