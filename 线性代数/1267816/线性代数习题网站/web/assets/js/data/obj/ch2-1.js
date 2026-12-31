/* 模拟考试客观题版本：由课后习题就地改造，独立id，src指向原题。 */
export default {
  id: 'o-ch2-1',
  name: '习题二 矩阵及其运算',
  questions: [
    {
      id: 'o-ch2-1-q1',
      src: 'ch2-1-q1',
      point: ['第2章 矩阵及其运算', '矩阵运算与转置'],
      type: 'choice',
      score: 2,
      q: String.raw`计算乘积 $(1,2,3)\begin{pmatrix}3\\2\\1\end{pmatrix}=$（　）。`,
      opts: [String.raw`$6$`, String.raw`$9$`, String.raw`$10$`, String.raw`$14$`],
      ans: 'C',
      exp: String.raw`左边是$1\times3$，右边是$3\times1$，结果只有一个元素。按同一位置配对相乘再相加，得$1\times3+2\times2+3\times1=10$。`,
      rubric: []
    },
    {
      id: 'o-ch2-1-q4',
      src: 'ch2-1-q4',
      point: ['第2章 矩阵及其运算', '矩阵运算与转置'],
      type: 'choice',
      score: 2,
      q: String.raw`设 $A=\begin{pmatrix}1&2\\1&3\end{pmatrix}$，$B=\begin{pmatrix}1&0\\1&2\end{pmatrix}$，下列说法正确的是（　）。`,
      opts: [String.raw`$(A+B)(A-B)=A^2-B^2$`, String.raw`$(A+B)^2=A^2+2AB+B^2$`, String.raw`$AB\ne BA$`, String.raw`$AB=BA$`],
      ans: 'C',
      exp: String.raw`只算左上角就够了。$(AB)_{11}=1+2=3$，$(BA)_{11}=1$。另两个展开式都把$BA$换成了$AB$，这一步需要两矩阵可交换。`,
      rubric: []
    },
    {
      id: 'o-ch2-1-q5',
      src: 'ch2-1-q5',
      point: ['第2章 矩阵及其运算', '矩阵运算与转置'],
      type: 'tf',
      score: 2,
      q: String.raw`判断：若方阵 $A$ 满足 $A^2=A$，则必有 $A=O$ 或 $A=E$。`,
      ans: false,
      exp: String.raw`对一个数，$t^2=t$确实只有$0,1$两种解。试试对角阵，每个对角元都满足这个方程，却可以各选各的。让第一个取1、第二个取0，得到$A=\operatorname{diag}(1,0)$。它的平方仍是自身，既非$O$也非$E$。`,
      rubric: []
    },
    {
      id: 'o-ch2-1-q6-s1',
      src: 'ch2-1-q6',
      point: ['第2章 矩阵及其运算', '矩阵运算与转置'],
      type: 'choice',
      score: 4,
      q: String.raw`设$A=\begin{pmatrix}1&0\\\lambda&1\end{pmatrix}$，则正整数次幂$A^k$的通式是（　）。`,
      opts: [String.raw`$\begin{pmatrix}1&0\\\lambda^k&1\end{pmatrix}$`, String.raw`$\begin{pmatrix}1&0\\k\lambda&1\end{pmatrix}$`, String.raw`$\begin{pmatrix}1&k\lambda\\0&1\end{pmatrix}$`, String.raw`$\begin{pmatrix}k&0\\k\lambda&k\end{pmatrix}$`],
      ans: 'B',
      exp: String.raw`每右乘一次$A$，左下角增加$\lambda$，其余位置不变。也可令$N=A-E$，因$N^2=O$，$(E+N)^k$只剩$E+kN$。`,
      rubric: []
    },
    {
      id: 'o-ch2-1-q6-s2',
      src: 'ch2-1-q6',
      point: ['第2章 矩阵及其运算', '矩阵运算与转置'],
      type: 'fill',
      auto: false,
      score: 4,
      q: String.raw`设$A=\begin{pmatrix}\lambda&1&0\\0&\lambda&1\\0&0&\lambda\end{pmatrix}$，则$A^4=$______。`,
      ans: String.raw`$\begin{pmatrix}\lambda^4&4\lambda^3&6\lambda^2\\0&\lambda^4&4\lambda^3\\0&0&\lambda^4\end{pmatrix}$。`,
      exp: String.raw`令$N=A-\lambda E$。$N^2$只在第一行第三列有1，$N^3=O$。$\lambda E$与$N$可交换，所以展开成$\lambda^4E+4\lambda^3N+6\lambda^2N^2$。右上角要选两次$N$，系数是6。`,
      rubric: []
    },
    {
      id: 'o-ch2-1-q7-s1',
      src: 'ch2-1-q7',
      point: ['第2章 矩阵及其运算', '矩阵运算与转置'],
      type: 'choice',
      score: 4,
      q: String.raw`设$A=\begin{pmatrix}3&1\\1&-3\end{pmatrix}$，则$(A^{50},A^{51})$等于（　）。`,
      opts: [String.raw`$(10^{25}E,10^{25}A)$`, String.raw`$(10^{25}A,10^{26}E)$`, String.raw`$(8^{25}E,8^{25}A)$`, String.raw`$(10^{50}E,10^{51}A)$`],
      ans: 'A',
      exp: String.raw`$A^2$的非对角元是$3-3=0$，两个对角元都是10。所以前50个因子可以两两配成25个$10E$，第51个因子再乘一个$A$。`,
      rubric: []
    },
    {
      id: 'o-ch2-1-q7-s2',
      src: 'ch2-1-q7',
      point: ['第2章 矩阵及其运算', '矩阵运算与转置'],
      type: 'fill',
      auto: false,
      score: 4,
      q: String.raw`设$a=(2,1,-3)^T$，$b=(1,2,4)^T$，$A=ab^T$，则$A^{100}=$______。`,
      ans: String.raw`$(-8)^{99}ab^T$。`,
      exp: String.raw`$A^2=a(b^Ta)b^T$，中间的$b^Ta=2+2-12=-8$是一个数。每多乘一个$A$，系数就再乘$-8$，从一次幂到100次幂共乘99次。`,
      rubric: []
    },
    {
      id: 'o-ch2-1-q8',
      src: 'ch2-1-q8',
      point: ['第2章 矩阵及其运算', '矩阵运算与转置'],
      type: 'choice',
      score: 3,
      q: String.raw`设 $A,B$ 均为 $n$ 阶矩阵，且 $A$ 为对称矩阵，则 $B^{\mathrm{T}}AB$ 必为（　）。`,
      opts: [String.raw`与 $A$ 相似的矩阵`, String.raw`对称矩阵`, String.raw`可逆矩阵`, String.raw`反对称矩阵`],
      ans: 'B',
      exp: String.raw`$(B^TAB)^T=B^TA^TB=B^TAB$，这正是对称的定义。取$B=O$、$A=E$时乘积是零矩阵，可见它未必可逆，也未必与$A$相似。`,
      rubric: []
    },
    {
      id: 'o-ch2-1-q9',
      src: 'ch2-1-q9',
      point: ['第2章 矩阵及其运算', '逆矩阵与伴随矩阵'],
      type: 'choice',
      score: 2,
      q: String.raw`矩阵 $\begin{pmatrix}1&2\\2&5\end{pmatrix}$ 的逆矩阵为（　）。`,
      opts: [String.raw`$\begin{pmatrix}1&-2\\-2&5\end{pmatrix}$`, String.raw`$\begin{pmatrix}5&2\\2&1\end{pmatrix}$`, String.raw`$\begin{pmatrix}5&-2\\-2&1\end{pmatrix}$`, String.raw`$\begin{pmatrix}-5&2\\2&-1\end{pmatrix}$`],
      ans: 'C',
      exp: String.raw`行列式$1\times5-2\times2=1$。伴随矩阵交换两个对角元并把两个非对角元变号，除以行列式后不再改变数值。`,
      rubric: []
    },
    {
      id: 'o-ch2-1-q11',
      src: 'ch2-1-q11',
      point: ['第2章 矩阵及其运算', '逆矩阵与伴随矩阵'],
      type: 'tf',
      score: 2,
      q: String.raw`判断：设 $J$ 为元素全为 $1$ 的 $n$（$n\geqslant2$）阶方阵，$E$ 为单位矩阵，则 $(E-J)^{-1}=E+\dfrac{1}{n-1}J$。`,
      ans: false,
      exp: String.raw`全1矩阵满足$J^2=nJ$。将题中的候选逆阵乘回去，得到$(E-J)(E+J/(n-1))=E-2J$。要让$J$的系数消掉，需改用$E-J/(n-1)$。`,
      rubric: []
    },
    {
      id: 'o-ch2-1-q12',
      src: 'ch2-1-q12',
      point: ['第2章 矩阵及其运算', '逆矩阵与伴随矩阵'],
      type: 'tf',
      score: 2,
      q: String.raw`判断：若 $A^k=O$（$k$ 为正整数），则 $(E+A)^{-1}=E+A+A^2+\cdots+A^{k-1}$。`,
      ans: false,
      exp: String.raw`全为正号的等比和乘$E-A$才能让中间各项抵消。例如取$A=\begin{pmatrix}0&1\\0&0\end{pmatrix}$，$k=2$，则$(E+A)^2=E+2A\ne E$，真正的逆是$E-A$。`,
      rubric: []
    },
    {
      id: 'o-ch2-1-q13',
      src: 'ch2-1-q13',
      point: ['第2章 矩阵及其运算', '逆矩阵与伴随矩阵'],
      type: 'tf',
      score: 2,
      q: String.raw`判断：若方阵 $A$ 满足 $A^2-A-2E=O$，则 $(A+2E)^{-1}=\dfrac{1}{4}(3E+A)$。`,
      ans: false,
      exp: String.raw`由$A^2-A=2E$，$(A+2E)(3E-A)=6E+A-A^2=4E$，故逆矩阵是$(3E-A)/4$。取$A=2E$可立即看出题给的加号不成立。`,
      rubric: []
    },
    {
      id: 'o-ch2-1-q14-s1',
      src: 'ch2-1-q14',
      point: ['第2章 矩阵及其运算', '分块矩阵与矩阵方程'],
      type: 'choice',
      score: 3,
      q: String.raw`若$\begin{pmatrix}2&5\\1&3\end{pmatrix}X=\begin{pmatrix}4&-6\\2&1\end{pmatrix}$，则$X$等于（　）。`,
      opts: [String.raw`$\begin{pmatrix}2&23\\0&-8\end{pmatrix}$`, String.raw`$\begin{pmatrix}18&-32\\5&-8\end{pmatrix}$`, String.raw`$\begin{pmatrix}2&-23\\0&8\end{pmatrix}$`, String.raw`$\begin{pmatrix}2&-5\\0&1\end{pmatrix}$`],
      ans: 'C',
      exp: String.raw`系数矩阵行列式为1，逆矩阵是$\begin{pmatrix}3&-5\\-1&2\end{pmatrix}$。它在$X$左边，所以逆矩阵要从左乘。比如右上角是$3(-6)-5=-23$。`,
      rubric: []
    },
    {
      id: 'o-ch2-1-q14-s2',
      src: 'ch2-1-q14',
      point: ['第2章 矩阵及其运算', '分块矩阵与矩阵方程'],
      type: 'fill',
      auto: false,
      score: 3,
      q: String.raw`14. 解下列矩阵方程：
$$X\begin{pmatrix}2&1&-1\\2&1&0\\1&-1&1\end{pmatrix}=\begin{pmatrix}1&-1&3\\4&3&2\end{pmatrix};$$
______`,
      ans: String.raw`$X=\frac13\begin{pmatrix}-6&6&3\\-8&15&-2\end{pmatrix}$。`,
      exp: String.raw`写成$XB=C$，右乘$B^{-1}=\frac13\begin{pmatrix}1&0&1\\-2&3&-2\\-3&3&0\end{pmatrix}$。故$X=CB^{-1}$，矩阵大小仍为$2\times3$。例如第一行第三列为$(1+2)/3=1$。`,
      rubric: []
    },
    {
      id: 'o-ch2-1-q14-s3',
      src: 'ch2-1-q14',
      point: ['第2章 矩阵及其运算', '分块矩阵与矩阵方程'],
      type: 'choice',
      score: 3,
      q: String.raw`若$\begin{pmatrix}1&4\\-1&2\end{pmatrix}X\begin{pmatrix}2&0\\-1&1\end{pmatrix}=\begin{pmatrix}3&1\\0&-1\end{pmatrix}$，则$X$为（　）。`,
      opts: [String.raw`$\begin{pmatrix}1&1/4\\1&0\end{pmatrix}$`, String.raw`$\begin{pmatrix}1&1\\1/4&0\end{pmatrix}$`, String.raw`$\begin{pmatrix}1&1\\1/2&0\end{pmatrix}$`, String.raw`$\begin{pmatrix}1&-1\\1/4&0\end{pmatrix}$`],
      ans: 'B',
      exp: String.raw`先左乘$\frac16\begin{pmatrix}2&-4\\1&1\end{pmatrix}$，使右侧变成$\begin{pmatrix}1&1\\1/2&0\end{pmatrix}$。这时左侧仍是$XB$，再右乘$\begin{pmatrix}1/2&0\\1/2&1\end{pmatrix}$才得到$X$。`,
      rubric: []
    },
    {
      id: 'o-ch2-1-q14-s4',
      src: 'ch2-1-q14',
      point: ['第2章 矩阵及其运算', '分块矩阵与矩阵方程'],
      type: 'fill',
      auto: false,
      score: 3,
      q: String.raw`14. 解下列矩阵方程：
$$AXB=C,\text{其中 }A=\begin{pmatrix}2&1\\5&4\end{pmatrix},\ B=\begin{pmatrix}1&3&3\\1&4&3\\1&3&4\end{pmatrix},\ C=\begin{pmatrix}1&0&-1\\1&-2&0\end{pmatrix}.$$
______`,
      ans: String.raw`$X=\frac13\begin{pmatrix}23&-7&-13\\-22&5&14\end{pmatrix}$。`,
      exp: String.raw`$X=A^{-1}CB^{-1}$，其中$A^{-1}=\frac13\begin{pmatrix}4&-1\\-5&2\end{pmatrix}$，$B^{-1}=\begin{pmatrix}7&-3&-3\\-1&1&0\\-1&0&1\end{pmatrix}$。先算$3A^{-1}C$，第一行为$(3,2,-4)$，再右乘$B^{-1}$得到$(23,-7,-13)$。`,
      rubric: []
    },
    {
      id: 'o-ch2-1-q15-s1',
      src: 'ch2-1-q15',
      point: ['第2章 矩阵及其运算', '逆矩阵与伴随矩阵'],
      type: 'choice',
      score: 4,
      q: String.raw`方程组$x_1+2x_2+3x_3=1$，$2x_1+2x_2+5x_3=2$，$3x_1+5x_2+x_3=3$的解为（　）。`,
      opts: [String.raw`$(0,1,0)^T$`, String.raw`$(0,0,1)^T$`, String.raw`$(1,0,0)^T$`, String.raw`$(1,1,-1)^T$`],
      ans: 'C',
      exp: String.raw`右端$(1,2,3)^T$恰好是系数矩阵第一列。用第一列的1倍和其余列的0倍就能拼出它。系数行列式为15，故这个解唯一。`,
      rubric: []
    },
    {
      id: 'o-ch2-1-q15-s2',
      src: 'ch2-1-q15',
      point: ['第2章 矩阵及其运算', '逆矩阵与伴随矩阵'],
      type: 'fill',
      auto: false,
      score: 4,
      q: String.raw`方程组$x_1+x_2+x_3=2$，$x_1+2x_2+4x_3=3$，$x_1+3x_2+9x_3=5$的解为______。`,
      ans: String.raw`$(x_1,x_2,x_3)^T=(2,-1/2,1/2)^T$。`,
      exp: String.raw`系数行列式是范德蒙德行列式的转置，$D=(2-1)(3-1)(3-2)=2$。用右端依次替换三列得到$D_1=4,D_2=-1,D_3=1$，各除以2即可。`,
      rubric: []
    },
    {
      id: 'o-ch2-1-q16',
      src: 'ch2-1-q16',
      point: ['第2章 矩阵及其运算', '逆矩阵与伴随矩阵'],
      type: 'choice',
      score: 2,
      q: String.raw`设 $A$ 为 $3$ 阶矩阵，$|A|=\dfrac{1}{2}$，则 $|(2A)^{-1}-5A^*|=$（　）。`,
      opts: [String.raw`$-8$`, String.raw`$-2$`, String.raw`$-4$`, String.raw`$-16$`],
      ans: 'D',
      exp: String.raw`$A^*=|A|A^{-1}=A^{-1}/2$，括号中是$(1/2-5/2)A^{-1}=-2A^{-1}$。三阶阵要提出三次$-2$，同时$|A^{-1}|=2$，所以结果是$(-2)^3\times2$。`,
      rubric: []
    },
    {
      id: 'o-ch2-1-q23',
      src: 'ch2-1-q23',
      point: ['第2章 矩阵及其运算', '逆矩阵与伴随矩阵'],
      type: 'tf',
      score: 2,
      q: String.raw`判断：若矩阵 $A$ 可逆，则 $(A^*)^{-1}=(A^{-1})^{\mathrm{T}}$。`,
      ans: false,
      exp: String.raw`取$A=2E_3$，有$A^*=4E_3$，故$(A^*)^{-1}=E_3/4$，而$(A^{-1})^T=E_3/2$。正确关系里右侧的运算是取伴随矩阵。`,
      rubric: []
    },
    {
      id: 'o-ch2-1-q24',
      src: 'ch2-1-q24',
      point: ['第2章 矩阵及其运算', '逆矩阵与伴随矩阵'],
      type: 'tf',
      score: 2,
      q: String.raw`判断：对 $n$ 阶矩阵 $A$ 的伴随矩阵 $A^*$，恒有 $|A^*|=|A|^{n}$。`,
      ans: false,
      exp: String.raw`由$AA^*=|A|E$可得$|A||A^*|=|A|^n$。例如$A=2E_2$时，$|A|=4$，$|A^*|=4$，并非16。对于可逆阵，约去$|A|$后指数是$n-1$。`,
      rubric: []
    },
    {
      id: 'o-ch2-1-q25',
      src: 'ch2-1-q25',
      point: ['第2章 矩阵及其运算', '矩阵运算与转置'],
      type: 'choice',
      score: 2,
      q: String.raw`设$C=\begin{pmatrix}1&2&1&0\\0&1&0&1\\0&0&2&1\\0&0&0&3\end{pmatrix}\begin{pmatrix}1&0&3&1\\0&1&2&-1\\0&0&-2&3\\0&0&0&-3\end{pmatrix}$，则$(c_{13},c_{14},c_{24})$是（　）。`,
      opts: [String.raw`$(3,1,-1)$`, String.raw`$(5,-1,-4)$`, String.raw`$(5,2,-1)$`, String.raw`$(5,2,-4)$`],
      ans: 'D',
      exp: String.raw`分别取左矩阵的对应行与右矩阵的对应列。$c_{13}=3+4-2=5$，$c_{14}=1-2+3=2$，$c_{24}=-1-3=-4$。上三角矩阵的非对角元仍要把相关乘积加全。`,
      rubric: []
    },
    {
      id: 'o-ch2-1-q26',
      src: 'ch2-1-q26',
      point: ['第2章 矩阵及其运算', '分块矩阵与矩阵方程'],
      type: 'choice',
      score: 2,
      q: String.raw`设 $A=\begin{pmatrix}3&4&0&0\\4&-3&0&0\\0&0&2&0\\0&0&2&2\end{pmatrix}$，则 $|A^8|=$（　）。`,
      opts: [String.raw`$-10^{16}$`, String.raw`$10^8$`, String.raw`$-800$`, String.raw`$10^{16}$`],
      ans: 'D',
      exp: String.raw`左右两个对角块的行列式分别为$3(-3)-4^2=-25$和$2\times2=4$。故$|A|=-100$，$|A^8|=|A|^8$，偶次幂把负号消去。`,
      rubric: []
    },
    {
      id: 'o-ch2-1-q27',
      src: 'ch2-1-q27',
      point: ['第2章 矩阵及其运算', '分块矩阵与矩阵方程'],
      type: 'choice',
      score: 3,
      q: String.raw`设$A,B$是任意两个同阶可逆方阵，则$\begin{pmatrix}O&A\\B&O\end{pmatrix}^{-1}$恒等于（　）。`,
      opts: [String.raw`$\begin{pmatrix}O&B^{-1}\\A^{-1}&O\end{pmatrix}$`, String.raw`$\begin{pmatrix}A^{-1}&O\\O&B^{-1}\end{pmatrix}$`, String.raw`$\begin{pmatrix}O&A^{-1}\\B^{-1}&O\end{pmatrix}$`, String.raw`$\begin{pmatrix}B^{-1}&O\\O&A^{-1}\end{pmatrix}$`],
      ans: 'A',
      exp: String.raw`原矩阵把两个分量块$(u,v)$变成$(Av,Bu)$。逆变换应先从第二块恢复$u$，从第一块恢复$v$，因此右上角是$B^{-1}$，左下角是$A^{-1}$。`,
      rubric: []
    },
    {
      id: 'o-ch2-1-q28-s1',
      src: 'ch2-1-q28',
      point: ['第2章 矩阵及其运算', '分块矩阵与矩阵方程'],
      type: 'choice',
      score: 4,
      q: String.raw`设$A=\begin{pmatrix}5&2&0&0\\2&1&0&0\\0&0&8&3\\0&0&5&2\end{pmatrix}$。$A^{-1}$的两个对角块依次为（　）。`,
      opts: [String.raw`$\begin{pmatrix}1&-2\\-2&5\end{pmatrix},\begin{pmatrix}2&-5\\-3&8\end{pmatrix}$`, String.raw`$\begin{pmatrix}1&-2\\-2&5\end{pmatrix},\begin{pmatrix}2&-3\\-5&8\end{pmatrix}$`, String.raw`$\begin{pmatrix}5&-2\\-2&1\end{pmatrix},\begin{pmatrix}8&-3\\-5&2\end{pmatrix}$`, String.raw`$\begin{pmatrix}1&2\\2&5\end{pmatrix},\begin{pmatrix}2&3\\5&8\end{pmatrix}$`],
      ans: 'B',
      exp: String.raw`分块对角矩阵只需对角块分别求逆。两块的行列式都是1。二阶逆阵交换两个主对角元，再将非对角元变号，右下块的3和5不用换位。`,
      rubric: []
    },
    {
      id: 'o-ch2-1-q28-s2',
      src: 'ch2-1-q28',
      point: ['第2章 矩阵及其运算', '分块矩阵与矩阵方程'],
      type: 'fill',
      auto: false,
      score: 4,
      q: String.raw`28. 求下列矩阵的逆矩阵：
$$\begin{pmatrix}0&0&\frac{1}{5}\\2&1&0\\4&3&0\end{pmatrix}.$$
______`,
      ans: String.raw`$\begin{pmatrix}0&3/2&-1/2\\0&-2&1\\5&0&0\end{pmatrix}$。`,
      exp: String.raw`令$y=Ax$，第一行给$x_3=5y_1$。余下两行给$2x_1+x_2=y_2,4x_1+3x_2=y_3$，解出$x_2=y_3-2y_2$，$x_1=(3y_2-y_3)/2$。按$x_1,x_2,x_3$的次序排成三行。`,
      rubric: []
    }
  ]
};
