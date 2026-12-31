/* 高等数学（上）第1章 习题 1-9 连续函数的运算与初等函数的连续性（6题）。 */
export default {
  id: 'ch1-9',
  name: '习题 1-9 连续函数的运算与初等函数的连续性',
  questions: [
    {
      id: 'ch1-9-q1',
      point: ['第1章 函数与极限', '连续与间断'],
      type: 'calc',
      score: 6,
      q: String.raw`1. 求函数 $f(x)=\dfrac{x^3+3x^2-x-3}{x^2+x-6}$ 的连续区间，并求极限 $\lim\limits_{x\to0}f(x)$，$\lim\limits_{x\to-3}f(x)$ 及 $\lim\limits_{x\to2}f(x)$。`,
      ans: String.raw`分母$(x+3)(x-2)$在$-3,2$为0。连续区间是$(-\infty,-3),(-3,2),(2,+\infty)$。
分子前两项和后两项分别分组，得到$x^2(x+3)-(x+3)$。在定义域内可约成$f(x)=(x^2-1)/(x-2)$。因此$$\lim_{x\to0}f(x)=\frac{-1}{-2}=\frac12,\qquad\lim_{x\to-3}f(x)=\frac8{-5}=-\frac85.$$靠近2时，分子趋于3，分母从左为负、从右为正。左极限为$-\infty$，右极限为$+\infty$。教材把这类绝对值无限增大的情形记为$f(x)\to\infty$，这里不能写成双侧都趋于正无穷。`,
      exp: String.raw`先按分母的零点切开定义域，再考虑约分。约掉的因子能帮你求极限，却不能替原函数把那个点补回来。`,
      rubric: [
        {text: String.raw`求出连续区间 $(-\infty,-3)$、$(-3,2)$、$(2,+\infty)$，2分`, score: 2},
        {text: String.raw`约分化简为 $\dfrac{x^2-1}{x-2}$，1分`, score: 1},
        {text: String.raw`$\lim\limits_{x\to0}f(x)=\dfrac{1}{2}$，1分`, score: 1},
        {text: String.raw`$\lim\limits_{x\to-3}f(x)=-\dfrac{8}{5}$，1分`, score: 1},
        {text: String.raw`$\lim\limits_{x\to2}f(x)=\infty$，1分`, score: 1}
      ]
    },
    {
      id: 'ch1-9-q2',
      point: ['第1章 函数与极限', '连续与间断'],
      type: 'calc',
      score: 5,
      q: String.raw`2. 设函数 $f(x)$ 与 $g(x)$ 在点 $x_0$ 连续，证明函数
$$\varphi(x)=\max\{f(x),g(x)\},\quad \psi(x)=\min\{f(x),g(x)\}$$
在点 $x_0$ 也连续。`,
      ans: String.raw`两个数的平均值正好在中点，从中点走半个间距就能到较大的那个数。对任意实数$u,v$，两数间距为$|u-v|$，所以$$\max\{u,v\}=\frac{u+v+|u-v|}{2},\qquad\min\{u,v\}=\frac{u+v-|u-v|}{2}.$$代入$u=f(x),v=g(x)$。由于$f,g$在$x_0$连续，和、差以及差的绝对值都连续，两个式子也在$x_0$连续。特别是$f(x_0)=g(x_0)$时也无需判断哪一个在附近更大。`,
      exp: String.raw`先拿5和9试一试。知道它们的平均数和两数之间的距离，怎么恢复较大数和较小数？距离写成绝对值后，公式不再要求事先知道大小顺序。`,
      rubric: [
        {text: String.raw`写出 $\max$ 的表达式 $\dfrac{1}{2}[f+g+|f-g|]$，1.5分`, score: 1.5},
        {text: String.raw`写出 $\min$ 的表达式 $\dfrac{1}{2}[f+g-|f-g|]$，1.5分`, score: 1.5},
        {text: String.raw`说明 $f+g$、$f-g$、$|f-g|$ 连续并得出结论，2分`, score: 2}
      ]
    },
    {
      id: 'ch1-9-q3',
      point: ['第1章 函数与极限', '连续与间断'],
      type: 'calc',
      score: 8,
      q: String.raw`3. 求下列极限：
(1) $\lim\limits_{x\to0}\sqrt{x^2-2x+5}$；
(2) $\lim\limits_{\alpha\to\frac{\pi}{4}}(\sin2\alpha)^3$；
(3) $\lim\limits_{x\to\frac{\pi}{6}}\ln(2\cos2x)$；
(4) $\lim\limits_{x\to0}\dfrac{\sqrt{x+1}-1}{x}$；
(5) $\lim\limits_{x\to1}\dfrac{\sqrt{5x-4}-\sqrt{x}}{x-1}$；
(6) $\lim\limits_{x\to\alpha}\dfrac{\sin x-\sin\alpha}{x-\alpha}$；
(7) $\lim\limits_{x\to+\infty}(\sqrt{x^2+x}-\sqrt{x^2-x})$；
(8) $\lim\limits_{x\to0}\dfrac{\left(1-\frac{1}{2}x^2\right)^{\frac{2}{3}}-1}{x\ln(1+x)}$。`,
      ans: String.raw`(1) 由复合函数连续性，$\lim\limits_{x\to0}\sqrt{x^2-2x+5}=\sqrt{0-0+5}=\sqrt5$。
(2) $\lim\limits_{\alpha\to\frac{\pi}{4}}(\sin2\alpha)^3=\left(\sin\dfrac{\pi}{2}\right)^3=1$。
(3) $\lim\limits_{x\to\frac{\pi}{6}}\ln(2\cos2x)=\ln\left(2\cos\dfrac{\pi}{3}\right)=\ln1=0$。
(4) 分子有理化：$\lim\limits_{x\to0}\dfrac{\sqrt{x+1}-1}{x}=\lim\limits_{x\to0}\dfrac{x}{x(\sqrt{x+1}+1)}=\lim\limits_{x\to0}\dfrac{1}{\sqrt{x+1}+1}=\dfrac{1}{2}$。
(5) 分子有理化：
$$\lim_{x\to1}\frac{\sqrt{5x-4}-\sqrt{x}}{x-1}=\lim_{x\to1}\frac{4(x-1)}{(x-1)(\sqrt{5x-4}+\sqrt{x})}=\lim_{x\to1}\frac{4}{\sqrt{5x-4}+\sqrt{x}}=2.$$
(6) 用和差化积：
$$\lim_{x\to\alpha}\frac{2\sin\frac{x-\alpha}{2}\cos\frac{x+\alpha}{2}}{x-\alpha}=\lim_{x\to\alpha}\frac{\sin\frac{x-\alpha}{2}}{\frac{x-\alpha}{2}}\cdot\lim_{x\to\alpha}\cos\frac{x+\alpha}{2}=\cos\alpha.$$
(7) 分子有理化：
$$\lim_{x\to+\infty}\frac{(x^2+x)-(x^2-x)}{\sqrt{x^2+x}+\sqrt{x^2-x}}=\lim_{x\to+\infty}\frac{2x}{\sqrt{x^2+x}+\sqrt{x^2-x}}=\lim_{x\to+\infty}\frac{2}{\sqrt{1+\frac{1}{x}}+\sqrt{1-\frac{1}{x}}}=1.$$
(8) 当 $x\to0$ 时，$\left(1-\dfrac{1}{2}x^2\right)^{\frac{2}{3}}-1\sim\dfrac{2}{3}\cdot\left(-\dfrac{1}{2}x^2\right)=-\dfrac{1}{3}x^2$，$\ln(1+x)\sim x$，所以原式 $=\lim\limits_{x\to0}\dfrac{-\frac{1}{3}x^2}{x\cdot x}=-\dfrac{1}{3}$。`,
      exp: String.raw`前几问能用连续性直接代入。遇到根式相减先乘共轭，遇到正弦相减用和差化积。第(8)问要把$(1+u)^{2/3}-1$作为整体，先找出$u$。`,
      rubric: [
        {text: String.raw`(1) 极限为 $\sqrt5$，1分`, score: 1},
        {text: String.raw`(2) 极限为 $1$，1分`, score: 1},
        {text: String.raw`(3) 极限为 $0$，1分`, score: 1},
        {text: String.raw`(4) 有理化得 $\dfrac{1}{2}$，1分`, score: 1},
        {text: String.raw`(5) 有理化得 $2$，1分`, score: 1},
        {text: String.raw`(6) 和差化积得 $\cos\alpha$，1分`, score: 1},
        {text: String.raw`(7) 有理化得 $1$，1分`, score: 1},
        {text: String.raw`(8) 用等价无穷小得 $-\dfrac{1}{3}$，1分`, score: 1}
      ]
    },
    {
      id: 'ch1-9-q4',
      point: ['第1章 函数与极限', '函数'],
      type: 'calc',
      score: 8,
      q: String.raw`4. 求下列极限：
(1) $\lim\limits_{x\to\infty}e^{\frac{1}{x}}$；
(2) $\lim\limits_{x\to0}\ln\dfrac{\sin x}{x}$；
(3) $\lim\limits_{x\to\infty}\left(1+\dfrac{1}{x}\right)^{\frac{x}{2}}$；
(4) $\lim\limits_{x\to0}(1+3\tan^2x)^{\cot^2x}$；
(5) $\lim\limits_{x\to\infty}\left(\dfrac{3+x}{6+x}\right)^{\frac{x-1}{2}}$；
(6) $\lim\limits_{x\to0}\dfrac{\sqrt{1+\tan x}-\sqrt{1+\sin x}}{x\sqrt{1+\sin^2x}-x}$；
(7) $\lim\limits_{x\to e}\dfrac{\ln x-1}{x-e}$；
(8) $\lim\limits_{x\to0}\dfrac{e^{3x}-e^{2x}-e^x+1}{\sqrt[3]{(1-x)(1+x)}-1}$。`,
      ans: String.raw`(1) 由 $e^u$ 的连续性，$\lim\limits_{x\to\infty}e^{\frac{1}{x}}=e^{0}=1$。
(2) $\lim\limits_{x\to0}\ln\dfrac{\sin x}{x}=\ln1=0$。
(3) $\lim\limits_{x\to\infty}\left(1+\dfrac{1}{x}\right)^{\frac{x}{2}}=\left[\lim\limits_{x\to\infty}\left(1+\dfrac{1}{x}\right)^{x}\right]^{\frac{1}{2}}=e^{\frac{1}{2}}=\sqrt{e}$。
(4) $\lim\limits_{x\to0}(1+3\tan^2x)^{\cot^2x}=\lim\limits_{x\to0}\left[(1+3\tan^2x)^{\frac{1}{3\tan^2x}}\right]^{3}=e^{3}$。
(5) 令 $u=\dfrac{3}{6+x}\to0$，则 $\dfrac{3+x}{6+x}=1-\dfrac{3}{6+x}$，
$$\lim_{x\to\infty}\left(1-\frac{3}{6+x}\right)^{\frac{x-1}{2}}=\lim_{x\to\infty}\left[\left(1-\frac{3}{6+x}\right)^{-\frac{6+x}{3}}\right]^{-\frac{3(x-1)}{2(6+x)}}=e^{-\frac{3}{2}}.$$
(6) 分子有理化：
$$\lim_{x\to0}\frac{\tan x-\sin x}{x(\sqrt{1+\sin^2x}-1)(\sqrt{1+\tan x}+\sqrt{1+\sin x})}.$$
其中 $\tan x-\sin x\sim\dfrac{x^3}{2}$，$\sqrt{1+\sin^2x}-1\sim\dfrac{x^2}{2}$，$\sqrt{1+\tan x}+\sqrt{1+\sin x}\to2$，所以原式 $=\lim\limits_{x\to0}\dfrac{\frac{1}{2}x^3}{x\cdot\frac{1}{2}x^2\cdot2}=\dfrac{1}{2}$。
(7) 令 $t=x-e$，则 $x=e+t$，
$$\lim_{x\to e}\frac{\ln x-1}{x-e}=\lim_{t\to0}\frac{\ln\left(1+\frac{t}{e}\right)}{t}=\frac{1}{e}\lim_{t\to0}\ln\left(1+\frac{t}{e}\right)^{\frac{e}{t}}=\frac{1}{e}.$$
(8) 分子分解因式：$e^{3x}-e^{2x}-e^x+1=(e^{2x}-1)(e^x-1)\sim2x\cdot x=2x^2$；
分母 $\sqrt[3]{1-x^2}-1\sim-\dfrac{1}{3}x^2$。所以原式 $=\lim\limits_{x\to0}\dfrac{2x^2}{-\frac{1}{3}x^2}=-6$。`,
      exp: String.raw`底数趋于1、指数却无限增大时，先看“底数减1”与指数的乘积。第(6)问分子分母都要处理根式差，第(8)问把$e^x$当成一个字母做因式分解。`,
      rubric: [
        {text: String.raw`(1) 极限为 $1$，1分`, score: 1},
        {text: String.raw`(2) 极限为 $0$，1分`, score: 1},
        {text: String.raw`(3) 极限为 $\sqrt{e}$，1分`, score: 1},
        {text: String.raw`(4) 极限为 $e^3$，1分`, score: 1},
        {text: String.raw`(5) 极限为 $e^{-\frac{3}{2}}$，1分`, score: 1},
        {text: String.raw`(6) 有理化并用等价无穷小得 $\dfrac{1}{2}$，1分`, score: 1},
        {text: String.raw`(7) 换元得 $\dfrac{1}{e}$，1分`, score: 1},
        {text: String.raw`(8) 因式分解与等价无穷小得 $-6$，1分`, score: 1}
      ]
    },
    {
      id: 'ch1-9-q5',
      point: ['第1章 函数与极限', '连续与间断'],
      type: 'calc',
      score: 6,
      q: String.raw`5. 设 $f(x)$ 在 $\mathbf{R}$ 上连续，且 $f(x)\ne0$，$\varphi(x)$ 在 $\mathbf{R}$ 上有定义，且有间断点，则下列陈述中，哪些是对的，哪些是错的？如果是对的，试说明理由；如果是错的，试给出一个反例。
(1) $\varphi[f(x)]$ 必有间断点；
(2) $[\varphi(x)]^2$ 必有间断点；
(3) $f[\varphi(x)]$ 未必有间断点；
(4) $\dfrac{\varphi(x)}{f(x)}$ 必有间断点。`,
      ans: String.raw`令$\varphi(x)$在$x<0$时为$-1$，在$x\ge0$时为1。它在0跳跃。
(1)错。取$f(x)=e^x$，它只输出正数，因此永远碰不到$\varphi$的跳点，$\varphi(f(x))\equiv1$。
(2)错。平方抹掉符号，$\varphi(x)^2\equiv1$。
(3)对。取$f(x)=x^2+1$，它处处连续且不为0，又把$1,-1$都送到2，故$f(\varphi(x))\equiv2$。
(4)对。若$\varphi/f$处处连续，乘回连续的$f$就得到处处连续的$\varphi$，与题设矛盾。`,
      exp: String.raw`拿一个在0跳跃、只取$\pm1$的函数作试验。内层函数能绕开跳点吗？外层函数能把这两个值送到同一个数吗？最后再想除法能否用乘法还原。`,
      rubric: [
        {text: String.raw`(1) 判断错误并给出反例，1分`, score: 1},
        {text: String.raw`(2) 判断错误并给出反例，1分`, score: 1},
        {text: String.raw`(3) 判断正确并给出例子，2分`, score: 2},
        {text: String.raw`(4) 判断正确并用反证法说明，2分`, score: 2}
      ]
    },
    {
      id: 'ch1-9-q6',
      point: ['第1章 函数与极限', '连续与间断'],
      type: 'calc',
      score: 4,
      q: String.raw`6. 设函数
$$f(x)=\begin{cases}e^x,&x<0,\\a+x,&x\ge0.\end{cases}$$
应当怎样选择数 $a$，才能使得 $f(x)$ 成为在 $(-\infty,+\infty)$ 内的连续函数。`,
      ans: String.raw`在 $(-\infty,0)$ 与 $(0,+\infty)$ 内 $f(x)$ 是初等函数，连续，所以只需使 $f(x)$ 在 $x=0$ 处连续。
$$\lim_{x\to0^-}f(x)=\lim_{x\to0^-}e^x=1,\quad \lim_{x\to0^+}f(x)=\lim_{x\to0^+}(a+x)=a,\quad f(0)=a.$$
要连续须 $a=1$。所以取 $a=1$ 时，$f(x)$ 在 $(-\infty,+\infty)$ 内连续。`,
      exp: String.raw`两段各自在内部连续，唯一的接缝是0。用左边的式子算左极限，用带等号那一段求函数值，让二者接上。`,
      rubric: [
        {text: String.raw`说明只需考察 $x=0$ 处，1分`, score: 1},
        {text: String.raw`求出左极限为 $1$、右极限与函数值为 $a$，2分`, score: 2},
        {text: String.raw`得出 $a=1$，1分`, score: 1}
      ]
    }
  ]
};
