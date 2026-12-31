/* 高等数学第7章 习题7-6 高阶线性微分方程。（8题）。 */
export default {
  id: 'ch7-6',
  name: '习题7-6 高阶线性微分方程',
  questions: [
    {
      id: 'ch7-6-q1',
      point: ['第7章 微分方程', '线性微分方程解的结构'],
      type: 'calc',
      score: 10,
      q: String.raw`下列函数组在其定义区间内哪些是线性无关的？
(1) $x,x^2$；　　　　(2) $x,2x$；
(3) $\mathrm{e}^{2x},3\mathrm{e}^{2x}$；　　　　(4) $\mathrm{e}^{-x},\mathrm{e}^{x}$；
(5) $\cos 2x,\sin 2x$；　　　　(6) $\mathrm{e}^{x^2},x\mathrm{e}^{x^2}$；
(7) $\sin 2x,\cos x\sin x$；　　　　(8) $\mathrm{e}^{x}\cos 2x,\mathrm{e}^{x}\sin 2x$；
(9) $\ln x,x\ln x$；　　　　(10) $\mathrm{e}^{ax},\mathrm{e}^{bx}\ (a\neq b)$.`,
      ans: String.raw`线性无关的是(1)(4)(5)(6)(8)(9)(10)。
(2)第二个函数是第一个的$2$倍，(3)是$3$倍，(7)由$\sin2x=2\cos x\sin x$也能看出固定倍数，这三组线性相关。
其余各组在能取比值的子区间看第二个除以第一个。(1)(6)(9)为$x$，(4)为$e^{2x}$，(5)(8)为$\tan2x$，(10)为$e^{(b-a)x}$。它们都随$x$变化，所以不可能在整个区间有固定倍数关系。`,
      exp: String.raw`两个非零函数线性相关，意味着整段区间上有同一个常数倍关系。先用三角恒等式，再看能否消去共同因子。`,
      rubric: [
        {text: String.raw`找出两组直接成比例的函数`, score: 3},
        {text: String.raw`二倍角识别隐藏的比例`, score: 2},
        {text: String.raw`说明其余比值不恒定`, score: 3},
        {text: String.raw`完整列出无关组`, score: 2}
      ]
    },
    {
      id: 'ch7-6-q2',
      point: ['第7章 微分方程', '微分方程基本概念与可分离变量方程'],
      type: 'calc',
      score: 8,
      q: String.raw`验证 $y_1=\cos\omega x$ 及 $y_2=\sin\omega x$ 都是方程 $y''+\omega^2y=0$ 的解，并写出该方程的通解.`,
      ans: String.raw`正弦与余弦对$x$求两次导都得到自身乘$-\omega^2$，所以均满足方程。令$y=C_1\cos\omega x+C_2\sin\omega x$，则$y(0)=C_1,\ y'(0)=\omega C_2$。当$\omega\ne0$时能覆盖任意两个初值，因此这就是通解。若$\omega=0$，方程成为$y''=0$，通解改为$C_1+C_2x$。`,
      exp: String.raw`代入只能证明它们是解。要说明线性组合给出全部解，还需检查在同一点的函数值和导数值能否独立调节。`,
      rubric: [
        {text: String.raw`分别验证两次求导`, score: 3},
        {text: String.raw`说明独立性及频率条件`, score: 3},
        {text: String.raw`写出通解`, score: 2}
      ]
    },
    {
      id: 'ch7-6-q3',
      point: ['第7章 微分方程', '微分方程基本概念与可分离变量方程'],
      type: 'calc',
      score: 8,
      q: String.raw`验证 $y_1=\mathrm{e}^{x^2}$ 及 $y_2=x\mathrm{e}^{x^2}$ 都是方程 $y''-4xy'+(4x^2-2)y=0$ 的解，并写出该方程的通解.`,
      ans: String.raw`设$y=e^{x^2}u$，则$y'=e^{x^2}(u'+2xu)$，$y''=e^{x^2}[u''+4xu'+(4x^2+2)u]$。代入后含$u,u'$的项全部消去，只剩$e^{x^2}u''=0$。所以$u=1$和$u=x$给出的两个函数都是解，而且$u=C_1+C_2x$已经包含全部解，故$y=(C_1+C_2x)e^{x^2}$。`,
      exp: String.raw`两条已知解都含$e^{x^2}$。把它提出来，看看原方程还能留下关于另一个因子的哪些项。`,
      rubric: [
        {text: String.raw`提取指数并正确求导`, score: 3},
        {text: String.raw`代回化为二阶导数为零`, score: 3},
        {text: String.raw`还原两个解与通解`, score: 2}
      ]
    },
    {
      id: 'ch7-6-q4',
      point: ['第7章 微分方程', '线性微分方程解的结构'],
      type: 'calc',
      score: 10,
      q: String.raw`验证：
(1) $y=C_1\mathrm{e}^x+C_2\mathrm{e}^{2x}+\dfrac{1}{12}\mathrm{e}^{5x}$（$C_1,C_2$ 是任意常数）是方程 $y''-3y'+2y=\mathrm{e}^{5x}$ 的通解；
(2) $y=C_1\cos 3x+C_2\sin 3x+\dfrac{1}{32}(4x\cos x+\sin x)$（$C_1,C_2$ 是任意常数）是方程 $y''+9y=x\cos x$ 的通解；
(3) $y=C_1x^2+C_2x^2\ln x$（$C_1,C_2$ 是任意常数）是方程 $x^2y''-3xy'+4y=0$ 的通解；
(4) $y=C_1x^5+\dfrac{C_2}{x}-\dfrac{x^2}{9}\ln x$（$C_1,C_2$ 是任意常数）是方程 $x^2y''-3xy'-5y=x^2\ln x$ 的通解；
(5) $y=\dfrac{1}{x}(C_1\mathrm{e}^x+C_2\mathrm{e}^{-x})+\dfrac{\mathrm{e}^x}{2}$（$C_1,C_2$ 是任意常数）是方程 $xy''+2y'-xy=\mathrm{e}^x$ 的通解；
(6) $y=C_1\mathrm{e}^x+C_2\mathrm{e}^{-x}+C_3\cos x+C_4\sin x-x^2$（$C_1,C_2,C_3,C_4$ 是任意常数）是方程 $y^{(4)}-y=x^2$ 的通解.`,
      ans: String.raw`以下每问齐次部分都由与方程阶数相同个数的线性无关解组成，验证固定部分即可完成检查。
(1)指数$e^{rx}$代入左边得到$(r-1)(r-2)e^{rx}$，在$r=1,2$时为零，在$r=5$时系数为$12$，所以$e^{5x}/12$给出右端。
(2)$\cos3x,\sin3x$为两个独立齐次解。记$L[y]=y''+9y$，则$L[x\cos x]=8x\cos x-2\sin x$，$L[\sin x]=8\sin x$。所以$L[4x\cos x+\sin x]=32x\cos x$。
(3)令$t=\ln x,y=x^2u(t)$，则$xy'=x^2(2u+u')$，$x^2y''=x^2(2u+3u'+u'')$，撇号在$u$上表示对$t$求导。代入得$u''=0$，故$u=C_1+C_2t$。
(4)令$t=\ln x,\ y=x^2u(t)$，约去$x^2$后是$u''-9u=t$。齐次解为$C_1e^{3t}+C_2e^{-3t}$，特解为$-t/9$，还原后正是题给三项。
(5)取$u=xy$，则$u''=xy''+2y'$，方程变为$u''-u=e^x$。两个齐次解是$e^x,e^{-x}$，而$(xe^x/2)''-xe^x/2=e^x$。除以$x$得题中通解。
(6)特征方程$r^4-1=0$有四个不同的根$1,-1,i,-i$，对应题中四个独立齐次解。$-x^2$的四阶导数为零，减去$-x^2$正好得到$x^2$，故固定项应为$-x^2$。`,
      exp: String.raw`把每个候选式分成含任意常数的部分和固定部分。前者代入应为零，后者代入应得到右端。还要看独立的常数够不够。`,
      rubric: [
        {text: String.raw`指数与三角函数的非齐次项(1)(2)`, score: 3},
        {text: String.raw`提取平方并用对数换元(3)(4)`, score: 3},
        {text: String.raw`识别乘积的二阶导数(5)`, score: 2},
        {text: String.raw`四个独立解和特解符号(6)`, score: 2}
      ]
    },
    {
      id: 'ch7-6-q5',
      point: ['第7章 微分方程', '一阶线性微分方程'],
      type: 'calc',
      score: 8,
      q: String.raw`已知 $y_1(x)=\mathrm{e}^x$ 是齐次线性方程
$$(2x-1)y''-(2x+1)y'+2y=0$$
的一个解，求此方程的通解.`,
      ans: String.raw`试$y=Ax+B$，代入得$-(2x+1)A+2(Ax+B)=2B-A$，所以取$A=2,B=1$便得到另一个解$2x+1$。它与$e^x$不成固定比例，且两者的朗斯基行列式为$(1-2x)e^x$。在最高阶系数不为零的区间上，通解为$y=C_1e^x+C_2(2x+1)$。`,
      exp: String.raw`已知一个指数解。观察另外两项，若试一次函数，二阶导数就消失了，其中的一次项还会互相抵消。`,
      rubric: [
        {text: String.raw`找到第二个解`, score: 3},
        {text: String.raw`验证线性无关`, score: 3},
        {text: String.raw`组成通解`, score: 2}
      ]
    },
    {
      id: 'ch7-6-q6',
      point: ['第7章 微分方程', '一阶线性微分方程'],
      type: 'calc',
      score: 8,
      q: String.raw`已知 $y_1(x)=x$ 是齐次线性方程 $x^2y''-2xy'+2y=0$ 的一个解，求非齐次线性方程 $x^2y''-2xy'+2y=2x^3$ 的通解.`,
      ans: String.raw`$y=xu$给出$y'=u+xu',\ y''=2u'+xu''$。代入左边得$x^2(2u'+xu'')-2x(u+xu')+2xu=x^3u''$。右边是$2x^3$，所以在$x\ne0$的区间有$u''=2$。两次积分得$u=x^2+C_1+C_2x$，即$y=x^3+C_1x+C_2x^2$。`,
      exp: String.raw`方程给了齐次解$x$，直接令$y=xu$代入带右端的方程。留意$u'$的系数也会消失。`,
      rubric: [
        {text: String.raw`提出已知解并求导`, score: 3},
        {text: String.raw`保留右端得到降阶方程`, score: 3},
        {text: String.raw`积分还原通解`, score: 2}
      ]
    },
    {
      id: 'ch7-6-q7',
      point: ['第7章 微分方程', '一阶线性微分方程'],
      type: 'calc',
      score: 8,
      q: String.raw`已知齐次线性方程 $y''+y=0$ 的通解为 $Y(x)=C_1\cos x+C_2\sin x$，求非齐次线性方程 $y''+y=\sec x$ 的通解.`,
      ans: String.raw`设$y=A(x)\cos x+B(x)\sin x$，令$A'\cos x+B'\sin x=0$，则$y'=-A\sin x+B\cos x$。再求导并代回方程，得$-A'\sin x+B'\cos x=\sec x$。联立解得$A'=-\tan x,\ B'=1$，故$A=\ln|\cos x|+C_1,\ B=x+C_2$。所以$y=(C_1+\ln|\cos x|)\cos x+(C_2+x)\sin x$，取$\cos x\ne0$的区间。`,
      exp: String.raw`把齐次解里的两个常数暂时当成函数。选一个辅助条件，让求一阶导时新出现的两项先抵消。`,
      rubric: [
        {text: String.raw`常数变易与辅助条件`, score: 3},
        {text: String.raw`解出两个系数的导数`, score: 3},
        {text: String.raw`积分写出通解`, score: 2}
      ]
    },
    {
      id: 'ch7-6-q8',
      point: ['第7章 微分方程', '一阶线性微分方程'],
      type: 'calc',
      score: 8,
      q: String.raw`已知齐次线性方程 $x^2y''-xy'+y=0$ 的通解为 $Y(x)=C_1x+C_2x\ln|x|$，求非齐次线性方程 $x^2y''-xy'+y=x$ 的通解.`,
      ans: String.raw`代入$y=xu$，左边为$x^3u''+x^2u'=x^2(xu')'$。因此$(xu')'=1/x$。积一次得$xu'=\ln|x|+C_2$，再积得$u=\frac12\ln^2|x|+C_2\ln|x|+C_1$。故$y=C_1x+C_2x\ln|x|+\frac x2\ln^2|x|$，在$x\ne0$的区间成立。`,
      exp: String.raw`两个齐次解都有因子$x$。先令$y=xu$，再检查剩下的项能不能还原为$(xu')'$。`,
      rubric: [
        {text: String.raw`用已知解提取公因子`, score: 3},
        {text: String.raw`识别乘积导数并连续积分`, score: 3},
        {text: String.raw`还原含对数平方的通解`, score: 2}
      ]
    }
  ]
};
