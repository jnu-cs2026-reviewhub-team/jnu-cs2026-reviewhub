/* 高等数学第7章 习题7-3 齐次方程。（4题）。 */
export default {
  id: 'ch7-3',
  name: '习题7-3 齐次方程',
  questions: [
    {
      id: 'ch7-3-q1',
      point: ['第7章 微分方程', '微分方程基本概念与可分离变量方程'],
      type: 'calc',
      score: 10,
      q: String.raw`求下列齐次方程的通解：
(1)$xy'-y-\sqrt{y^2-x^2}=0$；　　　　（2）$x\dfrac{\mathrm{d}y}{\mathrm{d}x}=y\ln\dfrac{y}{x}$；
(3)$(x^2+y^2)\mathrm{d}x-xy\mathrm{d}y=0$；　　　　（4）$(x^3+y^3)\mathrm{d}x-3xy^2\mathrm{d}y=0$；
(5)$\left(2x\sin\dfrac{y}{x}+3y\cos\dfrac{y}{x}\right)\mathrm{d}x-3x\cos\dfrac{y}{x}\mathrm{d}y=0$；
(6)$(1+2\mathrm{e}^{x/y})\mathrm{d}x+2\mathrm{e}^{x/y}\left(1-\dfrac{x}{y}\right)\mathrm{d}y=0$.`,
      ans: String.raw`(1)记$v=\sqrt{y^2-x^2}$。在$v>0$的区间内，$v'=(yy'-x)/v$。由$xy'=y+v$得$y'(y-v)=(y+v)(y-v)/x=x$，所以$yy'-x=vy'$，即$v'=y'$。故$y-\sqrt{y^2-x^2}=C$，等价于$y=(x^2+C^2)/(2C)$且$y-C\ge0,\ C\ne0$。另有直线解$y=\pm x$。
(2)令$u=y/x>0$，得$xu'=u(\ln u-1)$。再令$v=\ln u-1$，有$xv'=v$，故$v=Cx$，即$y=xe^{1+Cx}$。
(3)代入$y=xu$后$1+u^2=u(u+xu')$，同类项相消得$u\,du=dx/x$，故$y^2=x^2(2\ln|x|+C)$。
(4)令$y=xu$，将$y'=u+xu'$代入得$3xu^2u'=1-2u^3$。令$v=1-2u^3$，则$xv'=-2v$，所以$x^2v=C$，即$x^3-2y^3=Cx$。
(5)代入$y=xu$后含$u\cos u$的两项消去，剩$3x\cos u\,u'=2\sin u$。令$v=\sin u$，则$3xv'=2v$，故$\sin^3(y/x)=Cx^2$。
(6)指数写成$x/y$，先算$d(ye^{x/y})=e^{x/y}dx+e^{x/y}(1-x/y)dy$。与原式比对，得$d(x+2ye^{x/y})=0$，故$x+2ye^{x/y}=C$。`,
      exp: String.raw`齐次方程里$y/x$反复出现，代入$y=xu$后别漏掉$u$这一项。第(1)问可以直接对根式求导，第(6)问也可以从乘积微分反向认式。`,
      rubric: [
        {text: String.raw`处理根式符号和直线解`, score: 2},
        {text: String.raw`比值与对数代换`, score: 2},
        {text: String.raw`第(3)(4)问消去相同幂次`, score: 2},
        {text: String.raw`正弦代换分离变量`, score: 2},
        {text: String.raw`指数乘积的全微分`, score: 2}
      ]
    },
    {
      id: 'ch7-3-q2',
      point: ['第7章 微分方程', '微分方程基本概念与可分离变量方程'],
      type: 'calc',
      score: 10,
      q: String.raw`求下列齐次方程满足所给初值条件的特解：
(1)$(y^2-3x^2)\mathrm{d}y+2xy\mathrm{d}x=0,y|_{x=0}=1$；
(2)$y'=\dfrac{x}{y}+\dfrac{y}{x},y|_{x=1}=2$；
(3)$(x^2+2xy-y^2)\mathrm{d}x+(y^2+2xy-x^2)\mathrm{d}y=0,y|_{x=1}=1$.`,
      ans: String.raw`(1)当$y\ne0$时，考虑$d[(x^2-y^2)/y^3]$，通分后为$[2xy\,dx+(y^2-3x^2)\,dy]/y^4=0$。因此$x^2-y^2=Cy^3$。初值给$C=-1$，故$y^3=y^2-x^2$，取经过$(0,1)$的分支。
(2)令$u=y/x$，则$u+xu'=1/u+u$，即$u\,du=dx/x$。在$u(1)=2$处定常数得$u^2=2\ln x+4$，故$y=x\sqrt{2\ln x+4}$，取$x>e^{-2}$。
(3)记$S=x+y,Q=x^2+y^2$。展开$S\,dQ-Q\,dS$正好得到原式，故$d(Q/S)=0$。代入$(1,1)$得$Q/S=1$，即$x^2+y^2=x+y$，取过$(1,1)$的分支。`,
      exp: String.raw`第(1)问初值在$x=0$，不要先除以$x$。第(3)问中$x+y$和$x^2+y^2$的微分很简单，可以尝试用它们重排方程。`,
      rubric: [
        {text: String.raw`不除以零地求出首问隐式解并代初值`, score: 3},
        {text: String.raw`分离变量并按初值取正分支`, score: 3},
        {text: String.raw`识别商的微分或齐次代换再定常数`, score: 4}
      ]
    },
    {
      id: 'ch7-3-q3',
      point: ['第7章 微分方程', '微分方程基本概念与可分离变量方程'],
      type: 'calc',
      score: 8,
      q: String.raw`设有联结 $O(0,0)$ 和 $A(1,1)$ 的一段向上凸的曲线弧 $\overset{\frown}{OA}$，对于 $\overset{\frown}{OA}$ 上任一点 $P(x,y)$，曲线弧 $\overset{\frown}{OP}$ 与直线段 $\overline{OP}$ 所围图形的面积为 $x^2$，求曲线弧 $\overset{\frown}{OA}$ 的方程.`,
      ans: String.raw`设弧为$y=y(x)$。曲线在弦上方，所以$\int_0^xy(t)\,dt-\frac12xy(x)=x^2$。对$x$求导，得$y-xy'=4x$。这正好能凑商的导数，$(y/x)'=-4/x$。于是$y=x(C-4\ln x)$。由$y(1)=1$得$C=1$，故$y=x(1-4\ln x)\ (0<x\le1)$。由于$x\ln x\to0$，补上$y(0)=0$便过原点，且$y''=-4/x<0$，符合所给形状。`,
      exp: String.raw`先把面积写成曲线下的面积减去直线段下的三角形面积。终点$P$随$x$变，所以三角形的底和高都要求导。`,
      rubric: [
        {text: String.raw`用曲线和弦之差列面积式`, score: 3},
        {text: String.raw`求导化为一阶方程`, score: 3},
        {text: String.raw`定常数并说明原点取值`, score: 2}
      ]
    },
    {
      id: 'ch7-3-q4',
      point: ['第7章 微分方程', '微分方程基本概念与可分离变量方程'],
      type: 'calc',
      score: 10,
      q: String.raw`化下列方程为齐次方程，并求出通解：
(1)$(2x-5y+3)\mathrm{d}x-(2x+4y-6)\mathrm{d}y=0$；
(2)$(x-y-1)\mathrm{d}x+(4y+x-1)\mathrm{d}y=0$；
(3)$(3y-7x+7)\mathrm{d}x+(7y-3x+3)\mathrm{d}y=0$；
(4)$(x+y)\mathrm{d}x+(3x+3y-4)\mathrm{d}y=0$.`,
      ans: String.raw`(1)令$X=x-1,Y=y-1,u=Y/X$。两常数项消失，$u+Xu'=(2-5u)/(2+4u)$，得$\frac{4u+2}{(u+2)(4u-1)}du=-dX/X$。左边拆为$\frac{2}{3(u+2)}+\frac4{3(4u-1)}$，积分得$(u+2)^2(4u-1)X^3=C$，即$(2x+y-3)^2(4y-x-3)=C$。
(2)令$X=x-1,u=y/X$，得$u+Xu'=(u-1)/(4u+1)$，所以$\frac{4u+1}{4u^2+1}du=-dX/X$。分子的$4u$给对数，常数$1$给反正切，积分整理得$\ln[(x-1)^2+4y^2]+\arctan\frac{2y}{x-1}=C$，在$x\ne1$的区间取连续分支。
(3)令$X=x-1,u=y/X$，有$u+Xu'=(7-3u)/(7u-3)$。分离后$(\frac2{u-1}+\frac5{u+1})du=-7\,dX/X$，积分得$(y-x+1)^2(y+x-1)^5=C$。
(4)令$u=x+y$，则$u'=1+\frac u{4-3u}=\frac{2(u-2)}{3u-4}$。对$u\ne2$，积分$(3+\frac2{u-2})\,du=2\,dx$得$x+3y+2\ln|x+y-2|=C$。分离时除去的$u=2$也成立，即$y=2-x$。`,
      exp: String.raw`前三问找到两个一次式共同为零的点，把它平移到原点。最后一问的两个一次式没有公共零点，但都只依赖$x+y$。`,
      rubric: [
        {text: String.raw`平移后分解两个一次因子`, score: 3},
        {text: String.raw`第二问区分对数与反正切`, score: 2},
        {text: String.raw`第三问部分分式与幂指数`, score: 2},
        {text: String.raw`末问用和作变量并检查直线解`, score: 3}
      ]
    }
  ]
};
