/* 模拟考试客观题版本：由课后习题就地改造，独立id，src指向原题。 */
export default {
  id: 'o-ch5-2',
  name: '习题5-2 微积分基本公式',
  questions: [
    {
      id: 'o-ch5-2-q2',
      src: 'ch5-2-q2',
      point: ['第5章 定积分', '微积分基本公式与定积分计算'],
      type: 'choice',
      score: 2,
      q: String.raw`设$x=\int_0^t\sin u\,du,\ y=\int_0^t\cos u\,du$。当$\sin t\ne0$时，$dy/dx=$（　）。`,
      opts: [String.raw`$\cot t$`, String.raw`$\tan t$`, String.raw`$-\cot t$`, String.raw`$-\tan t$`],
      ans: 'A',
      exp: String.raw`上限就是参数$t$，横向变化率为$\sin t$，纵向变化率为$\cos t$。用纵向除以横向得到$\cos t/\sin t$，比值颠倒才会得到正切。`,
      rubric: []
    },
    {
      id: 'o-ch5-2-q3',
      src: 'ch5-2-q3',
      point: ['第5章 定积分', '微积分基本公式与定积分计算'],
      type: 'choice',
      score: 2,
      q: String.raw`由$\int_0^y e^t\,dt+\int_0^x\cos t\,dt=0$确定的隐函数满足$dy/dx=$（　）。`,
      opts: [String.raw`$e^{-y}\cos x$`, String.raw`$-e^y\cos x$`, String.raw`$-e^{-y}\cos x$`, String.raw`$-e^{-y}\sin x$`],
      ans: 'C',
      exp: String.raw`上限$y$随$x$变化，所以第一项求导是$e^yy'$，第二项是$\cos x$。和为0，移项出现负号，除以$e^y$产生$e^{-y}$。`,
      rubric: []
    },
    {
      id: 'o-ch5-2-q4',
      src: 'ch5-2-q4',
      point: ['第5章 定积分', '微积分基本公式与定积分计算'],
      type: 'fill',
      score: 2,
      q: String.raw`函数$I(x)=\displaystyle\int_0^x t\mathrm{e}^{-t^2}\mathrm{d}t$的极值点$x=$______。`,
      ans: '0',
      exp: String.raw`变上限积分求导得$I'(x)=xe^{-x^2}$。指数因子始终为正，导数的符号完全由$x$决定，在0处由负变正，因此这里是极小值点。`,
      rubric: []
    },
    {
      id: 'o-ch5-2-q15',
      src: 'ch5-2-q15',
      point: ['第5章 定积分', '微积分基本公式与定积分计算'],
      type: 'fill',
      score: 2,
      q: String.raw`设$F(x)=\displaystyle\int_0^x\dfrac{\sin t}{t}\mathrm{d}t$，则$F'(0)=$______。`,
      ans: '1',
      exp: String.raw`不能直接将0代入$\sin t/t$。它在0处的极限为1，把这个点补成1后函数连续，单点的取值不改变积分。此时用变上限积分求导即可得到$F'(0)=1$。`,
      rubric: []
    }
  ]
};
