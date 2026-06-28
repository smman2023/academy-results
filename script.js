// =========================================
// أكاديمية مستر السمان
// script.js
// الجزء الأول
// =========================================

//------------------------------------------
// حساب الإحصائيات
//------------------------------------------

document.addEventListener("DOMContentLoaded", () => {

    document.getElementById("studentsCount").textContent = students.length;

    const highest = Math.max(...students.map(s => s.score));

    document.getElementById("highestDegree").textContent =
        highest + " / " + students[0].total;

    const success = students.filter(s => {

        return (s.score / s.total) >= 0.5;

    }).length;

    document.getElementById("successRate").textContent =
        Math.round((success / students.length) * 100) + "%";

    document.getElementById("lastUpdate").textContent =
        new Date().toLocaleDateString("ar-EG");

});

//------------------------------------------
// البحث
//------------------------------------------

document
.getElementById("searchBtn")
.addEventListener("click", searchStudent);

document
.getElementById("searchInput")
.addEventListener("keypress", function(e){

    if(e.key==="Enter"){

        searchStudent();

    }

});

function searchStudent(){

    const value=document
    .getElementById("searchInput")
    .value
    .trim();

    if(value===""){

        alert("من فضلك أدخل اسم الطالب أو الكود");

        return;

    }

    const student=students.find(s=>

        s.code===value ||

        s.name.includes(value)

    );

    if(student){

        showStudent(student);

    }

    else{

        document.getElementById("resultSection").innerHTML=`

        <div class="empty">

        <h2>❌ لم يتم العثور على الطالب</h2>

        </div>

        `;

    }

}

//------------------------------------------
// الوسام
//------------------------------------------

function medal(percent){

    if(percent>=95) return "🥇";

    if(percent>=90) return "🥈";

    if(percent>=80) return "🥉";

    if(percent>=70) return "⭐";

    return "📘";

}

//------------------------------------------
// التقدير
//------------------------------------------

function gradeText(percent){

    if(percent>=95) return "ممتاز";

    if(percent>=85) return "جيد جداً";

    if(percent>=75) return "جيد";

    if(percent>=60) return "مقبول";

    return "راسب";

}//------------------------------------------
// عرض النتيجة
//------------------------------------------

function showStudent(student){

    const percent = Math.round((student.score / student.total) * 100);

    let message="";

    if(percent>=95){

        message="🏆 تهانينا، أداء متميز.";

    }else if(percent>=85){

        message="🌟 ممتاز، استمر على هذا المستوى.";

    }else if(percent>=70){

        message="👏 أحسنت، يمكنك تحقيق الأفضل.";

    }else if(percent>=50){

        message="👍 ناجح، وبإمكانك تحسين مستواك.";

    }else{

        message="💪 لا تيأس، المرة القادمة ستكون أفضل.";

    }

    document.getElementById("resultSection").innerHTML=`

<div class="result-card">

<div class="student-header">

<h2>${student.name}</h2>

<p>${medal(percent)}</p>

</div>

<div class="info-grid">

<div class="info-box">
<h4>الكود</h4>
<span>${student.code}</span>
</div>

<div class="info-box">
<h4>الصف</h4>
<span>${student.grade}</span>
</div>

<div class="info-box">
<h4>المجموعة</h4>
<span>${student.group}</span>
</div>

<div class="info-box">
<h4>الدرجة</h4>
<span>${student.score} / ${student.total}</span>
</div>

<div class="info-box">
<h4>التقدير</h4>
<span>${gradeText(percent)}</span>
</div>

</div>

<div class="progress">

<div
class="progress-bar"
style="width:${percent}%">
</div>

</div>

<div class="message">

${message}

</div>

<div class="buttons">

<button class="print"
onclick="window.print()">

📄 طباعة

</button>

<button class="copy"
onclick="copyResult()">

📋 نسخ

</button>

<button class="image"
onclick="downloadImage()">

📷 تحميل صورة

</button>

<button class="whats"
onclick="shareWhatsApp()">

🟢 واتساب

</button>

</div>

</div>

`;

    window.currentStudent = student;

}//------------------------------------------
// نسخ النتيجة
//------------------------------------------

function copyResult() {

    if (!window.currentStudent) return;

    const text = `

اسم الطالب : ${currentStudent.name}

الكود : ${currentStudent.code}

الصف : ${currentStudent.grade}

المجموعة : ${currentStudent.group}

الدرجة : ${currentStudent.score} / ${currentStudent.total}

التقدير : ${gradeText((currentStudent.score/currentStudent.total)*100)}

`;

    navigator.clipboard.writeText(text);

    alert("تم نسخ النتيجة بنجاح");

}

//------------------------------------------
// مشاركة واتساب
//------------------------------------------

function shareWhatsApp() {

    if (!window.currentStudent) return;

    const text = `

🎓 نتيجة الطالب

👤 ${currentStudent.name}

🆔 الكود : ${currentStudent.code}

🏫 الصف : ${currentStudent.grade}

👥 المجموعة : ${currentStudent.group}

📖 الدرجة : ${currentStudent.score} / ${currentStudent.total}

🏅 التقدير : ${gradeText((currentStudent.score/currentStudent.total)*100)}

`;

    window.open(

        "https://wa.me/?text=" +

        encodeURIComponent(text),

        "_blank"

    );

}

//------------------------------------------
// تحميل النتيجة كصورة
//------------------------------------------

function downloadImage() {

    const card = document.querySelector(".result-card");

    if (!card) return;

    html2canvas(card, {

        scale: 2,

        useCORS: true

    }).then(canvas => {

        const link = document.createElement("a");

        link.download =

        "نتيجة-" + currentStudent.code + ".png";

        link.href = canvas.toDataURL("image/png");

        link.click();

    });

}