// js.1

var x = 10;
var x = 20;
// مسموح تعديل القيمة
x = 30;
console.log(x);
document.write(x);

// لايمكن تعريف نفس الاسم في نفس النطاق
let y = 10;
console.log(y);

// قيمة ثابتة const ---
const z = 200;

if(true)
{
    var a = "var يتسرب لخارج الاقواس ";
    let b = "let محمي داخل الاقواس ";
    const c = "const محمي داخل الاقواس ";
    console.log(b);
}

// يطبع : var يتسرب لخارج الاقواس 
console.log(a);

let score = 100;
let namee = "أحمد";

document.write(".. يتم كتابة النص المراد طباعتة هنا");
document.write("<br>");
document.write("<h1> كتابة نص يقع علية تاثير وسم من اوسمة ال html </h1>");
document.write("<h1 style='color:green'> css طباعة نص يقع علية تاثير خصائص ال </h1>");
var name = "ali";
document.write("<br>");

document.write("Hi azoz <br>");

std_namew = window.prompt("ادخل الاسم");

alert(" ... اهلا بك " + std_namew );

let city = window.prompt(" أدخل اسم مدينتك من فضلك ؟");

// رسالة مع تاكيد موافق او الغاء قيمة 
let con = window.confirm(" هل تريد حفظ البيانات ؟");

if (con == true)
{
    console.log("true");
}
else
{
    console.log("false");
}

let numinteger = 25;
let numfloat = 2.5;
let std_name = "Ahmed";
let flag = true;
const dept_num = 20;
std_name = window.prompt(" ادخل الاسم ");
city = window.prompt(" أدخل اسم مدينتك من فضلك ؟");

document.write("<b> اسمك هو :" + std_name + "</b>");
document.write("<br/>");
document.write("<b> مدينتك هي : " + city + "</b>");

document.write("<br/>");

// js.2

let password = "ala_2001";
let password1;
password1 = window.prompt(" ادخل كلمه المرور ");
if (password1 == password)
{
    alert("welcome azoz");
    let country;
    country = window.prompt("ادخل اسم الدولة لتعرف عاصمتها");

    switch(country)
    {
        case "اليمن ":
            document.write("عاصمة اليمن هي صنعاء");
            break;
        case "مصر ":
            document.write("عاصمة مصر هي القاهرة");
            break;
        case "العراق":
            document.write("عاصمة العراق هي بغداد ");
            break;
        case "الاردن":
            document.write("عاصمة الاردن هي عمان ");
            break;
        case "سوريا":
            document.write("عاصمة سوريا هي دمشق ");
            break;
        case "فلسطين":
            document.write("عاصمة فلسطين هي القدس ");
            break;
        default:
            document.write("للاسف الدولة الذي ادخلتها ليست ضمن الخيارات المتاحة ");

    }
    document.write("<br/>");
}
else
{
    alert("كلمة المرور غير صحيحة");
}
// طباعة الارقام من 1 الى 10 

for (var i = 1; i <= 10; i++)
{
    document.write(i+" ");
}
document.write("<br/>");

// ايجاد مضروب عدد يدخلة المستخدم 
let fact = 1;

let num = prompt("ادخل رقم لمعرفة المضروب");
for (let i= 1; i <= num; i++)
{
    fact *= i;
}
alert("مضروب العدد" + num + "هو : " + fact);

//-- طباعة الارقام من 10 الى 1 

var i = 10;
while(i>0)
{
    document.write(i + " ");
    i--;
}
document.write("<br/>");

// طباعة كلمة welcome عشر مرات 
i = 1;
do{
    document.write("welcome azoz " + "\t");
    document.write("<br>");
    i++;
} while(i<=10);
document.write("<br/>");

// js.3
// الدوال 

function square()
{
    let x = 5;
    let s = gets(x);
    var ee = document.getElementById("btn");
    // ee.textContent استبدال المحتوى او نستخدم 
    ee.innerText = s;
    // ارجاع القيمة الى الدالة التي استدعته لكي نستطيع استدعاء الناتج في اي دارة اخرى
    return s;
    //document.write(s); // سيضهر لنا صفحة جديدة 
}

function gets(y)
{
    return y * y;
}
// استدعاء الدالة اذا اردنا الطباعة بشكل مباشر بدون ربط الدالة باي زر
//square();
document.write("<br/>");

// دالة اظهار حاوية الحلويات

function showMenu()
{
    let menu = document.getElementById("sweetsContainer");
    menu.style.display = "block";
    menu.style.background = "red";
}

// دالة اخفاء حاوية الحلويات

function hideMenu()
{
    let menu = document.getElementById("sweetsContainer");
    menu.style.display = "none";
}

// دالة اظهار التاريخ والوقت الحالي
function showDate()
{
    date = document.getElementById("btn2");
    let currentDate = new Date();
    date.innerText = currentDate.toString();
}
document.write("<br/>");

// خاصية اضافه عناصر جديدة واضافتها للصفحة

function addNewElement()
{
    let box = document.getElementById("myBox");
    let newP = document.createElement("p");
    let result = square();

    newP.textContent = " مربع العدد هو " + result;
    newP.style.color = "#1a1a1a";
    newP.style.border = "3px solid #ccc";
    newP.style.boxShadow = "0 4px 8px rgba(0, 0, 0, 0.1)";

    // اضافة كائن داخل الحاوية الموجودة مسبقا
    box.appendChild(newP);
}

// Array المصفوفات
var student = new Array("Ali", "Ahmed", "khalid");
for(var k = 0; k < student.length; k++)
{
    document.write(student[k]);
    document.write("<br/>");
}

var info = [1, "Ali", 25, "Yemen"];
for(let i = 0; i < info.length; i++)
{
    document.write(info[i] + "\t");
}
document.write("<br/>");

var names = [];
names[0] = "Ala";
names[1] = "Ahmed";
names[2] = "Saleh";

for(i =0; i < names.length; i++)
{
    document.write(names[i] + "\t");
}
document.write("<br/>");

// حذف اخر عنصر في المصفوفة
names.pop();
// لاضافة عنصر او اكثر الى نهاية المصفوفة
names.push("Sami", "Hassan", "Amer");
for (i = 0; i< names.length; i++)
{
    document.write(names[i] + "\t");
}
document.write("<br/>");

// حذف عنصر من بداية المصفوفة
names.shift();

// لاضافة عنصر او اكثر الى بداية المصفوفة
names.unshift("Abdullah", "Abdalazyz");
for (i = 0; i< names.length; i++)
{
    document.write(names[i] + "\t");
}
document.write("<br/>");

for (i = 0; i< names.length; i++)
{
    document.write(names[i] + "\t");
}
document.write("<br/>");

// عكس عناصر المصفوفة
names.reverse();
for (i = 0; i< names.length; i++)
{
    document.write(names[i] + "\t");
}
document.write("<br/>");

// تعريف مصفوفة تحتوي على عدة مصفوفات
let arr = [[1, 3, 5, 7],[9, 11, 13, 15],[17, 19, 21, 23]];

for (i = 0; i < arr.length; i++)
{
    for (let j = 0; j < arr[i].length; j++)
    {
        document.write(arr[i][j] + " ");
    }
    document.write("<br/>");
}