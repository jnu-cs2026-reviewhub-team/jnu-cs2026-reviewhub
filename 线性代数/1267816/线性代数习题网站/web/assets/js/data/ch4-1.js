/* 线性代数第4章 习题四 向量组的线性相关性（38题）。 */
export default {
  id: 'ch4-1',
  name: '习题四 向量组的线性相关性',
  questions: [
    {
      id: 'ch4-1-q1',
      point: ['第4章 向量组的线性相关性', '向量组的线性相关性'],
      type: 'calc',
      score: 8,
      q: String.raw`已知向量组
$$\boldsymbol{A}:\boldsymbol{a}_1=\begin{pmatrix} 0 \\ 1 \\ 2 \\ 3 \end{pmatrix},\ \boldsymbol{a}_2=\begin{pmatrix} 3 \\ 0 \\ 1 \\ 2 \end{pmatrix},\ \boldsymbol{a}_3=\begin{pmatrix} 2 \\ 3 \\ 0 \\ 1 \end{pmatrix};$$
$$\boldsymbol{B}:\boldsymbol{b}_1=\begin{pmatrix} 2 \\ 1 \\ 1 \\ 2 \end{pmatrix},\ \boldsymbol{b}_2=\begin{pmatrix} 0 \\ -2 \\ 1 \\ 1 \end{pmatrix},\ \boldsymbol{b}_3=\begin{pmatrix} 4 \\ 4 \\ 1 \\ 3 \end{pmatrix},$$
证明向量组 $\boldsymbol{B}$ 能由向量组 $\boldsymbol{A}$ 线性表示，但向量组 $\boldsymbol{A}$ 不能由向量组 $\boldsymbol{B}$ 线性表示.`,
      ans: String.raw`把两组向量按列排成矩阵$A,B$。在$(A\mid B)$上做行变换，最后一行全为零，前三行化为
$$\left(\begin{array}{ccc|ccc}1&0&0&1/4&1/4&1/4\\0&1&0&1/2&1/2&1/2\\0&0&1&1/4&-3/4&5/4\end{array}\right).$$
右边每一列就是对应的表示系数。例如$b_1=(a_1+2a_2+a_3)/4$，另两列给出$b_2=b_1-a_3$、$b_3=b_1+a_3$。所以$B$组可由$A$组表示。
反过来，$b_2+b_3=2b_1$，三个向量至多张成二维空间。$A$有三个主元，张成三维空间，不可能整个落在其中。`,
      exp: String.raw`如果把三个$b_i$都当作右端项，做一次消元就能同时回答三个“能否表示”。反方向只需比较两边张成空间的维数。`,
      rubric: [
        {text: String.raw`三个向量都能用原组表示，系数或秩判据正确`, score: 4},
        {text: String.raw`证明两组秩不同`, score: 2},
        {text: String.raw`解释为什么反向表示不成立`, score: 2}
      ]
    },
    {
      id: 'ch4-1-q2',
      point: ['第4章 向量组的线性相关性', '向量组的线性相关性'],
      type: 'calc',
      score: 8,
      q: String.raw`已知向量组
$$\boldsymbol{A}:\boldsymbol{a}_1=\begin{pmatrix} 0 \\ 1 \\ 1 \end{pmatrix},\ \boldsymbol{a}_2=\begin{pmatrix} 1 \\ 1 \\ 0 \end{pmatrix};$$
$$\boldsymbol{B}:\boldsymbol{b}_1=\begin{pmatrix} -1 \\ 0 \\ 1 \end{pmatrix},\ \boldsymbol{b}_2=\begin{pmatrix} 1 \\ 2 \\ 1 \end{pmatrix},\ \boldsymbol{b}_3=\begin{pmatrix} 3 \\ 2 \\ -1 \end{pmatrix},$$
证明向量组 $\boldsymbol{A}$ 与向量组 $\boldsymbol{B}$ 等价.`,
      ans: String.raw`$sa_1+ta_2=(t,s+t,s)^{\mathrm T}$，所以$b_1=a_1-a_2$，$b_2=a_1+a_2$，$b_3=-a_1+3a_2$。
只用前两式相加、相减，就能反解出$a_1=(b_1+b_2)/2$、$a_2=(b_2-b_1)/2$。两组可以互相表示，向量个数不同也可以等价。`,
      exp: String.raw`先比较第一、第三个分量。它们恰好能直接读出$a_2$和$a_1$的系数，再用中间分量检验。`,
      rubric: [
        {text: String.raw`写出或证明三个向量在第一组张成的空间内`, score: 4},
        {text: String.raw`反向表示两个向量，或证明两组同秩且空间相同`, score: 4}
      ]
    },
    {
      id: 'ch4-1-q3',
      point: ['第4章 向量组的线性相关性', '向量组的线性相关性'],
      type: 'calc',
      score: 10,
      q: String.raw`判定下列向量组是线性相关还是线性无关：
$$(1)\ \begin{pmatrix} -1 \\ 3 \\ 1 \end{pmatrix},\ \begin{pmatrix} 2 \\ 1 \\ 0 \end{pmatrix},\ \begin{pmatrix} 1 \\ 4 \\ 1 \end{pmatrix};\qquad (2)\ \begin{pmatrix} 2 \\ 3 \\ 0 \end{pmatrix},\ \begin{pmatrix} -1 \\ 4 \\ 0 \end{pmatrix},\ \begin{pmatrix} 0 \\ 0 \\ 2 \end{pmatrix}.$$`,
      ans: String.raw`(1) 第三列等于前两列之和，故线性相关。
(2) 按末行展开，行列式为$2[2\cdot4-(-1)\cdot3]=22\ne0$，故三个向量线性无关。`,
      exp: String.raw`先看是否有一列恰好是另两列之和。第二组的第三个分量能把一个向量单独分离出来。`,
      rubric: [
        {text: String.raw`第(1)小题正确`, score: 5},
        {text: String.raw`第(2)小题正确`, score: 5}
      ]
    },
    {
      id: 'ch4-1-q4',
      point: ['第4章 向量组的线性相关性', '向量组的线性相关性'],
      type: 'calc',
      score: 8,
      q: String.raw`问 $a$ 取什么值时下列向量组线性相关？
$$\boldsymbol{a}_1=\begin{pmatrix} a \\ 1 \\ 1 \end{pmatrix},\ \boldsymbol{a}_2=\begin{pmatrix} 1 \\ a \\ -1 \end{pmatrix},\ \boldsymbol{a}_3=\begin{pmatrix} 1 \\ -1 \\ a \end{pmatrix}.$$`,
      ans: String.raw`三个三维向量相关，当且仅当列行列式为零。按第一行展开得
$$a(a^2-1)-(a+1)-(a+1)=(a+1)^2(a-2).$$
故$a=-1$或$a=2$。重根也只算一个取值。`,
      exp: String.raw`参数同时出现在对角线上，直接展开只会得到一个三次式。先试$a=-1$，看看后两列有什么关系，再因式分解。`,
      rubric: [
        {text: String.raw`把相关性转化为行列式为零`, score: 2},
        {text: String.raw`展开并分解出线性因子`, score: 4},
        {text: String.raw`写全两个取值`, score: 2}
      ]
    },
    {
      id: 'ch4-1-q5',
      point: ['第4章 向量组的线性相关性', '向量组的线性相关性'],
      type: 'calc',
      score: 10,
      q: String.raw`设矩阵 $\boldsymbol{A}=\boldsymbol{aa}^{\mathrm{T}}+\boldsymbol{bb}^{\mathrm{T}}$，这里 $\boldsymbol{a},\boldsymbol{b}$ 为 $n$ 维列向量. 证明 (1) $R(\boldsymbol{A})\leqslant2$；(2) 当 $\boldsymbol{a},\boldsymbol{b}$ 线性相关时，$R(\boldsymbol{A})\leqslant1$.`,
      ans: String.raw`矩阵$A$的第$j$列为$a_j a+b_j b$，其中$a_j,b_j$是向量的第$j$个分量。全部列都在$a,b$张成的空间中。
(1) 两个向量至多张成二维空间，所以$R(A)\le2$。
(2) 若$a,b$相关，这个空间至多一维，所以$R(A)\le1$。两者都为零时秩就是零，也包含在内。`,
      exp: String.raw`把$aa^{\mathrm T}$按列看。它的第$j$列是哪个向量的倍数？对两个矩阵的和也这样看。`,
      rubric: [
        {text: String.raw`第(1)小题正确`, score: 5},
        {text: String.raw`第(2)小题正确`, score: 5}
      ]
    },
    {
      id: 'ch4-1-q6',
      point: ['第4章 向量组的线性相关性', '向量组的线性相关性'],
      type: 'calc',
      score: 8,
      q: String.raw`设 $\boldsymbol{a}_1,\boldsymbol{a}_2$ 线性无关，$\boldsymbol{a}_1+\boldsymbol{b},\boldsymbol{a}_2+\boldsymbol{b}$ 线性相关，求向量 $\boldsymbol{b}$ 用 $\boldsymbol{a}_1,\boldsymbol{a}_2$ 线性表示的表示式.`,
      ans: String.raw`存在不全为零的$s,t$使$s(a_1+b)+t(a_2+b)=0$。若$s+t=0$，则$sa_1+ta_2=0$，与$a_1,a_2$无关矛盾。故可以除以$s+t$，得
$$b=-\frac{s}{s+t}a_1-\frac{t}{s+t}a_2.$$
两个系数之和只能是$-1$。等价地，$b=ka_1-(1+k)a_2$，$k$任意。代回后两向量分别为$(1+k)(a_1-a_2)$和$k(a_1-a_2)$，确实相关。`,
      exp: String.raw`把相关关系展开后，要把$b$单独留在等号一边。先想想它的系数如果恰好为零，会和什么条件矛盾。`,
      rubric: [
        {text: String.raw`列出非平凡相关关系`, score: 3},
        {text: String.raw`说明系数之和不为零`, score: 2},
        {text: String.raw`得到表示式并说明系数限制`, score: 3}
      ]
    },
    {
      id: 'ch4-1-q7',
      point: ['第4章 向量组的线性相关性', '向量组的线性相关性'],
      type: 'calc',
      score: 8,
      q: String.raw`设 $\boldsymbol{a}_1,\boldsymbol{a}_2$ 线性相关，$\boldsymbol{b}_1,\boldsymbol{b}_2$ 也线性相关，问 $\boldsymbol{a}_1+\boldsymbol{b}_1,\boldsymbol{a}_2+\boldsymbol{b}_2$ 是否一定线性相关？试举例说明之.`,
      ans: String.raw`不一定。设$e_1,e_2$是平面上的两个单位坐标向量。取$(a_1,a_2)=(e_1,0)$、$(b_1,b_2)=(0,e_2)$。两组都含零向量，但相加得到$(e_1,e_2)$，线性无关。`,
      exp: String.raw`让两组各带一个零向量，且让零出现在不同位置。这样既保证各组相关，又能自由选择相加的结果。`,
      rubric: [
        {text: String.raw`构造两组分别相关的向量`, score: 4},
        {text: String.raw`说明对应的和线性无关`, score: 4}
      ]
    },
    {
      id: 'ch4-1-q8',
      point: ['第4章 向量组的线性相关性', '向量组的线性相关性'],
      type: 'calc',
      score: 10,
      q: String.raw`举例说明下列各命题是错误的：
(1) 若向量组 $\boldsymbol{a}_1,\boldsymbol{a}_2,\cdots,\boldsymbol{a}_m$ 线性相关，则 $\boldsymbol{a}_1$ 可由 $\boldsymbol{a}_2,\cdots,\boldsymbol{a}_m$ 线性表示.
(2) 若有不全为零的数 $\lambda_1,\lambda_2,\cdots,\lambda_m$ 使
$$\lambda_1\boldsymbol{a}_1+\lambda_2\boldsymbol{a}_2+\cdots+\lambda_m\boldsymbol{a}_m+\lambda_1\boldsymbol{b}_1+\lambda_2\boldsymbol{b}_2+\cdots+\lambda_m\boldsymbol{b}_m=\boldsymbol{0}$$
成立，则 $\boldsymbol{a}_1,\boldsymbol{a}_2,\cdots,\boldsymbol{a}_m$ 线性相关，$\boldsymbol{b}_1,\boldsymbol{b}_2,\cdots,\boldsymbol{b}_m$ 亦线性相关.
(3) 若只有当 $\lambda_1,\cdots,\lambda_m$ 全为零时，等式
$$\lambda_1\boldsymbol{a}_1+\cdots+\lambda_m\boldsymbol{a}_m+\lambda_1\boldsymbol{b}_1+\cdots+\lambda_m\boldsymbol{b}_m=\boldsymbol{0}$$
才能成立，则 $\boldsymbol{a}_1,\cdots,\boldsymbol{a}_m$ 线性无关，$\boldsymbol{b}_1,\cdots,\boldsymbol{b}_m$ 亦线性无关.
(4) 若 $\boldsymbol{a}_1,\cdots,\boldsymbol{a}_m$ 线性相关，$\boldsymbol{b}_1,\cdots,\boldsymbol{b}_m$ 亦线性相关，则有不全为零的数 $\lambda_1,\cdots,\lambda_m$，使
$$\lambda_1\boldsymbol{a}_1+\cdots+\lambda_m\boldsymbol{a}_m=\boldsymbol{0},\quad \lambda_1\boldsymbol{b}_1+\cdots+\lambda_m\boldsymbol{b}_m=\boldsymbol{0}$$
同时成立.`,
      ans: String.raw`取平面的单位坐标向量$e_1,e_2$，下面都令$m=2$。
(1) $(e_1,0)$相关，但零向量的倍数不可能等于$e_1$。
(2) 取$A=(e_1,e_2)$，$B=(-e_1,-e_2)$。对应和全为零，取系数$(1,0)$就满足等式，但两组各自都无关。
(3) 取$A=(e_1,0)$、$B=(0,e_2)$。对应和无关，只能取全零系数，但两组各自都相关。
(4) 仍用(3)的两组。第一组组合为零要求$\lambda_1=0$，第二组要求$\lambda_2=0$，没有共同的非零系数组。`,
      exp: String.raw`把中间两问的长式合并成$\sum_i\lambda_i(a_i+b_i)=0$。它约束的是和向量组。最后一问则要求两组共用同一套系数。`,
      rubric: [
        {text: String.raw`第(1)小题正确`, score: 3},
        {text: String.raw`第(2)小题正确`, score: 3},
        {text: String.raw`第(3)小题正确`, score: 2},
        {text: String.raw`第(4)小题正确`, score: 2}
      ]
    },
    {
      id: 'ch4-1-q9',
      point: ['第4章 向量组的线性相关性', '向量组的线性相关性'],
      type: 'calc',
      score: 8,
      q: String.raw`设 $\boldsymbol{b}_1=\boldsymbol{a}_1+\boldsymbol{a}_2,\boldsymbol{b}_2=\boldsymbol{a}_2+\boldsymbol{a}_3,\boldsymbol{b}_3=\boldsymbol{a}_3+\boldsymbol{a}_4,\boldsymbol{b}_4=\boldsymbol{a}_4+\boldsymbol{a}_1$，证明向量组 $\boldsymbol{b}_1,\boldsymbol{b}_2,\boldsymbol{b}_3,\boldsymbol{b}_4$ 线性相关.`,
      ans: String.raw`$b_1+b_3$与$b_2+b_4$都等于$a_1+a_2+a_3+a_4$。相减得$b_1-b_2+b_3-b_4=0$。系数$(1,-1,1,-1)$不全为零，故相关。`,
      exp: String.raw`每个$a_i$恰好出现两次。试着给相邻的$b_i$配上相反的符号，让每个$a_i$都被抵消。`,
      rubric: [
        {text: String.raw`找到能消去所有原向量的组合`, score: 5},
        {text: String.raw`说明系数不全为零并得出结论`, score: 3}
      ]
    },
    {
      id: 'ch4-1-q10',
      point: ['第4章 向量组的线性相关性', '向量组的线性相关性'],
      type: 'calc',
      score: 8,
      q: String.raw`设 $\boldsymbol{b}_1=\boldsymbol{a}_1,\boldsymbol{b}_2=\boldsymbol{a}_1+\boldsymbol{a}_2,\cdots,\boldsymbol{b}_r=\boldsymbol{a}_1+\boldsymbol{a}_2+\cdots+\boldsymbol{a}_r$，且向量组 $\boldsymbol{a}_1,\boldsymbol{a}_2,\cdots,\boldsymbol{a}_r$ 线性无关，证明向量组 $\boldsymbol{b}_1,\boldsymbol{b}_2,\cdots,\boldsymbol{b}_r$ 线性无关.`,
      ans: String.raw`设$\sum_{i=1}^r k_i b_i=0$。展开成$a_i$的线性组合，$a_j$的系数是$k_j+\cdots+k_r$。原向量组无关，所有这些和都为零。先得$k_r=0$，接着由$k_{r-1}+k_r=0$得$k_{r-1}=0$，依次得到所有$k_i=0$。故新向量组无关。`,
      exp: String.raw`最后一个$a_r$只在$b_r$里出现。先锁定它的系数，再往前退一项。`,
      rubric: [
        {text: String.raw`列出原向量的系数或对应三角矩阵`, score: 4},
        {text: String.raw`证明只存在全零系数`, score: 4}
      ]
    },
    {
      id: 'ch4-1-q11',
      point: ['第4章 向量组的线性相关性', '向量组的线性相关性'],
      type: 'calc',
      score: 10,
      q: String.raw`设向量组 $\boldsymbol{a}_1,\boldsymbol{a}_2,\boldsymbol{a}_3$ 线性无关，判断向量组 $\boldsymbol{b}_1,\boldsymbol{b}_2,\boldsymbol{b}_3$ 的线性相关性：
(1) $\boldsymbol{b}_1=\boldsymbol{a}_1+\boldsymbol{a}_2,\boldsymbol{b}_2=2\boldsymbol{a}_2+3\boldsymbol{a}_3,\boldsymbol{b}_3=5\boldsymbol{a}_1+3\boldsymbol{a}_2$；
(2) $\boldsymbol{b}_1=\boldsymbol{a}_1+2\boldsymbol{a}_2+3\boldsymbol{a}_3,\boldsymbol{b}_2=2\boldsymbol{a}_1+2\boldsymbol{a}_2+4\boldsymbol{a}_3,\boldsymbol{b}_3=3\boldsymbol{a}_1+\boldsymbol{a}_2+3\boldsymbol{a}_3$；
(3) $\boldsymbol{b}_1=\boldsymbol{a}_1-\boldsymbol{a}_2,\boldsymbol{b}_2=2\boldsymbol{a}_2+\boldsymbol{a}_3,\boldsymbol{b}_3=\boldsymbol{a}_1+\boldsymbol{a}_2+\boldsymbol{a}_3$.`,
      ans: String.raw`以$a_1,a_2,a_3$为基，线性组合等于零当且仅当各坐标都为零。
(1) 系数行列式$\begin{vmatrix}1&0&5\\1&2&3\\0&3&0\end{vmatrix}=6$，无关。
(2) 系数行列式$\begin{vmatrix}1&2&3\\2&2&1\\3&4&3\end{vmatrix}=2$，无关。
(3) $b_1+b_2=b_3$，相关。`,
      exp: String.raw`原向量组无关，可以把它看成坐标系。只要检查三个$b_i$的系数列；若能直接看出相加关系，连行列式也不用算。`,
      rubric: [
        {text: String.raw`第(1)小题正确`, score: 4},
        {text: String.raw`第(2)小题正确`, score: 3},
        {text: String.raw`第(3)小题正确`, score: 3}
      ]
    },
    {
      id: 'ch4-1-q12',
      point: ['第4章 向量组的线性相关性', '向量组的线性相关性'],
      type: 'calc',
      score: 8,
      q: String.raw`设向量组 $B:\boldsymbol{b}_1,\boldsymbol{b}_2,\cdots,\boldsymbol{b}_r$ 能由向量组 $A:\boldsymbol{a}_1,\boldsymbol{a}_2,\cdots,\boldsymbol{a}_s$ 线性表示为
$$(\boldsymbol{b}_1,\boldsymbol{b}_2,\cdots,\boldsymbol{b}_r)=(\boldsymbol{a}_1,\boldsymbol{a}_2,\cdots,\boldsymbol{a}_s)\boldsymbol{K},$$
其中 $\boldsymbol{K}$ 为 $s\times r$ 矩阵，且 $A$ 组线性无关. 证明 $B$ 组线性无关的充要条件是矩阵 $\boldsymbol{K}$ 的秩 $R(\boldsymbol{K})=r$.`,
      ans: String.raw`由$A$的列无关，$Ay=0$当且仅当$y=0$。令$y=Kx$，则
$$Bx=0\iff A(Kx)=0\iff Kx=0.$$
所以$B$的列无关当且仅当$Kx=0$只有零解。$K$有$r$列，等价于$R(K)=r$。`,
      exp: String.raw`$B$的列是否无关，取决于$Bx=0$有没有非零解。把$AKx$中整个$Kx$暂时看成一个向量。`,
      rubric: [
        {text: String.raw`说明原矩阵的零空间只有零向量`, score: 3},
        {text: String.raw`证明两个齐次方程组同解`, score: 3},
        {text: String.raw`用列满秩完成充要性`, score: 2}
      ]
    },
    {
      id: 'ch4-1-q13',
      point: ['第4章 向量组的线性相关性', '向量组的秩与最大无关组'],
      type: 'calc',
      score: 10,
      q: String.raw`求下列向量组的秩，并求一个最大无关组：
$$(1)\ \boldsymbol{a}_1=\begin{pmatrix} 1 \\ 2 \\ -1 \\ 4 \end{pmatrix},\ \boldsymbol{a}_2=\begin{pmatrix} 9 \\ 100 \\ 10 \\ 4 \end{pmatrix},\ \boldsymbol{a}_3=\begin{pmatrix} -2 \\ -4 \\ 2 \\ -8 \end{pmatrix};$$
$$(2)\ \boldsymbol{a}_1=\begin{pmatrix} 1 \\ 2 \\ 1 \\ 3 \end{pmatrix},\ \boldsymbol{a}_2=\begin{pmatrix} 4 \\ -1 \\ -5 \\ -6 \end{pmatrix},\ \boldsymbol{a}_3=\begin{pmatrix} 1 \\ -3 \\ -4 \\ -7 \end{pmatrix}.$$`,
      ans: String.raw`(1) $a_3=-2a_1$，而$a_1,a_2$前两个分量构成的二阶行列式为$100-18=82$。秩为2，取$a_1,a_2$。
(2) 前两列的前两行行列式为$-9$。用前两行解$sa_1+ta_2=a_3$得$s=-11/9,t=5/9$，代入后两行也满足。所以秩为2，仍可取$a_1,a_2$。`,
      exp: String.raw`只需找出一组无关的列，再把其余列表示出来。先看有没有整倍数关系，没有再做消元。`,
      rubric: [
        {text: String.raw`第(1)小题正确`, score: 5},
        {text: String.raw`第(2)小题正确`, score: 5}
      ]
    },
    {
      id: 'ch4-1-q14',
      point: ['第4章 向量组的线性相关性', '向量组的秩与最大无关组'],
      type: 'calc',
      score: 10,
      q: String.raw`利用初等行变换求下列矩阵的列向量组的一个最大无关组，并把其余列向量用最大无关组线性表示：
$$(1)\ \begin{pmatrix} 25 & 31 & 17 & 43 \\ 75 & 94 & 53 & 132 \\ 75 & 94 & 54 & 134 \\ 25 & 32 & 20 & 48 \end{pmatrix};\qquad (2)\ \begin{pmatrix} 1 & 1 & 2 & 2 & 1 \\ 0 & 2 & 1 & 5 & -1 \\ 2 & 0 & 3 & -1 & 3 \\ 1 & 1 & 0 & 4 & -1 \end{pmatrix}.$$`,
      ans: String.raw`用$a_i$表示原矩阵的第$i$列。
(1) 从第二、三行分别减去第一行的3倍，第四行减第一行。再用新第二行消去下方第二列，得到两个相同的行$(0,0,1,2)$。消去重复行并向上消元，非零行是
$$\begin{pmatrix}1&0&0&8/5\\0&1&0&-1\\0&0&1&2\end{pmatrix}.$$
取$a_1,a_2,a_3$，有$a_4=\frac85a_1-a_2+2a_3$。
(2) 第三行减第一行的2倍后恰好是第二行的相反数。第四行减第一行得$(0,0,-2,2,-2)$。用它消去前两行第三列，再消第二列，非零行是
$$\begin{pmatrix}1&0&0&1&0\\0&1&0&3&-1\\0&0&1&-1&1\end{pmatrix}.$$
仍取$a_1,a_2,a_3$，有$a_4=a_1+3a_2-a_3$，$a_5=-a_2+a_3$。`,
      exp: String.raw`初等行变换相当于给每一列左乘同一个可逆矩阵，列之间的组合系数不变。化简后读系数，选最大无关组要回到原矩阵取列。`,
      rubric: [
        {text: String.raw`第(1)小题正确`, score: 5},
        {text: String.raw`第(2)小题正确`, score: 5}
      ]
    },
    {
      id: 'ch4-1-q15',
      point: ['第4章 向量组的线性相关性', '向量组的线性相关性'],
      type: 'calc',
      score: 8,
      q: String.raw`设向量组
$$\boldsymbol{a}_1=\begin{pmatrix} a \\ 3 \\ 1 \end{pmatrix},\ \boldsymbol{a}_2=\begin{pmatrix} 2 \\ b \\ 3 \end{pmatrix},\ \boldsymbol{a}_3=\begin{pmatrix} 1 \\ 2 \\ 1 \end{pmatrix},\ \boldsymbol{a}_4=\begin{pmatrix} 2 \\ 3 \\ 1 \end{pmatrix}$$
的秩为 2，求 $a,b$.`,
      ans: String.raw`$a_3=(1,2,1)^T$和$a_4=(2,3,1)^T$无关，且都满足$y=x+z$，所以它们恰好张成这个过原点的平面。秩为2等价于$a_1,a_2$也在这个平面内。代入得$3=a+1$、$b=2+3$，所以$a=2,b=5$。`,
      exp: String.raw`先固定不含参数的$a_3,a_4$。它们不成比例，已经占满两个独立方向。另两列要满足什么限制？`,
      rubric: [
        {text: String.raw`找到两个固定的独立列`, score: 3},
        {text: String.raw`写出另外两列落在同一平面内的条件`, score: 3},
        {text: String.raw`求出两个参数`, score: 2}
      ]
    },
    {
      id: 'ch4-1-q16',
      point: ['第4章 向量组的线性相关性', '向量组的秩与最大无关组'],
      type: 'calc',
      score: 8,
      q: String.raw`设向量组 $A:\boldsymbol{a}_1,\boldsymbol{a}_2$；$B:\boldsymbol{a}_1,\boldsymbol{a}_2,\boldsymbol{a}_3$；$C:\boldsymbol{a}_1,\boldsymbol{a}_2,\boldsymbol{a}_4$ 的秩为 $R_A=R_B=2$，
$R_C=3$，求向量组 $D:\boldsymbol{a}_1,\boldsymbol{a}_2,2\boldsymbol{a}_3-3\boldsymbol{a}_4$ 的秩.`,
      ans: String.raw`设$W$为$a_1,a_2$张成的空间。由三个已知秩，$\dim W=2$，$a_3\in W$而$a_4\notin W$。如果$2a_3-3a_4\in W$，相减再除以3就会得到$a_4\in W$，矛盾。所以新向量带来一个独立方向，秩为3。`,
      exp: String.raw`加进$a_3$没有增加秩，加进$a_4$却增加了。把这两种现象翻译成“在不在同一个平面里”。`,
      rubric: [
        {text: String.raw`判断第三、四个向量各自能否由前两个表示`, score: 4},
        {text: String.raw`论证新列仍增加一个独立方向`, score: 4}
      ]
    },
    {
      id: 'ch4-1-q17',
      point: ['第4章 向量组的线性相关性', '向量组的秩与最大无关组'],
      type: 'calc',
      score: 8,
      q: String.raw`设有 $n$ 维向量组 $A:\boldsymbol{a}_1,\boldsymbol{a}_2,\cdots,\boldsymbol{a}_n$，证明它们线性无关的充分必要条件是：任一 $n$ 维向量都可由它们线性表示.`,
      ans: String.raw`记$A=(a_1,\ldots,a_n)$。列无关等价于$R(A)=n$，也就是列空间维数等于整个空间的维数。于是列空间就是$\mathbb R^n$，恰好表示每个$n$维向量都能由这些列表示。上述每一步都可逆。`,
      exp: String.raw`这里两个$n$都起作用。把向量排成列后得到方阵，分别想想齐次方程和任意右端项的非齐次方程。`,
      rubric: [
        {text: String.raw`把线性无关转化为列满秩`, score: 4},
        {text: String.raw`利用方阵说明张成全空间与满秩等价`, score: 4}
      ]
    },
    {
      id: 'ch4-1-q18',
      point: ['第4章 向量组的线性相关性', '向量组的秩与最大无关组'],
      type: 'calc',
      score: 8,
      q: String.raw`设向量组 $\boldsymbol{a}_1,\boldsymbol{a}_2,\cdots,\boldsymbol{a}_m$ 线性相关，且 $\boldsymbol{a}_1\neq\boldsymbol{0}$，证明存在某个向量 $\boldsymbol{a}_k$（$2\leqslant k\leqslant m$），使 $\boldsymbol{a}_k$ 能由 $\boldsymbol{a}_1,\boldsymbol{a}_2,\cdots,\boldsymbol{a}_{k-1}$ 线性表示.`,
      ans: String.raw`设$\sum_{i=1}^m c_i a_i=0$且系数不全为零，取最大的满足$c_k\ne0$的下标$k$。若$k=1$便有$c_1a_1=0$，与$a_1\ne0$矛盾。故$k\ge2$，移项得$a_k=-\sum_{i<k}(c_i/c_k)a_i$。`,
      exp: String.raw`需要的表示只能用前面的向量。找一个非平凡关系，从最后一个非零系数处截断，后面的项就不会出现。`,
      rubric: [
        {text: String.raw`在非平凡关系中确定末个非零系数`, score: 4},
        {text: String.raw`排除首项并给出表示`, score: 4}
      ]
    },
    {
      id: 'ch4-1-q19',
      point: ['第4章 向量组的线性相关性', '向量组的秩与最大无关组'],
      type: 'calc',
      score: 8,
      q: String.raw`设$n\ge2$，$\beta_i$为$a_1,\ldots,a_n$中除$a_i$外所有向量之和。证明这两组向量等价。`,
      ans: String.raw`记$S=\sum_i a_i$。由$\beta_i=S-a_i$知新组可由原组表示。将$n$式相加，每个$a_i$被计算$n-1$次，故$\sum_i\beta_i=(n-1)S$。反解得$a_i=\frac1{n-1}\sum_j\beta_j-\beta_i$，反向也成立。`,
      exp: String.raw`每个$\beta_i$都比总和少一个$a_i$。只要能用各$\beta_i$找回总和，就能找回每个缺项。`,
      rubric: [
        {text: String.raw`写出新组与总和的关系`, score: 3},
        {text: String.raw`正确计算每项被计入的次数`, score: 3},
        {text: String.raw`反解并说明等价`, score: 2}
      ]
    },
    {
      id: 'ch4-1-q20',
      point: ['第4章 向量组的线性相关性', '向量组的秩与最大无关组'],
      type: 'calc',
      score: 10,
      q: String.raw`已知 3 阶矩阵 $\boldsymbol{A}$ 与 3 维列向量 $\boldsymbol{x}$ 满足 $\boldsymbol{A}^3\boldsymbol{x}=3\boldsymbol{Ax}-\boldsymbol{A}^2\boldsymbol{x}$，且向量组 $\boldsymbol{x},\boldsymbol{Ax},\boldsymbol{A}^2\boldsymbol{x}$ 线性无关.
(1) 记 $\boldsymbol{y}=\boldsymbol{Ax},\boldsymbol{z}=\boldsymbol{Ay},\boldsymbol{P}=(\boldsymbol{x},\boldsymbol{y},\boldsymbol{z})$，求 3 阶矩阵 $\boldsymbol{B}$，使 $\boldsymbol{AP}=\boldsymbol{PB}$；(2) 求 $|\boldsymbol{A}|$.`,
      ans: String.raw`(1) $Ax=y$、$Ay=z$、$Az=A^3x=3y-z$，故
$$AP=(y,z,3y-z)=P\begin{pmatrix}0&0&0\\1&0&3\\0&1&-1\end{pmatrix}.$$
右端的系数矩阵就是$B$。三列无关使$P$可逆，故$B$唯一。
(2) $|A||P|=|P||B|$且$|P|\ne0$，所以$|A|=|B|=0$，因为$B$第一行全零。`,
      exp: String.raw`矩阵乘法可以逐列看。$AP$的每一列，用基$x,y,z$表示后，系数就排在$B$的对应列中。`,
      rubric: [
        {text: String.raw`第(1)小题正确`, score: 5},
        {text: String.raw`第(2)小题正确`, score: 5}
      ]
    },
    {
      id: 'ch4-1-q21',
      point: ['第4章 向量组的线性相关性', '线性方程组解的结构'],
      type: 'calc',
      score: 10,
      q: String.raw`求下列齐次线性方程组的基础解系：
$$(1)\ \begin{cases} x_1-8x_2+10x_3+2x_4=0, \\ 2x_1+4x_2+5x_3-\ \ x_4=0, \\ 3x_1+8x_2+6x_3-2x_4=0; \end{cases}\qquad (2)\ \begin{cases} 2x_1-3x_2-2x_3+\ \ x_4=0, \\ 3x_1+5x_2+4x_3-2x_4=0, \\ 8x_1+7x_2+6x_3-3x_4=0; \end{cases}$$
$$(3)\ nx_1+(n-1)x_2+\cdots+2x_{n-1}+x_n=0.$$`,
      ans: String.raw`(1) 用首式消去后两式的$x_1$，得到同一个条件$4x_2=3x_3+x_4$。代回得$x_1=-4x_3$。让$x_2,x_3$分别取$(1,0),(0,1)$，得$(0,1,0,4)^T,(-4,0,1,-3)^T$。
(2) 第二式加第一式的2倍，第三式加第一式的3倍，都给出$x_2=7x_1$。因此$x_4=19x_1+2x_3$。取$x_1,x_3$为自由变量，得$(1,7,0,19)^T,(0,0,1,2)^T$。
(3) 每次只让前$n-1$个分量中的一个取1，其余取0，再由方程确定末分量。记$e_i$为单位坐标向量，得到$e_i-(n+1-i)e_n$，$1\le i<n$。前$n-1$个分量保证它们无关，且任意解都由这些分量确定。`,
      exp: String.raw`自由变量可以自己选。留意哪几个未知数的系数是$1$或$-1$，把它们解出来往往能省去分数。最后核对向量个数是否等于未知数个数减秩。`,
      rubric: [
        {text: String.raw`第(1)小题正确`, score: 4},
        {text: String.raw`第(2)小题正确`, score: 3},
        {text: String.raw`第(3)小题正确`, score: 3}
      ]
    },
    {
      id: 'ch4-1-q22',
      point: ['第4章 向量组的线性相关性', '线性方程组解的结构'],
      type: 'calc',
      score: 8,
      q: String.raw`设 $\boldsymbol{A}=\begin{pmatrix} 2 & -2 & 1 & 3 \\ 9 & -5 & 2 & 8 \end{pmatrix}$，求一个 $4\times2$ 矩阵 $\boldsymbol{B}$，使 $\boldsymbol{AB}=\boldsymbol{O}$，且 $R(\boldsymbol{B})=2$.`,
      ans: String.raw`写成$B=(b_1,b_2)$，目标就是找$Ax=0$的两个无关解。两式消去$x_3$得$x_2=5x_1+2x_4$，代回得$x_3=8x_1+x_4$。令$(x_1,x_4)$依次取$(1,0),(0,1)$，得到
$$B=\begin{pmatrix}1&0\\5&2\\8&1\\0&1\end{pmatrix}.$$
两列都满足方程，第一、四行组成单位阵，故秩为2。`,
      exp: String.raw`把$B$拆成两列看，乘积为零限制每一列，秩为2限制两列之间的关系。`,
      rubric: [
        {text: String.raw`把矩阵条件改写成两个齐次方程`, score: 3},
        {text: String.raw`求出两列解向量`, score: 3},
        {text: String.raw`验证列向量无关`, score: 2}
      ]
    },
    {
      id: 'ch4-1-q23',
      point: ['第4章 向量组的线性相关性', '线性方程组解的结构'],
      type: 'calc',
      score: 8,
      q: String.raw`求一个齐次线性方程组，使它的基础解系为
$$\boldsymbol{\xi}_1=(0,1,2,3)^{\mathrm{T}},\quad \boldsymbol{\xi}_2=(3,2,1,0)^{\mathrm{T}}.$$`,
      ans: String.raw`两个给定向量的分量都是等差数列。于是可以直接取相邻三项的二阶差为零：
$$\begin{cases}x_1-2x_2+x_3=0,\\x_2-2x_3+x_4=0.\end{cases}$$
两行系数不成比例，解空间维数为$4-2=2$。给定的两向量都满足方程且线性无关，故恰好构成基础解系。只验证它们是解，还不能排除有其他独立方向。`,
      exp: String.raw`已知两个解向量，要倒过来找系数。每一行系数都要同时垂直于这两个向量。为什么找两条独立的约束就够了？`,
      rubric: [
        {text: String.raw`构造两条独立的齐次约束`, score: 3},
        {text: String.raw`验证给定向量都是解且无关`, score: 2},
        {text: String.raw`用维数说明已得到全部解`, score: 3}
      ]
    },
    {
      id: 'ch4-1-q24',
      point: ['第4章 向量组的线性相关性', '线性方程组解的结构'],
      type: 'calc',
      score: 10,
      q: String.raw`设四元齐次线性方程组
$$\mathrm{I}:\begin{cases} x_1+x_2=0, \\ x_2-x_4=0; \end{cases}\qquad \mathrm{II}:\begin{cases} x_1-x_2+x_3=0, \\ x_2-x_3+x_4=0, \end{cases}$$
求 (1) 方程组 $\mathrm{I}$ 与 $\mathrm{II}$ 的基础解系；(2) $\mathrm{I}$ 与 $\mathrm{II}$ 的公共解.`,
      ans: String.raw`(1) 同取$x_2=s,x_3=t$。第一组给出$(-s,s,t,s)^T$，可取基$(-1,1,0,1)^T,(0,0,1,0)^T$。第二组给出$(s-t,s,t,t-s)^T$，可取基$(1,1,0,-1)^T,(-1,0,1,1)^T$。
(2) 把第一组通解代入第二组，两式都要求$t=2s$。公共解为$s(-1,1,2,1)^T$，$s\in\mathbb R$。`,
      exp: String.raw`先用两个参数写出第一组的通解，再代进第二组。公共解是两个解空间的交，不是把两套基拼起来。`,
      rubric: [
        {text: String.raw`第(1)小题正确`, score: 5},
        {text: String.raw`第(2)小题正确`, score: 5}
      ]
    },
    {
      id: 'ch4-1-q25',
      point: ['第4章 向量组的线性相关性', '向量组的秩与最大无关组'],
      type: 'calc',
      score: 8,
      q: String.raw`设 $n$ 阶矩阵 $\boldsymbol{A}$ 满足 $\boldsymbol{A}^2=\boldsymbol{A},\boldsymbol{E}$ 为 $n$ 阶单位矩阵，证明
$$R(\boldsymbol{A})+R(\boldsymbol{A}-\boldsymbol{E})=n.$$`,
      ans: String.raw`若$y=Ax$，则$(A-E)y=A^2x-Ax=0$。反过来，若$(A-E)y=0$，就有$y=Ay$，因此$y$属于$A$的列空间。
这两个空间相等，所以$R(A)=\dim\ker(A-E)=n-R(A-E)$。`,
      exp: String.raw`看到“两个秩相加等于$n$”，可以把其中一个换成零空间的维数。试着证明$A$的列空间正好是$A-E$的零空间。`,
      rubric: [
        {text: String.raw`证明列空间包含于相应零空间`, score: 4},
        {text: String.raw`证明反向包含`, score: 2},
        {text: String.raw`用秩与零空间维数相加得出结论`, score: 2}
      ]
    },
    {
      id: 'ch4-1-q26',
      point: ['第4章 向量组的线性相关性', '向量组的秩与最大无关组'],
      type: 'calc',
      score: 8,
      q: String.raw`设 $\boldsymbol{A}$ 为 $n$ 阶（$n\geqslant2$）矩阵，$\boldsymbol{A}^*$ 为 $\boldsymbol{A}$ 的伴随矩阵，证明
$$R(\boldsymbol{A}^*)=\begin{cases} n, & \text{当 }R(\boldsymbol{A})=n, \\ 1, & \text{当 }R(\boldsymbol{A})=n-1, \\ 0, & \text{当 }R(\boldsymbol{A})\leqslant n-2. \end{cases}$$`,
      ans: String.raw`满秩时$A^*=|A|A^{-1}$可逆，故秩为$n$。
若$R(A)=n-1$，至少一个$n-1$阶子式非零，故$A^*\ne O$。又$AA^*=|A|E=O$，所以$A^*$的列全在$A$的一维零空间内，秩恰为1。
若$R(A)\le n-2$，所有$n-1$阶子式都为零，故$A^*=O$，秩为0。`,
      exp: String.raw`伴随矩阵的元素来自$n-1$阶子式。秩恰好为$n-1$时，先用子式排除零矩阵，再用$AA^*$限制每列能落在哪个空间。`,
      rubric: [
        {text: String.raw`用逆矩阵处理满秩情形`, score: 2},
        {text: String.raw`在秩差一时分别证明上下界`, score: 4},
        {text: String.raw`用子式全为零处理最后一类`, score: 2}
      ]
    },
    {
      id: 'ch4-1-q27',
      point: ['第4章 向量组的线性相关性', '线性方程组解的结构'],
      type: 'calc',
      score: 10,
      q: String.raw`求下列非齐次线性方程组的一个解及对应的齐次线性方程组的基础解系：
$$(1)\ \begin{cases} x_1+\ \ x_2\ \ \ \ \ \ \ \ \ \ \ \ =5, \\ 2x_1+\ \ x_2+\ \ x_3+2x_4=1, \\ 5x_1+3x_2+2x_3+2x_4=3; \end{cases}\qquad (2)\ \begin{cases} x_1-5x_2+2x_3-3x_4=11, \\ 5x_1+3x_2+6x_3-\ \ x_4=-1, \\ 2x_1+4x_2+2x_3+\ \ x_4=-6. \end{cases}$$`,
      ans: String.raw`(1) 用第一式消去$x_1$，再消$x_2$，得到$x_4=2$、$x_2=13+x_3$、$x_1=-8-x_3$。取$x_3=0$得特解$(-8,13,0,2)^T$，齐次部分取$(-1,1,1,0)^T$。
(2) 用首式消去$x_1$，后两式约为同一式$14x_2-2x_3+7x_4=-28$。故$x_2=-2+x_3/7-x_4/2$，$x_1=1-9x_3/7+x_4/2$。取$x_3=x_4=0$得特解$(1,-2,0,0)^T$。让参数分别增加7和2，可取齐次基础解系$(-9,1,7,0)^T,(1,-1,0,2)^T$。`,
      exp: String.raw`对增广矩阵只消一次元。通解中的常数向量是特解，各个独立参数前的向量就是齐次部分的基础解系。`,
      rubric: [
        {text: String.raw`第(1)小题正确`, score: 5},
        {text: String.raw`第(2)小题正确`, score: 5}
      ]
    },
    {
      id: 'ch4-1-q28',
      point: ['第4章 向量组的线性相关性', '线性方程组解的结构'],
      type: 'calc',
      score: 8,
      q: String.raw`设四元非齐次线性方程组的系数矩阵的秩为 3，已知 $\boldsymbol{\eta}_1,\boldsymbol{\eta}_2,\boldsymbol{\eta}_3$ 是它的三个解向量，且
$$\boldsymbol{\eta}_1=(2,3,4,5)^{\mathrm{T}},\quad \boldsymbol{\eta}_2+\boldsymbol{\eta}_3=(1,2,3,4)^{\mathrm{T}},$$
求该方程组的通解.`,
      ans: String.raw`设右端为$b$，则$A(\eta_2+\eta_3)=2b$。减去$2A\eta_1$得到零，故$\eta_2+\eta_3-2\eta_1=(-3,-4,-5,-6)^T$是非零齐次解。零空间只有$4-3=1$维，一个非零向量就够了。取它的相反数作方向，通解为
$$x=(2,3,4,5)^T+t(3,4,5,6)^T,\quad t\in\mathbb R.$$`,
      exp: String.raw`两个非齐次解相减才是齐次解。题目给的是两个解的和，先想想它们的平均值满足哪一个方程。`,
      rubric: [
        {text: String.raw`构造系数和为零的非零组合`, score: 3},
        {text: String.raw`说明一个方向足够`, score: 2},
        {text: String.raw`写出特解加任意倍方向的通解`, score: 3}
      ]
    },
    {
      id: 'ch4-1-q29',
      point: ['第4章 向量组的线性相关性', '线性方程组解的结构'],
      type: 'calc',
      score: 10,
      q: String.raw`设有向量组 $A:\boldsymbol{a}_1=\begin{pmatrix} \alpha \\ 2 \\ 10 \end{pmatrix},\ \boldsymbol{a}_2=\begin{pmatrix} -2 \\ 1 \\ 5 \end{pmatrix},\ \boldsymbol{a}_3=\begin{pmatrix} -1 \\ 1 \\ 4 \end{pmatrix}$ 及向量 $\boldsymbol{b}=\begin{pmatrix} 1 \\ \beta \\ -1 \end{pmatrix}$，
问 $\alpha,\beta$ 为何值时
(1) 向量 $\boldsymbol{b}$ 不能由向量组 $A$ 线性表示；
(2) 向量 $\boldsymbol{b}$ 能由向量组 $A$ 线性表示，且表示式惟一；
(3) 向量 $\boldsymbol{b}$ 能由向量组 $A$ 线性表示，且表示式不惟一，并求一般表示式.`,
      ans: String.raw`列矩阵$A$的行列式为$-\alpha-4$。若$\alpha\ne-4$，任意$\beta$都有唯一表示，对应(2)。
若$\alpha=-4$，则$a_1=2a_2$，$a_2,a_3$无关，故秩为2。此时第一行减3倍第二行再加第三行为零，右端必须满足$1-3\beta-1=0$。
(1) $\alpha=-4$且$\beta\ne0$时方程矛盾，不能表示。
(3) $\alpha=-4,\beta=0$时$b=-a_2+a_3$，再加任意倍的$a_1-2a_2=0$，得全部表示$b=ta_1-(2t+1)a_2+a_3$，$t\in\mathbb R$。`,
      exp: String.raw`把“能否表示”换成$Ax=b$有没有解。先用行列式挑出唯一需要讨论的参数值，再找那时三行之间的关系。`,
      rubric: [
        {text: String.raw`第(1)小题正确`, score: 4},
        {text: String.raw`第(2)小题正确`, score: 3},
        {text: String.raw`第(3)小题正确`, score: 3}
      ]
    },
    {
      id: 'ch4-1-q30',
      point: ['第4章 向量组的线性相关性', '线性方程组解的结构'],
      type: 'calc',
      score: 8,
      q: String.raw`设
$$\boldsymbol{a}=\begin{pmatrix} a_1 \\ a_2 \\ a_3 \end{pmatrix},\ \boldsymbol{b}=\begin{pmatrix} b_1 \\ b_2 \\ b_3 \end{pmatrix},\ \boldsymbol{c}=\begin{pmatrix} c_1 \\ c_2 \\ c_3 \end{pmatrix}\quad(a_i^2+b_i^2\neq0,i=1,2,3),$$
证明三直线
$$\begin{cases} l_1:a_1x+b_1y+c_1=0, \\ l_2:a_2x+b_2y+c_2=0, \\ l_3:a_3x+b_3y+c_3=0 \end{cases}$$
相交于一点的充分必要条件为向量组 $\boldsymbol{a},\boldsymbol{b}$ 线性无关，且向量组 $\boldsymbol{a},\boldsymbol{b},\boldsymbol{c}$ 线性相关.`,
      ans: String.raw`三条直线恰有一个公共点，等价于$(a,b)(x,y)^T=-c$有唯一解，即$R(a,b)=R(a,b,c)=2$。前一个秩为2表示$a,b$无关。已有这两个独立列后，加入$c$不增加秩，恰好表示$a,b,c$相关。反向用这两个条件也得到同一对秩，故充要。`,
      exp: String.raw`把交点的两个坐标当作未知数。“有交点”和“只有一个交点”分别对增广矩阵和系数矩阵提出什么要求？`,
      rubric: [
        {text: String.raw`把唯一交点写成唯一解的秩条件`, score: 3},
        {text: String.raw`将两个秩分别解释为相关性条件`, score: 3},
        {text: String.raw`说明反向成立`, score: 2}
      ]
    },
    {
      id: 'ch4-1-q31',
      point: ['第4章 向量组的线性相关性', '线性方程组解的结构'],
      type: 'calc',
      score: 8,
      q: String.raw`设矩阵 $\boldsymbol{A}=(\boldsymbol{a}_1,\boldsymbol{a}_2,\boldsymbol{a}_3,\boldsymbol{a}_4)$，其中 $\boldsymbol{a}_2,\boldsymbol{a}_3,\boldsymbol{a}_4$ 线性无关，$\boldsymbol{a}_1=2\boldsymbol{a}_2-\boldsymbol{a}_3$. 向量 $\boldsymbol{b}=\boldsymbol{a}_1+\boldsymbol{a}_2+\boldsymbol{a}_3+\boldsymbol{a}_4$，求方程 $\boldsymbol{Ax}=\boldsymbol{b}$ 的通解.`,
      ans: String.raw`由$b=a_1+a_2+a_3+a_4$，一个特解是$(1,1,1,1)^T$。由$a_1-2a_2+a_3=0$，得到齐次解$(1,-2,1,0)^T$。后三列无关且第一列可由它们表示，故$R(A)=3$，只有一个自由参数。通解为$x=(1,1,1,1)^T+t(1,-2,1,0)^T$。`,
      exp: String.raw`右端已经被写成四列的和，所以一个特解就在题面上。再把列之间的已知关系移到同一边。`,
      rubric: [
        {text: String.raw`找到一个特解`, score: 2},
        {text: String.raw`从列关系得到齐次解`, score: 3},
        {text: String.raw`根据秩写出全部解`, score: 3}
      ]
    },
    {
      id: 'ch4-1-q32',
      point: ['第4章 向量组的线性相关性', '线性方程组解的结构'],
      type: 'calc',
      score: 10,
      q: String.raw`设 $\boldsymbol{\eta}^*$ 是非齐次线性方程组 $\boldsymbol{Ax}=\boldsymbol{b}$ 的一个解，$\boldsymbol{\xi}_1,\boldsymbol{\xi}_2,\cdots,\boldsymbol{\xi}_{n-r}$ 是对应
的齐次线性方程组的一个基础解系，证明
(1) $\boldsymbol{\eta}^*,\boldsymbol{\xi}_1,\cdots,\boldsymbol{\xi}_{n-r}$ 线性无关；(2) $\boldsymbol{\eta}^*,\boldsymbol{\eta}^*+\boldsymbol{\xi}_1,\cdots,\boldsymbol{\eta}^*+\boldsymbol{\xi}_{n-r}$ 线性无关.`,
      ans: String.raw`(1) 若$c_0\eta^*+\sum_i c_i\xi_i=0$，左乘$A$得$c_0b=0$。非齐次意味着$b\ne0$，所以$c_0=0$。基础解系无关，余下系数也全为零。
(2) 将所给向量排成列，每个后续列都减去第一列，得到$(\eta^*,\xi_1,\ldots,\xi_{n-r})$。初等列变换不改变秩，由(1)知变换前也列满秩。`,
      exp: String.raw`在一个可能的线性关系上左乘$A$，会把所有齐次解一起消掉。第二问再想想怎样从每一列去掉相同的特解。`,
      rubric: [
        {text: String.raw`第(1)小题正确`, score: 5},
        {text: String.raw`第(2)小题正确`, score: 5}
      ]
    },
    {
      id: 'ch4-1-q33',
      point: ['第4章 向量组的线性相关性', '线性方程组解的结构'],
      type: 'calc',
      score: 8,
      q: String.raw`设 $\boldsymbol{\eta}_1,\cdots,\boldsymbol{\eta}_s$ 是非齐次线性方程组 $\boldsymbol{Ax}=\boldsymbol{b}$ 的 $s$ 个解，$k_1,\cdots,k_s$ 为实数，满足 $k_1+k_2+\cdots+k_s=1$. 证明 $\boldsymbol{x}=k_1\boldsymbol{\eta}_1+k_2\boldsymbol{\eta}_2+\cdots+k_s\boldsymbol{\eta}_s$ 也是它的解.`,
      ans: String.raw`利用矩阵乘法的线性性，$Ax=\sum_i k_i A\eta_i=(\sum_i k_i)b=b$，故$x$也是解。若只把两个解直接相加，右端会变成$2b$。`,
      exp: String.raw`左乘$A$后，每一项都会出现同一个$b$，这时就能看出系数和为什么必须是1。`,
      rubric: [
        {text: String.raw`将矩阵乘法分配到各项`, score: 4},
        {text: String.raw`利用系数和还原原方程右端`, score: 4}
      ]
    },
    {
      id: 'ch4-1-q34',
      point: ['第4章 向量组的线性相关性', '线性方程组解的结构'],
      type: 'calc',
      score: 8,
      q: String.raw`设非齐次线性方程组 $\boldsymbol{Ax}=\boldsymbol{b}$ 的系数矩阵的秩为 $r$，向量 $\boldsymbol{\eta}_1,\cdots,\boldsymbol{\eta}_{n-r+1}$ 是它的 $n-r+1$ 个线性无关的解（见 32 题之注）. 试证它的任一解可表示为
$$\boldsymbol{x}=k_1\boldsymbol{\eta}_1+k_2\boldsymbol{\eta}_2+\cdots+k_{n-r+1}\boldsymbol{\eta}_{n-r+1}\quad(\text{其中 }k_1+k_2+\cdots+k_{n-r+1}=1).$$`,
      ans: String.raw`记$m=n-r$。取$\eta_1$为起点，则$\eta_i-\eta_1$（$2\le i\le m+1$）都是齐次解。若它们的线性组合为零，展开后原解向量$\eta_i$的系数就是对应组合系数。原向量组无关，故这些系数全为零。
共有$m$个独立方向，正好构成基础解系。对任一解$x$，$x-\eta_1$是齐次解，于是
$$x=\eta_1+\sum_{i=2}^{m+1}t_i(\eta_i-\eta_1)=\Big(1-\sum_{i=2}^{m+1}t_i\Big)\eta_1+\sum_{i=2}^{m+1}t_i\eta_i.$$
右端系数之和为1。`,
      exp: String.raw`把其中一个解当作起点，其余解都减去它。这样能得到多少个方向？与齐次解空间维数比较。`,
      rubric: [
        {text: String.raw`构造齐次解向量`, score: 2},
        {text: String.raw`验证无关且数量等于零空间维数`, score: 3},
        {text: String.raw`表示任意解并整理系数和`, score: 3}
      ]
    },
    {
      id: 'ch4-1-q35',
      point: ['第4章 向量组的线性相关性', '向量空间'],
      type: 'calc',
      score: 8,
      q: String.raw`设 $V_1=\{\boldsymbol{x}=(x_1,x_2,\cdots,x_n)^{\mathrm{T}}\mid x_1,\cdots,x_n\in\mathbb{R}$ 满足 $x_1+\cdots+x_n=0\}$，
$$V_2=\{\boldsymbol{x}=(x_1,x_2,\cdots,x_n)^{\mathrm{T}}\mid x_1,\cdots,x_n\in\mathbb{R}\text{ 满足 }x_1+\cdots+x_n=1\},$$
问 $V_1,V_2$ 是不是向量空间？为什么？`,
      ans: String.raw`$V_1$是齐次方程$(1,\ldots,1)x=0$的解空间，含零向量，任意线性组合的分量和仍为零，故是向量空间。$V_2$不含零向量，且其中两个向量相加后分量和为2，不封闭。`,
      exp: String.raw`检验向量空间时先试零向量。通过这一关后，再检查加法和数乘是否让元素留在集合内。`,
      rubric: [
        {text: String.raw`说明第一组对线性组合封闭且非空`, score: 4},
        {text: String.raw`给出第二组不构成空间的理由`, score: 4}
      ]
    },
    {
      id: 'ch4-1-q36',
      point: ['第4章 向量组的线性相关性', '向量空间'],
      type: 'calc',
      score: 8,
      q: String.raw`由 $\boldsymbol{a}_1=(1,1,0,0)^{\mathrm{T}},\boldsymbol{a}_2=(1,0,1,1)^{\mathrm{T}}$ 所生成的向量空间记作 $L_1$，由 $\boldsymbol{b}_1=(2,-1,3,3)^{\mathrm{T}},\boldsymbol{b}_2=(0,1,-1,-1)^{\mathrm{T}}$ 所生成的向量空间记作 $L_2$，试证 $L_1=L_2$.`,
      ans: String.raw`直接比较分量得$b_1=-a_1+3a_2$、$b_2=a_1-a_2$，故$L_2\subseteq L_1$。相加得$a_2=(b_1+b_2)/2$，再由$a_1=b_2+a_2$知$L_1\subseteq L_2$，所以相等。`,
      exp: String.raw`先从第二和第三个分量读出$b_i$在$a_1,a_2$下的系数。要证明两个空间相等，还需要能反解回来。`,
      rubric: [
        {text: String.raw`得到一个方向的表示`, score: 4},
        {text: String.raw`反向表示或证明同维`, score: 4}
      ]
    },
    {
      id: 'ch4-1-q37',
      point: ['第4章 向量组的线性相关性', '向量空间'],
      type: 'calc',
      score: 8,
      q: String.raw`验证 $\boldsymbol{a}_1=(1,-1,0)^{\mathrm{T}},\boldsymbol{a}_2=(2,1,3)^{\mathrm{T}},\boldsymbol{a}_3=(3,1,2)^{\mathrm{T}}$ 为 $\mathbb{R}^3$ 的一个基，并把 $\boldsymbol{v}_1=(5,0,7)^{\mathrm{T}},\boldsymbol{v}_2=(-9,-8,-13)^{\mathrm{T}}$ 用这个基线性表示.`,
      ans: String.raw`以$a_i$为列组成$A$，按第一行展开得$|A|=-6\ne0$，三列是基。对$(A\mid v_1,v_2)$用第二行加第一行，再用第三行减新第二行，得
$$\left(\begin{array}{ccc|cc}1&2&3&5&-9\\0&3&4&5&-17\\0&0&-2&2&4\end{array}\right).$$
从下往上回代，得到$v_1=2a_1+3a_2-a_3$，$v_2=3a_1-3a_2-2a_3$。`,
      exp: String.raw`两个向量要求在同一组基下的坐标，可以并排作为两个右端项。前三列若能化成单位矩阵，基也同时验证好了。`,
      rubric: [
        {text: String.raw`验证三列无关`, score: 2},
        {text: String.raw`求对第一个向量的坐标`, score: 3},
        {text: String.raw`求对第二个向量的坐标`, score: 3}
      ]
    },
    {
      id: 'ch4-1-q38',
      point: ['第4章 向量组的线性相关性', '向量空间'],
      type: 'calc',
      score: 10,
      q: String.raw`已知 $\mathbb{R}^3$ 的两个基为
$$\boldsymbol{a}_1=\begin{pmatrix} 1 \\ 1 \\ 1 \end{pmatrix},\ \boldsymbol{a}_2=\begin{pmatrix} 1 \\ 0 \\ -1 \end{pmatrix},\ \boldsymbol{a}_3=\begin{pmatrix} 1 \\ 0 \\ 1 \end{pmatrix}\ \text{及}\ \boldsymbol{b}_1=\begin{pmatrix} 1 \\ 2 \\ 1 \end{pmatrix},\ \boldsymbol{b}_2=\begin{pmatrix} 2 \\ 3 \\ 4 \end{pmatrix},\ \boldsymbol{b}_3=\begin{pmatrix} 3 \\ 4 \\ 3 \end{pmatrix},$$
(1) 求由基 $\boldsymbol{a}_1,\boldsymbol{a}_2,\boldsymbol{a}_3$ 到基 $\boldsymbol{b}_1,\boldsymbol{b}_2,\boldsymbol{b}_3$ 的过渡矩阵 $\boldsymbol{P}$；(2) 设向量 $\boldsymbol{x}$ 在前一基中的坐标为 $(1,1,3)^{\mathrm{T}}$，求它在后一基中的坐标.`,
      ans: String.raw`(1) 记$A=(a_1,a_2,a_3)$、$B=(b_1,b_2,b_3)$。逐列比较可得$b_1=2a_1-a_3$，$b_2=3a_1-a_2$，$b_3=4a_1-a_3$，所以
$$P=A^{-1}B=\begin{pmatrix}2&3&4\\0&-1&0\\-1&0&-1\end{pmatrix}.$$
(2) 由$A(1,1,3)^T=By=APy$，解$Py=(1,1,3)^T$。第二行给出$y_2=-1$，第三行给出$y_1+y_3=-3$，代入第一行得$y_3=5$。新坐标是$(-8,-1,5)^T$。`,
      exp: String.raw`先写清方向：新基用旧基表示，所以$B=AP$。同一个向量换坐标时，别忘了基和坐标变换的方向相反。`,
      rubric: [
        {text: String.raw`第(1)小题正确`, score: 5},
        {text: String.raw`第(2)小题正确`, score: 5}
      ]
    }
  ]
};
