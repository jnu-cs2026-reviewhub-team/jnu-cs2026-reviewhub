/* 线性代数第1章 习题一（9题）。 */
export default {
  id: 'ch1-1',
  name: '习题一 行列式',
  questions: [
    {
      id: 'ch1-1-q1',
      point: ['第1章 行列式', '行列式计算'],
      type: 'calc',
      score: 8,
      q: String.raw`1. 利用对角线法则计算下列三阶行列式：
(1) $\begin{vmatrix}2&0&1\\1&-4&-1\\-1&8&3\end{vmatrix}$；
(2) $\begin{vmatrix}a&b&c\\b&c&a\\c&a&b\end{vmatrix}$；
(3) $\begin{vmatrix}1&1&1\\a&b&c\\a^2&b^2&c^2\end{vmatrix}$；
(4) $\begin{vmatrix}x&y&x+y\\y&x+y&x\\x+y&x&y\end{vmatrix}$。`,
      ans: String.raw`(1)把前两列抄到右边。沿右下方向，三项之和是$-24+0+8=-16$。沿左下方向，三项之和是$4+0-16=-12$。第二组连同它的负号一起减去，得到$-16-(-12)=-4$。
(2)沿右下方向每项都是$abc$，另一组分别是三个立方，故得$3abc-a^3-b^3-c^3$。
(3)展开得$bc^2+ca^2+ab^2-ba^2-ac^2-cb^2$。按$c$的幂次合并为$(b-a)[c^2-(a+b)c+ab]=(b-a)(c-a)(c-b)$。
(4)在第(2)问令$a=x,b=y,c=x+y$，得$3xy(x+y)-x^3-y^3-(x+y)^3=-2(x^3+y^3)$。`,
      exp: String.raw`每问都先写三条向右下的乘积之和，再减去三条向左下的乘积之和。第(4)问可以直接借用第(2)问的式子。`,
      rubric: [
        {text: String.raw`第一问正确处理两组乘积的符号`, score: 2},
        {text: String.raw`第二问合并三个相同乘积`, score: 2},
        {text: String.raw`第三问展开或因式分解正确`, score: 2},
        {text: String.raw`第四问消去混合项`, score: 2}
      ]
    },
    {
      id: 'ch1-1-q2',
      point: ['第1章 行列式', '行列式概念与性质'],
      type: 'calc',
      score: 6,
      q: String.raw`2. 按自然数从小到大为标准次序，求下列各排列的逆序数：
(1) $1\ 2\ 3\ 4$；
(2) $4\ 1\ 3\ 2$；
(3) $3\ 4\ 2\ 1$；
(4) $2\ 4\ 1\ 3$；
(5) $1\ 3\ \cdots\ (2n-1)\ 2\ 4\ \cdots\ (2n)$；
(6) $1\ 3\ \cdots\ (2n-1)\ (2n)\ (2n-2)\ \cdots\ 2$。`,
      ans: String.raw`(1)从小到大排列，逆序数为0。
(2)4的右侧有三个较小数，3的右侧还有2，合计$3+1=4$。
(3)3和4右侧各有两个较小数，2右侧还有1，合计$2+2+1=5$。
(4)2右侧有1，4右侧有1和3，合计$1+2=3$。
(5)奇数和偶数各自递增。奇数$2k-1$后面比它小的偶数有$k-1$个，合计$0+1+\cdots+(n-1)=n(n-1)/2$。
(6)奇数已递增。每个$2k-1$右侧有$k-1$个较小偶数，共$n(n-1)/2$对。偶数倒序排列，内部另有$\binom n2$对，合计$n(n-1)$。`,
      exp: String.raw`给每个数记一笔，数它右侧有几个比它小的数。后两问把逆序对分成奇偶之间和偶数内部两类。`,
      rubric: [
        {text: String.raw`第一问为0`, score: 1},
        {text: String.raw`第二问为4`, score: 1},
        {text: String.raw`第三问为5`, score: 1},
        {text: String.raw`第四问为3`, score: 1},
        {text: String.raw`第五问正确统计奇偶之间的逆序对`, score: 1},
        {text: String.raw`第六问补上偶数内部的逆序对`, score: 1}
      ]
    },
    {
      id: 'ch1-1-q3',
      point: ['第1章 行列式', '行列式概念与性质'],
      type: 'calc',
      score: 4,
      q: String.raw`3. 写出四阶行列式中含有因子 $a_{11}a_{23}$ 的项。`,
      ans: String.raw`第3、4行只能选第2、4列，交换这两列的分配方式，恰有两项。
列标$1324$有一个逆序对，对应$-a_{11}a_{23}a_{32}a_{44}$。列标$1342$有两个逆序对，对应$+a_{11}a_{23}a_{34}a_{42}$。`,
      exp: String.raw`已用第1、2行和第1、3列。给余下两行分配没用过的两列，再看整个列标排列的奇偶性。`,
      rubric: [
        {text: String.raw`确定列标$1324$并判为负号`, score: 2},
        {text: String.raw`确定列标$1342$并判为正号`, score: 2}
      ]
    },
    {
      id: 'ch1-1-q4',
      point: ['第1章 行列式', '行列式计算'],
      type: 'calc',
      score: 12,
      q: String.raw`4. 计算下列各行列式：
(1) $\begin{vmatrix}4&1&2&4\\1&2&0&2\\10&5&2&0\\0&1&1&7\end{vmatrix}$；
(2) $\begin{vmatrix}2&1&4&1\\3&-1&2&1\\1&2&3&2\\5&0&6&2\end{vmatrix}$；
(3) $\begin{vmatrix}-ab&ac&ae\\bd&-cd&de\\bf&cf&-ef\end{vmatrix}$；
(4) $\begin{vmatrix}1&1&1\\a&b&c\\b+c&c+a&a+b\end{vmatrix}$；
(5) $\begin{vmatrix}a&1&0&0\\-1&b&1&0\\0&-1&c&1\\0&0&-1&d\end{vmatrix}$；
(6) $\begin{vmatrix}1&2&3&4\\1&3&4&1\\1&4&1&2\\1&1&2&3\end{vmatrix}$。`,
      ans: String.raw`(1)比较前两列的差和后两列，发现$2(C_1-C_2)=5C_3-C_4$，两边都是$(6,-2,10,-2)^T$。四列相关，故值为0。
(2)$R_4=R_1+R_2$，故值为0。
(3)各行依次提出$a,d,f$，各列提出$b,c,e$，剩下主对角元为$-1$、其余为1的三阶行列式。展开得4，原式为$4abcdef$。
(4)$R_2+R_3=(a+b+c)R_1$，故值为0。
(5)记左上角的$k$阶行列式为$D_k$。末行的$-1$与代数余子式的负号抵消，故$D_2=ab+1$，$D_3=cD_2+a$，$D_4=dD_3+D_2=(1+ab)(1+cd)+ad$。
(6)前三行各减末行，沿第一列展开。唯一非零元在第4行，故有负号，得$-\begin{vmatrix}1&1&1\\2&2&-2\\3&-1&-1\end{vmatrix}$。后两行分别减去第一行的2倍和3倍，得$-\begin{vmatrix}0&-4\\-4&-4\end{vmatrix}=16$。`,
      exp: String.raw`前四问先看行或列之间的关系，有公因子就提出来。第(5)问按末行展开能看到小一阶的同类式子。第(6)问先用末行消去第一列的三个1。`,
      rubric: [
        {text: String.raw`第一问证出相关或化出零行、零列`, score: 2},
        {text: String.raw`第二问说明行关系`, score: 2},
        {text: String.raw`第三问提出因子并算出常数4`, score: 2},
        {text: String.raw`第四问说明行或列相关`, score: 2},
        {text: String.raw`第五问正确展开得到含参表达式`, score: 2},
        {text: String.raw`第六问展开符号和数值正确`, score: 2}
      ]
    },
    {
      id: 'ch1-1-q5',
      point: ['第1章 行列式', '行列式计算'],
      type: 'calc',
      score: 8,
      q: String.raw`5. 求解下列方程：
(1) $\begin{vmatrix}x+1&2&-1\\2&x+1&1\\-1&1&x+1\end{vmatrix}=0$；
(2) $\begin{vmatrix}1&1&1&1\\x&a&b&c\\x^2&a^2&b^2&c^2\\x^3&a^3&b^3&c^3\end{vmatrix}=0$，其中 $a,b,c$ 互不相等。`,
      ans: String.raw`(1)将第二列加到第一列，第一列变成$(x+3,x+3,0)^T$。再让第二行减第一行，沿第一列展开，得到
$$(x+3)\begin{vmatrix}x-1&2\\1&x+1\end{vmatrix}=(x+3)(x^2-3).$$
因此$x=-3$或$x=\pm\sqrt3$。提取因子时要保留$x+3=0$这个可能。
(2)范德蒙德行列式等于$(a-x)(b-x)(c-x)(b-a)(c-a)(c-b)$。后三个因子由条件保证非零，所以解恰为$x=a,b,c$。`,
      exp: String.raw`第一问的前两列相加后，末项为0且前两项相同。第二问是范德蒙德行列式，哪两列相等会让它为零？`,
      rubric: [
        {text: String.raw`第一问分解成一次因子与二次因子`, score: 2},
        {text: String.raw`给出三个根`, score: 2},
        {text: String.raw`正确识别或展开范德蒙德行列式`, score: 2},
        {text: String.raw`说明第二问没有其他根`, score: 2}
      ]
    },
    {
      id: 'ch1-1-q6',
      point: ['第1章 行列式', '行列式概念与性质'],
      type: 'calc',
      score: 15,
      q: String.raw`6. 证明：
(1) $\begin{vmatrix}a^2&ab&b^2\\2a&a+b&2b\\1&1&1\end{vmatrix}=(a-b)^3$；
(2) $\begin{vmatrix}ax+by&ay+bz&az+bx\\ay+bz&az+bx&ax+by\\az+bx&ax+by&ay+bz\end{vmatrix}=(a^3+b^3)\begin{vmatrix}x&y&z\\y&z&x\\z&x&y\end{vmatrix}$；
(3) $\begin{vmatrix}a^2&(a+1)^2&(a+2)^2&(a+3)^2\\b^2&(b+1)^2&(b+2)^2&(b+3)^2\\c^2&(c+1)^2&(c+2)^2&(c+3)^2\\d^2&(d+1)^2&(d+2)^2&(d+3)^2\end{vmatrix}=0$；
(4) $\begin{vmatrix}1&1&1&1\\a&b&c&d\\a^2&b^2&c^2&d^2\\a^4&b^4&c^4&d^4\end{vmatrix}=(a-b)(a-c)(a-d)(b-c)(b-d)(c-d)(a+b+c+d)$；
(5) $\begin{vmatrix}x&-1&0&0\\0&x&-1&0\\0&0&x&-1\\a_0&a_1&a_2&a_3\end{vmatrix}=a_3x^3+a_2x^2+a_1x+a_0$。`,
      ans: String.raw`(1)前两列各减第三列，沿末行展开，得$(a-b)^2\begin{vmatrix}a+b&b\\2&1\end{vmatrix}=(a-b)^3$。
(2)记右侧行列式的列为$u,v,w$。左侧的列是$au+bv,av+bw,aw+bu$。逐列拆开，凡同时选到$a$和$b$的项都有两列重复，余下$a^3\det(u,v,w)+b^3\det(v,w,u)$。轮换三列相当于交换两次，故两行列式相等。
(3)对任意$t$，$(t+3)^2-3(t+2)^2+3(t+1)^2-t^2=0$。这正是$C_4-3C_3+3C_2-C_1=0$，故值为0。
(4)缺少三次项，就找一个同时适用于四列的等式。令$s=a+b+c+d$，展开$(t-a)(t-b)(t-c)(t-d)=t^4-st^3+ut^2+vt+w$。当$t=a,b,c,d$时左边为零，所以末行可用前三行消成$s(a^3,b^3,c^3,d^3)$。提出$s$后即标准范德蒙德行列式。六个差全改符号不影响乘积，得到所证式。
(5)按第一列展开，左下角$a_0$的代数余子式为$(-1)^5(-1)^3=1$。余下的三阶式仍有相同结构，继续展开得$a_0+x[a_1+x(a_2+xa_3)]$，即右式。`,
      exp: String.raw`第(2)问按列拆开，先删掉有两列相同的项。第(3)问试相邻列作差。第(4)问和标准范德蒙德行列式只差最后一行，想办法用前三行消掉四次项。`,
      rubric: [
        {text: String.raw`第一问提取三个差因子`, score: 3},
        {text: String.raw`第二问说明混合项消失且轮换同号`, score: 3},
        {text: String.raw`第三问找出列之间的线性关系`, score: 3},
        {text: String.raw`第四问得到范德蒙德乘积及额外因子`, score: 3},
        {text: String.raw`第五问处理对展开符号和各次项`, score: 3}
      ]
    },
    {
      id: 'ch1-1-q7',
      point: ['第1章 行列式', '行列式概念与性质'],
      type: 'calc',
      score: 8,
      q: String.raw`7. 设 $n$ 阶行列式 $D=\det(a_{ij})$，把 $D$ 上下翻转、或逆时针旋转 $90^\circ$、或依副对角线翻转，依次得
$$D_1=\begin{vmatrix}a_{n1}&\cdots&a_{nn}\\\vdots&&\vdots\\a_{11}&\cdots&a_{1n}\end{vmatrix},\quad D_2=\begin{vmatrix}a_{1n}&\cdots&a_{nn}\\\vdots&&\vdots\\a_{11}&\cdots&a_{n1}\end{vmatrix},\quad D_3=\begin{vmatrix}a_{nn}&\cdots&a_{1n}\\\vdots&&\vdots\\a_{n1}&\cdots&a_{11}\end{vmatrix},$$
证明 $D_1=D_2=(-1)^{\frac{n(n-1)}{2}}D$，$D_3=D$。`,
      ans: String.raw`把$n$行完全倒排，每对行都颠倒一次，等价于$N=\binom n2$次相邻交换。记$s=(-1)^N$。
上下翻转只倒排行，故$D_1=sD$。逆时针旋转$90^\circ$可先转置再倒排行，故$D_2=sD$。沿副对角线翻转可先转置，再把行序和列序各倒排一次，故$D_3=s^2D=D$。`,
      exp: String.raw`几何操作可以拆成转置、倒排行、倒排列。转置不改值，倒排的符号只取决于有多少对次序颠倒。`,
      rubric: [
        {text: String.raw`算出完全倒排的符号`, score: 3},
        {text: String.raw`分解逆时针旋转并算出符号`, score: 3},
        {text: String.raw`说明副对角线翻转的两次变号因子抵消`, score: 2}
      ]
    },
    {
      id: 'ch1-1-q8',
      point: ['第1章 行列式', '行列式计算'],
      type: 'calc',
      score: 21,
      q: String.raw`8. 计算下列各行列式（$D_k$ 为 $k$ 阶行列式）：
(1) $D_n=\begin{vmatrix}a&&&1\\&\ddots&&\\&&\ddots&\\1&&&a\end{vmatrix}$，其中对角线上元素都是 $a$，未写出的元素都是 $0$；
(2) $D_n=\begin{vmatrix}x&a&\cdots&a\\a&x&\cdots&a\\\vdots&\vdots&&\vdots\\a&a&\cdots&x\end{vmatrix}$；
(3) $D_{n+1}=\begin{vmatrix}a^n&(a-1)^n&\cdots&(a-n)^n\\a^{n-1}&(a-1)^{n-1}&\cdots&(a-n)^{n-1}\\\vdots&\vdots&&\vdots\\a&a-1&\cdots&a-n\\1&1&\cdots&1\end{vmatrix}$；
(4) $D_{2n}=\begin{vmatrix}a_n&&&&&b_n\\&\ddots&&&\cdot^{\cdot^{\cdot}}&\\&&a_1&b_1&&\\&&c_1&d_1&&\\&\cdot^{\cdot^{\cdot}}&&&\ddots&\\c_n&&&&&d_n\end{vmatrix}$，其中未写出的元素都是 $0$；
(5) $D_n=\begin{vmatrix}1+a_1&a_1&\cdots&a_1\\a_2&1+a_2&\cdots&a_2\\\vdots&\vdots&&\vdots\\a_n&a_n&\cdots&1+a_n\end{vmatrix}$；
(6) $D_n=\det(a_{ij})$，其中 $a_{ij}=|i-j|$；
(7) $D_n=\begin{vmatrix}1+a_1&1&\cdots&1\\1&1+a_2&\cdots&1\\\vdots&\vdots&&\vdots\\1&1&\cdots&1+a_n\end{vmatrix}$，其中 $a_1a_2\cdots a_n\ne0$。`,
      ans: String.raw`(1)中间$n-2$行只有对角元非零，依次展开只剩两个角，得$a^{n-2}(a^2-1)$。
(2)把其余行加到首行，提出公因子$x+(n-1)a$后首行全为1。各列从第二列起减第一列，沿首行展开得$[x+(n-1)a](x-a)^{n-1}$。
(3)同时倒排行、列，两次符号相消。得到节点$a-n,a-n+1,\ldots,a$的范德蒙德行列式。每个新节点与之前节点的差依次为$k,k-1,\ldots,1$，故得$\prod_{k=1}^n k!$。
(4)把行和列都按首末、次首次末的顺序配对，符号相消。新矩阵由$n$个二阶块沿对角排列，故得$\prod_{k=1}^n(a_kd_k-b_kc_k)$。
(5)第$j$列为$e_j+u$，其中$u=(a_1,\ldots,a_n)^T$。按列拆开，含两个$u$的项为零。全选$e_j$得1，仅第$j$列选$u$得$a_j$，总和为$1+\sum a_j$。
(6)从下往上做$R_i-R_{i-1}$，再从右往左做$C_j-C_{j-1}$。左上角为0，首行和首列其余位置全为1，右下块为$-2E_{n-1}$。把其余各行的一半加到首行，首行只剩$(n-1)/2$。故得$\frac{n-1}2(-2)^{n-1}=(-1)^{n-1}(n-1)2^{n-2}$。
(7)第$j$列可写成$a_je_j+\mathbf1$，其中$\mathbf1$是全1列。按列展开时，选两列全1向量会让行列式为零，因此最多选一列全1向量，得$\prod_i a_i+\sum_j\prod_{i\ne j}a_i=(\prod_i a_i)(1+\sum_i1/a_i)$。`,
      exp: String.raw`第(2)、(5)问的列和都相同。第(4)问试把首尾两个序号放在一起。第(6)问里的绝对值沿行、列各做一次相邻差，折点以外会全部消失。`,
      rubric: [
        {text: String.raw`第一问保留角上的二阶行列式`, score: 3},
        {text: String.raw`第二问得到公因子和剩余幂次`, score: 3},
        {text: String.raw`第三问得到阶乘之积`, score: 3},
        {text: String.raw`第四问正确组合二阶块并确定符号`, score: 3},
        {text: String.raw`第五问正确求出常数项与各一次项`, score: 3},
        {text: String.raw`第六问正确求出差分后的行列式`, score: 3},
        {text: String.raw`第七问保留每个变量的贡献`, score: 3}
      ]
    },
    {
      id: 'ch1-1-q9',
      point: ['第1章 行列式', '行列式计算'],
      type: 'calc',
      score: 5,
      q: String.raw`9. 设 $D=\begin{vmatrix}3&1&-1&2\\-5&1&3&-4\\2&0&1&-1\\1&-5&3&-3\end{vmatrix}$，$D$ 的 $(i,j)$ 元的代数余子式记作 $A_{ij}$，求
$$A_{31}+3A_{32}-2A_{33}+2A_{34}.$$`,
      ans: String.raw`把第三行换为$(1,3,-2,2)$，沿这一行展开，正好得到所求线性组合。
用新第三行把第一列的其余位置消零，再沿第一列展开，符号为正，得
$$\begin{vmatrix}-8&5&-4\\16&-7&6\\-8&5&-5\end{vmatrix}.$$
末行减首行即$(0,0,-1)$，所以结果为$-[(-8)(-7)-5\times16]=24$。`,
      exp: String.raw`这些代数余子式都来自第三行。删掉第三行才能计算它们，所以任意改变第三行都不会改变它们。`,
      rubric: [
        {text: String.raw`说明替换第三行的依据`, score: 2},
        {text: String.raw`消元后降阶并处理符号`, score: 2},
        {text: String.raw`得到24`, score: 1}
      ]
    }
  ]
};
