/* 高等数学第3章 习题3-2 洛必达法则。（4题）。 */
export default {
  id: 'ch3-2',
  name: '习题3-2 洛必达法则',
  questions: [
    {
      id: 'ch3-2-q1',
      point: ['第3章 微分中值定理与导数的应用', '洛必达法则与泰勒公式'],
      type: 'calc',
      score: 10,
      q: String.raw`用洛必达法则求下列极限：
(1) $\lim\limits_{x\to0}\dfrac{\ln(1+x)}{x}$；
(2) $\lim\limits_{x\to0}\dfrac{\mathrm{e}^x-\mathrm{e}^{-x}}{\sin x}$；
(3) $\lim\limits_{x\to0}\dfrac{\tan x-x}{x-\sin x}$；
(4) $\lim\limits_{x\to\pi}\dfrac{\sin 3x}{\tan 5x}$；
(5) $\lim\limits_{x\to\frac{\pi}{2}}\dfrac{\ln\sin x}{(\pi-2x)^2}$；
(6) $\lim\limits_{x\to a}\dfrac{x^m-a^m}{x^n-a^n}$（$a\neq0$）；
(7) $\lim\limits_{x\to0^+}\dfrac{\ln\tan 7x}{\ln\tan 2x}$；
(8) $\lim\limits_{x\to\frac{\pi}{2}}\dfrac{\tan x}{\tan 3x}$；
(9) $\lim\limits_{x\to+\infty}\dfrac{\ln\left(1+\frac{1}{x}\right)}{\operatorname{arccot} x}$；
(10) $\lim\limits_{x\to0}\dfrac{\ln(1+x^2)}{\sec x-\cos x}$；
(11) $\lim\limits_{x\to0}x\cot 2x$；
(12) $\lim\limits_{x\to0}x^2\mathrm{e}^{1/x^2}$；
(13) $\lim\limits_{x\to1}\left(\dfrac{2}{x^2-1}-\dfrac{1}{x-1}\right)$；
(14) $\lim\limits_{x\to\infty}\left(1+\dfrac{a}{x}\right)^x$；
(15) $\lim\limits_{x\to0^+}x^{\sin x}$；
(16) $\lim\limits_{x\to0^+}\left(\dfrac{1}{x}\right)^{\tan x}$.`,
      ans: String.raw`(1)分子分母都趋于0，分别求导得到$1/(1+x)\to1$。
(2)同为$0/0$，导数之比是$(e^x+e^{-x})/\cos x\to2$。注意第二个指数项求导后变成加号。
(3)求一次导数后得$\tan^2x/(1-\cos x)$。用$\sin^2x=(1-\cos x)(1+\cos x)$约掉零因子，得到$(1+\cos x)/\cos^2x\to2$。
(4)求导后是$3\cos3x/(5\sec^25x)$，代入$\pi$得$-3/5$。
(5)第一次求导得到$\cot x/[-4(\pi-2x)]$，仍是$0/0$。再求导得$-\csc^2x/8\to-1/8$。
(6)分别求导得$mx^{m-1}/(nx^{n-1})$，令$x\to a$得$(m/n)a^{m-n}$。这里取使原式有定义的幂次，$n\ne0$。
(7)两个对数都趋于负无穷。由$(\ln\tan kx)'=2k/\sin(2kx)$，导数之比为$7\sin4x/(2\sin14x)\to1$。
(8)改写成$\cot3x/\cot x$，现在是$0/0$。导数之比为$3\csc^2(3x)/\csc^2x\to3$。
(9)两项都趋于0。对数项等于$\ln(x+1)-\ln x$，导数为$-1/[x(x+1)]$。除以$-1/(1+x^2)$得到$(1+x^2)/[x(x+1)]\to1$。
(10)利用$\sec x-\cos x=\sin^2x/\cos x$，把原式写成$\frac{\ln(1+x^2)}{x^2}\frac{x^2}{\sin^2x}\cos x$。第一项用洛必达得$1/(1+x^2)\to1$，后两项也趋于1，结果为1。
(11)写成$x/\tan2x$，导数之比为$1/(2\sec^22x)\to1/2$。
(12)令$t=1/x^2\to+\infty$，原式变成$e^t/t$，导数之比为$e^t\to+\infty$，所以极限为正无穷。
(13)通分为$(1-x)/(x^2-1)$，分别求导得$-1/(2x)\to-1/2$。
(14)先取对数，得到$\ln(1+a/x)/(1/x)$，导数之比为$a/(1+a/x)\to a$，故原极限为$e^a$。
(15)对数为$\sin x\ln x=(\sin x/x)\frac{\ln x}{1/x}$。后一项用洛必达得$-x\to0$，前一项趋于1，故原极限为$e^0=1$。
(16)对数为$-(\tan x/x)\frac{\ln x}{1/x}$，第一因子趋于$-1$，后一因子用洛必达法则得$-x\to0$。对数趋于0，原极限为1。`,
      exp: String.raw`先分类。分式检查是否为$0/0$或$\infty/\infty$，乘积把一个因子移到分母，差先通分，变指数幂先取对数。(8)把正切都换成余切再求导会更短。`,
      rubric: [
        {text: String.raw`(1)到(4)求导后处理符号、约去公共因子`, score: 2},
        {text: String.raw`(5)到(7)识别再次求导与对数求导中的倍数`, score: 2},
        {text: String.raw`(8)到(10)三角与对数变形后比较阶数`, score: 2},
        {text: String.raw`(11)到(13)把乘积或差化成商再求极限`, score: 2},
        {text: String.raw`(14)到(16)求对数极限后还原指数`, score: 2}
      ]
    },
    {
      id: 'ch3-2-q2',
      point: ['第3章 微分中值定理与导数的应用', '洛必达法则与泰勒公式'],
      type: 'calc',
      score: 8,
      q: String.raw`验证极限 $\lim\limits_{x\to\infty}\dfrac{x+\sin x}{x}$ 存在，但不能用洛必达法则得出.`,
      ans: String.raw`原式为$1+\sin x/x$，后项绝对值不超过$1/|x|$，所以极限为1。若直接对原来分子、分母分别求导，得到$1+\cos x$。沿$x=2n\pi$为2，沿$x=(2n+1)\pi$为0，导数之比没有极限。洛必达法则不能据此判断原式，原式里的$x$本可以压住振荡，求导后这一点消失了。`,
      exp: String.raw`先把分子拆开，看看有界振荡项除以$x$还剩多少。再和分子、分母各求一次导数后的结果比较。`,
      rubric: [
        {text: String.raw`拆分后用有界性求原极限`, score: 3},
        {text: String.raw`算出导数比`, score: 2},
        {text: String.raw`说明导数比无极限不能反推原商无极限`, score: 3}
      ]
    },
    {
      id: 'ch3-2-q3',
      point: ['第3章 微分中值定理与导数的应用', '洛必达法则与泰勒公式'],
      type: 'calc',
      score: 8,
      q: String.raw`验证极限 $\lim\limits_{x\to0}\dfrac{x^2\sin\frac{1}{x}}{\sin x}$ 存在，但不能用洛必达法则得出.`,
      ans: String.raw`原式为$(x/\sin x)\,x\sin(1/x)$。第一因子趋于1，第二因子绝对值不超过$|x|$，故极限为0。
若直接用洛必达，得到的导数比为$$\frac{2x\sin(1/x)-\cos(1/x)}{\cos x}.$$链式法则里$(1/x)'=-1/x^2$把原本抑制振荡的$x^2$消掉了。取$1/x=2n\pi$或$(2n+1)\pi$，导数比分别趋于$-1$和1，因此这条路得不到极限。`,
      exp: String.raw`从$x^2$里拿一个$x$和$\sin x$配对。再对分子求导，看看$1/x$的导数会抵消多少个$x$。`,
      rubric: [
        {text: String.raw`拆成基本极限与可夹逼的因子`, score: 3},
        {text: String.raw`得到原极限为0`, score: 2},
        {text: String.raw`说明求导后的余弦振荡没有极限`, score: 3}
      ]
    },
    {
      id: 'ch3-2-q4',
      point: ['第3章 微分中值定理与导数的应用', '洛必达法则与泰勒公式'],
      type: 'calc',
      score: 8,
      q: String.raw`讨论函数
$$f(x)=\begin{cases}\left[\dfrac{(1+x)^{\frac{1}{x}}}{\mathrm{e}}\right]^{\frac{1}{x}},&x>0,\\[6pt]\mathrm{e}^{-\frac{1}{2}},&x\leqslant0\end{cases}$$
在点 $x=0$ 处的连续性.`,
      ans: String.raw`$\lim\limits_{x\to0^+}f(x)=\lim\limits_{x\to0^+}\left[\dfrac{(1+x)^{\frac{1}{x}}}{\mathrm{e}}\right]^{\frac{1}{x}}=\mathrm{e}^{\lim\limits_{x\to0^+}\frac{1}{x}\ln\left[\frac{(1+x)^{\frac{1}{x}}}{\mathrm{e}}\right]}$，
而
$$\lim_{x\to0^+}\frac{1}{x}\left[\frac{1}{x}\ln(1+x)-1\right]=\lim_{x\to0^+}\frac{\ln(1+x)-x}{x^2}=\lim_{x\to0^+}\frac{\frac{1}{1+x}-1}{2x}$$
$$=\lim_{x\to0^+}-\frac{1}{2(1+x)}=-\frac{1}{2},$$
故
$$\lim_{x\to0^+}f(x)=\mathrm{e}^{-\frac{1}{2}},$$
又
$$\lim_{x\to0^-}f(x)=\lim_{x\to0^-}\mathrm{e}^{-\frac{1}{2}}=\mathrm{e}^{-\frac{1}{2}}, f(0)=\mathrm{e}^{-\frac{1}{2}}.$$
因为 $\lim\limits_{x\to0^+}f(x)=\lim\limits_{x\to0^-}f(x)=f(0)$，故函数 $f(x)$ 在 $x=0$ 处连续.`,
      exp: String.raw`右边是$1^\infty$型，把整个式子取对数。化简时先把$\ln(1+x)/x-1$通分，再判断该用几次洛必达。`,
      rubric: [
        {text: String.raw`读出左极限和点值`, score: 2},
        {text: String.raw`把右侧对数化成$(\ln(1+x)-x)/x^2$`, score: 2},
        {text: String.raw`算出对数极限$-1/2$`, score: 2},
        {text: String.raw`还原右极限并判断连续`, score: 2}
      ]
    }
  ]
};
