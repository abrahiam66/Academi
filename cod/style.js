    function filterSelection(category) {
        const cards = document.querySelectorAll('.filter-card');
        const buttons = document.querySelectorAll('.filter-buttons .btn');

        // تحديث شكل الأزرار
        buttons.forEach(btn => btn.classList.remove('active'));
        event.target.classList.add('active');

        // تنفيذ الفلترة
        cards.forEach(card => {
            if (category === 'all') {
                card.classList.remove('hide');
                card.classList.add('show');
            } else if (card.classList.contains(category)) {
                card.classList.remove('hide');
                card.classList.add('show');
            } else {
                card.classList.remove('show');
                card.classList.add('hide');
            }
        });
    }

    // لضمان تشغيل الأنيميشن AOS مع الفلترة
    document.addEventListener('DOMContentLoaded', () => {
        filterSelection('all');
    });


    // 1. وظيفة التحقق من كلمة السر
    function checkAdmin() {
        let password = prompt("برجاء إدخال كلمة السر الخاصة بالمهندس:");
        
        if (password === "1234") { // يمكنك تغيير كلمة السر هنا
            document.getElementById('admin-panel').style.display = 'block';
            document.getElementById('all-courses').style.display = 'none'; // إخفاء الكورسات
            document.getElementById('our-books').style.display = 'none';   // إخفاء سكشن الكتب
            loadStudentsData();
            window.scrollTo(0, 0);
        } else {
            alert("عذراً، كلمة السر خطأ!");
        }
    }

    // 2. وظيفة تحميل البيانات في الجدول
    function loadStudentsData() {
        const tableBody = document.getElementById('studentsTableBody');
        const noData = document.getElementById('noDataMessage');
        
        // استرجاع البيانات من ذاكرة المتصفح
        let students = JSON.parse(localStorage.getItem('registeredStudents')) || [];

        if (students.length === 0) {
            tableBody.innerHTML = "";
            noData.style.display = 'block';
            return;
        }

        noData.style.display = 'none';
        tableBody.innerHTML = students.map((s, index) => `
            <tr>
                <td class="fw-bold">${s.name}</td>
                <td><a href="https://wa.me/${s.phone}" target="_blank" class="text-success text-decoration-none">${s.phone} <i class="bi bi-whatsapp"></i></a></td>
                <td><span class="badge bg-info text-dark">${s.course}</span></td>
                <td class="small text-muted">${s.date}</td>
                <td>
                    <button class="btn btn-sm btn-outline-danger" onclick="deleteStudent(${index})">حذف</button>
                </td>
            </tr>
        `).join('');
    }

    // 3. وظيفة الحذف
    function deleteStudent(index) {
        if(confirm("هل أنت متأكد من حذف هذا السجل؟")) {
            let students = JSON.parse(localStorage.getItem('registeredStudents')) || [];
            students.splice(index, 1);
            localStorage.setItem('registeredStudents', JSON.stringify(students));
            loadStudentsData();
        }
    }

    // 4. تسجيل الخروج
    function logout() {
        location.reload();
    }




// 1. وظيفة فتح نافذة التسجيل (المربوطة بالزرار بتاعك)
function showStudentReg() {
    var myModal = new bootstrap.Modal(document.getElementById('studentModal'));
    myModal.show();
}

// 2. معالجة إرسال الفورم وحفظ البيانات
document.getElementById('studentForm').onsubmit = function(e) {
    e.preventDefault();

    // جلب البيانات من الخانات
    const name = document.getElementById('regName').value;
    const phone = document.getElementById('regPhone').value;
    const course = document.getElementById('regCourse').value;
    const date = new Date().toLocaleString('ar-EG');

    // إنشاء كائن الطالب الجديد
    const newStudent = { name, phone, course, date };

    // حفظ البيانات في ذاكرة المتصفح (LocalStorage)
    let students = JSON.parse(localStorage.getItem('registeredStudents')) || [];
    students.push(newStudent);
    localStorage.setItem('registeredStudents', JSON.stringify(students));

    // رسالة نجاح وإغلاق النافذة
    alert("تم تسجيل بياناتك بنجاح يا بشمهندس " + name + ". سيتم عرضها في لوحة المهندس.");
    
    // إغلاق المودال وتصفير الفورم
    bootstrap.Modal.getInstance(document.getElementById('studentModal')).hide();
    this.reset();
    
    // لو لوحة المهندس مفتوحة، حدّث الجدول فوراً
    if(typeof loadStudentsData === "function") {
        loadStudentsData();
    }
};



