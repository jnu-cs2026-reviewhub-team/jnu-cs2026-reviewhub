/* 线性代数第6章 习题六 线性空间与线性变换。（11题）。 */
export default {
  id: 'ch6-1',
  name: '习题六 线性空间与线性变换',
  questions: [
    {
      id: 'ch6-1-q1',
      point: ['第6章 线性空间与线性变换', '线性空间与基'],
      type: 'calc',
      score: 10,
      q: String.raw`对通常的矩阵加法和数乘，证明下列集合构成线性空间，并各写出一个基。
(1)全体二阶实矩阵$S_1$。
(2)主对角线元素和为0的二阶实矩阵$S_2$。
(3)全体二阶实对称矩阵$S_3$。`,
      ans: String.raw`记$E_{ij}$为仅第$i$行第$j$列是1、其余位置全为0的二阶矩阵。
(1)$S_1$的运算逐项进行，等同于四维实向量的加法和数乘。基可取$E_{11},E_{12},E_{21},E_{22}$。
(2)$S_2$中矩阵有形式$\begin{pmatrix}a&b\\c&-a\end{pmatrix}$，即$a(E_{11}-E_{22})+bE_{12}+cE_{21}$，括号里的矩阵和后两个矩阵组成一组基。
(3)$S_3$中矩阵为$aE_{11}+b(E_{12}+E_{21})+cE_{22}$，取$E_{11},E_{12}+E_{21},E_{22}$为基。
后两组表达式的参数都能任取，故含零矩阵，对加法、数乘封闭。每个参数又能从对应位置唯一读出，因此给出的生成组都线性无关。`,
      exp: String.raw`把一个一般矩阵写出来，先看哪些位置能独立选数。每次只让一个自由参数为1，其余为0，就能读出一组基。`,
      rubric: [
        {text: String.raw`说明封闭性和线性空间结构`, score: 3},
        {text: String.raw`写出全体二阶矩阵的一个基`, score: 2},
        {text: String.raw`正确处理迹为零的约束`, score: 2},
        {text: String.raw`给出对称矩阵空间的基并说明表示唯一`, score: 3}
      ]
    },
    {
      id: 'ch6-1-q2',
      point: ['第6章 线性空间与线性变换', '线性空间与基'],
      type: 'calc',
      score: 8,
      q: String.raw`验证：与向量 $(0,0,1)^{\mathrm{T}}$ 不平行的全体 3 维数组向量,对于数组向量的加法和数乘运算不构成线性空间.`,
      ans: String.raw`取$u=(1,0,1)^T$、$v=(-1,0,1)^T$。两者都不与$(0,0,1)^T$平行，但$u+v=(0,0,2)^T$与它平行，不在原集合中。加法不封闭，无法构成线性空间。`,
      exp: String.raw`找两个向量，让它们的水平分量相消，而竖直分量相加。这样能直接检验加法封闭性。`,
      rubric: [
        {text: String.raw`构造两个都在集合中的向量`, score: 3},
        {text: String.raw`相加得出非零的平行向量`, score: 3},
        {text: String.raw`指出是哪条封闭性不成立`, score: 2}
      ]
    },
    {
      id: 'ch6-1-q3',
      point: ['第6章 线性空间与线性变换', '线性空间与基'],
      type: 'calc',
      score: 10,
      q: String.raw`在线性空间 $P[x]_{3}$ 中,下列向量组是否为一个基?
(1)Ⅰ: $1+x, x+x^{2}, 1+x^{3}, 2+2x+x^{2}+x^{3}$;
(2)Ⅱ: $-1+x, 1-x^{2}, -2+2x+x^{2}, x^{3}$.`,
      ans: String.raw`$P[x]_3$的维数是4，四个多项式成为基等价于它们线性无关。
(1)前三个相加为$2+2x+x^2+x^3$，恰好是第四个，所以有非平凡关系，不能成基。
(2)只有最后一个含$x^3$，先把它单独留出。前三个在$1,x,x^2$下的系数矩阵行列式为$\begin{vmatrix}-1&1&-2\\1&0&2\\0&-1&1\end{vmatrix}=-1\ne0$，它们线性无关。再加上$x^3$就有四个独立方向，是一组基。`,
      exp: String.raw`先检查有没有一个多项式是另外几个的和。若看不出来，就按$1,x,x^2,x^3$的顺序把系数排成列。`,
      rubric: [
        {text: String.raw`第一问给出非平凡线性关系或秩不足的证据`, score: 4},
        {text: String.raw`证明第二组线性无关`, score: 4},
        {text: String.raw`用维数说明何时能成为基`, score: 2}
      ]
    },
    {
      id: 'ch6-1-q4',
      point: ['第6章 线性空间与线性变换', '线性空间与基'],
      type: 'calc',
      score: 8,
      q: String.raw`在 $\mathbb{R}^{3}$ 中求向量 $\boldsymbol{\alpha}=(7,3,1)^{\mathrm{T}}$ 在基
$$\boldsymbol{\alpha}_{1}=(1,3,5)^{\mathrm{T}},\ \boldsymbol{\alpha}_{2}=(6,3,2)^{\mathrm{T}},\ \boldsymbol{\alpha}_{3}=(3,1,0)^{\mathrm{T}}$$
中的坐标.`,
      ans: String.raw`设$\alpha=u\alpha_1+v\alpha_2+w\alpha_3$。第三行给$5u+2v=1$。由第二行得$w=3-3u-3v$，代入第一行得$8u+3v=2$。
前式乘3、后式乘2后相减，解得$u=1,v=-2$，再得$w=6$。所求坐标为$(1,-2,6)^T$。代回检查，$\alpha_1-2\alpha_2+6\alpha_3=(7,3,1)^T$。`,
      exp: String.raw`把所求坐标看作三个基向量前的系数。第三个基向量的末项为0，可先用第三行，再把前两行中的第三个未知量消去。`,
      rubric: [
        {text: String.raw`把基按列排好并建立方程组`, score: 3},
        {text: String.raw`解出三个系数`, score: 3},
        {text: String.raw`按指定基的顺序写出坐标`, score: 2}
      ]
    },
    {
      id: 'ch6-1-q5',
      point: ['第6章 线性空间与线性变换', '线性空间与基'],
      type: 'calc',
      score: 8,
      q: String.raw`在 $\mathbb{R}^{3}$ 中,取两个基
$$\begin{aligned}
\boldsymbol{\alpha}_{1}&=(1,2,1)^{\mathrm{T}},\ \boldsymbol{\alpha}_{2}=(2,3,3)^{\mathrm{T}},\ \boldsymbol{\alpha}_{3}=(3,7,-2)^{\mathrm{T}};\\
\boldsymbol{\beta}_{1}&=(3,1,4)^{\mathrm{T}},\ \boldsymbol{\beta}_{2}=(5,2,1)^{\mathrm{T}},\ \boldsymbol{\beta}_{3}=(1,1,-6)^{\mathrm{T}},
\end{aligned}$$
试求坐标变换公式.`,
      ans: String.raw`记$A=(\alpha_1,\alpha_2,\alpha_3)$，$B=(\beta_1,\beta_2,\beta_3)$，同一向量在两基下的坐标分别为$x,y$。由$Ax=By$，有$x=A^{-1}By$。
对$(A\mid B)$行变换，让左边成为单位阵，右边即为所求系数矩阵。得到
$$x=\begin{pmatrix}-12&-26&-11\\6&11&3\\1&3&2\end{pmatrix}y,\qquad y=\begin{pmatrix}13&19&43\\-9&-13&-30\\7&10&24\end{pmatrix}x.$$
例如前式第一列表示$\beta_1=-12\alpha_1+6\alpha_2+\alpha_3$，代回可检查方向。`,
      exp: String.raw`先把同一个向量用两组基各写一次。等号两边表示的是同一个向量，坐标列不同，这样就不用背矩阵相乘的次序。`,
      rubric: [
        {text: String.raw`说明坐标所属的基，写出$Ax=By$`, score: 3},
        {text: String.raw`正确求出过渡矩阵`, score: 3},
        {text: String.raw`明确坐标变换的方向`, score: 2}
      ]
    },
    {
      id: 'ch6-1-q6',
      point: ['第6章 线性空间与线性变换', '线性空间与基'],
      type: 'calc',
      score: 10,
      q: String.raw`在$\mathbb R^4$中，第一组基是标准基$e_1,e_2,e_3,e_4$。第二组基为
$$\begin{aligned}\alpha_1&=(2,1,-1,1)^T,&\alpha_2&=(0,3,1,0)^T,\\\alpha_3&=(5,3,2,1)^T,&\alpha_4&=(6,6,1,3)^T.\end{aligned}$$
(1)求由第一组基到第二组基的过渡矩阵。
(2)求$x=(x_1,x_2,x_3,x_4)^T$在第二组基下的坐标。
(3)求在两组基下坐标相同的所有向量。`,
      ans: String.raw`(1)第一组基就是标准基，故直接把$\alpha_j$排成列，得到
$$P=\begin{pmatrix}2&0&5&6\\1&3&3&6\\-1&1&2&1\\1&0&1&3\end{pmatrix}.$$
(2)若新坐标为$y$，则$Py=x$。把$(P\mid E)$化成$(E\mid P^{-1})$，得
$$y=\frac1{27}\begin{pmatrix}12&9&-27&-33\\1&12&-9&-23\\9&0&0&-18\\-7&-3&9&26\end{pmatrix}x.$$
(3)坐标相同即$y=x$，故$(P-E)x=0$。行化简后前三个方程为$x_i+x_4=0$，$i=1,2,3$。取$x_4=-t$，得$x=t(1,1,1,-1)^T$，$t\in\mathbb R$。`,
      exp: String.raw`过渡矩阵的第$j$列是新基向量$\alpha_j$在旧基下的坐标。再设新坐标为$y$，用同一个等式串起后两问。`,
      rubric: [
        {text: String.raw`按列得到过渡矩阵`, score: 3},
        {text: String.raw`建立新旧坐标关系并求出逆矩阵`, score: 3},
        {text: String.raw`把同坐标转成齐次方程`, score: 2},
        {text: String.raw`求出全部解，包括零向量`, score: 2}
      ]
    },
    {
      id: 'ch6-1-q7',
      point: ['第6章 线性空间与线性变换', '线性空间与基'],
      type: 'calc',
      score: 10,
      q: String.raw`设线性空间 $S_{1}$(习题六第 1 题(1))中向量
$$\boldsymbol{a}_{1}=\begin{pmatrix}1&2\\1&0\end{pmatrix},\
\boldsymbol{a}_{2}=\begin{pmatrix}-1&-1\\1&1\end{pmatrix},\
\boldsymbol{b}_{1}=\begin{pmatrix}1&3\\3&1\end{pmatrix},\
\boldsymbol{b}_{2}=\begin{pmatrix}2&-1\\4&1\end{pmatrix},$$
(1)问 $\boldsymbol{b}_{1}$ 能否由 $\boldsymbol{a}_{1},\boldsymbol{a}_{2}$ 线性表示? $\boldsymbol{b}_{2}$ 能否由 $\boldsymbol{a}_{1},\boldsymbol{a}_{2}$ 线性表示?
(2)求由向量组 $\boldsymbol{a}_{1},\boldsymbol{a}_{2},\boldsymbol{b}_{1},\boldsymbol{b}_{2}$ 所生成的向量空间 $L$ 的维数和一个基.`,
      ans: String.raw`(1)$sa_1+ta_2=\begin{pmatrix}s-t&2s-t\\s+t&t\end{pmatrix}$。对$b_1$，由右下角得$t=1$，由左上角得$s=2$，其余两项相符，所以$b_1=2a_1+a_2$。
对$b_2$，同样两处给出$t=1,s=3$，但右上角应为5，实际是$-1$，故不能表示。
(2)$a_1,a_2$非零且不成比例，$b_1$没有增加新方向，$b_2$却不在它们张成的空间内。所以$\dim L=3$，可取基$a_1,a_2,b_2$。`,
      exp: String.raw`要检验线性表示，不必先把四个矩阵都拉成列向量。写出$sa_1+ta_2$，从右下和左上两个位置先确定系数。`,
      rubric: [
        {text: String.raw`找到$b_1$的表示`, score: 3},
        {text: String.raw`说明$b_2$无法表示`, score: 3},
        {text: String.raw`找出三个独立矩阵`, score: 2},
        {text: String.raw`说明它们能生成$L$并给出维数`, score: 2}
      ]
    },
    {
      id: 'ch6-1-q8',
      point: ['第6章 线性空间与线性变换', '线性变换及其矩阵'],
      type: 'calc',
      score: 10,
      q: String.raw`说明平面线性变换$T\binom{x}{y}=A\binom{x}{y}$的几何意义。
$$(1)\ \begin{pmatrix}-1&0\\0&1\end{pmatrix},\quad(2)\ \begin{pmatrix}0&0\\0&1\end{pmatrix},\quad(3)\ \begin{pmatrix}0&1\\1&0\end{pmatrix},\quad(4)\ \begin{pmatrix}0&1\\-1&0\end{pmatrix}.$$`,
      ans: String.raw`(1)$(x,y)\mapsto(-x,y)$，横坐标变号，关于$y$轴反射。
(2)$(x,y)\mapsto(0,y)$，所有点沿水平方向落到$y$轴上，是到$y$轴的正交投影。
(3)$(x,y)\mapsto(y,x)$，交换两个坐标，关于直线$y=x$反射。
(4)$(x,y)\mapsto(y,-x)$，正$x$轴转到负$y$轴，正$y$轴转到正$x$轴，是绕原点顺时针旋转$90^\circ$。`,
      exp: String.raw`先写出点$(x,y)$变到哪里。要区分旋转与反射，特别看两个正坐标轴分别转向何处。`,
      rubric: [
        {text: String.raw`识别关于$y$轴的反射`, score: 3},
        {text: String.raw`识别向$y$轴的正交投影`, score: 3},
        {text: String.raw`识别关于$y=x$的反射`, score: 2},
        {text: String.raw`确定旋转角度和方向`, score: 2}
      ]
    },
    {
      id: 'ch6-1-q9',
      point: ['第6章 线性空间与线性变换', '线性变换及其矩阵'],
      type: 'calc',
      score: 8,
      q: String.raw`$n$ 阶对称矩阵的全体 $V$ 对于矩阵的线性运算构成一个 $\dfrac{n(n+1)}{2}$ 维线性空间. 给出 $n$ 阶可逆矩阵 $P$,以 $A$ 表示 $V$ 中的任一元素,试证合同变换
$$T(A)=P^{\mathrm{T}}AP$$
是 $V$ 中的线性变换.`,
      ans: String.raw`若$A^T=A$，则$(P^TAP)^T=P^TA^TP=P^TAP$，所以$T(A)$仍在$V$里。
对任意$A,B\in V$和实数$s,t$，有$T(sA+tB)=P^T(sA+tB)P=sP^TAP+tP^TBP=sT(A)+tT(B)$。左右两侧乘的矩阵始终固定，因而这是$V$到自身的线性变换。`,
      exp: String.raw`$T$的输入和输出都是空间里的元素。先确认变换后仍然对称，再用分配律把两个输入的线性组合拆开。`,
      rubric: [
        {text: String.raw`验证像矩阵仍对称`, score: 3},
        {text: String.raw`验证加法和数乘或一般线性组合`, score: 3},
        {text: String.raw`说明变换从$V$映到$V$`, score: 2}
      ]
    },
    {
      id: 'ch6-1-q10',
      point: ['第6章 线性空间与线性变换', '线性变换及其矩阵'],
      type: 'calc',
      score: 8,
      q: String.raw`函数集合
$$V_{3}=\left\{\boldsymbol{\alpha}=(a_{2}x^{2}+a_{1}x+a_{0})\mathrm{e}^{x}\mid a_{2},a_{1},a_{0}\in\mathbb{R}\right\}$$
对于函数的线性运算构成 3 维线性空间. 在 $V_{3}$ 中取一个基
$$\boldsymbol{\alpha}_{1}=x^{2}\mathrm{e}^{x},\ \boldsymbol{\alpha}_{2}=x\mathrm{e}^{x},\ \boldsymbol{\alpha}_{3}=\mathrm{e}^{x},$$
求微分运算 D 在这个基下的矩阵.`,
      ans: String.raw`因$(p(x)e^x)'=(p'(x)+p(x))e^x$，依次得到$D\alpha_1=\alpha_1+2\alpha_2$、$D\alpha_2=\alpha_2+\alpha_3$、$D\alpha_3=\alpha_3$。把三组系数按列放入矩阵，得
$$[D]=\begin{pmatrix}1&0&0\\2&1&0\\0&1&1\end{pmatrix}.$$
例如乘第一个单位坐标向量，得到$(1,2,0)^T$，正是第一条求导式的系数。`,
      exp: String.raw`线性变换矩阵的第$j$列来自第$j$个基函数的导数。求导时要同时考虑多项式和指数因子。`,
      rubric: [
        {text: String.raw`正确求出三个基函数的导数`, score: 3},
        {text: String.raw`用原基表示导数`, score: 3},
        {text: String.raw`系数按列排列`, score: 2}
      ]
    },
    {
      id: 'ch6-1-q11',
      point: ['第6章 线性空间与线性变换', '线性变换及其矩阵'],
      type: 'calc',
      score: 8,
      q: String.raw`2 阶对称矩阵的全体
$$V_{3}=\left\{A=\begin{pmatrix}x_{1}&x_{2}\\x_{2}&x_{3}\end{pmatrix}\ \middle|\ x_{1},x_{2},x_{3}\in\mathbb{R}\right\}$$
对于矩阵的线性运算构成 3 维线性空间. 在 $V_{3}$ 中取一个基
$$A_{1}=\begin{pmatrix}1&0\\0&0\end{pmatrix},\
A_{2}=\begin{pmatrix}0&1\\1&0\end{pmatrix},\
A_{3}=\begin{pmatrix}0&0\\0&1\end{pmatrix},$$
在 $V_{3}$ 中定义合同变换
$$T(A)=\begin{pmatrix}1&0\\1&1\end{pmatrix}A\begin{pmatrix}1&1\\0&1\end{pmatrix},$$
求 $T$ 在基 $A_{1},A_{2},A_{3}$ 下的矩阵.`,
      ans: String.raw`在这组基下$A=x_1A_1+x_2A_2+x_3A_3$，坐标就是$(x_1,x_2,x_3)^T$。按题意先右乘再左乘，得到
$$T(A)=\begin{pmatrix}x_1&x_1+x_2\\x_1+x_2&x_1+2x_2+x_3\end{pmatrix}.$$
新坐标为$(x_1,x_1+x_2,x_1+2x_2+x_3)^T$。读出系数得$[T]=\begin{pmatrix}1&0&0\\1&1&0\\1&2&1\end{pmatrix}$。中间坐标只取一个非对角元，因为$A_2$已同时包含了两个1。`,
      exp: String.raw`对称矩阵只有三个自由位置。把左上、右上、右下三个数当作坐标，就可以对一般矩阵只做一次乘法。`,
      rubric: [
        {text: String.raw`正确识别原矩阵坐标`, score: 2},
        {text: String.raw`算出合同变换后的三个独立元素`, score: 3},
        {text: String.raw`写出相应的三阶线性变换矩阵`, score: 3}
      ]
    }
  ]
};
