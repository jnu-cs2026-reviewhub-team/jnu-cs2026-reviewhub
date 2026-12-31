/* 高等数学第7章 习题7-7 常系数齐次线性微分方程。（5题）。 */
export default {
  id: 'ch7-7',
  name: '习题7-7 常系数齐次线性微分方程',
  questions: [
    {
      id: 'ch7-7-q1',
      point: ['第7章 微分方程', '常系数线性微分方程与欧拉方程'],
      type: 'calc',
      score: 10,
      q: String.raw`求下列微分方程的通解：
(1) $y''+y'-2y=0$；　　　　(2) $y''-4y'=0$；
(3) $y''+y=0$；　　　　　　(4) $y''+6y'+13y=0$；
(5) $4\dfrac{\mathrm{d}^2x}{\mathrm{d}t^2}-20\dfrac{\mathrm{d}x}{\mathrm{d}t}+25x=0$；　　　　(6) $y''-4y'+5y=0$；
(7) $y^{(4)}-y=0$；　　　　(8) $y^{(4)}+2y''+y=0$；
(9) $y^{(4)}-2y'''+y''=0$；　　　　(10) $y^{(4)}+5y''-36y=0$.`,
      ans: String.raw`(1)$r^2+r-2=(r-1)(r+2)$，故$y=C_1e^x+C_2e^{-2x}$。
(2)$r(r-4)=0$，零根给常数解，故$y=C_1+C_2e^{4x}$。
(3)$r=\pm i$，故$y=C_1\cos x+C_2\sin x$。
(4)配方得$(r+3)^2+4=0$，根为$-3\pm2i$，故$y=e^{-3x}(C_1\cos2x+C_2\sin2x)$。
(5)未知量是$x(t)$，$4r^2-20r+25=(2r-5)^2$，重根$5/2$给$x=(C_1+C_2t)e^{5t/2}$。
(6)$(r-2)^2+1=0$，故$y=e^{2x}(C_1\cos x+C_2\sin x)$。
(7)$r^4-1=(r^2-1)(r^2+1)$，根为$\pm1,\pm i$，故$y=C_1e^x+C_2e^{-x}+C_3\cos x+C_4\sin x$。
(8)$(r^2+1)^2=0$，共轭根都重复两次，故$y=(C_1+C_2x)\cos x+(C_3+C_4x)\sin x$。
(9)$r^2(r-1)^2=0$，$0$和$1$都是二重根，故$y=C_1+C_2x+(C_3+C_4x)e^x$。
(10)先当成$r^2$的二次式，分解为$(r^2-4)(r^2+9)$，故$y=C_1e^{2x}+C_2e^{-2x}+C_3\cos3x+C_4\sin3x$。`,
      exp: String.raw`把每次求导暂时看作乘$r$，先在纸上分解特征多项式。一个根重复出现时，解要依次多乘自变量的幂。最后数一下独立常数的个数。`,
      rubric: [
        {text: String.raw`不同实根和零根(1)(2)`, score: 2},
        {text: String.raw`共轭根的实部与频率(3)(4)(6)`, score: 2},
        {text: String.raw`按时间写二重根解(5)`, score: 2},
        {text: String.raw`四阶方程实根与虚根(7)(10)`, score: 2},
        {text: String.raw`重复实根或复根(8)(9)`, score: 2}
      ]
    },
    {
      id: 'ch7-7-q2',
      point: ['第7章 微分方程', '常系数线性微分方程与欧拉方程'],
      type: 'calc',
      score: 10,
      q: String.raw`求下列微分方程满足所给初值条件的特解：
(1) $y''-4y'+3y=0,\ y|_{x=0}=6,\ y'|_{x=0}=10$；
(2) $4y''+4y'+y=0,\ y|_{x=0}=2,\ y'|_{x=0}=0$；
(3) $y''-3y'-4y=0,\ y|_{x=0}=0,\ y'|_{x=0}=-5$；
(4) $y''+4y'+29y=0,\ y|_{x=0}=0,\ y'|_{x=0}=15$；
(5) $y''+25y=0,\ y|_{x=0}=2,\ y'|_{x=0}=5$；
(6) $y''-4y'+13y=0,\ y|_{x=0}=0,\ y'|_{x=0}=3$.`,
      ans: String.raw`(1)根为$1,3$。设$y=Ae^x+Be^{3x}$，则$A+B=6,\ A+3B=10$，故$y=4e^x+2e^{3x}$。
(2)$(2r+1)^2=0$，设$y=(A+Bx)e^{-x/2}$。$A=2,\ B-A/2=0$，故$y=(2+x)e^{-x/2}$。
(3)根为$-1,4$，有$A+B=0,\ -A+4B=-5$，故$y=e^{-x}-e^{4x}$。
(4)根为$-2\pm5i$，$y=e^{-2x}(A\cos5x+B\sin5x)$。$A=0,\ 5B-2A=15$，故$y=3e^{-2x}\sin5x$。
(5)根为$\pm5i$，$y=A\cos5x+B\sin5x$。由$A=2,\ 5B=5$得$y=2\cos5x+\sin5x$。
(6)根为$2\pm3i$，$y=e^{2x}(A\cos3x+B\sin3x)$。$A=0,\ 2A+3B=3$，故$y=e^{2x}\sin3x$。`,
      exp: String.raw`求出根后，优先代入$y(0)$。若解里有指数乘正弦或余弦，代入$y'(0)$时别漏了指数那一项。`,
      rubric: [
        {text: String.raw`不同实根的初值方程(1)(3)`, score: 3},
        {text: String.raw`重根前一次式的系数(2)`, score: 2},
        {text: String.raw`带指数因子的正弦与初始斜率(4)(6)`, score: 3},
        {text: String.raw`纯振动的幅度与频率(5)`, score: 2}
      ]
    },
    {
      id: 'ch7-7-q3',
      point: ['第7章 微分方程', '常系数线性微分方程与欧拉方程'],
      type: 'calc',
      score: 8,
      q: String.raw`一个单位质量的质点在数轴上运动，开始时质点在原点 $O$ 处且速度为 $v_0$，在运动过程中，它受到一个力的作用，这个力的大小与质点到原点的距离成正比（比例系数 $k_1>0$）而方向与初速度一致. 又介质的阻力与速度成正比（比例系数 $k_2>0$）. 求反映这质点的运动规律的函数.`,
      ans: String.raw`单位质量下$x''=k_1x-k_2x'$，且$x(0)=0,\ x'(0)=v_0$。记$\Delta=\sqrt{k_2^2+4k_1}$，特征根$r_\pm=(-k_2\pm\Delta)/2$。一个正、一个负。由初始位置为零知两项系数互为相反数，所以$x=A(e^{r_+t}-e^{r_-t})$。由$x'(0)=A\Delta=v_0$，得$x(t)=\frac{v_0}{\Delta}(e^{r_+t}-e^{r_-t})$。在$t>0$时位置沿初速度方向，符合取力的方向。`,
      exp: String.raw`沿初速度方向取正。第一个力始终向前，别把它当成指向原点的恢复力。先从合力写出二阶方程。`,
      rubric: [
        {text: String.raw`确定两个力的符号及初始条件`, score: 3},
        {text: String.raw`特征方程与两根`, score: 2},
        {text: String.raw`利用起点和初速确定系数`, score: 3}
      ]
    },
    {
      id: 'ch7-7-q4',
      point: ['第7章 微分方程', '常系数线性微分方程与欧拉方程'],
      type: 'calc',
      score: 8,
      q: String.raw`在图7-13所示的电路中先将开关 $S$ 拨向 $A$，达到稳定状态后再将开关 $S$ 拨向 $B$，求电压 $u_c(t)$ 及电流 $i(t)$. 已知 $E=20\ \mathrm{V}, C=0.5\times10^{-6}\ \mathrm{F}, L=0.1\ \mathrm{H}, R=2\,000\ \Omega$.`,
      ans: String.raw`拨到$A$足够久，电容充到$20\,\mathrm V$，电感电流为零。以拨到$B$为$t=0$，令$u=u_c$，按$i=Cu'$取电流正方向。回路满足$Li'+Ri+u=0$，即$u''+20000u'+20000000u=0$，初值$u(0)=20,\ u'(0)=0$。
特征根为$-\alpha,-\beta$，其中$\alpha=10000-4000\sqrt5,\ \beta=10000+4000\sqrt5$。设$u=Ae^{-\alpha t}+Be^{-\beta t}$，由$A+B=20,\ \alpha A+\beta B=0$得$$u_c(t)=20\frac{\beta e^{-\alpha t}-\alpha e^{-\beta t}}{\beta-\alpha}\,\mathrm V,$$
$$i(t)=\frac{20C\alpha\beta}{\beta-\alpha}(e^{-\beta t}-e^{-\alpha t})\,\mathrm A.$$两衰减率约为$1055.73$和$18944.27$，先保留根式可避免过早取整。放电时电流为负，与所取充电方向相反。`,
      exp: String.raw`切换瞬间，电容两端电压和电感中的电流分别继承切换前的值。先用电压列方程，再用电流与电压导数的关系求电流。`,
      fig: 'assets/img/fig7-13.png',
      rubric: [
        {text: String.raw`由切换前状态确定两个初值`, score: 2},
        {text: String.raw`列出放电方程并解特征根`, score: 2},
        {text: String.raw`由初值求电压`, score: 2},
        {text: String.raw`求导得电流和方向`, score: 2}
      ]
    },
    {
      id: 'ch7-7-q5',
      point: ['第7章 微分方程', '常系数线性微分方程与欧拉方程'],
      type: 'calc',
      score: 8,
      q: String.raw`设圆柱形浮筒的底面直径为 $0.5\ \mathrm{m}$，将它铅直放在水中，当稍向下压后突然放开，浮筒在水中上下振动的周期为 $2\ \mathrm{s}$，求浮筒的质量.`,
      ans: String.raw`设浮筒质量为 $m$，底面积 $S=\pi\left(\dfrac{0.5}{2}\right)^2=\dfrac{\pi}{16}\ \mathrm{m}^2$，水的密度 $\rho=1000\ \mathrm{kg/m^3}$，$g=9.8\ \mathrm{m/s^2}$.
浮筒静止时重力与浮力平衡；设稍向下压后偏离平衡位置的位移为 $x$（向下为正），则浮筒所受合力为
$$F=mg-\rho gS(h+x)=-\rho gSx,$$
故浮筒作简谐振动，角频率 $\omega=\sqrt{\dfrac{\rho gS}{m}}$，周期 $T=\dfrac{2\pi}{\omega}=2\pi\sqrt{\dfrac{m}{\rho gS}}$.
由 $T=2\ \mathrm{s}$ 得
$$m=\dfrac{\rho gST^2}{4\pi^2}=\dfrac{1000\times9.8\times\frac{\pi}{16}\times4}{4\pi^2}=\dfrac{1000\times9.8}{16\pi}\approx195\ (\mathrm{kg}).$$
即浮筒的质量约为 $195\ \mathrm{kg}$.`,
      exp: String.raw`从漂浮平衡位置量位移。下压一小段，新增浮力只取决于多排开的那一薄层水。`,
      rubric: [
        {text: String.raw`底面积与浮力增量`, score: 3},
        {text: String.raw`由恢复力求周期关系`, score: 3},
        {text: String.raw`由周期反求质量`, score: 2}
      ]
    }
  ]
};
