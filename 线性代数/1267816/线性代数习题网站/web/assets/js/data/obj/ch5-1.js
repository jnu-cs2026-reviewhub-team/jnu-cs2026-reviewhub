/* 模拟考试客观题版本：由课后习题就地改造，独立id，src指向原题。 */
export default {
  id: 'o-ch5-1',
  name: '习题五 相似矩阵及二次型',
  questions: [
    {
      id: 'o-ch5-1-q1',
      src: 'ch5-1-q1',
      point: ['第5章 相似矩阵及二次型', '内积与正交化'],
      type: 'choice',
      score: 2,
      q: String.raw`设$a=(1,0,-2)^T$，$b=(-4,2,3)^T$，$b=\lambda a+c$且$c\perp a$。则$\lambda$为（　）。`,
      opts: [String.raw`$-10$`, String.raw`$-2\sqrt5$`, String.raw`$-2$`, String.raw`$2$`],
      ans: 'C',
      exp: String.raw`沿$a$方向作投影，$a^Tb=\lambda a^Ta$。分子$-4-6=-10$，分母是长度的平方$1+4=5$。除以长度只能得到有向投影的长度，题目要的是$a$前的系数。`,
      rubric: []
    },
    {
      id: 'o-ch5-1-q2-s1',
      src: 'ch5-1-q2',
      point: ['第5章 相似矩阵及二次型', '内积与正交化'],
      type: 'fill',
      auto: false,
      score: 5,
      q: String.raw`试把下列向量组施密特正交化，然后再单位化：
$$(\boldsymbol{a}_1,\boldsymbol{a}_2,\boldsymbol{a}_3)=\begin{pmatrix} 1 & 1 & 1 \\ 1 & 2 & 4 \\ 1 & 3 & 9 \end{pmatrix};\quad$$
______`,
      ans: String.raw`按原顺序取$(1,1,1)^T/\sqrt3$、$(-1,0,1)^T/\sqrt2$、$(1,-2,1)^T/\sqrt6$。`,
      exp: String.raw`先算$b_2=a_2-2a_1=(-1,0,1)^T$。$a_3$在$a_1,b_2$上的投影系数分别为$14/3,4$，减去这两个投影得到$(1,-2,1)^T/3$。分别除以长度，第三个向量的公因子也会约掉。`,
      rubric: []
    },
    {
      id: 'o-ch5-1-q2-s2',
      src: 'ch5-1-q2',
      point: ['第5章 相似矩阵及二次型', '内积与正交化'],
      type: 'fill',
      auto: false,
      score: 5,
      q: String.raw`试把下列向量组施密特正交化，然后再单位化：
$$(\boldsymbol{a}_1,\boldsymbol{a}_2,\boldsymbol{a}_3)=\begin{pmatrix} 1 & 1 & -1 \\ 0 & -1 & 1 \\ -1 & 0 & 1 \\ 1 & 1 & 0 \end{pmatrix}.$$
______`,
      ans: String.raw`依次为$(1,0,-1,1)^T/\sqrt3$、$(1,-3,2,1)^T/\sqrt{15}$、$(-1,3,3,4)^T/\sqrt{35}$。`,
      exp: String.raw`取$b_1=a_1$。第二列去掉$\tfrac23b_1$后乘3，得到$b_2=(1,-3,2,1)^T$。$a_3$与这两个方向的内积均为$-2$，所以第三列要加上$\tfrac23b_1+\tfrac2{15}b_2$，化简后再单位化。`,
      rubric: []
    },
    {
      id: 'o-ch5-1-q3',
      src: 'ch5-1-q3',
      point: ['第5章 相似矩阵及二次型', '内积与正交化'],
      type: 'tf',
      score: 2,
      q: String.raw`判断：矩阵 $\begin{pmatrix}1&-\dfrac{1}{2}&\dfrac{1}{3}\\-\dfrac{1}{2}&1&\dfrac{1}{2}\\\dfrac{1}{3}&\dfrac{1}{2}&-1\end{pmatrix}$ 是正交矩阵。`,
      ans: false,
      exp: String.raw`若矩阵正交，第一列长度必须是1。但它的第一项已经是1，另两项都非零，长度的平方必大于1。仅此一列就能否定正交性。`,
      rubric: []
    },
    {
      id: 'o-ch5-1-q4',
      src: 'ch5-1-q4',
      point: ['第5章 相似矩阵及二次型', '内积与正交化'],
      type: 'tf',
      score: 2,
      q: String.raw`判断：设 $\boldsymbol{x}^{\mathrm{T}}\boldsymbol{x}=1$，$H=E+2\boldsymbol{xx}^{\mathrm{T}}$，则 $H$ 是对称的正交矩阵。`,
      ans: false,
      exp: String.raw`看它对$x$本身做了什么。$Hx=x+2x(x^Tx)=3x$，长度放大了3倍，违反正交矩阵保长的性质。若把加号换成减号，得到的才是反射。`,
      rubric: []
    },
    {
      id: 'o-ch5-1-q6-s1',
      src: 'ch5-1-q6',
      point: ['第5章 相似矩阵及二次型', '特征值与特征向量'],
      type: 'fill',
      auto: false,
      score: 3,
      q: String.raw`求下列矩阵的特征值和特征向量：
$$\begin{pmatrix} 2 & -1 & 2 \\ 5 & -3 & 3 \\ -1 & 0 & -2 \end{pmatrix};\quad$$
______`,
      ans: String.raw`唯一特征值为$-1$，代数重数为3。特征向量为$t(1,1,-1)^T$，$t\ne0$。`,
      exp: String.raw`沿第二列展开$\det(\lambda E-A)$得$(\lambda+1)^3$。代回$A+E$，第三行给出$x_3=-x_1$，第一行给出$x_2=x_1$。根有三重，解空间却只有一维。`,
      rubric: []
    },
    {
      id: 'o-ch5-1-q6-s2',
      src: 'ch5-1-q6',
      point: ['第5章 相似矩阵及二次型', '特征值与特征向量'],
      type: 'fill',
      auto: false,
      score: 3,
      q: String.raw`求下列矩阵的特征值和特征向量：
$$\begin{pmatrix} 1 & 2 & 3 \\ 2 & 1 & 3 \\ 3 & 3 & 6 \end{pmatrix};\quad$$
______`,
      ans: String.raw`$\lambda=-1,0,9$依次对应$(1,-1,0)^T$、$(1,1,-1)^T$、$(1,1,2)^T$的所有非零倍数。`,
      exp: String.raw`前两列相减是$(-1,1,0)^T$，相加恰等于第三列，分别找到了$-1$和0的方向。三个特征值的和是迹8，剩下的是9，解$(A-9E)x=0$即可。`,
      rubric: []
    },
    {
      id: 'o-ch5-1-q6-s3',
      src: 'ch5-1-q6',
      point: ['第5章 相似矩阵及二次型', '特征值与特征向量'],
      type: 'fill',
      auto: false,
      score: 3,
      q: String.raw`求下列矩阵的特征值和特征向量：
$$\begin{pmatrix} 0 & 0 & 0 & 1 \\ 0 & 0 & 1 & 0 \\ 0 & 1 & 0 & 0 \\ 1 & 0 & 0 & 0 \end{pmatrix}.$$
______`,
      ans: String.raw`特征值$1,-1$各为二重。对应的非零向量分别为$(s,t,t,s)^T$和$(s,t,-t,-s)^T$，其中$(s,t)\ne(0,0)$。`,
      exp: String.raw`矩阵把四个坐标反排，两次反排回到原向量，因此$\lambda^2=1$。反排后保持原样给出$1$，反排后恰变成相反向量给出$-1$。`,
      rubric: []
    },
    {
      id: 'o-ch5-1-q7',
      src: 'ch5-1-q7',
      point: ['第5章 相似矩阵及二次型', '特征值与特征向量'],
      type: 'tf',
      score: 2,
      q: String.raw`判断：设 $A$ 为 $n$ 阶矩阵，则 $A^{\mathrm{T}}$ 与 $A$ 的特征值相同，且对应的特征向量也相同。`,
      ans: false,
      exp: String.raw`转置保留特征多项式，却可能改变零空间。例如$A=\begin{pmatrix}0&1\\0&0\end{pmatrix}$只有特征值0，$A$的零空间沿第一坐标轴，$A^T$的零空间沿第二坐标轴。`,
      rubric: []
    },
    {
      id: 'o-ch5-1-q8',
      src: 'ch5-1-q8',
      point: ['第5章 相似矩阵及二次型', '特征值与特征向量'],
      type: 'tf',
      score: 2,
      q: String.raw`判断：设 $n$ 阶矩阵 $A,B$ 满足 $R(A)+R(B)<n$，则 $A$ 与 $B$ 有公共的特征值和公共的特征向量。`,
      ans: true,
      exp: String.raw`把两组方程$Ax=0,Bx=0$联立。系数矩阵的秩不超过$R(A)+R(B)<n$，因而有同一个非零解。它就是两矩阵对应于0的公共特征向量。`,
      rubric: []
    },
    {
      id: 'o-ch5-1-q9',
      src: 'ch5-1-q9',
      point: ['第5章 相似矩阵及二次型', '特征值与特征向量'],
      type: 'tf',
      score: 2,
      q: String.raw`判断：若矩阵 $A$ 满足 $A^2-3A+2E=O$，则 $A$ 的特征值只能取 $-1$ 或 $-2$。`,
      ans: false,
      exp: String.raw`把等式作用在特征向量上，得到$(\lambda^2-3\lambda+2)v=0$。$v\ne0$，所以$(\lambda-1)(\lambda-2)=0$。例如$A=E$满足条件，却没有题中说的负特征值。`,
      rubric: []
    },
    {
      id: 'o-ch5-1-q10',
      src: 'ch5-1-q10',
      point: ['第5章 相似矩阵及二次型', '特征值与特征向量'],
      type: 'tf',
      score: 2,
      q: String.raw`判断：若 $A$ 为正交矩阵且 $|A|=-1$，则 $\lambda=-1$ 是 $A$ 的特征值。`,
      ans: true,
      exp: String.raw`$A^TA=E$使$(E+A^T)A=E+A$。两边取行列式，左边是$-|E+A^T|=-|E+A|$，因此$|E+A|=0$。也就是$Av=-v$有非零解。`,
      rubric: []
    },
    {
      id: 'o-ch5-1-q11',
      src: 'ch5-1-q11',
      point: ['第5章 相似矩阵及二次型', '特征值与特征向量'],
      type: 'tf',
      score: 2,
      q: String.raw`判断：若 $\lambda\ne0$ 是 $AB$ 的特征值，则 $\lambda$ 也是 $BA$ 的特征值。`,
      ans: true,
      exp: String.raw`从$ABv=\lambda v$出发，左乘$B$得$BA(Bv)=\lambda Bv$。还要确认$Bv$非零，否则$ABv=0$会与$\lambda v\ne0$冲突。这正是题目要求$\lambda\ne0$的原因。`,
      rubric: []
    },
    {
      id: 'o-ch5-1-q12',
      src: 'ch5-1-q12',
      point: ['第5章 相似矩阵及二次型', '特征值与特征向量'],
      type: 'choice',
      score: 2,
      q: String.raw`已知三阶矩阵$A$的特征值为$1,2,3$，则$|A^3-5A^2+7A|$为（　）。`,
      opts: [String.raw`$18$`, String.raw`$8$`, String.raw`$6$`, String.raw`$0$`],
      ans: 'A',
      exp: String.raw`令$p(t)=t^3-5t^2+7t$。$Av=\lambda v$就有$p(A)v=p(\lambda)v$，三个新特征值为$3,2,3$。行列式取它们的积，取和8得到的是迹。`,
      rubric: []
    },
    {
      id: 'o-ch5-1-q13',
      src: 'ch5-1-q13',
      point: ['第5章 相似矩阵及二次型', '特征值与特征向量'],
      type: 'choice',
      score: 2,
      q: String.raw`三阶矩阵$A$的特征值为$1,2,-3$，$A^*$是伴随矩阵。$|A^*+3A+2E|$为（　）。`,
      opts: [String.raw`$-25$`, String.raw`$25$`, String.raw`$-20$`, String.raw`$-1$`],
      ans: 'B',
      exp: String.raw`$|A|=-6$，所以$A^*=-6A^{-1}$。在特征值为$\lambda$的方向上，新矩阵的倍率是$-6/\lambda+3\lambda+2$。代入三值得$-1,5,-5$，两个负号在取积时抵消。`,
      rubric: []
    },
    {
      id: 'o-ch5-1-q14',
      src: 'ch5-1-q14',
      point: ['第5章 相似矩阵及二次型', '相似矩阵与对角化'],
      type: 'tf',
      score: 2,
      q: String.raw`判断：设 $A,B$ 都是 $n$ 阶矩阵且 $A$ 可逆，则 $AB$ 与 $BA$ 相似。`,
      ans: true,
      exp: String.raw`相似变换要满足$P^{-1}(AB)P=BA$。取$P=A$，左侧的$A^{-1}$消去开头的$A$，右侧补上$A$，就得到$BA$。`,
      rubric: []
    },
    {
      id: 'o-ch5-1-q15',
      src: 'ch5-1-q15',
      point: ['第5章 相似矩阵及二次型', '相似矩阵与对角化'],
      type: 'choice',
      score: 2,
      q: String.raw`设矩阵 $A=\begin{pmatrix}2&0&1\\3&1&x\\4&0&5\end{pmatrix}$ 可相似对角化，则 $x=$（　）。`,
      opts: [String.raw`$0$`, String.raw`$3$`, String.raw`$4$`, String.raw`$-3$`],
      ans: 'B',
      exp: String.raw`按第二列展开得到$(\lambda-1)^2(\lambda-6)$。重根1要提供两个独立方向，故$A-E$必须只有一个主元。第二行$(3,0,x)$需是第一行$(1,0,1)$的3倍。`,
      rubric: []
    },
    {
      id: 'o-ch5-1-q16',
      src: 'ch5-1-q16',
      point: ['第5章 相似矩阵及二次型', '相似矩阵与对角化'],
      type: 'tf',
      score: 2,
      q: String.raw`判断：已知 $\boldsymbol{p}=(1,1,-1)^{\mathrm{T}}$ 是 $A=\begin{pmatrix}2&-1&2\\5&a&3\\-1&b&-2\end{pmatrix}$ 的特征向量，则 $A$ 不能相似于对角阵。`,
      ans: true,
      exp: String.raw`$Ap=(-1,a+2,b+1)^T$与$p$成比例，首项给$\lambda=-1$，再得$a=-3,b=0$。此时特征多项式为$(\lambda+1)^3$。若可对角化，就只能相似于$-E$，从而$A=-E$，与非零的非对角元矛盾。`,
      rubric: []
    },
    {
      id: 'o-ch5-1-q18-s1',
      src: 'ch5-1-q18',
      point: ['第5章 相似矩阵及二次型', '相似矩阵与对角化'],
      type: 'fill',
      auto: false,
      score: 5,
      q: String.raw`在某国，每年有比例为 $p$ 的农村居民移居城镇，有比例为 $q$ 的城镇居民移居农村. 假设该国总人口数不变，且上述人口迁移的规律也不变. 把 $n$ 年后农村人口和城镇人口占总人口的比例依次记为 $x_n$ 和 $y_n$（$x_n+y_n=1$）.
求关系式 $\begin{pmatrix} x_{n+1} \\ y_{n+1} \end{pmatrix}=A\begin{pmatrix} x_n \\ y_n \end{pmatrix}$ 中的矩阵 $A$
______`,
      ans: String.raw`$A=\begin{pmatrix}1-p&q\\p&1-q\end{pmatrix}$。`,
      exp: String.raw`第一列只看原来住农村的人，他们中$1-p$留在原地，$p$迁入城镇。第二列只看原来住城镇的人。人口总量不变，可以用每一列的和是否为1检查方向。`,
      rubric: []
    },
    {
      id: 'o-ch5-1-q18-s2',
      src: 'ch5-1-q18',
      point: ['第5章 相似矩阵及二次型', '相似矩阵与对角化'],
      type: 'fill',
      auto: false,
      score: 5,
      q: String.raw`在某国，每年有比例为 $p$ 的农村居民移居城镇，有比例为 $q$ 的城镇居民移居农村. 假设该国总人口数不变，且上述人口迁移的规律也不变. 把 $n$ 年后农村人口和城镇人口占总人口的比例依次记为 $x_n$ 和 $y_n$（$x_n+y_n=1$）.
设目前农村人口与城镇人口相等，即 $\begin{pmatrix} x_0 \\ y_0 \end{pmatrix}=\begin{pmatrix} 0.5 \\ 0.5 \end{pmatrix}$，求 $\begin{pmatrix} x_n \\ y_n \end{pmatrix}$.
______`,
      ans: String.raw`若$p+q>0$，$x_n=\dfrac q{p+q}+\left(\dfrac12-\dfrac q{p+q}\right)(1-p-q)^n$，$y_n=1-x_n$。若$p=q=0$，两者始终等于$1/2$。`,
      exp: String.raw`总比例恒为1，代入得$x_{n+1}=(1-p-q)x_n+q$。当有迁移时，求出不动点$x_*=q/(p+q)$。从两边减去它，$x_n-x_*$就是公比为$1-p-q$的等比数列。`,
      rubric: []
    },
    {
      id: 'o-ch5-1-q19-s1',
      src: 'ch5-1-q19',
      point: ['第5章 相似矩阵及二次型', '相似矩阵与对角化'],
      type: 'fill',
      auto: false,
      score: 5,
      q: String.raw`试求一个正交的相似变换矩阵，将下列对称矩阵化为对角矩阵：
$$\begin{pmatrix} 2 & -2 & 0 \\ -2 & 1 & -2 \\ 0 & -2 & 0 \end{pmatrix};\quad$$
______`,
      ans: String.raw`可取$P=\frac13\begin{pmatrix}1&-2&2\\2&-1&-2\\2&2&1\end{pmatrix}$，得$P^TAP=\operatorname{diag}(-2,1,4)$。`,
      exp: String.raw`$\det(\lambda E-A)=(\lambda+2)(\lambda-1)(\lambda-4)$。三组齐次方程给出的方向分别为$(1,2,2)^T,(-2,-1,2)^T,(2,-2,1)^T$。因特征值互异，它们已互相正交，各除以3即可。`,
      rubric: []
    },
    {
      id: 'o-ch5-1-q19-s2',
      src: 'ch5-1-q19',
      point: ['第5章 相似矩阵及二次型', '相似矩阵与对角化'],
      type: 'fill',
      auto: false,
      score: 5,
      q: String.raw`试求一个正交的相似变换矩阵，将下列对称矩阵化为对角矩阵：
$$\begin{pmatrix} 2 & 2 & -2 \\ 2 & 5 & -4 \\ -2 & -4 & 5 \end{pmatrix}.$$
______`,
      ans: String.raw`可取$P=\frac13\begin{pmatrix}1&2&2\\2&1&-2\\-2&2&-1\end{pmatrix}$，得$P^TAP=\operatorname{diag}(10,1,1)$。`,
      exp: String.raw`减去$E$得到$uu^T$，$u=(1,2,-2)^T$。沿$u$的特征值是$1+9=10$。平面$u^Tx=0$上特征值是1，在其中挑两条正交方向再单位化。重根下仅仅线性无关还不够。`,
      rubric: []
    },
    {
      id: 'o-ch5-1-q24',
      src: 'ch5-1-q24',
      point: ['第5章 相似矩阵及二次型', '特征值与特征向量'],
      type: 'choice',
      score: 2,
      q: String.raw`设$a$为非零实列向量，$A=aa^T$。下列哪个式子对任意这样的$a$都等于$A$的非零特征值（　）？`,
      opts: [String.raw`$\|a\|$`, String.raw`$1$`, String.raw`$-a^Ta$`, String.raw`$a^Ta$`],
      ans: 'D',
      exp: String.raw`$Ax=a(a^Tx)$恒与$a$同向或反向，非零特征值的方向只能沿$a$。把$a$本身代入，$Aa=(a^Ta)a$，倍率为长度的平方。`,
      rubric: []
    },
    {
      id: 'o-ch5-1-q25-s1',
      src: 'ch5-1-q25',
      point: ['第5章 相似矩阵及二次型', '特征值与特征向量'],
      type: 'fill',
      auto: false,
      score: 5,
      q: String.raw`设 $A=\begin{pmatrix} 3 & -2 \\ -2 & 3 \end{pmatrix}$，求 $\varphi(A)=A^{10}-5A^9$
______`,
      ans: String.raw`$\begin{pmatrix}-2&-2\\-2&-2\end{pmatrix}$。`,
      exp: String.raw`$(1,1)^T$和$(1,-1)^T$分别对应1和5。代入$t^9(t-5)$得$-4$和0，故结果只保留第一个方向的投影并乘$-4$，即$-\frac42(1,1)^T(1,1)$。`,
      rubric: []
    },
    {
      id: 'o-ch5-1-q25-s2',
      src: 'ch5-1-q25',
      point: ['第5章 相似矩阵及二次型', '特征值与特征向量'],
      type: 'fill',
      auto: false,
      score: 5,
      q: String.raw`设 $A=\begin{pmatrix} 2 & 1 & 2 \\ 1 & 2 & 2 \\ 2 & 2 & 1 \end{pmatrix}$，求 $\varphi(A)=A^{10}-6A^9+5A^8$.
______`,
      ans: String.raw`$\begin{pmatrix}2&2&-4\\2&2&-4\\-4&-4&8\end{pmatrix}$。`,
      exp: String.raw`特征值$5,1,-1$分别对应$(1,1,1)^T,(1,-1,0)^T,v=(1,1,-2)^T$。$t^8(t-1)(t-5)$会消去前两个方向，留下$12vv^T/(v^Tv)=2vv^T$。`,
      rubric: []
    },
    {
      id: 'o-ch5-1-q26-s1',
      src: 'ch5-1-q26',
      point: ['第5章 相似矩阵及二次型', '二次型与正定性'],
      type: 'fill',
      auto: false,
      score: 3,
      q: String.raw`用矩阵记号表示下列二次型：
$f=x^2+4xy+4y^2+2xz+z^2+4yz$
______`,
      ans: String.raw`令$X=(x,y,z)^T$，则$f=X^T\begin{pmatrix}1&2&1\\2&4&2\\1&2&1\end{pmatrix}X$。`,
      exp: String.raw`三项平方和三个交叉项恰好拼成$(x+2y+z)^2$，所以可直接用列向量$(1,2,1)^T$乘它的转置。`,
      rubric: []
    },
    {
      id: 'o-ch5-1-q26-s2',
      src: 'ch5-1-q26',
      point: ['第5章 相似矩阵及二次型', '二次型与正定性'],
      type: 'fill',
      auto: false,
      score: 3,
      q: String.raw`用矩阵记号表示下列二次型：
$f=x^2+y^2-7z^2-2xy-4xz-4yz$
______`,
      ans: String.raw`令$X=(x,y,z)^T$，则$f=X^T\begin{pmatrix}1&-1&-2\\-1&1&-2\\-2&-2&-7\end{pmatrix}X$。`,
      exp: String.raw`$-7z^2$只出现一次，对角元直接写$-7$。$-4xz$则由两个位置相加得到，$a_{13}$和$a_{31}$各写$-2$。其余交叉项同理。`,
      rubric: []
    },
    {
      id: 'o-ch5-1-q26-s3',
      src: 'ch5-1-q26',
      point: ['第5章 相似矩阵及二次型', '二次型与正定性'],
      type: 'fill',
      score: 3,
      q: String.raw`将$f=x_1^2+x_2^2+x_3^2-2x_1x_2+6x_2x_3$写成$x^TAx$，要求$A$对称，则$a_{23}=$______。`,
      ans: String.raw`$3$`,
      exp: String.raw`$x_2x_3$在展开式里出现两次，系数为$a_{23}+a_{32}$。对称性要求两项相等，所以$2a_{23}=6$。`,
      rubric: []
    },
    {
      id: 'o-ch5-1-q27-s1',
      src: 'ch5-1-q27',
      point: ['第5章 相似矩阵及二次型', '二次型与正定性'],
      type: 'fill',
      auto: false,
      score: 5,
      q: String.raw`写出下列二次型的矩阵：
$$f(\boldsymbol{x})=\boldsymbol{x}^{\mathrm{T}}\begin{pmatrix} 2 & 1 \\ 3 & 1 \end{pmatrix}\boldsymbol{x}$$
______`,
      ans: String.raw`$\begin{pmatrix}2&2\\2&1\end{pmatrix}$。`,
      exp: String.raw`原矩阵里$1$和$3$都贡献给$x_1x_2$，总系数是4。改写为对称矩阵时把4平分，两处各填2。`,
      rubric: []
    },
    {
      id: 'o-ch5-1-q27-s2',
      src: 'ch5-1-q27',
      point: ['第5章 相似矩阵及二次型', '二次型与正定性'],
      type: 'fill',
      auto: false,
      score: 5,
      q: String.raw`写出下列二次型的矩阵：
$$f(\boldsymbol{x})=\boldsymbol{x}^{\mathrm{T}}\begin{pmatrix} 1 & 2 & 3 \\ 4 & 5 & 6 \\ 7 & 8 & 9 \end{pmatrix}\boldsymbol{x}.$$
______`,
      ans: String.raw`$\begin{pmatrix}1&3&5\\3&5&7\\5&7&9\end{pmatrix}$。`,
      exp: String.raw`记原矩阵为$B$。标量$x^TBx$等于自己的转置$x^TB^Tx$，故取$(B+B^T)/2$不改变二次型的值。比如右上角就是$(3+7)/2=5$。`,
      rubric: []
    },
    {
      id: 'o-ch5-1-q28-s1',
      src: 'ch5-1-q28',
      point: ['第5章 相似矩阵及二次型', '二次型与正定性'],
      type: 'fill',
      auto: false,
      score: 5,
      q: String.raw`求一个正交变换化下列二次型成标准形：
$f=2x_1^2+3x_2^2+3x_3^2+4x_2x_3$
______`,
      ans: String.raw`取$x_1=y_1$，$x_2=(y_2+y_3)/\sqrt2$，$x_3=(y_2-y_3)/\sqrt2$，得$f=2y_1^2+5y_2^2+y_3^2$。`,
      exp: String.raw`后两项的平方系数相同，取和与差后，$x_2^2+x_3^2$不变，交叉项$4x_2x_3$变成$2y_2^2-2y_3^2$。分母$\sqrt2$保证变换不改变长度。`,
      rubric: []
    },
    {
      id: 'o-ch5-1-q28-s2',
      src: 'ch5-1-q28',
      point: ['第5章 相似矩阵及二次型', '二次型与正定性'],
      type: 'fill',
      auto: false,
      score: 5,
      q: String.raw`求一个正交变换化下列二次型成标准形：
$f=x_1^2+x_3^2+2x_1x_2-2x_2x_3$.
______`,
      ans: String.raw`取$x=Py$，$P$的三列依次为$(-1,2,1)^T/\sqrt6$、$(1,0,1)^T/\sqrt2$、$(-1,-1,1)^T/\sqrt3$，得$f=-y_1^2+y_2^2+2y_3^2$。`,
      exp: String.raw`对称矩阵是$\begin{pmatrix}1&1&0\\1&0&-1\\0&-1&1\end{pmatrix}$。特征多项式为$(\lambda-1)(\lambda+1)(\lambda-2)$，解对应的方程再把特征向量单位化。每一列的特征值就是该列对应的平方项系数。`,
      rubric: []
    },
    {
      id: 'o-ch5-1-q30',
      src: 'ch5-1-q30',
      point: ['第5章 相似矩阵及二次型', '二次型与正定性'],
      type: 'tf',
      score: 2,
      q: String.raw`判断：设$A$为实对称矩阵，$\|x\|=1$时，$x^TAx$的最大值是$A$的最大特征值。`,
      ans: true,
      exp: String.raw`改用单位正交特征基，原式变成$\sum\lambda_i y_i^2$。因为$y_i^2\ge0$且$\sum y_i^2=1$，它不超过最大的$\lambda_i$。取对应的单位特征向量就能达到这个上界。`,
      rubric: []
    },
    {
      id: 'o-ch5-1-q31-s1',
      src: 'ch5-1-q31',
      point: ['第5章 相似矩阵及二次型', '二次型与正定性'],
      type: 'fill',
      auto: false,
      score: 3,
      q: String.raw`用配方法化下列二次型成规范形，并写出所用变换的矩阵：
$f(x_1,x_2,x_3)=x_1^2+3x_2^2+5x_3^2+2x_1x_2-4x_1x_3$
______`,
      ans: String.raw`令$y=Bx$，$B=\begin{pmatrix}1&1&-2\\0&\sqrt2&\sqrt2\\0&0&1\end{pmatrix}$，得$f=y_1^2+y_2^2-y_3^2$。`,
      exp: String.raw`配出$(x_1+x_2-2x_3)^2$后，剩下$2x_2^2+4x_2x_3+x_3^2=2(x_2+x_3)^2-x_3^2$。把系数2开方放进第二个变量即可。`,
      rubric: []
    },
    {
      id: 'o-ch5-1-q31-s2',
      src: 'ch5-1-q31',
      point: ['第5章 相似矩阵及二次型', '二次型与正定性'],
      type: 'fill',
      auto: false,
      score: 3,
      q: String.raw`用配方法化下列二次型成规范形，并写出所用变换的矩阵：
$f(x_1,x_2,x_3)=x_1^2+2x_3^2+2x_1x_3+2x_2x_3$
______`,
      ans: String.raw`令$y=Bx$，$B=\begin{pmatrix}1&0&1\\0&1&1\\0&1&0\end{pmatrix}$，得$f=y_1^2+y_2^2-y_3^2$。`,
      exp: String.raw`先用一个$x_3^2$配成$(x_1+x_3)^2$，剩下的$x_3^2+2x_2x_3$要补上$x_2^2$才成平方，同时减去$x_2^2$保持原式不变。`,
      rubric: []
    },
    {
      id: 'o-ch5-1-q31-s3',
      src: 'ch5-1-q31',
      point: ['第5章 相似矩阵及二次型', '二次型与正定性'],
      type: 'fill',
      auto: false,
      score: 3,
      q: String.raw`用配方法化下列二次型成规范形，并写出所用变换的矩阵：
$f(x_1,x_2,x_3)=2x_1^2+x_2^2+4x_3^2+2x_1x_2-2x_2x_3$.
______`,
      ans: String.raw`令$y=Bx$，$B=\frac1{\sqrt2}\begin{pmatrix}2&1&0\\0&1&-2\\0&0&2\end{pmatrix}$，得$f=y_1^2+y_2^2+y_3^2$。`,
      exp: String.raw`先提取$2(x_1+x_2/2)^2$，再把余式配为$(x_2-2x_3)^2/2+2x_3^2$。每个正系数都能开方并入新变量，三个平方项全保留。`,
      rubric: []
    },
    {
      id: 'o-ch5-1-q32',
      src: 'ch5-1-q32',
      point: ['第5章 相似矩阵及二次型', '二次型与正定性'],
      type: 'choice',
      score: 2,
      q: String.raw`设 $f=x_1^2+x_2^2+5x_3^2+2ax_1x_2-2x_1x_3+4x_2x_3$ 为正定二次型，则 $a$ 的取值范围是（　）。`,
      opts: [String.raw`$-1<a<1$`, String.raw`$0<a<\dfrac{4}{5}$`, String.raw`$a>0$`, String.raw`$-\dfrac{4}{5}<a<0$`],
      ans: 'D',
      exp: String.raw`顺序主子式为$1,1-a^2,-a(5a+4)$。第二个只给出$|a|<1$，第三个还要求$a$介于$-4/5$与0之间。取交集时两个端点都要舍去。`,
      rubric: []
    },
    {
      id: 'o-ch5-1-q33',
      src: 'ch5-1-q33',
      point: ['第5章 相似矩阵及二次型', '二次型与正定性'],
      type: 'choice',
      score: 2,
      q: String.raw`二次型 $f=-2x_1^2-6x_2^2-4x_3^2+2x_1x_2+2x_1x_3$ 是（　）。`,
      opts: [String.raw`正定`, String.raw`负定`, String.raw`半正定`, String.raw`不定`],
      ans: 'B',
      exp: String.raw`三个顺序主子式依次为$-2,11,-38$。把整个矩阵取相反数后，它们变为$2,11,38$，所以$-f$正定，$f$负定。`,
      rubric: []
    },
    {
      id: 'o-ch5-1-q34',
      src: 'ch5-1-q34',
      point: ['第5章 相似矩阵及二次型', '二次型与正定性'],
      type: 'tf',
      score: 2,
      q: String.raw`判断：对称矩阵 $A$ 为正定的充分必要条件是存在可逆矩阵 $U$ 使 $A=U^{\mathrm{T}}U$。`,
      ans: true,
      exp: String.raw`若$A=U^TU$，$x\ne0$时可逆性保证$\|Ux\|^2>0$。反过来写$A=P\Lambda P^T$，把正对角元逐个开方，取$U=\Lambda^{1/2}P^T$，就得到可逆的$U$。`,
      rubric: []
    }
  ]
};
