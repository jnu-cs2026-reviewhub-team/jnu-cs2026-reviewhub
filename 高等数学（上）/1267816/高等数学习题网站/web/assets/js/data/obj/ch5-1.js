/* 模拟考试客观题版本：由课后习题就地改造，独立id，src指向原题。 */
export default {
  id: 'o-ch5-1',
  name: '习题5-1 定积分的概念与性质',
  questions: [
    {
      id: 'o-ch5-1-q9-s1',
      src: 'ch5-1-q9',
      point: ['第5章 定积分', '定积分概念与性质'],
      type: 'fill',
      score: 5,
      q: String.raw`已知$\int_a^b f(x)\,dx=3$，则$\int_a^b(-2)f(x)\,dx=$______。`,
      ans: String.raw`-6`,
      exp: String.raw`每个小区间的宽度不变，高度都乘了$-2$。积分和整体也乘$-2$，取极限后仍然如此，得到$(-2)\times3=-6$。`,
      rubric: []
    },
    {
      id: 'o-ch5-1-q9-s2',
      src: 'ch5-1-q9',
      point: ['第5章 定积分', '定积分概念与性质'],
      type: 'fill',
      score: 5,
      q: String.raw`$\int_a^b1\,dx=$______。`,
      ans: String.raw`$b-a$`,
      exp: String.raw`每一个小矩形的高都是1，面积和就是各段长度之和。相邻端点抵消后只剩$b-a$，换一种分法也不影响结果。`,
      rubric: []
    },
    {
      id: 'o-ch5-1-q12-s1',
      src: 'ch5-1-q12',
      point: ['第5章 定积分', '定积分概念与性质'],
      type: 'fill',
      auto: false,
      score: 3,
      q: String.raw`连续函数$f$在$[a,b]$上非负，$a<b$，且$f(x_0)>0$。由连续性，$x_0$附近一小段内可保证$f(x)>f(x_0)/2$。据此$\int_a^b f(x)\,dx$与0的大小关系是______。`,
      ans: String.raw`大于0`,
      exp: String.raw`在那段正长度的小区间上，曲线下面至少能放一个高为$f(x_0)/2$的正面积矩形。其余部分也非负，所以总积分严格为正。`,
      rubric: []
    },
    {
      id: 'o-ch5-1-q12-s2',
      src: 'ch5-1-q12',
      point: ['第5章 定积分', '定积分概念与性质'],
      type: 'fill',
      auto: true,
      score: 3,
      q: String.raw`设$a<b$，$f$在$[a,b]$上连续且非负，若$\int_a^b f(x)\,dx=0$，则在整个区间上$f(x)=$______。`,
      ans: String.raw`0`,
      exp: String.raw`假如某点取正值，连续性保证附近一段仍高于这个值的一半。其他地方没有负面积能抵消这段面积，会与总积分为0矛盾。`,
      rubric: []
    },
    {
      id: 'o-ch5-1-q12-s3',
      src: 'ch5-1-q12',
      point: ['第5章 定积分', '定积分概念与性质'],
      type: 'fill',
      auto: true,
      score: 3,
      q: String.raw`连续函数$f,g$在$[a,b]$上满足$f\le g$，$a<b$，且两者的积分相等。则在$[a,b]$上$g(x)-f(x)=$______。`,
      ans: String.raw`0`,
      exp: String.raw`令$h=g-f$。它连续、非负且积分为0，一旦某处大于0就会产生一段正面积。于是$h$只能处处为0。少了$f\le g$，相反方向的面积就可能抵消。`,
      rubric: []
    },
    {
      id: 'o-ch5-1-q13',
      src: 'ch5-1-q13',
      point: ['第5章 定积分', '定积分概念与性质'],
      type: 'choice',
      score: 3,
      q: String.raw`下列各对定积分中，前者小于后者的是（　）。`,
      opts: [String.raw`$\displaystyle\int_0^1 x^2\mathrm{d}x$ 与 $\displaystyle\int_0^1 x^3\mathrm{d}x$`, String.raw`$\displaystyle\int_1^2\ln x\mathrm{d}x$ 与 $\displaystyle\int_1^2(\ln x)^2\mathrm{d}x$`, String.raw`$\displaystyle\int_1^2 x^2\mathrm{d}x$ 与 $\displaystyle\int_1^2 x^3\mathrm{d}x$`, String.raw`以上都不对`],
      ans: 'C',
      exp: String.raw`只在区间$[1,2]$上比较幂函数时，内部有$x^3-x^2=x^2(x-1)>0$。在$[0,1]$上这个差为负。又因$0<\ln x<1$在$(1,2)$成立，对数平方比对数小。`,
      rubric: []
    }
  ]
};
