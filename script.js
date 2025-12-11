// بيانات وهمية لعرض وظيفة البحث والتصفية (ستحل محلها بيانات قاعدة البيانات لاحقاً)
const dummyJobs = [
    { title: "مهندس برمجيات (باتنة)", description: "شركة تقنية تبحث عن مهندس متميز في React.", location: "باتنة", date: "2025-12-10" },
    { title: "محاسب مالي معتمد", description: "مطلوب محاسب بخبرة 5 سنوات في المحاسبة الدولية.", location: "الجزائر العاصمة", date: "2025-12-09" },
    { title: "مسؤول تسويق رقمي", description: "إدارة الحملات الإعلانية على السوشيال ميديا.", location: "قسنطينة", date: "2025-12-08" },
    { title: "سائق شاحنة خفيف", description: "رخصة قيادة سارية وحسن المظهر.", location: "باتنة", date: "2025-12-07" },
];

const jobListingsContainer = document.getElementById('job-listings');
const searchInput = document.getElementById('job-search');

// ===================================
// 1. وظيفة عرض التاريخ والوقت
// ===================================
function updateDateTime() {
    const now = new Date();
    const options = { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric', 
        hour: '2-digit', 
        minute: '2-digit', 
        second: '2-digit' 
    };
    
    const formattedDateTime = now.toLocaleDateString('ar-DZ', options);
    
    document.getElementById('datetime-display').textContent = `التاريخ والوقت الحالي: ${formattedDateTime}`;
}

// تحديث الوقت كل ثانية
setInterval(updateDateTime, 1000);
updateDateTime(); // تشغيل فوري عند التحميل

// ===================================
// 2. وظيفة عرض وتصفية الوظائف
// ===================================

function renderJobs(jobs) {
    jobListingsContainer.innerHTML = ''; // مسح المحتوى الحالي
    
    if (jobs.length === 0) {
        jobListingsContainer.innerHTML = '<p class="placeholder-text">لا توجد عروض عمل مطابقة لبحثك.</p>';
        return;
    }

    jobs.forEach(job => {
        const jobCard = document.createElement('div');
        jobCard.className = 'job-card';
        jobCard.innerHTML = `
            <h4>${job.title}</h4>
            <p><strong>المنطقة:</strong> ${job.location}</p>
            <p><strong>الوصف:</strong> ${job.description}</p>
            <p><small>تاريخ النشر: ${job.date}</small></p>
        `;
        jobListingsContainer.appendChild(jobCard);
    });
}

function filterJobs() {
    const searchTerm = searchInput.value.toLowerCase();
    
    const filteredJobs = dummyJobs.filter(job => 
        job.title.toLowerCase().includes(searchTerm) ||
        job.description.toLowerCase().includes(searchTerm) ||
        job.location.toLowerCase().includes(searchTerm)
    );
    
    renderJobs(filteredJobs);
}

// عرض جميع الوظائف عند تحميل الصفحة لأول مرة
renderJobs(dummyJobs);

// ===================================
// 3. دمج Facebook API (للتسجيل والمتابعة التلقائية)
// * يتطلب إعدادات متقدمة وخادم BackEnd *
// ===================================

// تهيئة Facebook SDK عند التحميل
window.fbAsyncInit = function() {
    FB.init({
      appId      : 'https://www.facebook.com/', // **استبدل هذا بمعرف تطبيقك على فيسبوك**
      cookie     : true,
      xfbml      : true,
      version    : 'v18.0'
    });
      
    FB.AppEvents.logPageView();   
};

// وظيفة تتحقق من حالة تسجيل الدخول بعد النقر على الزر
function checkLoginState() {
    FB.getLoginStatus(function(response) {
      statusChangeCallback(response);
    });
}

// التعامل مع استجابة تسجيل الدخول
function statusChangeCallback(response) {
    if (response.status === 'connected') {
        // المستخدم سجل الدخول بنجاح
        const userID = response.authResponse.userID;
        console.log('مستخدم الفيسبوك متصل. ID:', userID);
        
        // **الخطوة التالية (تتطلب خادم)**:
        // هنا يجب استدعاء دالة على الخادم (مثل تابع PHP أو Node.js)
        // لتمرير الـ access_token الخاص بالمستخدم، ثم استخدام Graph API
        // لمحاولة إضافة المستخدم كـ "متابع" أو "عضو" للمجموعة.
        // **ملاحظة:** إضافة الأعضاء تلقائياً للمجموعات الخاصة أو السرية صعبة جداً وتتطلب صلاحيات "مسؤول" المجموعة
        // والعديد من الأذونات المعقدة. الأسهل هو توجيههم لزر "المتابعة".

        // مثال على جلب بيانات المستخدم (للتأكد)
        FB.api('/me', {fields: 'name, email'}, function(response) {
            alert(`أهلاً بك يا ${response.name}! لقد تم تسجيل دخولك بنجاح. سنحاول الآن ربطك بالمجموعة.`);
        });

        // إذا كان لديك رابط "دعوة" خاص بالمجموعة:
        // يمكنك توجيه المستخدم مباشرة بعد نجاح التسجيل.
        // window.location.href = 'رابط_دعوة_المجموعة_الخاصة_بك';

    } else {
        console.log('المستخدم لم يسجل الدخول أو ألغى الصلاحيات.');
    }
}

// ===================================
// 4. وظائف إضافة الوظائف (تتطلب خادم)
// ===================================
// هذه الوظائف يتم التعامل معها في الخادم (Backend)
// مثال:
/*
function postNewJob(jobData) {
    // إرسال البيانات (jobData) إلى ملف الخادم (مثل add_job.php) باستخدام fetch أو Axios
    fetch('add_job.php', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(jobData)
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            alert('تمت إضافة الوظيفة بنجاح.');
            // تحديث قائمة الوظائف
        } else {
            alert('حدث خطأ: ' + data.message);
        }
    });
}
*/