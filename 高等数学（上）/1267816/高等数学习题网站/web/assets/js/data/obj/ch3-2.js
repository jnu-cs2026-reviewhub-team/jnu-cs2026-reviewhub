/* 模拟考试客观题版本：由课后习题就地改造，独立id，src指向原题。 */
export default {
  id: 'o-ch3-2',
  name: '习题3-2 洛必达法则',
  questions: [
    {
      id: 'o-ch3-2-q1',
      src: 'ch3-2-q1',
      point: ['第3章 微分中值定理与导数的应用', '洛必达法则与泰勒公式'],
      type: 'choice',
      score: 2,
      q: String.raw`$\lim\limits_{x\to0}\dfrac{\ln(1+x)}{x}=$（　）。`,
      opts: [String.raw`$1$`, String.raw`$0$`, String.raw`$-1$`, String.raw`$+\infty$`],
      ans: 'A',
      exp: String.raw`分子分母同时趋于0，分别求导后得到$1/(1+x)$，它在零点趋于1。也可把原式看作$\ln t$在$t=1$处的差商。`,
      rubric: []
    }
  ]
};
