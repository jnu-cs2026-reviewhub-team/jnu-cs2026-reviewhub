/* 模拟考试客观题版本：由课后习题就地改造，独立id，src指向原题。 */
export default {
  id: 'o-ch5-4',
  name: '习题5-4 反常积分',
  questions: [
    {
      id: 'o-ch5-4-q2',
      src: 'ch5-4-q2',
      point: ['第5章 定积分', '反常积分'],
      type: 'choice',
      score: 2,
      q: String.raw`反常积分$\displaystyle\int_2^{+\infty}\frac{dx}{x(\ln x)^k}$收敛的充要条件是（　）。`,
      opts: [String.raw`$k>1$`, String.raw`$k\ge1$`, String.raw`$k>0$`, String.raw`$k<1$`],
      ans: 'A',
      exp: String.raw`用$u=\ln x$把$dx/x$合成$du$，变为$\int_{\ln2}^{+\infty}u^{-k}\,du$。上端的幂积分要求$k>1$。特别地，$k=1$时原函数是$\ln u$，增长再慢也没有有限极限。`,
      rubric: []
    },
    {
      id: 'o-ch5-4-q4',
      src: 'ch5-4-q4',
      point: ['第5章 定积分', '反常积分'],
      type: 'choice',
      score: 2,
      q: String.raw`反常积分$\displaystyle\int_0^1\ln x\,dx$的值为（　）。`,
      opts: [String.raw`$0$`, String.raw`$-1$`, String.raw`$1$`, String.raw`发散`],
      ans: 'B',
      exp: String.raw`在$(0,1)$上$\ln x<0$，结果若有限就应为负。分部积分得$[x\ln x-x]_t^1=-1-t\ln t+t$。尽管$\ln t\to-\infty$，但$t\ln t\to0$，所以下端没有留下额外的项。`,
      rubric: []
    }
  ]
};
