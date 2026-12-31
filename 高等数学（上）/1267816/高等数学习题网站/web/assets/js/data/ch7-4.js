/* 高等数学第7章 习题7-4 一阶线性微分方程。（8题）。 */
export default {
  id: 'ch7-4',
  name: '习题7-4 一阶线性微分方程',
  questions: [
    {
      id: 'ch7-4-q1',
      point: ['第7章 微分方程', '一阶线性微分方程'],
      type: 'calc',
      score: 10,
      q: String.raw`求下列微分方程的通解：
(1)$\dfrac{\mathrm{d}y}{\mathrm{d}x}+y=\mathrm{e}^{-x}$；　　　　（2）$xy'+y=x^2+3x+2$；
(3)$y'+y\cos x=\mathrm{e}^{-\sin x}$；　　　　（4）$y'+y\tan x=\sin 2x$；
(5)$(x^2-1)y'+2xy-\cos x=0$；　　　　（6）$\dfrac{\mathrm{d}\rho}{\mathrm{d}\theta}+3\rho=2$；
(7)$\dfrac{\mathrm{d}y}{\mathrm{d}x}+2xy=4x$；　　　　（8）$y\ln y\mathrm{d}x+(x-\ln y)\mathrm{d}y=0$；
(9)$(x-2)\dfrac{\mathrm{d}y}{\mathrm{d}x}=y+2(x-2)^3$；　　　　（10）$(y^2-6x)\dfrac{\mathrm{d}y}{\mathrm{d}x}+2y=0$.`,
      ans: String.raw`(1)乘$e^x$得$(e^xy)'=1$，故$y=(x+C)e^{-x}$。
(2)左边已是$(xy)'$，积分得$xy=x^3/3+3x^2/2+2x+C$。
(3)因$(\sin x)'=\cos x$，乘$e^{\sin x}$得$(ye^{\sin x})'=1$，故$y=(x+C)e^{-\sin x}$。
(4)乘$\sec x$，得$(y\sec x)'=2\sin x$，故$y=C\cos x-2\cos^2x$。
(5)$2x$正是$x^2-1$的导数，故$[(x^2-1)y]'=\cos x$，得$(x^2-1)y=\sin x+C$。
(6)先减常数解$2/3$，得$(\rho-2/3)'=-3(\rho-2/3)$，所以$\rho=2/3+Ce^{-3\theta}$。
(7)右边是$2x$的两倍，令$u=y-2$，得$u'=-2xu$，所以$y=2+Ce^{-x^2}$。
(8)除以$y>0$，用$dy/y=d\ln y$得到$d(x\ln y)=\ln y\,d\ln y$，故$2x\ln y=(\ln y)^2+C$。
(9)把$y$移到左边，除以$(x-2)^2$得$[y/(x-2)]'=2(x-2)$，所以$y=(x-2)^3+C(x-2)$。
(10)令$x$是$y$的函数，得$\frac{dx}{dy}-3x/y=-y/2$。乘$y^{-3}$得$\frac{d}{dy}(x/y^3)=-1/(2y^2)$，故$x=y^2/2+Cy^3$。另有$y\equiv0$。`,
      exp: String.raw`先看左边能否直接读成某个乘积的导数。凑不齐时再找积分因子。若把$x$当未知函数更像线性方程，就换过来做。`,
      rubric: [
        {text: String.raw`识别指数因子和乘积导数(1)至(3)`, score: 2},
        {text: String.raw`正割和多项式因子(4)(5)`, score: 2},
        {text: String.raw`利用常值特解(6)(7)`, score: 2},
        {text: String.raw`对数或商的微分(8)(9)`, score: 2},
        {text: String.raw`交换变量并检查零解(10)`, score: 2}
      ]
    },
    {
      id: 'ch7-4-q2',
      point: ['第7章 微分方程', '一阶线性微分方程'],
      type: 'calc',
      score: 10,
      q: String.raw`求下列微分方程满足所给初值条件的特解：
(1)$\dfrac{\mathrm{d}y}{\mathrm{d}x}-y\tan x=\sec x,y|_{x=0}=0$；　　　　（2）$\dfrac{\mathrm{d}y}{\mathrm{d}x}+\dfrac{y}{x}=\dfrac{\sin x}{x},y|_{x=\pi}=1$；
(3)$\dfrac{\mathrm{d}y}{\mathrm{d}x}+y\cot x=5\mathrm{e}^{\cos x},y|_{x=\frac{\pi}{2}}=-4$；　　　　（4）$\dfrac{\mathrm{d}y}{\mathrm{d}x}+3y=8,y|_{x=0}=2$；
(5)$\dfrac{\mathrm{d}y}{\mathrm{d}x}+\dfrac{2-3x^2}{x^3}y=1,y|_{x=1}=0$.`,
      ans: String.raw`(1)乘$\cos x$得$(y\cos x)'=1$。由$y(0)=0$得$y=x/\cos x$。
(2)乘$x$得$(xy)'=\sin x$，从$\pi$积到$x$，$xy-\pi=-\cos x-1$，所以$y=(\pi-1-\cos x)/x$。
(3)乘$\sin x$得$(y\sin x)'=5\sin x\,e^{\cos x}=(-5e^{\cos x})'$。代入$\pi/2$得$y\sin x+5e^{\cos x}=1$。
(4)常数$8/3$是特解，故$y=8/3+Ce^{-3x}$。由$y(0)=2$得$y=(8-2e^{-3x})/3$。
(5)先拆系数为$2/x^3-3/x$，积分因子$\mu=x^{-3}e^{-1/x^2}$。因$(\mu y)'=\mu=\frac12(e^{-1/x^2})'$，由$y(1)=0$知$\mu y=(e^{-1/x^2}-e^{-1})/2$，即$y=\frac{x^3}2(1-e^{1/x^2-1})$。`,
      exp: String.raw`找一个因子$\mu$使左边变成$(\mu y)'$。有初值时可以直接从给定点积分，常数和正负号都容易检查。`,
      rubric: [
        {text: String.raw`余弦因子与零初值`, score: 2},
        {text: String.raw`从$x=\pi$起积分`, score: 2},
        {text: String.raw`正弦因子与指数微分`, score: 2},
        {text: String.raw`常数特解和初值`, score: 2},
        {text: String.raw`负幂系数与积分因子`, score: 2}
      ]
    },
    {
      id: 'ch7-4-q3',
      point: ['第7章 微分方程', '一阶线性微分方程'],
      type: 'calc',
      score: 6,
      q: String.raw`求一曲线的方程，这曲线通过原点，并且它在点 $(x,y)$ 处的切线斜率等于 $2x+y$.`,
      ans: String.raw`由切线斜率得$y'-y=2x$。乘$e^{-x}$后，$(ye^{-x})'=2xe^{-x}$，积分得$ye^{-x}=-2(x+1)e^{-x}+C$。曲线过原点，故$C=2$，即$y=2(e^x-x-1)$。`,
      exp: String.raw`把“斜率等于”译成一阶方程，移到左边的$y$前带负号。用过原点的条件确定常数。`,
      rubric: [
        {text: String.raw`斜率方程和初值`, score: 2},
        {text: String.raw`积分因子与分部积分`, score: 2},
        {text: String.raw`利用原点定常数`, score: 2}
      ]
    },
    {
      id: 'ch7-4-q4',
      point: ['第7章 微分方程', '一阶线性微分方程'],
      type: 'calc',
      score: 8,
      q: String.raw`设有一质量为 $m$ 的质点做直线运动. 从速度等于零的时刻起，有一个与运动方向一致、大小与时间成正比（比例系数为 $k_1$）的力作用于它，此外还受一与速度成正比（比例系数为 $k_2$）的阻力作用. 求质点运动的速度与时间的函数关系.`,
      ans: String.raw`由$mv'=k_1t-k_2v$，$v(0)=0$。先试$v_p=At+B$，比较$mv_p'+k_2v_p=k_1t$的系数，得$k_2A=k_1,\ mA+k_2B=0$。齐次解为$Ce^{-k_2t/m}$。由初速为零知$C=-B$，故$v(t)=\frac{k_1}{k_2}t-\frac{k_1m}{k_2^2}(1-e^{-k_2t/m})$。`,
      exp: String.raw`沿着运动方向列合力。右端的外力随时间线性增长，先试一次多项式作特解，常数项留给阻力和加速度平衡。`,
      rubric: [
        {text: String.raw`合力方向和初始速度`, score: 3},
        {text: String.raw`求出一次特解和齐次解`, score: 3},
        {text: String.raw`代零初值`, score: 2}
      ]
    },
    {
      id: 'ch7-4-q5',
      point: ['第7章 微分方程', '一阶线性微分方程'],
      type: 'calc',
      score: 8,
      q: String.raw`设有一个由电阻 $R=10\ \Omega$、电感 $L=2\ \mathrm{H}$ 和电源电压 $E=20\sin 5t\ \mathrm{V}$ 串联组成的电路. 开关$S$ 合上后，电路中有电流通过. 求电流 $i$ 与时间 $t$ 的函数关系.`,
      ans: String.raw`从合闸时刻计时，$i(0)=0$。回路方程$2i'+10i=20\sin5t$，即$i'+5i=10\sin5t$。令$i_p=A\sin5t+B\cos5t$，比较系数得$A-B=2,A+B=0$，故$i_p=\sin5t-\cos5t$。再加齐次解$Ce^{-5t}$，初值给出$C=1$，所以$i(t)=(e^{-5t}+\sin5t-\cos5t)\,\mathrm A$。`,
      exp: String.raw`电阻压降与电流成正比，电感压降与电流变化率成正比。正弦求导会带出余弦，所以特解把这两项一起设进去。`,
      rubric: [
        {text: String.raw`电感和电阻的回路方程`, score: 3},
        {text: String.raw`比较正弦余弦系数求特解`, score: 3},
        {text: String.raw`用初始电流定常数`, score: 2}
      ]
    },
    {
      id: 'ch7-4-q6',
      point: ['第7章 微分方程', '一阶线性微分方程'],
      type: 'calc',
      score: 8,
      q: String.raw`验证形如 $yf(xy)\mathrm{d}x+xg(xy)\mathrm{d}y=0$ 的微分方程可经变量代换 $v=xy$ 化为可分离变量的方程，并求其通解.`,
      ans: String.raw`由$dv=y\,dx+x\,dy$，以$dv-y\,dx$代替$x\,dy$，原式化为$g(v)\,dv+y[f(v)-g(v)]\,dx=0$。再用$y=v/x$，可分离成$\frac{g(v)}{v[f(v)-g(v)]}\,dv=-dx/x$。故$\ln|x|+\int\frac{g(v)}{v[f(v)-g(v)]}\,dv=C$，积完代回$v=xy$。另检查常数支，若$v_0[f(v_0)-g(v_0)]=0$且两函数有定义，$xy=v_0$也满足原式。`,
      exp: String.raw`对$v=xy$取微分，得到$y\,dx+x\,dy$。原式中的两个微分项正好是这两部分，保留一个，替换另一个即可。`,
      rubric: [
        {text: String.raw`利用积的微分消去一项`, score: 3},
        {text: String.raw`分离变量写出积分`, score: 3},
        {text: String.raw`代回并检查常数支`, score: 2}
      ]
    },
    {
      id: 'ch7-4-q7',
      point: ['第7章 微分方程', '一阶线性微分方程'],
      type: 'calc',
      score: 10,
      q: String.raw`用适当的变量代换将下列方程化为可分离变量的方程，然后求出通解：
(1)$\dfrac{\mathrm{d}y}{\mathrm{d}x}=(x+y)^2$；　　　　（2）$\dfrac{\mathrm{d}y}{\mathrm{d}x}=\dfrac{1}{x-y}+1$；
(3)$xy'+y=y(\ln x+\ln y)$；
(4)$y'=y^2+2(\sin x-1)y+\sin^2x-2\sin x-\cos x+1$；
(5)$y(xy+1)\mathrm{d}x+x(1+xy+x^2y^2)\mathrm{d}y=0$.`,
      ans: String.raw`(1)取$u=x+y$，得$u'=1+u^2$，所以$\arctan u=x+C$，即$y=\tan(x+C)-x$。
(2)取$u=x-y$，得$u'=-1/u$，所以$(x-y)^2+2x=C$，且$x\ne y$。
(3)令$u=xy>0$，则$u'=u\ln u/x$，即$(\ln u)'=\ln u/x$，于是$\ln u=Cx$，故$y=e^{Cx}/x\ (x>0)$。
(4)原式为$y'=(y+\sin x-1)^2-\cos x$，令$u=y+\sin x-1$，有$u'=u^2$，故$y=1-\sin x-1/(x+C)$，另有$y=1-\sin x$。
(5)令$u=xy$，把$y\,dx+x\,dy$合成$du$，得$(1+u)\,du+u^3\,dy/y=0$。积分$(u^{-3}+u^{-2})\,du=-dy/y$，得$\ln|y|-1/(xy)-1/(2x^2y^2)=C$。另有$y=0$。`,
      exp: String.raw`前两问盯住和或差。第(3)(5)问找$xy$的微分。第(4)问先把关于$y$的二次式配方，剩下的一项会帮你凑出新变量的导数。`,
      rubric: [
        {text: String.raw`和的导数与反正切`, score: 2},
        {text: String.raw`差的导数与平方`, score: 2},
        {text: String.raw`合并两个对数`, score: 2},
        {text: String.raw`配方代换并保留零支`, score: 2},
        {text: String.raw`乘积代换和幂积分`, score: 2}
      ]
    },
    {
      id: 'ch7-4-q8',
      point: ['第7章 微分方程', '一阶线性微分方程'],
      type: 'calc',
      score: 10,
      q: String.raw`求下列伯努利方程的通解：
(1)$\dfrac{\mathrm{d}y}{\mathrm{d}x}+y=y^2(\cos x-\sin x)$；　　　　（2）$\dfrac{\mathrm{d}y}{\mathrm{d}x}-3xy=xy^2$；
(3)$\dfrac{\mathrm{d}y}{\mathrm{d}x}+\dfrac{1}{3}y=\dfrac{1}{3}(1-2x)y^4$；　　　　（4）$\dfrac{\mathrm{d}y}{\mathrm{d}x}-y=xy^5$；
(5)$x\mathrm{d}y-[y+xy^3(1+\ln x)]\mathrm{d}x=0$.`,
      ans: String.raw`五问都有$y=0$。对非零解，$y'+Py=Qy^n$令$z=y^{1-n}$后有$z'+(1-n)Pz=(1-n)Q$，下面各式代回$z$即可。
(1)$z=1/y$，$z'-z=\sin x-\cos x$。观察到$-\sin x$正好是特解，故$1/y=-\sin x+Ce^x$。
(2)$z=1/y$，$z'+3xz=-x$。常数特解为$-1/3$，齐次解为$Ce^{-3x^2/2}$，故$1/y=Ce^{-3x^2/2}-1/3$。
(3)$z=1/y^3$，$z'-z=2x-1$。试一次特解$Ax+B$，比较系数得$A=-2,B=-1$，故$1/y^3=Ce^x-2x-1$。
(4)$z=1/y^4$，$z'+4z=-4x$。一次特解$-x+1/4$，故$1/y^4=-x+1/4+Ce^{-4x}$，右边为正时取实根的正、负两支。
(5)$z=1/y^2$，$z'+2z/x=-2(1+\ln x)$。乘$x^2$得$(x^2z)'=-2x^2(1+\ln x)$。对含对数的一项分部积分得$x^2/y^2=C-\frac23x^3(\ln x+\frac23)$，取$x>0$且右边为正的区间。`,
      exp: String.raw`伯努利方程里先看$y$的最高次幂$n$。除以$y^n$后，$y^{-n}y'$能凑成哪个幂的导数？先记下被除去的零解。`,
      rubric: [
        {text: String.raw`倒数代换与三角特解`, score: 2},
        {text: String.raw`常值特解和高斯指数`, score: 2},
        {text: String.raw`负三次幂代换`, score: 2},
        {text: String.raw`负四次幂与实根分支`, score: 2},
        {text: String.raw`负二次幂和对数积分`, score: 2}
      ]
    }
  ]
};
