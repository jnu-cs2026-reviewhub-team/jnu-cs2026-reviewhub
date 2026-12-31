/* 模拟考试客观题版本：由课后习题就地改造，独立id，src指向原题。 */
export default {
  id: 'o-ch7-5',
  name: '习题7-5 可降阶的高阶微分方程',
  questions: [
    {
      id: 'o-ch7-5-q1-s1',
      src: 'ch7-5-q1',
      point: ['第7章 微分方程', '可降阶的高阶微分方程'],
      type: 'fill',
      auto: false,
      score: 1,
      q: String.raw`求下列各微分方程的通解：
$y''=x+\sin x$
______`,
      ans: String.raw`$y=x^3/6-\sin x+C_1x+C_2$。`,
      exp: String.raw`第一次积分得到$y'=x^2/2-\cos x+C_1$，第二次积分时$C_1$要积成$C_1x$，还要另加$C_2$。两次求导后，任意一次多项式都会消失。`,
      rubric: []
    },
    {
      id: 'o-ch7-5-q1-s2',
      src: 'ch7-5-q1',
      point: ['第7章 微分方程', '可降阶的高阶微分方程'],
      type: 'fill',
      auto: false,
      score: 1,
      q: String.raw`求下列各微分方程的通解：
$y'''=x\mathrm{e}^x$
______`,
      ans: String.raw`$y=(x-3)e^x+C_1x^2+C_2x+C_3$。`,
      exp: String.raw`用分部积分得$\int(x-k)e^x\,dx=(x-k-1)e^x+C$。连续积三次，括号里的常数从$0$变到$-3$。三阶求导会消去任意二次多项式，因此有三个独立常数。`,
      rubric: []
    },
    {
      id: 'o-ch7-5-q1-s3',
      src: 'ch7-5-q1',
      point: ['第7章 微分方程', '可降阶的高阶微分方程'],
      type: 'fill',
      auto: false,
      score: 1,
      q: String.raw`求下列各微分方程的通解：
$y''=\dfrac{1}{1+x^2}$
______`,
      ans: String.raw`$y=x\arctan x-\frac12\ln(1+x^2)+C_1x+C_2$。`,
      exp: String.raw`第一步得到反正切，下一次把$\arctan x$求导、$1$积分，得$x\arctan x-\int x/(1+x^2)\,dx$。最后一项的分子是分母导数的一半，所以出现半个对数。`,
      rubric: []
    },
    {
      id: 'o-ch7-5-q1-s4',
      src: 'ch7-5-q1',
      point: ['第7章 微分方程', '可降阶的高阶微分方程'],
      type: 'fill',
      auto: false,
      score: 1,
      q: String.raw`求下列各微分方程的通解：
$y''=1+y'^2$
______`,
      ans: String.raw`$y=-\ln|\cos(x+C_1)|+C_2$。`,
      exp: String.raw`方程没有直接出现$y$，先把斜率$p=y'$当未知量。$dp/(1+p^2)=dx$给出$\arctan p=x+C_1$。因此要对$\tan(x+C_1)$积分，负号由余弦的导数产生。`,
      rubric: []
    },
    {
      id: 'o-ch7-5-q1-s5',
      src: 'ch7-5-q1',
      point: ['第7章 微分方程', '可降阶的高阶微分方程'],
      type: 'fill',
      auto: false,
      score: 1,
      q: String.raw`求下列各微分方程的通解：
$y''=y'+x$
______`,
      ans: String.raw`$y=C_1e^x-x^2/2-x+C_2$。`,
      exp: String.raw`令$p=y'$，得$p'-p=x$。右边是一次式，试$p=Ax+B$，比较系数得$A=B=-1$。补上齐次项$C_1e^x$再积一次，新增一个独立常数。`,
      rubric: []
    },
    {
      id: 'o-ch7-5-q1-s6',
      src: 'ch7-5-q1',
      point: ['第7章 微分方程', '可降阶的高阶微分方程'],
      type: 'fill',
      auto: false,
      score: 1,
      q: String.raw`求下列各微分方程的通解：
$xy''+y'=0$
______`,
      ans: String.raw`$y=C_1\ln|x|+C_2$，在$x\ne0$的区间上成立。`,
      exp: String.raw`按乘积求导倒着看，$xy''+y'$正好是$(xy')'$。因此$xy'$是常量，$y'=C_1/x$。积分时写绝对值，这样负半轴的区间也适用。`,
      rubric: []
    },
    {
      id: 'o-ch7-5-q1-s7',
      src: 'ch7-5-q1',
      point: ['第7章 微分方程', '可降阶的高阶微分方程'],
      type: 'fill',
      auto: false,
      score: 1,
      q: String.raw`求下列各微分方程的通解：
$yy''+2y'^2=0$
______`,
      ans: String.raw`$y^3=C_1x+C_2$，取可微的分支。`,
      exp: String.raw`两边乘$y$后有$y^2y''+2y(y')^2=0$，这正是$(y^2y')'=0$。再看$y^2y'$是$(y^3)'$的三分之一，所以$y^3$是一次函数或常数。`,
      rubric: []
    },
    {
      id: 'o-ch7-5-q1-s8',
      src: 'ch7-5-q1',
      point: ['第7章 微分方程', '可降阶的高阶微分方程'],
      type: 'fill',
      auto: false,
      score: 1,
      q: String.raw`求下列各微分方程的通解：
$y^3y''-1=0$
______`,
      ans: String.raw`$C_1y^2=1+(C_1x+C_2)^2,\ C_1>0$。`,
      exp: String.raw`把$y''=1/y^3$乘$2y'$，得$(y')^2+1/y^2=C_1$。右边恒正。接着观察$(yy')'=(y')^2+1/y^2$，故$yy'=C_1x+C_2$。把第一式乘$y^2$，即可消掉导数。`,
      rubric: []
    },
    {
      id: 'o-ch7-5-q1-s9',
      src: 'ch7-5-q1',
      point: ['第7章 微分方程', '可降阶的高阶微分方程'],
      type: 'fill',
      auto: false,
      score: 1,
      q: String.raw`求下列各微分方程的通解：
$y''=\dfrac{1}{\sqrt{y}}$
______`,
      ans: String.raw`$x=\frac23t^3+2C_1t+C_2,\ y=(t^2+C_1)^2$，其中$t^2+C_1>0$。`,
      exp: String.raw`先乘$2y'$积分得$(y')^2=4\sqrt y-4C_1$。若直接开平方就需要选正负号，改用$t=y'/2$作参数，则$\sqrt y=t^2+C_1$。原方程还给出$dt/dx=1/(2\sqrt y)$，对$dx/dt=2(t^2+C_1)$积分即可。`,
      rubric: []
    },
    {
      id: 'o-ch7-5-q1-s10',
      src: 'ch7-5-q1',
      point: ['第7章 微分方程', '可降阶的高阶微分方程'],
      type: 'fill',
      auto: false,
      score: 1,
      q: String.raw`求下列各微分方程的通解：
$y''=(y')^3+y'$.
______`,
      ans: String.raw`$y=\arcsin(C_1e^x)+C_2$，其中$|C_1e^x|<1$。`,
      exp: String.raw`令$p=y'$，分离为$dp/[p(1+p^2)]=dx$。左边拆成$dp/p-p\,dp/(1+p^2)$，积分后$p/\sqrt{1+p^2}=C_1e^x$。解出$p$恰好是$\arcsin(C_1e^x)$的导数。$C_1=0$也包含先前除去的常值解。`,
      rubric: []
    },
    {
      id: 'o-ch7-5-q2-s1',
      src: 'ch7-5-q2',
      point: ['第7章 微分方程', '可降阶的高阶微分方程'],
      type: 'fill',
      auto: false,
      score: 2,
      q: String.raw`求下列各微分方程满足所给初值条件的特解：
$y^3y''+1=0,y|_{x=1}=1,y'|_{x=1}=0$
______`,
      ans: String.raw`$y=\sqrt{2x-x^2}\ (0<x<2)$。`,
      exp: String.raw`乘$2y'$后积分，用两个初值得$(y')^2-1/y^2=-1$。又$yy''=-1/y^2$，于是$(yy')'=-1$。从$x=1$积分得$yy'=1-x$，再积一次得到$y^2=2x-x^2$。已知$y(1)=1$，选正根。`,
      rubric: []
    },
    {
      id: 'o-ch7-5-q2-s2',
      src: 'ch7-5-q2',
      point: ['第7章 微分方程', '可降阶的高阶微分方程'],
      type: 'fill',
      auto: false,
      score: 2,
      q: String.raw`求下列各微分方程满足所给初值条件的特解：
$y''-ay'^2=0,y|_{x=0}=0,y'|_{x=0}=-1$
______`,
      ans: String.raw`$a\ne0$时$y=-\ln(1+ax)/a$，其中$1+ax>0$。$a=0$时$y=-x$。`,
      exp: String.raw`令$p=y'$，则$(-1/p)'=p'/p^2=a$。代入$p(0)=-1$得$p=-1/(1+ax)$。积分时选择含零的区间。若$a=0$，斜率就一直是$-1$。`,
      rubric: []
    },
    {
      id: 'o-ch7-5-q2-s3',
      src: 'ch7-5-q2',
      point: ['第7章 微分方程', '可降阶的高阶微分方程'],
      type: 'fill',
      auto: false,
      score: 2,
      q: String.raw`求下列各微分方程满足所给初值条件的特解：
$y'''=\mathrm{e}^{ax},y|_{x=1}=y'|_{x=1}=y''|_{x=1}=0$
______`,
      ans: String.raw`$a\ne0$时$y=\frac{e^a}{a^3}[e^{a(x-1)}-1-a(x-1)-\frac12a^2(x-1)^2]$。$a=0$时$y=(x-1)^3/6$。`,
      exp: String.raw`先找一个三阶导数为$e^{ax}$的函数$F=e^{ax}/a^3$。由于任意二次多项式求三阶导都会消失，减掉$F$在$x=1$的二次泰勒多项式，就能同时消去函数值、一阶导数和二阶导数。$a=0$时直接积分常数$1$。`,
      rubric: []
    },
    {
      id: 'o-ch7-5-q2-s4',
      src: 'ch7-5-q2',
      point: ['第7章 微分方程', '可降阶的高阶微分方程'],
      type: 'fill',
      auto: false,
      score: 2,
      q: String.raw`求下列各微分方程满足所给初值条件的特解：
$y''=\mathrm{e}^{2y},y|_{x=0}=y'|_{x=0}=0$
______`,
      ans: String.raw`$y=-\ln\cos x\ (|x|<\pi/2)$。`,
      exp: String.raw`乘$2y'$并代初值得$(y')^2=e^{2y}-1$。两式相减有$(y')^2-y''=-1$，正好是$u=e^{-y}$求两次导后出现的因子。因此$u''=-u$。初值变为$u(0)=1,u'(0)=0$，对应余弦函数。`,
      rubric: []
    },
    {
      id: 'o-ch7-5-q2-s5',
      src: 'ch7-5-q2',
      point: ['第7章 微分方程', '可降阶的高阶微分方程'],
      type: 'fill',
      auto: false,
      score: 2,
      q: String.raw`求下列各微分方程满足所给初值条件的特解：
$y''=3\sqrt{y},y|_{x=0}=1,y'|_{x=0}=2$
______`,
      ans: String.raw`$y=(1+x/2)^4$。`,
      exp: String.raw`用$2y'$乘原式，得到$[(y')^2]'=(4y^{3/2})'$。初值给出积分常数为零，且初始斜率为正，故在零点附近$y'=2y^{3/4}$。于是$y^{1/4}$的导数恒为$1/2$，再用$y(0)=1$即可。`,
      rubric: []
    },
    {
      id: 'o-ch7-5-q2-s6',
      src: 'ch7-5-q2',
      point: ['第7章 微分方程', '可降阶的高阶微分方程'],
      type: 'fill',
      auto: false,
      score: 2,
      q: String.raw`求下列各微分方程满足所给初值条件的特解：
$y''+(y')^2=1,y|_{x=0}=0,y'|_{x=0}=0$.
______`,
      ans: String.raw`$y=\ln[(e^x+e^{-x})/2]$。`,
      exp: String.raw`若$u=e^y$，那么$u''=e^y[(y')^2+y'']$，括号里的和正好为$1$。方程化为$u''=u$，所以$u=Ae^x+Be^{-x}$。初值给出$A+B=1,A-B=0$，因此各取一半。`,
      rubric: []
    }
  ]
};
