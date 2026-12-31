/* 模拟考试客观题版本：由课后习题就地改造，独立id，src指向原题。 */
export default {
  id: 'o-ch7-6',
  name: '习题7-6 高阶线性微分方程',
  questions: [
    {
      id: 'o-ch7-6-q1',
      src: 'ch7-6-q1',
      point: ['第7章 微分方程', '线性微分方程解的结构'],
      type: 'choice',
      score: 3,
      q: String.raw`下列函数组在其定义区间内线性相关的是（　）。`,
      opts: [String.raw`$x,\ 2x$`, String.raw`$\mathrm{e}^{-x},\ \mathrm{e}^{x}$`, String.raw`$\cos 2x,\ \sin 2x$`, String.raw`$x,\ x^2$`],
      ans: 'A',
      exp: String.raw`两个非零函数线性相关，等价于其中一个是另一个的固定倍数。$2x$始终等于$x$的两倍。其余三组在分母不为零处，后者与前者之比分别为$e^{2x},\tan2x,x$，都随$x$变化。`,
      rubric: []
    },
    {
      id: 'o-ch7-6-q4-s1',
      src: 'ch7-6-q4',
      point: ['第7章 微分方程', '线性微分方程解的结构'],
      type: 'fill',
      auto: false,
      score: 2,
      q: String.raw`验证：
$y=C_1\mathrm{e}^x+C_2\mathrm{e}^{2x}+\dfrac{1}{12}\mathrm{e}^{5x}$（$C_1,C_2$ 是任意常数）是方程 $y''-3y'+2y=\mathrm{e}^{5x}$ 的通解
______`,
      ans: String.raw`左边作用在$e^{rx}$上等于$(r-1)(r-2)e^{rx}$。$r=1,2$给两个独立齐次解，$r=5$给$12e^{5x}$，所以固定项乘$1/12$后恰好满足右端。`,
      exp: String.raw`把三个指数逐项展开会重复做相同的求导。换成一个参数$r$后，只需代三个数。两个不同的齐次指数还保证任意常数彼此独立。`,
      rubric: []
    },
    {
      id: 'o-ch7-6-q4-s2',
      src: 'ch7-6-q4',
      point: ['第7章 微分方程', '线性微分方程解的结构'],
      type: 'fill',
      auto: false,
      score: 2,
      q: String.raw`验证：
$y=C_1\cos 3x+C_2\sin 3x+\dfrac{1}{32}(4x\cos x+\sin x)$（$C_1,C_2$ 是任意常数）是方程 $y''+9y=x\cos x$ 的通解
______`,
      ans: String.raw`令$L[y]=y''+9y$，则$L[\cos3x]=L[\sin3x]=0$。又$L[4x\cos x+\sin x]=4(8x\cos x-2\sin x)+8\sin x=32x\cos x$，除以$32$即得右端。两齐次解独立。`,
      exp: String.raw`这道题里$\sin x$看似多余，实际是为了抵消$x\cos x$求两次导时产生的正弦项。漏掉乘积求导的交叉项就会看不到这种抵消。`,
      rubric: []
    },
    {
      id: 'o-ch7-6-q4-s3',
      src: 'ch7-6-q4',
      point: ['第7章 微分方程', '线性微分方程解的结构'],
      type: 'fill',
      auto: false,
      score: 2,
      q: String.raw`验证：
$y=C_1x^2+C_2x^2\ln x$（$C_1,C_2$ 是任意常数）是方程 $x^2y''-3xy'+4y=0$ 的通解
______`,
      ans: String.raw`取$t=\ln x$，$y=x^2u(t)$。有$xy'=x^2(2u+u')$和$x^2y''=x^2(2u+3u'+u'')$，代入只剩$u''=0$。因此$u=C_1+C_2t$，还原即为题给通解。`,
      exp: String.raw`两项共同含有$x^2$，除去后分别是常数和$\ln x$。把对数当新变量，就能将整个候选解化为一次函数。求导时每次对$\ln x$求导都带出$1/x$。`,
      rubric: []
    },
    {
      id: 'o-ch7-6-q4-s4',
      src: 'ch7-6-q4',
      point: ['第7章 微分方程', '线性微分方程解的结构'],
      type: 'fill',
      auto: false,
      score: 2,
      q: String.raw`验证：
$y=C_1x^5+\dfrac{C_2}{x}-\dfrac{x^2}{9}\ln x$（$C_1,C_2$ 是任意常数）是方程 $x^2y''-3xy'-5y=x^2\ln x$ 的通解
______`,
      ans: String.raw`令$t=\ln x,\ y=x^2u(t)$，则$x^2y''-3xy'-5y=x^2(u''-9u)$。$u''-9u=t$有通解$C_1e^{3t}+C_2e^{-3t}-t/9$，还原正好得到题中三项。`,
      exp: String.raw`右端$x^2\ln x$提示先提出$x^2$。变换后固定项是一次函数，二阶导数为零，要使$-9u$得到$t$，系数只能是$-1/9$。`,
      rubric: []
    },
    {
      id: 'o-ch7-6-q4-s5',
      src: 'ch7-6-q4',
      point: ['第7章 微分方程', '线性微分方程解的结构'],
      type: 'fill',
      auto: false,
      score: 2,
      q: String.raw`验证：
$y=\dfrac{1}{x}(C_1\mathrm{e}^x+C_2\mathrm{e}^{-x})+\dfrac{\mathrm{e}^x}{2}$（$C_1,C_2$ 是任意常数）是方程 $xy''+2y'-xy=\mathrm{e}^x$ 的通解
______`,
      ans: String.raw`令$u=xy$，则$u''-u=xy''+2y'-xy=e^x$。$e^x,e^{-x}$为独立齐次解，$u_p=xe^x/2$满足$u_p''-u_p=e^x$。两边除以$x$即得原式。`,
      exp: String.raw`如果直接对$e^x/x$连续求导，会遇到很多分母。看到$xy''+2y'$可以倒推$(xy)''$，同时消去候选解中的分母，验证就剩下常系数方程。`,
      rubric: []
    },
    {
      id: 'o-ch7-6-q4-s6',
      src: 'ch7-6-q4',
      point: ['第7章 微分方程', '线性微分方程解的结构'],
      type: 'fill',
      auto: false,
      score: 2,
      q: String.raw`验证：
$y=C_1\mathrm{e}^x+C_2\mathrm{e}^{-x}+C_3\cos x+C_4\sin x-x^2$（$C_1,C_2,C_3,C_4$ 是任意常数）是方程 $y^{(4)}-y=x^2$ 的通解.
______`,
      ans: String.raw`$r^4-1=(r-1)(r+1)(r^2+1)$给出四个独立齐次解$e^x,e^{-x},\cos x,\sin x$。$(-x^2)^{(4)}-(-x^2)=x^2$，所以加上特解$-x^2$得到全部解。`,
      exp: String.raw`检查最后一项时，四次求导已把二次式消掉，只有原方程左边的$-y$还在起作用。因此特解的符号要与右边相反。四阶方程还需要四个独立常数。`,
      rubric: []
    }
  ]
};
