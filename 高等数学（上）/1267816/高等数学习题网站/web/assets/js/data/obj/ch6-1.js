/* 模拟考试客观题版本：由课后习题就地改造，独立id，src指向原题。 */
export default {
  id: 'o-ch6-1',
  name: '习题6-2 定积分在几何上的应用',
  questions: [
    {
      id: 'o-ch6-1-q2-s1',
      src: 'ch6-1-q2',
      point: ['第6章 定积分的应用', '定积分的几何应用'],
      type: 'fill',
      auto: false,
      score: 3,
      q: String.raw`求由下列各组曲线所围成的图形的面积：
$y=\dfrac{1}{2}x^2$ 与 $x^2+y^2=8$（两部分都要计算）
______`,
      ans: String.raw`抛物线上方的面积为$2\pi+4/3$，另一块为$6\pi-4/3$。`,
      exp: String.raw`联立得交点$(\pm2,2)$。上面一块是$\int_{-2}^2(\sqrt{8-x^2}-x^2/2)\,dx$。第一项可拆成圆心角为$\pi/2$的扇形和底为$4$、高为$2$的三角形，得$2\pi+4$。扣掉抛物线下的$8/3$，再用整圆面积$8\pi$减去这块就得到另一块。`,
      rubric: []
    },
    {
      id: 'o-ch6-1-q2-s2',
      src: 'ch6-1-q2',
      point: ['第6章 定积分的应用', '定积分的几何应用'],
      type: 'fill',
      auto: false,
      score: 3,
      q: String.raw`求由下列各组曲线所围成的图形的面积：
$y=\dfrac{1}{x}$ 与直线 $y=x$ 及 $x=2$
______`,
      ans: String.raw`$3/2-\ln2$`,
      exp: String.raw`直线与双曲线交于$x=\pm1$，但与$x=2$围成封闭区域的是正支。$1<x<2$时直线在上，面积为$\int_1^2(x-1/x)\,dx=[x^2/2-\ln x]_1^2$。`,
      rubric: []
    },
    {
      id: 'o-ch6-1-q2-s3',
      src: 'ch6-1-q2',
      point: ['第6章 定积分的应用', '定积分的几何应用'],
      type: 'fill',
      auto: false,
      score: 3,
      q: String.raw`求由下列各组曲线所围成的图形的面积：
$y=\mathrm{e}^x,y=\mathrm{e}^{-x}$ 与直线 $x=1$
______`,
      ans: String.raw`$e+e^{-1}-2$`,
      exp: String.raw`两条曲线在$x=0$相交。向右走，$e^x$上升，$e^{-x}$下降，故面积为$\int_0^1(e^x-e^{-x})\,dx$。原函数是$e^x+e^{-x}$，代下限时要减去两个$1$。`,
      rubric: []
    },
    {
      id: 'o-ch6-1-q2-s4',
      src: 'ch6-1-q2',
      point: ['第6章 定积分的应用', '定积分的几何应用'],
      type: 'fill',
      auto: false,
      score: 3,
      q: String.raw`求由下列各组曲线所围成的图形的面积：
$y=\ln x,y$ 轴与直线 $y=\ln a,y=\ln b\ (b>a>0)$.
______`,
      ans: String.raw`$b-a$`,
      exp: String.raw`沿水平方向切，左边界是纵轴，右边界是$x=e^y$。水平条长始终为正，即使$\ln a<0$也不用拆段。面积$\int_{\ln a}^{\ln b}e^y\,dy=[e^y]_{\ln a}^{\ln b}$。`,
      rubric: []
    },
    {
      id: 'o-ch6-1-q15-s1',
      src: 'ch6-1-q15',
      point: ['第6章 定积分的应用', '定积分的几何应用'],
      type: 'fill',
      score: 3,
      q: String.raw`曲线$y=x^2,x=y^2$围成的图形绕$y$轴旋转，设体积为$V$，则$V/\pi=$______。`,
      ans: String.raw`$\frac{3}{10}$`,
      exp: String.raw`将曲线写成$x=\sqrt y$和$x=y^2$。在$0<y<1$上前者更远，旋转一周得到圆环，除去$\pi$后的面积是两半径的平方差$y-y^4$。积分为$1/2-1/5=3/10$。`,
      rubric: []
    },
    {
      id: 'o-ch6-1-q15-s2',
      src: 'ch6-1-q15',
      point: ['第6章 定积分的应用', '定积分的几何应用'],
      type: 'fill',
      auto: false,
      score: 3,
      q: String.raw`求下列已知曲线所围成的图形按指定的轴旋转所产生的旋转体的体积：
$y=\arcsin x,x=1,y=0$，绕 $x$ 轴
______`,
      ans: String.raw`$\pi^3/4-2\pi$`,
      exp: String.raw`用半径$\arcsin x$的圆盘，得$V=\pi\int_0^1(\arcsin x)^2\,dx$。令$x=\sin t$，反三角函数变回$t$，得到$\pi\int_0^{\pi/2}t^2\cos t\,dt$。两次分部积分后代入$\pi[t^2\sin t+2t\cos t-2\sin t]_0^{\pi/2}$。`,
      rubric: []
    },
    {
      id: 'o-ch6-1-q15-s3',
      src: 'ch6-1-q15',
      point: ['第6章 定积分的应用', '定积分的几何应用'],
      type: 'fill',
      auto: false,
      score: 3,
      q: String.raw`求下列已知曲线所围成的图形按指定的轴旋转所产生的旋转体的体积：
$x^2+(y-5)^2=16$，绕 $x$ 轴
______`,
      ans: String.raw`$160\pi^2$`,
      exp: String.raw`圆心高$5$，半径只有$4$，转出来中间有孔。令$h=\sqrt{16-x^2}$，横截面面积为$\pi[(5+h)^2-(5-h)^2]=20\pi h$。$h$从$-4$到$4$的积分为半圆面积$8\pi$。`,
      rubric: []
    },
    {
      id: 'o-ch6-1-q15-s4',
      src: 'ch6-1-q15',
      point: ['第6章 定积分的应用', '定积分的几何应用'],
      type: 'fill',
      auto: false,
      score: 3,
      q: String.raw`求下列已知曲线所围成的图形按指定的轴旋转所产生的旋转体的体积：
摆线 $x=a(t-\sin t),y=a(1-\cos t)$ 的一拱，$y=0$，绕直线 $y=2a$.
______`,
      ans: String.raw`$7\pi^2a^3$`,
      exp: String.raw`转轴在摆线上方，所以最远的是横轴，外半径$2a$。内半径为$2a-y=a(1+\cos t)$，再乘$dx=a(1-\cos t)\,dt$，得$V=\pi a^3\int_0^{2\pi}[4-(1+\cos t)^2](1-\cos t)\,dt$。奇次余弦的积分为零，剩下$3+\cos^2t$的积分为$7\pi$。`,
      rubric: []
    },
    {
      id: 'o-ch6-1-q18',
      src: 'ch6-1-q18',
      point: ['第6章 定积分的应用', '定积分的几何应用'],
      type: 'choice',
      score: 2,
      q: String.raw`底面是半径为 $R$ 的圆，垂直于底面上一条固定直径的所有截面都是等边三角形的立体体积为（　）。`,
      opts: [String.raw`$\sqrt{3}R^3$`, String.raw`$\dfrac{4\sqrt{3}}{3}R^3$`, String.raw`$\dfrac{2\sqrt{3}}{3}R^3$`, String.raw`$\dfrac{4}{3}\pi R^3$`],
      ans: 'B',
      exp: String.raw`横截三角形的边长是圆中的整条弦$2\sqrt{R^2-x^2}$。代入等边三角形面积公式，得到$\sqrt3(R^2-x^2)$。再沿直径从$-R$积到$R$，得$4\sqrt3 R^3/3$。若只从$0$积到$R$，算到的恰好是一半。`,
      rubric: [],
      fig: 'assets/img/fig6-23.png'
    },
    {
      id: 'o-ch6-1-q20',
      src: 'ch6-1-q20',
      point: ['第6章 定积分的应用', '定积分的几何应用'],
      type: 'choice',
      score: 2,
      q: String.raw`曲线$y=\sin x\ (0\le x\le\pi)$与$x$轴所围图形绕$y$轴旋转所得的体积为（　）。`,
      opts: [String.raw`$\pi^2/2$`, String.raw`$2\pi^2$`, String.raw`$\pi^2$`, String.raw`$4\pi^2$`],
      ans: 'B',
      exp: String.raw`绕纵轴时，竖条转出的柱壳周长为$2\pi x$，高为$\sin x$。所以$V=2\pi\int_0^\pi x\sin x\,dx=2\pi[-x\cos x+\sin x]_0^\pi=2\pi^2$。$\pi^2/2$是绕横轴才会得到的结果。`,
      rubric: []
    },
    {
      id: 'o-ch6-1-q21-s1',
      src: 'ch6-1-q21',
      point: ['第6章 定积分的应用', '定积分的几何应用'],
      type: 'fill',
      auto: false,
      score: 5,
      q: String.raw`设由抛物线 $y=2x^2$ 和直线 $x=a,x=2$ 及 $y=0$ 所围成的平面图形为 $D_1$，由抛物线 $y=2x^2$ 和直线 $x=a$ 及 $y=0$ 所围成的平面图形为 $D_2$，其中 $0<a<2$（图6-24）.
试求 $D_1$ 绕 $x$ 轴旋转而成的旋转体体积 $V_1$，$D_2$ 绕 $y$ 轴旋转而成的旋转体体积 $V_2$
______`,
      ans: String.raw`$V_1=\frac{4\pi}5(32-a^5)$，$V_2=\pi a^4$。`,
      exp: String.raw`$D_1$从$a$延伸到$2$，绕横轴的竖条形成圆盘，体积为$\pi\int_a^2(2x^2)^2\,dx$。$D_2$从$0$到$a$，绕纵轴的竖条形成柱壳，体积为$2\pi\int_0^ax(2x^2)\,dx$。两个积分的半径不同。`,
      rubric: [],
      fig: 'assets/img/fig6-24.png'
    },
    {
      id: 'o-ch6-1-q21-s2',
      src: 'ch6-1-q21',
      point: ['第6章 定积分的应用', '定积分的几何应用'],
      type: 'fill',
      auto: false,
      score: 5,
      q: String.raw`设由抛物线 $y=2x^2$ 和直线 $x=a,x=2$ 及 $y=0$ 所围成的平面图形为 $D_1$，由抛物线 $y=2x^2$ 和直线 $x=a$ 及 $y=0$ 所围成的平面图形为 $D_2$，其中 $0<a<2$（图6-24）.
$D_1$绕$x$轴、$D_2$绕$y$轴各转一周，所得体积分别为$V_1,V_2$。求使$V_1+V_2$最大的$a$和相应的最大值。
______`,
      ans: String.raw`$a=1$，此时最大值为$129\pi/5$。`,
      exp: String.raw`分界右移时，右边圆盘体积减少，左边柱壳体积增加。总量$V=\pi\int_a^24x^4\,dx+2\pi\int_0^a2x^3\,dx$，故$V'=4\pi a^3(1-a)$。在$0<a<2$内，导数只在$1$处由正转负，代回得$4\pi(32-1)/5+\pi$。`,
      rubric: [],
      fig: 'assets/img/fig6-24.png'
    },
    {
      id: 'o-ch6-1-q25',
      src: 'ch6-1-q25',
      point: ['第6章 定积分的应用', '定积分的几何应用'],
      type: 'choice',
      score: 2,
      q: String.raw`星形线$x=a\cos^3 t,\ y=a\sin^3 t\ (a>0)$的全长为（　）。`,
      opts: [String.raw`$3a/2$`, String.raw`$6a$`, String.raw`$3a$`, String.raw`$12a$`],
      ans: 'B',
      exp: String.raw`第一象限的速率为$\sqrt{(x')^2+(y')^2}=3a\sin t\cos t$。从$0$到$\pi/2$积得$3a/2$，仅是一段。四个象限的弧长相同，全长为$6a$。`,
      rubric: [],
      fig: 'assets/img/fig6-25.png'
    },
    {
      id: 'o-ch6-1-q28',
      src: 'ch6-1-q28',
      point: ['第6章 定积分的应用', '定积分的几何应用'],
      type: 'choice',
      score: 2,
      q: String.raw`对数螺线$\rho=e^{a\theta}\ (a\ne0)$在$0\le\theta\le\varphi$上的弧长为（　）。`,
      opts: [String.raw`$\frac{\sqrt{1+a^2}}a(e^{a\varphi}-1)$`, String.raw`$\frac{e^{a\varphi}-1}a$`, String.raw`$\sqrt{1+a^2}(e^{a\varphi}-1)$`, String.raw`$\frac{\sqrt{1+a^2}}a e^{a\varphi}$`],
      ans: 'A',
      exp: String.raw`极坐标下$ds=\sqrt{\rho^2+(\rho')^2}\,d\theta$，其中$\rho'=a\rho$。所以要积的是$\sqrt{1+a^2}e^{a\theta}$。求原函数要除以$a$，代入下限还要减去$e^0=1$这一项。`,
      rubric: []
    },
    {
      id: 'o-ch6-1-q30',
      src: 'ch6-1-q30',
      point: ['第6章 定积分的应用', '定积分的几何应用'],
      type: 'choice',
      score: 2,
      q: String.raw`心形线$\rho=a(1+\cos\theta)\ (a>0)$的全长为（　）。`,
      opts: [String.raw`$0$`, String.raw`$4a$`, String.raw`$8a$`, String.raw`$2\pi a$`],
      ans: 'C',
      exp: String.raw`用极坐标弧长公式得到$ds=2a|\cos(\theta/2)|\,d\theta$。从$0$到$\pi$的上半段长$4a$，下半段也一样。漏绝对值会使两段相消，得到不可能的零长度。`,
      rubric: []
    }
  ]
};
