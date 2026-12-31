/* 练习2，题目id用于关联本地答题记录。 */
const SET2 = [
/* ===== 一、单项选择题 ===== */
{id:"s2-choice-1",point:["第7章 函数", "函数定义与调用"],type:"choice", q:"以下叙述中正确的是________", opts:[
 "构成C程序的基本单位是函数",
 "可以在一个函数中定义另一个函数",
 "main()函数必须放在其它函数之前",
 "所有被调用的函数一定要在调用之前进行定义"], ans:"A",
 exp:"同一个程序可以把main写在前面，先声明int f(int);，等main结束后再定义f。这样既能调用f，也不用把f的定义塞进main里。标准C允许函数相互调用，函数的定义彼此独立。"},

{id:"s2-choice-2",point:["第3章 数据类型与运算符", "自增运算符与整除"],type:"choice", q:"设有 int x=11，则表达式 (x++ * 1/3) 的值是________", opts:["11","12","3","4"], ans:"C",
 exp:"乘除同级，从左往右算。x++交给乘法的是11，表达式变成11*1/3。三个操作数都是整数，11除以3得到3。x本身在这条表达式结束后才是12，别把它当作表达式的值。"},

{id:"s2-choice-3",point:["第4章 选择结构", "switch表达式类型"],type:"choice", q:"下面哪一组类型都可以用作switch的控制表达式？", opts:["float, int","float, int, char","int, char","char, double"], ans:"C",
 exp:"看每一组里有没有浮点类型。switch要求整数类型，char可以经过整数提升来参与判断，因此switch(ch)配case 'A'很常见。含float或double的三组都不满足。"},

{id:"s2-choice-4",point:["第5章 循环结构", "while条件中的赋值"],type:"choice", q:"设有程序段 int k=10; while(k=0) k=k-1; 则下面描述中正确的是________", opts:["while循环执行10次","循环体语句一次也不执行","循环是无限循环","循环体语句执行一次"], ans:"B",
 exp:"条件里的单个等号先把0写入k，这个赋值表达式本身的值也是0。while第一次判断就停止，所以循环体执行0次。若改成k!=0，才会从10一路减到0。"},

{id:"s2-choice-5",point:["第6章 数组与字符串", "字符数组存储长度"],type:"choice", q:"设有数组定义 char array[]=\"China\"; 则数组array所占的存储空间为________", opts:["4个字节","5个字节","6个字节","7个字节"], ans:"C",
 exp:"先数出C、h、i、n、a五个字符。方括号里没有写容量，编译器还会为末尾的'\\0'分配一个位置。因此sizeof array是6，strlen(array)是5。"},

{id:"s2-choice-6",point:["第7章 函数", "函数形参与实参"],type:"choice", q:"按C11的函数原型写法，以下关于函数参数的说法错误的是________", opts:[
 "实参可以是常量，变量或表达式",
 "形参可以是常量，变量或表达式",
 "在函数定义中要指明形参的类型",
 "形参与实参的类型应相同或赋值兼容"], ans:"B",
 exp:"int f(int x)中，x是接收参数值的形参。调用时可以写f(3)或f(a+1)。把3或a+1挪到定义里，就不能用它们声明一个接收值的参数。"},

{id:"s2-choice-7",point:["第8章 指针", "指针与数组作函数参数"],type:"choice", q:"下列程序执行后的输出结果是________",
 code:`#include <stdio.h>
void func(int *a, int b[]){
    b[0] = *a + 6;
}
int main(void){
    int a, b[5];
    a=0; b[0]=3;
    func(&a, b);
    printf("%d\\n", b[0]);
}`, opts:["6","7","8","9"], ans:"A",
 exp:"func收到的是a的地址和数组b的首元素地址。*a读出0，函数把0+6直接写进b[0]，原来的3被覆盖。回到main读到的也是这个位置。"},

{id:"s2-choice-8",point:["第8章 指针", "行指针与二维数组"],type:"choice", q:"已知int s[3][3], (*p)[3]; p=s;，下列哪个表达式直接表示数组中的一个int元素？", opts:["p+1","*(p+1)","p[1][2]","*(p+1)+2"], ans:"C",
 exp:"p每加1就跨过一整行。*(p+1)得到第2行，再加2得到该行第3个数的地址。要取数还需解引用，*(*(p+1)+2)正好等于p[1][2]。"},

{id:"s2-choice-9",point:["第8章 指针", "指针解引用与赋值"],type:"choice", q:"对下面语句描述正确的是________",
 code:`double r=99, *p=&r;
*p=r;`, opts:[
 "以下两处的*p含义相同，都说明给指针变量p赋值",
 "在 double r=99, *p=&r; 中，把r的地址赋值给了p所指的存储单元",
 "语句 *p=r; 把变量r的值赋给指针变量p",
 "语句 *p=r; 取变量r的值放回r中"], ans:"D",
 exp:"声明里的*属于类型，*p=&r这部分让指针p保存r的地址。下一行的*才是解引用，把左边的*p换成它指向的r，整句就是r=r，指针没有移动。"},

{id:"s2-choice-10",point:["第8章 指针", "函数返回指针"],type:"choice", q:"在说明语句 int *fun(); 中，标识符fun代表的是________", opts:[
 "一个用于指向整型数据的指针变量",
 "一个用于指向一维数组的行指针",
 "一个用于指向函数的指针变量",
 "一个返回值为指针型的函数名"], ans:"D",
 exp:"从fun开始，先遇到右侧的()，所以fun是函数。再向左读int *，得到返回类型。若想声明函数指针，要让星号先和名字结合，写int (*fun)();。"},

{id:"s2-choice-11",point:["第9章 结构体与共用体", "结构体类型与变量"],type:"choice", q:"设有以下说明语句，对它的叙述错误的是________",
 code:`struct ex{
    int x;
    float y;
    char z;
} example;`, opts:[
 "struct是结构体类型的关键字",
 "example是结构体类型名",
 "x, y, z都是结构体成员名",
 "struct ex是结构体类型"], ans:"B",
 exp:"可以用struct ex other;再定义一个同类变量，也可以写example.x访问成员。这说明结构体类型是struct ex，example是这次声明创建的对象。"},

{id:"s2-choice-12",point:["第8章 指针", "野指针与字符指针赋值"],type:"choice", q:"已声明局部变量char *p, ch;。假设内存分配和输入均成功，哪组语句仍有错？", opts:[
 "p=&ch; scanf(\"%c\", p);",
 "p=(char *)malloc(1); *p=getchar();",
 "*p=getchar(); p=&ch;",
 "p=&ch; *p=getchar();"], ans:"C",
 exp:"按执行顺序找第一次写入。C在p还没有指向有效对象时就执行*p=getchar()，下一句再给p赋地址已经晚了。A、D先让p指向ch，B先为一个字符分配了空间。"},

{id:"s2-choice-13",point:["第8章 指针", "指针遍历字符串求长度"],type:"choice", q:"下面函数 st 的功能是________",
 code:`int st(char *s){
    char *q = s;
    while(*q != '\\0') q++;
    return(q - s);
}`, opts:[
 "检查字符串中是否含有空字符",
 "生成一个新的字符串q，字符串q是从字符串s的尾部到头部排列的",
 "将字符串s中的非空字符的ASCII码值增1",
 "计算字符串s的长度"], ans:"D",
 exp:"q起初和s指向同一个字符。每遇到一个非零字符，q就前进一步，最后停在'\\0'上。两个指针相减得到走过的字符数。例如\"abc\"的结束符在下标3，返回3。"},

{id:"s2-choice-14",point:["第9章 结构体与共用体", "结构体成员引用"],type:"choice", q:"下面对结构体成员age引用错误的是________",
 code:`struct student { int age; int num; } stu, *p;
p = &stu;`, opts:["stu.age","stu->age","p->age","(*p).age"], ans:"B",
 exp:"点号左边放结构体对象，箭头左边放结构体指针。p=&stu以后，p->age等价于(*p).age，也就是stu.age。stu本身已经是对象，不能再写stu->age。"},

{id:"s2-choice-15",point:["第7章 函数", "值传递与形参实参"],type:"choice", q:"调用函数时，用int变量给int形参传值。以下说法正确的是________", opts:[
 "函数实参和对应形参共同占用同一存储单元",
 "函数实参和对应形参分别占用不同的存储单元",
 "同名的实参和形参占用同一存储单元",
 "形参只是形式上存在，并不占用具体的存储单元"], ans:"B",
 exp:"设调用者有int x=2;，函数定义为void f(int x){ x++; }。即使两处都叫x，传进去的也只是数值2，函数里增加的是它自己的那一份，调用者仍然读到2。"},

/* ===== 二、判断对错题 ===== */
{id:"s2-tf-1",point:["第3章 数据类型与运算符", "类型转换与赋值截断"],type:"tf", q:"采用ASCII编码，a是int型。执行a='A'+1.6;后，a的值为67。", ans:false,
 exp:"'A'的编码是65，和1.6相加得到66.6。赋给int时舍去小数部分，留下66。这里没有四舍五入。"},
{id:"s2-tf-2",point:["第7章 函数", "局部变量屏蔽全局变量"],type:"tf", q:"在同一个源文件中，外部变量与局部变量同名，则在局部变量的作用范围内，外部变量不起作用。", ans:true,
 exp:"假设文件开头有int x=1;，在函数内又写了int x=2;。从这个局部声明开始，到它所在的块结束，直接使用x读到的都是2。离开这块后，外面的x仍然是1。"},
{id:"s2-tf-3",point:["第10章 预处理与文件", "文件包含嵌套"],type:"tf", q:"C语言中的文件包含是不可以嵌套的。", ans:false,
 exp:"main.c可以包含a.h，a.h又可以包含b.h。预处理器在展开a.h时会继续处理其中的#include，所以允许嵌套。头文件里常见的条件编译用来避免重复展开。"},
{id:"s2-tf-4",point:["第6章 数组与字符串", "数组名的常量属性"],type:"tf", q:"数组名代表数组的开始地址，所以数组名可以使用++和--运算符。", ans:false,
 exp:"对int a[3], *p=a;执行p++可以改变指针变量p的值。若写a++就需要把新地址写回数组a，数组名不提供这样一个可修改的指针变量。"},
{id:"s2-tf-5",point:["第8章 指针", "指针移动与printf格式"],type:"tf", q:"执行char *s=\"abcde\"; s+=2; printf(\"%d\",s);会输出字符c。", ans:false,
 exp:"s移动后指向'c'，但传给printf的仍是指针。%d要求int，类型不匹配会导致未定义行为。要印一个字符写printf(\"%c\",*s)，要印剩下的cde写printf(\"%s\",s)。"},
{id:"s2-tf-6",point:["第9章 结构体与共用体", "结构体嵌套"],type:"tf", q:"结构体的成员也可以是结构体类型。", ans:true,
 exp:"例如先定义struct Date，再在struct Student里写struct Date birth;。这样一个学生对象里就包含完整的日期对象，可以用stu.birth.year访问年份。"},
{id:"s2-tf-7",point:["第6章 数组与字符串", "二维数组初始化与行数"],type:"tf", q:"设有数组定义 int a[][4]={0,0,0,0,0}; 则数组的行数为2。", ans:true,
 exp:"每行能装4个数。前4个0填满第一行，第5个0占第二行第一格，剩下3格自动补0。因此编译器推得的完整类型是int[2][4]。"},
{id:"s2-tf-8",point:["第7章 函数", "局部变量与全局变量同名"],type:"tf", q:"在C程序中局部变量不能与全局变量同名。", ans:false,
 exp:"同名是否合法要看作用域。文件作用域下的count和函数体内的count可以并存。内层声明会遮住外层名字，直到离开这一层花括号。"},
{id:"s2-tf-9",point:["第7章 函数", "函数返回值类型"],type:"tf", q:"C语言规定，函数返回值的类型是由return语句中表达式类型决定。", ans:false,
 exp:"写int f(void){ return 3.9; }，返回表达式是double，调用者拿到的却是int值3。函数头规定返回类型，return后面的值要按它转换。"},
{id:"s2-tf-10",point:["第7章 函数", "static局部变量的作用域与生存期"],type:"tf", q:"把函数块内的普通int变量改成static int后，生存期延长，名字的作用域不变。", ans:true,
 exp:"假设在函数f里声明static int n;。再次调用f时还能读到n上次的值，说明对象一直存在。另一个函数却不能直接使用这个局部名字，可见范围仍限于原来的块。"},

/* ===== 三、填空题 ===== */
{id:"s2-fill-1",point:["第3章 数据类型与运算符", "条件运算符与自增"],type:"fill", q:"如果 a=4, b=3，那么表达式 a++>b ? a : b 的值是 __________。", ans:["5"],
 exp:"先用a的旧值4与3比较，条件为真。进入问号后的分支前，自增已经完成，因此这里再次读取a得到5。"},

{id:"s2-fill-2",point:["第10章 预处理与文件", "预处理功能与宏定义"],type:"fill", q:"C语言提供的主要预处理功能有 __________、文件包含和条件编译。", ans:["宏定义","宏替换","宏"],
 exp:"#define N 10让预处理器把后面出现的宏名N替换成10。和它并列的#include负责引入文件，#if等负责决定哪一段参加编译。"},

{id:"s2-fill-3",point:["第6章 数组与字符串", "二维数组初始化"],type:"fill", q:"设 int a[2][3]={{2},{3}}; 则数组元素 __________ 的值为3。", ans:["a[1][0]"],
 exp:"每对内层花括号从新的一行开始，3不会接在2的右边。实际两行是{2,0,0}和{3,0,0}，所以3的行号为1、列号为0。"},

{id:"s2-fill-4",point:["第8章 指针", "指针与二维数组地址"],type:"fill", q:"若有定义 int a[3][2]={2,4,6,8,10,12}; 则 *(a[1]+1) 的值是 __________。", ans:["8"],
 exp:"每行两个数，a[1]对应第二行{6,8}。a[1]+1指向这一行的第二个元素，最前面的*取出它的值8。"},

{id:"s2-fill-5",point:["第8章 指针", "指针算术运算"],type:"fill", q:"已知int (*p)(int);。p指向________，因此标准C不允许对p做++或--运算。", ans:["函数","函数代码","函数体"],
 exp:"p右边的(int)给出参数类型，所以p指向一个函数。对象数组里可以从一个元素走到下一个元素，函数指针却没有“相邻数组元素”这一层含义，不能用p++移动。"},

{id:"s2-fill-6",point:["第3章 数据类型与运算符", "逻辑运算符优先级"],type:"fill", q:"设 a=3, b=4, c=5，则逻辑表达式 a || b+c && b==c 的值是 __________。", ans:["1"],
 exp:"逻辑或先判断左边的a。3已经是真，右边整个b+c && b==c都不用计算。逻辑运算的结果只有0和1，不能直接把a的值3填进去。"},

{id:"s2-fill-7",point:["第8章 指针", "指针访问数组元素"],type:"fill", q:"执行完 int a[]={1,2,3,4,5,6}, *p; p=a; *(p+3)+=2; 后，*(p+3) 的值是 __________。", ans:["6"],
 exp:"p指向a[0]，所以*(p+3)就是a[3]，原值为4。+=2会把6写回这个位置。变的是数组元素，p仍指向开头。"},

{id:"s2-fill-8",point:["第2章 算法与控制结构", "结构化程序三种控制结构"],type:"fill", q:"结构化程序规定的三种基本控制结构是顺序、选择及 __________ 结构。", ans:["循环","重复"],
 exp:"如果要读十个分数，顺序结构得把输入语句写十遍。用for让同一条语句执行十次，就用到了第三种基本结构。"},

{id:"s2-fill-9",point:["第7章 函数", "局部变量与全局变量"],type:"fill", q:"从作用域角度划分，变量可以划分为局部变量和 __________ 变量。", ans:["全局","外部","全局变量","外部变量"],
 exp:"题目按名字在哪里可见来分。定义在所有函数之外的是全局变量。容易混淆的static谈的是存储类别，一个静态局部变量仍然是局部变量。"},

{id:"s2-fill-10",point:["第7章 函数", "递归函数"],type:"fill", q:"直接或间接调用 __________ 的函数被称为递归函数。", ans:["自己","自身","本身","函数自身","它自己","该函数本身"],
 exp:"f调用f是直接递归。f调用g、g又调用f，同样回到了起点，属于间接递归。判断时可以沿着函数调用关系找一圈。"},

/* ===== 四、程序运行结果题 ===== */
{id:"s2-output-1",point:["第7章 函数", "局部变量与全局变量作用域"],type:"output", q:"写出程序的运行结果。",
 code:`#include <stdio.h>
int d=1;
void fun(int p){
    int d=5;
    d += p;
    printf("%d,", d);
}
int main(void){
    int a=3;
    fun(a);
    d += a;
    printf("%d\\n", d);
}`, ans:["8,4"],
 exp:"先把两个d分开写。fun里的d从5开始，加上参数3后输出8。main里没有局部d，用的是文件开头的1，接着加3得到4。第一个printf已经印出了逗号。"},

{id:"s2-output-2",point:["第5章 循环结构", "嵌套循环"],type:"output", q:"运行下面程序，写出输入为3时的程序运行结果。",
 code:`#include <stdio.h>
int main(void){
    int i, j, n;
    scanf("%d", &n);
    for(i=1; i<=4; i++){
        for(j=1; j<=i; j++)
            printf("*");
        printf("\\n");
    }
}`, ans:["*\n**\n***\n****"],
 exp:"输入3只给n赋了值，外层循环的条件却是i<=4，根本没有用n。i从1走到4，每行内层循环印i个星号，然后换行。若想按输入打印3行，才要把4改成n。"},

{id:"s2-output-3",point:["第6章 数组与字符串", "二维数组与对角线"],type:"output", q:"写出程序的运行结果。",
 code:`#include <stdio.h>
int main(void){
    int a[3][3]={1,2,3,4,5,6,7,8,9};
    int i, s=0;
    for(i=0; i<=2; i++) s = s + a[i][i];
    printf("%d ", s);
    for(i=0; i<=2; i=i+2) printf("%d ", a[i][2-i]);
}`, ans:["15 3 7"],
 exp:"第一个循环沿主对角线求和，1+5+9=15。第二个循环每次让i增加2，只取i=0和2，对应右上角3和左下角7，中间的5不会再打印。"},

{id:"s2-output-4",point:["第6章 数组与字符串", "字符数组元素后移"],type:"output", q:"写出程序的运行结果。",
 code:`#include <stdio.h>
int main(void){
    char c[6]="abcd", *p;
    p = c+4;
    do{
        *p = *(p-1);
    }while(--p != c);
    puts(c);
}`, ans:["aabcd"],
 exp:"c有6格，初始化后末尾有两个零字符。从下标4开始向前复制，d、c、b、a依次被写入下标4、3、2、1。原来的c[0]还是a，c[5]仍是结束符，合起来就是aabcd。"},

{id:"s2-output-5",point:["第10章 预处理与文件", "命令行参数argc与argv"],type:"output", q:"程序经编译链接生成可执行文件 s.exe，在命令行键入 S  AA  BB  CC 回车后，写出输出结果。",
 code:`#include <stdio.h>
int main(int argc, char *argv[]){
    while(--argc) printf("%s", argv[argc]);
    printf("\\n");
}`, ans:["CCBBAA"],
 exp:"程序名也占一个参数，所以argc起初是4。条件里先执行--argc，再拿结果作下标，依次访问argv[3]、argv[2]、argv[1]。减到0就退出，程序名不会打印。%s之间也没有空格。"},

{id:"s2-output-6",point:["第7章 函数", "递归函数与数组求和"],type:"output", q:"写出程序运行结果。",
 code:`#include <stdio.h>
int func(int a[], int n){
    if(n > 0)
        return a[n-1] + func(a, n-1);
    else
        return 0;
}
int main(void){
    int x, num[5]={1,3,5,7,9};
    x = func(num, 5);
    printf("%d\\n", x);
}`, ans:["25"],
 exp:"把func(a,n)展开一次，就少一个元素。n=5取a[4]的9，接着取7、5、3、1，直到n=0返回0。各层相加得到25。"},

{id:"s2-output-7",point:["第6章 数组与字符串", "字符数组与数字字符处理"],type:"output", q:"写出程序的运行结果。",
 code:`#include <stdio.h>
int func(char a[][8]){
    int s=0, i, j;
    for(i=0; i<2; i++)
        for(j=0; a[i][j]>='0' && a[i][j]<='9'; j+=1)
            s = 10*s + a[i][j] - '0';
    return s;
}
int main(void){
    char ch[2][8]={"12abc3", "45de67"};
    printf("%d\\n", func(ch));
}`, ans:["1245"],
 exp:"第1行依次读入'1'、'2'，碰到a便退出内层循环，尾部的3被跳过。换行时s没清零，所以在12上继续做12×10+4和124×10+5，得到1245。"},

{id:"s2-output-8",point:["第7章 函数", "static局部变量与数组"],type:"output", q:"写出程序的运行结果。",
 code:`#include <stdio.h>
void fun(int *s){
    static int j=0;
    do{
        s[j] += s[j+1];
    }while(++j < 2);
}
int main(void){
    int k, a[10]={1,2,3,4,5};
    for(k=1; k<3; k++)
        fun(a);
    for(k=0; k<5; k++)
        printf("%d", a[k]);
}`, ans:["35745"],
 exp:"第一次调用把a[0]改为3、a[1]改为5，退出时静态变量j已经是2。第二次仍从2开始，do先执行一次，把a[2]改为3+4=7，才检查++j<2。最后五个数连写为35745。"},

/* ===== 五、程序填空题 ===== */
{id:"s2-codefill-1",point:["第5章 循环结构", "continue筛选"],type:"codefill", q:"依次输出1到100中不能被3整除的数，包含两个端点。",
 code:`#include <stdio.h>
int main(void){
    int n;
    for(n=1; {{1}}; n++){
        if({{2}})
            {{3}};
        printf("%d  ", n);
    }
}`,
 blanks:[{a:["n<=100","n<101","100>=n","101>n"]},
         {a:["n%3==0","!(n%3)","0==n%3","(n%3)==0"]},
         {a:["continue"]}],
 exp:"循环从1开始，最后还要输出100。if后面的语句会跳过printf，所以条件应挑出不想打印的数，也就是余数为0的数。用continue只跳过当前的3、6、9等，若用break，到3就会彻底停下。"},

{id:"s2-codefill-2",point:["第7章 函数", "函数调用与交替求和"],type:"codefill", q:"调用fun计算1-2+3-4+…+9-10并输出结果。",
 code:`#include <stdio.h>
int fun(int n){
    int m=0, f=1, i;
    for(i=1; {{1}}; i++){
        m += i*f;
        f = {{2}};
    }
    return m;
}
int main(void){
    printf("m=%d\\n", {{3}});
}`,
 blanks:[{a:["i<=n","i<n+1","n>=i"]},
         {a:["-f","(-1)*f","-1*f","f*(-1)"]},
         {a:["fun(10)"]}],
 exp:"f从1开始，表示第一项取正号。加完一项就让f变号，下一项自然取相反的符号。上限n也要参与，所以写i<=n。调用fun(10)后，每两项相加都是-1，五对共-5。"},

{id:"s2-codefill-3",point:["第6章 数组与字符串", "字符数组分类统计"],type:"codefill", q:"输入一行以换行符结束的ASCII字符，分别统计字母、空格、数字和其他字符的个数。",
 code:`#include <stdio.h>
int main(void){
    int c;
    int letters=0, space=0, digit=0, other=0;
    printf("please input a string:\\n");
    while({{1}}){
        if({{2}})
            letters++;
        else if(c == ' ')
            space++;
        else if(c>='0' && c<='9')
            {{3}};
        else
            other++;
    }
    printf("letters' number: %d\\nspace's number: %d\\ndigit's number: %d\\nother's number: %d\\n", letters, space, digit, other);
}`,
 blanks:[{a:["(c=getchar())!='\\n'","'\\n'!=(c=getchar())"]},
         {a:["(c>='a'&&c<='z')||(c>='A'&&c<='Z')","c>='a'&&c<='z'||c>='A'&&c<='Z'","(c>='A'&&c<='Z')||(c>='a'&&c<='z')","c>='A'&&c<='Z'||c>='a'&&c<='z'"]},
         {a:["digit++","++digit","digit+=1","digit=digit+1"]}],
 exp:"先用括号把getchar()的结果存入c，再拿c和'\\n'比较，否则可能把比较结果存进c。字母要覆盖大写和小写两个区间。落到数字分支时只给digit加1，换行符本身不参与计数。"},

{id:"s2-codefill-4",point:["第6章 数组与字符串", "字符数组插入空格"],type:"codefill", q:"读入5个数字字符，在相邻数字间各插入一个空格。例如12345变成1 2 3 4 5。",
 code:`#include <stdio.h>
#include <string.h>
int main(void){
    char str[80];
    void insert_space(char []);
    printf("please input digits: ");
    {{1}};
    insert_space(str);
}
void insert_space(char str[]){
    int i, n = strlen(str);
    str[2*n-1] = '\\0';
    for({{2}}; i>0; i--){
        {{3}};
        str[2*i-1] = ' ';
    }
    printf("output is:%s\\n", str);
}`,
 blanks:[{a:["scanf(\"%5s\",str)","scanf(\"%s\",str)","scanf(\"%5s\",&str[0])"]},
         {a:["i=n-1","i=strlen(str)-1","i=4"]},
         {a:["str[2*i]=str[i]","str[i*2]=str[i]","str[i+i]=str[i]"]}],
 exp:"5个数字加4个空格，一共9个字符，结束符放在下标9。先把最右边的5从下标4移到8，给下标7填空格，再处理4、3、2。若从左边开始移动，写入的空格会覆盖还没读到的数字。"},

{id:"s2-codefill-5",point:["第6章 数组与字符串", "二维数组与行指针"],type:"codefill", q:"每名学生有4门成绩。找出至少两门低于60分的学生，打印他们的全部成绩。",
 code:`#include <stdio.h>
void search(float (*p)[4], int n){
    int i, j, num;
    for(j=0; j<n; j++){
        {{1}};
        for(i=0; i<4; i++)
            if({{2}})  num++;
        if(num >= 2){
            printf("No. %d score are:\\n", j+1);
            for(i=0; i<4; i++)
                printf("%5.1f", p[j][i]);
            printf("\\n");
        }
    }
}
int main(void){
    float score[][4]={{60,70,80,90},{56,89,67,88},{34,78,90,66}}, (*p)[4];
    p = {{3}};
    search(p, 3);
    return 0;
}`,
 blanks:[{a:["num=0"]},
         {a:["p[j][i]<60","*(*(p+j)+i)<60","60>p[j][i]","p[j][i]<60.0"]},
         {a:["score","&score[0]"]}],
 exp:"外层j换人，计数器就要归零。p指向一整行，p[j][i]才是第j行的第i门成绩。main里已有p=，第三空只填score。给出的三人分别有0、1、1门不及格，程序没有输出。若不清零，就会错把后两人的挂科数加起来。"},

{id:"s2-codefill-6",point:["第5章 循环结构", "循环与数字拆分"],type:"codefill", q:"求100到499之间所有各位数字的立方和等于自身的数。",
 code:`#include <stdio.h>
int main(void){
    int i, j, k, n;
    for(n=100; n<500; n++){
        i = n/100;
        j = {{1}};
        k = n%10;
        if({{2}})
            printf("%d\\n", n);
    }
}`,
 blanks:[{a:["(n/10)%10","n/10%10","n%100/10","(n%100)/10"]},
         {a:["n==i*i*i+j*j*j+k*k*k","i*i*i+j*j*j+k*k*k==n"]}],
 exp:"拿153试，先除以10去掉个位得到15，再对10取余得到十位5。1的立方加5的立方再加3的立方等于153，满足条件。在C里^是按位异或，立方要把同一个数连乘三次。"},

{id:"s2-codefill-7",point:["第6章 数组与字符串", "指针数组与字符串排序"],type:"codefill", q:"输入5个长度为1到10、不含空白的字符串。用选择排序按字典序升序排列，只交换指针。",
 code:`#include <stdio.h>
#include <string.h>
int main(void){
    void sort(char *[], int);
    int i;
    char *p[5], str[5][20];
    for(i=0; i<5; i++)
        {{1}};
    printf("input 5 string: \\n");
    for(i=0; i<5; i++)
        scanf("%19s", p[i]);
    sort(p, 5);
    printf("Now, the new sequence is: \\n");
    for(i=0; i<5; i++)
        printf("%s\\n", p[i]);
}
void sort(char *s[], int n){
    int i, j, k;
    char *temp;
    for(i=0; i<n-1; i++){
        {{2}};
        for(j=i+1; j<n; j++)
            if({{3}})
                k = j;
        if(k != i){
            temp = *(s+i); *(s+i) = *(s+k); *(s+k) = temp;
        }
    }
}`,
 blanks:[{a:["p[i]=str[i]","p[i]=&str[i][0]","*(p+i)=str[i]"]},
         {a:["k=i"]},
         {a:["strcmp(s[j],s[k])<0","strcmp(*(s+j),*(s+k))<0","strcmp(s[k],s[j])>0","strcmp(*(s+k),*(s+j))>0"]}],
 exp:"读入前让p[i]指向第i行字符空间。每轮先假设位置i最小，令k=i。后面的字符串若排得更早，strcmp(s[j],s[k])返回负数，就把k改为j。找完一轮再交换s[i]和s[k]，字符本身不需要搬动。"}
];

export default SET2;
