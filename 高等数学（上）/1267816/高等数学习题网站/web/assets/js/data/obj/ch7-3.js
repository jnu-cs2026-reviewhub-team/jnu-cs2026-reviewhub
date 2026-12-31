/* 模拟考试客观题版本：由课后习题就地改造，独立id，src指向原题。 */
export default {
  id: 'o-ch7-3',
  name: '习题7-3 齐次方程',
  questions: [
    {
      id: 'o-ch7-3-q2-s1',
      src: 'ch7-3-q2',
      point: ['第7章 微分方程', '微分方程基本概念与可分离变量方程'],
      type: 'fill',
      auto: false,
      score: 3,
      q: String.raw`求下列齐次方程满足所给初值条件的特解：
$(y^2-3x^2)\mathrm{d}y+2xy\mathrm{d}x=0,y|_{x=0}=1$
______`,
      ans: String.raw`$y^3=y^2-x^2$，取过$(0,1)$的分支。`,
      exp: String.raw`初值的$x=0$，用$x/y$更顺手。令$u=x/y$，用$dx=y\,du+u\,dy$，原式化为$2uy\,du=(u^2-1)\,dy$。于是$d[(u^2-1)/y]=0$，即$x^2-y^2=Cy^3$。代入初值确定$C=-1$。`,
      rubric: []
    },
    {
      id: 'o-ch7-3-q2-s2',
      src: 'ch7-3-q2',
      point: ['第7章 微分方程', '微分方程基本概念与可分离变量方程'],
      type: 'fill',
      auto: false,
      score: 3,
      q: String.raw`求下列齐次方程满足所给初值条件的特解：
$y'=\dfrac{x}{y}+\dfrac{y}{x},y|_{x=1}=2$
______`,
      ans: String.raw`$y=x\sqrt{2\ln x+4}\ (x>e^{-2})$。`,
      exp: String.raw`令$u=y/x$后，等式两边的$u$相消，剩下$xu'=1/u$。积分得$u^2=2\ln x+C$，初值要求$u(1)=2$，所以$C=4$且取正根。到$x=e^{-2}$时$y=0$，原式中的$x/y$失去意义。`,
      rubric: []
    },
    {
      id: 'o-ch7-3-q2-s3',
      src: 'ch7-3-q2',
      point: ['第7章 微分方程', '微分方程基本概念与可分离变量方程'],
      type: 'fill',
      auto: false,
      score: 3,
      q: String.raw`求下列齐次方程满足所给初值条件的特解：
$(x^2+2xy-y^2)\mathrm{d}x+(y^2+2xy-x^2)\mathrm{d}y=0,y|_{x=1}=1$.
______`,
      ans: String.raw`$x^2+y^2=x+y$，取过$(1,1)$的分支。`,
      exp: String.raw`两个系数里都有$2xy$，且平方差符号相反。令$S=x+y,Q=x^2+y^2$，则$S\,dQ-Q\,dS$的两个系数正好是题中的二次式。除以$S^2$得到$d(Q/S)=0$，用初值算得常数为$1$。`,
      rubric: []
    },
    {
      id: 'o-ch7-3-q4-s1',
      src: 'ch7-3-q4',
      point: ['第7章 微分方程', '微分方程基本概念与可分离变量方程'],
      type: 'fill',
      auto: false,
      score: 3,
      q: String.raw`化下列方程为齐次方程，并求出通解：
$(2x-5y+3)\mathrm{d}x-(2x+4y-6)\mathrm{d}y=0$
______`,
      ans: String.raw`$(2x+y-3)^2(4y-x-3)=C$。`,
      exp: String.raw`两系数同时为零的点是$(1,1)$，故令$X=x-1,u=(y-1)/X$。得到$u+Xu'=(2-5u)/(2+4u)$，分离为$(\frac2{u+2}+\frac4{4u-1})du=-3\,dX/X$。积分后$(u+2)^2(4u-1)X^3$为常数，把平移量代回。`,
      rubric: []
    },
    {
      id: 'o-ch7-3-q4-s2',
      src: 'ch7-3-q4',
      point: ['第7章 微分方程', '微分方程基本概念与可分离变量方程'],
      type: 'fill',
      auto: false,
      score: 3,
      q: String.raw`化下列方程为齐次方程，并求出通解：
$(x-y-1)\mathrm{d}x+(4y+x-1)\mathrm{d}y=0$
______`,
      ans: String.raw`$\ln[(x-1)^2+4y^2]+\arctan\frac{2y}{x-1}=C$。`,
      exp: String.raw`两个常数都能并入$x-1$。令$X=x-1,u=y/X$，得$\frac{4u+1}{4u^2+1}du=-dX/X$。分子$4u$配分母的导数，剩下的$1$配反正切，积得$\frac12\ln(4u^2+1)+\frac12\arctan(2u)=-\ln|X|+C_1$。合并对数再代回。`,
      rubric: []
    },
    {
      id: 'o-ch7-3-q4-s3',
      src: 'ch7-3-q4',
      point: ['第7章 微分方程', '微分方程基本概念与可分离变量方程'],
      type: 'fill',
      auto: false,
      score: 3,
      q: String.raw`化下列方程为齐次方程，并求出通解：
$(3y-7x+7)\mathrm{d}x+(7y-3x+3)\mathrm{d}y=0$
______`,
      ans: String.raw`$(y-x+1)^2(y+x-1)^5=C$。`,
      exp: String.raw`令$X=x-1,u=y/X$，得$u+Xu'=(7-3u)/(7u-3)$。移项出现$u^2-1$，拆成$(\frac2{u-1}+\frac5{u+1})du=-7\,dX/X$。因此两项的指数分别是$2,5$，其和为$7$，正好消去代回时的$X$次幂。`,
      rubric: []
    },
    {
      id: 'o-ch7-3-q4-s4',
      src: 'ch7-3-q4',
      point: ['第7章 微分方程', '微分方程基本概念与可分离变量方程'],
      type: 'fill',
      auto: false,
      score: 3,
      q: String.raw`化下列方程为齐次方程，并求出通解：
$(x+y)\mathrm{d}x+(3x+3y-4)\mathrm{d}y=0$.
______`,
      ans: String.raw`$x+3y+2\ln|x+y-2|=C$，另有直线解$y=2-x$。`,
      exp: String.raw`两系数只依赖$x+y$，令$u=x+y$，得$u'=1+y'=2(u-2)/(3u-4)$。分离后左边为$(3+2/(u-2))du$，右边为$2dx$。积分得到$3u+2\ln|u-2|=2x+C$。常数解$u=2$在除法时被排除了，代回可验证它成立。`,
      rubric: []
    }
  ]
};
