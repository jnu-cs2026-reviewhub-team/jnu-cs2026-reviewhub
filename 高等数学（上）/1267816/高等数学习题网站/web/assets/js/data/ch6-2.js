/* 高等数学第6章 习题6-3 定积分在物理学上的应用。（12题）。 */
export default {
  id: 'ch6-2',
  name: '习题6-3 定积分在物理学上的应用',
  questions: [
    {
      id: 'ch6-2-q1',
      point: ['第6章 定积分的应用', '定积分的物理应用'],
      type: 'calc',
      score: 8,
      q: String.raw`由实验知道，弹簧在拉伸过程中，需要的力 $F$（单位：$\mathrm{N}$）与伸长量 $s$（单位：$\mathrm{cm}$）成正比，即
$$F=ks$$
（$k$ 是比例常数）. 如果把弹簧由原长拉伸 $6\ \mathrm{cm}$，计算所作的功.`,
      ans: String.raw`$s$以厘米计，末端力为$6k$牛，平均力为$3k$牛。于是$W=\int_0^6ks\,ds=18k\,\mathrm{N\,cm}=0.18k\,\mathrm J$。直接用$6k$乘整段位移，会把力一直当成末端值。`,
      exp: String.raw`力随伸长量从零线性增大。先算力和伸长量图像下的三角形面积，最后看长度单位。`,
      rubric: [
        {text: String.raw`用变力积分或平均力`, score: 3},
        {text: String.raw`算出三角形面积`, score: 3},
        {text: String.raw`厘米换成米`, score: 2}
      ]
    },
    {
      id: 'ch6-2-q2',
      point: ['第6章 定积分的应用', '定积分的物理应用'],
      type: 'calc',
      score: 8,
      q: String.raw`直径为 $20\ \mathrm{cm}$、高为 $80\ \mathrm{cm}$ 的圆筒内充满压强为 $10\ \mathrm{N/cm^2}$ 的蒸汽. 设温度保持不变，要使蒸汽体积缩小一半，问需要作多少功？`,
      ans: String.raw`初始体积$V_0=\pi(0.1)^2(0.8)=0.008\pi\,\mathrm{m^3}$，初压$p_0=10^5\,\mathrm{Pa}$。由等温关系$pV=p_0V_0=800\pi$，压缩到一半所做的功为$W=-\int_{V_0}^{V_0/2}\frac{800\pi}V\,dV=800\pi\ln2\approx1742\,\mathrm J$。负号来自压缩时$dV<0$。`,
      exp: String.raw`温度不变时，压强和体积的乘积不变。选体积作变量，压缩时体积减小，外力做正功。`,
      rubric: [
        {text: String.raw`统一直径和压强单位`, score: 3},
        {text: String.raw`用等温关系表示变压强`, score: 2},
        {text: String.raw`确定压缩方向并积分`, score: 3}
      ]
    },
    {
      id: 'ch6-2-q3',
      point: ['第6章 定积分的应用', '定积分的物理应用'],
      type: 'calc',
      score: 10,
      q: String.raw`(1)证明：把质量为 $m$ 的物体从地球表面升高到 $h$ 处所作的功是
$$W=\frac{mgRh}{R+h},$$
其中 $g$ 是重力加速度，$R$ 是地球的半径；
(2)一颗人造地球卫星的质量为 $173\ \mathrm{kg}$，在高于地面 $630\ \mathrm{km}$ 处进入轨道. 问把这颗卫星从地面送到 $630\ \mathrm{km}$ 的高空处，克服地球引力要作多少功？已知 $g=9.8\ \mathrm{m/s^2}$，地球半径 $R=6\,370\ \mathrm{km}$.`,
      ans: String.raw`(1)记地球质量为$M$。地表有$GMm/R^2=mg$，所以距离地心$r$时引力为$mgR^2/r^2$。故$W=mgR^2\int_R^{R+h}r^{-2}\,dr=mgR^2(1/R-1/(R+h))=mgRh/(R+h)$。
(2)写成$W=mgh\,R/(R+h)$。高度用米，比例里的长度可以同用千米。代入得$173\times9.8\times630000\times6370/7000\approx9.72\times10^8\,\mathrm J$。比例小于$1$，符合升高后引力减小的事实。`,
      exp: String.raw`用距地心的距离作变量。地表引力等于$mg$，可以据此消掉地球质量，再把积分上下限都改成距地心的距离。`,
      rubric: [
        {text: String.raw`地表数据确定引力常数项`, score: 3},
        {text: String.raw`按距地心距离积分`, score: 3},
        {text: String.raw`高度换算`, score: 2},
        {text: String.raw`求数值和单位`, score: 2}
      ]
    },
    {
      id: 'ch6-2-q4',
      point: ['第6章 定积分的应用', '定积分的物理应用'],
      type: 'calc',
      score: 8,
      q: String.raw`一物体按规律 $x=ct^3$ 做直线运动，介质的阻力与速度的平方成正比. 计算物体由 $x=0$ 移至 $x=a$ 时，克服介质阻力所作的功.`,
      ans: String.raw`速度为 $v=\dfrac{\mathrm{d}x}{\mathrm{d}t}=3ct^2$，阻力为 $R=kv^2=9kc^2t^4$，由此得到
$$\mathrm{d}W=R\mathrm{d}x=27kc^3t^6\mathrm{d}t.$$
设当 $t=T$ 时，$x=a$，得 $T=\left(\dfrac ac\right)^{\frac13}$，故
$$W=\int_0^T27kc^3t^6\mathrm{d}t=\frac{27kc^3}{7}T^7=\frac{27}{7}kc^{\frac23}a^{\frac73}.$$`,
      exp: String.raw`先从位移求速度。若想直接对时间积分，功的微元里还有一个$dx$要换成$v\,dt$。`,
      rubric: [
        {text: String.raw`由速度写阻力`, score: 3},
        {text: String.raw`将位移微元和上限换成时间变量`, score: 3},
        {text: String.raw`积分后用位移表示功`, score: 2}
      ]
    },
    {
      id: 'ch6-2-q5',
      point: ['第6章 定积分的应用', '定积分的物理应用'],
      type: 'calc',
      score: 8,
      q: String.raw`用铁锤将一铁钉击入木板，设木板对铁钉的阻力与铁钉击入木板的深度成正比，在击第一次时，将铁钉击入木板 $1\ \mathrm{cm}$. 如果铁锤每次锤击铁钉所作的功相等，问锤击第二次时，铁钉又击入木板多少？`,
      ans: String.raw`以厘米为长度单位，阻力为$kh$。入木深度为$h$时，总功$W(h)=\int_0^hku\,du=kh^2/2$。两次做功相同，故$W(h)=2W(1)$，得$h=\sqrt2$。减去第一次已有的$1$厘米，第二次又进入$(\sqrt2-1)\,\mathrm{cm}$。`,
      exp: String.raw`从开始到深度$h$的总功随$h^2$变化。两锤之后总功翻倍，问的是第二次又进去多深。`,
      rubric: [
        {text: String.raw`写总功随深度的关系`, score: 3},
        {text: String.raw`由两次等功求总深度`, score: 3},
        {text: String.raw`求第二次增量`, score: 2}
      ]
    },
    {
      id: 'ch6-2-q6',
      point: ['第6章 定积分的应用', '定积分的物理应用'],
      type: 'calc',
      score: 8,
      q: String.raw`设一圆锥形贮水池，深 $15\ \mathrm{m}$，口径 $20\ \mathrm{m}$，盛满水，今以泵将水吸尽，问要作多少功？`,
      ans: String.raw`设水层离锥尖$h$米，半径$r=10h/15=2h/3$，需要上升$15-h$米。厚$dh$的水重$\rho g\pi r^2\,dh$，故$W=\frac49\pi\rho g\int_0^{15}h^2(15-h)\,dh=1875\pi\rho g$。取$\rho=1000\,\mathrm{kg/m^3},g=9.8\,\mathrm{m/s^2}$，得$W\approx5.77\times10^7\,\mathrm J$。`,
      exp: String.raw`从锥尖向上量高度。越靠近池口，水层面积越大，提升距离却越短。用相似三角形把两者都写成同一个变量的函数。`,
      rubric: [
        {text: String.raw`由相似关系确定水层半径`, score: 3},
        {text: String.raw`写出水层重量与提升距离`, score: 2},
        {text: String.raw`积分和单位`, score: 3}
      ]
    },
    {
      id: 'ch6-2-q7',
      point: ['第6章 定积分的应用', '定积分的物理应用'],
      type: 'calc',
      score: 6,
      q: String.raw`有一闸门，它的形状和尺寸如图6-32所示，水面超过门顶 $2\ \mathrm{m}$. 求闸门上所受的水压力.`,
      ans: String.raw`以水面为零点，深度$h$从$2$到$5$米，每条水平条面积为$2\,dh$。压强$p=1000gh$，故$F=2000g\int_2^5h\,dh=21000g\,\mathrm N=205.8\,\mathrm{kN}$，取$g=9.8\,\mathrm{m/s^2}$。`,
      exp: String.raw`压强取决于到水面的距离。门顶已经有水压，门底深度还要加上门高。`,
      fig: 'assets/img/fig6-32.png',
      rubric: [
        {text: String.raw`取门顶和门底的水深`, score: 2},
        {text: String.raw`条带压强乘面积`, score: 2},
        {text: String.raw`压力与单位`, score: 2}
      ]
    },
    {
      id: 'ch6-2-q8',
      point: ['第6章 定积分的应用', '定积分的物理应用'],
      type: 'calc',
      score: 6,
      q: String.raw`洒水车上的水箱是一个横放的椭圆柱体，尺寸如图6-33所示. 当水箱装满水时，计算水箱的一个端面所受的压力.`,
      ans: String.raw`端面半轴长为$1$米和$0.75$米，面积$S=0.75\pi\,\mathrm{m^2}$。取距中心水平线$y$的上下两条等面积带，水深为$0.75-y$和$0.75+y$，平均为$0.75$米。因压强与水深成正比，总压力$F=1000g(0.75)(0.75\pi)\approx17.3\,\mathrm{kN}$。水箱长$4$米不影响同一深度处的端面压强。`,
      exp: String.raw`只看椭圆形端面。将中心线上下等距的两条水平带配对，它们面积相等，平均压强对应哪一个深度？`,
      fig: 'assets/img/fig6-33.png',
      rubric: [
        {text: String.raw`读出端面两根半轴`, score: 2},
        {text: String.raw`按对称性求平均压强或列等价积分`, score: 2},
        {text: String.raw`求压力`, score: 2}
      ]
    },
    {
      id: 'ch6-2-q9',
      point: ['第6章 定积分的应用', '定积分的物理应用'],
      type: 'calc',
      score: 8,
      q: String.raw`有一等腰梯形闸门，它的两条底边各长 $10\ \mathrm{m}$ 和 $6\ \mathrm{m}$，高为 $20\ \mathrm{m}$. 较长的底边与水面相齐. 计算闸门的一侧所受的水压力.`,
      ans: String.raw`$h=0$时宽$10$，$h=20$时宽$6$，所以$w(h)=10-h/5$。在深度$h$，水平条所受压力为$1000gh(10-h/5)\,dh$。因此$F=1000g[5h^2-h^3/15]_0^{20}=1000g\frac{4400}{3}\,\mathrm N\approx1.4373\times10^7\,\mathrm N$。`,
      exp: String.raw`设从水面向下的深度为$h$。闸门宽度从$10$米线性减到$6$米，先写出宽度对水深的函数。`,
      rubric: [
        {text: String.raw`插值得到水深与宽度关系`, score: 3},
        {text: String.raw`积分累加条带压力`, score: 3},
        {text: String.raw`计算总力`, score: 2}
      ]
    },
    {
      id: 'ch6-2-q10',
      point: ['第6章 定积分的应用', '定积分的物理应用'],
      type: 'calc',
      score: 8,
      q: String.raw`一底为 $8\ \mathrm{cm}$、高为 $6\ \mathrm{cm}$ 的等腰三角形片，铅直地沉没在水中，顶在上，底在下且与水面平行，而顶离水面 $3\ \mathrm{cm}$，试求它每面所受的压力.`,
      ans: String.raw`设水平条距顶点$x$米，$0\le x\le0.06$。由相似三角形，条宽$0.08x/0.06=4x/3$，水深为$0.03+x$。每面受力$F=1000g\int_0^{0.06}(0.03+x)\frac{4x}3\,dx=0.168g\,\mathrm N\approx1.65\,\mathrm N$。也可用形心水深$0.03+\frac23(0.06)=0.07$米乘水的重度和三角形面积核对。`,
      exp: String.raw`从三角形顶点往下量$x$，截线宽度与$x$成正比，压强用的水深却要从水面算。先把三处厘米都换成米。`,
      rubric: [
        {text: String.raw`统一长度单位`, score: 2},
        {text: String.raw`用相似关系确定条宽`, score: 2},
        {text: String.raw`用顶点深度加条带位置求压强`, score: 2},
        {text: String.raw`算出单面受力`, score: 2}
      ]
    },
    {
      id: 'ch6-2-q11',
      point: ['第6章 定积分的应用', '定积分的物理应用'],
      type: 'calc',
      score: 8,
      q: String.raw`设有一长度为 $l$、线密度为 $\mu$ 的均匀细直棒，在与棒的一端垂直距离为 $a$ 单位处有一质量为 $m$ 的质点 $M$，试求这细棒对质点 $M$ 的引力.`,
      ans: String.raw`设棒占$y$轴上的$[0,l]$，$M=(a,0)$。棒上$(0,y)$附近一段质量$\mu\,dy$，相对$M$的向量为$(-a,y)$，距离$r=\sqrt{a^2+y^2}$。引力大小为$Gm\mu\,dy/r^2$，乘单位方向向量后得$d\boldsymbol F=Gm\mu(-a,y)\,dy/r^3$。
水平分量$F_x=-Gm\mu[\frac{y}{a\sqrt{a^2+y^2}}]_0^l=-\frac{Gm\mu l}{a\sqrt{a^2+l^2}}$。竖直分量$F_y=Gm\mu[-\frac1{\sqrt{a^2+y^2}}]_0^l=Gm\mu(\frac1a-\frac1{\sqrt{a^2+l^2}})$。合力为$(F_x,F_y)$，指向左上方。`,
      exp: String.raw`直棒各段到质点的方向不同，不能把引力大小直接相加。让棒的一端在原点，棒沿纵轴放，质点放在横轴上，分别求两个方向的分量。`,
      rubric: [
        {text: String.raw`位置、距离和质量元`, score: 2},
        {text: String.raw`用单位向量分解引力`, score: 2},
        {text: String.raw`水平方向积分`, score: 2},
        {text: String.raw`竖直方向积分`, score: 2}
      ]
    },
    {
      id: 'ch6-2-q12',
      point: ['第6章 定积分的应用', '定积分的物理应用'],
      type: 'calc',
      score: 8,
      q: String.raw`设有一半径为 $R$、中心角为 $\varphi$ 的圆弧形细棒，其线密度为常数 $\mu$. 在圆心处有一质量为 $m$ 的质点 $M$. 试求这细棒对质点 $M$ 的引力.`,
      ans: String.raw`以从圆心指向弧中点的方向为$x$轴，角度范围为$[-\varphi/2,\varphi/2]$。小段质量$\mu R\,d\theta$，引力大小$Gm\mu\,d\theta/R$。关于$x$轴对称的两段抵消了纵向分量，留下$F_x=\frac{Gm\mu}R\int_{-\varphi/2}^{\varphi/2}\cos\theta\,d\theta=\frac{2Gm\mu}R\sin(\varphi/2)$。合力沿对称轴指向弧中点，整圆时合力为零。`,
      exp: String.raw`用圆弧中点和圆心的连线作对称轴。成对的弧段在哪个方向上会抵消？用圆心角表示弧长微元。`,
      rubric: [
        {text: String.raw`角度范围与弧段质量`, score: 2},
        {text: String.raw`对称抵消和余弦投影`, score: 3},
        {text: String.raw`积分并给出方向`, score: 3}
      ]
    }
  ]
};
