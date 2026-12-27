/* 高等数学（上）考前速查：按章整理核心公式、适用条件与易错点，供考前快速过一遍。 */
export default {
  title: '高等数学（上）考前速查',
  lead: '按章整理极限、导数、积分与微分方程的核心公式、适用条件和易错点，适合考前 30 分钟快速过一遍；看完后回题库用「错题本」针对性重练。',
  foot: '公式与条件按同济《高等数学》第七版上册体系整理；若发现遗漏或错误，欢迎通过仓库 Issue 反馈。',
  chapters: [
    {
      id: 'ch1', name: '第1章 函数与极限', short: '第1章 极限',
      blocks: [
        { h: '核心公式', items: [
          String.raw`两个重要极限：$\lim\limits_{x\to0}\dfrac{\sin x}{x}=1$；$\lim\limits_{x\to\infty}\left(1+\dfrac1x\right)^x=\mathrm{e}$，$\lim\limits_{u\to0}(1+u)^{1/u}=\mathrm{e}$。`,
          String.raw`等价无穷小（$x\to0$）：$\sin x\sim x,\ \tan x\sim x,\ \arcsin x\sim x,\ \ln(1+x)\sim x,\ \mathrm{e}^x-1\sim x,\ 1-\cos x\sim\dfrac{x^2}{2}$，$(1+x)^a-1\sim ax$。`,
          String.raw`极限运算法则：和差积商（分母极限非零）；复合函数极限；夹逼准则与单调有界准则。`,
          String.raw`连续 $\iff\lim\limits_{x\to x_0^-}f(x)=\lim\limits_{x\to x_0^+}f(x)=f(x_0)$；闭区间连续函数有有界性、最值定理、介值定理、零点定理。`,
          String.raw`渐近线：水平 $\lim_{x\to\infty}f(x)=A$；铅直 $\lim_{x\to x_0}f(x)=\infty$；斜渐近线 $k=\lim\dfrac{f(x)}{x}$，$b=\lim(f(x)-kx)$。`
        ]},
        { h: '适用条件与易错点', items: [
          '等价无穷小替换只适用于乘除因子；加减项中直接替换容易出错，需先通分、有理化或泰勒展开。',
          String.raw`$1^\infty$ 型极限用第二个重要极限或写成 $\mathrm{e}^{\lim g\ln f}$；$0\cdot\infty$、$\infty-\infty$ 先化分式再处理。`,
          '分段函数在分段点先算左右极限，再与函数值比较；可去/跳跃/无穷/振荡间断点分类别弄混。',
          '证零点存在用“闭区间连续 + 端点异号”后下结论，别忘了写“由零点定理”。'
        ]}
      ]
    },
    {
      id: 'ch2', name: '第2章 导数与微分', short: '第2章 导数',
      blocks: [
        { h: '核心公式', items: [
          String.raw`导数定义：$f'(x_0)=\lim\limits_{\Delta x\to0}\dfrac{f(x_0+\Delta x)-f(x_0)}{\Delta x}=\lim\limits_{x\to x_0}\dfrac{f(x)-f(x_0)}{x-x_0}$；左、右导数存在且相等才可导。`,
          String.raw`复合函数求导链式法则 $(f(g(x)))'=f'(g(x))g'(x)$；反函数导数 $(f^{-1})'(y)=\dfrac{1}{f'(x)}$。`,
          String.raw`隐函数求导：方程两边对 $x$ 求导视 $y=y(x)$；参数方程 $\dfrac{\mathrm{d}y}{\mathrm{d}x}=\dfrac{y'(t)}{x'(t)}$，$\dfrac{\mathrm{d}^2y}{\mathrm{d}x^2}=\dfrac{\mathrm{d}}{\mathrm{d}t}\left(\dfrac{y'}{x'}\right)\Big/x'(t)$。`,
          String.raw`微分：$\mathrm{d}y=f'(x)\mathrm{d}x$；可导必连续，连续不一定可导（$|x|$ 在 $0$ 处）。`,
          String.raw`切线：$y-y_0=f'(x_0)(x-x_0)$；法线斜率 $-\dfrac{1}{f'(x_0)}$（$f'(x_0)\ne0$）。`
        ]},
        { h: '适用条件与易错点', items: [
          String.raw`复合函数求导一层层乘，别漏内层导数；幂指函数 $u^v$ 先取对数或用 $\mathrm{e}^{v\ln u}$。`,
          String.raw`参数方程二阶导不是直接对 $t$ 求导完事，还要再除以 $x'(t)$；这一步最容易丢。`,
          '绝对值、分段点、含根号在零点处优先用左右导数定义判断可导性。',
          '高阶导与莱布尼茨公式注意组合系数；隐函数求二阶导时代入一阶导结果化简。'
        ]}
      ]
    },
    {
      id: 'ch3', name: '第3章 微分中值定理与导数的应用', short: '第3章 中值定理',
      blocks: [
        { h: '核心公式', items: [
          String.raw`罗尔定理：$f$ 在 $[a,b]$ 连续、$(a,b)$ 可导、$f(a)=f(b)$，则存在 $\xi\in(a,b)$ 使 $f'(\xi)=0$。`,
          String.raw`拉格朗日中值定理：$f(b)-f(a)=f'(\xi)(b-a)$；柯西中值定理：$\dfrac{f(b)-f(a)}{g(b)-g(a)}=\dfrac{f'(\xi)}{g'(\xi)}$。`,
          String.raw`洛必达法则：$\dfrac00$ 或 $\dfrac\infty\infty$ 型，分子分母可导且导数之比极限存在时可用（每步检查条件）。`,
          String.raw`泰勒公式：$f(x)=f(x_0)+f'(x_0)(x-x_0)+\cdots+\dfrac{f^{(n)}(x_0)}{n!}(x-x_0)^n+R_n(x)$；常用麦克劳林：$\sin x=x-\dfrac{x^3}{3!}+\cdots$，$\cos x=1-\dfrac{x^2}{2!}+\cdots$，$\mathrm{e}^x=1+x+\dfrac{x^2}{2!}+\cdots$，$\ln(1+x)=x-\dfrac{x^2}{2}+\cdots$。`,
          String.raw`极值：驻点 $f'(x)=0$ 或不可导点，用一阶符号变化或二阶导 $f''(x_0)$ 判别；凹凸看 $f''$ 符号，拐点需两侧变号。`,
          String.raw`曲率：$K=\dfrac{|y''|}{(1+y'^2)^{3/2}}$，曲率半径 $\rho=\dfrac1K$。`
        ]},
        { h: '适用条件与易错点', items: [
          '用中值定理证明等式/不等式，先构造辅助函数，再验证连续、可导及端点条件（罗尔/拉格朗日/柯西分场景）。',
          '洛必达不是万能：检查每次是否为未定式，有根式/加减项先化形，必要时结合泰勒展开。',
          '极值点与驻点不同、最值还要看端点；拐点是点 $(x_0,f(x_0))$ 不是 $x_0$。',
          '单调区间、凹凸区间别漏定义域与间断点分区；渐近线三类都要检查。'
        ]}
      ]
    },
    {
      id: 'ch4', name: '第4章 不定积分', short: '第4章 不定积分',
      blocks: [
        { h: '核心公式', items: [
          String.raw`$\int x^a\mathrm{d}x=\dfrac{x^{a+1}}{a+1}+C\ (a\ne-1)$，$\int\dfrac{\mathrm{d}x}{x}=\ln|x|+C$，$\int\mathrm{e}^x\mathrm{d}x=\mathrm{e}^x+C$，$\int a^x\mathrm{d}x=\dfrac{a^x}{\ln a}+C$。`,
          String.raw`$\int\sin x\,\mathrm{d}x=-\cos x+C$，$\int\cos x\,\mathrm{d}x=\sin x+C$，$\int\sec^2x\,\mathrm{d}x=\tan x+C$，$\int\dfrac{\mathrm{d}x}{1+x^2}=\arctan x+C$。`,
          String.raw`第一类换元（凑微分）：$\int f(\varphi(x))\varphi'(x)\mathrm{d}x=\int f(u)\mathrm{d}u$；第二类换元：$\sqrt{a^2-x^2}$ 令 $x=a\sin t$，$\sqrt{a^2+x^2}$ 令 $x=a\tan t$，$\sqrt{x^2-a^2}$ 令 $x=a\sec t$。`,
          String.raw`分部积分：$\int u\,\mathrm{d}v=uv-\int v\,\mathrm{d}u$，$u$ 选取顺序常按“反、对、幂、指、三”。`,
          String.raw`有理函数：假分式先多项式除法，再部分分式；三角有理式可用万能代换 $t=\tan\dfrac{x}{2}$。`
        ]},
        { h: '适用条件与易错点', items: [
          '不定积分最后一定写 $+C$；换元后要回代原变量，三角代换注意范围与绝对值。',
          '凑微分时看清内层导数是否恰好多出系数，缺系数要补 $1/k$。',
          '分部积分选 $u$ 不当会越积越复杂，按口诀选并坚持积到一次后停下移项。',
          String.raw`分母能因式分解先拆项；$\int\dfrac{1}{x^2-a^2}$ 等公式别与 $\arctan$ 型混淆。`
        ]}
      ]
    },
    {
      id: 'ch5', name: '第5章 定积分', short: '第5章 定积分',
      blocks: [
        { h: '核心公式', items: [
          String.raw`变上限积分求导：$\dfrac{\mathrm{d}}{\mathrm{d}x}\int_a^{\varphi(x)}f(t)\mathrm{d}t=f(\varphi(x))\varphi'(x)$；若被积函数含 $x$，先换元提出 $x$。`,
          String.raw`牛顿-莱布尼茨公式：$\int_a^b f(x)\mathrm{d}x=F(b)-F(a)$。`,
          String.raw`对称区间：$\int_{-a}^a f(x)\mathrm{d}x=2\int_0^a f(x)\mathrm{d}x$（$f$ 偶）；奇函数积分为 $0$。`,
          String.raw`定积分换元：$x=\varphi(t)$ 时上下限一并换，且不必回代；分部积分同不定积分但带上下限。`,
          String.raw`积分中值定理：$\exists\xi\in[a,b]$ 使 $\int_a^b f(x)\mathrm{d}x=f(\xi)(b-a)$。`,
          String.raw`反常积分：无穷区间或瑕积分先取极限 $\lim$；$\int_1^{+\infty}\dfrac{\mathrm{d}x}{x^p}$ 当 $p>1$ 收敛，$p\le1$ 发散。`
        ]},
        { h: '适用条件与易错点', items: [
          '定积分换元一定要同时改上下限，很多人只换元不改限，答案必错。',
          '对称区间先看奇偶性再算，能省大量计算；分段函数在分段点拆区间积分。',
          String.raw`变上限积分求导时上下限都可能含 $x$：$\dfrac{\mathrm{d}}{\mathrm{d}x}\int_{\psi(x)}^{\varphi(x)}f(t)\mathrm{d}t=f(\varphi)\varphi'-f(\psi)\psi'$。`,
          '反常积分先判断类型（无穷/瑕点位置），收敛性判断别漏留极限形式。'
        ]}
      ]
    },
    {
      id: 'ch6', name: '第6章 定积分的应用', short: '第6章 积分应用',
      blocks: [
        { h: '核心公式', items: [
          String.raw`平面面积：$A=\int_a^b|f(x)-g(x)|\mathrm{d}x$；$y$ 型 $A=\int_c^d|u(y)-v(y)|\mathrm{d}y$；极坐标 $A=\dfrac12\int_\alpha^\beta r^2(\theta)\mathrm{d}\theta$。`,
          String.raw`旋转体体积：绕 $x$ 轴 $V_x=\pi\int_a^b y^2\mathrm{d}x$；绕 $y$ 轴（柱壳）$V_y=2\pi\int_a^b x|f(x)|\mathrm{d}x$。`,
          String.raw`弧长：$s=\int_a^b\sqrt{1+y'^2}\mathrm{d}x$；参数方程 $s=\int_{t_1}^{t_2}\sqrt{x'^2+y'^2}\mathrm{d}t$；极坐标 $s=\int_\alpha^\beta\sqrt{r^2+r'^2}\mathrm{d}\theta$。`,
          String.raw`旋转侧面积：$S=2\pi\int_a^b y\sqrt{1+y'^2}\mathrm{d}x$。`,
          String.raw`物理应用：功 $W=\int_a^b F(x)\mathrm{d}x$；水压力 $P=\rho g\int_a^b h(\text{depth})\cdot l(\text{width})\mathrm{d}h$；引力微元同法。`
        ]},
        { h: '适用条件与易错点', items: [
          '面积先求交点定上下限并判断谁在上；绕哪个轴旋转决定选圆盘法还是柱壳法，别用错公式。',
          '微元法写清“取微元→写微元量→积分”：水压力深度与宽度函数都要用坐标表示。',
          String.raw`弧长/侧面积用平方根公式时先化简 $1+y'^2$ 再积分；参数方程注意积分上下限方向。`,
          String.raw`极坐标面积别漏 $\dfrac12$；曲线围成封闭图形要按角度范围完整积分。`
        ]}
      ]
    },
    {
      id: 'ch7', name: '第7章 微分方程', short: '第7章 微分方程',
      blocks: [
        { h: '核心公式', items: [
          String.raw`可分离变量：$\dfrac{\mathrm{d}y}{g(y)}=\dfrac{f(x)}{h(y)}\mathrm{d}x$ 两边积分（$g(y)\ne0$；注意补回常数解）。`,
          String.raw`齐次方程 $\dfrac{\mathrm{d}y}{\mathrm{d}x}=\varphi\left(\dfrac yx\right)$：令 $u=\dfrac yx$ 得 $u+xu'=\varphi(u)$，可分离求解。`,
          String.raw`一阶线性：$y'+P(x)y=Q(x)$，通解 $y=\mathrm{e}^{-\int P(x)\mathrm{d}x}\left(\int Q(x)\mathrm{e}^{\int P(x)\mathrm{d}x}\mathrm{d}x+C\right)$。`,
          String.raw`可降阶：$y''=f(x)$ 两次积分；$y''=f(x,y')$ 令 $p=y'$；$y''=f(y,y')$ 把 $y$ 看作自变量、$y''=p\dfrac{\mathrm{d}p}{\mathrm{d}y}$。`,
          String.raw`常系数齐次线性方程 $y''+py'+qy=0$：特征方程 $r^2+pr+q=0$；两不等实根 $C_1\mathrm{e}^{r_1x}+C_2\mathrm{e}^{r_2x}$，二重根 $(C_1+C_2x)\mathrm{e}^{rx}$，共轭复根 $\mathrm{e}^{\alpha x}(C_1\cos\beta x+C_2\sin\beta x)$。`,
          String.raw`非齐次特解：自由项 $P_m(x)\mathrm{e}^{\lambda x}$ 设 $x^kQ_m(x)\mathrm{e}^{\lambda x}$（$k$ 为 $\lambda$ 作为特征根的重数）；自由项含 $\sin\beta x,\cos\beta x$ 同法设 $\mathrm{e}^{\alpha x}$ 形式。`,
          String.raw`欧拉方程 $x^2y''+pxy'+qy=f(x)$：令 $x=\mathrm{e}^t$ 化为常系数方程。`
        ]},
        { h: '适用条件与易错点', items: [
          '分离变量时除以的因子若可为 $0$，要单独检查是否丢失常数解（如 $y=0$）。',
          '一阶线性公式中指数上的积分不带 $C$；通解最后按初始条件定 $C$ 才得特解。',
          String.raw`特解形式要与特征根比较：$\lambda$ 是单根乘 $x$、是重根乘 $x^2$；不要漏掉 $x^k$。`,
          '二阶常系数非齐次通解 = 齐次通解 + 一个特解；自由项为和式时拆分分别设特解再相加。',
          String.raw`欧拉方程换元后记得 $y'(x)=\dfrac1x\dfrac{\mathrm{d}y}{\mathrm{d}t}$、$y''(x)=\dfrac{1}{x^2}\left(\dfrac{\mathrm{d}^2y}{\mathrm{d}t^2}-\dfrac{\mathrm{d}y}{\mathrm{d}t}\right)$。`
        ]}
      ]
    }
  ]
};
