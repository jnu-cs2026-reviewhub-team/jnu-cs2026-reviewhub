/* 模拟考试客观题版本：由课后习题就地改造，独立id，src指向原题。 */
export default {
  id: 'o-ch1-2',
  name: '补充题 1.1–1.6',
  questions: [
    {
      id: 'o-ch1-2-q1',
      src: 'ch1-2-q1',
      point: ['第1章 行列式', '行列式计算'],
      type: 'choice',
      score: 2,
      q: String.raw`计算行列式 $\begin{vmatrix}1823&823&23&3\\1549&549&49&9\\1667&667&67&7\\1986&986&86&6\end{vmatrix}=$（　）。`,
      opts: [String.raw`$-4\times10^7$`, String.raw`$4\times10^7$`, String.raw`$-2\times10^6$`, String.raw`$-4\times10^6$`],
      ans: 'A',
      exp: String.raw`从第一列开始各减右侧一列，依次提出$1000,100,20$。这时首列全为1。后三行减首行后沿首列展开，余下$\begin{vmatrix}-3&1&6\\-2&2&4\\1&3&3\end{vmatrix}=-20$，再乘回提出的三个数。`,
      rubric: []
    },
    {
      id: 'o-ch1-2-q2',
      src: 'ch1-2-q2',
      point: ['第1章 行列式', '行列式计算'],
      type: 'choice',
      score: 2,
      q: String.raw`计算四阶行列式 $\begin{vmatrix}1+a&1&1&1\\1&1-a&1&1\\1&1&1+b&1\\1&1&1&1-b\end{vmatrix}=$（　）。`,
      opts: [String.raw`$a^2b^2$`, String.raw`$-a^2b^2$`, String.raw`$(1-a^2)(1-b^2)$`, String.raw`$a^2+b^2$`],
      ans: 'A',
      exp: String.raw`把每一列拆成全1列和只有对角位置非零的列。选出两列全1列的项为零，选一列全1列的四项两两抵消，剩下$a(-a)b(-b)$。`,
      rubric: []
    },
    {
      id: 'o-ch1-2-q3',
      src: 'ch1-2-q3',
      point: ['第1章 行列式', '行列式计算'],
      type: 'choice',
      score: 2,
      q: String.raw`满足方程 $\begin{vmatrix}1&x&y&z\\x&1&0&0\\y&0&1&0\\z&0&0&1\end{vmatrix}=1$ 的实数解为（　）。`,
      opts: [String.raw`$x^2+y^2+z^2=1$`, String.raw`$x+y+z=0$`, String.raw`$x=y=z=0$`, String.raw`$x=y=z=1$`],
      ans: 'C',
      exp: String.raw`首行依次减去后面三行的$x,y,z$倍，左上角变为$1-x^2-y^2-z^2$，其余三个位置都为0。与右端1相等，三个实数的平方只能全为零。`,
      rubric: []
    }
  ]
};
