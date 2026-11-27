"use strict";

 // الخطوة 2: كلاس Student مع الحقول الخاصة (#) و"حارس الأمان"

class Student {
  #name;
  #grade1;
  #grade2;
  #grade3;
  #attendance;

  constructor(name, grade1, grade2, grade3, attendance) {

    // الإسناد هنا يشغّل دوال set فيتم التحقق تلقائياً
    this.name = name;
    this.grade1 = grade1;
    this.grade2 = grade2;
    this.grade3 = grade3;
    this.attendance = attendance;
  }

  get name() {
    return this.#name;
  }
  set name(value) {
    if (value === "") {
      throw new Error(" اسم الطالب فارغ , لو سمحت ادخل الاسم");
    }
    this.#name = value;
  }

  get grade1() {
    return this.#grade1;
  }
  set grade1(value) {
    // الحقل الفارغ بيجيب نص فارغ ف لازم نفحصه قبل ما تحويله لرقم
    if (value === "") {
      throw new Error("درجة المادة الأولى فارغة، من فضلك أدخل قيمة.");
    }
    if (value < 0 || value > 100) {
      throw new Error("درجة المادة الأولى يجب أن تكون بين 0 و 100.");
    }
    this.#grade1 = Number(value);
  }

  get grade2() {
    return this.#grade2;
  }
  set grade2(value) {
    if (value === "") {
      throw new Error("درجة المادة الثانية فارغة، من فضلك أدخل قيمة.");
    }
    if (value < 0 || value > 100) {
      throw new Error("درجة المادة الثانية يجب أن تكون بين 0 و 100.");
    }
    this.#grade2 = Number(value);
  }

  get grade3() {
    return this.#grade3;
  }
  set grade3(value) {
    if (value === "") {
      throw new Error("درجة المادة الثالثة فارغة، من فضلك أدخل قيمة");
    }
    if (value < 0 || value > 100) {
      throw new Error("درجة المادة الثالثة يجب أن تكون بين 0 و 100");
    }
    this.#grade3 = Number(value);
  }

  get attendance() {
    return this.#attendance;
  }
  set attendance(value) {
    if (value === "") {
      throw new Error("نسبة الحضور فارغة، من فضلك أدخل قيمة");
    }
    if (value < 0 || value > 100) {
      throw new Error("نسبة الحضور يجب أن تكون بين 0 و 100");
    }
    this.#attendance = Number(value);
  }

  // متوسط الدرجات الثلاث

  get average() {
    return (this.#grade1 + this.#grade2 + this.#grade3) / 3;
  }
}

// الخطوة: DOM و try/catch 
const studentsList = []; // سلة حفظ الطلاب

const nameInput       = document.getElementById("studentName");
const grade1Input     = document.getElementById("grade1");
const grade2Input     = document.getElementById("grade2");
const grade3Input     = document.getElementById("grade3");
const attendanceInput = document.getElementById("attendance");
const addBtn          = document.getElementById("addBtn");
const mercyBtn        = document.getElementById("mercyBtn");
const errorBox        = document.getElementById("errorBox");
const studentsBox     = document.getElementById("studentsBox");
const reportBox       = document.getElementById("reportBox");

// عرض قائمة الطلاب على الشاشة
function renderStudents() {
  const items = studentsList
    .map(
      (s) => `
      <li>
        <span>${s.name}</span>
        <span class="student-meta">المتوسط: ${s.average.toFixed(2)} | الحضور: ${s.attendance}%</span>
      </li>`
    )
    .join("");
  studentsBox.innerHTML = `<ul>${items}</ul>`;
}

addBtn.onclick = function () {
  errorBox.textContent = ""; // مسح أي خطأ سابق
  try {
    const student = new Student(
      nameInput.value,
      grade1Input.value,
      grade2Input.value,
      grade3Input.value,
      attendanceInput.value
    );

    studentsList.push(student);
    renderStudents();

    // تفريغ الحقول
    nameInput.value = "";
    grade1Input.value = "";
    grade2Input.value = "";
    grade3Input.value = "";
    attendanceInput.value = "";
  } catch (error) {
    errorBox.textContent = error.message; // عرض الخطأ على الشاشة مش الكونسول
  }
};

  // الخطوة 4: لجنة الرأفة (filter / map / reduce)

mercyBtn.onclick = function () {
  // 1) Filter: المتوسط من 40 إلى أقل من 50
  const struggling = studentsList.filter((s) => s.average >= 40 && s.average < 50);

  // 2) Map: إضافة 5 درجات رأفة للمتوسط
  const adjusted = struggling.map((s) => ({
    name: s.name,
    newAverage: s.average + 5,
  }));

  // 3) Reduce: مجموع المتوسطات الجديدة، ثم القسمة على العدد (بشرط عدم القسمة على صفر)
  const total = adjusted.reduce((sum, s) => sum + s.newAverage, 0);
  const overallAverage = adjusted.length > 0 ? total / adjusted.length : 0;

  // 4) العرض باستخدام Template Literals
  if (adjusted.length === 0) {
    reportBox.innerHTML = `
      <div class="alert alert-secondary mb-0">
        لا يوجد طلاب متعثرون (متوسطهم بين 40 و 49) في القائمة الحالية.
      </div>`;
    return;
  }

  const namesHTML = adjusted
    .map((s) => `<li>${s.name} — المتوسط بعد الرأفة: ${s.newAverage.toFixed(2)}</li>`)
    .join("");

  reportBox.innerHTML = `
    <div class="row g-3">
      <div class="col-6">
        <div class="report-stat">عدد الطلاب المتعثرين<strong>${adjusted.length}</strong></div>
      </div>
      <div class="col-6">
        <div class="report-stat">المتوسط العام بعد الرأفة<strong>${overallAverage.toFixed(2)}</strong></div>
      </div>
    </div>
    <h3 class="h6 mt-3 mb-0">أسماء الطلاب المتعثرين</h3>
    <ul class="report-names">${namesHTML}</ul>`;
};
