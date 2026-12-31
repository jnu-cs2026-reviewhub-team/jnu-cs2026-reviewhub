/* 练习3，题目id用于关联本地答题记录。 */
const SET3 = [
/* ===== 一、单项选择题 ===== */
{id:"s3-choice-1",point:["第8章 指针", "指针定义与初始化"],type:"choice", q:"下面各项独立，变量此前均未声明。哪条定义语句正确？", opts:[
 "char a='A' b='B';",
 "float a=b=10.0;",
 "int a=10, *b=&a;",
 "float *a, b=&a;"], ans:"C",
 exp:"C先定义a，再用&a给同一条声明里的指针b提供初值。A的两个声明项之间少了逗号。B只声明了a，右边的b没有声明。D把b声明成float，却用指针的地址给它初始化。"},

{id:"s3-choice-2",point:["第1章 程序设计与C语言基础", "编译链接与可执行程序"],type:"choice", q:"用C语言编写得到的代码程序________", opts:["可立即执行","是一个源程序","经过编译即可执行","经过编译解释才能执行"], ans:"B",
 exp:"保存的.c文件里仍是人能读的源代码。以常用的编译流程为例，编译得到目标文件，链接时再把需要的库函数等组合成可执行文件。只生成目标文件还不能直接启动程序。"},

{id:"s3-choice-3",point:["第3章 数据类型与运算符", "条件表达式与非零为真"],type:"choice", q:"在条件表达式(M)?(a++):(a--)中，把条件M换成以下哪项，选择的分支始终不变？", opts:["和(M==0)等价","和(M==1)等价","和(M!=0)等价","和(M!=1)等价"], ans:"C",
 exp:"试M=2，原式会执行a++，而M==1会让它执行a--。再试M=0，原式会执行a--。所以判断应保留全部非零值为真、0为假这一点。"},

{id:"s3-choice-4",point:["第7章 函数", "函数调用实参个数与逗号表达式"],type:"choice", q:"已知fun的形参个数固定。调用fun(x+y, (a,b), fun(n+k, a, (x,y)));时，fun有几个形参？", opts:["3","4","5","有语法错误"], ans:"A",
 exp:"把最里面的调用先记成r，外层就成了fun(x+y,(a,b),r)。括号里的(a,b)是一个逗号表达式，取值为b，只占一个实参位置。内层的(x,y)也一样，因此内外各传3个参数。"},

{id:"s3-choice-5",point:["第6章 数组与字符串", "字符串比较strcmp"],type:"choice", q:"判断两个字符串s1和s2是否相等，应该使用________", opts:[
 "if(s1==s2)",
 "if(s1=s2)",
 "if(strcpy(s1,s2))",
 "if(strcmp(s1,s2)==0)"], ans:"D",
 exp:"两个独立数组可以都存着\"abc\"，但首地址不同，s1==s2就会为假。strcmp逐字节比较内容，完全相同才返回0。单个等号表示赋值，strcpy则会改写目标数组。"},

{id:"s3-choice-6",point:["第6章 数组与字符串", "二维数组初始化"],type:"choice", q:"以下不能对二维数组a进行正确初始化的语句是________", opts:[
 "int a[2][3]={{0}};",
 "int a[][3]={{1,2},{0}};",
 "int a[2][3]={{1,2},{3,4},{5,6}};",
 "int a[][3]={1,2,3,4,5,6};"], ans:"C",
 exp:"看外层花括号。C声明了2行，却用三对内层花括号给了3行初值。A、B没写满的位置会补0。D省去内层括号后，每3个数填一行，正好填两行。"},

{id:"s3-choice-7",point:["第7章 函数", "值传递"],type:"choice", q:"在调用函数时，如果实参是简单变量，它与对应形参之间的数据传递方式是________", opts:["地址传递","单向值传递","由实参传给形参，再由形参传回实参","传递方式由用户指定"], ans:"B",
 exp:"设n为3，函数收到int x后把x改成8，调用者的n仍是3。若希望把8带回来，可以让函数return 8，再由调用者写n=f(n)。这多出的一步正好说明形参不会自动传回。"},

{id:"s3-choice-8",point:["第7章 函数", "函数定义与形参声明"],type:"choice", q:"按C11，哪个函数定义违反了形参声明规则？", opts:[
 "int max(int x, int y){ int z; z=x>y?x:y; return(z); }",
 "int max(x, y){ int x, y, z; z=x>y?x:y; return(z); }",
 "int max(){ int x, y, z; z=x>y?x:y; }",
 "int max(){ }"], ans:"B",
 exp:"B把x和y写进了形参表，却在左花括号后又把它们声明为局部变量。把函数头改成int max(int x, int y)，函数体里只声明z就行。C读了未初始化的x和y。C、D都没返回值，调用者若使用返回值就会出问题。这些问题和形参声明是两回事。"},

{id:"s3-choice-9",point:["第8章 指针", "指针赋值与scanf"],type:"choice", q:"若有定义 int *p, m=5, n; 则下面程序段正确的是________", opts:[
 "p=&n; *p=m;",
 "p=&n, scanf(\"%d\", *p);",
 "p=&n; scanf(\"%d\", &p);",
 "scanf(\"%d\", &p); *p=m;"], ans:"A",
 exp:"要把5存入n，可以先令p=&n，再执行*p=m。若用scanf(\"%d\",...)读整数，参数应是int *类型的p。*p已经是int，&p多了一层间接寻址，类型是int **。"},

{id:"s3-choice-10",point:["第8章 指针", "指针数组"],type:"choice", q:"若有定义 int *p[3]; 则以下叙述中正确的是________", opts:[
 "定义了一个基类型为int的指针变量p，该变量具有三个指针",
 "定义了一个指针数组p，该数组含有三个元素，每个元素都是基类型为int的指针",
 "定义了一个名为*p的整型数组，该数组含有三个int类型元素",
 "定义了一个可指向一维数组的指针变量p，所指一维数组含有三个int类型元素"], ans:"B",
 exp:"先从名字p向右读，p[3]说明有3个元素。再看左边的int *，每个元素存一个int对象的地址。若改成int (*p)[3]，括号才会让p先和星号结合，表示一个指向整行的指针。"},

{id:"s3-choice-11",point:["第6章 数组与字符串", "字符串长度与转义字符"],type:"choice", q:"设char *p=\"\\nabc\\015def\\0\";，执行printf(\"%zu\\n\", strlen(p));输出什么？", opts:["11","9","8","4"], ans:"C",
 exp:"把转义序列分别圈起来。\\n算1个字符，abc算3个，\\015是一个八进制转义字符，def再算3个。strlen在第一个\\0处停止，所以总数是1+3+1+3=8。%zu对应它返回的size_t。"},

{id:"s3-choice-12",point:["第7章 函数", "register存储类别"],type:"choice", q:"在C11中，哪一个存储类别说明符可以建议编译器优先快速访问某个局部整数变量？", opts:["auto","static","register","extern"], ans:"C",
 exp:"register表达的是频繁使用这个变量的意图，编译器可以自行决定是否把它放进寄存器。static改变存储期，extern用于声明外部对象，auto是普通局部变量常用的默认类别。"},

{id:"s3-choice-13",point:["第6章 数组与字符串", "二维数组指针引用与越界"],type:"choice", q:"若有下列定义和语句，则对a数组元素的非法引用是________",
 code:`int a[2][3], (*ptr)[3];
ptr = a;`, opts:["*(ptr[1]+2)","*(&a[0][0]+2)","ptr[0][0]","*(a+1)[2]"], ans:"D",
 exp:"先算方括号。D中的(a+1)[2]等价于*((a+1)+2)，相当于从第2行再跨2行，数组却只有2行。若想取第2行第3列，写*(ptr[1]+2)。B从a[0][0]的地址走2个int，仍在第1行内。"},

{id:"s3-choice-14",point:["第10章 预处理与文件", "main函数命令行参数"],type:"choice", q:"按标准C的双参数main写法，以下哪一项的参数类型不对？", opts:[
 "int main(int arc, char *arv[])",
 "int main(int arc, char **arv)",
 "int main(int argc, char *argv)",
 "int main(int argc, char *argv[])"], ans:"C",
 exp:"每个命令行参数都是一个字符串，因此argv[i]应当是char *。函数形参中的char *argv[]会调整为char **argv。C只写了一层星号，argv[i]成了单个字符。参数名叫arc还是argc不影响类型。"},

{id:"s3-choice-15",point:["第9章 结构体与共用体", "结构体指针与scanf"],type:"choice", q:"根据定义，下面哪些scanf语句有错？",
 code:`struct ss {
    char name[10];
    int age;
    char sex;
} std[3], *p = std;

① scanf("%d", &(*p).age);
② scanf("%s", std.name);
③ scanf("%c", &std[0].sex);
④ scanf("%c", p->sex);`, opts:["只有②","只有④","②和④","①和③"], ans:"C",
 exp:"②的std是数组，先选出一个结构体才能取成员。读第一个人的名字可写scanf(\"%9s\", std[0].name)，留一格放结束符。④的p->sex是字符值，%c需要写入地址，应传&p->sex。①和③已经传了相应成员的地址。"},

/* ===== 二、判断对错题 ===== */
{id:"s3-tf-1",point:["第4章 选择结构", "break在switch与循环中的作用"],type:"tf", q:"break语句主要用于终止switch语句和循环语句的执行。", ans:true,
 exp:"从break所在的位置往外找，最近的循环或switch就是要退出的那一层。比如循环里有switch，case中的break退出switch后，还能继续执行循环体后面的语句。"},
{id:"s3-tf-2",point:["第3章 数据类型与运算符", "字符常量与字符串常量"],type:"tf", q:"\"a\" 和 'a' 均是占用1个字节的内存空间的数据。", ans:false,
 exp:"\"a\"是含'a'和'\\0'两个元素的字符数组，sizeof \"a\"等于2。另一个易错点是C里的普通字符常量'a'有int类型，所以sizeof 'a'等于sizeof(int)。把它存进char变量后，该变量才占1字节。"},
{id:"s3-tf-3",point:["第6章 数组与字符串", "gets字符串输入"],type:"tf", q:"在C99标准库中，gets能读入一行中含空格的字符串。", ans:true,
 exp:"旧的gets以换行或文件结束为界，所以可以把I am一起读入。它没有参数来限制写入长度，C11已移除这个函数。读一行可以用fgets(s,sizeof s,stdin)，注意它可能保留末尾的换行符。"},
{id:"s3-tf-4",point:["第6章 数组与字符串", "数组名的标识符规则"],type:"tf", q:"数组名不能与其在同一作用域内的其他变量名相同。", ans:true,
 exp:"在同一对花括号里写int a[3]; int a;会报重名错误。数组和普通变量共用一套名字。若把第二个声明放进内层花括号，作用域变了，内层的a就可以暂时遮住外层的数组。"},
{id:"s3-tf-5",point:["第5章 循环结构", "无限循环"],type:"tf", q:"for( ; ; ) 和 while(1) 的功能是相同的。", ans:true,
 exp:"for的中间条件省略时按真处理。这里初始化和更新表达式也都省略了，每轮结束就直接开始下一轮，与while(1)一样。两种写法都能用break提前退出。"},
{id:"s3-tf-6",point:["第8章 指针", "字符指针与字符串常量"],type:"tf", q:"执行char *str=\"student\";后，变量str本身保存了7个字母和一个结束符。", ans:false,
 exp:"str这个变量只保存首字符的地址。若改成char str[]=\"student\";，编译器才会在数组中放入7个字母和一个结束符，此时还可以单独修改数组里的字符。"},
{id:"s3-tf-7",point:["第3章 数据类型与运算符", "逗号运算符与分隔符"],type:"tf", q:"在C语言中，逗号既可以作为运算符，也可以作为分隔符。", ans:true,
 exp:"在f(a,b)里，逗号把两个实参分开。在f((a,b))里，内层逗号先求a，再求b，整个表达式取b的值，因此只传了一个参数。"},
{id:"s3-tf-8",point:["第7章 函数", "static变量初始化"],type:"tf", q:"在函数内声明static int x;，第一次执行到使用x的语句前，即使还没显式赋值，x也有确定的初值0。", ans:true,
 exp:"这个局部变量具有静态存储期，程序启动时已经完成初始化。和它对比，若只写int x;，把未初始化的x当成0使用就错了。"},
{id:"s3-tf-9",point:["第8章 指针", "指针间接访问"],type:"tf", q:"设有定义和语句 double r=99, *p=&r; *p=r; 是把变量r的值赋值给指针变量p。", ans:false,
 exp:"*p和p要分开读。p存着r的地址，*p指的是r本身。执行*p=r相当于把99写回r，执行后p里存的仍然是那个地址。"},
{id:"s3-tf-10",point:["第8章 指针", "指针后置自增"],type:"tf", q:"执行char *t=\"abcde\"; printf(\"%s\",t++);会输出cde。", ans:false,
 exp:"后缀++把旧指针作为参数交给printf，因此%s从a开始一直输出到e。t本身只前进一格，随后指向b。若想直接从c开始输出，可以传t+2。"},

/* ===== 三、填空题 ===== */
{id:"s3-fill-1",point:["第3章 数据类型与运算符", "关系表达式与逻辑与"],type:"fill", q:"设x、y、z均为int型，用两个关系表达式和逻辑与表示x≥y≥z。", ans:["x>=y&&y>=z","(x>=y)&&(y>=z)","y>=z&&x>=y","(y>=z)&&(x>=y)","z<=y&&y<=x","(z<=y)&&(y<=x)","x>=y&&z<=y","y<=x&&y>=z","y<=x&&z<=y"],
 exp:"把中间的y用两次，分别检查x与y、y与z。若直接写x>=y>=z，代入5、4、3就会先得到1，再判断1>=3，反而判成假。"},

{id:"s3-fill-2",point:["第4章 选择结构", "switch表达式类型"],type:"fill", q:"switch可以直接用int型的表达式，也能直接用存放单个字符的________型表达式。", ans:["char","字符","字符型"],
 exp:"例如char ch='A'; switch(ch){ case 'A': break; }。char属于整数类型，ch经整数提升后可与case的值比较。float和double不满足要求。"},

{id:"s3-fill-3",point:["第6章 数组与字符串", "数组名与首地址"],type:"fill", q:"设int a[3];，执行int *p=a;后，p保存的是数组的________地址。", ans:["首元素","首","起始","第一个元素","第一个元素的","首元素的","首元素地址","起始地址","首地址","&a[0]"],
 exp:"在这次初始化里，a会转换成指向首元素的指针，等价于p=&a[0]。p+1跨过一个int。写成&a时得到的是指向整个数组的指针，加1会跨过3个int。"},

{id:"s3-fill-4",point:["第6章 数组与字符串", "二维数组初始化与下标"],type:"fill", q:"执行声明语句 int a[][3]={1,2,3,4,5,6}; 后，数组元素 __________ 的值是4。", ans:["a[1][0]"],
 exp:"列数已经指定为3，按行填入后第一行是1、2、3，第二行是4、5、6。4在第二行的开头，行下标1，列下标0。"},

{id:"s3-fill-5",point:["第7章 函数", "递归函数求值"],type:"fill", q:"对递归函数 int f(int n){ return (n==0)?1: f(n-1)+2;}，f(3) 的返回值是 __________。", ans:["7"],
 exp:"先找递归停止的位置。n=0时直接返回1，回到上一层才加2。从f(3)到f(0)共下降3层，所以返回时算1+3×2=7。"},

{id:"s3-fill-6",point:["第5章 循环结构", "continue"],type:"fill", q:"在循环语句中，可以使用 __________ 语句提前结束本次循环进入下次循环。", ans:["continue"],
 exp:"例如for循环里碰到负数，想跳过后面的求和语句，仍去读下一个数，就用continue。它会先去执行for的更新表达式。break则会退出整层循环。"},

{id:"s3-fill-7",point:["第7章 函数", "函数定义不能嵌套"],type:"fill", q:"在C程序中，函数的 __________ 不能嵌套，但是函数的调用是可以嵌套的。", ans:["定义"],
 exp:"标准C允许在f的函数体里写g();，甚至写h(g());。若想写出g的函数体，需要先结束f的定义，再在外面写g的定义。"},

{id:"s3-fill-8",point:["第7章 函数", "局部变量默认存储类别auto"],type:"fill", q:"在C语言中，凡未指定存储类别的局部变量的隐含存储类别是 __________。", ans:["auto","自动","自动型","自动存储","自动变量"],
 exp:"函数块里的int n;和auto int n;具有相同的默认存储类别。每次进入这个块都会有新的n，离开后它的生存期结束。"},

{id:"s3-fill-9",point:["第8章 指针", "函数指针"],type:"fill", q:"语句 int (*fp)(); 定义了 fp 是一个指向 __________ 的指针变量。", ans:["函数","函数入口","函数代码","返回int的函数","返回整型的函数"],
 exp:"括号里的*fp先结合，说明fp是指针。对它解引用后还能接()调用，所以它指向函数。去掉这一对括号变成int *fp();，含义就变成返回指针的函数。"},

{id:"s3-fill-10",point:["第2章 算法与控制结构", "结构化程序三种控制结构"],type:"fill", q:"结构化程序规定的三种基本控制结构是顺序、__________ 和循环结构。", ans:["选择","分支"],
 exp:"如果程序能根据条件决定走哪条路径，就有了选择结构。if和switch都在做这件事，也常称为分支结构。"},

/* ===== 四、程序运行结果题 ===== */
{id:"s3-output-1",point:["第4章 选择结构", "switch嵌套与穿透"],type:"output", q:"写出运行下面程序的输出结果。",
 code:`#include <stdio.h>
int main(void){
    int x=1, y=0;
    switch(x){
        case 1:
            switch(y){
                case 0: printf("first\\n"); break;
                case 1: printf("second\\n"); break;
            }
        case 2: printf("third");
    }
}`, ans:["first\nthird"],
 exp:"x=1先进入外层case 1，y=0再进入内层case 0，印出first并换行。break只跳出内层switch。外层case 1末尾没有break，程序接着进入case 2，输出third。"},

{id:"s3-output-2",point:["第5章 循环结构", "continue与循环"],type:"output", q:"运行下面程序，写出输入为4时的输出结果。",
 code:`#include <stdio.h>
int main(void){
    int i, n;
    scanf("%d", &n);
    for(i=1; i<=n; i++){
        if(i%2) printf("*");
        else continue;
        printf("#");
    }
    printf("$\\n");
}`, ans:["*#*#$"],
 exp:"i取1和3时，先印星号，再执行后面的printf印出#。i取2和4时，continue跳过了#。循环一共留下两组*#，最后在同一行补一个$。"},

{id:"s3-output-3",point:["第8章 指针", "指针访问数组元素"],type:"output", q:"写出运行下面程序的输出结果。",
 code:`#include <stdio.h>
int main(void){
    int x[]={1,2,3,4,5}, y=0, i, *p;
    p = &x[1];
    for(i=0; i<=2; i++){
        y += *p;
        p++;
    }
    printf("%d\\n", y);
}`, ans:["9"],
 exp:"指针起点是&x[1]，第一个数已经是2。i从0到2，恰好读三次，先加2、再加3、再加4。最后一次p++移到5的位置后循环结束，5没有加进去。"},

{id:"s3-output-4",point:["第6章 数组与字符串", "二维数组下三角求和"],type:"output", q:"写出运行下面程序的输出结果。",
 code:`#include <stdio.h>
int main(void){
    int a[3][3]={{1,2},{3,4},{5,6}}, i, j, s=0;
    for(i=1; i<3; i++)
        for(j=0; j<i; j++)
            s += a[i][j];
    printf("%d", s);
}`, ans:["14"],
 exp:"条件j<i只选主对角线下方。i=1时取a[1][0]的3，i=2时取a[2][0]和a[2][1]的5、6。把这三项相加得14，第三列补的0没有被访问。"},

{id:"s3-output-5",point:["第7章 函数", "局部变量与全局变量"],type:"output", q:"写出运行下面程序的输出结果。",
 code:`#include <stdio.h>
int m=9;
int fun2(int x, int y){
    int m=3;
    return(x*y-m);
}
int main(void){
    int a=7, b=5;
    printf("%d\\n", fun2(a,b)/m);
}`, ans:["3"],
 exp:"先看函数内部，局部m=3遮住了全局m，返回7×5-3=32。回到main，除号右边的m是全局的9，两个整数相除舍去小数部分，32/9得到3。"},

{id:"s3-output-6",point:["第6章 数组与字符串", "字符数组统计单词"],type:"output", q:"运行下面程序，写出输入字符串 \"I am a student\" 之后的输出结果。",
 code:`#include <stdio.h>
#include <string.h>
int main(void){
    char s[50], c;
    int i, num=0, word=0;
    fgets(s, sizeof s, stdin);
    s[strcspn(s, "\\n")] = '\\0';
    for(i=0; (c=s[i]) != '\\0'; i++)
        if(c == ' ')
            word=0;
        else if(word == 0){
            word=1;
            num++;
        }
    printf("%d\\n", num);
}`, ans:["4"],
 exp:"word记录当前位置是否已经进入单词。只有从空格或行首走到第一个非空格字符时，才会把num加1。触发计数的是I、am的a、单独的a和student的s，连续的空格也不会多算。"},

{id:"s3-output-7",point:["第7章 函数", "函数嵌套调用与全局变量"],type:"output", q:"写出运行下面程序的输出结果。",
 code:`#include <stdio.h>
int func(int a, int b){
    int d=0;
    static int c=3;
    d = a+b+c++;
    return d;
}
int main(void){
    int x=2, y=5, z=8, r;
    r = func(func(x,y), z);
    printf("%d\\n", r);
}`, ans:["22"],
 exp:"内层先用2+5+3得到10，c++让静态变量c留下4。外层再用10、8和这个4相加得到22。若把c当成每次都重设为3，就会少算1。"},

{id:"s3-output-8",point:["第8章 指针", "指针数组与字符串逆序"],type:"output", q:"写出运行下面程序的输出结果。",
 code:`#include <stdio.h>
int main(void){
    char ch[3][4]={"123","456","78"}, *p[3];
    int i;
    for(i=0; i<3; i++) p[i]=ch[i];
    for(i=2; i>=0; i--) printf("%s", p[i]);
}`, ans:["78456123"],
 exp:"三个指针分别指向每行的第一个字符。外层从下标2倒着遍历各行，所以先输出78，再输出456、123。%s仍从左到右读每个字符串，颠倒的只是行序。"},

/* ===== 五、程序填空题 ===== */
{id:"s3-codefill-1",point:["第7章 函数", "函数调用与交替求和"],type:"codefill", q:"调用fun求1-2+3-4+…+9-10的值并输出。",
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
 blanks:[{a:["i<=n","n>=i","i<n+1"]},
         {a:["-f","-1*f","(-1)*f","f*(-1)"]},
         {a:["fun(10)"]}],
 exp:"前两轮跟着f走，先乘1加上1，再乘-1减掉2。只要每轮结束把f改为-f，这个规律就能维持到第10项。函数名是fun，调用时写fun(10)，运行结果是m=-5。"},

{id:"s3-codefill-2",point:["第6章 数组与字符串", "字符数组大小写转换与回绕"],type:"codefill", q:"将ASCII大写字母替换为下一个大写字母，Z回到A，其余字符原样返回。",
 code:`char fun(char ch){
    if(ch == 'Z')
        ch = {{1}};
    else if(ch >= 'A' && ch <= 'Y')
        ch = {{2}};
    return ch;
}`,
 blanks:[{a:["'A'"]},
         {a:["ch+1","1+ch"]}],
 exp:"单独处理末尾的Z，回到字符'A'。这里的ch只能接收一个字符值，\"A\"却是字符串。A到Y的编码连续，加1就得到后继字母。不要在ch=的右侧再写ch++。"},

{id:"s3-codefill-3",point:["第5章 循环结构", "循环统计平均值"],type:"codefill", q:"输入10个绝对值不超过1000的整数，求平均值并统计正数个数。",
 code:`#include <stdio.h>
int main(void){
    int i, a, n=0, s=0;
    printf("请输入10个整数：\\n");
    for(i=0; i<10; i++){
        {{1}};
        s += a;
        if(a > 0)
            {{2}};
    }
    printf("平均值为%f，共有%d个正数。\\n", {{3}}, n);
}`,
 blanks:[{a:["scanf(\"%d\",&a)"]},
         {a:["n++","++n","n+=1","n=n+1"]},
         {a:["s/10.0","(double)s/10","(float)s/10","s/10.0f","s/(double)10","s/(float)10","s*1.0/10","1.0*s/10"]}],
 exp:"scanf的%d需要a的地址。只有a>0才增加n，0不计入。若输入1到10，总和为55，写s/10会做整数除法得到5，传给%f的类型也错了。写s/10.0，先按浮点数算出5.5再打印。"},

{id:"s3-codefill-4",point:["第6章 数组与字符串", "二维数组杨辉三角"],type:"codefill", q:"输出杨辉三角形的前5行。",
 code:`#include <stdio.h>
int main(void){
    static int a[5][5];
    int i, j;
    for(i=0; i<5; i++){
        for(j=0; j<=i; j++){
            if(j==0 || j==i)
                {{1}};
            else
                a[i][j] = {{2}} + a[i-1][j];
            printf("%-3d", a[i][j]);
        }
        printf("\\n");
    }
}`,
 blanks:[{a:["a[i][j]=1"]},
         {a:["a[i-1][j-1]"]}],
 exp:"每行两端只有一个来源，直接填1。中间位置来自上一行左上方和正上方两个数。代码已写出正上方a[i-1][j]，空里补左上方。例如第5行中间的6就是上一行的3加3。"},

{id:"s3-codefill-5",point:["第7章 函数", "数组与指针作函数参数"],type:"codefill", q:"在n行3列的整数数组里同时找出最大值和最小值，用两个指针把结果传回主函数。",
 code:`#include <stdio.h>
void maxmin(int a[][3], int n, int *max, int *min){
    int i, j;
    *max = *min = a[0][0];
    for(i=0; i<n; i++)
        for(j=0; j<3; j++)
            if({{1}}) *max = a[i][j];
            else if({{2}}) *min = a[i][j];
}
int main(void){
    int x[3][3]={{1,2,3},{9,5,6},{-1,0,3}};
    int m1, m2;
    maxmin({{3}});
    printf("max=%d,min=%d\\n", m1, m2);
}`,
 blanks:[{a:["a[i][j]>*max","*max<a[i][j]"]},
         {a:["a[i][j]<*min","*min>a[i][j]"]},
         {a:["x,3,&m1,&m2","&x[0],3,&m1,&m2"]}],
 exp:"max和min存放地址，比较大小时要用*max和*min取出当前的值。遇到更大或更小的数，就通过同一指针写回。调用时x提供首行地址，3是行数，最后两个参数给出存放结果的位置。样例输出max=9,min=-1。"},

{id:"s3-codefill-6",point:["第6章 数组与字符串", "数组循环移位"],type:"codefill", q:"把n个整数循环右移m位，0≤m≤n≤10。例如1 2 3 4 5右移2位得到4 5 1 2 3。",
 code:`void move(int a[10], int n, int m){
    int i, j, k, b[10];
    for(i=0; i<m; i++)
        b[i] = {{1}};
    for(j=n-m-1; j>=0; j--)
        a[j+m] = {{2}};
    for(k=0; k<m; k++)
        a[k] = b[k];
}`,
 blanks:[{a:["a[n-m+i]","a[i+n-m]","a[i+(n-m)]"]},
         {a:["a[j]"]}],
 exp:"先把会被挤出去的末尾m项存起来，第一项下标是n-m，接下来逐个加i。再从后往前把a[j]搬到a[j+m]，这样不会覆盖下一次要读的数。最后用暂存的m项填回开头。"},

{id:"s3-codefill-7",point:["第6章 数组与字符串", "双指针判断回文串"],type:"codefill", q:"输入一行1到48个ASCII字符，判断它是否为回文。区分大小写，空格也参与比较。",
 code:`#include <stdio.h>
#include <string.h>
int main(void){
    char s[50], *pi, *pj;
    int n;
    fgets(s, sizeof s, stdin);
    s[strcspn(s, "\\n")] = '\\0';
    n = strlen(s);
    pi = {{1}};
    pj = {{2}};
    while((pi < pj) && ({{3}})){
        pi++;
        pj--;
    }
    if(pi < pj)
        printf("NO\\n");
    else
        printf("YES\\n");
}`,
 blanks:[{a:["s","&s[0]"]},
         {a:["s+n-1","&s[n-1]","s+(n-1)"]},
         {a:["*pi==*pj","*pj==*pi"]}],
 exp:"去掉换行符以后，最后一个有效字符在下标n-1。左右指针从s和s+n-1出发，一样才往中间走。若字符不同，循环结束时pi仍小于pj，输出NO。若两指针相遇或交错，就表示所有成对字符都相同。"}
];

export default SET3;
