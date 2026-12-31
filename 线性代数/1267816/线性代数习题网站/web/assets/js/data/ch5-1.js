/* 线性代数第5章 习题五 相似矩阵及二次型。（34题）。 */
export default {
  id: 'ch5-1',
  name: '习题五 相似矩阵及二次型',
  questions: [
    {
      id: 'ch5-1-q1',
      point: ['第5章 相似矩阵及二次型', '内积与正交化'],
      type: 'calc',
      score: 8,
      q: String.raw`设 $\boldsymbol{a}=\begin{pmatrix} 1 \\ 0 \\ -2 \end{pmatrix},\ \boldsymbol{b}=\begin{pmatrix} -4 \\ 2 \\ 3 \end{pmatrix}$，$\boldsymbol{c}$ 与 $\boldsymbol{a}$ 正交，且 $\boldsymbol{b}=\lambda\boldsymbol{a}+\boldsymbol{c}$，求 $\lambda$ 和 $\boldsymbol{c}$.`,
      ans: String.raw`由$a^Tc=0$得$a^Tb=\lambda a^Ta$。左边是$-4-6=-10$，右边是$5\lambda$，所以$\lambda=-2$。
剩下的分量$c=b+2a=(-2,2,-1)^T$，验算$a^Tc=-2+2=0$。`,
      exp: String.raw`想把$c$从等式中消掉。题目给了$c\perp a$，所以只要两边和$a$作内积。`,
      rubric: [
        {text: String.raw`利用正交条件得到投影系数的方程`, score: 3},
        {text: String.raw`求出$\lambda=-2$`, score: 2},
        {text: String.raw`算出$c$的三个分量`, score: 3}
      ]
    },
    {
      id: 'ch5-1-q2',
      point: ['第5章 相似矩阵及二次型', '内积与正交化'],
      type: 'calc',
      score: 10,
      q: String.raw`试把下列向量组施密特正交化，然后再单位化：
$$(1)\ (\boldsymbol{a}_1,\boldsymbol{a}_2,\boldsymbol{a}_3)=\begin{pmatrix} 1 & 1 & 1 \\ 1 & 2 & 4 \\ 1 & 3 & 9 \end{pmatrix};\quad (2)\ (\boldsymbol{a}_1,\boldsymbol{a}_2,\boldsymbol{a}_3)=\begin{pmatrix} 1 & 1 & -1 \\ 0 & -1 & 1 \\ -1 & 0 & 1 \\ 1 & 1 & 0 \end{pmatrix}.$$`,
      ans: String.raw`把$a_i$在已得各方向$u$上的投影$\frac{u^Ta_i}{u^Tu}u$逐个减掉，最后再单位化。
(1)取$u_1=a_1$，$u_2=a_2-2u_1=(-1,0,1)^T$。第三列减去投影后为
$$a_3-\tfrac{14}3u_1-4u_2=\tfrac13(1,-2,1)^T.$$
取$u_3=(1,-2,1)^T$，三列依次除以$\sqrt3,\sqrt2,\sqrt6$。
(2)取$u_1=a_1$。$a_2^Tu_1=2$，故取$u_2=3a_2-2u_1=(1,-3,2,1)^T$。此时$a_3^Tu_1=a_3^Tu_2=-2$，所以
$$a_3+\tfrac23u_1+\tfrac2{15}u_2=\tfrac15(-1,3,3,4)^T.$$
取$u_3=(-1,3,3,4)^T$，三列依次除以$\sqrt3,\sqrt{15},\sqrt{35}$。`,
      exp: String.raw`第二列减去它在第一列上的投影。到第三列时要减掉两个投影，而且第二个方向要用刚得到的正交向量。中途把分母乘掉不改变方向。`,
      rubric: [
        {text: String.raw`第一组按顺序消去投影`, score: 3},
        {text: String.raw`第一组单位化`, score: 2},
        {text: String.raw`第二组得到三个正交方向`, score: 3},
        {text: String.raw`第二组单位化`, score: 2}
      ]
    },
    {
      id: 'ch5-1-q3',
      point: ['第5章 相似矩阵及二次型', '内积与正交化'],
      type: 'calc',
      score: 10,
      q: String.raw`下列矩阵是不是正交矩阵？并说明理由：
$$(1)\ \begin{pmatrix} 1 & -\dfrac{1}{2} & \dfrac{1}{3} \\ -\dfrac{1}{2} & 1 & \dfrac{1}{2} \\ \dfrac{1}{3} & \dfrac{1}{2} & -1 \end{pmatrix};\quad (2)\ \begin{pmatrix} \dfrac{1}{9} & -\dfrac{8}{9} & -\dfrac{4}{9} \\ -\dfrac{8}{9} & \dfrac{1}{9} & -\dfrac{4}{9} \\ -\dfrac{4}{9} & -\dfrac{4}{9} & \dfrac{7}{9} \end{pmatrix}.$$`,
      ans: String.raw`(1)第一列长度的平方为$1+\frac14+\frac19>1$，所以不正交。
(2)将三列乘9，得$(1,-8,-4)^T,(-8,1,-4)^T,(-4,-4,7)^T$。长度的平方都是81，两两内积分别是$-8-8+16$、$-4+32-28$、$32-4-28$，全为0。除回9就得到三列单位正交向量，故原矩阵正交。`,
      exp: String.raw`否定正交只需找一列长度不为1。要肯定正交，还须检查不同列之间的内积。第二个矩阵可先整体乘9。`,
      rubric: [
        {text: String.raw`找到第一个矩阵不正交的证据`, score: 4},
        {text: String.raw`验证第二个矩阵各列的长度`, score: 3},
        {text: String.raw`验证第二个矩阵各列相互正交`, score: 3}
      ]
    },
    {
      id: 'ch5-1-q4',
      point: ['第5章 相似矩阵及二次型', '内积与正交化'],
      type: 'calc',
      score: 10,
      q: String.raw`(1) 设 $\boldsymbol{x}$ 为 $n$ 维列向量，$\boldsymbol{x}^{\mathrm{T}}\boldsymbol{x}=1$，令 $H=E-2\boldsymbol{xx}^{\mathrm{T}}$，证明 $H$ 是对称的正交矩阵；(2) 设 $A,B$ 都是正交矩阵，证明 $AB$ 也是正交矩阵.`,
      ans: String.raw`(1)记$P=xx^T$。$P^T=P$，且$P^2=x(x^Tx)x^T=P$，因此$H^T=H$，$H^TH=(E-2P)^2=E-4P+4P^2=E$。从几何上看，$H$把沿$x$的分量反向，垂直于$x$的分量保留。
(2)$(AB)^T(AB)=B^T(A^TA)B=B^TB=E$。转置时顺序反过来，恰好能先消去中间的$A^TA$。`,
      exp: String.raw`算$H^2$时，把四个因子的中间两个先乘起来。算$(AB)^T(AB)$时，也让同一个矩阵和自己的转置相邻。`,
      rubric: [
        {text: String.raw`验证$H$对称`, score: 2},
        {text: String.raw`利用$x^Tx=1$得到$H^TH=E$`, score: 3},
        {text: String.raw`正确处理乘积的转置并证明$AB$正交`, score: 5}
      ]
    },
    {
      id: 'ch5-1-q5',
      point: ['第5章 相似矩阵及二次型', '内积与正交化'],
      type: 'calc',
      score: 8,
      q: String.raw`设 $\boldsymbol{a}_1,\boldsymbol{a}_2,\boldsymbol{a}_3$ 为两两正交的单位向量组，$\boldsymbol{b}_1=-\dfrac{1}{3}\boldsymbol{a}_1+\dfrac{2}{3}\boldsymbol{a}_2+\dfrac{2}{3}\boldsymbol{a}_3$，$\boldsymbol{b}_2=\dfrac{2}{3}\boldsymbol{a}_1+\dfrac{2}{3}\boldsymbol{a}_2-\dfrac{1}{3}\boldsymbol{a}_3$，$\boldsymbol{b}_3=-\dfrac{2}{3}\boldsymbol{a}_1+\dfrac{1}{3}\boldsymbol{a}_2-\dfrac{2}{3}\boldsymbol{a}_3$，证明 $\boldsymbol{b}_1,\boldsymbol{b}_2,\boldsymbol{b}_3$ 也是两两正交的单位向量组.`,
      ans: String.raw`把$a_i$排成列矩阵$U$，有$U^TU=E$。新向量组是$B=UC/3$，其中
$$C=\begin{pmatrix}-1&2&-2\\2&2&1\\2&-1&-2\end{pmatrix}.$$
$C$各列的长度平方都是9，内积依次为$-2+4-2$、$2+2-4$、$-4+2+2$，均为0。因此$B^TB=C^TU^TUC/9=C^TC/9=E$。`,
      exp: String.raw`原来的三个方向已经单位正交。想一想，计算两个线性组合的内积时，哪几项会留下来？`,
      rubric: [
        {text: String.raw`把新向量的内积转成系数的内积`, score: 2},
        {text: String.raw`验证三个长度都为1`, score: 3},
        {text: String.raw`验证三个不同的内积都为0`, score: 3}
      ]
    },
    {
      id: 'ch5-1-q6',
      point: ['第5章 相似矩阵及二次型', '特征值与特征向量'],
      type: 'calc',
      score: 10,
      q: String.raw`求下列矩阵的特征值和特征向量：
$$(1)\ \begin{pmatrix} 2 & -1 & 2 \\ 5 & -3 & 3 \\ -1 & 0 & -2 \end{pmatrix};\quad (2)\ \begin{pmatrix} 1 & 2 & 3 \\ 2 & 1 & 3 \\ 3 & 3 & 6 \end{pmatrix};\quad (3)\ \begin{pmatrix} 0 & 0 & 0 & 1 \\ 0 & 0 & 1 & 0 \\ 0 & 1 & 0 & 0 \\ 1 & 0 & 0 & 0 \end{pmatrix}.$$`,
      ans: String.raw`以下各空间里都要去掉零向量。
(1)按第二列展开得$\det(\lambda E-A)=(\lambda+1)^3$。解$(A+E)x=0$，末行给$x_3=-x_1$，首行给$x_2=x_1$。所以只有特征值$-1$，其特征向量为$t(1,1,-1)^T$，$t\ne0$。三重根只给出一个独立方向。
(2)前两列相减，得到特征值$-1$和向量$(1,-1,0)^T$。前两列之和等于第三列，得到特征值0和向量$(1,1,-1)^T$。剩下的特征值由迹算出为$8-(-1)-0=9$，代入得到向量$(1,1,2)^T$。各取所有非零倍数。
(3)$Ax$把$x$的分量倒序，做两次还原，所以$\lambda^2=1$。$\lambda=1$时为$(s,t,t,s)^T$，$\lambda=-1$时为$(s,t,-t,-s)^T$，每种都有两个独立方向。`,
      exp: String.raw`第一问留意重根能给出几个方向。第二问交换前两个坐标后矩阵不变，可试一个前两项相反的向量。第三个矩阵的作用是把四个坐标倒过来。`,
      rubric: [
        {text: String.raw`第一问求出三重根`, score: 2},
        {text: String.raw`解出首问的一维特征空间`, score: 2},
        {text: String.raw`第二问三个特征值与对应方向正确`, score: 3},
        {text: String.raw`第三问给出两个二维特征空间`, score: 3}
      ]
    },
    {
      id: 'ch5-1-q7',
      point: ['第5章 相似矩阵及二次型', '特征值与特征向量'],
      type: 'calc',
      score: 6,
      q: String.raw`设 $A$ 为 $n$ 阶矩阵，证明 $A^{\mathrm{T}}$ 与 $A$ 的特征值相同.`,
      ans: String.raw`转置不改变行列式，单位矩阵转置后仍是自己。因此$\det(\lambda E-A^T)=\det((\lambda E-A)^T)=\det(\lambda E-A)$。两个多项式完全相同，根及其重数也相同。`,
      exp: String.raw`题目只要求特征值相同。比较两个特征多项式比逐个找特征向量更直接。`,
      rubric: [
        {text: String.raw`将$\lambda E-A^T$写成整体转置`, score: 3},
        {text: String.raw`由行列式相等说明根相同`, score: 3}
      ]
    },
    {
      id: 'ch5-1-q8',
      point: ['第5章 相似矩阵及二次型', '特征值与特征向量'],
      type: 'calc',
      score: 8,
      q: String.raw`设 $n$ 阶矩阵 $A,B$ 满足 $R(A)+R(B)<n$，证明 $A$ 与 $B$ 有公共的特征值和公共的特征向量.`,
      ans: String.raw`设$M=\begin{pmatrix}A\\B\end{pmatrix}$表示把$B$接在$A$的下方。$M$的行空间由两组行向量共同生成，故$R(M)\le R(A)+R(B)<n$。
$Mx=0$有$n$个未知量，主元少于$n$个，必有非零解$v$。这一个$v$同时满足$Av=0$和$Bv=0$，正是公共特征值0的公共特征向量。`,
      exp: String.raw`分别找到$Ax=0$和$Bx=0$的非零解还不够，要让同一个$x$同时满足两组方程。把它们上下叠起来。`,
      rubric: [
        {text: String.raw`构造两个零空间的交或叠加方程组`, score: 3},
        {text: String.raw`由秩条件证明交中存在非零向量`, score: 3},
        {text: String.raw`指出公共特征值及其对应向量`, score: 2}
      ]
    },
    {
      id: 'ch5-1-q9',
      point: ['第5章 相似矩阵及二次型', '特征值与特征向量'],
      type: 'calc',
      score: 6,
      q: String.raw`设 $A^2-3A+2E=O$，证明 $A$ 的特征值只能取 $1$ 或 $2$.`,
      ans: String.raw`取$Av=\lambda v$，$v\ne0$。则$A^2v=A(\lambda v)=\lambda^2v$，代入得$0=(A^2-3A+2E)v=(\lambda-1)(\lambda-2)v$。因$v\ne0$，只能有$\lambda=1$或$2$。两个值不一定都出现，例如$A=E$只有特征值1。`,
      exp: String.raw`矩阵等式右乘一个特征向量后，$A^2$的作用就变成连续乘两次$\lambda$。`,
      rubric: [
        {text: String.raw`把矩阵关系作用到非零特征向量上`, score: 3},
        {text: String.raw`分解多项式并给出全部可能值`, score: 3}
      ]
    },
    {
      id: 'ch5-1-q10',
      point: ['第5章 相似矩阵及二次型', '特征值与特征向量'],
      type: 'calc',
      score: 6,
      q: String.raw`设 $A$ 为正交矩阵，且 $|A|=-1$，证明 $\lambda=-1$ 是 $A$ 的特征值.`,
      ans: String.raw`设$d=|E+A|$。有$d=|E+A^T|$，又因$A^TA=E$，$(E+A^T)A=A+E$。取行列式得$d=|E+A^T||A|=-d$，所以$d=0$。于是$(A+E)v=0$有非零解，即$Av=-v$。`,
      exp: String.raw`要证$-1$是特征值，目标就是$|E+A|=0$。已知$|A|=-1$能让行列式变号，能否乘上$A$而只把原矩阵变成转置？`,
      rubric: [
        {text: String.raw`把目标转成$|A+E|=0$`, score: 2},
        {text: String.raw`用正交性推出$d=-d$`, score: 3},
        {text: String.raw`联系非零解与特征值`, score: 1}
      ]
    },
    {
      id: 'ch5-1-q11',
      point: ['第5章 相似矩阵及二次型', '特征值与特征向量'],
      type: 'calc',
      score: 8,
      q: String.raw`设 $\lambda \neq 0$ 是 $m$ 阶矩阵 $A_{m \times n}B_{n \times m}$ 的特征值，证明 $\lambda$ 也是 $n$ 阶矩阵 $BA$ 的特征值.`,
      ans: String.raw`设$ABv=\lambda v$且$v\ne0$。$Bv$恰是$n$维。若它为零，就会有$ABv=0$，与$\lambda v\ne0$矛盾。
等式左乘$B$，得到$(BA)(Bv)=B(ABv)=\lambda(Bv)$。因此$Bv$就是要找的非零特征向量。`,
      exp: String.raw`$AB$和$BA$可能连阶数都不同。先找一个矩阵，把已知的$m$维向量变成$n$维，且能把两个因子换序。`,
      rubric: [
        {text: String.raw`选取$AB$的特征向量并构造$Bv$`, score: 3},
        {text: String.raw`说明$Bv\ne0$`, score: 2},
        {text: String.raw`验证$BA$的特征向量等式`, score: 3}
      ]
    },
    {
      id: 'ch5-1-q12',
      point: ['第5章 相似矩阵及二次型', '特征值与特征向量'],
      type: 'calc',
      score: 6,
      q: String.raw`已知 $3$ 阶矩阵 $A$ 的特征值为 $1,2,3$，求 $|A^3-5A^2+7A|$.`,
      ans: String.raw`记$p(t)=t^3-5t^2+7t$。若$Av=\lambda v$，则$p(A)v=p(\lambda)v$。三个不同的特征值对应三个线性无关的特征向量，故$p(A)$相似于对角阵$\operatorname{diag}(3,2,3)$。
这里$p(1)=3$、$p(2)=8-20+14=2$、$p(3)=27-45+21=3$，所以行列式是$3\times2\times3=18$。`,
      exp: String.raw`三个不同特征值能给出一组基。在这组基下，矩阵的三次多项式也会是对角矩阵。`,
      rubric: [
        {text: String.raw`说明如何把矩阵多项式化为标量多项式`, score: 2},
        {text: String.raw`算出三个对角元`, score: 2},
        {text: String.raw`取积得到18`, score: 2}
      ]
    },
    {
      id: 'ch5-1-q13',
      point: ['第5章 相似矩阵及二次型', '特征值与特征向量'],
      type: 'calc',
      score: 6,
      q: String.raw`已知三阶矩阵$A$的特征值为$1,2,-3$，$A^*$为$A$的伴随矩阵。求$|A^*+3A+2E|$。`,
      ans: String.raw`$|A|=1\times2\times(-3)=-6$，故$A^*=-6A^{-1}$。对同一特征向量$v$，若$Av=\lambda v$，则$A^{-1}v=v/\lambda$。
于是新矩阵在三个独立方向上的特征值分别为$-6/\lambda+3\lambda+2$，按题目顺序是$-1,5,-5$。相乘得$25$。`,
      exp: String.raw`先由三个特征值的积判断$A$是否可逆。可逆时把伴随矩阵改写成逆矩阵，就知道它对每个特征向量的作用。`,
      rubric: [
        {text: String.raw`由行列式得到$A^*=-6A^{-1}$`, score: 2},
        {text: String.raw`求出三个新特征值`, score: 2},
        {text: String.raw`得到行列式25`, score: 2}
      ]
    },
    {
      id: 'ch5-1-q14',
      point: ['第5章 相似矩阵及二次型', '相似矩阵与对角化'],
      type: 'calc',
      score: 6,
      q: String.raw`设 $A,B$ 都是 $n$ 阶矩阵，且 $A$ 可逆，证明 $AB$ 与 $BA$ 相似.`,
      ans: String.raw`相似要求找到可逆的$P$使$P^{-1}(AB)P=BA$。直接取$P=A$，有$A^{-1}(AB)A=(A^{-1}A)BA=BA$。这里没有用到$B$可逆。`,
      exp: String.raw`$AB$的第一个因子是可逆的。要把它移到最后，可以试着在左边消去它，再在右边补上。`,
      rubric: [
        {text: String.raw`选出可逆的相似变换矩阵`, score: 2},
        {text: String.raw`验证相似等式`, score: 4}
      ]
    },
    {
      id: 'ch5-1-q15',
      point: ['第5章 相似矩阵及二次型', '相似矩阵与对角化'],
      type: 'calc',
      score: 8,
      q: String.raw`设矩阵 $A=\begin{pmatrix} 2 & 0 & 1 \\ 3 & 1 & x \\ 4 & 0 & 5 \end{pmatrix}$ 可相似对角化，求 $x$.`,
      ans: String.raw`沿第二列展开，$\det(\lambda E-A)=(\lambda-1)[(\lambda-2)(\lambda-5)-4]=(\lambda-1)^2(\lambda-6)$。
要有三个独立特征向量，重根1需要两个独立方向，也就是$R(A-E)=1$。$A-E$的三行是$(1,0,1),(3,0,x),(4,0,4)$。第二行必须等于第一行的3倍，故$x=3$。此时秩确为1，另一个单根6再给一个方向。`,
      exp: String.raw`按第二列展开，特征值与$x$无关。参数藏在重根对应的方程组里，要看它能否留下足够的自由变量。`,
      rubric: [
        {text: String.raw`算出重根1和单根6`, score: 3},
        {text: String.raw`说明为什么需要$R(A-E)=1$`, score: 3},
        {text: String.raw`解得并检验$x=3$`, score: 2}
      ]
    },
    {
      id: 'ch5-1-q16',
      point: ['第5章 相似矩阵及二次型', '相似矩阵与对角化'],
      type: 'calc',
      score: 10,
      q: String.raw`已知 $\boldsymbol{p}=\begin{pmatrix} 1 \\ 1 \\ -1 \end{pmatrix}$ 是矩阵 $A=\begin{pmatrix} 2 & -1 & 2 \\ 5 & a & 3 \\ -1 & b & -2 \end{pmatrix}$ 的一个特征向量，
(1) 求参数 $a,b$ 及特征向量 $\boldsymbol{p}$ 所对应的特征值；
(2) 问 $A$ 能不能相似对角化？并说明理由.`,
      ans: String.raw`(1)$Ap=(-1,2+a,1+b)^T=\lambda(1,1,-1)^T$。第一行给$\lambda=-1$，其余两行给$a=-3,b=0$。
(2)代回后$\det(\lambda E-A)=(\lambda+1)^3$。$(A+E)x=0$要求$x_3=-x_1$、$x_2=x_1$，只有一个独立方向，凑不出三列可逆的特征向量矩阵，所以不能对角化。也可注意到若能对角化，唯一的对角形是$-E$，这会迫使$A=-E$。`,
      exp: String.raw`先看$Ap$里完全没有参数的分量，就能直接读出特征值。算出参数后，还要数一数独立的特征向量。`,
      rubric: [
        {text: String.raw`用首行确定$\lambda$`, score: 2},
        {text: String.raw`代回解出$a,b$`, score: 3},
        {text: String.raw`求出全部特征值`, score: 2},
        {text: String.raw`解释不能对角化的原因`, score: 3}
      ]
    },
    {
      id: 'ch5-1-q17',
      point: ['第5章 相似矩阵及二次型', '相似矩阵与对角化'],
      type: 'calc',
      score: 8,
      q: String.raw`设 $A=\begin{pmatrix} 1 & 4 & 2 \\ 0 & -3 & 4 \\ 0 & 4 & 3 \end{pmatrix}$，求 $A^{100}$.`,
      ans: String.raw`直接平方，右下角的非对角元恰好消掉，得到
$$A^2=\begin{pmatrix}1&0&24\\0&25&0\\0&0&25\end{pmatrix}.$$
设$(A^2)^k$右上角为$t_k$。再右乘一次$A^2$，有$t_{k+1}=24+25t_k$，$t_0=0$。于是$t_k=24(1+25+\cdots+25^{k-1})=25^k-1$。取$k=50$，
$$A^{100}=\begin{pmatrix}1&0&5^{100}-1\\0&5^{100}&0\\0&0&5^{100}\end{pmatrix}.$$`,
      exp: String.raw`幂次是偶数。先把右下角的二阶块平方，看看能否绕开求逆与对角化。`,
      rubric: [
        {text: String.raw`算出$A^2$或求出一组特征基`, score: 3},
        {text: String.raw`正确推导高次幂的非对角元`, score: 3},
        {text: String.raw`写出完整结果`, score: 2}
      ]
    },
    {
      id: 'ch5-1-q18',
      point: ['第5章 相似矩阵及二次型', '相似矩阵与对角化'],
      type: 'calc',
      score: 10,
      q: String.raw`在某国，每年有比例为 $p$ 的农村居民移居城镇，有比例为 $q$ 的城镇居民移居农村. 假设该国总人口数不变，且上述人口迁移的规律也不变. 把 $n$ 年后农村人口和城镇人口占总人口的比例依次记为 $x_n$ 和 $y_n$（$x_n+y_n=1$）.
(1) 求关系式 $\begin{pmatrix} x_{n+1} \\ y_{n+1} \end{pmatrix}=A\begin{pmatrix} x_n \\ y_n \end{pmatrix}$ 中的矩阵 $A$；
(2) 设目前农村人口与城镇人口相等，即 $\begin{pmatrix} x_0 \\ y_0 \end{pmatrix}=\begin{pmatrix} 0.5 \\ 0.5 \end{pmatrix}$，求 $\begin{pmatrix} x_n \\ y_n \end{pmatrix}$.`,
      ans: String.raw`(1)农村留下$(1-p)x_n$，城镇迁入$qy_n$，即$x_{n+1}=(1-p)x_n+qy_n$。同理$y_{n+1}=px_n+(1-q)y_n$，故$A=\begin{pmatrix}1-p&q\\p&1-q\end{pmatrix}$，每列之和都为1。
(2)代入$y_n=1-x_n$得$x_{n+1}=(1-p-q)x_n+q$。若$p+q>0$，令两年的比例相等，解出平衡值$x_*=\frac q{p+q}$。于是$x_{n+1}-x_*=(1-p-q)(x_n-x_*)$。用$x_0=1/2$得
$$x_n=\frac q{p+q}+\left(\frac12-\frac q{p+q}\right)(1-p-q)^n,\quad y_n=1-x_n.$$
若$p=q=0$，没人迁移，两者始终各占一半。`,
      exp: String.raw`先只跟踪农村人口，每年留下多少、迁入多少？总比例是1，可以消掉$y_n$。再找一个下一年不变的比例，把它从递推式两边减掉。`,
      rubric: [
        {text: String.raw`分清迁出与迁入，写出两条递推式`, score: 3},
        {text: String.raw`按列向量约定写对矩阵`, score: 2},
        {text: String.raw`求出通项中的常数和等比部分`, score: 3},
        {text: String.raw`代入初值并给出两种人口比例`, score: 2}
      ]
    },
    {
      id: 'ch5-1-q19',
      point: ['第5章 相似矩阵及二次型', '相似矩阵与对角化'],
      type: 'calc',
      score: 10,
      q: String.raw`试求一个正交的相似变换矩阵，将下列对称矩阵化为对角矩阵：
$$(1)\ \begin{pmatrix} 2 & -2 & 0 \\ -2 & 1 & -2 \\ 0 & -2 & 0 \end{pmatrix};\quad (2)\ \begin{pmatrix} 2 & 2 & -2 \\ 2 & 5 & -4 \\ -2 & -4 & 5 \end{pmatrix}.$$`,
      ans: String.raw`(1)$\det(\lambda E-A)=(\lambda+2)(\lambda-1)(\lambda-4)$。分别解$(A-\lambda E)x=0$，可取$(1,2,2)^T,(-2,-1,2)^T,(2,-2,1)^T$。例如$\lambda=-2$时首末两行给$x_2=2x_1,x_3=x_2$。三列两两正交且长度都是3，故取
$$P=\tfrac13\begin{pmatrix}1&-2&2\\2&-1&-2\\2&2&1\end{pmatrix},\quad P^TAP=\operatorname{diag}(-2,1,4).$$
(2)观察到$A-E=uu^T$，其中$u=(1,2,-2)^T$。沿$u$的特征值为$1+u^Tu=10$，与$u$垂直的向量都对应1。在平面$x_1+2x_2-2x_3=0$内取两条正交方向$(2,1,2)^T,(2,-2,-1)^T$，得到
$$P=\tfrac13\begin{pmatrix}1&2&2\\2&1&-2\\-2&2&-1\end{pmatrix},\quad P^TAP=\operatorname{diag}(10,1,1).$$`,
      exp: String.raw`实对称矩阵的不同特征值对应的向量天然正交。若碰到重根，只需在那个特征空间里挑正交的基。第二个矩阵减去单位矩阵后尤其简单。`,
      rubric: [
        {text: String.raw`第一问求得三个对应方向`, score: 3},
        {text: String.raw`第一问单位化并正确排列对角元`, score: 2},
        {text: String.raw`第二问找齐重根下两个正交方向和单根方向`, score: 3},
        {text: String.raw`第二问给出正交矩阵和对应的对角阵`, score: 2}
      ]
    },
    {
      id: 'ch5-1-q20',
      point: ['第5章 相似矩阵及二次型', '相似矩阵与对角化'],
      type: 'calc',
      score: 8,
      q: String.raw`设矩阵 $A=\begin{pmatrix} 1 & -2 & -4 \\ -2 & x & -2 \\ -4 & -2 & 1 \end{pmatrix}$ 与 $\Lambda=\begin{pmatrix} 5 & & \\ & -4 & \\ & & y \end{pmatrix}$ 相似，求 $x,y$；并求一个正交矩阵 $P$，使 $P^{-1}AP=\Lambda$.`,
      ans: String.raw`既然$-4$是特征值，$\det(A+4E)=9(x-4)=0$，故$x=4$。相似矩阵的迹相等，$2+x=5-4+y$，所以$y=5$。
解$(A+4E)v=0$得$v=(2,1,2)^T$可用。$A$实对称，另两个方向都在$2u_1+u_2+2u_3=0$内，对应重根5。选$(1,-2,0)^T$后，再加上与它垂直的条件$u_1-2u_2=0$，得到$(4,2,-5)^T$。
把$v$放在第二列，每列单位化，取
$$P=\begin{pmatrix}1/\sqrt5&2/3&4/(3\sqrt5)\\-2/\sqrt5&1/3&2/(3\sqrt5)\\0&2/3&-5/(3\sqrt5)\end{pmatrix}.$$
此时$P^{-1}AP=P^TAP=\operatorname{diag}(5,-4,5)$。`,
      exp: String.raw`先利用已知的特征值消去未知数。代入5会发现一个恒等式，换成$-4$就能定下$x$。最后配列时要遵守题给的对角元顺序。`,
      rubric: [
        {text: String.raw`由特征值和迹确定$x,y$`, score: 3},
        {text: String.raw`找出互相正交的三个特征向量`, score: 3},
        {text: String.raw`按题设顺序单位化并组成$P$`, score: 2}
      ]
    },
    {
      id: 'ch5-1-q21',
      point: ['第5章 相似矩阵及二次型', '特征值与特征向量'],
      type: 'calc',
      score: 8,
      q: String.raw`设 $3$ 阶矩阵 $A$ 的特征值为 $\lambda_1=2,\lambda_2=-2,\lambda_3=1$，对应的特征向量依次为
$$\boldsymbol{p}_1=\begin{pmatrix} 0 \\ 1 \\ 1 \end{pmatrix},\ \boldsymbol{p}_2=\begin{pmatrix} 1 \\ 1 \\ 1 \end{pmatrix},\ \boldsymbol{p}_3=\begin{pmatrix} 1 \\ 1 \\ 0 \end{pmatrix},$$
求 $A$.`,
      ans: String.raw`以$p_i$为列组成$P$，令$\Lambda=\operatorname{diag}(2,-2,1)$。第$i$列的等式$Ap_i=\lambda_i p_i$合在一起就是$AP=P\Lambda$。
由$Pc=x$可直接读出$c_1=x_2-x_1$、$c_3=x_2-x_3$，再得$c_2=x_1-x_2+x_3$，这给出$P^{-1}$的三行。因此
$$A=\begin{pmatrix}0&-2&1\\2&-2&1\\2&-2&0\end{pmatrix}\begin{pmatrix}-1&1&0\\1&-1&1\\0&1&-1\end{pmatrix}=\begin{pmatrix}-2&3&-3\\-4&5&-3\\-4&4&-2\end{pmatrix}.$$`,
      exp: String.raw`三个特征向量不正交，不能用转置代替逆矩阵。把三个已知等式并成一个矩阵等式，就能解出$A$。`,
      rubric: [
        {text: String.raw`对应好特征值与列，建立$AP=P\Lambda$`, score: 3},
        {text: String.raw`求出$P^{-1}$或等价地解矩阵方程`, score: 2},
        {text: String.raw`算出$A$并能代回检验`, score: 3}
      ]
    },
    {
      id: 'ch5-1-q22',
      point: ['第5章 相似矩阵及二次型', '特征值与特征向量'],
      type: 'calc',
      score: 8,
      q: String.raw`设 $3$ 阶对称矩阵 $A$ 的特征值为 $\lambda_1=1,\lambda_2=-1,\lambda_3=0$，对应 $\lambda_1,\lambda_2$ 的特征向量依次为
$$\boldsymbol{p}_1=\begin{pmatrix} 1 \\ 2 \\ 2 \end{pmatrix},\ \boldsymbol{p}_2=\begin{pmatrix} 2 \\ 1 \\ -2 \end{pmatrix},$$
求 $A$.`,
      ans: String.raw`$p_1^Tp_2=0$，两者长度都是3。任取$x$，它在$p_i$方向的投影为$p_ip_i^Tx/9$。$A$将第一个投影保留，第二个反向，第三个归零。因此
$$A=\tfrac19(p_1p_1^T-p_2p_2^T)=\tfrac13\begin{pmatrix}-1&0&2\\0&1&2\\2&2&0\end{pmatrix}.$$
若直接把$p_i$当单位向量，会多出9倍。`,
      exp: String.raw`第三个特征值是0，它所在方向对$Ax$没有贡献。只要算出前两个方向的投影，就能省去找第三个向量和求逆的工作。`,
      rubric: [
        {text: String.raw`将已知向量单位化或写出投影矩阵`, score: 3},
        {text: String.raw`用零特征值消去第三项或补出第三个方向`, score: 2},
        {text: String.raw`得到正确的对称矩阵`, score: 3}
      ]
    },
    {
      id: 'ch5-1-q23',
      point: ['第5章 相似矩阵及二次型', '特征值与特征向量'],
      type: 'calc',
      score: 8,
      q: String.raw`设 $3$ 阶对称矩阵 $A$ 的特征值为 $\lambda_1=6,\lambda_2=\lambda_3=3$，与特征值 $\lambda_1=6$ 对应的特征向量为 $\boldsymbol{p}_1=(1,1,1)^{\mathrm{T}}$，求 $A$.`,
      ans: String.raw`令$u=(1,1,1)^T$。$A$实对称，垂直于$u$的整个平面就是特征值3的特征空间。$3E$已在这个平面上与$A$相同，只有$u$方向还差$6-3=3$倍。
投影到$u$方向的矩阵是$uu^T/(u^Tu)=uu^T/3$，所以
$$A=3E+3\frac{uu^T}3=\begin{pmatrix}4&1&1\\1&4&1\\1&1&4\end{pmatrix}.$$`,
      exp: String.raw`两个特征值都是3。先让每个方向都乘3，再想想剩下的那一个方向还要补多少。`,
      rubric: [
        {text: String.raw`说明重根3对应的平面与已知向量正交`, score: 3},
        {text: String.raw`正确构造投影或正交对角化`, score: 3},
        {text: String.raw`写出$A$的元素`, score: 2}
      ]
    },
    {
      id: 'ch5-1-q24',
      point: ['第5章 相似矩阵及二次型', '特征值与特征向量'],
      type: 'calc',
      score: 10,
      q: String.raw`设$n\ge2$，$a=(a_1,a_2,\ldots,a_n)^T$，$a_1\ne0$，$A=aa^T$。
(1)证明0是$A$的$n-1$重特征值。
(2)求非零特征值及$n$个线性无关的特征向量。`,
      ans: String.raw`(1)若$a^Tx=0$，则$Ax=0$。这是一条非零线性方程，解空间维数为$n-1$。另有$Aa=(a^Ta)a$，其中$a^Ta=\sum_i a_i^2>0$。这样已经得到$n$个独立方向，所以0的代数重数恰为$n-1$。
(2)非零特征值为$a^Ta$，取向量$a$。在零空间内依次取$v_j=a_1e_j-a_je_1$，$j=2,\ldots,n$，其中$e_j$为第$j$个单位坐标向量。每个$v_j$都满足$a^Tv_j=0$，且从第2到第$n$个坐标看，它们组成$a_1E$，故线性无关。再加上$a$即得所求。`,
      exp: String.raw`先算$Ax=a(a^Tx)$。看清它的方向后，把输入分成沿$a$和垂直于$a$两类。$a_1\ne0$方便把其余坐标当自由变量。`,
      rubric: [
        {text: String.raw`求出零空间维数`, score: 3},
        {text: String.raw`说明0的代数重数`, score: 2},
        {text: String.raw`求得非零特征值和对应向量`, score: 2},
        {text: String.raw`给出$n-1$个独立的零特征向量并说明无关性`, score: 3}
      ]
    },
    {
      id: 'ch5-1-q25',
      point: ['第5章 相似矩阵及二次型', '特征值与特征向量'],
      type: 'calc',
      score: 10,
      q: String.raw`(1) 设 $A=\begin{pmatrix} 3 & -2 \\ -2 & 3 \end{pmatrix}$，求 $\varphi(A)=A^{10}-5A^9$；
(2) 设 $A=\begin{pmatrix} 2 & 1 & 2 \\ 1 & 2 & 2 \\ 2 & 2 & 1 \end{pmatrix}$，求 $\varphi(A)=A^{10}-6A^9+5A^8$.`,
      ans: String.raw`(1)$(1,1)^T,(1,-1)^T$分别对应$1,5$。多项式$t^9(t-5)$在这两个点取$-4,0$，所以结果是沿$(1,1)^T$的投影乘$-4$，即
$$-\tfrac42\begin{pmatrix}1&1\\1&1\end{pmatrix}=\begin{pmatrix}-2&-2\\-2&-2\end{pmatrix}.$$
(2)行和为5，给出$(1,1,1)^T$。前两列相减给出特征值1及向量$(1,-1,0)^T$。与两者都正交的$v=(1,1,-2)^T$对应$-1$。
$t^8(t-1)(t-5)$只在$-1$处留下12，所以
$$\varphi(A)=12\frac{vv^T}6=\begin{pmatrix}2&2&-4\\2&2&-4\\-4&-4&8\end{pmatrix}.$$`,
      exp: String.raw`把多项式分解，先看哪些特征值代进去会消失。若只剩一个方向，就只用算这个方向的投影。`,
      rubric: [
        {text: String.raw`第一问得到两个方向上的多项式值`, score: 2},
        {text: String.raw`求出第一问矩阵`, score: 3},
        {text: String.raw`第二问确认只有特征值$-1$贡献非零值`, score: 2},
        {text: String.raw`求出第二问矩阵`, score: 3}
      ]
    },
    {
      id: 'ch5-1-q26',
      point: ['第5章 相似矩阵及二次型', '二次型与正定性'],
      type: 'calc',
      score: 10,
      q: String.raw`用矩阵记号表示下列二次型：
(1) $f=x^2+4xy+4y^2+2xz+z^2+4yz$；
(2) $f=x^2+y^2-7z^2-2xy-4xz-4yz$；
(3) $f=x_1^2+x_2^2+x_3^2-2x_1x_2+6x_2x_3$.`,
      ans: String.raw`前两问记$X=(x,y,z)^T$，第三问记$X=(x_1,x_2,x_3)^T$。三式均写为$f=X^TAX$。按平方项系数放对角线，交叉项系数平分到两个对称位置，依次得到
$$(1)\ \begin{pmatrix}1&2&1\\2&4&2\\1&2&1\end{pmatrix},\qquad(2)\ \begin{pmatrix}1&-1&-2\\-1&1&-2\\-2&-2&-7\end{pmatrix},$$
$$(3)\ \begin{pmatrix}1&-1&0\\-1&1&3\\0&3&1\end{pmatrix}.$$
例如第三问的$6x_2x_3$来自$a_{23}=a_{32}=3$。`,
      exp: String.raw`展开$x^TAx$时，$x_ix_j$会从对称的两个位置各出现一次。平方项只出现一次。`,
      rubric: [
        {text: String.raw`第一问正确写出矩阵及乘法顺序`, score: 4},
        {text: String.raw`第二问对角元与交叉项符号正确`, score: 3},
        {text: String.raw`第三问正确平分交叉项并补零`, score: 3}
      ]
    },
    {
      id: 'ch5-1-q27',
      point: ['第5章 相似矩阵及二次型', '二次型与正定性'],
      type: 'calc',
      score: 10,
      q: String.raw`写出下列二次型的矩阵：
$$(1)\ f(\boldsymbol{x})=\boldsymbol{x}^{\mathrm{T}}\begin{pmatrix} 2 & 1 \\ 3 & 1 \end{pmatrix}\boldsymbol{x};\qquad (2)\ f(\boldsymbol{x})=\boldsymbol{x}^{\mathrm{T}}\begin{pmatrix} 1 & 2 & 3 \\ 4 & 5 & 6 \\ 7 & 8 & 9 \end{pmatrix}\boldsymbol{x}.$$`,
      ans: String.raw`因为$x^TBx$是一个数，转置不改变它，所以$x^TBx=x^TB^Tx=x^T\frac{B+B^T}{2}x$。要写出的对称矩阵就是$\frac{B+B^T}{2}$。
(1)两个非对角元取平均$(1+3)/2=2$，得$\begin{pmatrix}2&2\\2&1\end{pmatrix}$。
(2)三对非对角元分别取平均，得$\begin{pmatrix}1&3&5\\3&5&7\\5&7&9\end{pmatrix}$。`,
      exp: String.raw`中间给的矩阵不对称。把整个标量$x^TBx$转置，再与原式取平均，值会不会变？`,
      rubric: [
        {text: String.raw`说明取对称部分不改变二次型`, score: 4},
        {text: String.raw`第一问得到对称矩阵`, score: 3},
        {text: String.raw`第二问三对非对角元都取对平均值`, score: 3}
      ]
    },
    {
      id: 'ch5-1-q28',
      point: ['第5章 相似矩阵及二次型', '二次型与正定性'],
      type: 'calc',
      score: 10,
      q: String.raw`求一个正交变换化下列二次型成标准形：
(1) $f=2x_1^2+3x_2^2+3x_3^2+4x_2x_3$；
(2) $f=x_1^2+x_3^2+2x_1x_2-2x_2x_3$.`,
      ans: String.raw`(1)取$x_1=y_1$，$x_2=(y_2+y_3)/\sqrt2$，$x_3=(y_2-y_3)/\sqrt2$。这是正交变换，且$x_2^2+x_3^2=y_2^2+y_3^2$，$2x_2x_3=y_2^2-y_3^2$。故$f=2y_1^2+5y_2^2+y_3^2$。
(2)矩阵是$A=\begin{pmatrix}1&1&0\\1&0&-1\\0&-1&1\end{pmatrix}$，$\det(\lambda E-A)=(\lambda+1)(\lambda-1)(\lambda-2)$。解三个齐次方程，取方向$u=(-1,2,1)^T$、$v=(1,0,1)^T$、$w=(-1,-1,1)^T$，它们两两正交。
令$x=Py$，$P=(u/\sqrt6,v/\sqrt2,w/\sqrt3)$，则$P^TAP=\operatorname{diag}(-1,1,2)$，$f=-y_1^2+y_2^2+2y_3^2$。`,
      exp: String.raw`第一问只有后两个变量交叉，试着用它们的和与差。第二问先把交叉项系数平分，再解实对称矩阵的特征方程。`,
      rubric: [
        {text: String.raw`第一问给出保持长度的变换`, score: 3},
        {text: String.raw`得到第一问标准形`, score: 2},
        {text: String.raw`第二问找到单位正交特征向量组`, score: 3},
        {text: String.raw`按列顺序写对第二问标准形`, score: 2}
      ]
    },
    {
      id: 'ch5-1-q29',
      point: ['第5章 相似矩阵及二次型', '二次型与正定性'],
      type: 'calc',
      score: 6,
      q: String.raw`求一个正交变换把二次曲面的方程
$$3x^2+5y^2+5z^2+4xy-4xz-10yz=1$$
化成标准方程.`,
      ans: String.raw`原式左侧为$3x^2+4x(y-z)+5(y-z)^2$，沿$(0,1,1)^T$的方向恒定。矩阵
$$A=\begin{pmatrix}3&2&-2\\2&5&-5\\-2&-5&5\end{pmatrix}$$
有特征多项式$\lambda(\lambda-2)(\lambda-11)$。对$2,11,0$分别取正交向量$u=(4,-1,1)^T$、$v=(1,2,-2)^T$、$w=(0,1,1)^T$。
取$(x,y,z)^T=(u/\sqrt{18},v/3,w/\sqrt2)(X,Y,Z)^T$，方程化为$2X^2+11Y^2=1$。式中没有$Z$，因此是椭圆柱面。`,
      exp: String.raw`观察$y,z$的系数。二次式只用到了$y-z$，沿$y$和$z$一起增加的方向移动，函数值不变。这个方向对应哪个特征值？`,
      rubric: [
        {text: String.raw`写对矩阵并求出三个特征值`, score: 2},
        {text: String.raw`给出相应的正交变换`, score: 3},
        {text: String.raw`得到只含两个变量的标准方程`, score: 1}
      ]
    },
    {
      id: 'ch5-1-q30',
      point: ['第5章 相似矩阵及二次型', '二次型与正定性'],
      type: 'calc',
      score: 8,
      q: String.raw`设$A$是实对称矩阵。证明当$\|x\|=1$时，二次型$f=x^TAx$的最大值等于$A$的最大特征值。`,
      ans: String.raw`取正交矩阵$P$使$P^TAP=\operatorname{diag}(\lambda_1,\ldots,\lambda_n)$，其中$\lambda_1$最大。令$x=Py$，则$\sum y_i^2=\|y\|^2=\|x\|^2=1$。
现在$f=\sum\lambda_i y_i^2$是特征值的加权平均，权重非负且和为1，故$f\le\lambda_1$。取$y=e_1$，即$x$为第一列单位特征向量，就能取到$\lambda_1$，所以它是最大值。`,
      exp: String.raw`想保留单位长度的条件，就用正交变换。在特征向量组成的坐标系里，看看各个特征值前面的权重有何特点。`,
      rubric: [
        {text: String.raw`正交对角化并保留单位长度条件`, score: 3},
        {text: String.raw`证明最大特征值是上界`, score: 3},
        {text: String.raw`给出能取到上界的单位向量`, score: 2}
      ]
    },
    {
      id: 'ch5-1-q31',
      point: ['第5章 相似矩阵及二次型', '二次型与正定性'],
      type: 'calc',
      score: 10,
      q: String.raw`用配方法化下列二次型成规范形，并写出所用变换的矩阵：
(1) $f(x_1,x_2,x_3)=x_1^2+3x_2^2+5x_3^2+2x_1x_2-4x_1x_3$；
(2) $f(x_1,x_2,x_3)=x_1^2+2x_3^2+2x_1x_3+2x_2x_3$；
(3) $f(x_1,x_2,x_3)=2x_1^2+x_2^2+4x_3^2+2x_1x_2-2x_2x_3$.`,
      ans: String.raw`统一记$y=Bx$，所以每个平方中的线性式就是$B$的一行。下面三个$B$均可逆，反向变换为$x=B^{-1}y$。
(1)先配出$(x_1+x_2-2x_3)^2$，余下$2x_2^2+4x_2x_3+x_3^2=2(x_2+x_3)^2-x_3^2$。因而
$$B=\begin{pmatrix}1&1&-2\\0&\sqrt2&\sqrt2\\0&0&1\end{pmatrix},\quad f=y_1^2+y_2^2-y_3^2.$$
(2)配出$(x_1+x_3)^2$后剩$x_3^2+2x_2x_3=(x_2+x_3)^2-x_2^2$。取
$$B=\begin{pmatrix}1&0&1\\0&1&1\\0&1&0\end{pmatrix},\quad f=y_1^2+y_2^2-y_3^2.$$
(3)$f=2(x_1+x_2/2)^2+(x_2-2x_3)^2/2+2x_3^2$。取
$$B=\tfrac1{\sqrt2}\begin{pmatrix}2&1&0\\0&1&-2\\0&0&2\end{pmatrix},\quad f=y_1^2+y_2^2+y_3^2.$$`,
      exp: String.raw`每配好一个平方，就把展开时多出来的项减回去。规范形的系数要化为$1$或$-1$，最后分清写的是$y=Bx$还是$x=Cy$。`,
      rubric: [
        {text: String.raw`第一问配方、规范形与变换方向一致`, score: 4},
        {text: String.raw`第二问保留正确的负平方项并写出矩阵`, score: 3},
        {text: String.raw`第三问三个系数化为1并写出矩阵`, score: 3}
      ]
    },
    {
      id: 'ch5-1-q32',
      point: ['第5章 相似矩阵及二次型', '二次型与正定性'],
      type: 'calc',
      score: 8,
      q: String.raw`设 $f=x_1^2+x_2^2+5x_3^2+2ax_1x_2-2x_1x_3+4x_2x_3$ 为正定二次型，求 $a$.`,
      ans: String.raw`对应矩阵为$A=\begin{pmatrix}1&a&-1\\a&1&2\\-1&2&5\end{pmatrix}$。顺序主子式依次为$1$、$1-a^2$、$-5a^2-4a=-a(5a+4)$。
第二个要求$-1<a<1$，第三个要求$-4/5<a<0$。交集为$(-4/5,0)$。两个端点都会让行列式为零，不能取。`,
      exp: String.raw`正定要求每个顺序主子式都为正。只看前两个变量会漏掉第三个变量对$a$的限制。`,
      rubric: [
        {text: String.raw`写对对称矩阵`, score: 2},
        {text: String.raw`计算三个顺序主子式`, score: 3},
        {text: String.raw`解不等式并取交集`, score: 3}
      ]
    },
    {
      id: 'ch5-1-q33',
      point: ['第5章 相似矩阵及二次型', '二次型与正定性'],
      type: 'calc',
      score: 10,
      q: String.raw`判定下列二次型的正定性：
(1) $f=-2x_1^2-6x_2^2-4x_3^2+2x_1x_2+2x_1x_3$；
(2) $f=x_1^2+3x_2^2+9x_3^2-2x_1x_2+4x_1x_3$.`,
      ans: String.raw`(1)矩阵$\begin{pmatrix}-2&1&1\\1&-6&0\\1&0&-4\end{pmatrix}$的顺序主子式为$-2,11,-38$。换成$-A$后三个全正，故原式负定。
(2)交叉项$4x_1x_3$在第1行第3列及其对称位置各填2。矩阵$\begin{pmatrix}1&-1&2\\-1&3&0\\2&0&9\end{pmatrix}$的顺序主子式为$1,2,6$，均为正，故正定。`,
      exp: String.raw`正定看顺序主子式是否全正。负定可以改查$-A$是否正定，换回$A$就对应负、正、负。`,
      rubric: [
        {text: String.raw`第一问得到$-2,11,-38$`, score: 3},
        {text: String.raw`由符号判为负定`, score: 2},
        {text: String.raw`第二问正确放置交叉项并算出$1,2,6$`, score: 3},
        {text: String.raw`判为正定`, score: 2}
      ]
    },
    {
      id: 'ch5-1-q34',
      point: ['第5章 相似矩阵及二次型', '二次型与正定性'],
      type: 'calc',
      score: 8,
      q: String.raw`证明对称矩阵 $A$ 为正定的充分必要条件是：存在可逆矩阵 $U$，使 $A=U^{\mathrm{T}}U$，即 $A$ 与单位矩阵 $E$ 合同.`,
      ans: String.raw`若$A=U^TU$且$U$可逆，对任意$x\ne0$都有$Ux\ne0$，故$x^TAx=\|Ux\|^2>0$。
反过来，实对称正定矩阵可写为$A=P\Lambda P^T$，$P$正交，$\Lambda$的对角元$\lambda_i$全正。令$D=\operatorname{diag}(\sqrt{\lambda_1},\ldots,\sqrt{\lambda_n})$，则$\Lambda=D^TD$。取$U=DP^T$，有$U^TU=PD^TDP^T=A$。$D$的对角元均非零，故$U$可逆。`,
      exp: String.raw`从$U^TU$到正定可以直接看长度。反过来需要把每个正特征值拆成两个相同的因子，正好放进$U$和$U^T$。`,
      rubric: [
        {text: String.raw`从可逆性推出平方范数严格为正`, score: 3},
        {text: String.raw`由正定得到正特征值`, score: 2},
        {text: String.raw`构造可逆矩阵并验证分解`, score: 3}
      ]
    }
  ]
};
