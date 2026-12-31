/* 高等数学第6章 习题6-2 定积分在几何上的应用（30题）。 */
export default {
  id: 'ch6-1',
  name: '习题6-2 定积分在几何上的应用',
  questions: [
    {
      id: 'ch6-1-q1',
      point: ['第6章 定积分的应用', '定积分的几何应用'],
      type: 'calc',
      score: 6,
      q: String.raw`求图6-20中各阴影部分的面积.`,
      ans: String.raw`(1)由$\sqrt x=x$得交点横坐标$0,1$。其间$\sqrt x$在上，面积$\int_0^1(\sqrt x-x)\,dx=\frac23-\frac12=\frac16$。
(2)右端由$e^x=e$得$x=1$，左端是$y$轴，面积$\int_0^1(e-e^x)\,dx=e-(e-1)=1$。
(3)高度$3-x^2-2x=4-(x+1)^2$，两端为$-3,1$。平移$u=x+1$，面积$\int_{-2}^2(4-u^2)\,du=32/3$。
(4)直线在上，高度$2x+3-x^2=4-(x-1)^2$，两端为$-1,3$。用$u=x-1$后与第(3)问得到相同的积分，面积也是$32/3$。`,
      exp: String.raw`每张图先写阴影左端和右端的横坐标，再写上边界减下边界。后两幅图看起来位置不同，配方后可以比较它们的高度。`,
      fig: 'assets/img/fig6-20.png',
      rubric: [
        {text: String.raw`前两图边界与面积`, score: 2},
        {text: String.raw`第三图交点和平移`, score: 2},
        {text: String.raw`第四图上下次序与积分`, score: 2}
      ]
    },
    {
      id: 'ch6-1-q2',
      point: ['第6章 定积分的应用', '定积分的几何应用'],
      type: 'calc',
      score: 10,
      q: String.raw`求由下列各组曲线所围成的图形的面积：
(1)$y=\dfrac{1}{2}x^2$ 与 $x^2+y^2=8$（两部分都要计算）；
(2)$y=\dfrac{1}{x}$ 与直线 $y=x$ 及 $x=2$；
(3)$y=\mathrm{e}^x,y=\mathrm{e}^{-x}$ 与直线 $x=1$；
(4)$y=\ln x,y$ 轴与直线 $y=\ln a,y=\ln b\ (b>a>0)$.`,
      ans: String.raw`(1)联立得交点$(\pm2,2)$。上面一块面积为$2\int_0^2(\sqrt{8-x^2}-x^2/2)\,dx$。第一项在$[0,2]$下的面积等于圆心角$\pi/4$的扇形加直角三角形，即$\pi+2$。故上块为$2(\pi+2-4/3)=2\pi+4/3$，其余为$8\pi-(2\pi+4/3)=6\pi-4/3$。
(2)直线$x=2$在正支一侧，取正交点$x=1$，面积$\int_1^2(x-1/x)\,dx=3/2-\ln2$。
(3)两指数曲线在$x=0$相交，右侧$e^x$更高，面积$\int_0^1(e^x-e^{-x})\,dx=[e^x+e^{-x}]_0^1=e+1/e-2$。
(4)由$y=\ln x$得$x=e^y$，每条水平线从$0$到$e^y$，面积$\int_{\ln a}^{\ln b}e^y\,dy=b-a$。`,
      exp: String.raw`先挑切片方向。第(1)问用圆面积减去较小的一块，第(4)问用水平条，从左端到右端的长度容易写。`,
      rubric: [
        {text: String.raw`由交点和整圆面积求两块`, score: 4},
        {text: String.raw`取双曲线正支`, score: 2},
        {text: String.raw`辨明指数曲线上下次序`, score: 2},
        {text: String.raw`水平切片求对数曲线旁的面积`, score: 2}
      ]
    },
    {
      id: 'ch6-1-q3',
      point: ['第6章 定积分的应用', '定积分的几何应用'],
      type: 'calc',
      score: 6,
      q: String.raw`求抛物线 $y=-x^2+4x-3$ 及其在点 $(0,-3)$ 和 $(3,0)$ 处的切线所围成的图形的面积.`,
      ans: String.raw`$y'=4-2x$，两点处切线为$y=4x-3$与$y=-2x+6$，交于$x=3/2$。前半段上边界减去抛物线得$x^2$，后半段得$(3-x)^2$。两段对称，故$A=2\int_0^{3/2}x^2\,dx=9/4$。`,
      exp: String.raw`两条切线的交点决定了上边界在哪儿换线。把每条切线分别减去抛物线，会出现完全平方。`,
      rubric: [
        {text: String.raw`求两切线`, score: 2},
        {text: String.raw`交点处分段`, score: 2},
        {text: String.raw`利用对称性计算面积`, score: 2}
      ]
    },
    {
      id: 'ch6-1-q4',
      point: ['第6章 定积分的应用', '定积分的几何应用'],
      type: 'calc',
      score: 8,
      q: String.raw`求抛物线 $y^2=2px$ 及其在点 $\left(\dfrac{p}{2},p\right)$ 处的法线所围成的图形的面积.`,
      ans: String.raw`由$2yy'=2p$知给定点的切线斜率为$1$，法线为$x=3p/2-y$。与$x=y^2/(2p)$联立，得$(y-p)(y+3p)=0$。取$u=y/p$，横向宽度和纵向微元各带一个长度因子$|p|$，故$A=p^2\int_{-3}^1(3/2-u-u^2/2)\,du=16p^2/3$。`,
      exp: String.raw`法线斜率是切线斜率的负倒数。用$y$作变量，把抛物线和法线都写成$x$的表达式，就不用把抛物线拆成两支。`,
      rubric: [
        {text: String.raw`法线方程`, score: 3},
        {text: String.raw`两交点纵坐标`, score: 2},
        {text: String.raw`横向宽度和面积积分`, score: 3}
      ]
    },
    {
      id: 'ch6-1-q5',
      point: ['第6章 定积分的应用', '定积分的几何应用'],
      type: 'calc',
      score: 10,
      q: String.raw`求由下列各曲线所围成的图形的面积：
(1)$\rho=2a\cos\theta$；　（2）$x=a\cos^3 t,y=a\sin^3 t$；
(3)$\rho=2a(2+\cos\theta)$.`,
      ans: String.raw`(1)$\rho=2a\cos\theta$化为$(x-a)^2+y^2=a^2$，面积$\pi a^2$。用极坐标时$-\pi/2\le\theta\le\pi/2$就已描完一圈。
(2)第一象限内$dx=-3a\cos^2t\sin t\,dt$，取四倍面积得$A=12a^2\int_0^{\pi/2}\sin^4t\cos^2t\,dt$。将$\cos^2t$换成$1-\sin^2t$，利用正弦幂积分降阶得$12a^2(3\pi/16-5\pi/32)=3\pi a^2/8$。
(3)半径一周内不变号，$A=\frac12\int_0^{2\pi}4a^2(2+\cos\theta)^2\,d\theta$。展开后常数项积分为$8\pi$，余弦项为零，余弦平方项为$\pi$，故$A=18\pi a^2$。`,
      exp: String.raw`极坐标题先确定描一圈的角度范围。第(2)问只算第一象限，留意参数增加时$x$在减小。`,
      rubric: [
        {text: String.raw`辨认圆及一次描迹范围`, score: 2},
        {text: String.raw`星形线参数换元和幂积分`, score: 5},
        {text: String.raw`极坐标整周期积分`, score: 3}
      ]
    },
    {
      id: 'ch6-1-q6',
      point: ['第6章 定积分的应用', '定积分的几何应用'],
      type: 'calc',
      score: 8,
      q: String.raw`求由摆线 $x=a(t-\sin t),y=a(1-\cos t)$ 的一拱（$0\leqslant t\leqslant2\pi$）与横轴所围成的图形的面积.`,
      ans: String.raw`一拱上$x'(t)=a(1-\cos t)=y(t)$。于是$A=\int_0^{2\pi}y(t)x'(t)\,dt=a^2\int_0^{2\pi}(1-2\cos t+\cos^2t)\,dt$。整周期上三项依次积得$2\pi,0,\pi$，合计$3\pi a^2$。`,
      exp: String.raw`摆线给的是$x(t),y(t)$，面积元仍是$y\,dx$。先算$dx/dt$，看看它和$y$有什么关系。`,
      rubric: [
        {text: String.raw`写出参数微分`, score: 3},
        {text: String.raw`面积元代换`, score: 3},
        {text: String.raw`算出整周期积分`, score: 2}
      ]
    },
    {
      id: 'ch6-1-q7',
      point: ['第6章 定积分的应用', '定积分的几何应用'],
      type: 'calc',
      score: 8,
      q: String.raw`求对数螺线 $\rho=a\mathrm{e}^{\theta}$（$-\pi\leqslant\theta\leqslant\pi$）及射线 $\theta=\pi$ 所围成的图形的面积.`,
      ans: String.raw`$\theta=-\pi$与$\theta=\pi$是同一条射线，两端的半径差正好由这条射线补齐。每个小扇形面积为$\frac12\rho^2\,d\theta$，故$A=\frac{a^2}{2}\int_{-\pi}^{\pi}e^{2\theta}\,d\theta=\frac{a^2}4(e^{2\pi}-e^{-2\pi})$。`,
      exp: String.raw`起点和终点的方向其实相同，半径却不同。沿每个方向从原点扫到螺线，面积元里半径要平方。`,
      rubric: [
        {text: String.raw`确定螺线扫过的角度`, score: 2},
        {text: String.raw`平方半径写面积元`, score: 3},
        {text: String.raw`积分并代入端点`, score: 3}
      ]
    },
    {
      id: 'ch6-1-q8',
      point: ['第6章 定积分的应用', '定积分的几何应用'],
      type: 'calc',
      score: 10,
      q: String.raw`求下列各曲线所围成图形的公共部分的面积：
(1)$\rho=3\cos\theta$ 及 $\rho=1+\cos\theta$；　（2）$\rho=\sqrt{2}\sin\theta$ 及 $\rho^2=\cos 2\theta$.`,
      ans: String.raw`(1)图形上下对称。第一象限内由$3\cos\theta=1+\cos\theta$得$\theta=\pi/3$。在此之前心形线较近，之后圆较近。对称的两倍抵消面积元中的$1/2$，故$A=\int_0^{\pi/3}(1+\cos\theta)^2\,d\theta+\int_{\pi/3}^{\pi/2}9\cos^2\theta\,d\theta$。降幂后两项分别为$\pi/2+9\sqrt3/8$和$3\pi/4-9\sqrt3/8$，和为$5\pi/4$。
(2)图形左右对称。右半边要求$\cos2\theta\ge0$，故只算$0$到$\pi/4$。令$2\sin^2\theta=\cos2\theta$得$\theta=\pi/6$。前段圆的半径小，后段双纽线的半径小，故$A=\int_0^{\pi/6}2\sin^2\theta\,d\theta+\int_{\pi/6}^{\pi/4}\cos2\theta\,d\theta=\pi/6+(1-\sqrt3)/2$。`,
      exp: String.raw`公共部分要求沿同一条射线同时待在两条曲线里面，所以取较小半径。先看第一象限，在交点前后各试一个角度。`,
      rubric: [
        {text: String.raw`圆与心形线的交角和内侧曲线`, score: 3},
        {text: String.raw`利用上下对称求面积`, score: 2},
        {text: String.raw`确定双纽线有定义的角度和交角`, score: 3},
        {text: String.raw`利用左右对称求面积`, score: 2}
      ]
    },
    {
      id: 'ch6-1-q9',
      point: ['第6章 定积分的应用', '定积分的几何应用'],
      type: 'calc',
      score: 6,
      q: String.raw`求位于曲线 $y=\mathrm{e}^x$ 下方、该曲线过原点的切线的左方以及 $x$ 轴上方之间的图形的面积.`,
      ans: String.raw`在$t$处切线为$y=e^t(1+x-t)$，过原点要求$t=1$，即$y=ex$。当$x<0$时下边界为横轴，当$0\le x\le1$时下边界为切线。把两段上边界合起来，$A=\int_{-\infty}^1e^x\,dx-\int_0^1ex\,dx=e-e/2=e/2$。`,
      exp: String.raw`设切点横坐标为$t$，把原点代入切线方程。再看$x<0$时，围住区域下方的是哪条线。`,
      rubric: [
        {text: String.raw`求过原点的切线`, score: 2},
        {text: String.raw`辨明负半轴的边界`, score: 2},
        {text: String.raw`计算反常积分并减去三角形`, score: 2}
      ]
    },
    {
      id: 'ch6-1-q10',
      point: ['第6章 定积分的应用', '定积分的几何应用'],
      type: 'calc',
      score: 6,
      q: String.raw`求由抛物线 $y^2=4ax$ 与过焦点的弦所围成的图形面积的最小值.`,
      ans: String.raw`焦点为$(a,0)$，过焦点的弦写成$x=a+my$。令$u=y/(2a)-m$，则直线和抛物线横坐标之差为$a+my-y^2/(4a)=a(1+m^2-u^2)$。记$h=\sqrt{1+m^2}$，两交点对应$u=\pm h$，所以$A=2a^2\int_{-h}^h(h^2-u^2)\,du=\frac83a^2(1+m^2)^{3/2}$。$m=0$时取最小值$8a^2/3$，对应竖直弦$x=a$。`,
      exp: String.raw`用$x=a+my$表示过焦点的弦，可以把竖直弦也包括进来。对水平宽度配方，观察它的最大宽度和积分区间怎样随$m$变化。`,
      rubric: [
        {text: String.raw`过焦点的弦含竖直情形`, score: 2},
        {text: String.raw`配方得到面积随参数变化的式子`, score: 2},
        {text: String.raw`最小面积和取等的弦`, score: 2}
      ]
    },
    {
      id: 'ch6-1-q11',
      point: ['第6章 定积分的应用', '定积分的几何应用'],
      type: 'calc',
      score: 8,
      q: String.raw`已知抛物线 $y=px^2+qx$（其中 $p<0,q>0$）在第一象限内与直线 $x+y=5$ 相切，且此抛物线与 $x$ 轴所围成的图形的面积为 $A$. 问 $p$ 和 $q$ 为何值时，$A$ 达到最大值，并求出此最大值.`,
      ans: String.raw`联立得$px^2+(q+1)x-5=0$，故$(q+1)^2+20p=0$，即$p=-(q+1)^2/20$。切点横坐标为$10/(q+1)$，要求小于$5$，所以$q>1$。
抛物线与横轴交于$0,-q/p$，面积$A=\int_0^{-q/p}(px^2+qx)\,dx=q^3/(6p^2)=\frac{200q^3}{3(q+1)^4}$。于是$A'=\frac{200q^2(3-q)}{3(q+1)^5}$，在$q=3$处由正变负。此时$p=-4/5$，最大面积$225/32$。`,
      exp: String.raw`相切意味着联立方程有重根。用它消掉$p$后，还要用切点在第一象限这个条件来限制$q$。`,
      rubric: [
        {text: String.raw`相切关系和第一象限范围`, score: 3},
        {text: String.raw`积分得到面积函数`, score: 2},
        {text: String.raw`求出最大值与参数`, score: 3}
      ]
    },
    {
      id: 'ch6-1-q12',
      point: ['第6章 定积分的应用', '定积分的几何应用'],
      type: 'calc',
      score: 6,
      q: String.raw`由 $y=x^3,x=2,y=0$ 所围成的图形分别绕 $x$ 轴及 $y$ 轴旋转，计算所得两个旋转体的体积.`,
      ans: String.raw`绕$x$轴，圆盘半径为$x^3$，故$V_x=\pi\int_0^2x^6\,dx=128\pi/7$。绕$y$轴，竖条扫出的柱壳半径为$x$，高为$x^3$，故$V_y=2\pi\int_0^2x^4\,dx=64\pi/5$。`,
      exp: String.raw`同一根竖条，绕横轴变成薄圆盘，绕纵轴变成薄圆柱壳。分别写出半径和高度。`,
      rubric: [
        {text: String.raw`横轴旋转的圆盘半径与体积`, score: 3},
        {text: String.raw`纵轴旋转的柱壳或垫片体积`, score: 3}
      ]
    },
    {
      id: 'ch6-1-q13',
      point: ['第6章 定积分的应用', '定积分的几何应用'],
      type: 'calc',
      score: 8,
      q: String.raw`把星形线 $x^{2/3}+y^{2/3}=a^{2/3}$ 所围成的图形绕 $x$ 轴旋转（图6-21），计算所得旋转体的体积.`,
      ans: String.raw`上下两半绕$x$轴扫过同一批圆盘，只算一次。左右对称，故$V=2\pi\int_0^a(a^{2/3}-x^{2/3})^3\,dx$。令$x=au^3$，得$V=6\pi a^3\int_0^1u^2(1-u^2)^3\,du=6\pi a^3(\frac13-\frac35+\frac37-\frac19)=\frac{32}{105}\pi a^3$。`,
      exp: String.raw`每个横坐标只需上半条曲线给出的半径。为去掉分数次幂，试把$x/a$写成立方。`,
      fig: 'assets/img/fig6-21.png',
      rubric: [
        {text: String.raw`区分上下重叠和左右对称`, score: 3},
        {text: String.raw`从半径平方得到多项式积分`, score: 3},
        {text: String.raw`求出系数`, score: 2}
      ]
    },
    {
      id: 'ch6-1-q14',
      point: ['第6章 定积分的应用', '定积分的几何应用'],
      type: 'calc',
      score: 6,
      q: String.raw`用积分方法证明图6-22中球缺的体积为
$$V=\pi H^2\left(R-\frac{H}{3}\right).$$`,
      ans: String.raw`距球顶$t$的截面到球心的距离为$|R-t|$，圆盘半径平方为$R^2-(R-t)^2=2Rt-t^2$。因此$V=\pi\int_0^H(2Rt-t^2)\,dt=\pi H^2(R-H/3)$。`,
      exp: String.raw`沿球顶往下量距离$t$，这样球缺对应的范围正好是$0$到$H$。用勾股定理找截面半径的平方。`,
      fig: 'assets/img/fig6-22.png',
      rubric: [
        {text: String.raw`球截面半径平方`, score: 3},
        {text: String.raw`确定界限并积分证明`, score: 3}
      ]
    },
    {
      id: 'ch6-1-q15',
      point: ['第6章 定积分的应用', '定积分的几何应用'],
      type: 'calc',
      score: 10,
      q: String.raw`求下列已知曲线所围成的图形按指定的轴旋转所产生的旋转体的体积：
(1)$y=x^2,x=y^2$，绕 $y$ 轴；
(2)$y=\arcsin x,x=1,y=0$，绕 $x$ 轴；
(3)$x^2+(y-5)^2=16$，绕 $x$ 轴；
(4)摆线 $x=a(t-\sin t),y=a(1-\cos t)$ 的一拱，$y=0$，绕直线 $y=2a$.`,
      ans: String.raw`(1)交点为$(0,0),(1,1)$。水平切片绕$y$轴转成圆环，外半径$\sqrt y$，内半径$y^2$，故$V=\pi\int_0^1(y-y^4)\,dy=3\pi/10$。
(2)圆盘半径$\arcsin x$。令$x=\sin t$，得$V=\pi\int_0^{\pi/2}t^2\cos t\,dt$。两次分部积分得$\pi[t^2\sin t+2t\cos t-2\sin t]_0^{\pi/2}=\pi^3/4-2\pi$。
(3)令$h=\sqrt{16-x^2}$，外、内半径为$5+h,5-h$，平方差为$20h$。$\int_{-4}^4h\,dx$是半径为$4$的半圆面积$8\pi$，故$V=160\pi^2$。
(4)外半径$2a$，内半径$2a-y=a(1+\cos t)$，且$dx=a(1-\cos t)\,dt$。所以$V=\pi a^3\int_0^{2\pi}[4-(1+\cos t)^2](1-\cos t)\,dt$。展开后奇次余弦在整周期的积分为零，只剩$3+\cos^2t$的积分，得$7\pi^2a^3$。`,
      exp: String.raw`切片垂直于转轴时，先找最远和最近两条边到轴的距离。第(4)问转轴在图形上方，先别急着把$y$当半径。`,
      rubric: [
        {text: String.raw`两抛物线间的环形截面`, score: 2},
        {text: String.raw`反正弦换元和分部积分`, score: 2},
        {text: String.raw`偏心圆盘的内外半径平方差`, score: 3},
        {text: String.raw`摆线相对转轴的距离和参数微分`, score: 3}
      ]
    },
    {
      id: 'ch6-1-q16',
      point: ['第6章 定积分的应用', '定积分的几何应用'],
      type: 'calc',
      score: 6,
      q: String.raw`求圆盘 $x^2+y^2\leqslant a^2$ 绕 $x=-b\ (b>a>0)$ 旋转所成旋转体的体积.`,
      ans: String.raw`设$h=\sqrt{a^2-y^2}$。因$b>a$，转轴在圆盘外，截面为圆环，面积$\pi[(b+h)^2-(b-h)^2]=4\pi bh$。所以$V=4\pi b\int_{-a}^a\sqrt{a^2-y^2}\,dy=4\pi b\frac{\pi a^2}{2}=2\pi^2a^2b$。`,
      exp: String.raw`取一条水平弦。它的两个端点到转轴的距离分别为圆心到轴的距离加、减半弦长。平方相减后能认出哪个平面图形的面积？`,
      rubric: [
        {text: String.raw`找截面的两个半径`, score: 2},
        {text: String.raw`化简平方差`, score: 2},
        {text: String.raw`利用半圆面积`, score: 2}
      ]
    },
    {
      id: 'ch6-1-q17',
      point: ['第6章 定积分的应用', '定积分的几何应用'],
      type: 'calc',
      score: 6,
      q: String.raw`设有一截锥体，其高为 $h$，上、下底均为椭圆，椭圆的轴长分别为 $2a,2b$ 和 $2A,2B$，求这截锥体的体积.`,
      ans: String.raw`取$t=x/h$，其中$x$从下底往上量。由相似关系，截面半轴为$A(1-t)+at$和$B(1-t)+bt$。因此$V=\pi h\int_0^1[AB(1-t)^2+(aB+bA)t(1-t)+abt^2]\,dt$。三个权重积分依次为$1/3,1/6,1/3$，故$V=\pi h[2(AB+ab)+aB+bA]/6$。`,
      exp: String.raw`把离下底的高度除以$h$作为比例。两根半轴随高度线性变化，但截面积是它们的乘积。`,
      rubric: [
        {text: String.raw`按高度确定两根半轴`, score: 2},
        {text: String.raw`写出椭圆截面积`, score: 2},
        {text: String.raw`积分化简`, score: 2}
      ]
    },
    {
      id: 'ch6-1-q18',
      point: ['第6章 定积分的应用', '定积分的几何应用'],
      type: 'calc',
      score: 6,
      q: String.raw`计算底面是半径为 $R$ 的圆，而垂直于底面上一条固定直径的所有截面都是等边三角形的立体体积（图6-23）.`,
      ans: String.raw`以 $x$ 为积分变量，则 $x$ 的变化范围为 $[-R,R]$，相应的截面等边三角形边长为
$2\sqrt{R^2-x^2}$，面积为 $\dfrac{\sqrt3}{4}\left(2\sqrt{R^2-x^2}\right)^2=\sqrt3(R^2-x^2)$，因此体积为
$$V=\int_{-R}^R\sqrt3(R^2-x^2)\mathrm{d}x=\frac{4\sqrt3}{3}R^3.$$`,
      exp: String.raw`沿固定直径放$x$轴。等边三角形的边长是底面圆里的一条完整弦，先由勾股定理求半弦长。`,
      fig: 'assets/img/fig6-23.png',
      rubric: [
        {text: String.raw`求弦长`, score: 2},
        {text: String.raw`边长换为等边三角形面积`, score: 2},
        {text: String.raw`沿整条直径积分`, score: 2}
      ]
    },
    {
      id: 'ch6-1-q19',
      point: ['第6章 定积分的应用', '定积分的几何应用'],
      type: 'calc',
      score: 8,
      q: String.raw`证明：由平面图形 $0\leqslant a\leqslant x\leqslant b,0\leqslant y\leqslant f(x)$ 绕 $y$ 轴旋转所成的旋转体的体积为
$$V=2\pi\int_a^b xf(x)\mathrm{d}x.$$`,
      ans: String.raw`取宽$\Delta x$的竖条，先把高度固定为$f(x)$。旋转后的薄壳体积为$\pi[(x+\Delta x)^2-x^2]f(x)=(2\pi x+\pi\Delta x)f(x)\Delta x$。分割加细时，含$(\Delta x)^2$的项的总和趋于零，留下的和正是$2\pi\int_a^bxf(x)\,dx$。这也就是周长乘高度再乘厚度。`,
      exp: String.raw`让竖条绕纵轴转一周。把得到的薄柱壳剪开铺平，它的长、宽和厚各是多少？`,
      rubric: [
        {text: String.raw`确定薄柱壳的尺寸`, score: 3},
        {text: String.raw`由两圆柱体积差得到一阶项`, score: 3},
        {text: String.raw`求和取极限`, score: 2}
      ]
    },
    {
      id: 'ch6-1-q20',
      point: ['第6章 定积分的应用', '定积分的几何应用'],
      type: 'calc',
      score: 8,
      q: String.raw`利用柱壳公式$V=2\pi\int_a^bxf(x)\,dx$，计算曲线$y=\sin x\ (0\le x\le\pi)$与$x$轴所围图形绕$y$轴旋转所得的体积。`,
      ans: String.raw`这里$f(x)=\sin x$，故$V=2\pi I$，其中$I=\int_0^\pi x\sin x\,dx$。令$u=\pi-x$，得$I=\int_0^\pi(\pi-u)\sin u\,du$。相加得$2I=\pi\int_0^\pi\sin x\,dx=2\pi$，故$V=2\pi^2$。`,
      exp: String.raw`竖条到转轴的距离是$x$。若不想分部积分，想想$x$和$\pi-x$两处柱壳的高度有什么关系。`,
      rubric: [
        {text: String.raw`代入柱壳半径和高度`, score: 3},
        {text: String.raw`对称换元或分部积分`, score: 3},
        {text: String.raw`计算体积`, score: 2}
      ]
    },
    {
      id: 'ch6-1-q21',
      point: ['第6章 定积分的应用', '定积分的几何应用'],
      type: 'calc',
      score: 10,
      q: String.raw`设由抛物线 $y=2x^2$ 和直线 $x=a,x=2$ 及 $y=0$ 所围成的平面图形为 $D_1$，由抛物线 $y=2x^2$ 和直线 $x=a$ 及 $y=0$ 所围成的平面图形为 $D_2$，其中 $0<a<2$（图6-24）.
(1)试求 $D_1$ 绕 $x$ 轴旋转而成的旋转体体积 $V_1$，$D_2$ 绕 $y$ 轴旋转而成的旋转体体积 $V_2$；
(2)问当 $a$ 为何值时，$V_1+V_2$ 取得最大值？试求此最大值.`,
      ans: String.raw`(1)$D_1$在$a\le x\le2$，绕$x$轴用半径$2x^2$的圆盘，得$V_1=\pi\int_a^2(2x^2)^2\,dx=\frac{4\pi}5(32-a^5)$。$D_2$在$0\le x\le a$，绕$y$轴用柱壳，得$V_2=2\pi\int_0^ax(2x^2)\,dx=\pi a^4$。
(2)总量对$a$的导数为$4\pi a^3(1-a)$，在$(0,1)$为正，在$(1,2)$为负，所以$a=1$时最大，值为$4\pi(32-1)/5+\pi=129\pi/5$。`,
      exp: String.raw`两块区域的转轴不同，分割线$x=a$左边用柱壳，右边用圆盘。再把两个体积加成$a$的函数。`,
      fig: 'assets/img/fig6-24.png',
      rubric: [
        {text: String.raw`第一块圆盘体积`, score: 3},
        {text: String.raw`第二块柱壳体积`, score: 3},
        {text: String.raw`分析和的导数符号`, score: 2},
        {text: String.raw`最大值点及最大值`, score: 2}
      ]
    },
    {
      id: 'ch6-1-q22',
      point: ['第6章 定积分的应用', '定积分的几何应用'],
      type: 'calc',
      score: 8,
      q: String.raw`计算曲线 $y=\ln x$ 上相应于 $\sqrt{3}\leqslant x\leqslant\sqrt{8}$ 的一段弧的长度.`,
      ans: String.raw`$y'=1/x$，所求弧长$s=\int_{\sqrt3}^{\sqrt8}\frac{\sqrt{1+x^2}}x\,dx$。令$u=\sqrt{1+x^2}$，则$x\,dx=u\,du$，故$s=\int_2^3\frac{u^2}{u^2-1}\,du$。拆为$1+\frac12(\frac1{u-1}-\frac1{u+1})$，得$s=1+\frac12\ln(3/2)$。`,
      exp: String.raw`弧长元里会有$\sqrt{1+x^2}/x$，而两个端点代进根号恰好得到整数。直接拿这个根号换元。`,
      rubric: [
        {text: String.raw`弧长微分`, score: 3},
        {text: String.raw`换元和部分分式`, score: 3},
        {text: String.raw`计算端点差`, score: 2}
      ]
    },
    {
      id: 'ch6-1-q23',
      point: ['第6章 定积分的应用', '定积分的几何应用'],
      type: 'calc',
      score: 8,
      q: String.raw`计算半立方抛物线 $y^2=\dfrac{2}{3}(x-1)^3$ 被抛物线 $y^2=\dfrac{x}{3}$ 截得的一段弧的长度.`,
      ans: String.raw`联立得$2(x-1)^3=x$，即$(x-2)(2x^2-2x+1)=0$，故交点横坐标均为$2$。上半支从$x=1$出发，$y=\sqrt{2/3}(x-1)^{3/2}$，所以$(y')^2=3(x-1)/2$。总长为$2\int_1^2\sqrt{1+3(x-1)/2}\,dx=\frac89[(5/2)^{3/2}-1]$。`,
      exp: String.raw`先找两交点。上下两段弧关于横轴对称，只需求上半支的导数平方，根号会简化。`,
      rubric: [
        {text: String.raw`求交点并确定两段对称弧`, score: 3},
        {text: String.raw`正确计算导数平方`, score: 3},
        {text: String.raw`弧长积分`, score: 2}
      ]
    },
    {
      id: 'ch6-1-q24',
      point: ['第6章 定积分的应用', '定积分的几何应用'],
      type: 'calc',
      score: 6,
      q: String.raw`计算抛物线 $y^2=2px$ 从顶点到这曲线上的一点 $M(x,y)$ 的弧长.`,
      ans: String.raw`取$u=|y|$，$p>0$。横坐标对纵坐标的导数为$y/p$，所以$s=\int_0^u\sqrt{1+(t/p)^2}\,dt$。利用$\int\sqrt{p^2+t^2}\,dt$的原函数，得$s=\frac{u\sqrt{p^2+u^2}}{2p}+\frac p2\ln\frac{u+\sqrt{p^2+u^2}}p$。其中对数分母$p$来自下限$t=0$。`,
      exp: String.raw`写成$x=y^2/(2p)$，顶点处的导数就不会发散。上下两支长度相同，可以用纵坐标的绝对值作上限。`,
      rubric: [
        {text: String.raw`选择纵坐标并照顾下半支`, score: 2},
        {text: String.raw`写出弧长积分`, score: 2},
        {text: String.raw`正确代入对数项下限`, score: 2}
      ]
    },
    {
      id: 'ch6-1-q25',
      point: ['第6章 定积分的应用', '定积分的几何应用'],
      type: 'calc',
      score: 6,
      q: String.raw`计算星形线 $x=a\cos^3 t,y=a\sin^3 t$（图6-25）的全长.`,
      ans: String.raw`$s=4\displaystyle\int_0^{\frac\pi2}\sqrt{(-3a\cos^2t\sin t)^2+(3a\sin^2t\cos t)^2}\mathrm{d}t$
$$=12a\int_0^{\frac\pi2}\sin t\cos t\mathrm{d}t=6a.$$`,
      exp: String.raw`取第一象限的一段，求两个参数导数的平方和。提出公因子后利用三角恒等式。`,
      fig: 'assets/img/fig6-25.png',
      rubric: [
        {text: String.raw`参数求导`, score: 2},
        {text: String.raw`算出第一象限弧长`, score: 2},
        {text: String.raw`按四段对称得到全长`, score: 2}
      ]
    },
    {
      id: 'ch6-1-q26',
      point: ['第6章 定积分的应用', '定积分的几何应用'],
      type: 'calc',
      score: 8,
      q: String.raw`将绕在圆（半径为 $a$）上的细线放开拉直，使细线与圆周始终相切（图6-26），细线端点画出的轨迹叫做圆的渐伸线，它的方程为
$$\begin{cases}
x=a(\cos t+t\sin t),\\
y=a(\sin t-t\cos t).
\end{cases}$$
算出这曲线上相应于 $0\leqslant t\leqslant\pi$ 的一段弧的长度.`,
      ans: String.raw`$\dfrac{\mathrm{d}x}{\mathrm{d}t}=at\cos t,\dfrac{\mathrm{d}y}{\mathrm{d}t}=at\sin t$，因此有
$$s=\int_0^\pi\sqrt{\left(\frac{\mathrm{d}x}{\mathrm{d}t}\right)^2+\left(\frac{\mathrm{d}y}{\mathrm{d}t}\right)^2}\mathrm{d}t=\int_0^\pi at\mathrm{d}t=\frac a2\pi^2.$$`,
      exp: String.raw`乘积求导会产生两项，其中一项恰好抵消前面的三角函数导数。把余下的分量平方相加。`,
      fig: 'assets/img/fig6-26.png',
      rubric: [
        {text: String.raw`乘积求导并化简`, score: 3},
        {text: String.raw`利用正弦余弦平方和得到速率`, score: 3},
        {text: String.raw`按参数范围积分`, score: 2}
      ]
    },
    {
      id: 'ch6-1-q27',
      point: ['第6章 定积分的应用', '定积分的几何应用'],
      type: 'calc',
      score: 6,
      q: String.raw`在摆线 $x=a(t-\sin t),y=a(1-\cos t)$ 上求分摆线第一拱成 $1:3$ 的点的坐标.`,
      ans: String.raw`对应于摆线第一拱的参数 $t$ 的范围为 $[0,2\pi]$，参数 $t$ 在范围 $[0,t_0]$ 时摆线的长度为
$$s_0=\int_0^{t_0}\sqrt{a^2(1-\cos t)^2+a^2\sin^2t}\mathrm{d}t=a\int_0^{t_0}2\sin\frac t2\mathrm{d}t$$
$$=4a\left(1-\cos\frac{t_0}{2}\right),$$
当 $t_0=2\pi$ 时，长度为 $8a$，故所求点对应的参数 $t_0$ 满足 $4a\left(1-\cos\dfrac{t_0}{2}\right)=\dfrac{8a}{4}$，解得
$t_0=\dfrac{2\pi}{3}$，从而得到点的坐标为 $\left(\left(\dfrac{2\pi}{3}-\dfrac{\sqrt3}{2}\right)a,\dfrac{3a}{2}\right)$.`,
      exp: String.raw`题目分的是弧长。先写从$t=0$走到任意$t$的路程，再让它等于整拱的四分之一。`,
      rubric: [
        {text: String.raw`半角公式得到弧长函数`, score: 2},
        {text: String.raw`按长度比确定参数`, score: 2},
        {text: String.raw`代回参数方程得到坐标`, score: 2}
      ]
    },
    {
      id: 'ch6-1-q28',
      point: ['第6章 定积分的应用', '定积分的几何应用'],
      type: 'calc',
      score: 8,
      q: String.raw`求对数螺线 $\rho=\mathrm{e}^{a\theta}$ 相应于 $0\leqslant\theta\leqslant\varphi$ 的一段弧长.`,
      ans: String.raw`$\rho'=a\rho$，故$ds=\sqrt{\rho^2+(\rho')^2}\,d\theta=\sqrt{1+a^2}e^{a\theta}\,d\theta$。从$0$积到$\varphi$，若$a\ne0$则$s=\frac{\sqrt{1+a^2}}{a}(e^{a\varphi}-1)$。若$a=0$，曲线是单位圆，对应弧长$\varphi$。`,
      exp: String.raw`半径随角度也在变，弧长元要同时计入径向变化和转动。这里半径求导后仍和自己成比例。`,
      rubric: [
        {text: String.raw`半径与角导数`, score: 3},
        {text: String.raw`极坐标弧长元`, score: 3},
        {text: String.raw`代入两个角度端点`, score: 2}
      ]
    },
    {
      id: 'ch6-1-q29',
      point: ['第6章 定积分的应用', '定积分的几何应用'],
      type: 'calc',
      score: 8,
      q: String.raw`求曲线 $\rho\theta=1$ 相应于 $\dfrac{3}{4}\leqslant\theta\leqslant\dfrac{4}{3}$ 的一段弧长.`,
      ans: String.raw`$\rho=1/\theta$，$\rho'=-1/\theta^2$，故$s=\int_{3/4}^{4/3}\frac{\sqrt{1+\theta^2}}{\theta^2}\,d\theta$。将$d\theta/\theta^2$积成$-1/\theta$，得$s=[-\frac{\sqrt{1+\theta^2}}\theta+\ln(\theta+\sqrt{1+\theta^2})]_{3/4}^{4/3}$。第一项给出$5/3-5/4=5/12$，后一项给出$\ln(3/2)$，所以$s=5/12+\ln(3/2)$。`,
      exp: String.raw`把$\rho$写成角度的倒数。弧长元里出现的$1/\theta^2$恰好能积回倒数，适合分部积分。`,
      rubric: [
        {text: String.raw`极坐标弧长元`, score: 3},
        {text: String.raw`分部积分降低分母幂次`, score: 3},
        {text: String.raw`计算根式与对数端点`, score: 2}
      ]
    },
    {
      id: 'ch6-1-q30',
      point: ['第6章 定积分的应用', '定积分的几何应用'],
      type: 'calc',
      score: 6,
      q: String.raw`求心形线 $\rho=a(1+\cos\theta)$ 的全长.`,
      ans: String.raw`$\rho'= -a\sin\theta$，故$\rho^2+(\rho')^2=2a^2(1+\cos\theta)=4a^2\cos^2(\theta/2)$。弧长元为$2a|\cos(\theta/2)|\,d\theta$，两半对称，得$s=4a\int_0^\pi\cos(\theta/2)\,d\theta=8a$。`,
      exp: String.raw`先化简$\rho^2+(\rho')^2$，再用半角公式。开方后要注意半角余弦在哪个区间为负。`,
      rubric: [
        {text: String.raw`半角化简`, score: 2},
        {text: String.raw`绝对值及分段`, score: 2},
        {text: String.raw`积分得到全长`, score: 2}
      ]
    }
  ]
};
