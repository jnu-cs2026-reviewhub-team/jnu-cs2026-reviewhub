/* 模拟考试客观题版本：由课后习题就地改造，独立id，src指向原题。 */
export default {
  id: 'o-ch1-9',
  name: '习题 1-9 连续函数的运算与初等函数的连续性',
  questions: [
    {
      id: 'o-ch1-9-q1',
      src: 'ch1-9-q1',
      point: ['第1章 函数与极限', '连续与间断'],
      type: 'choice',
      score: 2,
      q: String.raw`设 $f(x)=\dfrac{x^3+3x^2-x-3}{x^2+x-6}$，则 $\lim\limits_{x\to0}f(x)=$（　）。`,
      opts: [String.raw`$-1/2$`, String.raw`$-2$`, String.raw`$1/2$`, String.raw`$2$`],
      ans: 'C',
      exp: String.raw`在0处分母为$-6$，分子为$-3$，所以直接取商即可。分母的零点在$-3$和2，和这次趋近的位置无关。`,
      rubric: []
    },
    {
      id: 'o-ch1-9-q3-s1',
      src: 'ch1-9-q3',
      point: ['第1章 函数与极限', '连续与间断'],
      type: 'choice',
      score: 1,
      q: String.raw`3. 求下列极限：
$\lim\limits_{x\to0}\sqrt{x^2-2x+5}$
（　）`,
      opts: [String.raw`$5$`, String.raw`$\sqrt5$`, String.raw`$0$`, String.raw`$\sqrt3$`],
      ans: 'B',
      exp: String.raw`把根号内写成$(x-1)^2+4$，它始终为正，在0处取5。开平方连续，极限还要再开一次方。`,
      rubric: []
    },
    {
      id: 'o-ch1-9-q3-s2',
      src: 'ch1-9-q3',
      point: ['第1章 函数与极限', '连续与间断'],
      type: 'fill',
      auto: true,
      score: 1,
      q: String.raw`3. 求下列极限：
$\lim\limits_{\alpha\to\frac{\pi}{4}}(\sin2\alpha)^3$
______`,
      ans: String.raw`$1$`,
      exp: String.raw`按复合次序，$2\alpha\to\pi/2$，正弦趋于1，最后才取三次方。`,
      rubric: []
    },
    {
      id: 'o-ch1-9-q3-s3',
      src: 'ch1-9-q3',
      point: ['第1章 函数与极限', '连续与间断'],
      type: 'choice',
      score: 1,
      q: String.raw`3. 求下列极限：
$\lim\limits_{x\to\frac{\pi}{6}}\ln(2\cos2x)$
（　）`,
      opts: [String.raw`$0$`, String.raw`$1$`, String.raw`$\ln2$`, String.raw`不存在`],
      ans: 'A',
      exp: String.raw`$2x\to\pi/3$，余弦趋于$1/2$，真数趋于1且附近为正。对数连续，所以得到$\ln1=0$。`,
      rubric: []
    },
    {
      id: 'o-ch1-9-q3-s4',
      src: 'ch1-9-q3',
      point: ['第1章 函数与极限', '连续与间断'],
      type: 'fill',
      auto: true,
      score: 1,
      q: String.raw`3. 求下列极限：
$\lim\limits_{x\to0}\dfrac{\sqrt{x+1}-1}{x}$
______`,
      ans: String.raw`$\frac12$`,
      exp: String.raw`乘上共轭式$\sqrt{1+x}+1$使分子成为$x$。约去$x$，剩下$1/(\sqrt{1+x}+1)$，令$x\to0$即可。`,
      rubric: []
    },
    {
      id: 'o-ch1-9-q3-s5',
      src: 'ch1-9-q3',
      point: ['第1章 函数与极限', '连续与间断'],
      type: 'choice',
      score: 1,
      q: String.raw`3. 求下列极限：
$\lim\limits_{x\to1}\dfrac{\sqrt{5x-4}-\sqrt{x}}{x-1}$
（　）`,
      opts: [String.raw`$1$`, String.raw`$2$`, String.raw`$4$`, String.raw`$5/2$`],
      ans: 'B',
      exp: String.raw`两根式相乘配成平方差，分子变为$5x-4-x=4(x-1)$。约分后分母中的根式和趋于2，所以是$4/2$。`,
      rubric: []
    },
    {
      id: 'o-ch1-9-q3-s6',
      src: 'ch1-9-q3',
      point: ['第1章 函数与极限', '连续与间断'],
      type: 'fill',
      auto: false,
      score: 1,
      q: String.raw`3. 求下列极限：
$\lim\limits_{x\to\alpha}\dfrac{\sin x-\sin\alpha}{x-\alpha}$
______`,
      ans: String.raw`$\cos\alpha$`,
      exp: String.raw`令$t=(x-\alpha)/2$。和差化积把原式变为$\frac{\sin t}{t}\cos\frac{x+\alpha}2$。前一因子趋于1，后一因子趋于$\cos\alpha$。`,
      rubric: []
    },
    {
      id: 'o-ch1-9-q3-s7',
      src: 'ch1-9-q3',
      point: ['第1章 函数与极限', '连续与间断'],
      type: 'choice',
      score: 1,
      q: String.raw`3. 求下列极限：
$\lim\limits_{x\to+\infty}(\sqrt{x^2+x}-\sqrt{x^2-x})$
（　）`,
      opts: [String.raw`$0$`, String.raw`$1/2$`, String.raw`$1$`, String.raw`$2$`],
      ans: 'C',
      exp: String.raw`两个根式都趋于无穷，不能直接相减。乘共轭后分子为$2x$，分母是两根式之和。同除以正的$x$，得到$2/(1+1)$。`,
      rubric: []
    },
    {
      id: 'o-ch1-9-q3-s8',
      src: 'ch1-9-q3',
      point: ['第1章 函数与极限', '连续与间断'],
      type: 'fill',
      auto: true,
      score: 1,
      q: String.raw`3. 求下列极限：
$\lim\limits_{x\to0}\dfrac{\left(1-\frac{1}{2}x^2\right)^{\frac{2}{3}}-1}{x\ln(1+x)}$
______`,
      ans: String.raw`$-\frac13$`,
      exp: String.raw`用$(1+u)^{2/3}-1\sim(2/3)u$，其中$u=-x^2/2$。分子相当于$-x^2/3$，分母$x\ln(1+x)\sim x^2$，约掉二次幂。`,
      rubric: []
    },
    {
      id: 'o-ch1-9-q4-s1',
      src: 'ch1-9-q4',
      point: ['第1章 函数与极限', '函数'],
      type: 'choice',
      score: 1,
      q: String.raw`4. 求下列极限：
$\lim\limits_{x\to\infty}e^{\frac{1}{x}}$
（　）`,
      opts: [String.raw`$0$`, String.raw`$1$`, String.raw`$e$`, String.raw`不存在`],
      ans: 'B',
      exp: String.raw`两端都有$1/x\to0$，连续的指数函数把它送到$e^0=1$。指数趋零与整个幂趋零不同。`,
      rubric: []
    },
    {
      id: 'o-ch1-9-q4-s2',
      src: 'ch1-9-q4',
      point: ['第1章 函数与极限', '函数'],
      type: 'fill',
      auto: true,
      score: 1,
      q: String.raw`4. 求下列极限：
$\lim\limits_{x\to0}\ln\dfrac{\sin x}{x}$
______`,
      ans: String.raw`$0$`,
      exp: String.raw`先看真数，$\sin x/x\to1$，所以在0附近它为正。再用对数在1处连续，得$\ln1=0$。`,
      rubric: []
    },
    {
      id: 'o-ch1-9-q4-s3',
      src: 'ch1-9-q4',
      point: ['第1章 函数与极限', '函数'],
      type: 'choice',
      score: 1,
      q: String.raw`4. 求下列极限：
$\lim\limits_{x\to\infty}\left(1+\dfrac{1}{x}\right)^{\frac{x}{2}}$
（　）`,
      opts: [String.raw`$\sqrt e$`, String.raw`$e$`, String.raw`$e^2$`, String.raw`$1$`],
      ans: 'A',
      exp: String.raw`指数$x/2$意味着先取$x$次幂再开平方。括号内的基本极限$(1+1/x)^x\to e$，再开根号即可。`,
      rubric: []
    },
    {
      id: 'o-ch1-9-q4-s4',
      src: 'ch1-9-q4',
      point: ['第1章 函数与极限', '函数'],
      type: 'fill',
      auto: false,
      score: 1,
      q: String.raw`4. 求下列极限：
$\lim\limits_{x\to0}(1+3\tan^2x)^{\cot^2x}$
______`,
      ans: String.raw`$e^3$`,
      exp: String.raw`令$u=3\tan^2x\to0$，则$\cot^2x=3/u$。原式成为$[(1+u)^{1/u}]^3$，因此极限是$e$的三次方。`,
      rubric: []
    },
    {
      id: 'o-ch1-9-q4-s5',
      src: 'ch1-9-q4',
      point: ['第1章 函数与极限', '函数'],
      type: 'choice',
      score: 1,
      q: String.raw`4. 求下列极限：
$\lim\limits_{x\to\infty}\left(\dfrac{3+x}{6+x}\right)^{\frac{x-1}{2}}$
（　）`,
      opts: [String.raw`$e^{3/2}$`, String.raw`$e^{-3/2}$`, String.raw`$e^{-3}$`, String.raw`$1$`],
      ans: 'B',
      exp: String.raw`底数写成$1-3/(x+6)$。取对数后用$\ln(1+u)\sim u$，得$-3(x-1)/[2(x+6)]\to-3/2$。再用指数还原，负号来自分子比原分母少3。`,
      rubric: []
    },
    {
      id: 'o-ch1-9-q4-s6',
      src: 'ch1-9-q4',
      point: ['第1章 函数与极限', '函数'],
      type: 'fill',
      auto: true,
      score: 1,
      q: String.raw`4. 求下列极限：
$\lim\limits_{x\to0}\dfrac{\sqrt{1+\tan x}-\sqrt{1+\sin x}}{x\sqrt{1+\sin^2x}-x}$
______`,
      ans: String.raw`$\frac12$`,
      exp: String.raw`分子有理化，得$(\tan x-\sin x)/(\sqrt{1+\tan x}+\sqrt{1+\sin x})\sim x^3/4$，因为$\tan x-\sin x=\sin x(\sec x-1)\sim x^3/2$。分母提$x$后有理化，等价于$x\sin^2x/2\sim x^3/2$。两系数相除得一半。`,
      rubric: []
    },
    {
      id: 'o-ch1-9-q4-s7',
      src: 'ch1-9-q4',
      point: ['第1章 函数与极限', '函数'],
      type: 'choice',
      score: 1,
      q: String.raw`4. 求下列极限：
$\lim\limits_{x\to e}\dfrac{\ln x-1}{x-e}$
（　）`,
      opts: [String.raw`$1$`, String.raw`$e$`, String.raw`$1/e$`, String.raw`$0$`],
      ans: 'C',
      exp: String.raw`$\ln x-1=\ln(x/e)$。令$t=(x-e)/e$，原式等于$\frac1e\frac{\ln(1+t)}t$，取极限后第二个因子为1。`,
      rubric: []
    },
    {
      id: 'o-ch1-9-q4-s8',
      src: 'ch1-9-q4',
      point: ['第1章 函数与极限', '函数'],
      type: 'fill',
      auto: true,
      score: 1,
      q: String.raw`4. 求下列极限：
$\lim\limits_{x\to0}\dfrac{e^{3x}-e^{2x}-e^x+1}{\sqrt[3]{(1-x)(1+x)}-1}$
______`,
      ans: String.raw`$-6$`,
      exp: String.raw`把$e^x$看成整体，分子分组为$(e^{2x}-1)(e^x-1)\sim2x^2$。分母$(1-x^2)^{1/3}-1\sim-x^2/3$。同阶相除得$2/(-1/3)$。`,
      rubric: []
    },
    {
      id: 'o-ch1-9-q5-s1',
      src: 'ch1-9-q5',
      point: ['第1章 函数与极限', '连续与间断'],
      type: 'tf',
      score: 2,
      q: String.raw`判断对错。$f$在实数轴上连续且处处非零，$\varphi$在实数轴上有定义且有间断点，则$\varphi(f(x))$必有间断点。`,
      ans: false,
      exp: String.raw`取$f(x)=e^x$，让$\varphi$只在0跳跃，负半轴取$-1$，其余取1。内层只输出正数，因此复合函数恒为1。`,
      rubric: []
    },
    {
      id: 'o-ch1-9-q5-s2',
      src: 'ch1-9-q5',
      point: ['第1章 函数与极限', '连续与间断'],
      type: 'tf',
      score: 2,
      q: String.raw`判断对错。若$\varphi$在实数轴上有定义且有间断点，则$[\varphi(x)]^2$必有间断点。`,
      ans: false,
      exp: String.raw`让$\varphi$从$-1$跳到1。虽然它在跳点不连续，平方却把这两个值都变为1，整条图像成了水平线。`,
      rubric: []
    },
    {
      id: 'o-ch1-9-q5-s3',
      src: 'ch1-9-q5',
      point: ['第1章 函数与极限', '连续与间断'],
      type: 'tf',
      score: 2,
      q: String.raw`判断对错。$f$在实数轴上连续且处处非零，$\varphi$在实数轴上有定义且有间断点，则$f(\varphi(x))$未必有间断点。`,
      ans: true,
      exp: String.raw`“未必”只需要一个例子。取常函数$f(x)=1$，无论$\varphi$怎样间断，复合后的输出永远是1。`,
      rubric: []
    },
    {
      id: 'o-ch1-9-q5-s4',
      src: 'ch1-9-q5',
      point: ['第1章 函数与极限', '连续与间断'],
      type: 'tf',
      score: 2,
      q: String.raw`判断对错。$f$在实数轴上连续且处处非零，$\varphi$在实数轴上有定义且有间断点，则$\varphi(x)/f(x)$必有间断点。`,
      ans: true,
      exp: String.raw`如果商也处处连续，把它与$f$相乘便能恢复$\varphi$。两个连续函数的乘积仍连续，这与$\varphi$有间断点矛盾。`,
      rubric: []
    },
    {
      id: 'o-ch1-9-q6',
      src: 'ch1-9-q6',
      point: ['第1章 函数与极限', '连续与间断'],
      type: 'choice',
      score: 2,
      q: String.raw`设 $f(x)=\begin{cases}e^x,&x<0,\\a+x,&x\ge0.\end{cases}$ 若 $f(x)$ 在 $(-\infty,+\infty)$ 内连续，则 $a=$（　）。`,
      opts: [String.raw`$1$`, String.raw`$-1$`, String.raw`$2$`, String.raw`$0$`],
      ans: 'A',
      exp: String.raw`左侧的指数函数趋于$e^0=1$。右侧的极限和0处函数值都是$a$。三者相等只需$a=1$。`,
      rubric: []
    }
  ]
};
