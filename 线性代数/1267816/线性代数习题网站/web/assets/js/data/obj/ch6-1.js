/* 模拟考试客观题版本：由课后习题就地改造，独立id，src指向原题。 */
export default {
  id: 'o-ch6-1',
  name: '习题六 线性空间与线性变换',
  questions: [
    {
      id: 'o-ch6-1-q1-s1',
      src: 'ch6-1-q1',
      point: ['第6章 线性空间与线性变换', '线性空间与基'],
      type: 'fill',
      auto: false,
      score: 3,
      q: String.raw`全体二阶实矩阵按通常的加法和数乘构成一个线性空间。写出它的一组基______。`,
      ans: String.raw`记$E_{ij}$为第$i$行第$j$列是1、其余元素是0的二阶矩阵。可取$E_{11},E_{12},E_{21},E_{22}$。`,
      exp: String.raw`四个位置可以独立取值。任意二阶矩阵都能唯一写成$aE_{11}+bE_{12}+cE_{21}+dE_{22}$，其中系数恰好是原矩阵的四个元素。`,
      rubric: []
    },
    {
      id: 'o-ch6-1-q1-s2',
      src: 'ch6-1-q1',
      point: ['第6章 线性空间与线性变换', '线性空间与基'],
      type: 'fill',
      auto: false,
      score: 3,
      q: String.raw`主对角线元素和为0的全体二阶实矩阵构成线性空间。写出它的一组基______。`,
      ans: String.raw`可取$\begin{pmatrix}1&0\\0&-1\end{pmatrix}$、$\begin{pmatrix}0&1\\0&0\end{pmatrix}$、$\begin{pmatrix}0&0\\1&0\end{pmatrix}$。`,
      exp: String.raw`若左上角为$a$，右下角就只能是$-a$。其余两个位置各有一个自由参数。把这三个参数轮流设为1、其余设为0，就能给出一组独立的生成元。`,
      rubric: []
    },
    {
      id: 'o-ch6-1-q1-s3',
      src: 'ch6-1-q1',
      point: ['第6章 线性空间与线性变换', '线性空间与基'],
      type: 'fill',
      auto: false,
      score: 3,
      q: String.raw`在全体二阶实对称矩阵构成的线性空间中，写出一组基______。`,
      ans: String.raw`可取$\begin{pmatrix}1&0\\0&0\end{pmatrix}$、$\begin{pmatrix}0&1\\1&0\end{pmatrix}$、$\begin{pmatrix}0&0\\0&1\end{pmatrix}$。`,
      exp: String.raw`对称要求两个非对角元取同一个数，所以它们只能共同贡献一个方向。两个对角元各贡献一个方向，三个系数正好由矩阵的上三角部分唯一确定。`,
      rubric: []
    },
    {
      id: 'o-ch6-1-q2',
      src: 'ch6-1-q2',
      point: ['第6章 线性空间与线性变换', '线性空间与基'],
      type: 'tf',
      score: 2,
      q: String.raw`判断：与向量 $(0,0,1)^{\mathrm{T}}$ 不平行的全体 $3$ 维数组向量，对于数组向量的加法和数乘运算不构成线性空间。`,
      ans: true,
      exp: String.raw`取$(1,0,1)^T$和$(-1,0,1)^T$。两者都不与第三坐标轴平行，但相加得到$(0,0,2)^T$，落回了被排除的方向。加法不封闭。`,
      rubric: []
    },
    {
      id: 'o-ch6-1-q3-s1',
      src: 'ch6-1-q3',
      point: ['第6章 线性空间与线性变换', '线性空间与基'],
      type: 'fill',
      auto: false,
      score: 5,
      q: String.raw`在次数不超过3的实多项式空间中，$1+x,x+x^2,1+x^3,2+2x+x^2+x^3$能否组成一组基？写出理由______。`,
      ans: String.raw`不能。第四个多项式等于前三个之和。`,
      exp: String.raw`逐项相加得到$(1+x)+(x+x^2)+(1+x^3)=2+2x+x^2+x^3$。四个多项式只提供至多三个独立方向，不够张成四维空间。`,
      rubric: []
    },
    {
      id: 'o-ch6-1-q3-s2',
      src: 'ch6-1-q3',
      point: ['第6章 线性空间与线性变换', '线性空间与基'],
      type: 'fill',
      auto: false,
      score: 5,
      q: String.raw`在次数不超过3的实多项式空间中，$-1+x,1-x^2,-2+2x+x^2,x^3$能否组成一组基？写出理由______。`,
      ans: String.raw`能。它们的系数矩阵满秩。`,
      exp: String.raw`只有第四个含$x^3$。把前三个按常数、一次、二次的顺序排成列，行列式$\begin{vmatrix}-1&1&-2\\1&0&2\\0&-1&1\end{vmatrix}=-1$。前三个独立，再加上$x^3$恰好有四个独立向量。`,
      rubric: []
    },
    {
      id: 'o-ch6-1-q4',
      src: 'ch6-1-q4',
      point: ['第6章 线性空间与线性变换', '线性空间与基'],
      type: 'choice',
      score: 2,
      q: String.raw`向量$(7,3,1)^T$在基$(1,3,5)^T,(6,3,2)^T,(3,1,0)^T$下的坐标为（　）。`,
      opts: [String.raw`$(7,3,1)^T$`, String.raw`$(1,2,-6)^T$`, String.raw`$(1,-2,6)^T$`, String.raw`$(6,-2,1)^T$`],
      ans: 'C',
      exp: String.raw`设坐标为$(s,t,u)^T$。末行要求$5s+2t=1$，再用第一行减去第二行的3倍得到$8s+3t=2$，解得$s=1,t=-2$。回到第二行得$u=6$。`,
      rubric: []
    },
    {
      id: 'o-ch6-1-q6-s1',
      src: 'ch6-1-q6',
      point: ['第6章 线性空间与线性变换', '线性空间与基'],
      type: 'fill',
      auto: false,
      score: 3,
      q: String.raw`从$\mathbb R^4$的标准基换到新基$(2,1,-1,1)^T,(0,3,1,0)^T,(5,3,2,1)^T,(6,6,1,3)^T$，过渡矩阵为______。`,
      ans: String.raw`$P=\begin{pmatrix}2&0&5&6\\1&3&3&6\\-1&1&2&1\\1&0&1&3\end{pmatrix}$。`,
      exp: String.raw`按$(\alpha_1,\ldots,\alpha_4)=(e_1,\ldots,e_4)P$定义，$P$的每一列就是一支新基向量在标准基下的坐标。旧基矩阵为单位阵，直接排成列即可。`,
      rubric: []
    },
    {
      id: 'o-ch6-1-q6-s2',
      src: 'ch6-1-q6',
      point: ['第6章 线性空间与线性变换', '线性空间与基'],
      type: 'fill',
      auto: false,
      score: 3,
      q: String.raw`设新基矩阵$P=\begin{pmatrix}2&0&5&6\\1&3&3&6\\-1&1&2&1\\1&0&1&3\end{pmatrix}$。已知向量的标准坐标为$x=(x_1,x_2,x_3,x_4)^T$，它在新基下的坐标为______。`,
      ans: String.raw`$\displaystyle\frac1{27}\begin{pmatrix}12&9&-27&-33\\1&12&-9&-23\\9&0&0&-18\\-7&-3&9&26\end{pmatrix}x$。`,
      exp: String.raw`若新坐标是$y$，把基向量按$y$的分量加权就得到$Py=x$，所以要左乘$P^{-1}$。例如第一行减去末行的2倍立即给出$3y_3=x_1-2x_4$，能检查逆矩阵的第三行。`,
      rubric: []
    },
    {
      id: 'o-ch6-1-q6-s3',
      src: 'ch6-1-q6',
      point: ['第6章 线性空间与线性变换', '线性空间与基'],
      type: 'fill',
      auto: false,
      score: 3,
      q: String.raw`新基矩阵$P=\begin{pmatrix}2&0&5&6\\1&3&3&6\\-1&1&2&1\\1&0&1&3\end{pmatrix}$。在新基与标准基下坐标相同的全部向量为______。`,
      ans: String.raw`$t(1,1,1,-1)^T$，$t\in\mathbb R$。`,
      exp: String.raw`同一列坐标$x$在两组基下都表示原向量，即$Px=x$。把$P-E$行化简，得到$x_1=x_2=x_3=-x_4$。题目要求全部向量，零向量也要保留。`,
      rubric: []
    },
    {
      id: 'o-ch6-1-q8',
      src: 'ch6-1-q8',
      point: ['第6章 线性空间与线性变换', '线性变换及其矩阵'],
      type: 'choice',
      score: 3,
      q: String.raw`平面上线性变换 $T\begin{pmatrix}x\\y\end{pmatrix}=\begin{pmatrix}-1&0\\0&1\end{pmatrix}\begin{pmatrix}x\\y\end{pmatrix}$ 的几何意义是（　）。`,
      opts: [String.raw`关于 $y$ 轴反射`, String.raw`向 $y$ 轴投影`, String.raw`关于直线 $y=x$ 反射`, String.raw`关于 $x$ 轴反射`],
      ans: 'A',
      exp: String.raw`乘完得到$(-x,y)^T$，点和它的像到$y$轴距离相同、分居两侧。若是向$y$轴投影，结果的横坐标会直接变成0。`,
      rubric: []
    }
  ]
};
