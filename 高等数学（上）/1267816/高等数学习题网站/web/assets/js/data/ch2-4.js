/* 高等数学第2章 习题2-4 隐函数及由参数方程所确定的函数的导数。（12题）。 */
export default {
  id: 'ch2-4',
  name: '习题2-4 隐函数及由参数方程所确定的函数的导数',
  questions: [
    {
      id: 'ch2-4-q1',
      point: ['第2章 导数与微分', '隐函数与参数方程求导'],
      type: 'calc',
      score: 10,
      q: String.raw`求由下列方程所确定的隐函数的导数 $\dfrac{\mathrm{d}y}{\mathrm{d}x}$：
(1) $y^2-2xy+9=0$；　(2) $x^3+y^3-3axy=0$；
(3) $xy=\mathrm{e}^{x+y}$；　(4) $y=1-x\mathrm{e}^y$.`,
      ans: String.raw`在能解出$y'$的点，把所有含$y'$的项放在左侧。
(1)$2yy'-2y-2xy'=0$，故$(y-x)y'=y$，即$y'=y/(y-x)$。
(2)对$xy$用积的求导法则，约去3后得$x^2+y^2y'=a(y+xy')$，所以$y'=\frac{ay-x^2}{y^2-ax}$。
(3)$y+xy'=e^{x+y}(1+y')$，即$(x-e^{x+y})y'=e^{x+y}-y$。因此$y'=\frac{e^{x+y}-y}{x-e^{x+y}}$。
(4)$y'=-e^y-xe^yy'$，从而$(1+xe^y)y'=-e^y$，即$y'=-\frac{e^y}{1+xe^y}$。`,
      exp: String.raw`把$y$默读成$y(x)$。出现$xy$时要得到两项，出现$e^{x+y}$时指数的导数是$1+y'$。最后把含$y'$的部分移到同一边。`,
      rubric: [
        {text: String.raw`(1)对$xy$求导后正确移项`, score: 2},
        {text: String.raw`(2)处理立方和乘积后解出$y'$`, score: 3},
        {text: String.raw`(3)指数求导包含$1+y'$`, score: 3},
        {text: String.raw`(4)正确处理负号和$e^y$的导数`, score: 2}
      ]
    },
    {
      id: 'ch2-4-q2',
      point: ['第2章 导数与微分', '隐函数与参数方程求导'],
      type: 'calc',
      score: 8,
      q: String.raw`求曲线 $x^{\frac{2}{3}}+y^{\frac{2}{3}}=a^{\frac{2}{3}}$ 在点 $\left(\dfrac{\sqrt{2}}{4}a,\dfrac{\sqrt{2}}{4}a\right)$ 处的切线方程和法线方程。`,
      ans: String.raw`设$c=\sqrt2a/4$。两边求导，约去$2/3$，得$x^{-1/3}+y^{-1/3}y'=0$。在$(c,c)$处两个系数相同，故$y'=-1$。切线为$y-c=-(x-c)$，即$x+y=\sqrt2a/2$。法线斜率为1，过$(c,c)$，所以是$y=x$。这也正是图形的对称轴。`,
      exp: String.raw`指定点有$x=y$，可以先由对称性猜切线和法线的方向，再用隐函数求导验证。`,
      rubric: [
        {text: String.raw`隐函数求导得到切线斜率`, score: 3},
        {text: String.raw`用切点写出切线`, score: 3},
        {text: String.raw`写出垂直且过切点的法线`, score: 2}
      ]
    },
    {
      id: 'ch2-4-q3',
      point: ['第2章 导数与微分', '隐函数与参数方程求导'],
      type: 'calc',
      score: 10,
      q: String.raw`求由下列方程所确定的隐函数的二阶导数 $\dfrac{\mathrm{d}^2y}{\mathrm{d}x^2}$：
(1) $x^2-y^2=1$；　(2) $b^2x^2+a^2y^2=a^2b^2$；
(3) $y=\tan(x+y)$；　(4) $y=1+x\mathrm{e}^y$.`,
      ans: String.raw`(1)先得$yy'=x$，再得$(y')^2+yy''=1$。代入$y'=x/y$与原式，得$y''=(y^2-x^2)/y^3=-1/y^3$。
(2)由$b^2x+a^2yy'=0$得$y'=-b^2x/(a^2y)$。再求一次得$b^2+a^2[(y')^2+yy'']=0$。代入$y'$，用原式合并分子，$$y''=-\frac{b^2(a^2y^2+b^2x^2)}{a^4y^3}=-\frac{b^4}{a^2y^3}.$$
(3)$y'=\sec^2(x+y)(1+y')=(1+y^2)(1+y')$。解得$y'=-1-y^{-2}$，再求导得$y''=2y'/y^3=-2(1+y^2)/y^5$。
(4)$y'=e^y+xe^yy'$，所以$y'=e^y/(1-xe^y)=e^y/(2-y)$。右端只含$y$，按链式法则，$$y''=\frac{e^y(3-y)}{(2-y)^2}y'=\frac{e^{2y}(3-y)}{(2-y)^3}=\frac{e^{2y}(2-xe^y)}{(1-xe^y)^3}.$$`,
      exp: String.raw`(1)(2)不急着做两次商法则，保留$yy'$再求导。(3)用原式把正割平方换成$1+y^2$。(4)把$xe^y$换成$y-1$，下一次只对$y$的函数求导。`,
      rubric: [
        {text: String.raw`(1)用原式把分子化为$-1$`, score: 2},
        {text: String.raw`(2)保留$(y')^2$并用椭圆方程化简`, score: 3},
        {text: String.raw`(3)换掉正割后再求导`, score: 2},
        {text: String.raw`(4)解出一阶导数并求出二阶导数`, score: 3}
      ]
    },
    {
      id: 'ch2-4-q4',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'calc',
      score: 10,
      q: String.raw`用对数求导法求下列函数的导数：
(1) $y=\left(\dfrac{x}{1+x}\right)^x$；　(2) $y=\sqrt[5]{\dfrac{x-5}{\sqrt[5]{x^2+2}}}$；
(3) $y=\dfrac{\sqrt{x+2}(3-x)^4}{(x+1)^5}$；　(4) $y=\sqrt{x\sin x\sqrt{1-\mathrm{e}^x}}$.`,
      ans: String.raw`(1)底数为正时，$\ln y=x\ln\frac{x}{1+x}$。对乘积求导得$y'/y=\ln\frac{x}{1+x}+x(\frac1x-\frac1{1+x})$，所以$$y'=y\left(\ln\frac{x}{1+x}+\frac1{1+x}\right).$$这也适用于$x<-1$的情形。
(2)两层五次根使分母的指数为$1/25$。当$x\ne5$时，$\ln|y|=\frac15\ln|x-5|-\frac1{25}\ln(x^2+2)$，故$$y'=y\left[\frac1{5(x-5)}-\frac{2x}{25(x^2+2)}\right].$$在5处，差商含$|x-5|^{-4/5}$，没有有限导数。
(3)取$\ln|y|=\frac12\ln(x+2)+4\ln|3-x|-5\ln|x+1|$，得$$y'=y\left[\frac1{2(x+2)}-\frac4{3-x}-\frac5{x+1}\right].$$上式在$y\ne0$的区间内使用。$x=3$处原式含四次因子$(3-x)^4$，直接求导可知$y'(3)=0$。
(4)在根号内为正的区间，$x<0$且$\sin x<0$，乘积为正。取$\ln y=\frac12\ln|x|+\frac12\ln|\sin x|+\frac14\ln(1-e^x)$，得$$y'=y\left[\frac1{2x}+\frac12\cot x-\frac{e^x}{4(1-e^x)}\right].$$`,
      exp: String.raw`对数能把连乘、连除变成加减。注意(4)的$x$可以为负，不能拆出$\ln x$。对非零因子用$\ln|u|$求导，一样得到$u'/u$。`,
      rubric: [
        {text: String.raw`(1)指数与底数都求导`, score: 2},
        {text: String.raw`(2)两层根式的指数正确`, score: 2},
        {text: String.raw`(3)三个对数项的符号并处理$x=3$`, score: 3},
        {text: String.raw`(4)对负因子用绝对值，得到正确导数`, score: 3}
      ]
    },
    {
      id: 'ch2-4-q5',
      point: ['第2章 导数与微分', '隐函数与参数方程求导'],
      type: 'calc',
      score: 10,
      q: String.raw`求下列参数方程所确定的函数的导数 $\dfrac{\mathrm{d}y}{\mathrm{d}x}$：
(1) $\begin{cases}x=at^2,\\[2pt]y=bt^3;\end{cases}$　(2) $\begin{cases}x=\theta(1-\sin\theta),\\[2pt]y=\theta\cos\theta.\end{cases}$`,
      ans: String.raw`(1) $\dfrac{\mathrm{d}y}{\mathrm{d}x}=\dfrac{\dfrac{\mathrm{d}y}{\mathrm{d}t}}{\dfrac{\mathrm{d}x}{\mathrm{d}t}}=\dfrac{3bt^2}{2at}=\dfrac{3b}{2a}t$.
(2) $\dfrac{\mathrm{d}y}{\mathrm{d}x}=\dfrac{\dfrac{\mathrm{d}y}{\mathrm{d}\theta}}{\dfrac{\mathrm{d}x}{\mathrm{d}\theta}}=\dfrac{\cos\theta-\theta\sin\theta}{1-\sin\theta+\theta(-\cos\theta)}=\dfrac{\cos\theta-\theta\sin\theta}{1-\sin\theta-\theta\cos\theta}$.`,
      exp: String.raw`沿参数每走一步，$y$变多少、$x$变多少？二者相除才能得到相对$x$的变化率。(2)里两个式子都需要积的求导法则。`,
      rubric: [
        {text: String.raw`(1)分别算出$dx/dt$与$dy/dt$`, score: 2},
        {text: String.raw`(1)作比约去公因子`, score: 2},
        {text: String.raw`(2)正确求出两个乘积的导数`, score: 3},
        {text: String.raw`(2)以$x$对参数的导数作分母`, score: 3}
      ]
    },
    {
      id: 'ch2-4-q6',
      point: ['第2章 导数与微分', '隐函数与参数方程求导'],
      type: 'calc',
      score: 8,
      q: String.raw`已知 $\begin{cases}x=\mathrm{e}^t\sin t,\\[2pt]y=\mathrm{e}^t\cos t,\end{cases}$ 求当 $t=\dfrac{\pi}{3}$ 时 $\dfrac{\mathrm{d}y}{\mathrm{d}x}$ 的值。`,
      ans: String.raw`$\dfrac{\mathrm{d}y}{\mathrm{d}x}=\dfrac{\dfrac{\mathrm{d}y}{\mathrm{d}t}}{\dfrac{\mathrm{d}x}{\mathrm{d}t}}=\dfrac{\mathrm{e}^t(\cos t-\sin t)}{\mathrm{e}^t(\sin t+\cos t)}=\dfrac{\cos t-\sin t}{\sin t+\cos t}$，
当 $t=\dfrac{\pi}{3}$ 时，$\dfrac{\mathrm{d}y}{\mathrm{d}x}=\dfrac{\dfrac{1}{2}-\dfrac{\sqrt3}{2}}{\dfrac{\sqrt3}{2}+\dfrac{1}{2}}=\dfrac{1-\sqrt3}{1+\sqrt3}=\sqrt3-2$.`,
      exp: String.raw`先分别求$x'(t)$和$y'(t)$，会有一个相同的指数因子。在代入角度前约去它。`,
      rubric: [
        {text: String.raw`对两个乘积分别求导`, score: 3},
        {text: String.raw`得到斜率并消去$e^t$`, score: 3},
        {text: String.raw`代入$\pi/3$，结果为负`, score: 2}
      ]
    },
    {
      id: 'ch2-4-q7',
      point: ['第2章 导数与微分', '隐函数与参数方程求导'],
      type: 'calc',
      score: 10,
      q: String.raw`写出下列曲线在所给参数值相应的点处的切线方程和法线方程：
(1) $\begin{cases}x=\sin t,\\[2pt]y=\cos 2t,\end{cases}$ 在 $t=\dfrac{\pi}{4}$ 处；　(2) $\begin{cases}x=\dfrac{3at}{1+t^2},\\[2pt]y=\dfrac{3at^2}{1+t^2},\end{cases}$ 在 $t=2$ 处。`,
      ans: String.raw`(1)由$\cos2t=1-2\sin^2t$直接得到$y=1-2x^2$。当$t=\pi/4$时，切点为$(\sqrt2/2,0)$，斜率$-4x=-2\sqrt2$。所以切线是$2\sqrt2x+y-2=0$，法线斜率为$1/(2\sqrt2)$，方程是$\sqrt2x-4y-1=0$。
(2)分别求导得$x'(t)=3a(1-t^2)/(1+t^2)^2$，$y'(t)=6at/(1+t^2)^2$。两者作比得$dy/dx=2t/(1-t^2)$。在$t=2$处，点为$(6a/5,12a/5)$，切线斜率为$-4/3$，法线斜率为$3/4$。代入点斜式，得到切线$4x+3y-12a=0$，法线$3x-4y+6a=0$。`,
      exp: String.raw`参数值有两个用途。代回原方程找切点，代入$y'(t)/x'(t)$找切线斜率。最后把切点代入两条直线检验。`,
      rubric: [
        {text: String.raw`(1)取对点和斜率`, score: 2},
        {text: String.raw`(1)两条直线都过切点且垂直`, score: 3},
        {text: String.raw`(2)从参数导数算出斜率`, score: 2},
        {text: String.raw`(2)代入对应点写出切线和法线`, score: 3}
      ]
    },
    {
      id: 'ch2-4-q8',
      point: ['第2章 导数与微分', '隐函数与参数方程求导'],
      type: 'calc',
      score: 10,
      q: String.raw`求下列参数方程所确定的函数的二阶导数 $\dfrac{\mathrm{d}^2y}{\mathrm{d}x^2}$：
(1) $\begin{cases}x=\dfrac{t^2}{2},\\[2pt]y=1-t;\end{cases}$　(2) $\begin{cases}x=a\cos t,\\[2pt]y=b\sin t;\end{cases}$
(3) $\begin{cases}x=3\mathrm{e}^{-t},\\[2pt]y=2\mathrm{e}^{t};\end{cases}$　(4) $\begin{cases}x=f'(t),\\[2pt]y=tf'(t)-f(t),\end{cases}$ 设$f''(t)$存在且不为零。`,
      ans: String.raw`(1) $\dfrac{\mathrm{d}y}{\mathrm{d}x}=\dfrac{\dfrac{\mathrm{d}y}{\mathrm{d}t}}{\dfrac{\mathrm{d}x}{\mathrm{d}t}}=\dfrac{-1}{t}$，$\dfrac{\mathrm{d}^2y}{\mathrm{d}x^2}=\dfrac{\dfrac{\mathrm{d}}{\mathrm{d}t}\left(\dfrac{\mathrm{d}y}{\mathrm{d}x}\right)}{\dfrac{\mathrm{d}x}{\mathrm{d}t}}=\dfrac{\dfrac{1}{t^2}}{t}=\dfrac{1}{t^3}$.
(2) $\dfrac{\mathrm{d}y}{\mathrm{d}x}=\dfrac{b\cos t}{-a\sin t}=-\dfrac{b}{a}\cot t$，
$\dfrac{\mathrm{d}^2y}{\mathrm{d}x^2}=\dfrac{\dfrac{\mathrm{d}}{\mathrm{d}t}\left(\dfrac{\mathrm{d}y}{\mathrm{d}x}\right)}{\dfrac{\mathrm{d}x}{\mathrm{d}t}}=\dfrac{-\dfrac{b}{a}\left(-\csc^2t\right)}{-a\sin t}=\dfrac{-b}{a^2\sin^3t}$.
(3) $\dfrac{\mathrm{d}y}{\mathrm{d}x}=\dfrac{2\mathrm{e}^t}{-3\mathrm{e}^{-t}}=-\dfrac{2}{3}\mathrm{e}^{2t}$，$\dfrac{\mathrm{d}^2y}{\mathrm{d}x^2}=\dfrac{-\dfrac{4}{3}\mathrm{e}^{2t}}{-3\mathrm{e}^{-t}}=\dfrac{4}{9}\mathrm{e}^{3t}$.
(4) $\dfrac{\mathrm{d}y}{\mathrm{d}x}=\dfrac{f'(t)+tf''(t)-f'(t)}{f''(t)}=t$，$\dfrac{\mathrm{d}^2y}{\mathrm{d}x^2}=\dfrac{1}{f''(t)}$.`,
      exp: String.raw`每次对$x$求导都相当于先对$t$求导，再除以$x'(t)$。(4)里$x$本身已经是$f'$，所以分母要用$f''$。`,
      rubric: [
        {text: String.raw`(1)第二次仍除以$t$`, score: 2},
        {text: String.raw`(2)余切求导并处理正弦的幂次和符号`, score: 3},
        {text: String.raw`(3)指数相除时指数相减`, score: 2},
        {text: String.raw`(4)先约出$t$，再换回对$x$求导`, score: 3}
      ]
    },
    {
      id: 'ch2-4-q9',
      point: ['第2章 导数与微分', '隐函数与参数方程求导'],
      type: 'calc',
      score: 10,
      q: String.raw`求下列参数方程所确定的函数的三阶导数 $\dfrac{\mathrm{d}^3y}{\mathrm{d}x^3}$：
(1) $\begin{cases}x=1-t^2,\\[2pt]y=t-t^3;\end{cases}$　(2) $\begin{cases}x=\ln(1+t^2),\\[2pt]y=t-\arctan t.\end{cases}$`,
      ans: String.raw`(1) $\dfrac{\mathrm{d}y}{\mathrm{d}x}=\dfrac{1-3t^2}{-2t}=-\dfrac{1}{2t}+\dfrac{3}{2}t$，
$\dfrac{\mathrm{d}^2y}{\mathrm{d}x^2}=\dfrac{\dfrac{1}{2t^2}+\dfrac{3}{2}}{-2t}=-\dfrac{1}{4}\left(\dfrac{1}{t^3}+\dfrac{3}{t}\right)$，
$\dfrac{\mathrm{d}^3y}{\mathrm{d}x^3}=\dfrac{-\dfrac{1}{4}\left(-\dfrac{3}{t^4}-\dfrac{3}{t^2}\right)}{-2t}=-\dfrac{3}{8t^5}\left(1+t^2\right)$.
(2) $\dfrac{\mathrm{d}y}{\mathrm{d}x}=\dfrac{1-\dfrac{1}{1+t^2}}{\dfrac{2t}{1+t^2}}=\dfrac{t}{2}$，
$\dfrac{\mathrm{d}^2y}{\mathrm{d}x^2}=\dfrac{\dfrac{1}{2}}{\dfrac{2t}{1+t^2}}=\dfrac{1+t^2}{4t}=\dfrac{1}{4}\left(\dfrac{1}{t}+t\right)$，
$\dfrac{\mathrm{d}^3y}{\mathrm{d}x^3}=\dfrac{\dfrac{1}{4}\left(-\dfrac{1}{t^2}+1\right)}{\dfrac{2t}{1+t^2}}=\dfrac{t^4-1}{8t^3}$.`,
      exp: String.raw`写下每次都要用的算式$\frac{d}{dx}=\frac1{x'(t)}\frac{d}{dt}$。把上一步的结果拆成$t$的幂再求导，能省掉多次商法则。`,
      rubric: [
        {text: String.raw`(1)把一阶导数拆成两项`, score: 2},
        {text: String.raw`(1)两次除以$-2t$得到三阶导数`, score: 3},
        {text: String.raw`(2)一阶导数约成$t/2$`, score: 2},
        {text: String.raw`(2)两次换元求导后正确通分`, score: 3}
      ]
    },
    {
      id: 'ch2-4-q10',
      point: ['第2章 导数与微分', '隐函数与参数方程求导'],
      type: 'calc',
      score: 8,
      q: String.raw`落在平静水面上的石头，产生同心波纹。若最外一圈波半径的增大速率总是 $6\ \mathrm{m/s}$，问在 $2\ \mathrm{s}$ 末扰动水面面积增大的速率为多少？`,
      ans: String.raw`设最外一圈波的半径为 $r=r(t)$，圆的面积 $S=S(t)$. 在 $S=\pi r^2$ 两端分别对 $t$ 求导，得
$\dfrac{\mathrm{d}S}{\mathrm{d}t}=2\pi r\dfrac{\mathrm{d}r}{\mathrm{d}t}$.
当 $t=2$ 时，$r=6\times2=12$，$\dfrac{\mathrm{d}r}{\mathrm{d}t}=6$，代入上式得
$\left.\dfrac{\mathrm{d}S}{\mathrm{d}t}\right|_{t=2}=2\pi\cdot12\cdot6=144\pi\ (\mathrm{m}^2/\mathrm{s})$.`,
      exp: String.raw`在2秒末新增的水面像一道很薄的圆环。它的面积近似等于当时的周长乘半径增量，这给出了求导后的两个因子。`,
      rubric: [
        {text: String.raw`写出面积与半径的关系并对时间求导`, score: 3},
        {text: String.raw`算出2秒末的半径`, score: 2},
        {text: String.raw`代值并使用面积每秒的单位`, score: 3}
      ]
    },
    {
      id: 'ch2-4-q11',
      point: ['第2章 导数与微分', '隐函数与参数方程求导'],
      type: 'calc',
      score: 8,
      q: String.raw`注水入深 $8\ \mathrm{m}$、上顶直径 $8\ \mathrm{m}$ 的正圆锥形容器中，其速率为 $4\ \mathrm{m}^3/\mathrm{min}$。当水深为 $5\ \mathrm{m}$
时，其表面上升的速率为多少？`,
      ans: String.raw`圆锥顶端的半径为4米。水深$h$时，由相似得$r/h=4/8$，即$r=h/2$。因此$V=\pi r^2h/3=\pi h^3/12$，$$\frac{dV}{dt}=\frac{\pi h^2}4\frac{dh}{dt}.$$这里$\pi h^2/4$就是当时水面的面积。水深5米时，每分钟注入4立方米，所以$\frac{dh}{dt}=\frac4{25\pi/4}=\frac{16}{25\pi}$米/分，约为0.204米/分。`,
      exp: String.raw`水深改变时，水面的半径也在变。先用相似三角形表示半径，或直接用此时水面面积乘水位上升速率。`,
      rubric: [
        {text: String.raw`由相似求半径或水面面积`, score: 3},
        {text: String.raw`把体积变化率与高度变化率联系起来`, score: 3},
        {text: String.raw`代入5米和每分钟4立方米`, score: 2}
      ]
    },
    {
      id: 'ch2-4-q12',
      point: ['第2章 导数与微分', '隐函数与参数方程求导'],
      type: 'calc',
      score: 8,
      q: String.raw`溶液自深 $18\ \mathrm{cm}$ 顶直径 $12\ \mathrm{cm}$ 的正圆锥形漏斗中漏入一直径为 $10\ \mathrm{cm}$ 的圆柱形筒中。开始时漏斗中盛满了溶液。已知当溶液在漏斗中深为 $12\ \mathrm{cm}$ 时，其表面下降的速率为 $1\ \mathrm{cm/min}$。问此时圆柱形筒中溶液表面上升的速率为多少？`,
      ans: String.raw`漏斗顶端半径6厘米、深18厘米。由相似，液深12厘米时半径为$12\times6/18=4$厘米。漏斗中液体的瞬时减少量等于液面面积乘下降速率，即每分钟$16\pi\times1$立方厘米。
圆柱筒半径5厘米，设液面上升速率为$v$。它每分钟得到的体积为$25\pi v$，故$25\pi v=16\pi$，即$v=16/25=0.64$厘米/分。圆柱筒液面更宽，上升比漏斗下降慢，符合直觉。`,
      exp: String.raw`相同的是每分钟流过的体积。只看这一瞬间，算出两边液面的面积，就能比较两边的升降速度。`,
      rubric: [
        {text: String.raw`由相似得当前半径4厘米`, score: 3},
        {text: String.raw`两边体积变化率大小相等`, score: 3},
        {text: String.raw`用圆柱横截面积求上升速率`, score: 2}
      ]
    }
  ]
};
