// بيانات المستخدمين (في التطبيق الحقيقي تكون في قاعدة بيانات)
const users = JSON.parse(localStorage.getItem('users')) || [
    {
        id: 1,
        fullName: 'أحمد محمد',
        email: 'ahmed@test.com',
        password: '123456',
        userType: 'student',
        joinDate: new Date().toISOString()
    },
    {
        id: 2, 
        fullName: 'سارة أحمد',
        email: 'sara@test.com', 
        password: '123456',
        userType: 'student',
        joinDate: new Date().toISOString()
    }
];

// حفظ البيانات في localStorage
function saveUsers() {
    localStorage.setItem('users', JSON.stringify(users));
}

// تسجيل الدخول
document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const email = document.getElementById('email').value.trim();
            const password = document.getElementById('password').value;
            
            // التحقق من الحقول الفارغة
            if (!email || !password) {
                showNotification('❌ يرجى ملء جميع الحقول', 'error');
                return;
            }
            
            const user = users.find(u => u.email === email && u.password === password);
            
            if (user) {
                // حفظ بيانات المستخدم الحالي
                localStorage.setItem('currentUser', JSON.stringify(user));
                
                // تهيئة بيانات التقدم إذا لم تكن موجودة
                if (!localStorage.getItem('userProgress')) {
                    const initialProgress = {
                        points: 0,
                        completedTasks: 0,
                        watchedVideos: 0,
                        completedTests: 0,
                        gamesPlayed: 0,
                        skillsLearned: 0
                    };
                    localStorage.setItem('userProgress', JSON.stringify(initialProgress));
                }
                
                showNotification('🎉 تم تسجيل الدخول بنجاح!', 'success');
                
                // الانتقال للصفحة الرئيسية بعد ثانية
                setTimeout(() => {
                    window.location.href = 'index.html';
                }, 1000);
            } else {
                showNotification('❌ البريد الإلكتروني أو كلمة المرور غير صحيحة', 'error');
            }
        });
    }
    
    if (registerForm) {
        registerForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const fullName = document.getElementById('fullName').value.trim();
            const email = document.getElementById('email').value.trim();
            const password = document.getElementById('password').value;
            const confirmPassword = document.getElementById('confirmPassword').value;
            const userType = document.getElementById('userType').value;
            
            // التحقق من الحقول الفارغة
            if (!fullName || !email || !password || !confirmPassword || !userType) {
                showNotification('❌ يرجى ملء جميع الحقول', 'error');
                return;
            }
            
            // التحقق من صحة البريد الإلكتروني
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                showNotification('❌ يرجى إدخال بريد إلكتروني صحيح', 'error');
                return;
            }
            
            // التحقق من كلمة المرور
            if (password !== confirmPassword) {
                showNotification('❌ كلمة المرور غير متطابقة', 'error');
                return;
            }
            
            if (password.length < 6) {
                showNotification('❌ كلمة المرور يجب أن تكون 6 أحرف على الأقل', 'error');
                return;
            }
            
            if (users.find(u => u.email === email)) {
                showNotification('❌ هذا البريد الإلكتروني مستخدم بالفعل', 'error');
                return;
            }
            
            // إنشاء مستخدم جديد
            const newUser = {
                id: users.length + 1,
                fullName,
                email,
                password,
                userType,
                joinDate: new Date().toISOString()
            };
            
            users.push(newUser);
            saveUsers();
            
            showNotification('🎉 تم إنشاء الحساب بنجاح!', 'success');
            
            // الانتقال لصفحة تسجيل الدخول بعد ثانيتين
            setTimeout(() => {
                window.location.href = 'login.html';
            }, 2000);
        });
    }
    
    // إذا كان المستخدم مسجل دخولاً بالفعل، نقله للصفحة الرئيسية
    if (window.location.pathname.includes('login.html') || window.location.pathname.includes('register.html')) {
        const currentUser = JSON.parse(localStorage.getItem('currentUser'));
        if (currentUser) {
            window.location.href = 'index.html';
        }
    }
});

// تسجيل دخول سريع للاختبار
function quickLogin(name) {
    const testUsers = {
        'ahmed': { 
            email: 'ahmed@test.com', 
            password: '123456',
            fullName: 'أحمد محمد'
        },
        'sara': { 
            email: 'sara@test.com', 
            password: '123456',
            fullName: 'سارة أحمد'
        }
    };
    
    const user = testUsers[name];
    if (user) {
        document.getElementById('email').value = user.email;
        document.getElementById('password').value = user.password;
        showNotification(`🔓 جاري تسجيل الدخول كـ ${user.fullName}...`, 'success');
        
        // تسجيل الدخول تلقائياً بعد ثانية
        setTimeout(() => {
            // محاكاة عملية تسجيل الدخول
            const newUser = {
                id: users.length + 1,
                fullName: user.fullName,
                email: user.email,
                password: user.password,
                userType: 'student',
                joinDate: new Date().toISOString()
            };
            
            // حفظ المستخدم إذا لم يكن موجوداً
            if (!users.find(u => u.email === user.email)) {
                users.push(newUser);
                saveUsers();
            }
            
            localStorage.setItem('currentUser', JSON.stringify(newUser));
            
            // تهيئة بيانات التقدم
            if (!localStorage.getItem('userProgress')) {
                const initialProgress = {
                    points: 0,
                    completedTasks: 0,
                    watchedVideos: 0,
                    completedTests: 0,
                    gamesPlayed: 0,
                    skillsLearned: 0
                };
                localStorage.setItem('userProgress', JSON.stringify(initialProgress));
            }
            
            showNotification('🎉 تم تسجيل الدخول بنجاح!', 'success');
            
            setTimeout(() => {
                window.location.href = 'index.html';
            }, 1000);
            
        }, 1000);
    }
}

// دالة عرض الإشعارات
function showNotification(message, type = 'info') {
    // إزالة أي إشعارات سابقة
    const oldNotifications = document.querySelectorAll('.auth-notification');
    oldNotifications.forEach(notif => notif.remove());
    
    const notification = document.createElement('div');
    const bgColor = type === 'success' ? '#4cc9f0' : type === 'error' ? '#f72585' : '#4361ee';
    
    notification.className = 'auth-notification';
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        left: 50%;
        transform: translateX(-50%);
        background: ${bgColor};
        color: white;
        padding: 15px 25px;
        border-radius: 15px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.2);
        z-index: 1000;
        font-size: 16px;
        animation: slideIn 0.3s ease;
    `;
    
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        if (notification.parentElement) {
            notification.remove();
        }
    }, 3000);
}

// التحقق من صحة البريد الإلكتروني
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}