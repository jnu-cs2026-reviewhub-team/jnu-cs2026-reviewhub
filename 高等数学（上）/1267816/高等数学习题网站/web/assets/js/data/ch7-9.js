/* 高等数学第7章 习题7-9 欧拉方程（8题）。 */
export default {
  id: 'ch7-9',
  name: '习题7-9 欧拉方程',
  questions: [
    {
      id: 'ch7-9-q1',
      point: ['第7章 微分方程', '常系数线性微分方程与欧拉方程'],
      type: 'calc',
      score: 6,
      q: String.raw`求下列欧拉方程的通解：
$x^2y''+xy'-y=0$；`,
      ans: String.raw`在不穿过零点的区间上试$y=|x|^r$，则$xy'=ry,\ x^2y''=r(r-1)y$。代入得$r(r-1)+r-1=r^2-1=0$，两根为$1,-1$。每个区间上正负号可并入常数，所以$y=C_1x+C_2/x$。`,
      exp: String.raw`试一个幂函数。每求一次导，次数就降一，恰好能被前面的$x$或$x^2$补回去。`,
      rubric: [
        {text: String.raw`利用幂次得到特征方程`, score: 2},
        {text: String.raw`求出正负两个根`, score: 2},
        {text: String.raw`写出两个独立解的线性组合`, score: 2}
      ]
    },
    {
      id: 'ch7-9-q2',
      point: ['第7章 微分方程', '常系数线性微分方程与欧拉方程'],
      type: 'calc',
      score: 6,
      q: String.raw`求下列欧拉方程的通解：
$y''-\dfrac{y'}{x}+\dfrac{y}{x^2}=\dfrac{2}{x}$；`,
      ans: String.raw`先乘$x^2$得$x^2y''-xy'+y=2x$。取$t=\ln|x|,\ y=xu(t)$。因$y'=u+u_t,\ xy''=u_t+u_{tt}$，左边只剩$xu_{tt}$。于是$u_{tt}=2$，积分两次，得到$$y=x\big[C_1+C_2\ln|x|+(\ln|x|)^2\big],\quad x\ne0.$$`,
      exp: String.raw`右边乘$x^2$后正比于$x$，而$y=x$代入左边得零。试着把未知函数写成$x$乘上一个随$\ln|x|$变化的函数。`,
      rubric: [
        {text: String.raw`乘方并提出一次因子`, score: 2},
        {text: String.raw`化到二阶导数为常数`, score: 2},
        {text: String.raw`保留两个积分常数并换回原变量`, score: 2}
      ]
    },
    {
      id: 'ch7-9-q3',
      point: ['第7章 微分方程', '常系数线性微分方程与欧拉方程'],
      type: 'calc',
      score: 6,
      q: String.raw`求下列欧拉方程的通解：
$x^3y'''+3x^2y''-2xy'+2y=0$；`,
      ans: String.raw`记$t=\ln|x|$，求导算子$D=d/dt=x\,d/dx$。于是$x^3y'''=D(D-1)(D-2)y$，而$x^2y''=D(D-1)y$。特征多项式为$$r(r-1)(r-2)+3r(r-1)-2r+2=(r-1)^2(r+2).$$根1有两重，对应$e^t$和$te^t$，余下一根为$-2$。在$x>0$或$x<0$上分别写成$y=x(C_1+C_2\ln|x|)+C_3/x^2$。`,
      exp: String.raw`先把各项中的幂次数约掉。三阶导数对应$r(r-1)(r-2)$，若出现重根，别把两个相同的幂函数当成独立解。`,
      rubric: [
        {text: String.raw`正确转换三阶导数`, score: 2},
        {text: String.raw`分解三次多项式`, score: 2},
        {text: String.raw`重根补上对数项`, score: 2}
      ]
    },
    {
      id: 'ch7-9-q4',
      point: ['第7章 微分方程', '常系数线性微分方程与欧拉方程'],
      type: 'calc',
      score: 6,
      q: String.raw`求下列欧拉方程的通解：
$x^2y''-2xy'+2y=\ln^2x-2\ln x$；`,
      ans: String.raw`取$t=\ln x$，则$xy'=y_t,\ x^2y''=y_{tt}-y_t$。方程成为$y_{tt}-3y_t+2y=t^2-2t$。齐次部分的两根为1和2。试$At^2+Bt+C$，比较系数有$2A=1,\ 2B-6A=-2,\ 2C-3B+2A=0$，依次解出$A=B=1/2,\ C=1/4$。故$$y=C_1x+C_2x^2+\tfrac12\ln^2x+\tfrac12\ln x+\tfrac14.$$`,
      exp: String.raw`右边已经是$\ln x$的多项式。直接把$\ln x$当变量，先解齐次部分，再从最高次项开始比较系数。`,
      rubric: [
        {text: String.raw`对数换元并求齐次解`, score: 2},
        {text: String.raw`比较二次项和一次项`, score: 2},
        {text: String.raw`求出常数项并还原`, score: 2}
      ]
    },
    {
      id: 'ch7-9-q5',
      point: ['第7章 微分方程', '常系数线性微分方程与欧拉方程'],
      type: 'calc',
      score: 6,
      q: String.raw`求下列欧拉方程的通解：
$x^2y''+xy'-4y=x^3$；`,
      ans: String.raw`代入$y=x^n$，左边为$[n(n-1)+n-4]x^n=(n^2-4)x^n$。取$n=\pm2$得到齐次解。取$n=3$得到$5x^3$，故特解为$x^3/5$。叠加后$$y=C_1x^2+\frac{C_2}{x^2}+\frac{x^3}5,\quad x\ne0.$$`,
      exp: String.raw`先看左边作用在$x^n$上会多出什么系数。算出这个系数就能同时求齐次解和判断能否直接试$x^3$。`,
      rubric: [
        {text: String.raw`求幂函数的倍数因子`, score: 2},
        {text: String.raw`取正负二次幂做齐次解`, score: 2},
        {text: String.raw`求三次项系数并相加`, score: 2}
      ]
    },
    {
      id: 'ch7-9-q6',
      point: ['第7章 微分方程', '常系数线性微分方程与欧拉方程'],
      type: 'calc',
      score: 6,
      q: String.raw`求下列欧拉方程的通解：
$x^2y''-xy'+4y=x\sin(\ln x)$；`,
      ans: String.raw`取$t=\ln x$，原式化为$y_{tt}-2y_t+4y=e^t\sin t$。代入$y=e^tu(t)$得$u_{tt}+3u=\sin t$。齐次解的角频率是$\sqrt3$，而$(\sin t)''+3\sin t=2\sin t$，故再加$\sin t/2$。换回$x$得$$y=x\left[C_1\cos(\sqrt3\ln x)+C_2\sin(\sqrt3\ln x)+\tfrac12\sin(\ln x)\right].$$`,
      exp: String.raw`右边同时出现了$x$和$\sin(\ln x)$。换元$t=\ln x$后再从$y$里提出$e^t$，一阶导数项就会消失。`,
      rubric: [
        {text: String.raw`写成对数变量的常系数方程`, score: 2},
        {text: String.raw`求齐次振动的角频率`, score: 2},
        {text: String.raw`算出正弦特解并乘回一次因子`, score: 2}
      ]
    },
    {
      id: 'ch7-9-q7',
      point: ['第7章 微分方程', '常系数线性微分方程与欧拉方程'],
      type: 'calc',
      score: 6,
      q: String.raw`求下列欧拉方程的通解：
$x^2y''-3xy'+4y=x+x^2\ln x$；`,
      ans: String.raw`把$y=x$代入左边正好得$x$，先扣掉这个特解。令$t=\ln x$，则方程左边为$(d/dt-2)^2y$。再写$y=x+e^{2t}u(t)$，原式化为$e^{2t}u''=te^{2t}$。对$u''=t$积分两次得$u=C_1+C_2t+t^3/6$，故$$y=x+x^2\left(C_1+C_2\ln x+\frac{\ln^3x}6\right).$$`,
      exp: String.raw`把右边拆成两项。第一项试一次幂就够了。第二项中的$x^2$正好对应重根，先除去这一因子再积分会省事。`,
      rubric: [
        {text: String.raw`找到一次幂特解`, score: 2},
        {text: String.raw`用二重根消去指数`, score: 2},
        {text: String.raw`两次积分后得到三次对数项`, score: 2}
      ]
    },
    {
      id: 'ch7-9-q8',
      point: ['第7章 微分方程', '常系数线性微分方程与欧拉方程'],
      type: 'calc',
      score: 6,
      q: String.raw`求下列欧拉方程的通解：
$x^3y'''+2xy'-2y=x^2\ln x+3x$`,
      ans: String.raw`取$t=\ln x,\ D=d/dt$。由$x^3y'''=D(D-1)(D-2)y$得$$P(D)y=te^{2t}+3e^t,\qquad P(r)=(r-1)[(r-1)^2+1].$$三根为$1,1\pm i$，齐次解是$e^t(C_1+C_2\cos t+C_3\sin t)$。对第一项试$e^{2t}(At+B)$，左边为$e^{2t}[2At+2B+4A]$，故$A=1/2,\ B=-1$。对第二项，因$(D-1)(te^t)=e^t$，有$P(D)(te^t)=e^t$，取$3te^t$即可。合并得$$y=x(C_1+C_2\cos\ln x+C_3\sin\ln x)+x^2(\tfrac12\ln x-1)+3x\ln x.$$`,
      exp: String.raw`换元后试着把特征多项式写成$r-1$的多项式。右边两项中只有一项的指数对应特征根，需要额外乘$t$。`,
      rubric: [
        {text: String.raw`分解特征多项式并写出三项齐次解`, score: 2},
        {text: String.raw`确定二次幂乘对数的系数和常数`, score: 2},
        {text: String.raw`补齐单根对应的特解并还原`, score: 2}
      ]
    }
  ]
};
