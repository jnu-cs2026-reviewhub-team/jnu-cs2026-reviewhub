/* 线性代数第2章 习题二 矩阵及其运算（28题）。 */
export default {
  id: 'ch2-1',
  name: '习题二 矩阵及其运算',
  questions: [
    {
      id: 'ch2-1-q1',
      point: ['第2章 矩阵及其运算', '矩阵运算与转置'],
      type: 'calc',
      score: 10,
      q: String.raw`1. 计算下列乘积：
(1) $\begin{pmatrix}4&3&1\\1&-2&3\\5&7&0\end{pmatrix}\begin{pmatrix}7\\2\\1\end{pmatrix}$；
(2) $(1,2,3)\begin{pmatrix}3\\2\\1\end{pmatrix}$；
(3) $\begin{pmatrix}2\\1\\3\end{pmatrix}(-1,2)$；
(4) $\begin{pmatrix}2&1&4&0\\1&-1&3&4\end{pmatrix}\begin{pmatrix}1&3&1\\0&-1&2\\1&-3&1\\4&0&-2\end{pmatrix}$；
(5) $(x_1,x_2,x_3)\begin{pmatrix}a_{11}&a_{12}&a_{13}\\a_{12}&a_{22}&a_{23}\\a_{13}&a_{23}&a_{33}\end{pmatrix}\begin{pmatrix}x_1\\x_2\\x_3\end{pmatrix}$.`,
      ans: String.raw`(1)分别算三行与右侧列的内积，得$(28+6+1,7-4+3,35+14)^T=(35,6,49)^T$。
(2)$1\times3+2\times2+3\times1=10$。
(3)把行向量$(-1,2)$依次乘$2,1,3$作为三行，得$\begin{pmatrix}-2&4\\-1&2\\-3&6\end{pmatrix}$。
(4)结果为$2\times3$矩阵。例如第一行第二列是$2\times3+1\times(-1)+4\times(-3)+0=-7$，六个元素合起来是$\begin{pmatrix}6&-7&8\\20&-5&-6\end{pmatrix}$。
(5)展开为$\sum_{i,j=1}^3a_{ij}x_ix_j$。对称位置给出相同的交叉项，合并得
$$a_{11}x_1^2+a_{22}x_2^2+a_{33}x_3^2+2a_{12}x_1x_2+2a_{13}x_1x_3+2a_{23}x_2x_3.$$`,
      exp: String.raw`先在纸上写出每个乘积的行数和列数。尤其比较第(2)、(3)问，一行乘一列只得一个数，一列乘一行会得到整张表。`,
      rubric: [
        {text: String.raw`第一问得到三维列向量且分量正确`, score: 2},
        {text: String.raw`第二问得到标量10`, score: 1},
        {text: String.raw`第三问写出三行两列的乘积`, score: 2},
        {text: String.raw`第四问按行乘列算对六个元素`, score: 3},
        {text: String.raw`第五问正确合并交叉项`, score: 2}
      ]
    },
    {
      id: 'ch2-1-q2',
      point: ['第2章 矩阵及其运算', '矩阵运算与转置'],
      type: 'calc',
      score: 6,
      q: String.raw`2. 设 $A=\begin{pmatrix}1&1&1\\1&1&-1\\1&-1&1\end{pmatrix}$，$B=\begin{pmatrix}1&2&3\\-1&-2&4\\0&5&1\end{pmatrix}$，求 $3AB-2A$ 及 $A^{\mathrm{T}}B$.`,
      ans: String.raw`$A$关于主对角线对称，所以$A^TB=AB$。记$B$三行为$r_1,r_2,r_3$。乘积三行依次为$r_1+r_2+r_3$、$r_1+r_2-r_3$、$r_1-r_2+r_3$，即
$$A^TB=AB=\begin{pmatrix}0&5&8\\0&-5&6\\2&9&0\end{pmatrix}.$$
把这个矩阵的每个元素乘3，再减去$2A$对应位置的元素，得$3AB-2A=\begin{pmatrix}-2&13&22\\-2&-17&20\\4&29&-2\end{pmatrix}$。`,
      exp: String.raw`两问都用到$B$。先比较$A$和$A^T$，再看$A$每一行里的正负号怎样组合$B$的三行。`,
      rubric: [
        {text: String.raw`正确相乘求出$AB$`, score: 2},
        {text: String.raw`逐项计算$3AB-2A$`, score: 2},
        {text: String.raw`利用对称性或直接算出$A^TB$`, score: 2}
      ]
    },
    {
      id: 'ch2-1-q3',
      point: ['第2章 矩阵及其运算', '矩阵运算与转置'],
      type: 'calc',
      score: 6,
      q: String.raw`3. 已知两个线性变换
$$\begin{cases}x_1=2y_1+y_3,\\x_2=-2y_1+3y_2+2y_3,\\x_3=4y_1+y_2+5y_3,\end{cases}\qquad\qquad\begin{cases}y_1=-3z_1+z_2,\\y_2=2z_1+z_3,\\y_3=-z_2+3z_3,\end{cases}$$
求从 $z_1,z_2,z_3$ 到 $x_1,x_2,x_3$ 的线性变换.`,
      ans: String.raw`从$z$出发先算$Bz$，再让$A$作用在结果上，所以$x=A(Bz)=(AB)z$。
$$AB=\begin{pmatrix}2&0&1\\-2&3&2\\4&1&5\end{pmatrix}\begin{pmatrix}-3&1&0\\2&0&1\\0&-1&3\end{pmatrix}=\begin{pmatrix}-6&1&3\\12&-4&9\\-10&-1&16\end{pmatrix}.$$
所求为$x_1=-6z_1+z_2+3z_3$，$x_2=12z_1-4z_2+9z_3$，$x_3=-10z_1-z_2+16z_3$。其中第一行也可以直接把$y_1,y_3$代入$2y_1+y_3$检验。`,
      exp: String.raw`每条等式缺的变量要补上系数0。先把两组式子写成$x=Ay$、$y=Bz$，再代入，矩阵顺序就定了。`,
      rubric: [
        {text: String.raw`按变量顺序列出两个系数矩阵`, score: 2},
        {text: String.raw`顺序正确地算出乘积`, score: 2},
        {text: String.raw`给出从$z$到$x$的完整变换`, score: 2}
      ]
    },
    {
      id: 'ch2-1-q4',
      point: ['第2章 矩阵及其运算', '矩阵运算与转置'],
      type: 'calc',
      score: 6,
      q: String.raw`4. 设 $A=\begin{pmatrix}1&2\\1&3\end{pmatrix}$，$B=\begin{pmatrix}1&0\\1&2\end{pmatrix}$，问：
(1) $AB=BA$ 吗？
(2) $(A+B)^2=A^2+2AB+B^2$ 吗？
(3) $(A+B)(A-B)=A^2-B^2$ 吗？`,
      ans: String.raw`(1)$AB=\begin{pmatrix}3&4\\4&6\end{pmatrix}$，$BA=\begin{pmatrix}1&2\\3&8\end{pmatrix}$。左上角已经不同。
(2)$(A+B)^2=A^2+AB+BA+B^2$，要写成题中的式子必须有$BA=AB$，所以不成立。
(3)$(A+B)(A-B)=A^2-B^2+(BA-AB)$，多出的矩阵非零，也不成立。`,
      exp: String.raw`把后两式原样展开，先不合并$AB$与$BA$。看看两式成立是否都需要同一个条件。`,
      rubric: [
        {text: String.raw`算出能说明不交换的一对元素`, score: 2},
        {text: String.raw`平方展开保留两个不同的交叉项`, score: 2},
        {text: String.raw`平方差展开并说明交叉项不能消掉`, score: 2}
      ]
    },
    {
      id: 'ch2-1-q5',
      point: ['第2章 矩阵及其运算', '矩阵运算与转置'],
      type: 'calc',
      score: 6,
      q: String.raw`5. 举反例说明下列命题是错误的：
(1) 若 $A^2=O$，则 $A=O$；
(2) 若 $A^2=A$，则 $A=O$ 或 $A=E$；
(3) 若 $AX=AY$，且 $A\ne O$，则 $X=Y$.`,
      ans: String.raw`(1)要让第二次作用一定归零，第一次就得把所有向量送到一个会被$A$消掉的方向。取标准基$e_1=(1,0)^T,e_2=(0,1)^T$。选第一坐标轴，让$Ae_1=0$，再让$Ae_2=e_1$，这样$A$本身就不为零。
把这两个结果按列排成$A=\begin{pmatrix}0&1\\0&0\end{pmatrix}$。任意$(x,y)^T$先变成$(y,0)^T$，再变成零向量，所以$A^2=O$。
(2)这次要求做第二遍时什么都不变。把第二坐标清零就行，已经为零的坐标再清一次仍是零。于是$A=\operatorname{diag}(1,0)$满足$A^2=A$。它保留第一坐标，去掉第二坐标，所以$A\ne O$且$A\ne E$。
(3)既然第二坐标会被清掉，只让$X,Y$在这里不同，乘完就分不出它们。沿用第二问的$A$，取$X=(1,0)^T,Y=(1,1)^T$，则$X\ne Y$，却有$AX=AY=(1,0)^T$。`,
      exp: String.raw`把乘一次$A$看成对向量做一次操作。第一问要让第二次的结果全为零，第二问却要让第一次的结果原样留下。第三问想想，两个向量的差别能被这次操作抹掉吗？`,
      rubric: [
        {text: String.raw`非零矩阵平方为零`, score: 2},
        {text: String.raw`非零且非单位的幂等矩阵`, score: 2},
        {text: String.raw`给出$A\ne O,X\ne Y$且$AX=AY$的例子`, score: 2}
      ]
    },
    {
      id: 'ch2-1-q6',
      point: ['第2章 矩阵及其运算', '矩阵运算与转置'],
      type: 'calc',
      score: 8,
      q: String.raw`6. (1) 设 $A=\begin{pmatrix}1&0\\\lambda&1\end{pmatrix}$，求 $A^2,A^3,\cdots,A^k$；
(2) 设 $A=\begin{pmatrix}\lambda&1&0\\0&\lambda&1\\0&0&\lambda\end{pmatrix}$，求 $A^4$.`,
      ans: String.raw`(1)令$N=A-E$，只有左下角为$\lambda$，所以$N^2=O$。$A^2=E+2N$、$A^3=E+3N$，一般地$A^k=E+kN=\begin{pmatrix}1&0\\k\lambda&1\end{pmatrix}$。
(2)令$N=A-\lambda E$，$N^2$只在右上角有1，$N^3=O$。$\lambda E$与$N$可交换，故
$$A^4=\lambda^4E+4\lambda^3N+6\lambda^2N^2=\begin{pmatrix}\lambda^4&4\lambda^3&6\lambda^2\\0&\lambda^4&4\lambda^3\\0&0&\lambda^4\end{pmatrix}.$$
右上角的6来自在四个因子中选择两个$N$的$\binom42$种方式。`,
      exp: String.raw`把矩阵拆成数量矩阵加一个只在相邻位置有非零元的矩阵$N$。后者乘几次就消失了，二项式展开也会随之截断。`,
      rubric: [
        {text: String.raw`第一问算出平方和立方`, score: 2},
        {text: String.raw`证明一般幂次的规律`, score: 2},
        {text: String.raw`第二问说明可交换且$N^3=O$`, score: 2},
        {text: String.raw`正确写出三条对角线上的系数`, score: 2}
      ]
    },
    {
      id: 'ch2-1-q7',
      point: ['第2章 矩阵及其运算', '矩阵运算与转置'],
      type: 'calc',
      score: 8,
      q: String.raw`7. (1) 设 $A=\begin{pmatrix}3&1\\1&-3\end{pmatrix}$，求 $A^{50}$ 和 $A^{51}$；
(2) 设 $\boldsymbol{a}=\begin{pmatrix}2\\1\\-3\end{pmatrix}$，$\boldsymbol{b}=\begin{pmatrix}1\\2\\4\end{pmatrix}$，$A=\boldsymbol{a}\boldsymbol{b}^{\mathrm{T}}$，求 $A^{100}$.`,
      ans: String.raw`(1)$A^2=\begin{pmatrix}9+1&3-3\\3-3&1+9\end{pmatrix}=10E$。每两次相乘给出一个10，故$A^{50}=10^{25}E$，$A^{51}=10^{25}A$。
(2)$A^2=a(b^Ta)b^T$，其中$b^Ta=2+2-12=-8$。每再乘一个$A$就多出一个$-8$，所以
$$A^{100}=(-8)^{99}ab^T=(-8)^{99}\begin{pmatrix}2&4&8\\1&2&4\\-3&-6&-12\end{pmatrix}.$$
100个因子之间只有99个接合位置，指数是99。`,
      exp: String.raw`幂次很大时先看平方能否简化。第二问把$a$和$b^T$保持分开，观察两个相邻因子的中间部分是矩阵还是数。`,
      rubric: [
        {text: String.raw`得到$A^2=10E$`, score: 2},
        {text: String.raw`求出两种相邻幂次`, score: 3},
        {text: String.raw`由结合律得到$b^Ta=-8$这个因子`, score: 2},
        {text: String.raw`第二问幂次和符号正确`, score: 1}
      ]
    },
    {
      id: 'ch2-1-q8',
      point: ['第2章 矩阵及其运算', '矩阵运算与转置'],
      type: 'calc',
      score: 6,
      q: String.raw`8. (1) 设 $A,B$ 为 $n$ 阶矩阵，且 $A$ 为对称矩阵，证明 $B^{\mathrm{T}}AB$ 也是对称矩阵；
(2) 设 $A,B$ 都是 $n$ 阶对称矩阵，证明 $AB$ 是对称矩阵的充分必要条件是 $AB=BA$.`,
      ans: String.raw`(1)$(B^TAB)^T=B^TA^T(B^T)^T=B^TAB$，所以乘积对称。两端本来就是一对互为转置的矩阵，无须假设$B$对称。
(2)因$A^T=A,B^T=B$，有$(AB)^T=B^TA^T=BA$。因此$AB$对称等价于$AB=(AB)^T$，也就等价于$AB=BA$。`,
      exp: String.raw`转置会颠倒因子顺序。先只做转置，等所有因子写完，再代入对称条件。`,
      rubric: [
        {text: String.raw`第一问按逆序转置并还原乘积`, score: 3},
        {text: String.raw`第二问得到$(AB)^T=BA$`, score: 1},
        {text: String.raw`用对称的定义同时说明充分性和必要性`, score: 2}
      ]
    },
    {
      id: 'ch2-1-q9',
      point: ['第2章 矩阵及其运算', '逆矩阵与伴随矩阵'],
      type: 'calc',
      score: 10,
      q: String.raw`9. 求下列矩阵的逆矩阵：
(1) $\begin{pmatrix}1&2\\2&5\end{pmatrix}$；
(2) $\begin{pmatrix}\cos\theta&-\sin\theta\\\sin\theta&\cos\theta\end{pmatrix}$；
(3) $\begin{pmatrix}1&2&-1\\3&4&-2\\5&-4&1\end{pmatrix}$；
(4) $\begin{pmatrix}a_1&&&0\\&a_2&&\\&&\ddots&\\0&&&a_n\end{pmatrix}$ $(a_1a_2\cdots a_n\ne0)$.`,
      ans: String.raw`(1)行列式为$5-4=1$，交换两个对角元、将两处非对角元变号，得$\begin{pmatrix}5&-2\\-2&1\end{pmatrix}$。
(2)两列都是单位向量且正交，所以逆矩阵等于转置，即$\begin{pmatrix}\cos\theta&\sin\theta\\-\sin\theta&\cos\theta\end{pmatrix}$，也就是转回$-\theta$。
(3)用第二、三行减去首行的3倍、5倍，得到右下块$\begin{pmatrix}-2&1\\-14&6\end{pmatrix}$，故$|A|=-12+14=2$。把代数余子式按转置位置排列，得
$$A^{-1}=\frac12\begin{pmatrix}-4&2&0\\-13&6&-1\\-32&14&-2\end{pmatrix}.$$
(4)第$i$个分量原来乘$a_i$，逆变换逐项除回去，得$\operatorname{diag}(1/a_1,\ldots,1/a_n)$。`,
      exp: String.raw`先按结构选方法。二阶逆阵可用伴随公式，旋转矩阵可用反向旋转，对角阵逐个分量还原。只有第三问需要较完整的计算。`,
      rubric: [
        {text: String.raw`第一问二阶矩阵求逆`, score: 2},
        {text: String.raw`第二问正确处理正弦符号`, score: 2},
        {text: String.raw`第三问通过消元或行列式验证可逆`, score: 2},
        {text: String.raw`第三问给出全部逆矩阵元素`, score: 2},
        {text: String.raw`第四问给出对角阵的逆`, score: 2}
      ]
    },
    {
      id: 'ch2-1-q10',
      point: ['第2章 矩阵及其运算', '逆矩阵与伴随矩阵'],
      type: 'calc',
      score: 6,
      q: String.raw`10. 已知线性变换
$$\begin{cases}x_1=2y_1+2y_2+y_3,\\x_2=3y_1+y_2+5y_3,\\x_3=3y_1+2y_2+3y_3,\end{cases}$$
求从变量 $x_1,x_2,x_3$ 到变量 $y_1,y_2,y_3$ 的线性变换.`,
      ans: String.raw`设$x=Ay$。第二行和第三行相减得$-y_2+2y_3=x_2-x_3$，第三行减第一行得$y_1+2y_3=x_3-x_1$。分别表示$y_2,y_1$，再代回首行得到$y_3=3x_1+2x_2-4x_3$。
回代整理为
$$y=A^{-1}x=\begin{pmatrix}-7&-4&9\\6&3&-7\\3&2&-4\end{pmatrix}x.$$
三个未知量全部唯一确定，反向变换存在。`,
      exp: String.raw`题目已经给了从$y$到$x$的变换。要从$x$回到$y$，可以直接对增广矩阵消元，把右边的$x_i$保留为符号。`,
      rubric: [
        {text: String.raw`由原关系建立求逆或消元方程`, score: 2},
        {text: String.raw`得到正确的逆矩阵或三个等价表达式`, score: 2},
        {text: String.raw`按$y_1,y_2,y_3$顺序给出逆变换`, score: 2}
      ]
    },
    {
      id: 'ch2-1-q11',
      point: ['第2章 矩阵及其运算', '逆矩阵与伴随矩阵'],
      type: 'calc',
      score: 5,
      q: String.raw`11. 设 $J$ 是元素全为 $1$ 的 $n$（$\ge2$）阶方阵. 证明 $E-J$ 是可逆方阵，且 $(E-J)^{-1}=E-\dfrac{1}{n-1}J$，这里 $E$ 是与 $J$ 同阶的单位矩阵.`,
      ans: String.raw`$J^2=nJ$，所以$(E-J)(E+tJ)=E+(t-1-nt)J$。要得到单位阵，只须令$(1-n)t=1$。因$n\ge2$，有$t=-1/(n-1)$。两因子都是$J$的多项式，可以交换，故$E-J$可逆，且$(E-J)^{-1}=E-J/(n-1)$。`,
      exp: String.raw`乘两个全1矩阵时，每个位置都把$n$个1加起来。利用这个规律，试着用$E+tJ$抵消乘积里的$J$项。`,
      rubric: [
        {text: String.raw`解释$J^2=nJ$`, score: 1},
        {text: String.raw`正确合并$J$的系数`, score: 2},
        {text: String.raw`得到所求逆阵并验证`, score: 2}
      ]
    },
    {
      id: 'ch2-1-q12',
      point: ['第2章 矩阵及其运算', '逆矩阵与伴随矩阵'],
      type: 'calc',
      score: 5,
      q: String.raw`12. 设 $A^k=O$（$k$ 为正整数），证明
$$(E-A)^{-1}=E+A+A^2+\cdots+A^{k-1}.$$`,
      ans: String.raw`记$S=E+A+\cdots+A^{k-1}$，则$AS=A+\cdots+A^k$。相减得$(E-A)S=S-AS=E-A^k$，由于$A^k=O$，乘积为$E$。又因$S$与$A$可交换，$S(E-A)=E$，所以$S=(E-A)^{-1}$。`,
      exp: String.raw`回想有限等比数列的求和。把原和式左乘$A$，每个幂次都会向后移一位，中间哪些项能抵消？`,
      rubric: [
        {text: String.raw`错位相减得到$E-A^k$`, score: 3},
        {text: String.raw`利用幂零条件并说明得到逆矩阵`, score: 2}
      ]
    },
    {
      id: 'ch2-1-q13',
      point: ['第2章 矩阵及其运算', '逆矩阵与伴随矩阵'],
      type: 'calc',
      score: 6,
      q: String.raw`13. 设方阵 $A$ 满足 $A^2-A-2E=O$，证明 $A$ 及 $A+2E$ 都可逆，并求 $A^{-1}$ 及 $(A+2E)^{-1}$.`,
      ans: String.raw`由$A^2-A=2E$得$A(A-E)=2E$，所以$A^{-1}=(A-E)/2$。
要提出$A+2E$，试乘$A+tE$，一次项系数为$t+2$。为了用上已知的$A^2-A$，令$t+2=-1$，得到$t=-3$。于是$(A+2E)(A-3E)=A^2-A-6E=-4E$，故$(A+2E)^{-1}=(3E-A)/4$。`,
      exp: String.raw`把多项式关系改成“待求逆矩阵乘另一个矩阵等于非零常数倍单位阵”。第二次配因子时，比较一次项系数即可。`,
      rubric: [
        {text: String.raw`分解$A^2-A$并求出$A^{-1}$`, score: 3},
        {text: String.raw`配出含$A+2E$的乘积并给出其逆矩阵`, score: 3}
      ]
    },
    {
      id: 'ch2-1-q14',
      point: ['第2章 矩阵及其运算', '分块矩阵与矩阵方程'],
      type: 'calc',
      score: 12,
      q: String.raw`14. 解下列矩阵方程：
$$(1)\ \begin{pmatrix}2&5\\1&3\end{pmatrix}X=\begin{pmatrix}4&-6\\2&1\end{pmatrix};\qquad (2)\ X\begin{pmatrix}2&1&-1\\2&1&0\\1&-1&1\end{pmatrix}=\begin{pmatrix}1&-1&3\\4&3&2\end{pmatrix};$$
$$(3)\ \begin{pmatrix}1&4\\-1&2\end{pmatrix}X\begin{pmatrix}2&0\\-1&1\end{pmatrix}=\begin{pmatrix}3&1\\0&-1\end{pmatrix};$$
$$(4)\ AXB=C,\text{其中 }A=\begin{pmatrix}2&1\\5&4\end{pmatrix},\ B=\begin{pmatrix}1&3&3\\1&4&3\\1&3&4\end{pmatrix},\ C=\begin{pmatrix}1&0&-1\\1&-2&0\end{pmatrix}.$$`,
      ans: String.raw`统一写成$AXB=C$，缺少的因子视作单位阵。左右分别乘$A^{-1},B^{-1}$得$X=A^{-1}CB^{-1}$。
(1)左乘$\begin{pmatrix}3&-5\\-1&2\end{pmatrix}$，得$X=\begin{pmatrix}2&-23\\0&8\end{pmatrix}$。
(2)$|B|=3$，右乘$B^{-1}=\tfrac13\begin{pmatrix}1&0&1\\-2&3&-2\\-3&3&0\end{pmatrix}$，得$X=\frac13\begin{pmatrix}-6&6&3\\-8&15&-2\end{pmatrix}$。
(3)两侧都要消去，故
$$X=\tfrac16\begin{pmatrix}2&-4\\1&1\end{pmatrix}C\begin{pmatrix}1/2&0\\1/2&1\end{pmatrix}=\begin{pmatrix}1&1\\1/4&0\end{pmatrix}.$$
(4)$C$有两行三列，左逆因子是二阶，右逆因子是三阶。计算得
$$X=\tfrac13\begin{pmatrix}4&-1\\-5&2\end{pmatrix}C\begin{pmatrix}7&-3&-3\\-1&1&0\\-1&0&1\end{pmatrix}=\tfrac13\begin{pmatrix}23&-7&-13\\-22&5&14\end{pmatrix}.$$`,
      exp: String.raw`先圈出$X$左右各有什么因子。要消去左边的矩阵就从左乘它的逆，要消去右边的矩阵就从右乘。第(4)问的矩阵尺寸也能帮你检查次序。`,
      rubric: [
        {text: String.raw`第一问正确左乘并求得$X$`, score: 2},
        {text: String.raw`第二问求出右侧逆阵或等价地解方程`, score: 2},
        {text: String.raw`第二问六个元素正确`, score: 2},
        {text: String.raw`第三问左右相乘顺序与结果正确`, score: 3},
        {text: String.raw`第四问两个逆矩阵和最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch2-1-q15',
      point: ['第2章 矩阵及其运算', '逆矩阵与伴随矩阵'],
      type: 'calc',
      score: 8,
      q: String.raw`15. 分别应用克拉默法则和逆矩阵解下列线性方程组：
$$(1)\ \begin{cases}x_1+2x_2+3x_3=1,\\2x_1+2x_2+5x_3=2,\\3x_1+5x_2+x_3=3;\end{cases}\qquad (2)\ \begin{cases}x_1+x_2+x_3=2,\\x_1+2x_2+4x_3=3,\\x_1+3x_2+9x_3=5.\end{cases}$$`,
      ans: String.raw`记$D=|A|$，$D_j$是把第$j$列换成右端$b$后的行列式。克拉默法则给$x_j=D_j/D$，逆阵法给$x=A^{-1}b$。
(1)$D=15$，而$b$恰为第一列，所以$D_1=15$，$D_2=D_3=0$（有重复列）。解为$(1,0,0)^T$。逆阵法得到
$$x=\frac1{15}\begin{pmatrix}-23&13&4\\13&-8&1\\4&1&-2\end{pmatrix}\begin{pmatrix}1\\2\\3\end{pmatrix}=\begin{pmatrix}1\\0\\0\end{pmatrix}.$$
(2)系数阵是范德蒙德阵的转置，$D=(2-1)(3-1)(3-2)=2$。逐列替换，$D_1=4,D_2=-1,D_3=1$，得$x=(2,-1/2,1/2)^T$。逆阵法为
$$x=\frac12\begin{pmatrix}6&-6&2\\-5&8&-3\\1&-2&1\end{pmatrix}\begin{pmatrix}2\\3\\5\end{pmatrix}=\frac12\begin{pmatrix}4\\-1\\1\end{pmatrix}.$$`,
      exp: String.raw`两种方法都要先看系数行列式。第一问的常数列与某个系数列完全相同，能省掉几个行列式的计算。`,
      rubric: [
        {text: String.raw`第一问用克拉默法则求解`, score: 2},
        {text: String.raw`第一问用逆阵相乘求解`, score: 2},
        {text: String.raw`第二问算出四个行列式并求解`, score: 2},
        {text: String.raw`第二问算出逆阵并求解`, score: 2}
      ]
    },
    {
      id: 'ch2-1-q16',
      point: ['第2章 矩阵及其运算', '逆矩阵与伴随矩阵'],
      type: 'calc',
      score: 4,
      q: String.raw`16. 设 $A$ 为 $3$ 阶矩阵，$|A|=\dfrac{1}{2}$，求 $|(2A)^{-1}-5A^*|$.`,
      ans: String.raw`因$|A|=1/2\ne0$，有$A^*=|A|A^{-1}=A^{-1}/2$，同时$(2A)^{-1}=A^{-1}/2$。括号内合并为$-2A^{-1}$。
三阶行列式的每一列都提出$-2$，得到$(-2)^3|A^{-1}|=-8/(1/2)=-16$。`,
      exp: String.raw`行列式不能对减法直接拆开。先把两个矩阵都写成同一个$A^{-1}$的倍数，再考虑阶数。`,
      rubric: [
        {text: String.raw`正确化简逆矩阵与伴随矩阵的差`, score: 2},
        {text: String.raw`按三阶提出因子并算出行列式`, score: 2}
      ]
    },
    {
      id: 'ch2-1-q17',
      point: ['第2章 矩阵及其运算', '分块矩阵与矩阵方程'],
      type: 'calc',
      score: 6,
      q: String.raw`17. 设 $A=\begin{pmatrix}0&3&3\\1&1&0\\-1&2&3\end{pmatrix}$，$AB=A+2B$，求 $B$.`,
      ans: String.raw`由$AB-2B=A$得$(A-2E)B=A$。令$C=A-2E$，直接算得$|C|=2$，$C^{-1}=\frac12\begin{pmatrix}-1&3&3\\-1&1&3\\1&1&-1\end{pmatrix}$。因此
$$B=C^{-1}(C+2E)=E+2C^{-1}=\begin{pmatrix}0&3&3\\-1&2&3\\1&1&0\end{pmatrix}.$$`,
      exp: String.raw`把含$B$的项移到一边。求出$A-2E$的逆后，再把右边的$A$拆成$(A-2E)+2E$，可以省去一次完整乘法。`,
      rubric: [
        {text: String.raw`把$B$提在正确一侧`, score: 2},
        {text: String.raw`验证可逆并求出逆或完成等价消元`, score: 2},
        {text: String.raw`求出$B$并能代回原式`, score: 2}
      ]
    },
    {
      id: 'ch2-1-q18',
      point: ['第2章 矩阵及其运算', '矩阵运算与转置'],
      type: 'calc',
      score: 5,
      q: String.raw`18. 设 $A=\begin{pmatrix}1&0&1\\0&2&0\\1&0&1\end{pmatrix}$，且 $AB+E=A^2+B$，求 $B$.`,
      ans: String.raw`原式等价于$(A-E)B=A^2-E=(A-E)(A+E)$。这里$A-E=\begin{pmatrix}0&0&1\\0&1&0\\1&0&0\end{pmatrix}$，只把首末两个坐标交换。交换两次就还原，所以$(A-E)^2=E$。
左乘$A-E$后得到$B=A+E=\begin{pmatrix}2&0&1\\0&3&0\\1&0&2\end{pmatrix}$。`,
      exp: String.raw`移项后右边是平方差，左右会出现同一个因子。先观察这个因子对向量的作用，判断能否消去。`,
      rubric: [
        {text: String.raw`移项并分解平方差`, score: 2},
        {text: String.raw`验证$A-E$可逆后消去`, score: 2},
        {text: String.raw`写出$B$`, score: 1}
      ]
    },
    {
      id: 'ch2-1-q19',
      point: ['第2章 矩阵及其运算', '逆矩阵与伴随矩阵'],
      type: 'calc',
      score: 6,
      q: String.raw`19. 设 $A=\operatorname{diag}(1,-2,1)$，$A^*BA=2BA-8E$，求 $B$.`,
      ans: String.raw`$|A|=-2$，故$A^*=|A|A^{-1}=\operatorname{diag}(-2,1,-2)$。移项得$(A^*-2E)BA=-8E$。
左因子为$\operatorname{diag}(-4,-1,-4)$，左乘其逆得到$BA=\operatorname{diag}(2,8,2)$。再右乘$A^{-1}=\operatorname{diag}(1,-1/2,1)$，得到$B=\operatorname{diag}(2,-4,2)$。`,
      exp: String.raw`把$BA$暂时当成一个整体。对角阵左乘缩放各行，右乘缩放各列，最后只要处理三个对角位置。`,
      rubric: [
        {text: String.raw`得到伴随矩阵`, score: 2},
        {text: String.raw`正确整理并求出$BA$`, score: 2},
        {text: String.raw`从右侧消去$A$得到$B$`, score: 2}
      ]
    },
    {
      id: 'ch2-1-q20',
      point: ['第2章 矩阵及其运算', '逆矩阵与伴随矩阵'],
      type: 'calc',
      score: 6,
      q: String.raw`20. 已知矩阵 $A$ 的伴随矩阵 $A^*=\operatorname{diag}(1,1,1,8)$，且 $ABA^{-1}=BA^{-1}+3E$，求 $B$.`,
      ans: String.raw`$A$是四阶阵，故$|A|^3=|A^*|=8$，得$|A|=2$。由$AA^*=2E$，$A=2(A^*)^{-1}=\operatorname{diag}(2,2,2,1/4)$。
原式右乘$A$得$AB=B+3A$，即$(A-E)B=3A$。$A-E$的对角元为$1,1,1,-3/4$，都非零，故$B=3(A-E)^{-1}A=\operatorname{diag}(6,6,6,-1)$。`,
      exp: String.raw`先由伴随矩阵的行列式还原$|A|$。想消去式子右边反复出现的$A^{-1}$，两边要从哪一侧乘$A$？`,
      rubric: [
        {text: String.raw`从四阶伴随矩阵求得$|A|=2$`, score: 2},
        {text: String.raw`还原$A$并整理出$(A-E)B=3A$`, score: 2},
        {text: String.raw`逐行求得$B$`, score: 2}
      ]
    },
    {
      id: 'ch2-1-q21',
      point: ['第2章 矩阵及其运算', '矩阵运算与转置'],
      type: 'calc',
      score: 6,
      q: String.raw`21. 设 $P^{-1}AP=\Lambda$，其中 $P=\begin{pmatrix}-1&-4\\1&1\end{pmatrix}$，$\Lambda=\begin{pmatrix}1&0\\0&2\end{pmatrix}$，求 $A^{11}$.`,
      ans: String.raw`由$P^{-1}AP=\Lambda$得$A=P\Lambda P^{-1}$。算一次平方便有$A^2=P\Lambda(P^{-1}P)\Lambda P^{-1}=P\Lambda^2P^{-1}$，其余幂次同理。
$|P|=3$，故$P^{-1}=\frac13\begin{pmatrix}1&4\\-1&-1\end{pmatrix}$，$\Lambda^{11}=\operatorname{diag}(1,2048)$。所以
$$A^{11}=\frac13\begin{pmatrix}-1&-8192\\1&2048\end{pmatrix}\begin{pmatrix}1&4\\-1&-1\end{pmatrix}=\frac13\begin{pmatrix}8191&8188\\-2047&-2044\end{pmatrix}.$$`,
      exp: String.raw`只要写出$A$的相似分解，连乘时中间相邻的$P^{-1}P$就会消失，11次幂只需在对角线上算。`,
      rubric: [
        {text: String.raw`由相似分解推出幂次公式`, score: 2},
        {text: String.raw`正确求出$P^{-1}$与对角阵的幂`, score: 2},
        {text: String.raw`乘得最终矩阵`, score: 2}
      ]
    },
    {
      id: 'ch2-1-q22',
      point: ['第2章 矩阵及其运算', '矩阵运算与转置'],
      type: 'calc',
      score: 6,
      q: String.raw`22. 设 $AP=P\Lambda$，其中
$$P=\begin{pmatrix}1&1&1\\1&0&-2\\1&-1&1\end{pmatrix},\ \Lambda=\begin{pmatrix}-1&&\\&1&\\&&5\end{pmatrix},\text{求 }\varphi(A)=A^8(5E-6A+A^2).$$`,
      ans: String.raw`$|P|=-6\ne0$，所以$\varphi(A)=P\varphi(\Lambda)P^{-1}$。因$\varphi(t)=t^8(t-1)(t-5)$，代入$-1,1,5$得到$12,0,0$。
因此只用$P$的第一列和$P^{-1}$的第一行。第一列是$u=(1,1,1)^T$，另两列的分量和都为0，故$(1,1,1)P/3=(1,0,0)$，这就找到了逆阵的第一行。结果为
$$\varphi(A)=12u\frac{u^T}3=\begin{pmatrix}4&4&4\\4&4&4\\4&4&4\end{pmatrix}.$$`,
      exp: String.raw`先算多项式在三个对角元上的值，看看乘上这个对角阵之后，$P$的哪几列还能留下。`,
      rubric: [
        {text: String.raw`利用$AP=P\Lambda$写出矩阵多项式的分解`, score: 2},
        {text: String.raw`算出三个对角元为$12,0,0$`, score: 2},
        {text: String.raw`正确相乘或利用保留的一列一行求值`, score: 2}
      ]
    },
    {
      id: 'ch2-1-q23',
      point: ['第2章 矩阵及其运算', '逆矩阵与伴随矩阵'],
      type: 'calc',
      score: 5,
      q: String.raw`23. 设矩阵 $A$ 可逆，证明其伴随矩阵 $A^*$ 也可逆，且 $(A^*)^{-1}=(A^{-1})^*$.`,
      ans: String.raw`$A$可逆，故$|A|\ne0$，$A^*=|A|A^{-1}$也可逆。对右边求逆得$(A^*)^{-1}=A/|A|$。
另一方面，$(A^{-1})^*=|A^{-1}|(A^{-1})^{-1}=A/|A|$。两式相同，结论成立。`,
      exp: String.raw`先把伴随矩阵写成行列式乘逆矩阵。再将同一个公式用在$A^{-1}$上，比较两边。`,
      rubric: [
        {text: String.raw`证明伴随矩阵可逆`, score: 2},
        {text: String.raw`求出伴随矩阵的逆`, score: 1},
        {text: String.raw`对$A^{-1}$用伴随公式并得到相同结果`, score: 2}
      ]
    },
    {
      id: 'ch2-1-q24',
      point: ['第2章 矩阵及其运算', '逆矩阵与伴随矩阵'],
      type: 'calc',
      score: 6,
      q: String.raw`设$n\ge2$，$A$是$n$阶矩阵，$A^*$为其伴随矩阵。证明
(1)若$|A|=0$，则$|A^*|=0$。
(2)$|A^*|=|A|^{n-1}$。`,
      ans: String.raw`(1)若$|A|=0$，则$AA^*=O$。假设$A^*$可逆，右乘其逆会得到$A=O$。但$n\ge2$时零矩阵的所有$n-1$阶余子式全为零，因而$A^*=O$，矛盾。故$|A^*|=0$。
(2)对$AA^*=|A|E$取行列式，得到$|A||A^*|=|A|^n$。若$|A|\ne0$，两边约去$|A|$即可。若$|A|=0$，第一问说明左边所求的$|A^*|$为零，右边的$|A|^{n-1}$也为零。`,
      exp: String.raw`对$AA^*=|A|E$取行列式时会出现一个$|A|$因子。若这个因子为零就不能约掉，第一问正是为处理这种情况准备的。`,
      rubric: [
        {text: String.raw`单独证明奇异矩阵的伴随矩阵也奇异`, score: 3},
        {text: String.raw`正确取得行列式等式`, score: 2},
        {text: String.raw`在可约去因子时化简并覆盖零行列式情形`, score: 1}
      ]
    },
    {
      id: 'ch2-1-q25',
      point: ['第2章 矩阵及其运算', '矩阵运算与转置'],
      type: 'calc',
      score: 4,
      q: String.raw`25. 计算
$$\begin{pmatrix}1&2&1&0\\0&1&0&1\\0&0&2&1\\0&0&0&3\end{pmatrix}\begin{pmatrix}1&0&3&1\\0&1&2&-1\\0&0&-2&3\\0&0&0&-3\end{pmatrix}.$$`,
      ans: String.raw`对角元依次是$1,1,2\times(-2),3\times(-3)$。右上方例如第1行第4列为$1-2+3+0=2$，第2行第4列为$-1-3=-4$，第3行第4列为$6-3=3$。其余位置按行乘列，得
$$\begin{pmatrix}1&2&5&2\\0&1&2&-4\\0&0&-4&3\\0&0&0&-9\end{pmatrix}.$$`,
      exp: String.raw`两个因子都是上三角阵，积的下三角部分不用算。对角元直接对应相乘，再逐一处理右上方的元素。`,
      rubric: [
        {text: String.raw`对角元及下三角部分正确`, score: 2},
        {text: String.raw`上三角六个非对角元正确`, score: 2}
      ]
    },
    {
      id: 'ch2-1-q26',
      point: ['第2章 矩阵及其运算', '分块矩阵与矩阵方程'],
      type: 'calc',
      score: 6,
      q: String.raw`26. 设 $A=\begin{pmatrix}3&4&0&0\\4&-3&0&0\\0&0&2&0\\0&0&2&2\end{pmatrix}$，求 $|A^8|$ 及 $A^4$.`,
      ans: String.raw`记左上和右下两块为$B,C$。$|A|=|B||C|=(-9-16)\times4=-100$，故$|A^8|=|A|^8=10^{16}$。
$B^2=25E_2$，故$B^4=625E_2$。$C=2(E_2+N)$，其中$N$只有左下角为1，$N^2=O$。所以$C^4=16(E_2+4N)$，拼回得
$$A^4=\begin{pmatrix}625&0&0&0\\0&625&0&0\\0&0&16&0\\0&0&64&16\end{pmatrix}.$$`,
      exp: String.raw`求$|A^8|$只要先求$|A|$。算$A^4$时，把矩阵沿对角切成两个二阶块，分别观察平方。`,
      rubric: [
        {text: String.raw`用分块行列式算出$-100$`, score: 2},
        {text: String.raw`得到$|A^8|$`, score: 1},
        {text: String.raw`算出左上块的四次幂`, score: 1},
        {text: String.raw`算出右下块的四次幂并拼回原位置`, score: 2}
      ]
    },
    {
      id: 'ch2-1-q27',
      point: ['第2章 矩阵及其运算', '分块矩阵与矩阵方程'],
      type: 'calc',
      score: 4,
      q: String.raw`27. 设 $n$ 阶矩阵 $A$ 及 $s$ 阶矩阵 $B$ 都可逆，求 $\begin{pmatrix}O&A\\B&O\end{pmatrix}^{-1}$.`,
      ans: String.raw`设$u$有$s$个分量，$v$有$n$个分量。原矩阵把$(u,v)^T$按块送到$(Av,Bu)^T$。要从结果$(p,q)^T$还原输入，须令$u=B^{-1}q$，$v=A^{-1}p$。所以
$$\begin{pmatrix}O&A\\B&O\end{pmatrix}^{-1}=\begin{pmatrix}O&B^{-1}\\A^{-1}&O\end{pmatrix}.$$
原矩阵乘回去，两个对角块分别是$AA^{-1}=E_n$和$BB^{-1}=E_s$。`,
      exp: String.raw`把输入列分成长度$s$和$n$的两段。看原矩阵把哪一段移到上面、哪一段移到下面，逆变换就要按相反的步骤还原。`,
      rubric: [
        {text: String.raw`明确两个非零分块各自作用的方向`, score: 2},
        {text: String.raw`写出两个逆块的正确位置并验证`, score: 2}
      ]
    },
    {
      id: 'ch2-1-q28',
      point: ['第2章 矩阵及其运算', '分块矩阵与矩阵方程'],
      type: 'calc',
      score: 8,
      q: String.raw`28. 求下列矩阵的逆矩阵：
$$(1)\ \begin{pmatrix}5&2&0&0\\2&1&0&0\\0&0&8&3\\0&0&5&2\end{pmatrix};\qquad (2)\ \begin{pmatrix}0&0&\frac{1}{5}\\2&1&0\\4&3&0\end{pmatrix}.$$`,
      ans: String.raw`(1)两个二阶块的行列式分别为$5-4=1$和$16-15=1$，各自求逆后仍放回原处，得到
$$\begin{pmatrix}1&-2&0&0\\-2&5&0&0\\0&0&2&-3\\0&0&-5&8\end{pmatrix}.$$
(2)设$y=Ax$，第一行给出$x_3=5y_1$。其余两行满足$\binom{y_2}{y_3}=\begin{pmatrix}2&1\\4&3\end{pmatrix}\binom{x_1}{x_2}$。二阶块的逆为$\tfrac12\begin{pmatrix}3&-1\\-4&2\end{pmatrix}$，故
$$A^{-1}=\begin{pmatrix}0&3/2&-1/2\\0&-2&1\\5&0&0\end{pmatrix}.$$`,
      exp: String.raw`第一问沿主对角分块，第二问沿副对角分块。注意第二问的两块大小不同，可以直接看三个输出分量来自哪里。`,
      rubric: [
        {text: String.raw`第一问分别求对两个二阶逆矩阵`, score: 2},
        {text: String.raw`正确拼回四阶矩阵`, score: 2},
        {text: String.raw`第二问还原$x_3$并列出其余两元的方程`, score: 2},
        {text: String.raw`正确排列三阶逆矩阵的各行`, score: 2}
      ]
    }
  ]
};
