/* 模拟考试客观题版本：由课后习题就地改造，独立id，src指向原题。 */
export default {
  id: 'o-ch3-9',
  name: '总习题三',
  questions: [
    {
      id: 'o-ch3-9-q2',
      src: 'ch3-9-q2',
      point: ['第3章 微分中值定理与导数的应用', '微分中值定理'],
      type: 'choice',
      score: 3,
      q: String.raw`设在 $[0,1]$ 上 $f''(x)>0$，则（　）。`,
      opts: [String.raw`$f'(1)>f'(0)>f(1)-f(0)$`, String.raw`$f'(1)>f(0)-f(1)>f'(0)$`, String.raw`$f'(1)>f(1)-f(0)>f'(0)$`, String.raw`$f(1)-f(0)>f'(1)>f'(0)$`],
      ans: 'C',
      exp: String.raw`把$f(1)-f(0)$写成割线斜率，中值定理说明它等于某个内点的$f'(\xi)$。二阶导数为正，切线斜率从左到右增大，所以该值严格夹在$f'(0)$与$f'(1)$之间。倒过来相减会改变增量的符号。`,
      rubric: []
    },
    {
      id: 'o-ch3-9-q3',
      src: 'ch3-9-q3',
      point: ['第3章 微分中值定理与导数的应用', '微分中值定理'],
      type: 'tf',
      score: 2,
      q: String.raw`判断：$f(x)=|x|$ 在 $[-1,1]$ 上连续、在 $(-1,1)$ 内除 $x=0$ 外处处可导，且存在 $\xi\in(-1,1)$ 使 $f(1)-f(-1)=f'(\xi)\cdot2$。`,
      ans: false,
      exp: String.raw`两端函数值同为1，题目要求一条水平切线。可左段斜率为$-1$，右段为$1$，唯一的转折点又不可导，因而找不到这样的$\xi$。`,
      rubric: []
    },
    {
      id: 'o-ch3-9-q4',
      src: 'ch3-9-q4',
      point: ['第3章 微分中值定理与导数的应用', '微分中值定理'],
      type: 'choice',
      score: 2,
      q: String.raw`设 $\lim\limits_{x\to\infty}f'(x)=k$，则 $\lim\limits_{x\to\infty}[f(x+a)-f(x)]=$（　）。`,
      opts: [String.raw`$k$`, String.raw`$k+a$`, String.raw`$ka$`, String.raw`$0$`],
      ans: 'C',
      exp: String.raw`用中值定理把函数差写为$af'(x+\theta a)$，其中$0<\theta<1$。自变量只挪动了有限距离，导数仍趋于$k$。别丢掉横向距离$a$，取$f(x)=kx$便能看出来。`,
      rubric: []
    },
    {
      id: 'o-ch3-9-q10-s1',
      src: 'ch3-9-q10',
      point: ['第3章 微分中值定理与导数的应用', '微分中值定理'],
      type: 'choice',
      score: 3,
      q: String.raw`求下列极限：
$\lim\limits_{x\to1}\dfrac{x-x^x}{1-x+\ln x}$
（　）`,
      opts: [String.raw`$2$`, String.raw`$1$`, String.raw`$-2$`, String.raw`$1/2$`],
      ans: 'A',
      exp: String.raw`分子分母在1处都为0，一阶导数也都为0。再求一次导数，分子的二阶导数为$-x^x[(1+\ln x)^2+1/x]$，分母的为$-1/x^2$。在1处相除得到$(-2)/(-1)=2$。`,
      rubric: []
    },
    {
      id: 'o-ch3-9-q10-s2',
      src: 'ch3-9-q10',
      point: ['第3章 微分中值定理与导数的应用', '微分中值定理'],
      type: 'fill',
      auto: true,
      score: 3,
      q: String.raw`求下列极限：
$\lim\limits_{x\to0}\left[\dfrac{1}{\ln(1+x)}-\dfrac{1}{x}\right]$
______`,
      ans: String.raw`$\frac12$`,
      exp: String.raw`通分后分子是$x-\ln(1+x)$，要保留对数展开的二次项才能看到差为$x^2/2+o(x^2)$。分母$x\ln(1+x)\sim x^2$，约去同阶小量即可。`,
      rubric: []
    },
    {
      id: 'o-ch3-9-q10-s3',
      src: 'ch3-9-q10',
      point: ['第3章 微分中值定理与导数的应用', '微分中值定理'],
      type: 'choice',
      score: 3,
      q: String.raw`求下列极限：
$\lim\limits_{x\to+\infty}\left(\dfrac{2}{\pi}\arctan x\right)^x$
（　）`,
      opts: [String.raw`$1$`, String.raw`$e^{-2/\pi}$`, String.raw`$e^{2/\pi}$`, String.raw`$e^{-\pi/2}$`],
      ans: 'B',
      exp: String.raw`先看底数比1小多少。用$\pi/2-\arctan x=\arctan(1/x)$，得到这个差约为$2/(\pi x)$。取对数后乘$x$，极限为$-2/\pi$。原式小于1，指数的符号也能据此检查。`,
      rubric: []
    },
    {
      id: 'o-ch3-9-q10-s4',
      src: 'ch3-9-q10',
      point: ['第3章 微分中值定理与导数的应用', '微分中值定理'],
      type: 'fill',
      auto: false,
      score: 3,
      q: String.raw`求下列极限：
$\lim\limits_{x\to\infty}\left[\left(a_1^{\frac{1}{x}}+a_2^{\frac{1}{x}}+\cdots+a_n^{\frac{1}{x}}\right)/n\right]^{nx}$（其中 $a_1,a_2,\cdots,a_n>0$）
______`,
      ans: String.raw`$a_1a_2\cdots a_n$`,
      exp: String.raw`令$t=1/x$。底数是$n$个$e^{t\ln a_i}$的平均值，展开后为$1+(t/n)\sum_i\ln a_i+o(t)$。取对数再乘$n/t$，剩下$\sum_i\ln a_i$。还原指数时，对数的和变为乘积。`,
      rubric: []
    },
    {
      id: 'o-ch3-9-q11-s1',
      src: 'ch3-9-q11',
      point: ['第3章 微分中值定理与导数的应用', '洛必达法则与泰勒公式'],
      type: 'choice',
      score: 3,
      q: String.raw`令$h=x-1$。$x^3\ln x$在1处的四阶泰勒公式为$h+\tfrac52h^2+\tfrac{11}6h^3+\tfrac14h^4+R_4$，其中$\xi$介于1与$x$之间。拉格朗日余项$R_4$为（　）。`,
      opts: [String.raw`$\frac{h^5}{20\xi^2}$`, String.raw`$-\frac{h^4}{4\xi^2}$`, String.raw`$-\frac{h^5}{20\xi^2}$`, String.raw`$-\frac{h^5}{20}$`],
      ans: 'C',
      exp: String.raw`四阶公式的余项要用五阶导数。求导到$f'''(x)=6\ln x+11$，再求两次得到$6/x,-6/x^2$。代入$f^{(5)}(\xi)h^5/5!$，得到$-h^5/(20\xi^2)$。直接取$\xi=1$会丢掉精确的余项。`,
      rubric: []
    },
    {
      id: 'o-ch3-9-q11-s2',
      src: 'ch3-9-q11',
      point: ['第3章 微分中值定理与导数的应用', '洛必达法则与泰勒公式'],
      type: 'fill',
      auto: false,
      score: 3,
      q: String.raw`求下列函数在指定点 $x_0$ 处具有指定阶数及余项的泰勒公式：
$f(x)=\arctan x,x_0=0,n=3$，佩亚诺余项
______`,
      ans: String.raw`$x-\tfrac13x^3+o(x^3)$`,
      exp: String.raw`由$(\arctan x)'=1/(1+x^2)=1-x^2+O(x^4)$，从0到$x$逐项积分，$-x^2$给出$-x^3/3$。偶次项为0也符合反正切的奇性。`,
      rubric: []
    },
    {
      id: 'o-ch3-9-q11-s3',
      src: 'ch3-9-q11',
      point: ['第3章 微分中值定理与导数的应用', '洛必达法则与泰勒公式'],
      type: 'choice',
      score: 3,
      q: String.raw`求下列函数在指定点 $x_0$ 处具有指定阶数及余项的泰勒公式：
$f(x)=\mathrm{e}^{\sin x},x_0=0,n=3$，佩亚诺余项
（　）`,
      opts: [String.raw`$1+x+\frac{x^2}2+o(x^3)$`, String.raw`$1+x+\frac{x^2}2+\frac{x^3}6+o(x^3)$`, String.raw`$1+x+\frac{x^2}2-\frac{x^3}6+o(x^3)$`, String.raw`$1+x-\frac{x^2}2+o(x^3)$`],
      ans: 'A',
      exp: String.raw`$\sin x=x-x^3/6+o(x^3)$。代入$e^u$，一次项$u$贡献$-x^3/6$，三次项$u^3/6$贡献$x^3/6$，两者正好抵消。二次项$u^2/2$只留下$x^2/2$。`,
      rubric: []
    },
    {
      id: 'o-ch3-9-q11-s4',
      src: 'ch3-9-q11',
      point: ['第3章 微分中值定理与导数的应用', '洛必达法则与泰勒公式'],
      type: 'fill',
      auto: false,
      score: 3,
      q: String.raw`求下列函数在指定点 $x_0$ 处具有指定阶数及余项的泰勒公式：
$f(x)=\ln\cos x,x_0=0,n=6$，佩亚诺余项
______`,
      ans: String.raw`$-\tfrac12x^2-\tfrac1{12}x^4-\tfrac1{45}x^6+o(x^6)$`,
      exp: String.raw`把$\cos x-1$记作$u$，从二次项开始，故只需算$u-u^2/2+u^3/3$。六次项的三个来源分别是$-1/720,1/48,-1/24$，相加才是$-1/45$。`,
      rubric: []
    },
    {
      id: 'o-ch3-9-q12-s1',
      src: 'ch3-9-q12',
      point: ['第3章 微分中值定理与导数的应用', '单调性、极值与最值'],
      type: 'choice',
      score: 3,
      q: String.raw`要证$0<x_1<x_2<\pi/2$时$\tan x_2/\tan x_1>x_2/x_1$，以下哪条单调性可以直接推出结论（　）。`,
      opts: [String.raw`$\tan x/x$严格递增`, String.raw`$\tan x$严格递增`, String.raw`$x/\tan x$严格递增`, String.raw`$x\tan x$严格递增`],
      ans: 'A',
      exp: String.raw`把同一个下标移到同一边，目标变成$\tan x_2/x_2>\tan x_1/x_1$。该商的导数为$(2x-\sin2x)/(2x^2\cos^2x)>0$。只知道$\tan x$递增，还不能比较它与$x$的增长比例。`,
      rubric: []
    },
    {
      id: 'o-ch3-9-q12-s2',
      src: 'ch3-9-q12',
      point: ['第3章 微分中值定理与导数的应用', '单调性、极值与最值'],
      type: 'fill',
      auto: false,
      score: 3,
      q: String.raw`为证$x>0$时$\ln(1+x)>\arctan x/(1+x)$，取$F(x)=(1+x)\ln(1+x)-\arctan x$。则$F'(x)=$______。`,
      ans: String.raw`$\ln(1+x)+\frac{x^2}{1+x^2}$`,
      exp: String.raw`乘积求导得$\ln(1+x)+1$。减去反正切的导数后，$1-1/(1+x^2)$合成一个正分式。$F$从$F(0)=0$严格增加，所以原不等式成立。`,
      rubric: []
    },
    {
      id: 'o-ch3-9-q12-s3',
      src: 'ch3-9-q12',
      point: ['第3章 微分中值定理与导数的应用', '单调性、极值与最值'],
      type: 'choice',
      score: 3,
      q: String.raw`当$e<a<b<e^2$时，以下哪个数是$\dfrac{\ln^2 b-\ln^2 a}{b-a}$的最大下界（　）。`,
      opts: [String.raw`$0$`, String.raw`$2/e$`, String.raw`$2/e^2$`, String.raw`$4/e^2$`],
      ans: 'D',
      exp: String.raw`中值定理把割线斜率写成$2\ln\xi/\xi$。它在$(e,e^2)$上严格递减，因为导数为$2(1-\ln\xi)/\xi^2<0$。让两端都逼近$e^2$，斜率便从上方逼近$4/e^2$，故下界不能再提高。`,
      rubric: []
    }
  ]
};
