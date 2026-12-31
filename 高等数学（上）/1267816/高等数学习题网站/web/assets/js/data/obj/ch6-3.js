/* 模拟考试客观题版本：由课后习题就地改造，独立id，src指向原题。 */
export default {
  id: 'o-ch6-3',
  name: '总习题六',
  questions: [
    {
      id: 'o-ch6-3-q1-s1',
      src: 'ch6-3-q1',
      point: ['第6章 定积分的应用', '定积分的几何应用'],
      type: 'fill',
      auto: true,
      score: 5,
      q: String.raw`曲线$y=x^3-5x^2+6x$与$x$轴所围各块的总面积为______。`,
      ans: String.raw`$\frac{37}{12}$`,
      exp: String.raw`分解为$x(x-2)(x-3)$，在$0$到$2$为正，在$2$到$3$为负。用原函数$F=x^4/4-5x^3/3+3x^2$，第一块面积为$F(2)-F(0)=8/3$，第二块为$F(2)-F(3)=5/12$。两块取正再相加。若直接从$0$积到$3$，会把第二块减掉。`,
      rubric: []
    },
    {
      id: 'o-ch6-3-q1-s2',
      src: 'ch6-3-q1',
      point: ['第6章 定积分的应用', '定积分的几何应用'],
      type: 'fill',
      score: 5,
      q: String.raw`曲线$y=\frac{\sqrt x}3(3-x)$在$1\le x\le3$上的弧长为$2\sqrt3-c$，则$c=$______。`,
      ans: String.raw`$\frac43$`,
      exp: String.raw`求导得$y'=(1-x)/(2\sqrt x)$，所以$1+(y')^2=(1+x)^2/(4x)$。弧长为$\int_1^3\frac{1+x}{2\sqrt x}\,dx=[\sqrt x+x^{3/2}/3]_1^3$。上端给出$2\sqrt3$，下端要减去$1+1/3$。`,
      rubric: []
    },
    {
      id: 'o-ch6-3-q2',
      src: 'ch6-3-q2',
      point: ['第6章 定积分的应用', '定积分的物理应用'],
      type: 'choice',
      score: 3,
      q: String.raw`设在 $[a,b]$ 上 $f(x)>0,\ f'(x)>0,\ f''(x)<0$，记 $A_1=\displaystyle\int_a^b f(x)\mathrm{d}x,\ A_2=f(a)(b-a),\ A_3=\dfrac{1}{2}[f(a)+f(b)](b-a)$，则（　）。`,
      opts: [String.raw`$A_3<A_1<A_2$`, String.raw`$A_2<A_3<A_1$`, String.raw`$A_2<A_1<A_3$`, String.raw`$A_1<A_2<A_3$`],
      ans: 'B',
      exp: String.raw`$A_2$是左端矩形，$A_3$是两端点连成的梯形。$f'>0$说明右端高于左端，故梯形比矩形大。又因$f''<0$，图像在弦的上方，所以实际面积$A_1$比梯形还大。`,
      rubric: [],
      fig: 'assets/img/fig6-34.png'
    },
    {
      id: 'o-ch6-3-q3',
      src: 'ch6-3-q3',
      point: ['第6章 定积分的应用', '定积分的几何应用'],
      type: 'choice',
      score: 2,
      q: String.raw`金属棒长$3\,\mathrm m$，距左端$x$米处的线密度为$\rho(x)=1/\sqrt{x+1}\,\mathrm{kg/m}$。若$[0,x]$一段质量为全棒的一半，则$x$为（　）。`,
      opts: [String.raw`$5/4$`, String.raw`$3/2$`, String.raw`$3/4$`, String.raw`$7/4$`],
      ans: 'A',
      exp: String.raw`前$x$米的质量为$\int_0^x\frac{dt}{\sqrt{1+t}}=2(\sqrt{1+x}-1)$，整棒为$2$千克。令前段质量等于$1$，得$\sqrt{1+x}=3/2$，所以$x=5/4$。左端更密，分点应在长度中点左侧。`,
      rubric: []
    },
    {
      id: 'o-ch6-3-q7-s1',
      src: 'ch6-3-q7',
      point: ['第6章 定积分的应用', '定积分的几何应用'],
      type: 'fill',
      auto: false,
      score: 5,
      q: String.raw`过坐标原点作曲线 $y=\ln x$ 的切线，该切线与曲线 $y=\ln x$ 及 $x$ 轴围成平面图形 $D$.
求平面图形 $D$ 的面积 $A$
______`,
      ans: String.raw`$e/2-1$`,
      exp: String.raw`切点横坐标若为$t$，切线在纵轴上的截距是$\ln t-1$。截距为零得$t=e$，切线为$y=x/e$。用水平条，左端是$ey$，右端是$e^y$，从$y=0$到$1$都无需再分段。面积为$\int_0^1(e^y-ey)\,dy$。`,
      rubric: []
    },
    {
      id: 'o-ch6-3-q7-s2',
      src: 'ch6-3-q7',
      point: ['第6章 定积分的应用', '定积分的几何应用'],
      type: 'fill',
      auto: false,
      score: 5,
      q: String.raw`过坐标原点作曲线 $y=\ln x$ 的切线，该切线与曲线 $y=\ln x$ 及 $x$ 轴围成平面图形 $D$.
求平面图形 $D$ 绕直线 $x=\mathrm{e}$ 旋转一周所得旋转体的体积 $V$.
______`,
      ans: String.raw`$\frac{\pi}{6}(5e^2-12e+3)$`,
      exp: String.raw`切线过原点要求$\ln t-1=0$，故切点为$(e,1)$，切线为$x=ey$。绕$x=e$转动时，左边界较远，外半径$e-ey$，内半径$e-e^y$。体积为$\pi\int_0^1[(e-ey)^2-(e-e^y)^2]\,dy$。两项分别积得$e^2/3$和$(-e^2+4e-1)/2$。`,
      rubric: []
    },
    {
      id: 'o-ch6-3-q8',
      src: 'ch6-3-q8',
      point: ['第6章 定积分的应用', '定积分的几何应用'],
      type: 'choice',
      score: 2,
      q: String.raw`由$y=x^{3/2}$、直线$x=4$及$x$轴所围图形绕$y$轴旋转一周，体积为（　）。`,
      opts: [String.raw`$64\pi$`, String.raw`$256\pi/7$`, String.raw`$512\pi/7$`, String.raw`$128\pi$`],
      ans: 'C',
      exp: String.raw`竖条绕纵轴转成柱壳，半径$x$、高$x^{3/2}$，所以$V=2\pi\int_0^4x^{5/2}\,dx=\frac{4\pi}7\,4^{7/2}=512\pi/7$。若误用$\pi\int_0^4(x^{3/2})^2\,dx$，会得到绕横轴的体积$64\pi$。`,
      rubric: []
    },
    {
      id: 'o-ch6-3-q14-s1',
      src: 'ch6-3-q14',
      point: ['第6章 定积分的应用', '定积分的物理应用'],
      type: 'fill',
      auto: false,
      score: 5,
      q: String.raw`某建筑工程打地基时，需用汽锤将桩打进土层. 汽锤每次击打，都要克服土层对桩的阻力作功. 设土层对桩的阻力的大小与桩被打进地下的深度成正比（比例系数为 $k,k>0$）. 汽锤第一次击打将桩打进地下 $a\ \mathrm{m}$. 根据设计方案，要求汽锤每次击打桩时所作的功与前一次击打时所作的功之比为常数 $r$（$0<r<1$）. 问
汽锤击打桩 3 次后，可将桩打进地下多深？
______`,
      ans: String.raw`$a\sqrt{1+r+r^2}\,\mathrm m$`,
      exp: String.raw`打到深度$x$所需总功为$\int_0^xkt\,dt=kx^2/2$。第一锤做功$ka^2/2$，三锤累计功是第一锤的$1+r+r^2$倍。总深度的平方才按这个倍数增长，所以求深度要开方。`,
      rubric: []
    },
    {
      id: 'o-ch6-3-q14-s2',
      src: 'ch6-3-q14',
      point: ['第6章 定积分的应用', '定积分的物理应用'],
      type: 'fill',
      auto: false,
      score: 5,
      q: String.raw`某建筑工程打地基时，需用汽锤将桩打进土层. 汽锤每次击打，都要克服土层对桩的阻力作功. 设土层对桩的阻力的大小与桩被打进地下的深度成正比（比例系数为 $k,k>0$）. 汽锤第一次击打将桩打进地下 $a\ \mathrm{m}$. 根据设计方案，要求汽锤每次击打桩时所作的功与前一次击打时所作的功之比为常数 $r$（$0<r<1$）. 问
若击打次数不限，则汽锤至多能将桩打进地下多深？
______`,
      ans: String.raw`$\dfrac a{\sqrt{1-r}}\,\mathrm m$`,
      exp: String.raw`打入深度$x$需要$kx^2/2$的功。各锤功的首项为$ka^2/2$，公比为$r$，无限次的总和为$ka^2/[2(1-r)]$。让两者相等并取正根，便得到极限深度。有限次击打的总功始终低于这个极限。`,
      rubric: []
    }
  ]
};
