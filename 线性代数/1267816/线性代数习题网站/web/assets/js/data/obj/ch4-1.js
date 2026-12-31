/* 模拟考试客观题版本：由课后习题就地改造，独立id，src指向原题。 */
export default {
  id: 'o-ch4-1',
  name: '习题四 向量组的线性相关性',
  questions: [
    {
      id: 'o-ch4-1-q3',
      src: 'ch4-1-q3',
      point: ['第4章 向量组的线性相关性', '向量组的线性相关性'],
      type: 'choice',
      score: 2,
      q: String.raw`向量组$(-1,3,1)^T,(2,1,0)^T,(1,4,1)^T$满足（　）。`,
      opts: [String.raw`三者无关`, String.raw`只有前两个相关`, String.raw`三者两两成比例`, String.raw`三者相关但任意两个无关`],
      ans: 'D',
      exp: String.raw`第三个向量恰好是前两个的和，所以系数$(1,1,-1)$给出零向量。前两个向量不成比例，单独看它们仍然无关。`,
      rubric: []
    },
    {
      id: 'o-ch4-1-q4',
      src: 'ch4-1-q4',
      point: ['第4章 向量组的线性相关性', '向量组的线性相关性'],
      type: 'choice',
      score: 2,
      q: String.raw`使向量组 $\boldsymbol{a}_1=(a,1,1)^{\mathrm{T}},\ \boldsymbol{a}_2=(1,a,-1)^{\mathrm{T}},\ \boldsymbol{a}_3=(1,-1,a)^{\mathrm{T}}$ 线性相关的 $a$ 为（　）。`,
      opts: [String.raw`$a=-1$`, String.raw`$a=1$`, String.raw`$a=2$`, String.raw`$a=-1$ 或 $a=2$`],
      ans: 'D',
      exp: String.raw`将三列拼成方阵，相关的条件为行列式等于零。沿首行展开得$a(a^2-1)-2(a+1)=(a+1)^2(a-2)$。两个根都要取，不能约掉$a+1$。`,
      rubric: []
    },
    {
      id: 'o-ch4-1-q5-s1',
      src: 'ch4-1-q5',
      point: ['第4章 向量组的线性相关性', '向量组的线性相关性'],
      type: 'fill',
      auto: false,
      score: 5,
      q: String.raw`设$a,b$是$n$维列向量，$A=aa^T+bb^T$。$A$的第$j$列是______。据此说明为什么$R(A)\le2$。`,
      ans: String.raw`$a_ja+b_jb$。列空间包含在$\operatorname{span}\{a,b\}$中，故$R(A)\le2$。`,
      exp: String.raw`展开第$j$列可得$a_ja+b_jb$。所有列都由同样的两个向量生成，列空间的维数自然不会超过2。`,
      rubric: []
    },
    {
      id: 'o-ch4-1-q5-s2',
      src: 'ch4-1-q5',
      point: ['第4章 向量组的线性相关性', '向量组的线性相关性'],
      type: 'choice',
      score: 5,
      q: String.raw`实列向量$a,b$线性相关，$A=aa^T+bb^T$。$R(A)$的所有可能值为（　）。`,
      opts: [String.raw`只有0`, String.raw`0或1`, String.raw`只有1`, String.raw`1或2`],
      ans: 'B',
      exp: String.raw`每一列都是$a,b$的线性组合，相关时至多有一个独立方向。取$a=b=0$可得秩0，取$a=e_1,b=0$可得秩1。`,
      rubric: []
    },
    {
      id: 'o-ch4-1-q7',
      src: 'ch4-1-q7',
      point: ['第4章 向量组的线性相关性', '向量组的线性相关性'],
      type: 'tf',
      score: 2,
      q: String.raw`判断：若 $\boldsymbol{a}_1,\boldsymbol{a}_2$ 线性相关，$\boldsymbol{b}_1,\boldsymbol{b}_2$ 也线性相关，则 $\boldsymbol{a}_1+\boldsymbol{b}_1,\boldsymbol{a}_2+\boldsymbol{b}_2$ 必线性相关。`,
      ans: false,
      exp: String.raw`取$a_1=e_1,a_2=0,b_1=0,b_2=e_2$，其中$e_1,e_2$为平面单位坐标向量。两组分别含零向量，逐项相加却得到一组基。`,
      rubric: []
    },
    {
      id: 'o-ch4-1-q9',
      src: 'ch4-1-q9',
      point: ['第4章 向量组的线性相关性', '向量组的线性相关性'],
      type: 'tf',
      score: 2,
      q: String.raw`判断：设 $\boldsymbol{b}_1=\boldsymbol{a}_1+\boldsymbol{a}_2,\ \boldsymbol{b}_2=\boldsymbol{a}_2+\boldsymbol{a}_3,\ \boldsymbol{b}_3=\boldsymbol{a}_3+\boldsymbol{a}_4,\ \boldsymbol{b}_4=\boldsymbol{a}_4+\boldsymbol{a}_1$，则 $\boldsymbol{b}_1,\boldsymbol{b}_2,\boldsymbol{b}_3,\boldsymbol{b}_4$ 恒线性相关。`,
      ans: true,
      exp: String.raw`四个向量首尾相接。取交替的正负号，$b_1-b_2+b_3-b_4=0$，每个$a_i$都恰好被抵消一次。`,
      rubric: []
    },
    {
      id: 'o-ch4-1-q10',
      src: 'ch4-1-q10',
      point: ['第4章 向量组的线性相关性', '向量组的线性相关性'],
      type: 'tf',
      score: 2,
      q: String.raw`判断：若 $\boldsymbol{a}_1,\boldsymbol{a}_2,\cdots,\boldsymbol{a}_r$ 线性无关，$\boldsymbol{b}_i=\boldsymbol{a}_1+\cdots+\boldsymbol{a}_i$，则 $\boldsymbol{b}_1,\boldsymbol{b}_2,\cdots,\boldsymbol{b}_r$ 也线性无关。`,
      ans: true,
      exp: String.raw`相邻两个部分和相减得到$a_i=b_i-b_{i-1}$，另有$a_1=b_1$。所以新组能张成原来的$r$维空间，且只有$r$个向量，必无关。`,
      rubric: []
    },
    {
      id: 'o-ch4-1-q11',
      src: 'ch4-1-q11',
      point: ['第4章 向量组的线性相关性', '向量组的线性相关性'],
      type: 'tf',
      score: 2,
      q: String.raw`判断：若 $\boldsymbol{a}_1,\boldsymbol{a}_2,\boldsymbol{a}_3$ 线性无关，$\boldsymbol{b}_1=\boldsymbol{a}_1-\boldsymbol{a}_2,\ \boldsymbol{b}_2=2\boldsymbol{a}_2+\boldsymbol{a}_3,\ \boldsymbol{b}_3=\boldsymbol{a}_1+\boldsymbol{a}_2+\boldsymbol{a}_3$，则 $\boldsymbol{b}_1,\boldsymbol{b}_2,\boldsymbol{b}_3$ 线性相关。`,
      ans: true,
      exp: String.raw`直接相加：$b_1+b_2=(a_1-a_2)+(2a_2+a_3)=a_1+a_2+a_3=b_3$。这个关系本身就足够，甚至用不到原组无关。`,
      rubric: []
    },
    {
      id: 'o-ch4-1-q14-s1',
      src: 'ch4-1-q14',
      point: ['第4章 向量组的线性相关性', '向量组的秩与最大无关组'],
      type: 'fill',
      auto: false,
      score: 5,
      q: String.raw`利用初等行变换求下列矩阵的列向量组的一个最大无关组，并把其余列向量用最大无关组线性表示：
$$\begin{pmatrix} 25 & 31 & 17 & 43 \\ 75 & 94 & 53 & 132 \\ 75 & 94 & 54 & 134 \\ 25 & 32 & 20 & 48 \end{pmatrix}$$
______`,
      ans: String.raw`可取原矩阵前三列$a_1,a_2,a_3$。$a_4=\frac85a_1-a_2+2a_3$。`,
      exp: String.raw`先把第一列主元下方消成零。用第二行消去下两行的第二个数后，它们都成了$(0,0,1,2)$。继续化简得到三个主元，第四列变为$(8/5,-1,2,0)^T$。把系数代回原列，第一项应为$40-31+34=43$。`,
      rubric: []
    },
    {
      id: 'o-ch4-1-q14-s2',
      src: 'ch4-1-q14',
      point: ['第4章 向量组的线性相关性', '向量组的秩与最大无关组'],
      type: 'choice',
      score: 5,
      q: String.raw`以$a_j$表示矩阵的第$j$列。已知前三列为一个最大无关组，下列表示正确的是（　）。
$$\begin{pmatrix}1&1&2&2&1\\0&2&1&5&-1\\2&0&3&-1&3\\1&1&0&4&-1\end{pmatrix}$$`,
      opts: [String.raw`$a_4=a_1+3a_2-a_3,\ a_5=a_3-a_2$`, String.raw`$a_4=a_1+3a_2+a_3,\ a_5=a_3-a_2$`, String.raw`$a_4=a_1+3a_2-a_3,\ a_5=a_2-a_3$`, String.raw`$a_4=a_1-3a_2+a_3,\ a_5=a_2+a_3$`],
      ans: 'A',
      exp: String.raw`由第四行减第一行，读出$a_4,a_5$沿$a_3$方向的系数分别为$-1,1$。再由第二行解得$a_2$的系数为$3,-1$，用第一行补出$a_1$的系数为$1,0$。`,
      rubric: []
    },
    {
      id: 'o-ch4-1-q15',
      src: 'ch4-1-q15',
      point: ['第4章 向量组的线性相关性', '向量组的线性相关性'],
      type: 'fill',
      score: 2,
      q: String.raw`向量$(a,3,1)^T,(2,b,3)^T,(1,2,1)^T,(2,3,1)^T$组成的向量组秩为2，则$a+b=$______。`,
      ans: String.raw`7`,
      exp: String.raw`后两列不成比例，恰好张成平面$y=x+z$。前两列也得在其中，故$3=a+1$，$b=2+3$，相加得7。`,
      rubric: []
    },
    {
      id: 'o-ch4-1-q17',
      src: 'ch4-1-q17',
      point: ['第4章 向量组的线性相关性', '向量组的秩与最大无关组'],
      type: 'tf',
      score: 2,
      q: String.raw`判断：$n$ 维向量组 $\boldsymbol{a}_1,\boldsymbol{a}_2,\cdots,\boldsymbol{a}_n$ 线性无关的充分必要条件是任一 $n$ 维向量都可由它们线性表示。`,
      ans: true,
      exp: String.raw`令这些向量组成方阵$A$。线性无关等价于$A$可逆，进而等价于对任意$b$，$Ax=b$都有解。向量个数恰好等于维数是关键。`,
      rubric: []
    },
    {
      id: 'o-ch4-1-q18',
      src: 'ch4-1-q18',
      point: ['第4章 向量组的线性相关性', '向量组的秩与最大无关组'],
      type: 'tf',
      score: 2,
      q: String.raw`判断：若向量组 $\boldsymbol{a}_1,\boldsymbol{a}_2,\cdots,\boldsymbol{a}_m$ 线性相关且 $\boldsymbol{a}_1\ne\boldsymbol{0}$，则存在某个 $\boldsymbol{a}_k$（$2\leqslant k\leqslant m$）可由 $\boldsymbol{a}_1,\cdots,\boldsymbol{a}_{k-1}$ 线性表示。`,
      ans: true,
      exp: String.raw`找一组不全为零的系数使$\sum c_i a_i=0$。末个非零系数的下标$k$不能是1，否则$a_1=0$。将其余项移到右边，除以$c_k$即可。`,
      rubric: []
    },
    {
      id: 'o-ch4-1-q20-s1',
      src: 'ch4-1-q20',
      point: ['第4章 向量组的线性相关性', '向量组的秩与最大无关组'],
      type: 'choice',
      score: 5,
      q: String.raw`设$x,Ax,A^2x$线性无关，$A^3x=3Ax-A^2x$，$P=(x,Ax,A^2x)$。若$AP=PB$，则$B$的第三列是（　）。`,
      opts: [String.raw`$(0,1,0)^T$`, String.raw`$(3,-1,0)^T$`, String.raw`$(0,-1,3)^T$`, String.raw`$(0,3,-1)^T$`],
      ans: 'D',
      exp: String.raw`$AP$第三列是$A^3x$。它在$P$三列下的展开为$0x+3Ax-A^2x$，按列的顺序读出系数。首项的零不能漏。`,
      rubric: []
    },
    {
      id: 'o-ch4-1-q20-s2',
      src: 'ch4-1-q20',
      point: ['第4章 向量组的线性相关性', '向量组的秩与最大无关组'],
      type: 'fill',
      auto: false,
      score: 5,
      q: String.raw`已知 3 阶矩阵 $\boldsymbol{A}$ 与 3 维列向量 $\boldsymbol{x}$ 满足 $\boldsymbol{A}^3\boldsymbol{x}=3\boldsymbol{Ax}-\boldsymbol{A}^2\boldsymbol{x}$，且向量组 $\boldsymbol{x},\boldsymbol{Ax},\boldsymbol{A}^2\boldsymbol{x}$ 线性无关.
求 $|\boldsymbol{A}|$.
______`,
      ans: String.raw`$|A|=0$。`,
      exp: String.raw`将等式移项并提出$A$，得到$A(A^2x+Ax-3x)=0$。括号内是三个无关向量的非平凡组合，一定非零。因此$A$有非零核，不能可逆。`,
      rubric: []
    },
    {
      id: 'o-ch4-1-q21-s1',
      src: 'ch4-1-q21',
      point: ['第4章 向量组的线性相关性', '线性方程组解的结构'],
      type: 'choice',
      score: 3,
      q: String.raw`方程组$x_1-8x_2+10x_3+2x_4=0$，$2x_1+4x_2+5x_3-x_4=0$，$3x_1+8x_2+6x_3-2x_4=0$的一个解是$(0,1,0,4)^T$。能与它组成基础解系的另一个解是（　）。`,
      opts: [String.raw`$(-4,0,1,3)^T$`, String.raw`$(-4,0,1,-3)^T$`, String.raw`$(0,2,0,8)^T$`, String.raw`$(4,0,1,-3)^T$`],
      ans: 'B',
      exp: String.raw`消元得$x_1=-4x_3$、$x_4=4x_2-3x_3$。已知解对应$(x_2,x_3)=(1,0)$，再取$(0,1)$就有第二个独立方向。已知解的两倍虽然也满足方程，却不能扩充解系。`,
      rubric: []
    },
    {
      id: 'o-ch4-1-q21-s2',
      src: 'ch4-1-q21',
      point: ['第4章 向量组的线性相关性', '线性方程组解的结构'],
      type: 'fill',
      auto: false,
      score: 3,
      q: String.raw`求下列齐次线性方程组的基础解系：
$$\begin{cases} 2x_1-3x_2-2x_3+\ \ x_4=0, \\ 3x_1+5x_2+4x_3-2x_4=0, \\ 8x_1+7x_2+6x_3-3x_4=0; \end{cases}$$
______`,
      ans: String.raw`例如$(1,7,0,19)^T$和$(0,0,1,2)^T$。`,
      exp: String.raw`第二式加2倍第一式消掉后两项，得到$x_2=7x_1$。第三式加3倍第一式给出同一条件。回代有$x_4=19x_1+2x_3$，分别取$x_1,x_3$为自由变量就能构造两个无关解。`,
      rubric: []
    },
    {
      id: 'o-ch4-1-q21-s3',
      src: 'ch4-1-q21',
      point: ['第4章 向量组的线性相关性', '线性方程组解的结构'],
      type: 'choice',
      score: 3,
      q: String.raw`设$n\ge2$。方程$nx_1+(n-1)x_2+\cdots+2x_{n-1}+x_n=0$的基础解系可取为（　）。以下每组选取$i=1,\ldots,n-1$，$e_i$为单位坐标向量。`,
      opts: [String.raw`$e_i+(n+1-i)e_n$`, String.raw`$e_i-(n-i)e_n$`, String.raw`$e_i-(n+1-i)e_n$`, String.raw`$e_i-ie_n$`],
      ans: 'C',
      exp: String.raw`$x_i$的系数是$n+1-i$。取$x_i=1$，其余前$n-1$项取0，最后一项就得取$-(n+1-i)$。前$n-1$行构成单位阵，所以这$n-1$个解无关。`,
      rubric: []
    },
    {
      id: 'o-ch4-1-q24-s1',
      src: 'ch4-1-q24',
      point: ['第4章 向量组的线性相关性', '线性方程组解的结构'],
      type: 'fill',
      auto: false,
      score: 5,
      q: String.raw`设四元齐次线性方程组
$$\mathrm{I}:\begin{cases} x_1+x_2=0, \\ x_2-x_4=0; \end{cases}\qquad \mathrm{II}:\begin{cases} x_1-x_2+x_3=0, \\ x_2-x_3+x_4=0, \end{cases}$$
求
方程组 $\mathrm{I}$ 与 $\mathrm{II}$ 的基础解系
______`,
      ans: String.raw`第一组可取$(-1,1,0,1)^T,(0,0,1,0)^T$；第二组可取$(1,1,0,-1)^T,(-1,0,1,1)^T$。`,
      exp: String.raw`两组都令$x_2=s,x_3=t$，则第一组通解为$(-s,s,t,s)^T$，第二组为$(s-t,s,t,t-s)^T$。分别读出两个自由参数的系数向量即可。选不同的基也可以。`,
      rubric: []
    },
    {
      id: 'o-ch4-1-q24-s2',
      src: 'ch4-1-q24',
      point: ['第4章 向量组的线性相关性', '线性方程组解的结构'],
      type: 'choice',
      score: 5,
      q: String.raw`设四元齐次线性方程组
$$\mathrm{I}:\begin{cases} x_1+x_2=0, \\ x_2-x_4=0; \end{cases}\qquad \mathrm{II}:\begin{cases} x_1-x_2+x_3=0, \\ x_2-x_3+x_4=0, \end{cases}$$
求
$\mathrm{I}$ 与 $\mathrm{II}$ 的公共解.
（　）`,
      opts: [String.raw`$k(-1,1,0,1)^T$`, String.raw`$k(1,1,2,1)^T$`, String.raw`$k(-1,1,2,1)^T$`, String.raw`$k(-1,1,1,1)^T$`],
      ans: 'C',
      exp: String.raw`第一组限制$x_1=-x_2$和$x_4=x_2$。代入第二组的两条方程，均得$x_3=2x_2$。取$x_2=k$，其中$k$为任意实数。`,
      rubric: []
    },
    {
      id: 'o-ch4-1-q25',
      src: 'ch4-1-q25',
      point: ['第4章 向量组的线性相关性', '向量组的秩与最大无关组'],
      type: 'tf',
      score: 2,
      q: String.raw`判断：若 $n$ 阶矩阵 $\boldsymbol{A}$ 满足 $\boldsymbol{A}^2=\boldsymbol{A}$，则 $R(\boldsymbol{A})+R(\boldsymbol{A}-\boldsymbol{E})<n$。`,
      ans: false,
      exp: String.raw`$A(A-E)=O$给出$R(A)+R(A-E)\le n$。另一方面$A-(A-E)=E$，两项的秩之和至少为$n$。两边夹住，只能等于$n$。`,
      rubric: []
    },
    {
      id: 'o-ch4-1-q26',
      src: 'ch4-1-q26',
      point: ['第4章 向量组的线性相关性', '向量组的秩与最大无关组'],
      type: 'choice',
      score: 3,
      q: String.raw`实方阵$A$的阶数$n\ge3$，$A^*$是它的伴随矩阵。若$R(A)=n-1$，则$R(A^*)=$（　）。`,
      opts: [String.raw`$n-1$`, String.raw`$0$`, String.raw`$n$`, String.raw`$1$`],
      ans: 'D',
      exp: String.raw`至少有一个$n-1$阶子式不为零，所以伴随矩阵非零。$AA^*=O$又说明它的每一列都在一维的零空间里，故秩至多为1。`,
      rubric: []
    },
    {
      id: 'o-ch4-1-q27-s1',
      src: 'ch4-1-q27',
      point: ['第4章 向量组的线性相关性', '线性方程组解的结构'],
      type: 'fill',
      auto: false,
      score: 5,
      q: String.raw`求下列非齐次线性方程组的一个解及对应的齐次线性方程组的基础解系：
$$\begin{cases} x_1+\ \ x_2\ \ \ \ \ \ \ \ \ \ \ \ =5, \\ 2x_1+\ \ x_2+\ \ x_3+2x_4=1, \\ 5x_1+3x_2+2x_3+2x_4=3; \end{cases}$$
______`,
      ans: String.raw`特解可取$(-8,13,0,2)^T$，对应齐次方程组的基础解系可取$(-1,1,1,0)^T$。`,
      exp: String.raw`消元得$x_4=2$、$x_2=13+x_3$、$x_1=-8-x_3$。让$x_3$从0增加到1，解的改变量才是齐次解。直接把$x_3=1$时的非齐次解拿来当基础解系会出错。`,
      rubric: []
    },
    {
      id: 'o-ch4-1-q27-s2',
      src: 'ch4-1-q27',
      point: ['第4章 向量组的线性相关性', '线性方程组解的结构'],
      type: 'choice',
      score: 5,
      q: String.raw`已知方程组$x_1-5x_2+2x_3-3x_4=11$，$5x_1+3x_2+6x_3-x_4=-1$，$2x_1+4x_2+2x_3+x_4=-6$有特解$(1,-2,0,0)^T$。令$x_3$增加7且保持$x_4=0$，解向量的改变量为（　）。`,
      opts: [String.raw`$(9,-1,7,0)^T$`, String.raw`$(-8,-1,7,0)^T$`, String.raw`$(-9,-1,7,0)^T$`, String.raw`$(-9,1,7,0)^T$`],
      ans: 'D',
      exp: String.raw`两个解作差后，右端变为零。写改变量为$(u,v,7,0)^T$，前两式化为$u-5v=-14$和$5u+3v=-42$。得$v=1,u=-9$。加回特解才是新的解。`,
      rubric: []
    },
    {
      id: 'o-ch4-1-q29-s1',
      src: 'ch4-1-q29',
      point: ['第4章 向量组的线性相关性', '线性方程组解的结构'],
      type: 'fill',
      auto: false,
      score: 3,
      q: String.raw`设有向量组 $A:\boldsymbol{a}_1=\begin{pmatrix} \alpha \\ 2 \\ 10 \end{pmatrix},\ \boldsymbol{a}_2=\begin{pmatrix} -2 \\ 1 \\ 5 \end{pmatrix},\ \boldsymbol{a}_3=\begin{pmatrix} -1 \\ 1 \\ 4 \end{pmatrix}$ 及向量 $\boldsymbol{b}=\begin{pmatrix} 1 \\ \beta \\ -1 \end{pmatrix}$，
问 $\alpha,\beta$ 为何值时
向量 $\boldsymbol{b}$ 不能由向量组 $A$ 线性表示
______`,
      ans: String.raw`$\alpha=-4$且$\beta\ne0$。`,
      exp: String.raw`系数行列式是$-\alpha-4$，非零时一定能表示。若$\alpha=-4$，系数阵满足第一行减3倍第二行再加第三行为零，右端同样运算得到$-3\beta$。它非零时矛盾，为零时另两行独立，方程相容。`,
      rubric: []
    },
    {
      id: 'o-ch4-1-q29-s2',
      src: 'ch4-1-q29',
      point: ['第4章 向量组的线性相关性', '线性方程组解的结构'],
      type: 'choice',
      score: 3,
      q: String.raw`设有向量组 $A:\boldsymbol{a}_1=\begin{pmatrix} \alpha \\ 2 \\ 10 \end{pmatrix},\ \boldsymbol{a}_2=\begin{pmatrix} -2 \\ 1 \\ 5 \end{pmatrix},\ \boldsymbol{a}_3=\begin{pmatrix} -1 \\ 1 \\ 4 \end{pmatrix}$ 及向量 $\boldsymbol{b}=\begin{pmatrix} 1 \\ \beta \\ -1 \end{pmatrix}$，
问 $\alpha,\beta$ 为何值时
向量 $\boldsymbol{b}$ 能由向量组 $A$ 线性表示，且表示式惟一
（　）`,
      opts: [String.raw`$\alpha=-4,\ \beta=0$`, String.raw`$\alpha=-4,\ \beta\ne0$`, String.raw`$\beta=0$，$\alpha$任意`, String.raw`$\alpha\ne-4$，$\beta$任意`],
      ans: 'D',
      exp: String.raw`表示唯一需要三个系数都能唯一解出。系数矩阵行列式为$-\alpha-4$，所以只取决于$\alpha$。$\beta$在右端向量里，不影响可逆性。`,
      rubric: []
    },
    {
      id: 'o-ch4-1-q29-s3',
      src: 'ch4-1-q29',
      point: ['第4章 向量组的线性相关性', '线性方程组解的结构'],
      type: 'fill',
      auto: false,
      score: 3,
      q: String.raw`设有向量组 $A:\boldsymbol{a}_1=\begin{pmatrix} \alpha \\ 2 \\ 10 \end{pmatrix},\ \boldsymbol{a}_2=\begin{pmatrix} -2 \\ 1 \\ 5 \end{pmatrix},\ \boldsymbol{a}_3=\begin{pmatrix} -1 \\ 1 \\ 4 \end{pmatrix}$ 及向量 $\boldsymbol{b}=\begin{pmatrix} 1 \\ \beta \\ -1 \end{pmatrix}$，
问 $\alpha,\beta$ 为何值时
向量 $\boldsymbol{b}$ 能由向量组 $A$ 线性表示，且表示式不惟一，并求一般表示式.
______`,
      ans: String.raw`当$\alpha=-4,\beta=0$时，$b=ta_1-(2t+1)a_2+a_3$，$t$为任意实数。`,
      exp: String.raw`行列式为零要求$\alpha=-4$，此时$a_1=2a_2$。$a_2,a_3$独立，按第一、第三分量解得$b=-a_2+a_3$，第二分量要求$\beta=0$。加上$t(a_1-2a_2)$就能列出全部表示。`,
      rubric: []
    },
    {
      id: 'o-ch4-1-q32-s1',
      src: 'ch4-1-q32',
      point: ['第4章 向量组的线性相关性', '线性方程组解的结构'],
      type: 'fill',
      auto: false,
      score: 5,
      q: String.raw`设 $\boldsymbol{\eta}^*$ 是非齐次线性方程组 $\boldsymbol{Ax}=\boldsymbol{b}$ 的一个解，$\boldsymbol{\xi}_1,\boldsymbol{\xi}_2,\cdots,\boldsymbol{\xi}_{n-r}$ 是对应
的齐次线性方程组的一个基础解系，证明
$\boldsymbol{\eta}^*,\boldsymbol{\xi}_1,\cdots,\boldsymbol{\xi}_{n-r}$ 线性无关
______`,
      ans: String.raw`在$c_0\eta^*+\sum c_i\xi_i=0$两边左乘$A$，得$c_0b=0$。由$b\ne0$得$c_0=0$，再由基础解系无关得其余系数全为零。`,
      exp: String.raw`特解和齐次解最大的区别在于被$A$作用后的结果不同。利用这一点就能单独确定特解的系数。`,
      rubric: []
    },
    {
      id: 'o-ch4-1-q32-s2',
      src: 'ch4-1-q32',
      point: ['第4章 向量组的线性相关性', '线性方程组解的结构'],
      type: 'fill',
      auto: false,
      score: 5,
      q: String.raw`设 $\boldsymbol{\eta}^*$ 是非齐次线性方程组 $\boldsymbol{Ax}=\boldsymbol{b}$ 的一个解，$\boldsymbol{\xi}_1,\boldsymbol{\xi}_2,\cdots,\boldsymbol{\xi}_{n-r}$ 是对应
的齐次线性方程组的一个基础解系，证明
$\boldsymbol{\eta}^*,\boldsymbol{\eta}^*+\boldsymbol{\xi}_1,\cdots,\boldsymbol{\eta}^*+\boldsymbol{\xi}_{n-r}$ 线性无关.
______`,
      ans: String.raw`把这些向量排成列，从第2列起各减去第1列，得到特解和基础解系。后者线性无关，因为特解不在零空间内，基础解系则是零空间的一组基。初等列变换保持秩，原向量组也无关。`,
      exp: String.raw`每一列里都有同一个平移量$\eta^*$。保留第一列作基准，其他列与它作差，就能看清新增的每个独立方向。`,
      rubric: []
    },
    {
      id: 'o-ch4-1-q33',
      src: 'ch4-1-q33',
      point: ['第4章 向量组的线性相关性', '线性方程组解的结构'],
      type: 'tf',
      score: 2,
      q: String.raw`判断：设 $\boldsymbol{\eta}_1,\cdots,\boldsymbol{\eta}_s$ 是非齐次线性方程组 $Ax=b$ 的解，若 $k_1+\cdots+k_s=1$，则 $k_1\boldsymbol{\eta}_1+\cdots+k_s\boldsymbol{\eta}_s$ 也是 $Ax=b$ 的解。`,
      ans: true,
      exp: String.raw`各个解左乘$A$都得到相同的$b$，故$A\sum_i k_i\eta_i=(\sum_i k_i)b$。系数和为1，右端才能保持为原来的$b$。`,
      rubric: []
    },
    {
      id: 'o-ch4-1-q35',
      src: 'ch4-1-q35',
      point: ['第4章 向量组的线性相关性', '向量空间'],
      type: 'tf',
      score: 2,
      q: String.raw`判断：集合 $V=\{\boldsymbol{x}=(x_1,\cdots,x_n)^{\mathrm{T}}\mid x_1+\cdots+x_n=1\}$ 对向量加法和数乘封闭，构成向量空间。`,
      ans: false,
      exp: String.raw`取集合中任意一个向量，数乘0得到零向量，分量和变成0，不再满足和为1的条件。仅这一点就足以否定封闭性。`,
      rubric: []
    },
    {
      id: 'o-ch4-1-q38-s1',
      src: 'ch4-1-q38',
      point: ['第4章 向量组的线性相关性', '向量空间'],
      type: 'fill',
      auto: false,
      score: 5,
      q: String.raw`已知 $\mathbb{R}^3$ 的两个基为
$$\boldsymbol{a}_1=\begin{pmatrix} 1 \\ 1 \\ 1 \end{pmatrix},\ \boldsymbol{a}_2=\begin{pmatrix} 1 \\ 0 \\ -1 \end{pmatrix},\ \boldsymbol{a}_3=\begin{pmatrix} 1 \\ 0 \\ 1 \end{pmatrix}\ \text{及}\ \boldsymbol{b}_1=\begin{pmatrix} 1 \\ 2 \\ 1 \end{pmatrix},\ \boldsymbol{b}_2=\begin{pmatrix} 2 \\ 3 \\ 4 \end{pmatrix},\ \boldsymbol{b}_3=\begin{pmatrix} 3 \\ 4 \\ 3 \end{pmatrix},$$
求由基 $\boldsymbol{a}_1,\boldsymbol{a}_2,\boldsymbol{a}_3$ 到基 $\boldsymbol{b}_1,\boldsymbol{b}_2,\boldsymbol{b}_3$ 的过渡矩阵 $\boldsymbol{P}$
______`,
      ans: String.raw`$P=\begin{pmatrix}2&3&4\\0&-1&0\\-1&0&-1\end{pmatrix}$。`,
      exp: String.raw`过渡矩阵的列是新基向量在旧基下的坐标。例如$b_2=3a_1-a_2$，所以第二列是$(3,-1,0)^T$。用$AP=B$核对方向。`,
      rubric: []
    },
    {
      id: 'o-ch4-1-q38-s2',
      src: 'ch4-1-q38',
      point: ['第4章 向量组的线性相关性', '向量空间'],
      type: 'fill',
      auto: false,
      score: 5,
      q: String.raw`已知 $\mathbb{R}^3$ 的两个基为
$$\boldsymbol{a}_1=\begin{pmatrix} 1 \\ 1 \\ 1 \end{pmatrix},\ \boldsymbol{a}_2=\begin{pmatrix} 1 \\ 0 \\ -1 \end{pmatrix},\ \boldsymbol{a}_3=\begin{pmatrix} 1 \\ 0 \\ 1 \end{pmatrix}\ \text{及}\ \boldsymbol{b}_1=\begin{pmatrix} 1 \\ 2 \\ 1 \end{pmatrix},\ \boldsymbol{b}_2=\begin{pmatrix} 2 \\ 3 \\ 4 \end{pmatrix},\ \boldsymbol{b}_3=\begin{pmatrix} 3 \\ 4 \\ 3 \end{pmatrix},$$
设向量 $\boldsymbol{x}$ 在前一基中的坐标为 $(1,1,3)^{\mathrm{T}}$，求它在后一基中的坐标.
______`,
      ans: String.raw`$(-8,-1,5)^T$。`,
      exp: String.raw`旧坐标表示的实际向量为$a_1+a_2+3a_3=(5,1,3)^T$。令$b_1y_1+b_2y_2+b_3y_3$等于这个向量，第三式减第一式得$2y_2=-2$，再代回求另外两个坐标。`,
      rubric: []
    }
  ]
};
