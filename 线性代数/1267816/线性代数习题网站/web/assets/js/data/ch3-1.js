/* 线性代数第3章 习题三 矩阵的初等变换与线性方程组（22题）。 */
export default {
  id: 'ch3-1',
  name: '习题三 矩阵的初等变换与线性方程组',
  questions: [
    {
      id: 'ch3-1-q1',
      point: ['第3章 矩阵的初等变换与线性方程组', '初等变换与矩阵的秩'],
      type: 'calc',
      score: 10,
      q: String.raw`用初等行变换把下列矩阵化为行最简形矩阵：
$$(1)\ \begin{pmatrix} 1 & 0 & 2 & -1 \\ 2 & 0 & 3 & 1 \\ 3 & 0 & 4 & 3 \end{pmatrix};\qquad (2)\ \begin{pmatrix} 0 & 2 & -3 & 1 \\ 0 & 3 & -4 & 3 \\ 0 & 4 & -7 & -1 \end{pmatrix};$$
$$(3)\ \begin{pmatrix} 1 & -1 & 3 & -4 & 3 \\ 3 & -3 & 5 & -4 & 1 \\ 2 & -2 & 3 & -2 & 0 \\ 3 & -3 & 4 & -2 & -1 \end{pmatrix};\qquad (4)\ \begin{pmatrix} 2 & 3 & 1 & -3 & -7 \\ 1 & 2 & 0 & -2 & -4 \\ 3 & -2 & 8 & 3 & 0 \\ 2 & -3 & 7 & 4 & 3 \end{pmatrix}.$$`,
      ans: String.raw`(1)用首行消去第一列，后两行变成$(0,0,-1,3)$及其2倍。把非零行变号，再消掉首行第三列的2，得$\begin{pmatrix}1&0&0&5\\0&0&1&-3\\0&0&0&0\end{pmatrix}$。
(2)$R_2-R_1=(0,1,-1,2)$，$R_3-2R_1=(0,0,-1,-3)$。由这两行消元，得$\begin{pmatrix}0&1&0&5\\0&0&1&3\\0&0&0&0\end{pmatrix}$。
(3)以首行为主元行，消去第一列后，三行分别是$v=(0,0,1,-2,2)$的$-4,-3,-5$倍。把首行减去$3v$，得
$$\begin{pmatrix}1&-1&0&2&-3\\0&0&1&-2&2\\0&0&0&0&0\\0&0&0&0&0\end{pmatrix}.$$
(4)用原第二行消去首列，得$v=(0,-1,1,1,1)$、$8v+w$和$7v+w$，其中$w=(0,0,0,1,4)$。以$w$消去上方第四列，再用第二列主元消去首行的2，得
$$\begin{pmatrix}1&0&2&0&-2\\0&1&-1&0&3\\0&0&0&1&4\\0&0&0&0&0\end{pmatrix}.$$`,
      exp: String.raw`行最简形要求每个主元是1，且主元所在列其余位置全为0。别停在阶梯形。第(4)问先把含有1的第二行换到最上面。`,
      rubric: [
        {text: String.raw`第一问找到第1、3列主元并清零上下元素`, score: 2},
        {text: String.raw`第二问跳过首列，化出两个主元`, score: 2},
        {text: String.raw`第三问第二个主元行及回消正确`, score: 3},
        {text: String.raw`第四问找到三个主元并化为最简形`, score: 3}
      ]
    },
    {
      id: 'ch3-1-q2',
      point: ['第3章 矩阵的初等变换与线性方程组', '初等变换与矩阵的秩'],
      type: 'calc',
      score: 6,
      q: String.raw`设 $\boldsymbol{A}=\begin{pmatrix} 1 & 2 & 3 & 4 \\ 2 & 3 & 4 & 5 \\ 5 & 4 & 3 & 2 \end{pmatrix}$，求一个可逆矩阵 $\boldsymbol{P}$，使 $\boldsymbol{PA}$ 为行最简形.`,
      ans: String.raw`对$(A\mid E_3)$做行变换。先作$R_2\leftarrow2R_1-R_2$，新第二行在左侧为$(0,1,2,3)$。用它消掉第一行的2，再用两个主元把第三行消零。于是
$$PA=\begin{pmatrix}1&0&-1&-2\\0&1&2&3\\0&0&0&0\end{pmatrix},\quad P=\begin{pmatrix}-3&2&0\\2&-1&0\\7&-6&1\end{pmatrix}.$$
右边的$P$是这些行变换的乘积，所以可逆。零行只出现在$PA$中，不要求$P$也有零行。`,
      exp: String.raw`$A$有三行，要记录这些行是怎样重新组合的，就把$E_3$接在右边，同步做行变换。左边化完时，右边记录了什么？`,
      rubric: [
        {text: String.raw`用单位阵跟踪变换或给出等价的行组合`, score: 2},
        {text: String.raw`左边达到行最简形`, score: 2},
        {text: String.raw`给出可逆且乘积正确的$P$`, score: 2}
      ]
    },
    {
      id: 'ch3-1-q3',
      point: ['第3章 矩阵的初等变换与线性方程组', '初等变换与矩阵的秩'],
      type: 'calc',
      score: 8,
      q: String.raw`设 $\boldsymbol{A}=\begin{pmatrix} -5 & 3 & 1 \\ 2 & -1 & 1 \end{pmatrix}$，(1) 求一个可逆矩阵 $\boldsymbol{P}$，使 $\boldsymbol{PA}$ 为行最简形；(2) 求一个可逆矩阵 $\boldsymbol{Q}$，使 $\boldsymbol{QA}^{\mathrm{T}}$ 为行最简形.`,
      ans: String.raw`(1)$A$的前两列组成可逆阵$C=\begin{pmatrix}-5&3\\2&-1\end{pmatrix}$。让这两列变成单位阵，只需取$P=C^{-1}=\begin{pmatrix}1&3\\2&5\end{pmatrix}$，此时$PA=\begin{pmatrix}1&0&4\\0&1&7\end{pmatrix}$。
(2)$A^T$的前两行组成$C^T$。先用$P^T$把这两行化成单位阵，再从末行$(1,1)$中减去化好后的两行。合起来可取
$$Q=\begin{pmatrix}1&2&0\\3&5&0\\-4&-7&1\end{pmatrix},\quad QA^T=\begin{pmatrix}1&0\\0&1\\0&0\end{pmatrix}.$$
$P,Q$的行列式均为$-1$。`,
      exp: String.raw`左乘的矩阵阶数等于被变换矩阵的行数。$A$与$A^T$的行数不同，先分别确定两问要在右边接几阶单位阵。`,
      rubric: [
        {text: String.raw`第一问给出可逆的二阶$P$和正确的$PA$`, score: 4},
        {text: String.raw`第二问给出可逆的三阶$Q$和正确的$QA^T$`, score: 4}
      ]
    },
    {
      id: 'ch3-1-q4',
      point: ['第3章 矩阵的初等变换与线性方程组', '初等变换与矩阵的秩'],
      type: 'calc',
      score: 10,
      q: String.raw`试利用矩阵的初等变换，求下列方阵的逆矩阵：
$$(1)\ \begin{pmatrix} 3 & 2 & 1 \\ 3 & 1 & 5 \\ 3 & 2 & 3 \end{pmatrix};\qquad (2)\ \begin{pmatrix} 3 & -2 & 0 & -1 \\ 0 & 2 & 2 & 1 \\ 1 & -2 & -3 & -2 \\ 0 & 1 & 2 & 1 \end{pmatrix}.$$`,
      ans: String.raw`对$(A\mid E)$做行变换，右侧的每一行可用同样组合的$b_i$表示。
(1)第三行减第一行得$2x_3=b_3-b_1$。首行减第二行得$x_2-4x_3=b_1-b_2$，再由$3x_1=b_1-2x_2-x_3$回代。把$x_1,x_2,x_3$的系数排成行，得到
$$A^{-1}=\tfrac16\begin{pmatrix}7&4&-9\\-6&-6&12\\-3&0&3\end{pmatrix}.$$
(2)第二行减第四行得$x_2=b_2-b_4$，于是第四行给出$2x_3+x_4=2b_4-b_2$。分别代入首行和第三行，得到$3x_1+2x_3=b_1+b_2$和$x_1+x_3=b_3+2b_4$。解出$x_1,x_3$再求$x_4$，得
$$A^{-1}=\begin{pmatrix}1&1&-2&-4\\0&1&0&-1\\-1&-1&3&6\\2&1&-6&-10\end{pmatrix}.$$`,
      exp: String.raw`把$Ax=b$的右端先保留为符号。两问都有两行相减后只剩一个未知量，抓住它往回消，最后各式里$b$的系数就是逆阵的各行。`,
      rubric: [
        {text: String.raw`第一问用行差消出$x_3$或等价消元`, score: 2},
        {text: String.raw`第一问得到正确逆阵`, score: 2},
        {text: String.raw`第二问消元时左右两侧同步变换`, score: 3},
        {text: String.raw`第二问得到正确四阶逆阵`, score: 3}
      ]
    },
    {
      id: 'ch3-1-q5',
      point: ['第3章 矩阵的初等变换与线性方程组', '线性方程组的解'],
      type: 'calc',
      score: 4,
      q: String.raw`用初等行变换解方程组
$$\begin{cases}x_1+x_2+x_3=2,\\x_1+2x_2+4x_3=3,\\x_1+3x_2+9x_3=5.\end{cases}$$`,
      ans: String.raw`第三行减第二行、第二行减第一行，得到$x_2+5x_3=2$和$x_2+3x_3=1$。再相减得$2x_3=1$。回代得$x_2=-1/2$，$x_1=2$。增广矩阵的行最简形是$\begin{pmatrix}1&0&0&2\\0&1&0&-1/2\\0&0&1&1/2\end{pmatrix}$，解为$(2,-1/2,1/2)^T$。`,
      exp: String.raw`三个方程里$x_1$的系数相同，相邻两式先作差就能同时消去它。`,
      rubric: [
        {text: String.raw`相减消元得到最后一个主元`, score: 2},
        {text: String.raw`回代得到三个未知量`, score: 2}
      ]
    },
    {
      id: 'ch3-1-q6',
      point: ['第3章 矩阵的初等变换与线性方程组', '初等变换与矩阵的秩'],
      type: 'calc',
      score: 12,
      q: String.raw`(1) 设 $\boldsymbol{A}=\begin{pmatrix} 4 & 1 & -2 \\ 2 & 2 & 1 \\ 3 & 1 & -1 \end{pmatrix},\boldsymbol{B}=\begin{pmatrix} 1 & -3 \\ 2 & 2 \\ 3 & -1 \end{pmatrix}$，求 $\boldsymbol{X}$ 使 $\boldsymbol{AX}=\boldsymbol{B}$；
(2) 设 $\boldsymbol{A}=\begin{pmatrix} 0 & 2 & 1 \\ 2 & -1 & 3 \\ -3 & 3 & -4 \end{pmatrix},\boldsymbol{B}=\begin{pmatrix} 1 & 2 & 3 \\ 2 & -3 & 1 \end{pmatrix}$，求 $\boldsymbol{X}$ 使 $\boldsymbol{XA}=\boldsymbol{B}$；
(3) 设 $\boldsymbol{A}=\begin{pmatrix} 1 & -1 & 0 \\ 0 & 1 & -1 \\ -1 & 0 & 1 \end{pmatrix},\boldsymbol{AX}=2\boldsymbol{X}+\boldsymbol{A}$，求 $\boldsymbol{X}$.`,
      ans: String.raw`(1)对$(A\mid B)$行消元。两个右端共用相同步骤，可一次算出$A^{-1}=\begin{pmatrix}-3&-1&5\\5&2&-8\\-4&-1&6\end{pmatrix}$，故$X=A^{-1}B=\begin{pmatrix}10&2\\-15&-3\\12&4\end{pmatrix}$。例如首行是$-3$倍第一行减第二行再加5倍第三行。
(2)转置得$A^TX^T=B^T$。化简$(A^T\mid B^T)$得到右侧$\begin{pmatrix}2&-4\\-1&7\\-1&4\end{pmatrix}$，转置回来即$X=\begin{pmatrix}2&-1&-1\\-4&7&4\end{pmatrix}$。
(3)移项得$(A-2E)X=A$。$|A-2E|=-2$，故唯一解为
$$X=E+2(A-2E)^{-1}=\begin{pmatrix}0&1&-1\\-1&0&1\\1&-1&0\end{pmatrix}.$$`,
      exp: String.raw`$AX=B$可把$B$各列同时作为右端消元。遇到$XA=B$，转置后就能用同一方法。第三问先把含$X$的两项合起来。`,
      rubric: [
        {text: String.raw`第一问同时处理两个右端且乘积正确`, score: 4},
        {text: String.raw`第二问解右乘方程并保持结果尺寸`, score: 4},
        {text: String.raw`第三问合并同侧因子并解出矩阵`, score: 4}
      ]
    },
    {
      id: 'ch3-1-q7',
      point: ['第3章 矩阵的初等变换与线性方程组', '初等变换与矩阵的秩'],
      type: 'calc',
      score: 4,
      q: String.raw`设矩阵的秩为$r\ge2$。它的$r-1$阶子式可能等于0吗？$r$阶子式呢？分别说明理由。`,
      ans: String.raw`两种子式都可能为0。取$A=\begin{pmatrix}E_r\\O_{1\times r}\end{pmatrix}$，前$r$行给出一个值为1的$r$阶子式，列数又只有$r$，故$R(A)=r$。
只要取到末尾的零行，所选的$r-1$阶或$r$阶子式都会为零。秩保证至少存在一个非零的$r$阶子式，没有规定每一个都非零。`,
      exp: String.raw`秩的定义说的是“存在一个非零的最高阶子式”。不妨在单位阵下面加一行零，再挑几组不同的行来取子式。`,
      rubric: [
        {text: String.raw`说明两种阶数都可能出现零子式`, score: 2},
        {text: String.raw`构造合适的矩阵并验证其秩及零子式`, score: 2}
      ]
    },
    {
      id: 'ch3-1-q8',
      point: ['第3章 矩阵的初等变换与线性方程组', '初等变换与矩阵的秩'],
      type: 'calc',
      score: 4,
      q: String.raw`从矩阵 $\boldsymbol{A}$ 中划去一行得到矩阵 $\boldsymbol{B}$，问 $\boldsymbol{A},\boldsymbol{B}$ 的秩的关系怎样？`,
      ans: String.raw`$B$的每行都来自$A$，故$R(B)\le R(A)$。把删去的一行添回去，若它可由保留的行表示，秩不变。否则增加1。因此$R(A)-1\le R(B)\le R(A)$。例如删去零行时达到上界，删去单位阵的一行时达到下界。`,
      exp: String.raw`从两个方向看同一步操作。删掉一行会不会增加独立方向？把它补回去，最多能多出几个独立方向？`,
      rubric: [
        {text: String.raw`给出秩的上下界`, score: 2},
        {text: String.raw`分别说明不能增加和最多减少1的原因`, score: 2}
      ]
    },
    {
      id: 'ch3-1-q9',
      point: ['第3章 矩阵的初等变换与线性方程组', '初等变换与矩阵的秩'],
      type: 'calc',
      score: 5,
      q: String.raw`求作一个秩是 4 的方阵，它的两个行向量是
$$(1,0,1,0,0),(1,-1,0,0,0).$$`,
      ans: String.raw`取$A=\begin{pmatrix}1&0&1&0&0\\1&-1&0&0&0\\0&0&0&1&0\\0&0&0&0&1\\0&0&0&0&0\end{pmatrix}$。前两行不成比例，第三、四行分别在原来全为0的第4、5列出现主元，因此前四行独立。末行全零，秩恰为4。`,
      exp: String.raw`行向量有五个分量，所以需要五行。已给的两行只占前三个坐标，第四、第五个坐标可以各提供一个新方向。`,
      rubric: [
        {text: String.raw`构造五阶方阵且保留两个指定行向量`, score: 2},
        {text: String.raw`说明有四个独立行且第五行不增加秩`, score: 3}
      ]
    },
    {
      id: 'ch3-1-q10',
      point: ['第3章 矩阵的初等变换与线性方程组', '初等变换与矩阵的秩'],
      type: 'calc',
      score: 9,
      q: String.raw`求下列矩阵的秩：
$$(1)\ \begin{pmatrix} 3 & 1 & 0 & 2 \\ 1 & -1 & 2 & -1 \\ 1 & 3 & -4 & 4 \end{pmatrix};\qquad (2)\ \begin{pmatrix} 3 & 2 & -1 & -3 & -1 \\ 2 & -1 & 3 & 1 & -3 \\ 7 & 0 & 5 & -1 & -8 \end{pmatrix};$$
$$(3)\ \begin{pmatrix} 2 & 1 & 8 & 3 & 7 \\ 2 & -3 & 0 & 7 & -5 \\ 3 & -2 & 5 & 8 & 0 \\ 1 & 0 & 3 & 2 & 0 \end{pmatrix}.$$`,
      ans: String.raw`(1)$R_3=R_1-2R_2$，前两行不成比例，所以秩为2。
(2)$R_3-R_1-2R_2=(0,0,0,0,-1)$。前两行在头两列的行列式为$-7$，因此第三行留下的最后一项恰好提供第三个主元，秩为3。
(3)有$8R_3=5R_1+7R_2$，故秩不超过3。取第1、2、4行与第1、2、5列得到$\begin{vmatrix}2&1&7\\2&-3&-5\\1&0&0\end{vmatrix}=16\ne0$，故秩至少为3。综上为3。`,
      exp: String.raw`证明秩等于某个数，要同时知道它不能更小、也不能更大。可以分别用一个非零子式和一条行关系来说明。第二问特别留意最后一列。`,
      rubric: [
        {text: String.raw`第一问找到两个独立方向并说明第三行冗余`, score: 2},
        {text: String.raw`第二问从末列得到第三个主元`, score: 3},
        {text: String.raw`第三问同时确定秩的上界和下界`, score: 4}
      ]
    },
    {
      id: 'ch3-1-q11',
      point: ['第3章 矩阵的初等变换与线性方程组', '初等变换与矩阵的秩'],
      type: 'calc',
      score: 6,
      q: String.raw`设 $\boldsymbol{A},\boldsymbol{B}$ 都是 $m\times n$ 矩阵，证明 $A\sim B$ 的充要条件是 $R(\boldsymbol{A})=R(\boldsymbol{B})$.`,
      ans: String.raw`若$A\sim B$，二者相差若干可逆的初等行、列变换，这些变换保持秩，故$R(A)=R(B)$。
反过来，设共同的秩为$r$。先行消元找出$r$个主元，再用列变换把主元列移到前面并消去剩余列。两个同型矩阵都可化为$\begin{pmatrix}E_r&O\\O&O\end{pmatrix}$。把$B$的变换反过来接在$A$的变换后，就能从$A$得到$B$，故等价。`,
      exp: String.raw`两个矩阵之间的具体变换可能不好找。把它们分别化到最简单的形式，只要中间结果相同，就可以把两条变换接起来。`,
      rubric: [
        {text: String.raw`用初等变换的可逆性说明必要性`, score: 2},
        {text: String.raw`说明同型同秩矩阵可化到同一标准形`, score: 2},
        {text: String.raw`反向连接变换得到充分性`, score: 2}
      ]
    },
    {
      id: 'ch3-1-q12',
      point: ['第3章 矩阵的初等变换与线性方程组', '初等变换与矩阵的秩'],
      type: 'calc',
      score: 8,
      q: String.raw`设 $\boldsymbol{A}=\begin{pmatrix} 1 & -2 & 3k \\ -1 & 2k & -3 \\ k & -2 & 3 \end{pmatrix}$，问 $k$ 为何值，可使
(1) $R(\boldsymbol{A})=1$；(2) $R(\boldsymbol{A})=2$；(3) $R(\boldsymbol{A})=3$.`,
      ans: String.raw`作$R_2\leftarrow R_2+R_1$，$R_3\leftarrow R_3-kR_1$。后两行都可提出$k-1$，沿第一列展开得
$$|A|=(k-1)^2\begin{vmatrix}2&3\\2&-3(k+1)\end{vmatrix}=-6(k-1)^2(k+2).$$
(1)$k=1$时三行都与第一行成比例，且第一行非零，秩为1。
(2)$k=-2$时行列式为0，但左上角二阶子式$2(k-1)=-6\ne0$，故秩为2。
(3)其余$k$使行列式非零，秩为3。`,
      exp: String.raw`先找出可能降秩的参数。行列式为0时再看左上角二阶子式，别把行列式根的重数直接当成降秩的数目。`,
      rubric: [
        {text: String.raw`正确分解行列式`, score: 3},
        {text: String.raw`在$k=1$时验证秩为1`, score: 2},
        {text: String.raw`在$k=-2$时给出非零二阶子式`, score: 2},
        {text: String.raw`列出满秩参数范围`, score: 1}
      ]
    },
    {
      id: 'ch3-1-q13',
      point: ['第3章 矩阵的初等变换与线性方程组', '线性方程组的解'],
      type: 'calc',
      score: 12,
      q: String.raw`求下列齐次线性方程组的通解。
$$(1)\ \begin{cases}x_1+x_2+2x_3-x_4=0\\2x_1+x_2+x_3-x_4=0\\2x_1+2x_2+x_3+2x_4=0\end{cases}$$
$$(2)\ \begin{cases}x_1+2x_2+x_3-x_4=0\\3x_1+6x_2-x_3-3x_4=0\\5x_1+10x_2+x_3-5x_4=0\end{cases}$$
$$(3)\ \begin{cases}2x_1+3x_2-x_3-7x_4=0\\3x_1+x_2+2x_3-7x_4=0\\4x_1+x_2-3x_3+6x_4=0\\x_1-2x_2+5x_3-5x_4=0\end{cases}$$
$$(4)\ \begin{cases}3x_1+4x_2-5x_3+7x_4=0\\2x_1-3x_2+3x_3-2x_4=0\\4x_1+11x_2-13x_3+16x_4=0\\7x_1-2x_2+x_3+3x_4=0.\end{cases}$$`,
      ans: String.raw`以下$s,t$均可任取实数。
(1)第二式减第一式得$x_1=x_3$，第三式减第一式的2倍得$3x_3=4x_4$。令$x_4=3t$，回代第一式得$x_2=-9t$。故$x=t(4,-9,4,3)^T$。
(2)第二式减第一式的3倍得$-4x_3=0$，第三式也只给出这一条件。剩$x_1=-2x_2+x_4$，所以$x=s(-2,1,0,0)^T+t(1,0,0,1)^T$。
(3)用第四式消去前两式中的$x_1$，得到$7x_2-11x_3+3x_4=0$与$7x_2-13x_3+8x_4=0$。相减得$2x_3=5x_4$。取$x_4=2t$，回代得$x_3=5t,x_2=7t,x_1=-t$，也满足第三式。故$x=t(-1,7,5,2)^T$。
(4)第三式是第一式的2倍减第二式，第四式是第一式加第二式的2倍。只用前两式消元，得$17x_1=3x_3-13x_4$、$17x_2=19x_3-20x_4$。令$x_3=17s,x_4=17t$，故$x=s(3,19,17,0)^T+t(-13,-20,0,17)^T$。`,
      exp: String.raw`先数主元，再选自由变量。遇到分数时可以把一个自由变量设成分母的倍数，让基础解系的分量全是整数。`,
      rubric: [
        {text: String.raw`第一问得到一维解空间`, score: 3},
        {text: String.raw`第二问找出两个自由变量及对应向量`, score: 3},
        {text: String.raw`第三问消元并验证得到一个独立方向`, score: 3},
        {text: String.raw`第四问给出两个独立解和全部线性组合`, score: 3}
      ]
    },
    {
      id: 'ch3-1-q14',
      point: ['第3章 矩阵的初等变换与线性方程组', '线性方程组的解'],
      type: 'calc',
      score: 12,
      q: String.raw`求解下列非齐次线性方程组：
$$(1)\ \begin{cases} 4x_1+2x_2-\ \ x_3=2, \\ 3x_1-\ \ x_2+2x_3=10, \\ 11x_1+3x_2\ \ \ \ \ \ \ =8; \end{cases}\qquad (2)\ \begin{cases} 2x+3y+\ \ z=\ \ 4, \\ \ \ x-2y+4z=-5, \\ 3x+8y-2z=13, \\ 4x-\ \ y+9z=-6; \end{cases}$$
$$(3)\ \begin{cases} 2x+y-z+w=1, \\ 4x+2y-2z+w=2, \\ 2x+y-z-w=1; \end{cases}\qquad (4)\ \begin{cases} 2x+y-z+w=1, \\ 3x-2y+z-3w=4, \\ \ \ x+4y-3z+5w=-2. \end{cases}$$`,
      ans: String.raw`(1)第一式的2倍加第二式，左边为$11x_1+3x_2$，右边却为$2\times2+10=14$，与第三式的8矛盾，无解。
(2)第三式为前两式的$2R_1-R_2$，第四式为$R_1+2R_2$，可删去。前两式消去$x$得$7y-7z=14$，所以$y=2+z$，$x=-1-2z$。故$(x,y,z)^T=(-1,2,0)^T+t(-2,1,1)^T$。
(3)首末两式相减得$2w=0$。此时三式化为同一个条件$2x+y-z=1$，取$x=s,z=t$，通解为$(s,1-2s+t,t,0)^T$。
(4)第三式等于第一式的2倍减第二式。由前两式分别消去$y,x$得$7x=6+z+w$，$7y=-5+5z-9w$。故通解为$\left((6+s+t)/7,(-5+5s-9t)/7,s,t\right)^T$。各问的自由参数均为任意实数。`,
      exp: String.raw`先看能不能把前两式拼成后面的式子。若左端能拼出来，右端就必须按同样的系数相加，不能只看系数矩阵。`,
      rubric: [
        {text: String.raw`第一问找出矛盾的常数项`, score: 2},
        {text: String.raw`第二问求出特解与齐次方向`, score: 3},
        {text: String.raw`第三问确定$w$并保留两个自由变量`, score: 3},
        {text: String.raw`第四问正确确定两个自由变量及通解`, score: 4}
      ]
    },
    {
      id: 'ch3-1-q15',
      point: ['第3章 矩阵的初等变换与线性方程组', '线性方程组的解'],
      type: 'calc',
      score: 5,
      q: String.raw`写出一个以
$$\boldsymbol{x}=c_1\begin{pmatrix} 2 \\ -3 \\ 1 \\ 0 \end{pmatrix}+c_2\begin{pmatrix} -2 \\ 4 \\ 0 \\ 1 \end{pmatrix}$$
为通解的齐次线性方程组.`,
      ans: String.raw`逐项读出$x_1=2c_1-2c_2$，$x_2=-3c_1+4c_2$，$x_3=c_1$，$x_4=c_2$。把末两式代到前两式，得到
$$\begin{cases}x_1-2x_3+2x_4=0,\\x_2+3x_3-4x_4=0.\end{cases}$$
$x_3,x_4$可以任取，前两个分量随之唯一确定，因而得到的恰是题给的全部解。`,
      exp: String.raw`观察两个基础解向量的末两行，它们正好组成一个单位阵，可以直接把参数换成两个未知量。`,
      rubric: [
        {text: String.raw`消去参数写出两条正确的齐次方程`, score: 3},
        {text: String.raw`证明没有引入额外的解`, score: 2}
      ]
    },
    {
      id: 'ch3-1-q16',
      point: ['第3章 矩阵的初等变换与线性方程组', '线性方程组的解'],
      type: 'calc',
      score: 10,
      q: String.raw`设有线性方程组
$$\begin{pmatrix} 1 & \lambda-1 & -2 \\ 0 & \lambda-2 & \lambda+1 \\ 0 & 0 & 2\lambda+1 \end{pmatrix}\begin{pmatrix} x_1 \\ x_2 \\ x_3 \end{pmatrix}=\begin{pmatrix} 1 \\ 3 \\ 5 \end{pmatrix},$$
问 $\lambda$ 为何值时 (1) 有唯一解；(2) 无解；(3) 有无穷多解？并在有无穷多解时求其通解.`,
      ans: String.raw`对角元是$1,\lambda-2,2\lambda+1$。都非零时能从下往上唯一回代，所以$\lambda\ne2,-1/2$时有唯一解。
当$\lambda=-1/2$，第三行成为$0=5$，无解。
当$\lambda=2$，第三行给$x_3=1$，第二行变成$3x_3=3$，不再限制$x_2$。第一行给$x_1+x_2=3$，故有无穷多解$x=(3-t,t,1)^T$，$t\in\mathbb R$。`,
      exp: String.raw`已经是上三角方程组，先从最后一行看起。某个对角元变为0时，代回原行，区分矛盾和恒等式。`,
      rubric: [
        {text: String.raw`给出可唯一回代的参数范围`, score: 3},
        {text: String.raw`指出无解时的矛盾行`, score: 3},
        {text: String.raw`说明何时出现自由变量`, score: 2},
        {text: String.raw`写出全部解`, score: 2}
      ]
    },
    {
      id: 'ch3-1-q17',
      point: ['第3章 矩阵的初等变换与线性方程组', '线性方程组的解'],
      type: 'calc',
      score: 10,
      q: String.raw`$\lambda$ 取何值时，非齐次线性方程组
$$\begin{cases} \lambda x_1+\ \ x_2+\ \ x_3=1, \\ \ \ x_1+\lambda x_2+\ \ x_3=\lambda, \\ \ \ x_1+\ \ x_2+\lambda x_3=\lambda^2 \end{cases}$$
(1) 有唯一解；(2) 无解；(3) 有无穷多解？并在有无穷多解时求其通解.`,
      ans: String.raw`把后两行加到第一行，首行三个数都为$\lambda+2$。提出后，第二、三列分别减第一列，得到行列式$(\lambda+2)(\lambda-1)^2$。故$\lambda\notin\{-2,1\}$时有唯一解。
当$\lambda=-2$，三式相加左边为0，右边为$1-2+4=3$，无解。
当$\lambda=1$，三式都是$x_1+x_2+x_3=1$。故有无穷多解$x=(1-s-t,s,t)^T$，$s,t\in\mathbb R$。`,
      exp: String.raw`每一列的和都相同，行列式容易分解。对特殊参数，分别比较三行是否相同、三行相加是否矛盾。`,
      rubric: [
        {text: String.raw`分解系数行列式`, score: 3},
        {text: String.raw`给出唯一解的范围`, score: 2},
        {text: String.raw`证明$\lambda=-2$导致矛盾`, score: 2},
        {text: String.raw`写出$\lambda=1$时的通解`, score: 3}
      ]
    },
    {
      id: 'ch3-1-q18',
      point: ['第3章 矩阵的初等变换与线性方程组', '线性方程组的解'],
      type: 'calc',
      score: 8,
      q: String.raw`非齐次线性方程组
$$\begin{cases} -2x_1+\ \ x_2+\ \ x_3=-2, \\ \ \ x_1-2x_2+\ \ x_3=\lambda, \\ \ \ x_1+\ \ x_2-2x_3=\lambda^2 \end{cases}$$
当 $\lambda$ 取何值时有解？并求出它的通解.`,
      ans: String.raw`三式左边相加为零，故$-2+\lambda+\lambda^2=(\lambda-1)(\lambda+2)=0$。只有$\lambda=1,-2$可能有解。此时第三式是前两式之和的相反数，前两式中$x_1,x_2$的系数行列式为3，因此任取$x_3=t$都能求解。
将前两式写成$2x_1-x_2=2+t$，$x_1-2x_2=\lambda-t$，消元得$x_1=t+(4-\lambda)/3$、$x_2=t+(2-2\lambda)/3$。
$\lambda=1$时$x=(1+t,t,t)^T$。$\lambda=-2$时$x=(2+t,2+t,t)^T$。两式中$t\in\mathbb R$。`,
      exp: String.raw`把三式相加，每个未知量的系数都会消掉。这个条件只筛出了候选参数，还需确认剩下两式能解。`,
      rubric: [
        {text: String.raw`由相加得到两个参数值并确认可解`, score: 3},
        {text: String.raw`求出$\lambda=1$时的通解`, score: 2},
        {text: String.raw`求出$\lambda=-2$时的通解`, score: 3}
      ]
    },
    {
      id: 'ch3-1-q19',
      point: ['第3章 矩阵的初等变换与线性方程组', '线性方程组的解'],
      type: 'calc',
      score: 10,
      q: String.raw`设
$$\begin{cases} (2-\lambda)x_1\quad\ \ +2x_2\quad\ \ -2x_3=1, \\ \quad\ \ 2x_1+(5-\lambda)x_2-4x_3=2, \\ -2x_1\quad\ \ -4x_2+(5-\lambda)x_3=-(\lambda+1), \end{cases}$$
问 $\lambda$ 为何值时，此方程组有唯一解、无解或有无穷多解？并在有无穷多解时求其通解.`,
      ans: String.raw`记系数矩阵为$M$。做$R_2-2R_1$、$R_3+2R_1$后，后两行分别变为$(1-\lambda)(-2,1,0)$和$(1-\lambda)(2,0,1)$。提取两份$1-\lambda$后，首行用下两行消去后两项，左上角为$10-\lambda$。故$|M|=(1-\lambda)^2(10-\lambda)$。
$\lambda\notin\{1,10\}$时有唯一解。
$\lambda=1$时后两式连同右端都是第一式的倍数，剩$x_1+2x_2-2x_3=1$，通解为$(1-2s+2t,s,t)^T$，$s,t\in\mathbb R$。
$\lambda=10$时把第一式加上第二式的2倍，再减去第三式的2倍，左端为0，右端却为$1+4+22=27$，所以无解。`,
      exp: String.raw`先试$\lambda=1$，会发现三行全是第一行的倍数。保留这些倍数关系，用第二行减第一行的2倍，第三行加第一行的2倍，能同时提出两个因子。`,
      rubric: [
        {text: String.raw`分解行列式并得到两个特殊值`, score: 3},
        {text: String.raw`列出唯一解的范围`, score: 1},
        {text: String.raw`在$\lambda=10$时找出矛盾`, score: 2},
        {text: String.raw`在$\lambda=1$时写出含两个参数的通解`, score: 4}
      ]
    },
    {
      id: 'ch3-1-q20',
      point: ['第3章 矩阵的初等变换与线性方程组', '初等变换与矩阵的秩'],
      type: 'calc',
      score: 6,
      q: String.raw`证明 $R(\boldsymbol{A})=1$ 的充分必要条件是存在非零列向量 $\boldsymbol{a}$ 和非零行向量 $\boldsymbol{b}^{\mathrm{T}}$，使 $\boldsymbol{A}=\boldsymbol{ab}^{\mathrm{T}}$.`,
      ans: String.raw`若$R(A)=1$，选$A$的一列非零向量$a$。任一列都形如$b_ja$，于是$A=(b_1a,\ldots,b_na)=a(b_1,\ldots,b_n)=ab^T$。被选那列的系数为1，故$b\ne0$。
反过来，若$A=ab^T$且$a,b$均非零，所有列都是$a$的倍数，故秩至多为1。又有某个$b_j\ne0$，所以第$j$列非零，秩恰为1。`,
      exp: String.raw`秩为1时，挑一列非零向量作参照。其他列和它是什么关系？把这些倍数横着排起来，就能看到乘积的两个因子。`,
      rubric: [
        {text: String.raw`选非零列并把各列系数排成非零行向量`, score: 3},
        {text: String.raw`由外积的列结构证明秩既不大于1也不为0`, score: 3}
      ]
    },
    {
      id: 'ch3-1-q21',
      point: ['第3章 矩阵的初等变换与线性方程组', '线性方程组的解'],
      type: 'calc',
      score: 5,
      q: String.raw`设 $\boldsymbol{A}$ 为列满秩矩阵，$\boldsymbol{AB}=\boldsymbol{C}$，证明方程 $\boldsymbol{Bx}=\boldsymbol{0}$ 与 $\boldsymbol{Cx}=\boldsymbol{0}$ 同解.`,
      ans: String.raw`若$Bx=0$，则$Cx=A(Bx)=0$。
若$Cx=0$，设$y=Bx$，有$Ay=0$。$A$的列线性无关，只有把全部系数取0才可能组合出零向量，所以$y=0$，即$Bx=0$。两边的解集互相包含，故同解。`,
      exp: String.raw`从$Bx=0$推出$Cx=0$很直接。反过来时，先把$Bx$看成一个新的未知向量，列满秩条件就能用上。`,
      rubric: [
        {text: String.raw`用列满秩证明$Ay=0$只有零解`, score: 2},
        {text: String.raw`完成解集的双向包含`, score: 3}
      ]
    },
    {
      id: 'ch3-1-q22',
      point: ['第3章 矩阵的初等变换与线性方程组', '初等变换与矩阵的秩'],
      type: 'calc',
      score: 5,
      q: String.raw`设 $\boldsymbol{A}$ 为 $m\times n$ 矩阵，证明方程 $\boldsymbol{AX}=\boldsymbol{E}_m$ 有解的充分必要条件是 $R(\boldsymbol{A})=m$.`,
      ans: String.raw`写$X=(x_1,\ldots,x_m)$，则$AX=E_m$等价于每个$Ax_j=e_j$都可解。
若可解，$A$的列空间包含一整组标准基，因而是$\mathbb R^m$，所以$R(A)=m$。反过来若$R(A)=m$，每个$e_j$都在列空间中。逐个选取表示系数$x_j$，并排为$X$，便满足$AX=E_m$。`,
      exp: String.raw`把$X$看作若干列。右侧的每一列都是单位坐标向量，问这些列能不能同时得到，相当于问$A$的列空间有多大。`,
      rubric: [
        {text: String.raw`按列转成$m$个向量方程`, score: 2},
        {text: String.raw`从可解性推出行满秩`, score: 2},
        {text: String.raw`由行满秩构造所需的$X$`, score: 1}
      ]
    }
  ]
};
