/* 模拟考试客观题版本：由课后习题就地改造，独立id，src指向原题。 */
export default {
  id: 'o-ch3-7',
  name: '习题3-7 曲率',
  questions: [
    {
      id: 'o-ch3-7-q1',
      src: 'ch3-7-q1',
      point: ['第3章 微分中值定理与导数的应用', '函数图形与曲率'],
      type: 'choice',
      score: 2,
      q: String.raw`椭圆 $4x^2+y^2=4$ 在点 $(0,2)$ 处的曲率为（　）。`,
      opts: [String.raw`$\dfrac{1}{2}$`, String.raw`$1$`, String.raw`$4$`, String.raw`$2$`],
      ans: 'D',
      exp: String.raw`椭圆在最高点切线水平，曲率公式的分母为1。由$4x+yy'=0$再求导得$4+(y')^2+yy''=0$，代入$(0,2)$和$y'=0$得到$y''=-2$。曲率取绝对值，$1/2$是半径。`,
      rubric: []
    },
    {
      id: 'o-ch3-7-q3',
      src: 'ch3-7-q3',
      point: ['第3章 微分中值定理与导数的应用', '函数图形与曲率'],
      type: 'choice',
      score: 2,
      q: String.raw`抛物线 $y=x^2-4x+3$ 在其顶点处的曲率为（　）。`,
      opts: [String.raw`$-1$`, String.raw`$1$`, String.raw`$0$`, String.raw`$2$`],
      ans: 'D',
      exp: String.raw`配方得$y=(x-2)^2-1$，顶点横坐标为2。顶点处斜率虽为0，二阶导数却是2，所以$K=|2|/(1+0^2)^{3/2}=2$。切线水平并不意味着曲线在这里没有弯曲。`,
      rubric: []
    }
  ]
};
