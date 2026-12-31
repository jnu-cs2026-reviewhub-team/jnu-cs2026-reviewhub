/* 线性代数第1章 补充题 1.1–1.6（6题）。 */
export default {
  id: 'ch1-2',
  name: '补充题 1.1–1.6',
  questions: [
    {
      id: 'ch1-2-q1',
      point: ['第1章 行列式', '行列式计算'],
      type: 'calc',
      score: 6,
      q: String.raw`1.1　计算行列式
$$D=\begin{vmatrix}1823&823&23&3\\1549&549&49&9\\1667&667&67&7\\1986&986&86&6\end{vmatrix}.$$`,
      ans: String.raw`依次作$C_1-C_2,C_2-C_3,C_3-C_4$，前三列分别提出$1000,100,20$。余下的行列式为
$$\begin{vmatrix}1&8&1&3\\1&5&2&9\\1&6&3&7\\1&9&4&6\end{vmatrix}=\begin{vmatrix}-3&1&6\\-2&2&4\\1&3&3\end{vmatrix}=-20.$$
等号处用后三行各减第一行，再沿首列展开。乘回三个因子，得到$-4\times10^7$。`,
      exp: String.raw`每行右边都是左边的末几位。让相邻两列相减，就能把千位、百位、十位分开。`,
      rubric: [
        {text: String.raw`按相邻列作差并提出十进制因子`, score: 3},
        {text: String.raw`降阶得到数值$-20$或等价中间结果`, score: 2},
        {text: String.raw`结果为$-4\times10^7$`, score: 1}
      ]
    },
    {
      id: 'ch1-2-q2',
      point: ['第1章 行列式', '行列式计算'],
      type: 'calc',
      score: 6,
      q: String.raw`1.2　计算四阶行列式
$$D=\begin{vmatrix}1+a&1&1&1\\1&1-a&1&1\\1&1&1+b&1\\1&1&1&1-b\end{vmatrix}.$$`,
      ans: String.raw`记$\mathbf1$为全1列，四列可写为$\mathbf1+d_ie_i$，其中$d=(a,-a,b,-b)$。按列拆开，若选出至少两列$\mathbf1$，该项为0。
完全不选$\mathbf1$得$a(-a)b(-b)=a^2b^2$。只把第$j$列换为$\mathbf1$时得到另外三个$d_i$的积，四项为$ab^2,-ab^2,a^2b,-a^2b$，恰好抵消。故$D=a^2b^2$。`,
      exp: String.raw`每列都是一列全1向量加上一个只有一项非零的向量。按列拆开时，选到两列全1向量的项会怎样？`,
      rubric: [
        {text: String.raw`分解列向量或作等价列变换`, score: 2},
        {text: String.raw`解释一次替换的四项为什么抵消`, score: 2},
        {text: String.raw`得到$a^2b^2$`, score: 2}
      ]
    },
    {
      id: 'ch1-2-q3',
      point: ['第1章 行列式', '行列式计算'],
      type: 'calc',
      score: 5,
      q: String.raw`1.3　求满足下列方程的实数 $x,y,z$：
$$\begin{vmatrix}1&x&y&z\\x&1&0&0\\y&0&1&0\\z&0&0&1\end{vmatrix}=1.$$`,
      ans: String.raw`作$R_1\leftarrow R_1-xR_2-yR_3-zR_4$，得到首行$(1-x^2-y^2-z^2,0,0,0)$，下方三阶余子式为1。行列式等于1，故$x^2+y^2+z^2=0$。三个实数的平方均非负，只有$x=y=z=0$。`,
      exp: String.raw`右下角已经是单位阵，用后三行一次就能消掉首行的$x,y,z$。`,
      rubric: [
        {text: String.raw`化简为$1-x^2-y^2-z^2=1$`, score: 3},
        {text: String.raw`利用实数平方非负确定全部解`, score: 2}
      ]
    },
    {
      id: 'ch1-2-q4',
      point: ['第1章 行列式', '行列式计算'],
      type: 'calc',
      score: 7,
      q: String.raw`计算$n$阶行列式$D_n$。主对角元依次为$a_0,\ldots,a_{n-1}$，第一列依次为$a_0,b_1,\ldots,b_{n-1}$，紧邻主对角线上方的元素均为$-1$，其余为0。
$$D_n=\begin{vmatrix}a_0&-1&&&\\b_1&a_1&-1&&\\\vdots&&\ddots&\ddots&\\b_{n-2}&&&a_{n-2}&-1\\b_{n-1}&&&&a_{n-1}\end{vmatrix}.$$`,
      ans: String.raw`左下角$b_{n-1}$的余子式为下三角行列式，主对角元都是$-1$。乘上展开符号得$(-1)^{n+1}(-1)^{n-1}=1$。所以$D_n=a_{n-1}D_{n-1}+b_{n-1}$，初值$D_1=a_0$。
往前代入，每个$b_j$只乘它之后的对角元，故
$$D_n=\prod_{i=0}^{n-1}a_i+\sum_{j=1}^{n-1}b_j\prod_{i=j+1}^{n-1}a_i.$$
最后一项是$b_{n-1}$，空乘积取1。`,
      exp: String.raw`按最后一行展开，右下角的余子式正好是上一阶。左下角的余子式是一个三角形，别忘了把对角元的负号和展开符号一起算。`,
      rubric: [
        {text: String.raw`算出左下角代数余子式为1`, score: 2},
        {text: String.raw`写出递推式和初值`, score: 2},
        {text: String.raw`正确写出一般项及末项`, score: 3}
      ]
    },
    {
      id: 'ch1-2-q5',
      point: ['第1章 行列式', '行列式计算'],
      type: 'calc',
      score: 7,
      q: String.raw`1.5　计算 $n$ 阶行列式
$$D_n=\begin{vmatrix}1+a_1^2&a_1a_2&\cdots&a_1a_n\\a_2a_1&1+a_2^2&\cdots&a_2a_n\\\vdots&\vdots&&\vdots\\a_na_1&a_na_2&\cdots&1+a_n^2\end{vmatrix}.$$`,
      ans: String.raw`令$u=(a_1,\ldots,a_n)^T$，第$j$列为$e_j+a_ju$。利用行列式对列的线性，把各列分别拆开。若同时选了两个$a_ju$，两列成比例，该项为0。
全选$e_j$时是单位行列式1。只在第$j$列选$a_ju$时，沿其余单位列展开，只留下$a_ju$的第$j$个分量$a_j^2$。相加得$D_n=1+\sum_{j=1}^na_j^2$。`,
      exp: String.raw`去掉主对角线上的1之后，所有列都与同一个向量成比例。保留这个结构比除以某个可能为0的$a_i$更方便。`,
      rubric: [
        {text: String.raw`识别各列公共方向`, score: 2},
        {text: String.raw`算出仅替换一列的贡献并说明多列替换为何为零`, score: 3},
        {text: String.raw`合并得到最终表达式`, score: 2}
      ]
    },
    {
      id: 'ch1-2-q6',
      point: ['第1章 行列式', '行列式概念与性质'],
      type: 'calc',
      score: 6,
      q: String.raw`1.6　已知多项式
$$f(x)=\begin{vmatrix}x+1&2&x-3&2\\1&2x+2&7&5\\3x+1&3&3x+3&8\\1&8&0&4x+4\end{vmatrix},$$
求 $f(x)$ 的最高次项。`,
      ans: String.raw`作$R_3\leftarrow R_3-3R_1$，第三行变为$(-2,-3,12,2)$，因此最高至多三次。
要取到$x^3$，第二、四行必须分别取第2列的$2x$和第4列的$4x$。余下第一、三行在第1、3列的贡献为$\begin{vmatrix}x&x\\-2&12\end{vmatrix}=14x$，这里第一行只保留一次项。两个固定位置都在主对角线上，故最高次项为$2x\times4x\times14x=112x^3$。`,
      exp: String.raw`第一、三行里$x$的系数成比例。先消去第三行的$x$，就能看到最高可能次数，还能大幅减少要算的项。`,
      rubric: [
        {text: String.raw`解释四次项消失`, score: 2},
        {text: String.raw`找出三次项来自哪些位置`, score: 2},
        {text: String.raw`正确合并得到$112x^3$`, score: 2}
      ]
    }
  ]
};
