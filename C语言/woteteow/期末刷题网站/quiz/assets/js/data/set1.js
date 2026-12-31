/* 练习1，题目id用于关联本地答题记录。 */
const SET1 = [
/* ===== 一、单项选择题 ===== */
{id:"s1-choice-1",point:["第1章 程序设计与C语言基础", "程序入口与main函数"],type:"choice", q:"在普通电脑上运行一个标准C程序，以下说法正确的是________", opts:[
 "C语言程序总是从第一个函数开始执行",
 "在C语言程序中，要调用函数必须在main()函数中定义",
 "C语言程序总是从main()函数开始执行",
 "C语言程序中的main()函数必须放在程序的开始部分"], ans:"C",
 exp:"假设把函数f写在文件开头，main写在最后。启动后仍然先进入main，只有执行到f()时才会进入f。函数在文件里的位置影响声明是否可见，不决定谁先执行。"},

{id:"s1-choice-2",point:["第3章 数据类型与运算符", "基本数据类型"],type:"choice", q:"在C90中，以下哪组都是内置的数据类型？", opts:["整型、实型、逻辑型","整型、实型、字符型","整型、字符型、逻辑型","字符型、实型、逻辑型"], ans:"B",
 exp:"可以分别写int n、double x、char c。其余三组都包含逻辑型。C90用0表示假、非零表示真，到C99才有内置的_Bool类型。"},

{id:"s1-choice-3",point:["第3章 数据类型与运算符", "赋值表达式与运算符"],type:"choice", q:"若变量已正确定义并赋值，以下符合C语言语法的表达式是________", opts:["a:=b+1","a=b=c+2","int 18.5%3","a=a+7=c+b"], ans:"B",
 exp:"把B加上括号就清楚了，a=(b=c+2)。先给b赋值，再把赋给b的值交给a。A的:=在C里没有这个用法。C的强制转换要写成(int)18.5。D试图给a+7赋值，计算结果没有可写的存储位置。"},

{id:"s1-choice-4",point:["第3章 数据类型与运算符", "表达式中的类型转换"],type:"choice", q:"设f是float型，i是double型，表达式10+'a'+i*f的类型是________", opts:["int","float","double","不确定"], ans:"C",
 exp:"先看乘法。i是double，f参与这次乘法时转成double。左边10和字符常量'a'相加得到int，最后和乘积相加时也转成double。引号里的a与变量名无关。"},

{id:"s1-choice-5",point:["第4章 选择结构", "if嵌套与else配对"],type:"choice", q:"有如下程序，该程序的输出结果是________",
 code:`#include <stdio.h>
int main(void){
    int a=2, b=-1, c=2;
    if(a<b)
        if(b<0) c=0;
        else c++;
    printf("%d\\n", c);
}`, opts:["0","1","2","3"], ans:"C",
 exp:"else和离它最近、还没有配对的if(b<0)在一起。给外层if加上花括号，就能看到里面包着完整的if和else。2<-1不成立，里面的两个分支都走不到，c保持初值2。"},

{id:"s1-choice-6",point:["第3章 数据类型与运算符", "逻辑运算短路求值"],type:"choice", q:"有以下程序，执行后输出结果是________",
 code:`#include <stdio.h>
int main(void){
    int i=1, j=1, k=2;
    if((j++||k++) && i++)
        printf("%d,%d,%d\\n", i, j, k);
}`, opts:["1,1,2","2,2,1","2,2,2","2,2,3"], ans:"C",
 exp:"j++先交出旧值1，再把j加到2。1已经能确定或运算为真，k++被跳过。接下来还要判断与运算右边的i++，它交出1后i也变成2。打印时三个数都是2。"},

{id:"s1-choice-7",point:["第5章 循环结构", "break与continue"],type:"choice", q:"下列说法中错误的是________", opts:[
 "只能在循环体内使用break语句",
 "在循环体内直接执行break，且没有更内层的循环或switch时，会提前结束该循环",
 "在while和do…while循环中，continue语句并没有使整个循环终止",
 "continue跳过本轮剩余语句，在for循环中接下来会执行更新表达式"], ans:"A",
 exp:"写一个没有循环的switch，case 1: break;也能合法地退出switch，所以“只能在循环体内”错了。continue会留下循环本身，在for中还会先执行更新表达式。"},

{id:"s1-choice-8",point:["第6章 数组与字符串", "二维数组下标与越界"],type:"choice", q:"若有说明 int a[3][4]; 则a数组元素的非法引用是________", opts:["a[0][2*1]","a[1][3]","a[4-2][0]","a[0][4]"], ans:"D",
 exp:"把下标分别核对。3行允许0到2，4列允许0到3。C的4-2正好是最后一行，D的列号4却要访问第5列，已经越过这一行。"},

{id:"s1-choice-9",point:["第6章 数组与字符串", "二维数组遍历与对角线"],type:"choice", q:"定义如下变量和数组，则下面语句的输出结果是________",
 code:`int k;
int a[3][3]={9,8,7,6,5,4,3,2,1};
for(k=0;k<3;k++) printf("%d",a[k][k]);`, opts:["753","951","963","741"], ans:"B",
 exp:"每3个数填一行，三行依次是987、654、321。两个下标都等于k，取的是从左上到右下的9、5、1。格式串只有%d，数字之间不会印出空格。"},

{id:"s1-choice-10",point:["第6章 数组与字符串", "字符数组与字符串赋值"],type:"choice", q:"下述对C语言字符数组的描述中错误的是________", opts:[
 "字符数组的下标从0开始",
 "字符数组中的字符串可以进行整体输入/输出",
 "可以在赋值语句中通过赋值运算符“=”对字符数组整体赋值",
 "字符数组可以存放字符串"], ans:"C",
 exp:"char s[8]=\"abc\";中的等号用于初始化。定义之后可以改s[0]，也可以用strcpy把字符复制进去，但不能再写s=\"abc\";。数组整体不能放在赋值号左边。"},

{id:"s1-choice-11",point:["第6章 数组与字符串", "字符串函数strlen与strcpy"],type:"choice", q:"阅读下列程序，执行后程序的运行结果为________",
 code:`#include <stdio.h>
#include <string.h>
int main(void){
    char a[30]="nice to meet you!";
    strcpy(a+strlen(a)/2, "you");
    printf("%s\\n", a);
}`, opts:[
 "nice to meet you you",
 "nice to",
 "meet you you",
 "nice to you"], ans:"D",
 exp:"算长度时别漏掉3个空格和叹号，strlen(a)是17。整数除法17/2得到8，前8个字符是\"nice to \"。strcpy从m的位置写入y、o、u和结束符，所以printf读到\"nice to you\"就停了。"},

{id:"s1-choice-12",point:["第7章 函数", "函数调用与形参"],type:"choice", q:"若已定义的函数有返回值，则以下关于该函数调用的叙述中错误的是________", opts:[
 "函数调用可以作为独立的语句存在",
 "函数调用可以作为一个函数的实参",
 "函数调用可以出现在表达式中",
 "函数调用可以作为一个函数的形参"], ans:"D",
 exp:"把定义和调用放在一起看。void g(int x)中的x是形参，g(f())中的f()是实参。f()能提供一个值，也可以单独执行、丢掉返回值，写进形参表的位置却需要参数声明。"},

{id:"s1-choice-13",point:["第6章 数组与字符串", "指针与字符数组的关系"],type:"choice", q:"若有下面的程序段：char s[]=\"china\"; char *p; p=s; 则下列叙述正确的是________", opts:[
 "s和p完全相同",
 "数组s中的内容和指针变量p中的内容相等",
 "s数组长度和p所指向的字符串长度相等",
 "*p与s[0]相等"], ans:"D",
 exp:"p=s把首元素的地址交给p，所以*p和s[0]读的是同一个字符'c'。数组里有5个字母和1个结束符，sizeof s是6，strlen(p)只数到5。p本身存的是地址。"},

{id:"s1-choice-14",point:["第8章 指针", "二级指针"],type:"choice", q:"已知 char **t; 则变量t是________", opts:["指向char变量的指针","指向指针的char变量","指向指针的指针","以上说法都不对"], ans:"C",
 exp:"从变量名往外读，先取一次*t得到char *，再取一次**t才得到char。例如char c, *p=&c, **t=&p;，t指向的是指针p。"},

{id:"s1-choice-15",point:["第9章 结构体与共用体", "结构体类型与变量"],type:"choice", q:"设有以下说明语句，则下面的叙述不正确的是________",
 code:`struct stu{
    int a;
    float b;
} stutype;`, opts:[
 "struct是结构体类型的关键字",
 "struct stu是用户定义的结构体类型",
 "stutype是用户定义的结构体类型名",
 "a和b都是结构体成员名"], ans:"C",
 exp:"把花括号里的成员暂时遮住，声明就像struct stu stutype;。前面的struct stu是类型，后面的stutype是变量，所以可以写stutype.a。要给类型另起名字才用typedef。"},

/* ===== 二、判断对错题 ===== */
{id:"s1-tf-1",point:["第1章 程序设计与C语言基础", "数据类型与存储类型"],type:"tf", q:"C语言中变量定义既有数据类型，又有存储类型。", ans:true,
 exp:"在函数内写static int count;，int决定能存什么值，static决定调用结束后这个对象还在不在。省去static写成int count;时，也有默认的存储类别。"},
{id:"s1-tf-2",point:["第3章 数据类型与运算符", "关系表达式与逻辑表达式"],type:"tf", q:"在C语言中，表达式 0<a<10 与表达式 a>0&&a<10 是等价的。", ans:false,
 exp:"试a=-1。C把0<a<10按(0<a)<10计算，第一步得到0，第二步0<10为真。另一式的a>0已经为假。要同时卡住两个边界，就得分别比较再用&&连接。"},
{id:"s1-tf-3",point:["第4章 选择结构", "switch-case与break穿透"],type:"tf", q:"在switch-case语句中，case语句必须与break语句配对使用。", ans:false,
 exp:"case只是入口。写成case 1: case 2: puts(\"ok\"); break;，1和2都能执行同一条输出。省去某个break，控制流就沿着代码继续往下走。"},
{id:"s1-tf-4",point:["第5章 循环结构", "for循环执行顺序"],type:"tf", q:"若变量已正确定义，在 for(i=1;i<=10;i++) s=s+i; 语句段中，每执行一次循环，语句 i=1 都需要执行一次。", ans:false,
 exp:"头两轮就能看出来。i=1只在进入for时执行，第一轮加完1，执行i++后直接检查2<=10。若每轮都重置成1，i就走不到11。"},
{id:"s1-tf-5",point:["第5章 循环结构", "do-while循环"],type:"tf", q:"执行到do-while循环时，即使第一次判断条件为假，循环体也会执行一次。", ans:true,
 exp:"把条件直接换成0，do { puts(\"A\"); } while(0);仍会输出一次A。执行顺序是先进入花括号，再走到末尾判断。"},
{id:"s1-tf-6",point:["第6章 数组与字符串", "数组名与整体赋值"],type:"tf", q:"正确定义数组之后，可以利用赋值符号“=”对数组名称赋值。", ans:false,
 exp:"int a[3], b[3];之后可以写a[0]=b[0];，却不能写a=b;。赋值要求左边是可修改的左值，数组本身不满足这个条件。"},
{id:"s1-tf-7",point:["第7章 函数", "值传递"],type:"tf", q:"用int变量作实参时，形参和实参共用同一个存储单元。", ans:false,
 exp:"假设n=5，调用void f(int x){ x=0; }时，x拿到5的副本。函数结束后n仍为5。若想改n，可以传&n，再通过指针写回。"},
{id:"s1-tf-8",point:["第1章 程序设计与C语言基础", "typedef类型别名"],type:"tf", q:"单独用typedef为已有类型取名会创建一种不同的新类型。", ans:false,
 exp:"写下typedef int Count;后，Count n;与int n;声明的变量类型相同。别名能说明n用来计数，编译器仍按int处理。"},
{id:"s1-tf-9",point:["第7章 函数", "static局部变量初始化"],type:"tf", q:"没有显式初始化的静态局部变量static int n，初值是0。", ans:true,
 exp:"例如函数体里写static int n; return ++n;，第一次调用返回1，第二次返回2。初始化只发生一次，后续调用沿用上次留下的值。"},
{id:"s1-tf-10",point:["第8章 指针", "指针赋值与类型匹配"],type:"tf", q:"相同类型的指针可以相互赋值，不同类型的指针不能相互赋值。", ans:false,
 exp:"只需找一组不同类型却能直接赋值的指针。写int n, *p=&n; void *v=p;，p是int *，v是void *，这次赋值在C中合法。一般的对象指针可以和void *相互转换，不能把规则说成所有不同类型都不行。"},

/* ===== 三、填空题 ===== */
{id:"s1-fill-1",point:["第3章 数据类型与运算符", "求余运算与奇偶判断"],type:"fill", q:"设y是int型，可正可负。用y%2与0比较，写出判断y为奇数的表达式________。", ans:["y%2!=0","0!=y%2","(y%2)!=0","0!=(y%2)","!(y%2==0)"],
 exp:"代入-3试一下。C的整数除法向0截断，-3/2是-1，余数也是-1。因此y%2==1会漏掉负奇数。偶数的余数一定为0，判断余数不为0就能同时覆盖正负奇数。"},

{id:"s1-fill-2",point:["第6章 数组与字符串", "字符串比较strcmp"],type:"fill", q:"当函数 strcmp(s1,s2) 的值为一个负整数时，说明字符串 s1 __________ 字符串 s2。", ans:["小于","<"],
 exp:"strcmp从左往右比较，遇到第一对不同的字节就能决定顺序。例如\"car\"和\"cat\"前两位一样，r排在t前，所以结果为负。只看符号，别假定一定返回-1。"},

{id:"s1-fill-3",point:["第6章 数组与字符串", "数组名与首地址"],type:"fill", q:"已定义int a[5]; int *p=a;。初始化时，a转换成数组的________。", ans:["首元素地址","起始地址","首地址","第一个元素的地址","首元素的地址","&a[0]","指向首元素的指针"],
 exp:"把int *p=a;换成int *p=&a[0];，p指向的位置不变。对比一下sizeof a，它计算整个数组的大小，此时a没有转换成指针。"},

{id:"s1-fill-4",point:["第6章 数组与字符串", "二维数组初始化"],type:"fill", q:"设 int a[2][3]={{2},{3}}; 则数组元素 __________ 的值为3。", ans:["a[1][0]"],
 exp:"两层花括号给出了两行。第一行是2、0、0，第二行是3、0、0。下标从0开始，第二行第一列就是a[1][0]。"},

{id:"s1-fill-5",point:["第2章 算法与控制结构", "结构化程序三种控制结构"],type:"fill", q:"结构化程序规定的三种基本控制结构是顺序、选择及 __________ 结构。", ans:["循环"],
 exp:"顺序解决先做什么，选择解决走哪一条路。把1加到100还需要重复做加法，这就是循环，常用for或while来写。"},

{id:"s1-fill-6",point:["第4章 选择结构", "if与switch分支结构"],type:"fill", q:"C语言中可以使用 if 语句和 __________ 语句来实现分支结构。", ans:["switch"],
 exp:"判断分数是否及格，用if判断范围很直接。根据菜单编号1、2、3分别执行命令时，可以让switch按编号跳到对应的case。"},

{id:"s1-fill-7",point:["第7章 函数", "局部变量与全局变量"],type:"fill", q:"从作用域角度划分，变量可以划分为局部变量和 __________ 变量。", ans:["全局","外部","全局变量","外部变量"],
 exp:"在所有函数外定义的int n;具有文件作用域，课本称为全局变量。在函数体内再定义一个n，内层的同名变量会暂时遮住外层的n。"},

{id:"s1-fill-8",point:["第8章 指针", "指针与取地址运算"],type:"fill", q:"若有定义 int *p,a; 则能使指针变量p指向变量a的语句是 __________。", ans:["p=&a;"],
 exp:"p存放int对象的地址，&a正好提供一个这样的地址。写成*p=a是向p已经指向的位置写入数值，不能用来建立指向关系。"},

{id:"s1-fill-9",point:["第7章 函数", "函数调用实参个数"],type:"fill", q:"已知f的参数个数固定。调用f(a, b, f(a+b, a-b, c));时，f有________个形参。", ans:["3","三"],
 exp:"只数同一层括号里的分隔逗号。外层的三个实参是a、b和内层f的返回值。内层也传了三个实参，嵌套调用整体只占外层一个位置。"},

{id:"s1-fill-10",point:["第7章 函数", "static局部变量存储"],type:"fill", q:"函数返回后仍保留原值，下次调用能接着用的局部变量属于________存储类别。", ans:["static","静态","静态局部","静态存储","静态变量","静态局部变量"],
 exp:"例如在函数里定义static int times;，每次调用都执行times++，就能累计调用次数。名字只在函数里可见，变量却在整个程序运行期间存在。"},

/* ===== 四、程序运行结果题 ===== */
{id:"s1-output-1",point:["第5章 循环结构", "循环与字符输出"],type:"output", q:"阅读下面程序，写出程序运行结果。",
 code:`#include <stdio.h>
int main(void){
    char a, b;
    for(a='0', b='9'; a<b; a++, b--)
        printf("%c%c", a, b);
    printf("\\n");
}`, ans:["0918273645"],
 exp:"从两头向中间写出每轮的(a,b)，依次是(0,9)、(1,8)、(2,7)、(3,6)、(4,5)。接着a变成'5'，b变成'4'，条件不成立。%c%c会把每一对紧挨着印出来。"},

{id:"s1-output-2",point:["第4章 选择结构", "switch穿透"],type:"output", q:"采用ASCII编码，输入字母A，写出程序的输出。",
 code:`#include <stdio.h>
int main(void){
    char a;
    a = getchar();
    switch(a){
        case 65: printf("%c", 'A');
        case 66: printf("%c", 'B');
        default: printf("%s\\n", "other");
    }
}`, ans:["ABother"],
 exp:"A的编码是65，从case 65开始先输出A。后面没有break，程序接着输出B、other，中途不会重新拿a和66比一次。换行在最后。"},

{id:"s1-output-3",point:["第5章 循环结构", "continue与循环累加"],type:"output", q:"阅读下面程序，写出程序的输出结果。",
 code:`#include <stdio.h>
int main(void){
    int i, k=0, a=0, b=0;
    for(i=1; i<=4; i++){
        k++;
        if(k%2==0){
            a = a + k;
            continue;
        }
        b = b + k;
        a = a + k;
    }
    printf("k=%d a=%d b=%d\\n", k, a, b);
}`, ans:["k=4 a=10 b=4"],
 exp:"k每轮加1。偶数轮先把k加到a，再用continue跳过后面的语句。奇数轮给a、b各加一次。因此a收下1+2+3+4，b只收下1+3，最后k=4。"},

{id:"s1-output-4",point:["第6章 数组与字符串", "一维数组递推"],type:"output", q:"阅读下面语句，写出程序的输出结果。",
 code:`#include <stdio.h>
int main(void){
    int i, n[5]={0};
    for(i=1; i<=4; i++){
        n[i] = n[i-1]*2 + 1;
        printf("%d ", n[i]);
    }
    printf("\\n");
}`, ans:["1 3 7 15"],
 exp:"n[0]从0开始。每轮用刚算好的前一项乘2再加1，依次得到1、3、7、15。printf在赋值之后，所以开头的0不会输出。"},

{id:"s1-output-5",point:["第7章 函数", "static局部变量"],type:"output", q:"阅读下面语句，写出程序的输出结果。",
 code:`#include <stdio.h>
void fun(void){
    static int a=0;
    a += 2;
    printf("%d ", a);
}
int main(void){
    int cc;
    for(cc=1; cc<4; cc++) fun();
    printf("\\n");
}`, ans:["2 4 6"],
 exp:"第一次调用时a从0加到2。因为a是静态局部变量，第二次从2接着加，第三次从4接着加。cc取1、2、3，一共输出三次。"},

{id:"s1-output-6",point:["第8章 指针", "指针作函数参数"],type:"output", q:"阅读下面语句，写出程序的输出结果。",
 code:`#include <stdio.h>
void fun(int x, int y, int *p, int *q){
    *p = x*y;
    *q = x/y;
}
int main(void){
    int a, b, c, d;
    a=4; b=3;
    fun(a, b, &c, &d);
    printf("%d,%d\\n", c, d);
}`, ans:["12,1"],
 exp:"实参&c和&d分别交给p、q，所以*p=x*y把12写入c。x和y都是int，4/3只留下整数商1，写入d。两个值之间有一个逗号。"},

{id:"s1-output-7",point:["第8章 指针", "指针遍历字符串"],type:"output", q:"写出程序运行结果。",
 code:`#include <stdio.h>
int main(void){
    char str[]="123", *ps=str;
    while(*ps) ps++;
    while(ps > str)
        puts(--ps);
}`, ans:["3\n23\n123"],
 exp:"第一个循环停在结束符上。第一次先把指针退到'3'再调用puts，第二次从'2'开始，第三次从'1'开始。puts每次都会一直输出到结束符前，并自动换行。"},

{id:"s1-output-8",point:["第9章 结构体与共用体", "结构体值传递"],type:"output", q:"阅读下面语句，写出程序的输出结果。",
 code:`#include <stdio.h>
struct ty{
    int data;
    char c;
};
void fun(struct ty b);
int main(void){
    struct ty a={30, 'x'};
    fun(a);
    printf("%d%c", a.data, a.c);
}
void fun(struct ty b){
    b.data = 20;
    b.c = 'y';
}`, ans:["30x"],
 exp:"fun(a)把整个结构体的值复制给b。改成20和'y'的是b的两个成员，main里的a仍是30和'x'。%d和%c之间没有分隔符。"},

/* ===== 五、程序填空题 ===== */
{id:"s1-codefill-1",point:["第6章 数组与字符串", "数组与循环：斐波那契数列"],type:"codefill", q:"从0、1开始，输出斐波那契数列的前20项，每行5项。",
 code:`#include <stdio.h>
int main(void){
    int f, f1, f2, i;
    f1 = 0; f2 = 1;
    printf("%6d, %6d,", f1, f2);
    for(i=3; i<=20; i++){
        f = {{1}};
        printf("%6d, ", f);
        if({{2}})  printf("\\n");
        f1 = f2;
        f2 = {{3}};
    }
}`,
 blanks:[{a:["f1+f2","f2+f1"]},
         {a:["i%5==0","!(i%5)","0==i%5","(i%5)==0"]},
         {a:["f"]}],
 exp:"第3项开始，f1和f2始终是前两项。先算出f，再用i检查刚输出的是否是第5、10、15、20项。更新时f1已经等于旧f2，所以最后必须把新算的f交给f2，否则下一轮会把同一个数加两遍。"},

{id:"s1-codefill-2",point:["第5章 循环结构", "循环求最值"],type:"codefill", q:"输入至少一个非负成绩，遇负数结束。输出最高分和最低分。",
 code:`#include <stdio.h>
int main(void){
    float x, amax, amin;
    scanf("%f", &x);
    amax = x;
    amin = x;
    while({{1}}){
        if(x > amax) amax = x;
        else if({{2}}) amin = x;
        scanf("%f", &x);
    }
    printf("\\namax=%f\\namin=%f\\n", amax, amin);
}`,
 blanks:[{a:["x>=0","0<=x","x>=0.0","x>=0.0f","0.0<=x"]},
         {a:["x<amin","amin>x","x<=amin","amin>=x"]}],
 exp:"用80、0、95、-1试跑。0是有效成绩，必须进入循环把amin改成0，下一轮才读得到95。若写x>0，就会停在0，最高分和最低分都错。"},

{id:"s1-codefill-3",point:["第6章 数组与字符串", "字符串反转"],type:"codefill", q:"将字符串str原地反转。",
 code:`#include <stdio.h>
#include <string.h>
int main(void){
    int i, j, {{1}};
    char str[]={"1234567"};
    for(i=0, j=strlen(str){{2}}; i<j; i++, j--){
        k = str[i];
        str[i] = str[j];
        str[j] = k;
    }
    printf("%s\\n", str);
}`,
 blanks:[{a:["k"]},
         {a:["-1"]}],
 exp:"先把左边字符暂存到k，才能用右边字符覆盖它。strlen(str)是7，下标7处是结束符，最后一个数字在下标6，所以j从长度减1开始。两端向中间交换，得到7654321。"},

{id:"s1-codefill-4",point:["第6章 数组与字符串", "二维数组对角线求和"],type:"codefill", q:"分别计算3×3数组arr的主对角线和副对角线元素之和。",
 code:`#include <stdio.h>
int main(void){
    int arr[3][3]={2,3,4,8,3,2,7,9,8}, a=0, b=0, i, j;
    for(i=0; i<3; i++)
        for(j=0; j<3; j++)
            if({{1}}) a = a + arr[i][j];
    for(i=0; i<3; i++)
        for({{2}}; j>=0; j--)
            if({{3}}) b = b + arr[i][j];
    printf("%d,%d\\n", a, b);
}`,
 blanks:[{a:["i==j","j==i"]},
         {a:["j=2"]},
         {a:["i+j==2","j+i==2","j==2-i","i==2-j"]}],
 exp:"主对角线行列下标相同，和为2+3+8=13。副对角线从右上角出发，列号从2倒数，坐标依次是(0,2)、(1,1)、(2,0)，下标之和恒为2。副对角线的和为4+3+7=14。"},

{id:"s1-codefill-5",point:["第7章 函数", "二维数组作函数参数"],type:"codefill", q:"select在N行M列的数组里找出最大值，用返回值给出最大值，通过指针传回行下标。",
 code:`#include <stdio.h>
#define N 3
#define M 3
int select(int a[N][M], int *n){
    int i, j, row=0, colum=0;
    for(i=0; i<N; i++)
        for(j=0; j<M; j++)
            if(a[i][j] > a[row][colum]){ row=i; colum=j; }
    *n = {{1}};
    return {{2}};
}
int main(void){
    int a[N][M]={9,11,23,6,1,15,9,17,20}, max, n;
    max = select(a, &n);
    printf("max=%d,line=%d\\n", max, n);
}`,
 blanks:[{a:["row"]},
         {a:["a[row][colum]"]}],
 exp:"扫描时row和colum记录当前最大元素的位置。调用处把&n传进来，所以*n=row会把行号写回去，return则取出该位置的元素。样例最大值23位于第0行第2列，输出的行号是0。"},

{id:"s1-codefill-6",point:["第8章 指针", "指针与字符串比较"],type:"codefill", q:"比较两个ASCII字符串s和t。相等时返回0，否则返回第一对不同字符的编码之差。",
 code:`int my_cmp(char *s, char *t){
    while({{1}}){
        if(*s == '\\0') return 0;
        ++s; ++t;
    }
    return {{2}};
}`,
 blanks:[{a:["*s==*t","*t==*s"]},
         {a:["*s-*t"]}],
 exp:"只要当前字符相同，就让两个指针一起前进。若相同的恰好是结束符，说明两串同时结束，直接返回0。遇到不同字符时按s减t的顺序相减，例如\"car\"和\"cat\"在末位得到-2。"},

{id:"s1-codefill-7",point:["第8章 指针", "指针与子串匹配"],type:"codefill", q:"判断字符串p中是否含有子串q，包含返回1，否则返回0。空串是任意字符串的子串。",
 code:`int fun(char *p, char *q){
    char *s, *start;
    if(*q == '\\0') return 1;
    while(*p != '\\0'){
        start = p;
        {{1}};
        while({{2}}){
            s++; p++;
        }
        if(*s == '\\0')
            return 1;
        p = start;
        {{3}};
    }
    return 0;
}`,
 blanks:[{a:["s=q"]},
         {a:["*s!='\\0'&&*s==*p","*s==*p&&*s!='\\0'","*s&&*s==*p","*s==*p&&*s","*s!=0&&*s==*p"]},
         {a:["p++","++p","p+=1","p=p+1"]}],
 exp:"在\"aaab\"里找\"aab\"。从第一个a开始，前两位能对上，第三位失败。这时要退回本轮起点，再向后挪一位，否则会跳过真正的匹配。每轮用s=q从子串首字符重新比，s走到结束符就表示整个子串匹配成功。"}
];

export default SET1;
