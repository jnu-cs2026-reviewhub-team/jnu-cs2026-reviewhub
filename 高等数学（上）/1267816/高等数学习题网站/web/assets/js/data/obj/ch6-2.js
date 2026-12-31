/* 模拟考试客观题版本：由课后习题就地改造，独立id，src指向原题。 */
export default {
  id: 'o-ch6-2',
  name: '习题6-3 定积分在物理学上的应用',
  questions: [
    {
      id: 'o-ch6-2-q1',
      src: 'ch6-2-q1',
      point: ['第6章 定积分的应用', '定积分的物理应用'],
      type: 'choice',
      score: 2,
      q: String.raw`弹簧拉力$F=ks$，其中$F$用牛顿、$s$用厘米计。从原长伸长$6\,\mathrm{cm}$所做的功为（　）$\mathrm J$。`,
      opts: [String.raw`$0.36k$`, String.raw`$18k$`, String.raw`$0.0018k$`, String.raw`$0.18k$`],
      ans: 'D',
      exp: String.raw`力从$0$匀增到$6k$牛，平均为$3k$牛，乘位移$0.06$米得到$0.18k$焦。直接算$\int_0^6ks\,ds=18k$时，位移还是厘米，结果需除以$100$。若把$s$换成米再代入原来的$k$，就改变了比例常数的含义。`,
      rubric: []
    },
    {
      id: 'o-ch6-2-q3-s1',
      src: 'ch6-2-q3',
      point: ['第6章 定积分的应用', '定积分的物理应用'],
      type: 'fill',
      auto: false,
      score: 5,
      q: String.raw`证明：把质量为 $m$ 的物体从地球表面升高到 $h$ 处所作的功是
$$W=\frac{mgRh}{R+h},$$
其中 $g$ 是重力加速度，$R$ 是地球的半径
______`,
      ans: String.raw`由$GMm/R^2=mg$得$GMm=mgR^2$，故$W=\int_R^{R+h}\frac{mgR^2}{r^2}\,dr=mgR^2(\frac1R-\frac1{R+h})=\frac{mgRh}{R+h}$。`,
      exp: String.raw`这里的$g$是地面重力加速度。引力随离地心距离的平方反比衰减，所以不能一路用恒力$mg$。若改用离地高度$x$，积分限可写成$0,h$，分母要同步换成$(R+x)^2$。`,
      rubric: []
    },
    {
      id: 'o-ch6-2-q3-s2',
      src: 'ch6-2-q3',
      point: ['第6章 定积分的应用', '定积分的物理应用'],
      type: 'fill',
      auto: false,
      score: 5,
      q: String.raw`一颗人造地球卫星的质量为 $173\ \mathrm{kg}$，在高于地面 $630\ \mathrm{km}$ 处进入轨道. 问把这颗卫星从地面送到 $630\ \mathrm{km}$ 的高空处，克服地球引力要作多少功？已知 $g=9.8\ \mathrm{m/s^2}$，地球半径 $R=6\,370\ \mathrm{km}$.
______`,
      ans: String.raw`约$9.72\times10^8\,\mathrm J$。`,
      exp: String.raw`离地高度为$x$时，引力为$mgR^2/(R+x)^2$，从$0$积到$h$得到$mgh\,R/(R+h)$。比例$6370/(6370+630)=0.91$，故功为$173\times9.8\times630000\times0.91$焦。比例能用千米相除，单独的高度要换成米。`,
      rubric: []
    }
  ]
};
