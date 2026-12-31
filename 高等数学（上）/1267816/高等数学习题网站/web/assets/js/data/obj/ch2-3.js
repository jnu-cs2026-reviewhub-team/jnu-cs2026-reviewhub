/* 模拟考试客观题版本：由课后习题就地改造，独立id，src指向原题。 */
export default {
  id: 'o-ch2-3',
  name: '习题2-3 高阶导数',
  questions: [
    {
      id: 'o-ch2-3-q1',
      src: 'ch2-3-q1',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'choice',
      score: 2,
      q: String.raw`设 $y=2x^2+\ln x$，则 $y''=$（　）。`,
      opts: [String.raw`$4-\frac1{x^2}$`, String.raw`$4+\frac1{x^2}$`, String.raw`$4+\frac1x$`, String.raw`$4x+\frac1x$`],
      ans: 'A',
      exp: String.raw`第一步得到$4x+1/x$，第二步把$1/x$当成$x^{-1}$，求导后变成$-x^{-2}$。分式项的符号在第二次才变负。`,
      rubric: []
    },
    {
      id: 'o-ch2-3-q2',
      src: 'ch2-3-q2',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'choice',
      score: 2,
      q: String.raw`设 $f(x)=(x+10)^6$，则 $f'''(2)=$（　）。`,
      opts: [String.raw`$1728$`, String.raw`$51840$`, String.raw`$103680$`, String.raw`$207360$`],
      ans: 'D',
      exp: String.raw`$x+10$的导数为1，连续降幂三次，系数为$6\times5\times4=120$，剩下$(x+10)^3$。代入2后还要算$120\times12^3$。`,
      rubric: []
    },
    {
      id: 'o-ch2-3-q3-s1',
      src: 'ch2-3-q3',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'fill',
      auto: false,
      score: 5,
      q: String.raw`设 $f''(x)$ 存在，求下列函数的二阶导数 $\dfrac{\mathrm{d}^2y}{\mathrm{d}x^2}$：
$y=f(x^2)$
______`,
      ans: String.raw`$2f'(x^2)+4x^2 f''(x^2)$`,
      exp: String.raw`先有$y'=2xf'(x^2)$。再次求导时，前面的$2x$给出$2f'(x^2)$，而给$f'(x^2)$求导时还要乘一个$2x$，因此第二项含$4x^2$。`,
      rubric: []
    },
    {
      id: 'o-ch2-3-q3-s2',
      src: 'ch2-3-q3',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'choice',
      score: 5,
      q: String.raw`设$f(x)>0$且二阶可导，$y=\ln f(x)$。以下省略函数自变量，$y''=$（　）。`,
      opts: [String.raw`$\frac{f''}{f'}$`, String.raw`$\frac{f''}{f}$`, String.raw`$\frac{ff''+(f')^2}{f^2}$`, String.raw`$\frac{ff''-(f')^2}{f^2}$`],
      ans: 'D',
      exp: String.raw`一阶导数是$f'/f$。再按商法则，分子先算$f''f$，再减掉$f'$乘分母的导数$f'$，所以第二项必须是负的平方。`,
      rubric: []
    },
    {
      id: 'o-ch2-3-q4-s1',
      src: 'ch2-3-q4',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'fill',
      score: 5,
      q: String.raw`设$y=f(x)$二阶可导且$y'\ne0$，其反函数满足$\frac{d^2x}{dy^2}=-y''/(y')^k$，则$k=$______。`,
      ans: String.raw`$3$`,
      exp: String.raw`从$dx/dy=1/y'$出发，先对$x$求导得$-y''/(y')^2$。要的是对$y$求导，还须乘$dx/dy=1/y'$，分母因此多出一个$y'$。`,
      rubric: []
    },
    {
      id: 'o-ch2-3-q4-s2',
      src: 'ch2-3-q4',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'choice',
      score: 5,
      q: String.raw`设$y=f(x)$三阶可导且$y'\ne0$。已知$\frac{d^2x}{dy^2}=-\frac{y''}{(y')^3}$，则$\frac{d^3x}{dy^3}=$（　）。`,
      opts: [String.raw`$-\frac{y'''}{(y')^4}$`, String.raw`$\frac{3(y'')^2-y'y'''}{(y')^4}$`, String.raw`$\frac{3(y'')^2-y'y'''}{(y')^5}$`, String.raw`$\frac{3(y'')^2+y'y'''}{(y')^5}$`],
      ans: 'C',
      exp: String.raw`先对$x$求$-y''(y')^{-3}$的导数，得$-y'''/(y')^3+3(y'')^2/(y')^4$。再整体乘$1/y'$换成对$y$求导，通分后的分母是五次方。`,
      rubric: []
    },
    {
      id: 'o-ch2-3-q7',
      src: 'ch2-3-q7',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'choice',
      score: 3,
      q: String.raw`质点沿 $x$ 轴运动的速度为 $\dfrac{\mathrm{d}x}{\mathrm{d}t}=f(x)$，则其加速度为（　）。`,
      opts: [String.raw`$f'(x)$`, String.raw`$f''(x)$`, String.raw`$[f(x)]^2$`, String.raw`$f'(x)f(x)$`],
      ans: 'D',
      exp: String.raw`题目给的是位置到速度的关系，加速度要对时间求导。$a=\frac d{dt}f(x(t))=f'(x)x'(t)$，再把$x'(t)$换回$f(x)$。只填$f'(x)$就少算了位置随时间的变化。`,
      rubric: []
    },
    {
      id: 'o-ch2-3-q10-s1',
      src: 'ch2-3-q10',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'fill',
      auto: false,
      score: 5,
      q: String.raw`求下列函数所指定的阶的导数：
$y=\mathrm{e}^x\cos x$，求 $y^{(4)}$
______`,
      ans: String.raw`$-4e^x\cos x$`,
      exp: String.raw`两阶一组比连写四排短。先求出$(e^x\cos x)''=-2e^x\sin x$，再利用$(e^x\sin x)''=2e^x\cos x$，两个系数相乘为$-4$。`,
      rubric: []
    },
    {
      id: 'o-ch2-3-q10-s2',
      src: 'ch2-3-q10',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'choice',
      score: 5,
      q: String.raw`设$y=x^2\sin 2x$，若$y^{(50)}=2^{50}[(a-x^2)\sin 2x+bx\cos 2x]$，则$(a,b)=$（　）。`,
      opts: [String.raw`$(1225,50)$`, String.raw`$(\frac{1225}2,-50)$`, String.raw`$(2450,100)$`, String.raw`$(\frac{1225}2,50)$`],
      ans: 'D',
      exp: String.raw`$x^2$被求导一次的项是$50(2x)2^{49}\cos 2x$，所以$b=50$。被求导两次的项是$\binom{50}2\cdot2\cdot2^{48}\sin 2x$。提出$2^{50}$后系数为$1225/2$，再高阶的多项式导数都为零。`,
      rubric: []
    },
    {
      id: 'o-ch2-3-q11-s1',
      src: 'ch2-3-q11',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'fill',
      auto: false,
      score: 3,
      q: String.raw`求下列函数的 $n$ 阶导数的一般表达式：
$y=x^n+a_1x^{n-1}+a_2x^{n-2}+\cdots+a_{n-1}x+a_n$（$a_1,a_2,\cdots,a_n$ 都是常数）
______`,
      ans: String.raw`$n!$`,
      exp: String.raw`每个低于$n$次的项都在第$n$次求导前变成了常数或0。只有首项$x^n$贡献$n(n-1)\cdots1$，因此结果与各个$a_i$无关。`,
      rubric: []
    },
    {
      id: 'o-ch2-3-q11-s2',
      src: 'ch2-3-q11',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'choice',
      score: 3,
      q: String.raw`求下列函数的 $n$ 阶导数的一般表达式：
$y=\sin^2 x$
（　）`,
      opts: [String.raw`$2^{n-1}\cos(2x+n\pi/2)$`, String.raw`$-2^n\cos(2x+n\pi/2)$`, String.raw`$-2^{n-1}\cos(2x+n\pi/2)$`, String.raw`$-2^{n-1}\cos(2x-n\pi/2)$`],
      ans: 'C',
      exp: String.raw`先写成$\frac12-\frac12\cos 2x$。每次求导都让角度增加$\pi/2$，同时乘2，连做$n$次后系数为$-\frac12\cdot2^n$。用$n=1$能验出符号应当给出$\sin 2x$。`,
      rubric: []
    },
    {
      id: 'o-ch2-3-q11-s3',
      src: 'ch2-3-q11',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'fill',
      auto: false,
      score: 3,
      q: String.raw`设$y=x\ln x$，当$n\ge2$时，$y^{(n)}=$______。`,
      ans: String.raw`$\frac{(-1)^{n-2}(n-2)!}{x^{n-1}}$`,
      exp: String.raw`从$y''=1/x$开始最简单，还需对$x^{-1}$求$n-2$次导数。系数依次乘$-1,-2,\ldots,-(n-2)$。用$n=2$代回要得到$1/x$，这能检查阶乘下标。`,
      rubric: []
    },
    {
      id: 'o-ch2-3-q11-s4',
      src: 'ch2-3-q11',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'choice',
      score: 3,
      q: String.raw`求下列函数的 $n$ 阶导数的一般表达式：
$y=x\mathrm{e}^x$.
（　）`,
      opts: [String.raw`$(x+n)e^x$`, String.raw`$nx e^x$`, String.raw`$(x+1)^ne^x$`, String.raw`$(nx+1)e^x$`],
      ans: 'A',
      exp: String.raw`求一次得到$(x+1)e^x$。若现在是$(x+k)e^x$，再求一次，第一因子求导会多出一个$e^x$，于是括号变成$x+k+1$。`,
      rubric: []
    }
  ]
};
