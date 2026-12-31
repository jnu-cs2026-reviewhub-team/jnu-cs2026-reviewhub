/* 模拟考试客观题版本：由课后习题就地改造，独立id，src指向原题。 */
export default {
  id: 'o-ch7-10',
  name: '习题7-10 常系数线性微分方程组解法举例',
  questions: [
    {
      id: 'o-ch7-10-q1-s1',
      src: 'ch7-10-q1',
      point: ['第7章 微分方程', '常系数线性微分方程与欧拉方程'],
      type: 'fill',
      auto: false,
      score: 2,
      q: String.raw`求下列微分方程组的通解：
$\begin{cases}\dfrac{\mathrm{d}y}{\mathrm{d}x}=z,\\ \dfrac{\mathrm{d}z}{\mathrm{d}x}=y;\end{cases}$
______`,
      ans: String.raw`$y=C_1e^x+C_2e^{-x},\quad z=C_1e^x-C_2e^{-x}$`,
      exp: String.raw`把$y'=z$再求一次导，得$y''=z'=y$。特征根是$\pm1$，求得$y$后直接求导就有$z$，第二项系数随之变号。`,
      rubric: []
    },
    {
      id: 'o-ch7-10-q1-s2',
      src: 'ch7-10-q1',
      point: ['第7章 微分方程', '常系数线性微分方程与欧拉方程'],
      type: 'fill',
      auto: false,
      score: 2,
      q: String.raw`求下列微分方程组的通解：
$\begin{cases}\dfrac{\mathrm{d}^2x}{\mathrm{d}t^2}=y,\\ \dfrac{\mathrm{d}^2y}{\mathrm{d}t^2}=x;\end{cases}$
______`,
      ans: String.raw`$x=U+V,\ y=U-V$，其中$U=C_1e^t+C_2e^{-t},\ V=C_3\cos t+C_4\sin t$`,
      exp: String.raw`两式相加、相减，令$U=(x+y)/2,\ V=(x-y)/2$，则$U''=U,\ V''=-V$。和的部分给出两项指数，差的部分给出一对正弦、余弦。`,
      rubric: []
    },
    {
      id: 'o-ch7-10-q1-s3',
      src: 'ch7-10-q1',
      point: ['第7章 微分方程', '常系数线性微分方程与欧拉方程'],
      type: 'fill',
      auto: false,
      score: 2,
      q: String.raw`求下列微分方程组的通解：
$\begin{cases}\dfrac{\mathrm{d}x}{\mathrm{d}t}+\dfrac{\mathrm{d}y}{\mathrm{d}t}=-x+y+3,\\ \dfrac{\mathrm{d}x}{\mathrm{d}t}-\dfrac{\mathrm{d}y}{\mathrm{d}t}=x+y-3;\end{cases}$
______`,
      ans: String.raw`$x=3+C_1\cos t+C_2\sin t,\quad y=-C_1\sin t+C_2\cos t$`,
      exp: String.raw`原式相加得$x'=y$，相减得$y'=3-x$，故$x''+x=3$。先减去常数特解3，剩下的是简谐振动，最后取$y=x'$。`,
      rubric: []
    },
    {
      id: 'o-ch7-10-q1-s4',
      src: 'ch7-10-q1',
      point: ['第7章 微分方程', '常系数线性微分方程与欧拉方程'],
      type: 'fill',
      auto: false,
      score: 2,
      q: String.raw`求下列微分方程组的通解：
$\begin{cases}\dfrac{\mathrm{d}x}{\mathrm{d}t}+5x+y=\mathrm{e}^t,\\ \dfrac{\mathrm{d}y}{\mathrm{d}t}-x-3y=\mathrm{e}^{2t};\end{cases}$
______`,
      ans: String.raw`$x=\sum_{j=1}^2C_je^{r_jt}+\frac2{11}e^t+\frac16e^{2t},\ r_{1,2}=-1\pm\sqrt{15}$，$y=e^t-x'-5x$`,
      exp: String.raw`先从第一式解出$y=e^t-x'-5x$，代入第二式得$x''+2x'-14x=-2e^t-e^{2t}$。多项式$r^2+2r-14$在1和2处分别取值$-11,-6$，两项特解的系数就是$(-2)/(-11)$和$(-1)/(-6)$。`,
      rubric: []
    },
    {
      id: 'o-ch7-10-q1-s5',
      src: 'ch7-10-q1',
      point: ['第7章 微分方程', '常系数线性微分方程与欧拉方程'],
      type: 'fill',
      auto: false,
      score: 2,
      q: String.raw`求下列微分方程组的通解：
$\begin{cases}\dfrac{\mathrm{d}x}{\mathrm{d}t}+2x+\dfrac{\mathrm{d}y}{\mathrm{d}t}+y=t,\\ 5x+\dfrac{\mathrm{d}y}{\mathrm{d}t}+3y=t^2;\end{cases}$
______`,
      ans: String.raw`$y=C_1\cos t+C_2\sin t+2t^2-3t-4,\quad x=(t^2-y'-3y)/5$`,
      exp: String.raw`第二式直接给出$5x=t^2-y'-3y$。求导后把$5x,5x'$一起代入第一式，得到$y''+y=2t^2-3t$。试$2t^2-3t$会多出二阶导数4，故特解还应减4。`,
      rubric: []
    },
    {
      id: 'o-ch7-10-q1-s6',
      src: 'ch7-10-q1',
      point: ['第7章 微分方程', '常系数线性微分方程与欧拉方程'],
      type: 'fill',
      auto: false,
      score: 2,
      q: String.raw`求下列微分方程组的通解：
$\begin{cases}\dfrac{\mathrm{d}x}{\mathrm{d}t}-3x+2\dfrac{\mathrm{d}y}{\mathrm{d}t}+4y=2\sin t,\\ 2\dfrac{\mathrm{d}x}{\mathrm{d}t}+2x+\dfrac{\mathrm{d}y}{\mathrm{d}t}-y=\cos t.\end{cases}$
______`,
      ans: String.raw`$x=C_1e^{-5t}+C_2e^{-t/3}+\frac{\cos t+8\sin t}{65},\quad y=\frac{3x'+7x+2\sin t-2\cos t}6$`,
      exp: String.raw`第一式减去第二式的2倍，得$6y=3x'+7x+2\sin t-2\cos t$。求导并代回第二式得$3x''+16x'+5x=2\cos t$。左边对应$(3r+1)(r+5)$。试$A\cos t+B\sin t$，解$2A+16B=2,\ 2B-16A=0$得$A=1/65,\ B=8/65$。`,
      rubric: []
    },
    {
      id: 'o-ch7-10-q2-s1',
      src: 'ch7-10-q2',
      point: ['第7章 微分方程', '常系数线性微分方程与欧拉方程'],
      type: 'fill',
      auto: false,
      score: 2,
      q: String.raw`求下列微分方程组满足所给初值条件的特解：
$\begin{cases}\dfrac{\mathrm{d}x}{\mathrm{d}t}=y,x|_{t=0}=0,\\ \dfrac{\mathrm{d}y}{\mathrm{d}t}=-x,y|_{t=0}=1;\end{cases}$
______`,
      ans: String.raw`$x=\sin t,\quad y=\cos t$`,
      exp: String.raw`由$x'=y$可得$x''=y'=-x$。初始位置是0，初速度$x'(0)=y(0)=1$，所以$x$只含正弦项，求导即得$y$。`,
      rubric: []
    },
    {
      id: 'o-ch7-10-q2-s2',
      src: 'ch7-10-q2',
      point: ['第7章 微分方程', '常系数线性微分方程与欧拉方程'],
      type: 'fill',
      auto: false,
      score: 2,
      q: String.raw`求下列微分方程组满足所给初值条件的特解：
$\begin{cases}\dfrac{\mathrm{d}^2x}{\mathrm{d}t^2}+2\dfrac{\mathrm{d}y}{\mathrm{d}t}-x=0,x|_{t=0}=1,\\ \dfrac{\mathrm{d}x}{\mathrm{d}t}+y=0,y|_{t=0}=0;\end{cases}$
______`,
      ans: String.raw`$x=\cos t,\quad y=\sin t$`,
      exp: String.raw`第二式给的是$y=-x'$，故$y'=-x''$。代入第一式有$x''-2x''-x=0$，即$x''+x=0$。由$x(0)=1,\ x'(0)=-y(0)=0$定出$x$，取导数的相反数得到$y$。`,
      rubric: []
    },
    {
      id: 'o-ch7-10-q2-s3',
      src: 'ch7-10-q2',
      point: ['第7章 微分方程', '常系数线性微分方程与欧拉方程'],
      type: 'fill',
      auto: false,
      score: 2,
      q: String.raw`求下列微分方程组满足所给初值条件的特解：
$\begin{cases}\dfrac{\mathrm{d}x}{\mathrm{d}t}+3x-y=0,x|_{t=0}=1,\\ \dfrac{\mathrm{d}y}{\mathrm{d}t}-8x+y=0,y|_{t=0}=4;\end{cases}$
______`,
      ans: String.raw`$x=e^t,\quad y=4e^t$`,
      exp: String.raw`初值满足$y=4x$。看这个比例能否一直保持，令$u=y-4x$，由原式得$u'=(8x-y)-4(y-3x)=-5u$。因为$u(0)=0$，所以$u$恒为零。第一式随即化成$x'=x$。`,
      rubric: []
    },
    {
      id: 'o-ch7-10-q2-s4',
      src: 'ch7-10-q2',
      point: ['第7章 微分方程', '常系数线性微分方程与欧拉方程'],
      type: 'fill',
      auto: false,
      score: 2,
      q: String.raw`求下列微分方程组满足所给初值条件的特解：
$\begin{cases}2\dfrac{\mathrm{d}x}{\mathrm{d}t}-4x+\dfrac{\mathrm{d}y}{\mathrm{d}t}-y=\mathrm{e}^t,x|_{t=0}=\dfrac32,\\ \dfrac{\mathrm{d}x}{\mathrm{d}t}+3x+y=0,y|_{t=0}=0;\end{cases}$
______`,
      ans: String.raw`$x=2\cos t-4\sin t-\frac12e^t,\quad y=14\sin t-2\cos t+2e^t$`,
      exp: String.raw`第二式给出$y=-x'-3x$和$x'(0)=-9/2$。代进第一式，得$x''+x=-e^t$。写$x=A\cos t+B\sin t-e^t/2$，从$A-1/2=3/2,\ B-1/2=-9/2$得到$A=2,\ B=-4$，再求$y$。`,
      rubric: []
    },
    {
      id: 'o-ch7-10-q2-s5',
      src: 'ch7-10-q2',
      point: ['第7章 微分方程', '常系数线性微分方程与欧拉方程'],
      type: 'fill',
      auto: false,
      score: 2,
      q: String.raw`求下列微分方程组满足所给初值条件的特解：
$\begin{cases}\dfrac{\mathrm{d}x}{\mathrm{d}t}+2x-\dfrac{\mathrm{d}y}{\mathrm{d}t}=10\cos t,x|_{t=0}=2,\\ \dfrac{\mathrm{d}x}{\mathrm{d}t}+\dfrac{\mathrm{d}y}{\mathrm{d}t}+2y=4\mathrm{e}^{-2t},y|_{t=0}=0;\end{cases}$
______`,
      ans: String.raw`$x=4\cos t+3\sin t-2e^{-2t}-2e^{-t}\sin t,\quad y=-2\cos t+\sin t+2e^{-t}\cos t$`,
      exp: String.raw`两式相减得$x=5\cos t-2e^{-2t}+y'+y$，故$y'(0)=-1$。代入第二式得$y''+2y'+2y=5\sin t$。比较正弦、余弦系数得特解$-2\cos t+\sin t$。加上$e^{-t}(A\cos t+B\sin t)$，由$y(0)=0$得$A=2$，由$y'(0)=-1$得$B=0$。回代求$x$，两个余弦项在$y(0)$里刚好相消。`,
      rubric: []
    },
    {
      id: 'o-ch7-10-q2-s6',
      src: 'ch7-10-q2',
      point: ['第7章 微分方程', '常系数线性微分方程与欧拉方程'],
      type: 'fill',
      auto: false,
      score: 2,
      q: String.raw`求下列微分方程组满足所给初值条件的特解：
$\begin{cases}\dfrac{\mathrm{d}x}{\mathrm{d}t}-x+\dfrac{\mathrm{d}y}{\mathrm{d}t}+3y=\mathrm{e}^{-t}-1,x|_{t=0}=\dfrac{48}{49},\\ \dfrac{\mathrm{d}x}{\mathrm{d}t}+2x+\dfrac{\mathrm{d}y}{\mathrm{d}t}+y=\mathrm{e}^{2t}+t,y|_{t=0}=\dfrac{95}{98}.\end{cases}$
______`,
      ans: String.raw`$x=\frac{12}{17}e^{-7t/5}+\frac5{17}e^{2t}+\frac37t-\frac1{49},\quad y=\frac{3x+e^{-t}-e^{2t}-t-1}2$`,
      exp: String.raw`两式相减，导数全消，留下$2y=3x+e^{-t}-e^{2t}-t-1$。代回得$5x'+7x=5e^{2t}+3t+2$。对右边试$Ae^{2t}+Bt+C$，有$17A=5,\ 7B=3,\ 5B+7C=2$。齐次项系数由$x(0)$确定为$12/17$，而$y(0)=(3x(0)-1)/2=95/98$恰好满足。`,
      rubric: []
    }
  ]
};
