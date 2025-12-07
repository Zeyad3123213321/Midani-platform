// نظام الإعدادات
let currentMathAnswer = 0;

function openSettings() {
    document.getElementById('settingsModal').style.display = 'block';
    generateMathQuestion();
}

function closeSettings() {
    document.getElementById('settingsModal').style.display = 'none';
}

function generateMathQuestion() {
    const num1 = Math.floor(Math.random() * 10) + 1;
    const num2 = Math.floor(Math.random() * 10) + 1;
    const operations = ['+', '-'];
    const operation = operations[Math.floor(Math.random() * operations.length)];
    
    let question, answer;
    if (operation === '+') {
        question = `ما ناتج ${num1} + ${num2}؟`;
        answer = num1 + num2;
    } else {
        // تأكد أن الناتج لا يكون سالباً
        const larger = Math.max(num1, num2);
        const smaller = Math.min(num1, num2);
        question = `ما ناتج ${larger} - ${smaller}؟`;
        answer = larger - smaller;
    }
    
    document.getElementById('mathQuestion').textContent = question;
    currentMathAnswer = answer;
}

function checkMathAnswer() {
    const userAnswer = parseInt(document.getElementById('mathAnswer').value);
    
    if (userAnswer === currentMathAnswer) {
        document.getElementById('settingsMenu').style.display = 'block';
        showNotification('✅ إجابة صحيحة! الإعدادات مفعلة', 'success');
    } else {
        showNotification('❌ إجابة خاطئة، حاول مرة أخرى', 'error');
        generateMathQuestion();
        document.getElementById('mathAnswer').value = '';
    }
}

function toggleDarkMode() {
    const isDark = document.getElementById('darkMode').checked;
    document.body.classList.toggle('dark-mode', isDark);
    localStorage.setItem('darkMode', isDark);
    
    if (isDark) {
        showNotification('🌙 تم تفعيل الوضع الليلي', 'success');
    } else {
        showNotification('☀️ تم تعطيل الوضع الليلي', 'success');
    }
}

function changeFontSize() {
    const size = document.getElementById('fontSize').value;
    const sizes = {
        'small': '14px',
        'medium': '16px', 
        'large': '18px',
        'x-large': '20px'
    };
    
    document.body.style.fontSize = sizes[size];
    localStorage.setItem('fontSize', size);
    showNotification(`🔠 حجم الخط: ${size}`, 'success');
}

function changeLanguage() {
    const lang = document.getElementById('language').value;
    if (lang === 'en') {
        // ترجمة الواجهة للإنجليزية
        translateToEnglish();
        showNotification('🌐 تم تحويل الواجهة إلى الإنجليزية', 'success');
    } else {
        // ترجمة الواجهة للعربية
        translateToArabic();
        showNotification('🌐 تم تحويل الواجهة إلى العربية', 'success');
    }
    localStorage.setItem('language', lang);
}

function translateToEnglish() {
    // ترجمة النصوص الرئيسية
    const translations = {
        'منصة التعلم الذكي': 'Smart Learning Platform',
        'أهلاً،': 'Welcome,',
        'لديك ٣ مهام اليوم': 'You have 3 tasks today',
        'مركز التعلم': 'Learning Center',
        'الألعاب التعليمية': 'Educational Games',
        'المهارات الحياتية': 'Life Skills',
        'تقدمي الشخصي': 'My Progress',
        'الاختبارات التفاعلية': 'Interactive Tests',
        'الفيديوهات التعليمية': 'Educational Videos',
        'المهام اليومية': 'Daily Tasks',
        'إحصائيات اليوم': "Today's Statistics",
        'تسجيل الخروج': 'Logout',
        'الإعدادات': 'Settings'
    };
    
    // تطبيق الترجمات
    Object.keys(translations).forEach(arabic => {
        const elements = document.querySelectorAll(`:contains("${arabic}")`);
        elements.forEach(element => {
            if (element.textContent.includes(arabic)) {
                element.textContent = element.textContent.replace(arabic, translations[arabic]);
            }
        });
    });
}

function translateToArabic() {
    // إعادة تحميل الصفحة للعودة للعربية
    window.location.reload();
}

function toggleSound() {
    const soundOn = document.getElementById('sound').checked;
    localStorage.setItem('sound', soundOn);
    showNotification(soundOn ? '🔊 الصوت مفعل' : '🔇 الصوت معطل', 'success');
}

// تحميل الإعدادات المحفوظة
function loadSettings() {
    // الوضع الليلي
    if (localStorage.getItem('darkMode') === 'true') {
        document.body.classList.add('dark-mode');
        document.getElementById('darkMode').checked = true;
    }
    
    // حجم الخط
    const fontSize = localStorage.getItem('fontSize') || 'medium';
    document.getElementById('fontSize').value = fontSize;
    changeFontSize();
    
    // اللغة
    const language = localStorage.getItem('language') || 'ar';
    document.getElementById('language').value = language;
    
    // الصوت
    const sound = localStorage.getItem('sound') !== 'false';
    document.getElementById('sound').checked = sound;
}

// إغلاق النافذة عند النقر خارجها
window.addEventListener('click', function(event) {
    const modal = document.getElementById('settingsModal');
    if (event.target === modal) {
        closeSettings();
    }
});