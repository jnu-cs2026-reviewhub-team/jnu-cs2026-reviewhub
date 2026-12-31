/* 线性代数教材正文例题精选：适合客观化且有考查价值的例题。 */
export default {
  id: 'ex-xd',
  name: '正文例题精选（客观题）',
  questions: [
    {
      id: 'ex-xd-1',
      point: ['第1章 行列式', '行列式计算'],
      type: 'fill', score: 2,
      q: String.raw`计算三阶行列式 $\begin{vmatrix}1&2&-4\\-2&2&1\\-3&4&-2\end{vmatrix}=$______。`,
      ans: String.raw`$-14$`,
      exp: String.raw`第一列的首项为1。把第一行的2倍、3倍依次加到第二、三行，再沿第一列展开，得到$\begin{vmatrix}6&-7\\10&-14\end{vmatrix}=-84+70=-14$。`,
      rubric: []
    },
    {
      id: 'ex-xd-2',
      point: ['第1章 行列式', '行列式计算'],
      type: 'choice', score: 3,
      q: String.raw`方程 $\begin{vmatrix}1&1&1\\2&3&x\\4&9&x^2\end{vmatrix}=0$ 的解是（　）。`,
      opts: [String.raw`$x=2$ 或 $x=3$`, String.raw`$x=3$ 或 $x=4$`, String.raw`$x=1$ 或 $x=3$`, String.raw`$x=1$ 或 $x=2$`],
      ans: 'A',
      exp: String.raw`把末列看成关于$x$的多项式列。$x=2$或3时它分别等于前两列之一，行列式必为零。$x^2$的系数是$3-2=1$，二次式已有两个不同根，不会再有其他根。`,
      rubric: []
    },
    {
      id: 'ex-xd-3',
      point: ['第1章 行列式', '行列式概念与性质'],
      type: 'fill', score: 2,
      q: String.raw`排列 $3\ 2\ 5\ 1\ 4$ 的逆序数为______。`,
      ans: String.raw`$5$`,
      exp: String.raw`从左到右看，3后面有2、1比它小，2后面有1，5后面有1、4。剩下的1、4顺序正确，合计$2+1+2=5$。`,
      rubric: []
    },
    {
      id: 'ex-xd-4',
      point: ['第1章 行列式', '行列式计算'],
      type: 'fill', score: 2,
      q: String.raw`四阶行列式 $\begin{vmatrix}3&1&1&1\\1&3&1&1\\1&1&3&1\\1&1&1&3\end{vmatrix}=$______。`,
      ans: String.raw`$48$`,
      exp: String.raw`每列的元素和都是6，把后三行加到首行后可提出6。首行变成全1，将其余各列减去第一列，右下角留下$2E_3$。展开即$6\times2^3=48$。`,
      rubric: []
    },
    {
      id: 'ex-xd-5',
      point: ['第1章 行列式', '行列式计算'],
      type: 'choice', score: 3,
      q: String.raw`范德蒙德行列式 $D_n=\begin{vmatrix}1&1&\cdots&1\\x_1&x_2&\cdots&x_n\\x_1^2&x_2^2&\cdots&x_n^2\\\vdots&\vdots&&\vdots\\x_1^{n-1}&x_2^{n-1}&\cdots&x_n^{n-1}\end{vmatrix}=$（　）。`,
      opts: [String.raw`$\prod\limits_{1\leqslant i<j\leqslant n}(x_j-x_i)$`, String.raw`$\sum\limits_{i=1}^{n}x_i$`, String.raw`$\prod\limits_{1\leqslant i<j\leqslant n}(x_i-x_j)$`, String.raw`$x_1x_2\cdots x_n$`],
      ans: 'A',
      exp: String.raw`把最后一列看成$x_n$的多项式。它与前面任意一列相同都会使行列式为零，因此含有因子$\prod_{i<n}(x_n-x_i)$。最高次项系数是前$n-1$个节点的范德蒙德行列式。逐阶重复，得到每一对节点的“后减前”，二阶情形$x_2-x_1$也能检查符号。`,
      rubric: []
    },
    {
      id: 'ex-xd-6',
      point: ['第1章 行列式', '行列式概念与性质'],
      type: 'tf', score: 2,
      q: String.raw`判断：上三角行列式的值等于其副对角线元素的乘积。`,
      ans: false,
      exp: String.raw`上三角阵的第一列只有首项可能非零，沿它逐阶展开，每次都取主对角元。例如二阶单位阵的行列式为1，副对角元的乘积却为0。`,
      rubric: []
    },
    {
      id: 'ex-xd-7',
      point: ['第2章 矩阵及其运算', '矩阵运算与转置'],
      type: 'choice', score: 3,
      q: String.raw`设 $\boldsymbol{A}=\begin{pmatrix}-2&4\\1&-2\end{pmatrix}$，$\boldsymbol{B}=\begin{pmatrix}2&4\\-3&-6\end{pmatrix}$，则（　）。`,
      opts: [String.raw`$\boldsymbol{AB}=\boldsymbol{O}$ 但 $\boldsymbol{BA}\ne\boldsymbol{O}$`, String.raw`$\boldsymbol{AB}=\boldsymbol{O}$ 且 $\boldsymbol{BA}=\boldsymbol{O}$`, String.raw`$\boldsymbol{BA}=\boldsymbol{O}$ 但 $\boldsymbol{AB}\ne\boldsymbol{O}$`, String.raw`$\boldsymbol{AB}=\boldsymbol{BA}$`],
      ans: 'C',
      exp: String.raw`$B$的第一行是$(2,4)$，与$A$的两列内积都是0，另一行与它成比例，所以$BA=O$。换序只看左上角，$(AB)_{11}=(-2)\times2+4\times(-3)=-16$，已足以排除$AB=O$。`,
      rubric: []
    },
    {
      id: 'ex-xd-8',
      point: ['第2章 矩阵及其运算', '逆矩阵与伴随矩阵'],
      type: 'choice', score: 3,
      q: String.raw`设 $\boldsymbol{A}=\begin{pmatrix}a&b\\c&d\end{pmatrix}$ 且 $ad-bc\ne0$，则 $\boldsymbol{A}^{-1}=$（　）。`,
      opts: [String.raw`$\dfrac{1}{ad-bc}\begin{pmatrix}a&-b\\-c&d\end{pmatrix}$`, String.raw`$\dfrac{1}{ad+bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}$`, String.raw`$\dfrac{1}{ad-bc}\begin{pmatrix}d&b\\c&a\end{pmatrix}$`, String.raw`$\dfrac{1}{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}$`],
      ans: 'D',
      exp: String.raw`先让原矩阵乘$\begin{pmatrix}d&-b\\-c&a\end{pmatrix}$。非对角元$-ab+ba$和$cd-dc$消掉，两个对角元都是$ad-bc$。再除以这个非零数，积才是单位阵。`,
      rubric: []
    },
    {
      id: 'ex-xd-9',
      point: ['第2章 矩阵及其运算', '矩阵运算与转置'],
      type: 'tf', score: 2,
      q: String.raw`判断：对任意实方阵$A$，$A^TA=O$的充要条件是$A$可逆。`,
      ans: false,
      exp: String.raw`$A^TA$第$j$个对角元是$A$第$j$列的长度平方。它们全为0，说明所有列都是零向量。反过来零矩阵当然满足等式，恰好不可逆。`,
      rubric: []
    },
    {
      id: 'ex-xd-10',
      point: ['第2章 矩阵及其运算', '矩阵运算与转置'],
      type: 'fill', score: 2,
      q: String.raw`设 $\boldsymbol{A},\boldsymbol{B}$ 为可乘矩阵，则 $(\boldsymbol{AB})^{\mathrm{T}}=$______。`,
      ans: String.raw`$\boldsymbol{B}^{\mathrm{T}}\boldsymbol{A}^{\mathrm{T}}$`,
      exp: String.raw`转置后第$(i,j)$个元素为$(AB)_{ji}=\sum_k a_{jk}b_{ki}$。把每项写成$b_{ki}a_{jk}$，就是$B^T$第$i$行乘$A^T$第$j$列，次序因此反过来。`,
      rubric: []
    },
    {
      id: 'ex-xd-11',
      point: ['第2章 矩阵及其运算', '矩阵运算与转置'],
      type: 'tf', score: 2,
      q: String.raw`判断：设实列向量$X$满足$X^TX=1$，则$H=E+2XX^T$既对称又正交。`,
      ans: false,
      exp: String.raw`$XX^T$确实对称，但$H^TH=E+4XX^T+4X(X^TX)X^T=E+8XX^T$。最后一项不为零，因为$X$是单位向量。对称性无法保证正交性。`,
      rubric: []
    },
    {
      id: 'ex-xd-12',
      point: ['第3章 矩阵的初等变换与线性方程组', '初等变换与矩阵的秩'],
      type: 'fill', score: 2,
      q: String.raw`设$A$为$n$阶实矩阵，$E$为单位阵。$R(A+E)+R(A-E)$的最小值为______。`,
      ans: String.raw`$n$`,
      exp: String.raw`把两矩阵相减得到$2E$，故$n=R(2E)\le R(A+E)+R(A-E)$。取$A=E$，两个秩分别为$n$和0，说明这个下界能达到。`,
      rubric: []
    },
    {
      id: 'ex-xd-13',
      point: ['第3章 矩阵的初等变换与线性方程组', '初等变换与矩阵的秩'],
      type: 'tf', score: 2,
      q: String.raw`判断：若 $\boldsymbol{A}_{m\times n}\boldsymbol{B}_{n\times l}=\boldsymbol{C}$ 且 $R(\boldsymbol{A})=m$，则 $R(\boldsymbol{B})=R(\boldsymbol{C})$。`,
      ans: false,
      exp: String.raw`行满秩仍可能消掉某个非零方向。取$A=(1,0)$、$B=(0,1)^T$，有$R(A)=1=m$、$R(B)=1$，但$AB=0$，乘积的秩为0。`,
      rubric: []
    },
    {
      id: 'ex-xd-14',
      point: ['第3章 矩阵的初等变换与线性方程组', '初等变换与矩阵的秩'],
      type: 'fill', score: 2,
      q: String.raw`设$A$为$m\times n$矩阵，$B$为$n\times l$矩阵，$AB=O$。只用$n$表示，$R(A)+R(B)$对所有$m,l$都成立的最小上界是______。`,
      ans: String.raw`$n$`,
      exp: String.raw`$AB=O$说明$B$的每一列都在$A$的零空间里，所以$R(B)\le n-R(A)$。这个界不能再小，例如$m=n$时取$A=E$、$B=O$，秩之和恰好为$n$。`,
      rubric: []
    },
    {
      id: 'ex-xd-15',
      point: ['第3章 矩阵的初等变换与线性方程组', '线性方程组的解'],
      type: 'tf', score: 2,
      q: String.raw`判断：若 $n$ 元齐次线性方程组 $\boldsymbol{Ax}=\boldsymbol{0}$ 与 $\boldsymbol{Bx}=\boldsymbol{0}$ 同解，则 $R(\boldsymbol{A})+R(\boldsymbol{B})=n$。`,
      ans: false,
      exp: String.raw`同解意味着零空间维数相同，因此$R(A)=R(B)$。取$A=B=E_n$，两者的齐次方程都只有零解，秩之和却是$2n$。`,
      rubric: []
    },
    {
      id: 'ex-xd-16',
      point: ['第3章 矩阵的初等变换与线性方程组', '初等变换与矩阵的秩'],
      type: 'fill', score: 2,
      q: String.raw`对任意实矩阵 $\boldsymbol{A}$，$R(\boldsymbol{A}^{\mathrm{T}}\boldsymbol{A})=$______。`,
      ans: String.raw`$R(\boldsymbol{A})$`,
      exp: String.raw`由$Ax=0$立刻有$A^TAx=0$。反过来，从$A^TAx=0$左乘$x^T$得$\|Ax\|^2=0$，于是$Ax=0$。两矩阵列数相同、零空间相同，所以秩也相同。`,
      rubric: []
    },
    {
      id: 'ex-xd-17',
      point: ['第4章 向量组的线性相关性', '向量空间'],
      type: 'fill', score: 2,
      q: String.raw`设 $n$ 维向量组 $\boldsymbol{A}=(\boldsymbol{a}_1,\cdots,\boldsymbol{a}_m)$，则 $n$ 维单位坐标向量组 $\boldsymbol{e}_1,\cdots,\boldsymbol{e}_n$ 能由 $\boldsymbol{A}$ 线性表示的充分必要条件是 $R(\boldsymbol{A})=$______。`,
      ans: String.raw`$n$`,
      exp: String.raw`若能表示所有$e_i$，任意向量$x=\sum_i x_ie_i$也能表示，列空间就是整个$\mathbb R^n$，维数为$n$。反过来秩为$n$就能张成整个空间，自然包括这$n$个向量。`,
      rubric: []
    },
    {
      id: 'ex-xd-18',
      point: ['第4章 向量组的线性相关性', '向量组的线性相关性'],
      type: 'tf', score: 2,
      q: String.raw`判断：若 $\boldsymbol{a}_1,\boldsymbol{a}_2,\boldsymbol{a}_3$ 线性无关，$\boldsymbol{b}_1=\boldsymbol{a}_1+\boldsymbol{a}_2$，$\boldsymbol{b}_2=\boldsymbol{a}_2+\boldsymbol{a}_3$，$\boldsymbol{b}_3=\boldsymbol{a}_3+\boldsymbol{a}_1$，则 $\boldsymbol{b}_1,\boldsymbol{b}_2,\boldsymbol{b}_3$ 线性无关。`,
      ans: true,
      exp: String.raw`把$b_1+b_3-b_2$展开，中间两个向量抵消，得到$2a_1$。循环换下标同样能还原$a_2,a_3$。新组能张成原来的三维空间，又只有三个向量，所以线性无关。`,
      rubric: []
    },
    {
      id: 'ex-xd-19',
      point: ['第4章 向量组的线性相关性', '向量组的线性相关性'],
      type: 'tf', score: 2,
      q: String.raw`判断：若向量组 $\boldsymbol{a}_1,\boldsymbol{a}_2,\boldsymbol{a}_3$ 线性相关，而 $\boldsymbol{a}_2,\boldsymbol{a}_3,\boldsymbol{a}_4$ 线性无关，则 $\boldsymbol{a}_1$ 能由 $\boldsymbol{a}_2,\boldsymbol{a}_3$ 线性表示。`,
      ans: true,
      exp: String.raw`$a_2,a_3$是无关组的子组，必线性无关。因此$a_1,a_2,a_3$的任意非平凡线性关系中，$a_1$的系数都不能为0。移项并除以它，便能把$a_1$表示出来。`,
      rubric: []
    },
    {
      id: 'ex-xd-20',
      point: ['第4章 向量组的线性相关性', '向量空间'],
      type: 'fill', score: 2,
      q: String.raw`全体 $n$ 维向量构成的向量组 $\mathbb{R}^n$ 的秩为______。`,
      ans: String.raw`$n$`,
      exp: String.raw`标准基$e_1,\ldots,e_n$彼此线性无关，给出$n$个方向。任何向量都可写成$\sum_i x_i e_i$，再添一个向量也不会增加秩。`,
      rubric: []
    },
    {
      id: 'ex-xd-21',
      point: ['第4章 向量组的线性相关性', '向量组的线性相关性'],
      type: 'tf', score: 2,
      q: String.raw`判断：若向量组 $\boldsymbol{B}$ 能由向量组 $\boldsymbol{A}$ 线性表示，则 $\boldsymbol{A}$ 与 $\boldsymbol{B}$ 等价。`,
      ans: false,
      exp: String.raw`取$A=(e_1,e_2)$，$B=(e_1)$。$B$中每个向量都能由$A$表示，但$e_2$无法由$B$表示。两组张成的分别是平面和一条直线。`,
      rubric: []
    },
    {
      id: 'ex-xd-22',
      point: ['第5章 相似矩阵及二次型', '特征值与特征向量'],
      type: 'choice', score: 3,
      q: String.raw`矩阵 $\boldsymbol{A}=\begin{pmatrix}3&-1\\-1&3\end{pmatrix}$ 的特征值为（　）。`,
      opts: [String.raw`$4,\ 2$`, String.raw`$4,\ -2$`, String.raw`$3,\ 3$`, String.raw`$2,\ -2$`],
      ans: 'A',
      exp: String.raw`两行的和都为2，所以$(1,1)^T$对应2。把两列相减得到$(4,-4)^T$，说明$(1,-1)^T$对应4。这两个方向已经张成平面。`,
      rubric: []
    },
    {
      id: 'ex-xd-23',
      point: ['第5章 相似矩阵及二次型', '特征值与特征向量'],
      type: 'choice', score: 3,
      q: String.raw`三阶矩阵$A$的特征值为$1,-1,2$，$A^*$为伴随矩阵。$A^*+3A-2E$的特征值为（　）。`,
      opts: [String.raw`$2,-2,4$`, String.raw`$-1,-3,3$`, String.raw`$1,-3,3$`, String.raw`$-1,-3,5$`],
      ans: 'B',
      exp: String.raw`$|A|=-2$，故伴随矩阵为$-2A^{-1}$。沿原特征值为$\lambda$的方向，新特征值为$-2/\lambda+3\lambda-2$。分别代入$1,-1,2$，得$-1,-3,3$。`,
      rubric: []
    },
    {
      id: 'ex-xd-24',
      point: ['第5章 相似矩阵及二次型', '特征值与特征向量'],
      type: 'tf', score: 2,
      q: String.raw`判断：若 $\lambda$ 是方阵 $\boldsymbol{A}$ 的特征值，则 $\lambda^2$ 是 $\boldsymbol{A}^2$ 的特征值；当 $\boldsymbol{A}$ 可逆时，$-\dfrac{1}{\lambda}$ 是 $\boldsymbol{A}^{-1}$ 的特征值。`,
      ans: false,
      exp: String.raw`$Av=\lambda v$再左乘$A$，得到$A^2v=\lambda^2v$，前半句成立。若$A$可逆，左乘$A^{-1}$得到$v=\lambda A^{-1}v$，即$A^{-1}v=v/\lambda$，没有负号。取$A=E$就能否定后半句。`,
      rubric: []
    },
    {
      id: 'ex-xd-25',
      point: ['第5章 相似矩阵及二次型', '特征值与特征向量'],
      type: 'tf', score: 2,
      q: String.raw`判断：设 $\lambda_1\ne\lambda_2$ 是矩阵 $\boldsymbol{A}$ 的两个特征值，对应特征向量依次为 $\boldsymbol{p}_1,\boldsymbol{p}_2$，则 $\boldsymbol{p}_1+\boldsymbol{p}_2$ 也是 $\boldsymbol{A}$ 的特征向量。`,
      ans: false,
      exp: String.raw`若和向量对应特征值$\mu$，展开便有$(\lambda_1-\mu)p_1+(\lambda_2-\mu)p_2=0$。不同特征值的特征向量线性无关，两个系数都得为零，这会迫使$\lambda_1=\lambda_2$。`,
      rubric: []
    },
    {
      id: 'ex-xd-26',
      point: ['第5章 相似矩阵及二次型', '特征值与特征向量'],
      type: 'choice', score: 3,
      q: String.raw`对称矩阵 $\boldsymbol{A}=\begin{pmatrix}0&-1&1\\-1&0&1\\1&1&0\end{pmatrix}$ 的特征值为（　）。`,
      opts: [String.raw`$-1,\ 1,\ 2$`, String.raw`$-2,\ 2,\ 1$`, String.raw`$0,\ 1,\ 2$`, String.raw`$-2,\ 1,\ 1$`],
      ans: 'D',
      exp: String.raw`$A-E$的前两行相同，第三行是它们的相反数，所以秩为1，特征值1有两个独立方向。矩阵的迹为0，余下的特征值只能是$-2$。`,
      rubric: []
    },
    {
      id: 'ex-xd-27',
      point: ['第5章 相似矩阵及二次型', '相似矩阵与对角化'],
      type: 'choice', score: 3,
      q: String.raw`矩阵 $\boldsymbol{A}=\begin{pmatrix}2&-1\\-1&2\end{pmatrix}$ 的特征值为（　）。`,
      opts: [String.raw`$1,\ 3$`, String.raw`$1,\ 2$`, String.raw`$-1,\ 3$`, String.raw`$2,\ 2$`],
      ans: 'A',
      exp: String.raw`特征方程为$(2-\lambda)^2-1=0$。开平方有$2-\lambda=\pm1$两个分支，给出1和3。它们的和是4，也与原矩阵的迹一致。`,
      rubric: []
    },
    {
      id: 'ex-xd-28',
      point: ['第5章 相似矩阵及二次型', '二次型与正定性'],
      type: 'choice', score: 3,
      q: String.raw`二次型 $f=-2x_1x_2+2x_1x_3+2x_2x_3$ 经正交变换化成的标准形为（　）。`,
      opts: [String.raw`$-2y_1^2-2y_2^2+y_3^2$`, String.raw`$-2y_1^2+y_2^2+y_3^2$`, String.raw`$y_1^2+y_2^2+y_3^2$`, String.raw`$2y_1^2+y_2^2-y_3^2$`],
      ans: 'B',
      exp: String.raw`交叉项系数平分后得到$A=\begin{pmatrix}0&-1&1\\-1&0&1\\1&1&0\end{pmatrix}$。$A-E$的秩为1，故有两个独立方向的特征值为1。迹为0，剩下一个为$-2$。正交变换后的平方项系数正是这三个特征值。`,
      rubric: []
    },
    {
      id: 'ex-xd-29',
      point: ['第5章 相似矩阵及二次型', '二次型与正定性'],
      type: 'tf', score: 2,
      q: String.raw`判断：二次型 $f=-5x^2-6y^2-4z^2+4xy+4xz$ 是负定的。`,
      ans: true,
      exp: String.raw`$4xy,4xz$分别给出两个非对角元2。对称矩阵的顺序主子式为$-5,30-4=26,-80$，符号依次为负、正、负，所以取相反数后满足正定判据，原式负定。`,
      rubric: []
    }
  ]
};
