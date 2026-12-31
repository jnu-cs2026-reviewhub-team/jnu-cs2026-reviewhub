/* 高等数学第5章 习题5-4 反常积分。（4题）。 */
export default {
  id: 'ch5-4',
  name: '习题5-4 反常积分',
  questions: [
    {
      id: 'ch5-4-q1',
      point: ['第5章 定积分', '反常积分'],
      type: 'calc',
      score: 10,
      q: String.raw`判定下列各反常积分的收敛性，如果收敛，计算反常积分的值：
(1)$\displaystyle\int_1^{+\infty}\frac{\mathrm{d}x}{x^4}$；　（2）$\displaystyle\int_1^{+\infty}\frac{\mathrm{d}x}{\sqrt{x}}$；
(3)$\displaystyle\int_0^{+\infty}\mathrm{e}^{-ax}\mathrm{d}x\ (a>0)$；　（4）$\displaystyle\int_0^{+\infty}\frac{\mathrm{d}x}{(1+x)(1+x^2)}$；
(5)$\displaystyle\int_0^{+\infty}\mathrm{e}^{-pt}\sin\omega t\mathrm{d}t\ (p>0,\omega>0)$；　（6）$\displaystyle\int_{-\infty}^{+\infty}\frac{\mathrm{d}x}{x^2+2x+2}$；
(7)$\displaystyle\int_0^1\frac{x\mathrm{d}x}{\sqrt{1-x^2}}$；　（8）$\displaystyle\int_0^2\frac{\mathrm{d}x}{(1-x)^2}$；
(9)$\displaystyle\int_1^2\frac{x\mathrm{d}x}{\sqrt{x-1}}$；　（10）$\displaystyle\int_1^{\mathrm{e}}\frac{\mathrm{d}x}{x\sqrt{1-(\ln x)^2}}$.`,
      ans: String.raw`(1)$[-1/(3x^3)]_1^R\to1/3$，收敛。
(2)$[2\sqrt x]_1^R=2\sqrt R-2\to+\infty$，发散。
(3)$a>0$使$e^{-aR}\to0$，故积分收敛到$[-e^{-ax}/a]_0^{+\infty}=1/a$。
(4)拆成$\frac12(\frac1{1+x}+\frac{1-x}{1+x^2})$，积分为$[\frac14\ln\frac{(1+x)^2}{1+x^2}+\frac12\arctan x]_0^R$。比值趋于$1$，对数项趋于$0$，故收敛到$\pi/4$。分开取两个对数的极限会出现$\infty-\infty$。
(5)绝对值不超过$e^{-pt}$，所以收敛。分部积分两次，或对下式求导验证，得$[-e^{-pt}\frac{p\sin\omega t+\omega\cos\omega t}{p^2+\omega^2}]_0^{+\infty}=\frac{\omega}{p^2+\omega^2}$。
(6)分母为$(x+1)^2+1$。以$-1$为界，原函数$\arctan(x+1)$在左右两端分别趋于$-\pi/2,\pi/2$，两段各得$\pi/2$，总和为$\pi$。
(7)$[-\sqrt{1-x^2}]_0^t\to1\ (t\to1^-)$，收敛。
(8)$x=1$在区间内部。仅看左边，$\int_0^t(1-x)^{-2}\,dx=\frac1{1-t}-1\to+\infty\ (t\to1^-)$，原积分已发散。
(9)令$u=\sqrt{x-1}$，$dx=2u\,du$消去奇性，得$2\int_0^1(1+u^2)\,du=8/3$，收敛。
(10)令$u=\ln x$，得$\int_0^1\frac{du}{\sqrt{1-u^2}}=[\arcsin u]_0^1=\pi/2$，收敛。`,
      exp: String.raw`先标出要取极限的位置。第(4)问把对数合并后再取极限，第(8)问检查区间内部，不能只看两端。`,
      rubric: [
        {text: String.raw`无穷远的幂与指数(1)至(3)`, score: 3},
        {text: String.raw`合并对数和指数衰减(4)(5)`, score: 2},
        {text: String.raw`双侧分别收敛(6)`, score: 1},
        {text: String.raw`区别端点与内部瑕点(7)(8)`, score: 2},
        {text: String.raw`换元消去根式(9)(10)`, score: 2}
      ]
    },
    {
      id: 'ch5-4-q2',
      point: ['第5章 定积分', '反常积分'],
      type: 'calc',
      score: 8,
      q: String.raw`当 $k$ 为何值时，反常积分 $\displaystyle\int_2^{+\infty}\frac{\mathrm{d}x}{x(\ln x)^k}$ 收敛？当 $k$ 为何值时，这反常积分发散？又当 $k$ 为何值时，这反常积分取得最小值？`,
      ans: String.raw`令$u=\ln x$，原积分变为$\int_{\ln2}^\infty u^{-k}\,du$。$k=1$时原函数为$\ln u$，$k<1$时原函数为$u^{1-k}/(1-k)$，两者在无穷远都发散。
$k>1$时收敛，值为$I(k)=(\ln2)^{1-k}/(k-1)$。取对数后求导得$(\ln I)'=-\ln(\ln2)-1/(k-1)$。因$0<\ln2<1$，这个导数从负变正，唯一零点$k=1-1/\ln(\ln2)$给出最小值。`,
      exp: String.raw`分母的$x$和$dx$能凑成$d(\ln x)$。算出积分关于$k$的表达式后，它恒正，对它的对数求导更省事。`,
      rubric: [
        {text: String.raw`换元判收敛并处理临界值`, score: 3},
        {text: String.raw`求出积分随参数的表达式`, score: 2},
        {text: String.raw`求驻点并判断两侧增减`, score: 3}
      ]
    },
    {
      id: 'ch5-4-q3',
      point: ['第5章 定积分', '反常积分'],
      type: 'calc',
      score: 8,
      q: String.raw`利用递推公式计算反常积分 $I_n=\displaystyle\int_0^{+\infty}x^n\mathrm{e}^{-x}\mathrm{d}x\ (n\in\mathbf{N})$.`,
      ans: String.raw`$I_0=[-e^{-x}]_0^\infty=1$。当$n\ge1$时，分部积分得$I_n=[-x^ne^{-x}]_0^\infty+nI_{n-1}$。下端$x^n=0$，上端$x^n/e^x\to0$（连续用$n$次洛必达法则即可）。因此$I_n=nI_{n-1}=n!$。`,
      exp: String.raw`从$n=0$算起。对$x^n$求导恰好降低一次幂，对指数积分又能保留原来的形状。`,
      rubric: [
        {text: String.raw`确定初值`, score: 2},
        {text: String.raw`说明边界项消失`, score: 3},
        {text: String.raw`递推得到阶乘`, score: 3}
      ]
    },
    {
      id: 'ch5-4-q4',
      point: ['第5章 定积分', '反常积分'],
      type: 'calc',
      score: 6,
      q: String.raw`计算反常积分 $\displaystyle\int_0^1\ln x\mathrm{d}x$.`,
      ans: String.raw`$\int_t^1\ln x\,dx=[x\ln x-x]_t^1=-1-t\ln t+t$。当$t\to0^+$，用洛必达法则得$\lim\frac{\ln t}{1/t}=\lim(-t)=0$，故原积分为$-1$。`,
      exp: String.raw`先把下限换成$t>0$。分部积分后要取极限的是$t\ln t$，可以改写成商。`,
      rubric: [
        {text: String.raw`截断下限`, score: 2},
        {text: String.raw`分部积分`, score: 2},
        {text: String.raw`计算下端极限和积分值`, score: 2}
      ]
    }
  ]
};
