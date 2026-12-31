/* 模拟考试客观题版本：由课后习题就地改造，独立id，src指向原题。 */
export default {
  id: 'o-ch7-2',
  name: '习题7-2 可分离变量的微分方程',
  questions: [
    {
      id: 'o-ch7-2-q1-s1',
      src: 'ch7-2-q1',
      point: ['第7章 微分方程', '微分方程基本概念与可分离变量方程'],
      type: 'fill',
      auto: false,
      score: 1,
      q: String.raw`求下列微分方程的通解：
$xy'-y\ln y=0$
______`,
      ans: String.raw`$y=e^{Cx}$。`,
      exp: String.raw`$y>0$时令$u=\ln y$，有$u'=y'/y$，原式化成$xu'=u$。观察$(u/x)'=(xu'-u)/x^2$，可得$u=Cx$。这个做法也保留了常值解$y=1$，对应$C=0$。`,
      rubric: []
    },
    {
      id: 'o-ch7-2-q1-s2',
      src: 'ch7-2-q1',
      point: ['第7章 微分方程', '微分方程基本概念与可分离变量方程'],
      type: 'fill',
      auto: false,
      score: 1,
      q: String.raw`求下列微分方程的通解：
$3x^2+5x-5y'=0$
______`,
      ans: String.raw`$y=x^3/5+x^2/2+C$。`,
      exp: String.raw`先把$5y'$移到右边，整个等式除以$5$得到$y'=3x^2/5+x$。逐项积分即可。对结果求导再乘$5$，应恢复$3x^2+5x$。`,
      rubric: []
    },
    {
      id: 'o-ch7-2-q1-s3',
      src: 'ch7-2-q1',
      point: ['第7章 微分方程', '微分方程基本概念与可分离变量方程'],
      type: 'fill',
      auto: false,
      score: 1,
      q: String.raw`求下列微分方程的通解：
$\sqrt{1-x^2}y'=\sqrt{1-y^2}$
______`,
      ans: String.raw`$\arcsin y=\arcsin x+C$，另有常值解$y=\pm1$。`,
      exp: String.raw`当$|y|<1$，两边分别整理成$dy/\sqrt{1-y^2}$和$dx/\sqrt{1-x^2}$，都能认出反正弦的微分。除以根式会丢掉$y=\pm1$，把它们代回原式，两边都为零。`,
      rubric: []
    },
    {
      id: 'o-ch7-2-q1-s4',
      src: 'ch7-2-q1',
      point: ['第7章 微分方程', '微分方程基本概念与可分离变量方程'],
      type: 'fill',
      auto: false,
      score: 1,
      q: String.raw`求下列微分方程的通解：
$y'-xy'=a(y^2+y')$
______`,
      ans: String.raw`$y=1/(a\ln|1-x-a|+C)$，另有$y=0$。`,
      exp: String.raw`把右边的$ay'$移过来，得到$(1-x-a)y'=ay^2$。当$y\ne0$时，积分$dy/y^2=a\,dx/(1-x-a)$，两边都带负号，得$-1/y=-a\ln|1-x-a|+C_1$。被除掉的零解要单独补上。`,
      rubric: []
    },
    {
      id: 'o-ch7-2-q1-s5',
      src: 'ch7-2-q1',
      point: ['第7章 微分方程', '微分方程基本概念与可分离变量方程'],
      type: 'fill',
      auto: false,
      score: 1,
      q: String.raw`求下列微分方程的通解：
$\sec^2 x\tan y\mathrm{d}x+\sec^2 y\tan x\mathrm{d}y=0$
______`,
      ans: String.raw`$\tan x\tan y=C$。`,
      exp: String.raw`$\sec^2x\,dx$是$d(\tan x)$，$\sec^2y\,dy$是$d(\tan y)$。把原式读成一个因子求导、另一个保留的两项之和，正好得到正切乘积的全微分。`,
      rubric: []
    },
    {
      id: 'o-ch7-2-q1-s6',
      src: 'ch7-2-q1',
      point: ['第7章 微分方程', '微分方程基本概念与可分离变量方程'],
      type: 'fill',
      auto: false,
      score: 1,
      q: String.raw`求下列微分方程的通解：
$\dfrac{\mathrm{d}y}{\mathrm{d}x}=10^{x+y}$
______`,
      ans: String.raw`$10^x+10^{-y}=C$。`,
      exp: String.raw`指数的和先拆成乘积，得$10^{-y}dy=10^x dx$。左边的原函数是$-10^{-y}/\ln10$，负号来自指数$-y$，移项后两个幂相加为常数。`,
      rubric: []
    },
    {
      id: 'o-ch7-2-q1-s7',
      src: 'ch7-2-q1',
      point: ['第7章 微分方程', '微分方程基本概念与可分离变量方程'],
      type: 'fill',
      auto: false,
      score: 1,
      q: String.raw`求下列微分方程的通解：
$(\mathrm{e}^{x+y}-\mathrm{e}^x)\mathrm{d}x+(\mathrm{e}^{x+y}+\mathrm{e}^y)\mathrm{d}y=0$
______`,
      ans: String.raw`$(e^x+1)(e^y-1)=C$。`,
      exp: String.raw`第一项提出$e^x$后是$(e^y-1)d(e^x+1)$，第二项提出$e^y$后是$(e^x+1)d(e^y-1)$。两项互相配对，正是乘积的微分。这样也不会漏掉$y=0$这条解。`,
      rubric: []
    },
    {
      id: 'o-ch7-2-q1-s8',
      src: 'ch7-2-q1',
      point: ['第7章 微分方程', '微分方程基本概念与可分离变量方程'],
      type: 'fill',
      auto: false,
      score: 1,
      q: String.raw`求下列微分方程的通解：
$\cos x\sin y\mathrm{d}x+\sin x\cos y\mathrm{d}y=0$
______`,
      ans: String.raw`$\sin x\sin y=C$。`,
      exp: String.raw`把$\cos x\,dx$写成$d(\sin x)$，另一项同理。原式是$\sin y\,d(\sin x)+\sin x\,d(\sin y)$，所以沿解曲线正弦乘积不变。`,
      rubric: []
    },
    {
      id: 'o-ch7-2-q1-s9',
      src: 'ch7-2-q1',
      point: ['第7章 微分方程', '微分方程基本概念与可分离变量方程'],
      type: 'fill',
      auto: false,
      score: 1,
      q: String.raw`求下列微分方程的通解：
$(y+1)^2\dfrac{\mathrm{d}y}{\mathrm{d}x}+x^3=0$
______`,
      ans: String.raw`$4(y+1)^3+3x^4=C$。`,
      exp: String.raw`$(y+1)^2$和$dy$配对，$x^3$和$dx$配对，分别积得$(y+1)^3/3$和$x^4/4$。同乘$12$可以消分母，常数也一起吸收这个倍数。`,
      rubric: []
    },
    {
      id: 'o-ch7-2-q1-s10',
      src: 'ch7-2-q1',
      point: ['第7章 微分方程', '微分方程基本概念与可分离变量方程'],
      type: 'fill',
      auto: false,
      score: 1,
      q: String.raw`求下列微分方程的通解：
$y\mathrm{d}x+(x^2-4x)\mathrm{d}y=0$.
______`,
      ans: String.raw`$(4-x)y^4=Cx$。`,
      exp: String.raw`对非零解，有$dy/y=dx/[x(4-x)]$。分式拆成$\frac14(1/x+1/(4-x))$，后项积分带负号，所以$4\ln|y|=\ln|x/(4-x)|+C_1$。取指数后把常数并入$C$，取$C=0$也包含零解。`,
      rubric: []
    },
    {
      id: 'o-ch7-2-q2-s1',
      src: 'ch7-2-q2',
      point: ['第7章 微分方程', '微分方程基本概念与可分离变量方程'],
      type: 'fill',
      auto: false,
      score: 2,
      q: String.raw`求下列微分方程满足所给初值条件的特解：
$y'=\mathrm{e}^{2x-y},\left.y\right|_{x=0}=0$
______`,
      ans: String.raw`$y=\ln[(e^{2x}+1)/2]$。`,
      exp: String.raw`先乘$e^y$，左边就是$(e^y)'$。积分得到$e^y=e^{2x}/2+C$。初值是$y(0)=0$，因此左边为$1$，不是$0$，解得$C=1/2$。`,
      rubric: []
    },
    {
      id: 'o-ch7-2-q2-s2',
      src: 'ch7-2-q2',
      point: ['第7章 微分方程', '微分方程基本概念与可分离变量方程'],
      type: 'fill',
      auto: false,
      score: 2,
      q: String.raw`求下列微分方程满足所给初值条件的特解：
$\cos x\sin y\mathrm{d}y=\cos y\sin x\mathrm{d}x,\left.y\right|_{x=0}=\dfrac{\pi}{4}$
______`,
      ans: String.raw`$\sqrt2\cos y=\cos x$，取通过$(0,\pi/4)$的分支。`,
      exp: String.raw`初值处两个余弦均非零，先除以它们，得$\tan y\,dy=\tan x\,dx$。积分后$\cos y=C\cos x$，再用$\cos(\pi/4)=\sqrt2/2$确定$C$。`,
      rubric: []
    },
    {
      id: 'o-ch7-2-q2-s3',
      src: 'ch7-2-q2',
      point: ['第7章 微分方程', '微分方程基本概念与可分离变量方程'],
      type: 'fill',
      auto: false,
      score: 2,
      q: String.raw`求下列微分方程满足所给初值条件的特解：
$y'\sin x=y\ln y,\left.y\right|_{x=\frac{\pi}{2}}=\mathrm{e}$
______`,
      ans: String.raw`$y=e^{\tan(x/2)}$。`,
      exp: String.raw`注意$y'/y$是$\ln y$的导数。令$u=\ln y$，得$u'/u=\csc x$。由于$\int\csc x\,dx=\ln|\tan(x/2)|+C$，有$u=C_1\tan(x/2)$。在$x=\pi/2$时$u=1$，故$C_1=1$。`,
      rubric: []
    },
    {
      id: 'o-ch7-2-q2-s4',
      src: 'ch7-2-q2',
      point: ['第7章 微分方程', '微分方程基本概念与可分离变量方程'],
      type: 'fill',
      auto: false,
      score: 2,
      q: String.raw`求下列微分方程满足所给初值条件的特解：
$\cos y\mathrm{d}x+(1+\mathrm{e}^{-x})\sin y\mathrm{d}y=0,\left.y\right|_{x=0}=\dfrac{\pi}{4}$
______`,
      ans: String.raw`$e^x+1=2\sqrt2\cos y$，取过初值的分支。`,
      exp: String.raw`先整理成$\frac{dx}{1+e^{-x}}=-\tan y\,dy$。左边分子分母乘$e^x$，两边就分别是$\ln(e^x+1)$和$\ln|\cos y|$的微分。两者之差固定，代初值可得$(e^x+1)/\cos y=2\sqrt2$。`,
      rubric: []
    },
    {
      id: 'o-ch7-2-q2-s5',
      src: 'ch7-2-q2',
      point: ['第7章 微分方程', '微分方程基本概念与可分离变量方程'],
      type: 'fill',
      auto: false,
      score: 2,
      q: String.raw`求下列微分方程满足所给初值条件的特解：
$x\mathrm{d}y+2y\mathrm{d}x=0,\left.y\right|_{x=2}=1$.
______`,
      ans: String.raw`$y=4/x^2\ (x>0)$。`,
      exp: String.raw`方程两边乘$x$后，$x^2dy+2xy\,dx=d(x^2y)$，所以$x^2y$沿解曲线不变。把初值$(2,1)$代入得常数为$4$，取包含$x=2$的区间。`,
      rubric: []
    }
  ]
};
