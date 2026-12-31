/* 高等数学第5章 习题5-5 反常积分的审敛法。（5题）。 */
export default {
  id: 'ch5-5',
  name: '习题5-5 反常积分的审敛法',
  questions: [
    {
      id: 'ch5-5-q1',
      point: ['第5章 定积分', '反常积分'],
      type: 'calc',
      score: 10,
      q: String.raw`判定下列反常积分的收敛性：
(1)$\displaystyle\int_0^{+\infty}\frac{x^2}{x^4+x^2+1}\mathrm{d}x$；　（2）$\displaystyle\int_1^{+\infty}\frac{\mathrm{d}x}{x\sqrt[3]{x^2+1}}$；
(3)$\displaystyle\int_1^{+\infty}\sin\frac{1}{x^2}\mathrm{d}x$；　（4）$\displaystyle\int_0^{+\infty}\frac{\mathrm{d}x}{1+x|\sin x|}$；
(5)$\displaystyle\int_1^{+\infty}\frac{x\arctan x}{1+x^3}\mathrm{d}x$；　（6）$\displaystyle\int_1^2\frac{\mathrm{d}x}{(\ln x)^3}$；
(7)$\displaystyle\int_0^1\frac{x^4}{\sqrt{1-x^4}}\mathrm{d}x$；　（8）$\displaystyle\int_1^2\frac{\mathrm{d}x}{\sqrt[3]{x^2-3x+2}}$.`,
      ans: String.raw`在无穷远，$x^{-p}$可积要求$p>1$。靠近有限端点$a$时，$|x-a|^{-p}$可积要求$p<1$。
(1)在$0$附近连续，在无穷远与$x^{-2}$等价，收敛。
(2)$\sqrt[3]{x^2+1}\sim x^{2/3}$，连同前面的$x$给出$x^{-5/3}$，收敛。
(3)$1/x^2\to0$，所以$\sin(1/x^2)\sim1/x^2$，收敛。
(4)$|\sin x|\le1$使$\frac1{1+x|\sin x|}\ge\frac1{1+x}$。较小的函数积分已经发散，原积分发散。
(5)$\arctan x\to\pi/2$，分子还有因子$x$，整体与$\pi/(2x^2)$等价，收敛。
(6)当$x\to1^+$时，$\ln x\sim x-1$，被积函数与$(x-1)^{-3}$等价，发散。
(7)$1-x^4=(1-x)(1+x+x^2+x^3)$，故在$1$附近与$\frac1{2\sqrt{1-x}}$等价，收敛。
(8)两端都要查。取绝对值得$[(x-1)(2-x)]^{-1/3}$，在$1$和$2$附近分别与$(x-1)^{-1/3}$和$(2-x)^{-1/3}$等价，两端都可积，绝对收敛。`,
      exp: String.raw`先确定在哪儿出问题，再找同阶的幂函数。无穷远和有限端点对幂次的要求正好相反。第(4)问不必追着振荡的正弦求极限。`,
      rubric: [
        {text: String.raw`无穷远处的等价估计(1)至(3)`, score: 3},
        {text: String.raw`振荡函数下界和反正切极限(4)(5)`, score: 2},
        {text: String.raw`有限端点的同阶幂(6)(7)`, score: 2},
        {text: String.raw`分别检查两端并判断绝对收敛(8)`, score: 3}
      ]
    },
    {
      id: 'ch5-5-q2',
      point: ['第5章 定积分', '反常积分'],
      type: 'calc',
      score: 8,
      q: String.raw`设反常积分 $\displaystyle\int_1^{+\infty}f^2(x)\mathrm{d}x$ 收敛，证明反常积分 $\displaystyle\int_1^{+\infty}\frac{f(x)}{x}\mathrm{d}x$ 绝对收敛.`,
      ans: String.raw`因为 $\left|\dfrac{f(x)}{x}\right|\leqslant\dfrac{f^2(x)+\frac{1}{x^2}}{2}$，由于 $\displaystyle\int_1^{+\infty}f^2(x)\mathrm{d}x$ 收敛，$\displaystyle\int_1^{+\infty}\frac{1}{x^2}\mathrm{d}x$ 也收敛，因此
$\displaystyle\int_1^{+\infty}\left|\frac{f(x)}{x}\right|\mathrm{d}x$ 收敛，即 $\displaystyle\int_1^{+\infty}\frac{f(x)}{x}\mathrm{d}x$ 绝对收敛.`,
      exp: String.raw`已知$f^2$可积，而$1/x$的平方也可积。把$\lvert f(x)\rvert$和$1/x$看成两个数，试着用平方和控制它们的积。`,
      rubric: [
        {text: String.raw`用平方和控制绝对值`, score: 4},
        {text: String.raw`判断两个平方项均可积`, score: 2},
        {text: String.raw`比较得绝对收敛`, score: 2}
      ]
    },
    {
      id: 'ch5-5-q3',
      point: ['第5章 定积分', '反常积分'],
      type: 'calc',
      score: 10,
      q: String.raw`用 $\Gamma$ 函数表示下列积分，并指出这些积分的收敛范围：
(1)$\displaystyle\int_0^{+\infty}\mathrm{e}^{-x^n}\mathrm{d}x\ (n>0)$；　（2）$\displaystyle\int_0^1\left(\ln\frac{1}{x}\right)^p\mathrm{d}x$；
(3)$\displaystyle\int_0^{+\infty}x^m\mathrm{e}^{-x^n}\mathrm{d}x\ (n\ne0)$.`,
      ans: String.raw`(1) 令 $u=x^n$，即 $x=u^{\frac{1}{n}}$，
$$\int_0^{+\infty}\mathrm{e}^{-x^n}\mathrm{d}x=\frac{1}{n}\int_0^{+\infty}\mathrm{e}^{-u}u^{\frac{1}{n}-1}\mathrm{d}u=\frac{1}{n}\Gamma\left(\frac{1}{n}\right),$$
在 $n>0$ 时都收敛.
(2) 令 $u=\ln\dfrac{1}{x}$，即 $x=\mathrm{e}^{-u}$，
$$\int_0^1\left(\ln\frac{1}{x}\right)^p\mathrm{d}x=\int_{+\infty}^0-u^p\mathrm{e}^{-u}\mathrm{d}u=\int_0^{+\infty}u^p\mathrm{e}^{-u}\mathrm{d}u=\Gamma(p+1),$$
当 $p>-1$ 时收敛.
(3) 令 $u=x^n$，即 $x=u^{\frac{1}{n}}$.
当 $n>0$ 时，$\displaystyle\int_0^{+\infty}x^m\mathrm{e}^{-x^n}\mathrm{d}x=\int_0^{+\infty}\frac{1}{n}u^{\frac{m+1}{n}-1}\mathrm{e}^{-u}\mathrm{d}u=\frac{1}{n}\Gamma\left(\frac{m+1}{n}\right)$，
当 $n<0$ 时，$\displaystyle\int_0^{+\infty}x^m\mathrm{e}^{-x^n}\mathrm{d}x=\int_{+\infty}^0\frac{1}{n}u^{\frac{m+1}{n}-1}\mathrm{e}^{-u}\mathrm{d}u=-\frac{1}{n}\Gamma\left(\frac{m+1}{n}\right)$，
故 $\displaystyle\int_0^{+\infty}x^m\mathrm{e}^{-x^n}\mathrm{d}x=\frac{1}{|n|}\Gamma\left(\frac{m+1}{n}\right)$，当 $\dfrac{m+1}{n}>0$ 时收敛.`,
      exp: String.raw`目标是凑出$e^{-u}u^{s-1}$。先按指数选$u$，再把微分贡献的幂次算进去。第(3)问先想$n<0$时哪个端点对应无穷大。`,
      rubric: [
        {text: String.raw`幂代换读出参数与系数`, score: 3},
        {text: String.raw`对数代换并确定下端可积范围`, score: 3},
        {text: String.raw`正负幂的积分方向和收敛条件`, score: 4}
      ]
    },
    {
      id: 'ch5-5-q4',
      point: ['第5章 定积分', '反常积分'],
      type: 'calc',
      score: 8,
      q: String.raw`证明 $\Gamma\left(\dfrac{2k+1}{2}\right)=\dfrac{1\cdot3\cdot5\cdot\cdots\cdot(2k-1)\sqrt{\pi}}{2^k}$，其中 $k\in\mathbf{N}_+$.`,
      ans: String.raw`用$\Gamma(s+1)=s\Gamma(s)$逐次降阶，$k$次后得到$\Gamma(k+\tfrac12)=\left(\prod_{j=1}^k\frac{2j-1}{2}\right)\Gamma(\tfrac12)$。代入$\Gamma(\tfrac12)=\sqrt\pi$，分母有$k$个$2$，故结果为$\frac{(2k-1)!!}{2^k}\sqrt\pi$。`,
      exp: String.raw`$\Gamma$函数的参数每降$1$就能提出一个因子。从$k+1/2$倒着数到$1/2$，一共需要几步？`,
      rubric: [
        {text: String.raw`递推至半整数初值`, score: 3},
        {text: String.raw`整理奇数连乘与分母`, score: 3},
        {text: String.raw`代入半整数初值`, score: 2}
      ]
    },
    {
      id: 'ch5-5-q5',
      point: ['第5章 定积分', '反常积分'],
      type: 'calc',
      score: 10,
      q: String.raw`证明以下各式（其中 $n\in\mathbf{N}_+$）：
(1)$2\cdot4\cdot6\cdot\cdots\cdot2n=2^n\Gamma(n+1)$；　（2）$1\cdot3\cdot5\cdot\cdots\cdot(2n-1)=\dfrac{\Gamma(2n)}{2^{n-1}\Gamma(n)}$；
(3)$\sqrt{\pi}\Gamma(2n)=2^{2n-1}\Gamma(n)\Gamma\left(n+\dfrac{1}{2}\right)$（勒让德(Legendre)倍量公式）.`,
      ans: String.raw`(1)每个偶数提出一个$2$，得到$2^nn!=2^n\Gamma(n+1)$。
(2)$(2n-1)!$里只有$n-1$个偶数，除去它们，奇数积为$(2n-1)!!=\frac{(2n-1)!}{2^{n-1}(n-1)!}=\frac{\Gamma(2n)}{2^{n-1}\Gamma(n)}$。
(3)由半整数递推，$\Gamma(n+\tfrac12)=\frac{(2n-1)!!}{2^n}\sqrt\pi$。代入第(2)问，得$\Gamma(n+\tfrac12)=\frac{\Gamma(2n)\sqrt\pi}{2^{2n-1}\Gamma(n)}$，移项即得所证等式。`,
      exp: String.raw`把$(2n-1)!$拆成奇数积和偶数积。第(3)问把第(2)问的奇数积再用上一题的半整数公式表示。`,
      rubric: [
        {text: String.raw`从偶数积提出公因子`, score: 3},
        {text: String.raw`用阶乘除去偶数积`, score: 3},
        {text: String.raw`代入半整数公式整理倍量关系`, score: 4}
      ]
    }
  ]
};
