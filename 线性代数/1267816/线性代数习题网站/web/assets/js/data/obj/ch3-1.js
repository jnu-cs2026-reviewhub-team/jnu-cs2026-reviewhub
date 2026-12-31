/* 模拟考试客观题版本：由课后习题就地改造，独立id，src指向原题。 */
export default {
  id: 'o-ch3-1',
  name: '习题三 矩阵的初等变换与线性方程组',
  questions: [
    {
      id: 'o-ch3-1-q1-s1',
      src: 'ch3-1-q1',
      point: ['第3章 矩阵的初等变换与线性方程组', '初等变换与矩阵的秩'],
      type: 'choice',
      score: 3,
      q: String.raw`矩阵$\begin{pmatrix}1&0&2&-1\\2&0&3&1\\3&0&4&3\end{pmatrix}$的行最简形的第一行是（　）。`,
      opts: [String.raw`$(1,0,0,5)$`, String.raw`$(1,0,2,-1)$`, String.raw`$(1,0,0,-7)$`, String.raw`$(1,0,0,3)$`],
      ans: 'A',
      exp: String.raw`第二行减首行的2倍，变号后得到$(0,0,1,-3)$。第三行消元后与它成比例。要得到最简形，还要消掉首行第三列的2，末项变成$-1-2(-3)=5$。`,
      rubric: []
    },
    {
      id: 'o-ch3-1-q1-s2',
      src: 'ch3-1-q1',
      point: ['第3章 矩阵的初等变换与线性方程组', '初等变换与矩阵的秩'],
      type: 'fill',
      auto: false,
      score: 3,
      q: String.raw`用初等行变换把下列矩阵化为行最简形矩阵：
$$\begin{pmatrix} 0 & 2 & -3 & 1 \\ 0 & 3 & -4 & 3 \\ 0 & 4 & -7 & -1 \end{pmatrix};$$
______`,
      ans: String.raw`$\begin{pmatrix}0&1&0&5\\0&0&1&3\\0&0&0&0\end{pmatrix}$。`,
      exp: String.raw`首列全为0，不会出现主元。第二行减首行得到$(0,1,-1,2)$，第三行减首行的2倍再变号得到$(0,0,1,3)$。两者相加消掉第三列的$-1$，原首行也能由它们表示。`,
      rubric: []
    },
    {
      id: 'o-ch3-1-q1-s3',
      src: 'ch3-1-q1',
      point: ['第3章 矩阵的初等变换与线性方程组', '初等变换与矩阵的秩'],
      type: 'choice',
      score: 3,
      q: String.raw`把$\begin{pmatrix}1&-1&3&-4&3\\3&-3&5&-4&1\\2&-2&3&-2&0\\3&-3&4&-2&-1\end{pmatrix}$化为行最简形，非零行依次为（　）。`,
      opts: [String.raw`$(1,-1,3,-4,3),(0,0,1,-2,2)$`, String.raw`$(1,-1,0,2,-3),(0,0,1,-2,2)$`, String.raw`$(1,-1,0,-2,3),(0,0,1,2,-2)$`, String.raw`$(1,0,0,2,-3),(0,1,0,-2,2)$`],
      ans: 'B',
      exp: String.raw`用第一行清掉首列后，其余行都是$(0,0,1,-2,2)$的倍数，这就是第二个主元行。第一行减它的3倍，末两项变成$-4+6=2$和$3-6=-3$。`,
      rubric: []
    },
    {
      id: 'o-ch3-1-q1-s4',
      src: 'ch3-1-q1',
      point: ['第3章 矩阵的初等变换与线性方程组', '初等变换与矩阵的秩'],
      type: 'fill',
      auto: false,
      score: 3,
      q: String.raw`用初等行变换把下列矩阵化为行最简形矩阵：
$$\begin{pmatrix} 2 & 3 & 1 & -3 & -7 \\ 1 & 2 & 0 & -2 & -4 \\ 3 & -2 & 8 & 3 & 0 \\ 2 & -3 & 7 & 4 & 3 \end{pmatrix}.$$
______`,
      ans: String.raw`$\begin{pmatrix}1&0&2&0&-2\\0&1&-1&0&3\\0&0&0&1&4\\0&0&0&0&0\end{pmatrix}$。`,
      exp: String.raw`把第二行换到最上方，以它消掉第一列，得到$(0,-1,1,1,1)$作为下一步的主元行。用它清掉下面第二列的$-8,-7$，两行都变成$(0,0,0,1,4)$。保留一行，向上消元即可。`,
      rubric: []
    },
    {
      id: 'o-ch3-1-q4-s1',
      src: 'ch3-1-q4',
      point: ['第3章 矩阵的初等变换与线性方程组', '初等变换与矩阵的秩'],
      type: 'choice',
      score: 5,
      q: String.raw`设$A=\begin{pmatrix}3&2&1\\3&1&5\\3&2&3\end{pmatrix}$，$A^{-1}$的第三行为（　）。`,
      opts: [String.raw`$(1/2,0,-1/2)$`, String.raw`$(-1/2,0,1/2)$`, String.raw`$(0,-1/2,1/2)$`, String.raw`$(-1,0,1)$`],
      ans: 'B',
      exp: String.raw`用$Ax=b$来看逆阵的行。第三式减第一式正好是$2x_3=b_3-b_1$，解出$x_3$后，$b_1,b_2,b_3$前的系数就是逆阵第三行。`,
      rubric: []
    },
    {
      id: 'o-ch3-1-q4-s2',
      src: 'ch3-1-q4',
      point: ['第3章 矩阵的初等变换与线性方程组', '初等变换与矩阵的秩'],
      type: 'fill',
      auto: false,
      score: 5,
      q: String.raw`试利用矩阵的初等变换，求下列方阵的逆矩阵：
$$\begin{pmatrix} 3 & -2 & 0 & -1 \\ 0 & 2 & 2 & 1 \\ 1 & -2 & -3 & -2 \\ 0 & 1 & 2 & 1 \end{pmatrix}.$$
______`,
      ans: String.raw`$\begin{pmatrix}1&1&-2&-4\\0&1&0&-1\\-1&-1&3&6\\2&1&-6&-10\end{pmatrix}$。`,
      exp: String.raw`设$Ax=b$。第二式减第四式得$x_2=b_2-b_4$，第四式给$2x_3+x_4=2b_4-b_2$。代入另外两式，化为$3x_1+2x_3=b_1+b_2$、$x_1+x_3=b_3+2b_4$。解出各个$x_i$，按行读出$b$的系数。`,
      rubric: []
    },
    {
      id: 'o-ch3-1-q5',
      src: 'ch3-1-q5',
      point: ['第3章 矩阵的初等变换与线性方程组', '线性方程组的解'],
      type: 'choice',
      score: 2,
      q: String.raw`方程组$x_1+x_2+x_3=2$，$x_1+2x_2+4x_3=3$，$x_1+3x_2+9x_3=5$的解为（　）。`,
      opts: [String.raw`$(2,1/2,-1/2)^T$`, String.raw`$(1,1/2,1/2)^T$`, String.raw`$(2,-1/2,1/2)^T$`, String.raw`$(2,-1,1)^T$`],
      ans: 'C',
      exp: String.raw`相邻两式相减得到$x_2+3x_3=1$与$x_2+5x_3=2$，再作差得$2x_3=1$。逐步回代，$x_2=1-3/2=-1/2$，$x_1=2$。`,
      rubric: []
    },
    {
      id: 'o-ch3-1-q6-s1',
      src: 'ch3-1-q6',
      point: ['第3章 矩阵的初等变换与线性方程组', '初等变换与矩阵的秩'],
      type: 'choice',
      score: 4,
      q: String.raw`设$A=\begin{pmatrix}4&1&-2\\2&2&1\\3&1&-1\end{pmatrix}$，$B=\begin{pmatrix}1&-3\\2&2\\3&-1\end{pmatrix}$。若$AX=B$，则$X$是（　）。`,
      opts: [String.raw`$\begin{pmatrix}10&2\\-15&-3\\12&4\end{pmatrix}$`, String.raw`$\begin{pmatrix}10&2\\15&3\\12&4\end{pmatrix}$`, String.raw`$\begin{pmatrix}2&10\\-3&-15\\4&12\end{pmatrix}$`, String.raw`$\begin{pmatrix}10&2\\-15&-3\\12&-4\end{pmatrix}$`],
      ans: 'A',
      exp: String.raw`把$B$的两列同时接到$A$右侧消元，或左乘$A^{-1}=\begin{pmatrix}-3&-1&5\\5&2&-8\\-4&-1&6\end{pmatrix}$。例如新首行等于$-3(1,-3)-(2,2)+5(3,-1)=(10,2)$，再算另外两行。`,
      rubric: []
    },
    {
      id: 'o-ch3-1-q6-s2',
      src: 'ch3-1-q6',
      point: ['第3章 矩阵的初等变换与线性方程组', '初等变换与矩阵的秩'],
      type: 'fill',
      auto: false,
      score: 4,
      q: String.raw`设 $\boldsymbol{A}=\begin{pmatrix} 0 & 2 & 1 \\ 2 & -1 & 3 \\ -3 & 3 & -4 \end{pmatrix},\boldsymbol{B}=\begin{pmatrix} 1 & 2 & 3 \\ 2 & -3 & 1 \end{pmatrix}$，求 $\boldsymbol{X}$ 使 $\boldsymbol{XA}=\boldsymbol{B}$
______`,
      ans: String.raw`$X=\begin{pmatrix}2&-1&-1\\-4&7&4\end{pmatrix}$。`,
      exp: String.raw`$A$在右边，故应算$BA^{-1}$。对$(A\mid E)$消元得$A^{-1}=\begin{pmatrix}-5&11&7\\-1&3&2\\3&-6&-4\end{pmatrix}$。左乘$B$后第一行是逆阵三行按$1,2,3$加权的和，第二行按$2,-3,1$加权。`,
      rubric: []
    },
    {
      id: 'o-ch3-1-q6-s3',
      src: 'ch3-1-q6',
      point: ['第3章 矩阵的初等变换与线性方程组', '初等变换与矩阵的秩'],
      type: 'choice',
      score: 4,
      q: String.raw`设$A=\begin{pmatrix}1&-1&0\\0&1&-1\\-1&0&1\end{pmatrix}$，$AX=2X+A$。则$X$为（　）。`,
      opts: [String.raw`$\begin{pmatrix}0&-1&1\\1&0&-1\\-1&1&0\end{pmatrix}$`, String.raw`$\begin{pmatrix}0&1&-1\\-1&0&1\\1&-1&0\end{pmatrix}$`, String.raw`$\begin{pmatrix}1&-1&0\\0&1&-1\\-1&0&1\end{pmatrix}$`, String.raw`$\begin{pmatrix}0&1&1\\1&0&1\\1&1&0\end{pmatrix}$`],
      ans: 'B',
      exp: String.raw`移项得$(A-2E)X=A$。左边系数矩阵的行列式是$-2$，故解唯一。若把$X$的三行记为$u,v,w$，则$-u-v=(1,-1,0)$、$-v-w=(0,1,-1)$、$-u-w=(-1,0,1)$。三式相加得$u+v+w=0$，代回就能逐行读出答案。`,
      rubric: []
    },
    {
      id: 'o-ch3-1-q7',
      src: 'ch3-1-q7',
      point: ['第3章 矩阵的初等变换与线性方程组', '初等变换与矩阵的秩'],
      type: 'tf',
      score: 2,
      q: String.raw`判断：秩为 $r$ 的矩阵中必有等于 $0$ 的 $r$ 阶子式。`,
      ans: false,
      exp: String.raw`取$r$阶单位阵。秩为$r$，却只有一个$r$阶子式，值为1。秩的定义要求存在非零的$r$阶子式，允许其他同阶子式有零值，也允许一个零值都没有。`,
      rubric: []
    },
    {
      id: 'o-ch3-1-q8',
      src: 'ch3-1-q8',
      point: ['第3章 矩阵的初等变换与线性方程组', '初等变换与矩阵的秩'],
      type: 'choice',
      score: 2,
      q: String.raw`从矩阵$A$中划去一行得到$B$，下列关系恒成立的是（　）。`,
      opts: [String.raw`$R(A)-1\le R(B)\le R(A)$`, String.raw`$R(B)=R(A)-1$`, String.raw`$R(B)=R(A)$`, String.raw`$R(B)\ge R(A)+1$`],
      ans: 'A',
      exp: String.raw`若删去的一行可以由其他行表示，行空间保持不变。若它独立于其余各行，行空间恰好少一个维度。删一行只会出现这两种情况。`,
      rubric: []
    },
    {
      id: 'o-ch3-1-q10',
      src: 'ch3-1-q10',
      point: ['第3章 矩阵的初等变换与线性方程组', '初等变换与矩阵的秩'],
      type: 'choice',
      score: 2,
      q: String.raw`矩阵 $\begin{pmatrix}3&1&0&2\\1&-1&2&-1\\1&3&-4&4\end{pmatrix}$ 的秩为（　）。`,
      opts: [String.raw`$3$`, String.raw`$0$`, String.raw`$2$`, String.raw`$1$`],
      ans: 'C',
      exp: String.raw`第三行等于第一行减去第二行的2倍，秩至多为2。左上角二阶子式$3(-1)-1=-4\ne0$，给出两个独立方向，所以秩恰为2。`,
      rubric: []
    },
    {
      id: 'o-ch3-1-q11',
      src: 'ch3-1-q11',
      point: ['第3章 矩阵的初等变换与线性方程组', '初等变换与矩阵的秩'],
      type: 'tf',
      score: 2,
      q: String.raw`判断：两个同阶方阵等价的充要条件是它们的秩与迹分别相等。`,
      ans: false,
      exp: String.raw`把$E_2$的第一行乘2便得到$\operatorname{diag}(2,1)$，两者等价且秩都为2，迹却分别是2和3。等价只要求同型同秩，相似才一定保迹。`,
      rubric: []
    },
    {
      id: 'o-ch3-1-q12',
      src: 'ch3-1-q12',
      point: ['第3章 矩阵的初等变换与线性方程组', '初等变换与矩阵的秩'],
      type: 'choice',
      score: 2,
      q: String.raw`设 $\boldsymbol{A}=\begin{pmatrix}1&-2&3k\\-1&2k&-3\\k&-2&3\end{pmatrix}$，使 $R(\boldsymbol{A})=1$ 的 $k$ 值为（　）。`,
      opts: [String.raw`$0$`, String.raw`$1$`, String.raw`$-2$`, String.raw`$3$`],
      ans: 'B',
      exp: String.raw`若秩为1，左上角二阶子式$2k-2$必须为0，故只能取$k=1$。代回后第二行等于第一行的相反数，第三行等于第一行，且第一行非零，条件确实满足。`,
      rubric: []
    },
    {
      id: 'o-ch3-1-q13-s1',
      src: 'ch3-1-q13',
      point: ['第3章 矩阵的初等变换与线性方程组', '线性方程组的解'],
      type: 'fill',
      auto: false,
      score: 3,
      q: String.raw`求解下列齐次线性方程组：
$$\begin{cases} x_1+x_2+2x_3-\ \ x_4=0, \\ 2x_1+x_2+\ \ x_3-\ \ x_4=0, \\ 2x_1+2x_2+x_3+2x_4=0; \end{cases}$$
______`,
      ans: String.raw`$x=t(4,-9,4,3)^T$，$t\in\mathbb R$。`,
      exp: String.raw`第二式减去第一式得$x_1=x_3$，第三式减第一式的2倍得到$3x_3=4x_4$。为避免分数，设$x_4=3t$，则$x_1=x_3=4t$，第一式给出$x_2=-9t$。`,
      rubric: []
    },
    {
      id: 'o-ch3-1-q13-s2',
      src: 'ch3-1-q13',
      point: ['第3章 矩阵的初等变换与线性方程组', '线性方程组的解'],
      type: 'choice',
      score: 3,
      q: String.raw`齐次方程组$\begin{cases}x_1+2x_2+x_3-x_4=0\\3x_1+6x_2-x_3-3x_4=0\\5x_1+10x_2+x_3-5x_4=0\end{cases}$中，取$x_2=s,x_4=t$，则$(x_1,x_3)$为（　）。`,
      opts: [String.raw`$(2s-t,0)$`, String.raw`$(-2s+t,0)$`, String.raw`$(-2s,t)$`, String.raw`$(-2s-t,0)$`],
      ans: 'B',
      exp: String.raw`用第二式减去第一式的3倍，得到$-4x_3=0$。第三式减第一式的5倍给出同样的约束。第一式只剩$x_1+2s-t=0$。`,
      rubric: []
    },
    {
      id: 'o-ch3-1-q13-s3',
      src: 'ch3-1-q13',
      point: ['第3章 矩阵的初等变换与线性方程组', '线性方程组的解'],
      type: 'fill',
      auto: false,
      score: 3,
      q: String.raw`求齐次方程组的通解______。
$$\begin{cases}2x_1+3x_2-x_3-7x_4=0\\3x_1+x_2+2x_3-7x_4=0\\4x_1+x_2-3x_3+6x_4=0\\x_1-2x_2+5x_3-5x_4=0.\end{cases}$$`,
      ans: String.raw`$x=t(-1,7,5,2)^T$，$t\in\mathbb R$。`,
      exp: String.raw`末式中$x_1$的系数是1。用它消去前两式的$x_1$后得到$7x_2-11x_3+3x_4=0$及$7x_2-13x_3+8x_4=0$。相减得$2x_3=5x_4$。取$x_4=2t$再回代，解也满足第三式。`,
      rubric: []
    },
    {
      id: 'o-ch3-1-q13-s4',
      src: 'ch3-1-q13',
      point: ['第3章 矩阵的初等变换与线性方程组', '线性方程组的解'],
      type: 'choice',
      score: 3,
      q: String.raw`设$\begin{cases}3x_1+4x_2-5x_3+7x_4=0\\2x_1-3x_2+3x_3-2x_4=0\\4x_1+11x_2-13x_3+16x_4=0\\7x_1-2x_2+x_3+3x_4=0\end{cases}$。若$x_3=0,x_4=17$，则$(x_1,x_2)$为（　）。`,
      opts: [String.raw`$(13,20)$`, String.raw`$(3,19)$`, String.raw`$(-13,20)$`, String.raw`$(-13,-20)$`],
      ans: 'D',
      exp: String.raw`第三、四行分别等于$2R_1-R_2$和$R_1+2R_2$。前两式代入已知值得$3x_1+4x_2=-119$，$2x_1-3x_2=34$。第一式乘3、第二式乘4后相加，得$17x_1=-221$，回代得$x_2=-20$。`,
      rubric: []
    },
    {
      id: 'o-ch3-1-q14-s1',
      src: 'ch3-1-q14',
      point: ['第3章 矩阵的初等变换与线性方程组', '线性方程组的解'],
      type: 'fill',
      auto: false,
      score: 3,
      q: String.raw`求解下列非齐次线性方程组：
$$\begin{cases} 4x_1+2x_2-\ \ x_3=2, \\ 3x_1-\ \ x_2+2x_3=10, \\ 11x_1+3x_2\ \ \ \ \ \ \ =8; \end{cases}$$
______`,
      ans: String.raw`无解。`,
      exp: String.raw`第一式乘2再加第二式，左边恰好变成第三式的$11x_1+3x_2$，右边却是$2\times2+10=14$，和第三式的8冲突。增广矩阵中会出现矛盾行。`,
      rubric: []
    },
    {
      id: 'o-ch3-1-q14-s2',
      src: 'ch3-1-q14',
      point: ['第3章 矩阵的初等变换与线性方程组', '线性方程组的解'],
      type: 'choice',
      score: 3,
      q: String.raw`方程组$\begin{cases}2x+3y+z=4\\x-2y+4z=-5\\3x+8y-2z=13\\4x-y+9z=-6\end{cases}$的通解为（　），其中$t\in\mathbb R$。`,
      opts: [String.raw`$(1-2t,2+t,t)^T$`, String.raw`$(-1+2t,2+t,t)^T$`, String.raw`$(-1-2t,2+t,t)^T$`, String.raw`$(-1-2t,2-t,t)^T$`],
      ans: 'C',
      exp: String.raw`第一式减第二式的2倍得$7y-7z=14$，所以$y=z+2$。代回第二式得$x=-1-2z$。后两式分别是前两式的$2R_1-R_2$和$R_1+2R_2$，对$z$没有新限制。`,
      rubric: []
    },
    {
      id: 'o-ch3-1-q14-s3',
      src: 'ch3-1-q14',
      point: ['第3章 矩阵的初等变换与线性方程组', '线性方程组的解'],
      type: 'fill',
      auto: false,
      score: 3,
      q: String.raw`求解下列非齐次线性方程组：
$$\begin{cases} 2x+y-z+w=1, \\ 4x+2y-2z+w=2, \\ 2x+y-z-w=1; \end{cases}$$
______`,
      ans: String.raw`$(x,y,z,w)^T=(s,1-2s+t,t,0)^T$，$s,t\in\mathbb R$。`,
      exp: String.raw`第一、三式左右相减直接得到$2w=0$。代入后第二式恰好是第一式的两倍，只剩$2x+y-z=1$。任选$x,z$为自由变量即可表示$y$。`,
      rubric: []
    },
    {
      id: 'o-ch3-1-q14-s4',
      src: 'ch3-1-q14',
      point: ['第3章 矩阵的初等变换与线性方程组', '线性方程组的解'],
      type: 'choice',
      score: 3,
      q: String.raw`方程组$\begin{cases}2x+y-z+w=1\\3x-2y+z-3w=4\\x+4y-3z+5w=-2\end{cases}$中，令$z=s,w=t$，则$(7x,7y)$为（　）。`,
      opts: [String.raw`$(6-s-t,-5+5s-9t)$`, String.raw`$(6+s+t,5-5s+9t)$`, String.raw`$(6+s-t,-5+5s+9t)$`, String.raw`$(6+s+t,-5+5s-9t)$`],
      ans: 'D',
      exp: String.raw`前两式按$2R_1+R_2$组合得$7x-z-w=6$，按$3R_1-2R_2$组合得$7y-5z+9w=-5$。第三式为$2R_1-R_2$，没有新约束。`,
      rubric: []
    },
    {
      id: 'o-ch3-1-q20',
      src: 'ch3-1-q20',
      point: ['第3章 矩阵的初等变换与线性方程组', '初等变换与矩阵的秩'],
      type: 'tf',
      score: 2,
      q: String.raw`判断：$R(\boldsymbol{A})=2$ 的充分必要条件是存在非零列向量 $\boldsymbol{a}$ 与非零行向量 $\boldsymbol{b}^{\mathrm{T}}$，使 $\boldsymbol{A}=\boldsymbol{ab}^{\mathrm{T}}$。`,
      ans: false,
      exp: String.raw`外积$ab^T$的每一列都是$a$的倍数，列空间维数至多为1。因为$a,b$都非零，至少有一列非零，故秩恰为1。`,
      rubric: []
    },
    {
      id: 'o-ch3-1-q21',
      src: 'ch3-1-q21',
      point: ['第3章 矩阵的初等变换与线性方程组', '线性方程组的解'],
      type: 'tf',
      score: 2,
      q: String.raw`判断：若 $A$ 为行满秩矩阵且 $AB=C$，则方程 $Bx=0$ 与 $Cx=0$ 同解。`,
      ans: false,
      exp: String.raw`取$A=(1,0)$，$B=(0,1)^T$。$A$行满秩，却把$B$的非零列映到0。于是$Cx=0$对任意实数$x$成立，而$Bx=0$只在$x=0$时成立。`,
      rubric: []
    },
    {
      id: 'o-ch3-1-q22',
      src: 'ch3-1-q22',
      point: ['第3章 矩阵的初等变换与线性方程组', '初等变换与矩阵的秩'],
      type: 'tf',
      score: 2,
      q: String.raw`判断：设 $\boldsymbol{A}$ 为 $m\times n$ 矩阵，方程 $\boldsymbol{AX}=\boldsymbol{E}_m$ 有解的充分必要条件是 $R(\boldsymbol{A})=n$。`,
      ans: false,
      exp: String.raw`若$AX=E_m$，则$A$的列必须能生成$\mathbb R^m$的全部标准基，故需要$R(A)=m$。例如$A=(1,0)$可取$X=(1,0)^T$，此时方程有解，但秩为1，小于列数2。`,
      rubric: []
    }
  ]
};
