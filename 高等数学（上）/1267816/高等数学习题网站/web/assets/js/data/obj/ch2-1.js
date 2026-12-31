/* 模拟考试客观题版本：由课后习题就地改造，独立id，src指向原题。 */
export default {
  id: 'o-ch2-1',
  name: '习题2-1 导数概念',
  questions: [
    {
      id: 'o-ch2-1-q3-s1',
      src: 'ch2-1-q3',
      point: ['第2章 导数与微分', '导数概念与可导性'],
      type: 'fill',
      auto: true,
      score: 5,
      q: String.raw`生产$x$件的总成本为$C(x)=2000+100x-0.1x^2$元。生产100件时的边际成本为______元/件。`,
      ans: String.raw`$80$`,
      exp: String.raw`边际成本问总成本的变化率，$C'(x)=100-0.2x$，代入100得到80。固定成本2000不随产量变，求导后消失。`,
      rubric: []
    },
    {
      id: 'o-ch2-1-q3-s2',
      src: 'ch2-1-q3',
      point: ['第2章 导数与微分', '导数概念与可导性'],
      type: 'choice',
      score: 5,
      q: String.raw`生产$x$件产品的成本为$C(x)=2000+100x-0.1x^2$元。第101件实际增加的成本为（　）。`,
      opts: [String.raw`$79.9$元`, String.raw`$80$元`, String.raw`$80.1$元`, String.raw`$11079.9$元`],
      ans: 'A',
      exp: String.raw`多做一件的成本是两次总成本之差。$C(101)-C(100)=100-0.1(101^2-100^2)=79.9$元。80元是按导数估出来的近似值。`,
      rubric: []
    },
    {
      id: 'o-ch2-1-q6',
      src: 'ch2-1-q6',
      point: ['第2章 导数与微分', '导数概念与可导性'],
      type: 'choice',
      score: 3,
      q: String.raw`设$f'(x_0)$存在，下列哪个极限恒等于$2f'(x_0)$？（　）`,
      opts: [String.raw`$\lim_{h\to0}\dfrac{f(x_0+h)-f(x_0-h)}{2h}$`, String.raw`$\lim_{h\to0}\dfrac{f(x_0+h)-f(x_0)}h$`, String.raw`$\lim_{h\to0}\dfrac{f(x_0+h)-f(x_0-h)}h$`, String.raw`$\lim_{h\to0}\dfrac{f(x_0-h)-f(x_0)}h$`],
      ans: 'C',
      exp: String.raw`分子从$x_0-h$跨到$x_0+h$，总跨度是$2h$。在C中加减$f(x_0)$，除以$h$后两段各自趋于$f'(x_0)$。A又多除以2，B只走一段，D把方向反了。`,
      rubric: []
    },
    {
      id: 'o-ch2-1-q9-s1',
      src: 'ch2-1-q9',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'choice',
      score: 1,
      q: String.raw`求下列函数的导数：
$y=x^4$
（　）`,
      opts: [String.raw`$4x^3$`, String.raw`$x^3$`, String.raw`$4x^4$`, String.raw`$3x^4$`],
      ans: 'A',
      exp: String.raw`幂函数求导要把原指数4提到前面，再把剩下的幂次减为3。只做一步就会漏掉系数或没降幂。`,
      rubric: []
    },
    {
      id: 'o-ch2-1-q9-s2',
      src: 'ch2-1-q9',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'choice',
      score: 1,
      q: String.raw`$x\ne0$时，$y=\sqrt[3]{x^2}$的导数为（　）。`,
      opts: [String.raw`$\frac23x^{1/3}$`, String.raw`$\frac13x^{-2/3}$`, String.raw`$\frac32x^{1/2}$`, String.raw`$\frac2{3\sqrt[3]x}$`],
      ans: 'D',
      exp: String.raw`先把根式改写为$x^{2/3}$，指数减1得到$-1/3$，对应立方根的倒数。原函数在0处有值，导数却不存在。`,
      rubric: []
    },
    {
      id: 'o-ch2-1-q9-s3',
      src: 'ch2-1-q9',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'choice',
      score: 1,
      q: String.raw`求下列函数的导数：
$y=x^{1.6}$
（　）`,
      opts: [String.raw`$0.6x^{1.6}$`, String.raw`$1.6x^{0.6}$`, String.raw`$1.6x^{-0.6}$`, String.raw`$x^{0.6}$`],
      ans: 'B',
      exp: String.raw`小数指数仍适用幂函数求导法则。系数取原指数1.6，新的指数为$1.6-1=0.6$。`,
      rubric: []
    },
    {
      id: 'o-ch2-1-q9-s4',
      src: 'ch2-1-q9',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'choice',
      score: 1,
      q: String.raw`求下列函数的导数：
$y=\dfrac{1}{\sqrt{x}}$
（　）`,
      opts: [String.raw`$\frac1{2\sqrt x}$`, String.raw`$-\frac1{2\sqrt x}$`, String.raw`$-\frac1{2x\sqrt x}$`, String.raw`$-\frac1{x^2}$`],
      ans: 'C',
      exp: String.raw`根号在分母，原幂次是$-1/2$。减1得到$-3/2$，故导数是$-\frac12x^{-3/2}$。原函数随$x$增大而减小，符号也吻合。`,
      rubric: []
    },
    {
      id: 'o-ch2-1-q9-s5',
      src: 'ch2-1-q9',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'choice',
      score: 1,
      q: String.raw`求下列函数的导数：
$y=\dfrac{1}{x^2}$
（　）`,
      opts: [String.raw`$-2/x$`, String.raw`$-2/x^3$`, String.raw`$2/x^3$`, String.raw`$-1/x^2$`],
      ans: 'B',
      exp: String.raw`$1/x^2=x^{-2}$。负指数移到前面保留负号，剩下的指数为$-2-1=-3$。`,
      rubric: []
    },
    {
      id: 'o-ch2-1-q9-s6',
      src: 'ch2-1-q9',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'choice',
      score: 1,
      q: String.raw`求下列函数的导数：
$y=x^3\sqrt[5]{x}$
（　）`,
      opts: [String.raw`$3x^2\sqrt[5]x$`, String.raw`$\frac{16}5x^{16/5}$`, String.raw`$\frac{14}5x^{9/5}$`, String.raw`$\frac{16}5x^{11/5}$`],
      ans: 'D',
      exp: String.raw`两个因子的底数相同，先相加指数，$3+1/5=16/5$。求导降一次幂得到$11/5$。只对$x^3$求导会漏算另一个因子的变化。`,
      rubric: []
    },
    {
      id: 'o-ch2-1-q9-s7',
      src: 'ch2-1-q9',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'choice',
      score: 1,
      q: String.raw`求下列函数的导数：
$y=\dfrac{x^2\sqrt[3]{x^2}}{\sqrt{x^5}}$.
（　）`,
      opts: [String.raw`$\frac56x^{-1/6}$`, String.raw`$\frac16x^{5/6}$`, String.raw`$6x^5$`, String.raw`$\frac16x^{-5/6}$`],
      ans: 'D',
      exp: String.raw`$x>0$。分子总指数$2+2/3$，分母指数$5/2$，相减后只剩$1/6$。最后才对$x^{1/6}$求导。`,
      rubric: []
    },
    {
      id: 'o-ch2-1-q10',
      src: 'ch2-1-q10',
      point: ['第2章 导数与微分', '导数概念与可导性'],
      type: 'choice',
      score: 2,
      q: String.raw`设位移$s=t^3$，单位为米，时间$t$以秒计。$t=2$时的瞬时速度为（　）米/秒。`,
      opts: [String.raw`$12$`, String.raw`$8$`, String.raw`$6$`, String.raw`$4$`],
      ans: 'A',
      exp: String.raw`速度函数为$3t^2$，代入2得12。直接代入位移函数得到8，再除以2得到4，那是前两秒的平均速度。`,
      rubric: []
    },
    {
      id: 'o-ch2-1-q11',
      src: 'ch2-1-q11',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'tf',
      score: 2,
      q: String.raw`判断：若 $f(x)$ 为偶函数且 $f'(0)$ 存在，则 $f'(0)=0$。`,
      ans: true,
      exp: String.raw`偶性使$f(h)-f(0)=f(-h)-f(0)$。左右差商的分母互为相反数，而极限又必须相同，所以只能同时为0。假设导数存在很重要，$|x|$就有尖角。`,
      rubric: []
    },
    {
      id: 'o-ch2-1-q12',
      src: 'ch2-1-q12',
      point: ['第2章 导数与微分', '导数概念与可导性'],
      type: 'choice',
      score: 3,
      q: String.raw`曲线 $y=\sin x$ 在 $x=\dfrac{2\pi}{3}$ 处的切线斜率为（　）。`,
      opts: [String.raw`$\dfrac{\sqrt{3}}{2}$`, String.raw`$-\dfrac{1}{2}$`, String.raw`$-1$`, String.raw`$\dfrac{1}{2}$`],
      ans: 'B',
      exp: String.raw`斜率取导数$\cos x$。$2\pi/3$在第二象限，$\cos(2\pi/3)=-\cos(\pi/3)=-1/2$，正弦值给的是切点高度。`,
      rubric: []
    },
    {
      id: 'o-ch2-1-q14',
      src: 'ch2-1-q14',
      point: ['第2章 导数与微分', '导数概念与可导性'],
      type: 'choice',
      score: 2,
      q: String.raw`曲线 $y=\mathrm{e}^x$ 在点 $(0,1)$ 处的切线方程为（　）。`,
      opts: [String.raw`$y=x$`, String.raw`$y=1-x$`, String.raw`$y=1$`, String.raw`$y=x+1$`],
      ans: 'D',
      exp: String.raw`在$x=0$时，$e^x$的函数值和导数都为1。一条斜率为1且过$(0,1)$的直线必须满足$y-1=x$。`,
      rubric: []
    },
    {
      id: 'o-ch2-1-q15',
      src: 'ch2-1-q15',
      point: ['第2章 导数与微分', '导数概念与可导性'],
      type: 'choice',
      score: 2,
      q: String.raw`在抛物线 $y=x^2$ 上，切线平行于过 $x_1=1$ 与 $x_2=3$ 两点割线的点为（　）。`,
      opts: [String.raw`$(2,4)$`, String.raw`$(4,16)$`, String.raw`$(1,1)$`, String.raw`$(3,9)$`],
      ans: 'A',
      exp: String.raw`割线斜率为$(9-1)/(3-1)=4$。若切点为$(t,t^2)$，斜率为$2t$。由$2t=4$得$t=2$，4是纵坐标。`,
      rubric: []
    },
    {
      id: 'o-ch2-1-q16',
      src: 'ch2-1-q16',
      point: ['第2章 导数与微分', '导数概念与可导性'],
      type: 'choice',
      score: 3,
      q: String.raw`关于 $y=|\sin x|$ 与 $y=\begin{cases}x^2\sin\dfrac{1}{x},&x\ne0,\\0,&x=0\end{cases}$ 在 $x=0$ 处的连续性与可导性，正确的是（　）。`,
      opts: [String.raw`前者连续不可导，后者连续且可导`, String.raw`两者都连续但都不可导`, String.raw`两者都连续且可导`, String.raw`前者连续且可导，后者连续不可导`],
      ans: 'A',
      exp: String.raw`两函数在0都连续。$|\sin x|/x$从左趋于$-1$、从右趋于1，有尖角。第二个函数的差商为$x\sin(1/x)$，绝对值不超过$|x|$，所以导数存在且为0。`,
      rubric: []
    },
    {
      id: 'o-ch2-1-q17',
      src: 'ch2-1-q17',
      point: ['第2章 导数与微分', '导数概念与可导性'],
      type: 'choice',
      score: 3,
      q: String.raw`设 $f(x)=\begin{cases}x^2,&x\leqslant1,\\ax+b,&x>1.\end{cases}$ 若 $f(x)$ 在 $x=1$ 处连续且可导，则 $(a,b)=$（　）。`,
      opts: [String.raw`$(2,-1)$`, String.raw`$(1,0)$`, String.raw`$(-2,1)$`, String.raw`$(2,1)$`],
      ans: 'A',
      exp: String.raw`先让两个分支在1处相接，得到$a+b=1$。抛物线在1处斜率为2，直线的斜率$a$也必须为2，代回得$b=-1$。`,
      rubric: []
    },
    {
      id: 'o-ch2-1-q18',
      src: 'ch2-1-q18',
      point: ['第2章 导数与微分', '导数概念与可导性'],
      type: 'choice',
      score: 3,
      q: String.raw`设 $f(x)=\begin{cases}-x,&x<0,\\x^2,&x\geqslant0.\end{cases}$ 关于 $f'_-(0),f'_+(0)$ 及 $f'(0)$ 正确的是（　）。`,
      opts: [String.raw`$f'_-(0)=1,\ f'_+(0)=0$，$f'(0)=0$`, String.raw`$f'_-(0)=f'_+(0)=-1$，$f'(0)=-1$`, String.raw`$f'_-(0)=0,\ f'_+(0)=-1$，$f'(0)$ 不存在`, String.raw`$f'_-(0)=-1,\ f'_+(0)=0$，$f'(0)$ 不存在`],
      ans: 'D',
      exp: String.raw`点值$f(0)=0$。$h<0$时差商为$-h/h=-1$，$h>0$时为$h^2/h=h\to0$。左右两条切线方向不同，双侧导数不存在。`,
      rubric: []
    }
  ]
};
