/* 模拟考试客观题版本：由课后习题就地改造，独立id，src指向原题。 */
export default {
  id: 'o-ch2-5',
  name: '习题2-5 函数的微分',
  questions: [
    {
      id: 'o-ch2-5-q3-s1',
      src: 'ch2-5-q3',
      point: ['第2章 导数与微分', '微分与近似计算'],
      type: 'choice',
      score: 1,
      q: String.raw`求下列函数的微分：
$y=\dfrac{1}{x}+2\sqrt{x}$
（　）`,
      opts: [String.raw`$(\frac1{x^2}+\frac1{\sqrt x})\,dx$`, String.raw`$(-\frac1{x^2}+\frac1{2\sqrt x})\,dx$`, String.raw`$(-\frac1{x^2}+\frac1{\sqrt x})\,dx$`, String.raw`$(-\frac1x+\frac1{\sqrt x})\,dx$`],
      ans: 'C',
      exp: String.raw`$x^{-1}$求导得到$-x^{-2}$。$2\sqrt x$里的2和求导出现的$1/2$抵消，故根式项为$1/\sqrt x$。两项相加后乘$dx$。`,
      rubric: []
    },
    {
      id: 'o-ch2-5-q3-s2',
      src: 'ch2-5-q3',
      point: ['第2章 导数与微分', '微分与近似计算'],
      type: 'choice',
      score: 1,
      q: String.raw`求下列函数的微分：
$y=x\sin 2x$
（　）`,
      opts: [String.raw`$2x\cos 2x\,dx$`, String.raw`$(\sin 2x+x\cos 2x)\,dx$`, String.raw`$(\sin 2x+2x\cos 2x)\,dx$`, String.raw`$(2\sin 2x+x\cos 2x)\,dx$`],
      ans: 'C',
      exp: String.raw`对$x$求导留下$\sin 2x$，对$\sin 2x$求导留下$2x\cos 2x$，两项都要乘$dx$。这里的2来自角度的变化。`,
      rubric: []
    },
    {
      id: 'o-ch2-5-q3-s3',
      src: 'ch2-5-q3',
      point: ['第2章 导数与微分', '微分与近似计算'],
      type: 'fill',
      score: 1,
      q: String.raw`设$y=x/\sqrt{1+x^2}$，若$dy=(1+x^2)^p\,dx$，则$p=$______。`,
      ans: String.raw`$-\frac32$`,
      exp: String.raw`写成$x(1+x^2)^{-1/2}$。求导后提出$(1+x^2)^{-3/2}$，括号中为$1+x^2-x^2=1$，故最终的幂次是$-3/2$。`,
      rubric: []
    },
    {
      id: 'o-ch2-5-q3-s4',
      src: 'ch2-5-q3',
      point: ['第2章 导数与微分', '微分与近似计算'],
      type: 'choice',
      score: 1,
      q: String.raw`求下列函数的微分：
$y=\ln^2(1-x)$
（　）`,
      opts: [String.raw`$\frac{2\ln(1-x)}{1-x}\,dx$`, String.raw`$-\frac{2\ln(1-x)}{1-x}\,dx$`, String.raw`$-\frac{2}{1-x}\,dx$`, String.raw`$\frac{2\ln(1-x)}x\,dx$`],
      ans: 'B',
      exp: String.raw`从外层开始，平方给出$2\ln(1-x)$，对数给出$1/(1-x)$，最内层$1-x$再给出$-1$。微分的负号正是最后这一步产生的。`,
      rubric: []
    },
    {
      id: 'o-ch2-5-q3-s5',
      src: 'ch2-5-q3',
      point: ['第2章 导数与微分', '微分与近似计算'],
      type: 'fill',
      score: 1,
      q: String.raw`设$y=x^2e^{2x}$，在$x=1$处有$dy=k e^2\,dx$，则$k=$______。`,
      ans: String.raw`$4$`,
      exp: String.raw`两个因子各求一次导数，$dy=(2xe^{2x}+2x^2e^{2x})\,dx$。在$x=1$时，两项各给出$2e^2$。`,
      rubric: []
    },
    {
      id: 'o-ch2-5-q3-s6',
      src: 'ch2-5-q3',
      point: ['第2章 导数与微分', '微分与近似计算'],
      type: 'choice',
      score: 1,
      q: String.raw`设$y=e^{-x}\cos(3-x)$，记$u=3-x$，则$dy=$（　）。`,
      opts: [String.raw`$e^{-x}(\cos u+\sin u)\,dx$`, String.raw`$-e^{-x}(\cos u+\sin u)\,dx$`, String.raw`$e^{-x}(\sin u-\cos u)\,dx$`, String.raw`$e^{-x}(\cos u-\sin u)\,dx$`],
      ans: 'C',
      exp: String.raw`指数函数求导带一个负号，给出$-e^{-x}\cos u$。余弦求导带负号，但$u'=-1$，因此另一项是正的$e^{-x}\sin u$。`,
      rubric: []
    },
    {
      id: 'o-ch2-5-q3-s7',
      src: 'ch2-5-q3',
      point: ['第2章 导数与微分', '微分与近似计算'],
      type: 'fill',
      auto: false,
      score: 1,
      q: String.raw`求下列函数的微分：
$y=\arcsin\sqrt{1-x^2}$
______`,
      ans: String.raw`当$0<|x|<1$时，$dy=-\frac{x}{|x|\sqrt{1-x^2}}\,dx$。零点不可微。`,
      exp: String.raw`原函数等于$\arccos|x|$。在$x>0$时求$\arccos x$的导数，在$x<0$时求$\arccos(-x)$的导数。两边分别趋向$-1$和1，所以零点不能套用同一个微分公式。`,
      rubric: []
    },
    {
      id: 'o-ch2-5-q3-s8',
      src: 'ch2-5-q3',
      point: ['第2章 导数与微分', '微分与近似计算'],
      type: 'choice',
      score: 1,
      q: String.raw`设$u=1+2x^2$，$y=\tan^2u$，则$dy=$（　）。`,
      opts: [String.raw`$4x\tan u\sec^2u\,dx$`, String.raw`$8x\tan u\sec^2u\,dx$`, String.raw`$8x\sec^2u\,dx$`, String.raw`$2\tan u\sec^2u\,dx$`],
      ans: 'B',
      exp: String.raw`沿$y=(\tan u)^2$向内，依次乘上$2\tan u$、$\sec^2u$和$u'=4x$。系数为$8x$，还须保留$\tan u$。`,
      rubric: []
    },
    {
      id: 'o-ch2-5-q3-s9',
      src: 'ch2-5-q3',
      point: ['第2章 导数与微分', '微分与近似计算'],
      type: 'fill',
      score: 1,
      q: String.raw`设$y=\arctan\frac{1-x^2}{1+x^2}$，若$dy=\frac{kx}{1+x^4}\,dx$，则$k=$______。`,
      ans: String.raw`$-2$`,
      exp: String.raw`内层分式求导得$-4x/(1+x^2)^2$。应用反正切的导数，分母变成$(1+x^2)^2+(1-x^2)^2=2(1+x^4)$，分子里的$-4$便约成$-2$。`,
      rubric: []
    },
    {
      id: 'o-ch2-5-q3-s10',
      src: 'ch2-5-q3',
      point: ['第2章 导数与微分', '微分与近似计算'],
      type: 'choice',
      score: 1,
      q: String.raw`求下列函数的微分：
$s=A\sin(\omega t+\varphi)$（$A,\omega,\varphi$ 是常数）
（　）`,
      opts: [String.raw`$A\omega\cos(\omega t+\varphi)\,dt$`, String.raw`$A\cos(\omega t+\varphi)\,dt$`, String.raw`$-A\omega\cos(\omega t+\varphi)\,dt$`, String.raw`$A\omega\sin(\omega t+\varphi)\,dt$`],
      ans: 'A',
      exp: String.raw`自变量是$t$。相位$\omega t+\varphi$的微分是$\omega\,dt$，常数$\varphi$仍留在余弦里。乘上外层的$A\cos(\omega t+\varphi)$就是$ds$。`,
      rubric: []
    },
    {
      id: 'o-ch2-5-q4',
      src: 'ch2-5-q4',
      point: ['第2章 导数与微分', '微分与近似计算'],
      type: 'choice',
      score: 3,
      q: String.raw`使 $\mathrm{d}(\quad)=3x\mathrm{d}x$ 成立的是（　）。`,
      opts: [String.raw`$3x^2+C$`, String.raw`$\frac32x^2+C$`, String.raw`$\frac32x+C$`, String.raw`$x^3+C$`],
      ans: 'B',
      exp: String.raw`要求括号中的函数导数为$3x$。给$x^2$求导会带出系数2，因此要先乘$3/2$。常数$C$求微分后为0，不影响等式。`,
      rubric: []
    },
    {
      id: 'o-ch2-5-q7-s1',
      src: 'ch2-5-q7',
      point: ['第2章 导数与微分', '微分与近似计算'],
      type: 'fill',
      auto: false,
      score: 5,
      q: String.raw`在$30^\circ$处用微分估算$\cos 29^\circ$，结果约为______。`,
      ans: String.raw`$\sqrt3/2+\pi/360\approx0.87475$`,
      exp: String.raw`向左走一度意味着$\Delta x=-\pi/180$。余弦在$30^\circ$处的斜率为$-1/2$，函数值应比$\sqrt3/2$大约$\pi/360$。若变小了，就要检查增量的符号。`,
      rubric: []
    },
    {
      id: 'o-ch2-5-q7-s2',
      src: 'ch2-5-q7',
      point: ['第2章 导数与微分', '微分与近似计算'],
      type: 'choice',
      score: 5,
      q: String.raw`在$135^\circ$处作一次近似，$\tan136^\circ$约为（　）。`,
      opts: [String.raw`$-1.03491$`, String.raw`$-0.96509$`, String.raw`$-0.98255$`, String.raw`$0.96509$`],
      ans: 'B',
      exp: String.raw`$\tan135^\circ=-1$，斜率是$1+\tan^2135^\circ=2$。向右增加$\pi/180$弧度，近似值增加$\pi/90$，所以仍为负但更接近0。`,
      rubric: []
    },
    {
      id: 'o-ch2-5-q8-s1',
      src: 'ch2-5-q8',
      point: ['第2章 导数与微分', '微分与近似计算'],
      type: 'fill',
      auto: false,
      score: 5,
      q: String.raw`在$x=0.5$处用微分估算$\arcsin0.5002$，精确到角秒约为______。`,
      ans: String.raw`$30^\circ 0'48''$`,
      exp: String.raw`基准角是$30^\circ$。增量约为$0.0002/\sqrt{1-0.5^2}=0.0004/\sqrt3$弧度，乘$180\times3600/\pi$得到$47.63''$。取最接近的整数是48角秒。`,
      rubric: []
    },
    {
      id: 'o-ch2-5-q8-s2',
      src: 'ch2-5-q8',
      point: ['第2章 导数与微分', '微分与近似计算'],
      type: 'choice',
      score: 5,
      q: String.raw`在$x=0.5$处用微分估算$\arccos0.4995$，取到角分约为（　）。`,
      opts: [String.raw`$60^\circ2'$`, String.raw`$59^\circ58'$`, String.raw`$60^\circ1'$`, String.raw`$30^\circ2'$`],
      ans: 'A',
      exp: String.raw`反余弦的斜率为$-2/\sqrt3$，自变量减少$0.0005$，角度反而增大。$0.001/\sqrt3$弧度约为$1.985'$，应在$60^\circ$上加约2角分。`,
      rubric: []
    },
    {
      id: 'o-ch2-5-q9-s1',
      src: 'ch2-5-q9',
      point: ['第2章 导数与微分', '微分与近似计算'],
      type: 'fill',
      score: 3,
      q: String.raw`在0处用一次近似$\tan x\approx kx$，其中$x$用弧度表示，则$k=$______。`,
      ans: String.raw`$1$`,
      exp: String.raw`近似式用的是原点的切线。$\tan0=0$确定截距，$(\tan x)'|_{x=0}=\sec^20=1$确定斜率。角度若用度数，需要先换成弧度。`,
      rubric: []
    },
    {
      id: 'o-ch2-5-q9-s2',
      src: 'ch2-5-q9',
      point: ['第2章 导数与微分', '微分与近似计算'],
      type: 'choice',
      score: 3,
      q: String.raw`$\ln(1+x)$在$x=0$处的切线方程为（　）。`,
      opts: [String.raw`$y=x$`, String.raw`$y=1+x$`, String.raw`$y=-x$`, String.raw`$y=1-x$`],
      ans: 'A',
      exp: String.raw`把$1+x$代入对数后，零点函数值为$\ln1=0$。斜率$1/(1+x)$在0处为1。切线过原点，截距为1的式子可直接排除。`,
      rubric: []
    },
    {
      id: 'o-ch2-5-q9-s3',
      src: 'ch2-5-q9',
      point: ['第2章 导数与微分', '微分与近似计算'],
      type: 'fill',
      score: 3,
      q: String.raw`利用$x=0$处的一次近似，$\sqrt[5]{1+x}\approx1+kx$，则$k=$______。`,
      ans: String.raw`$\frac15$`,
      exp: String.raw`把五次根写成$(1+x)^{1/5}$，导数为$\frac15(1+x)^{-4/5}$。在0处第二个因子为1，所以一次项的系数等于指数$1/5$。`,
      rubric: []
    },
    {
      id: 'o-ch2-5-q9-s4',
      src: 'ch2-5-q9',
      point: ['第2章 导数与微分', '微分与近似计算'],
      type: 'choice',
      score: 3,
      q: String.raw`用零点处的一次近似估算$e^{0.002}$、$\tan45'$和$\ln1.002$，依次得到（　）。`,
      opts: [String.raw`$(1.002,0.75,0.002)$`, String.raw`$(1.002,0.01309,0.002)$`, String.raw`$(0.002,0.01309,1.002)$`, String.raw`$(1.002,0.01309,1.002)$`],
      ans: 'B',
      exp: String.raw`$e^x$在0处的截距和斜率都为1，用$1+x$。$\tan x$和$\ln(1+x)$都过原点且斜率为1，用$x$。$45'$是0.75度，换成弧度才是$\pi/240\approx0.01309$。`,
      rubric: []
    },
    {
      id: 'o-ch2-5-q10-s1',
      src: 'ch2-5-q10',
      point: ['第2章 导数与微分', '微分与近似计算'],
      type: 'fill',
      score: 5,
      q: String.raw`用$x=1000$处的切线估算$\sqrt[3]{996}$，四舍五入保留三位小数，得______。`,
      ans: String.raw`$9.987$`,
      exp: String.raw`立方根在1000处为10，导数为$1/(3\times10^2)=1/300$。自变量减少4，切线给出的值是$10-4/300=9.98666\ldots$。`,
      rubric: []
    },
    {
      id: 'o-ch2-5-q10-s2',
      src: 'ch2-5-q10',
      point: ['第2章 导数与微分', '微分与近似计算'],
      type: 'choice',
      score: 5,
      q: String.raw`用微分估算$\sqrt[6]{65}$，保留四位小数，得到（　）。`,
      opts: [String.raw`$2.0026$`, String.raw`$2.0104$`, String.raw`$2.0052$`, String.raw`$2.1667$`],
      ans: 'C',
      exp: String.raw`离65最近的六次方数是$2^6=64$。由$x=y^6$得$dx=6y^5\,dy$，取$y=2$、$dx=1$，有$dy=1/192\approx0.00521$。加回原值2。`,
      rubric: []
    }
  ]
};
