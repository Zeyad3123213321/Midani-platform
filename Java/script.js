// دالة التهيئة عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', function() {
    console.log("🚀 المنصة جاهزة للاستخدام!");
    
    // إضافة تأثير تحميل أولي
    showPageLoader();
    
    // تحميل بيانات المستخدم
    loadUserData();
    
    // تحميل التقدم
    loadUserProgress();
    
    // تحميل الإعدادات
    loadSettings();
    
    // إضافة event listeners
    addEventListeners();
    
    // إضافة تأثيرات للعناصر
    initAnimations();
    
    // إخفاء مؤشر التحميل بعد 1.5 ثانية
    setTimeout(hidePageLoader, 1500);
});

// تأثير تحميل الصفحة
function showPageLoader() {
    const loader = document.createElement('div');
    loader.id = 'pageLoader';
    loader.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: linear-gradient(135deg, #4361ee 0%, #4cc9f0 100%);
        z-index: 99999;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        color: white;
        font-family: 'Tajawal', sans-serif;
    `;
    
    loader.innerHTML = `
        <div class="loader-spinner">
            <div class="spinner"></div>
        </div>
        <h2 style="margin-top: 20px; animation: pulse 1.5s infinite;">جاري تحميل المنصة التعليمية...</h2>
        <p style="margin-top: 10px; opacity: 0.8;">تحضير تجربة تعليمية تفاعلية</p>
    `;
    
    document.body.appendChild(loader);
}

function hidePageLoader() {
    const loader = document.getElementById('pageLoader');
    if (loader) {
        loader.style.opacity = '0';
        loader.style.transition = 'opacity 0.5s ease';
        setTimeout(() => loader.remove(), 500);
    }
}

// تحميل بيانات المستخدم
function loadUserData() {
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    
    if (currentUser) {
        // تأثير ظهور اسم المستخدم
        setTimeout(() => {
            const userNameElement = document.getElementById('userName');
            if (userNameElement) {
                userNameElement.textContent = 'أهلاً، ' + currentUser.fullName;
                userNameElement.style.opacity = '0';
                userNameElement.style.animation = 'fadeInUp 0.8s ease forwards 0.3s';
            }
            
            const userAvatar = document.getElementById('userAvatar');
            if (userAvatar) {
                userAvatar.textContent = currentUser.fullName.split(' ').map(n => n[0]).join('').substring(0, 2);
                userAvatar.style.transform = 'scale(0)';
                userAvatar.style.animation = 'scaleIn 0.6s ease forwards 0.5s';
            }
        }, 800);
    } else {
        // إذا لم يكن هناك مستخدم مسجل، ارجع لصفحة التسجيل
        if (!window.location.pathname.includes('login.html') && !window.location.pathname.includes('register.html')) {
            window.location.href = 'login.html';
        }
    }
}

// تحميل التقدم مع تأثيرات
function loadUserProgress() {
    const progress = JSON.parse(localStorage.getItem('userProgress')) || {
        points: 0,
        completedTasks: 0,
        watchedVideos: 0,
        completedTests: 0,
        gamesPlayed: 0,
        skillsLearned: 0
    };
    
    // تحديث شريط التقدم الرئيسي مع تأثير
    const totalProgress = Math.min(
        (progress.completedTasks * 10) + 
        (progress.watchedVideos * 15) + 
        (progress.completedTests * 20) +
        (progress.gamesPlayed * 5) +
        (progress.skillsLearned * 10), 
        100
    );
    
    const progressBar = document.getElementById('mainProgress');
    if (progressBar) {
        progressBar.style.width = '0%';
        setTimeout(() => {
            progressBar.style.transition = 'width 1.5s cubic-bezier(0.34, 1.56, 0.64, 1)';
            progressBar.style.width = totalProgress + '%';
        }, 300);
    }
    
    const progressText = document.getElementById('progressText');
    if (progressText) {
        progressText.textContent = `إنجاز ${totalProgress}% من المسار`;
        progressText.style.animation = 'pulse 2s infinite';
    }
    
    // تحديث الإحصائيات مع تأثيرات
    updateStatWithAnimation('pointsStat', progress.points + ' نقطة');
    updateStatWithAnimation('tasksStat', progress.completedTasks + ' مهام');
    updateStatWithAnimation('videosStat', progress.watchedVideos + ' فيديو');
    
    // تحديث المهام
    updateTasksDisplay();
}

function updateStatWithAnimation(elementId, newValue) {
    const element = document.getElementById(elementId);
    if (element) {
        element.style.transform = 'scale(1.1)';
        element.style.transition = 'transform 0.3s ease';
        setTimeout(() => {
            element.textContent = newValue;
            element.style.transform = 'scale(1)';
        }, 150);
    }
}

// تحديث عرض المهام
function updateTasksDisplay() {
    const progress = JSON.parse(localStorage.getItem('userProgress')) || {
        completedTasks: 0
    };
    
    const remainingTasks = 3 - progress.completedTasks;
    const tasksElement = document.getElementById('userTasks');
    if (tasksElement) {
        tasksElement.textContent = `لديك ${remainingTasks} مهام اليوم`;
        tasksElement.style.animation = 'shake 0.5s ease';
        setTimeout(() => {
            tasksElement.style.animation = '';
        }, 500);
    }
}

// تحديث التقدم مع تأثيرات
function updateProgress(type, value) {
    const progress = JSON.parse(localStorage.getItem('userProgress')) || {
        points: 0,
        completedTasks: 0,
        watchedVideos: 0,
        completedTests: 0,
        gamesPlayed: 0,
        skillsLearned: 0
    };
    
    progress[type] += value;
    if (type === 'points') {
        progress.points += value;
    }
    
    localStorage.setItem('userProgress', JSON.stringify(progress));
    
    // تأثير اهتزاز عند تحديث النقاط
    if (type === 'points') {
        const pointsElement = document.getElementById('pointsStat');
        if (pointsElement) {
            pointsElement.style.animation = 'bounce 0.5s ease';
            setTimeout(() => {
                pointsElement.style.animation = '';
            }, 500);
        }
    }
    
    loadUserProgress();
}

// دالة لفتح الأقسام المختلفة مع انتقالات متقدمة
function openLearningSection() {
    showNotification('📚 جاري فتح مركز التعلم...', 'info');
    
    // تأثير انتقال إلى صفحة التعلم
    const transitionOverlay = createTransitionOverlay();
    transitionOverlay.innerHTML = `
        <div style="text-align: center; color: white;">
            <div class="loading-icon" style="font-size: 3rem; margin-bottom: 20px;">📚</div>
            <h3>جارٍ تحميل مركز التعلم</h3>
            <p>يتم تحضير المواد التعليمية التفاعلية...</p>
        </div>
    `;
    
    setTimeout(() => {
        transitionOverlay.remove();
        // هنا سيتم فتح صفحة التعلم الفعلية
        window.location.href = 'learning.html';
    }, 2000);
}

function openGamesSection() {
    showNotification('🎮 جاري تحميل الألعاب...', 'info');
    
    // تأثير انتقال للألعاب
    const transitionOverlay = createTransitionOverlay();
    transitionOverlay.innerHTML = `
        <div style="text-align: center; color: white;">
            <div class="loading-icon" style="font-size: 3rem; margin-bottom: 20px; animation: bounce 1s infinite;">🎮</div>
            <h3>جارٍ تحميل عالم الألعاب التعليمية</h3>
            <p>استعد لمغامرة تعليمية مسلية!</p>
        </div>
    `;
    
    setTimeout(() => {
        transitionOverlay.remove();
        // استدعاء الدالة من games.js
        if (typeof openGamesModal === 'function') {
            openGamesModal();
        } else {
            // إذا لم تكن الدالة موجودة، افتح صفحة الألعاب
            window.location.href = 'games.html';
        }
    }, 1500);
}

function openSkillsSection() {
    showNotification('🛠️ جاري تحميل المهارات...', 'info');
    
    // تأثير انتقال للمهارات
    const transitionOverlay = createTransitionOverlay();
    transitionOverlay.innerHTML = `
        <div style="text-align: center; color: white;">
            <div class="loading-icon" style="font-size: 3rem; margin-bottom: 20px; animation: spin 2s linear infinite;">⚙️</div>
            <h3>جارٍ تحميل مركز المهارات</h3>
            <p>تجهيز الأدوات والتقنيات التعليمية...</p>
        </div>
    `;
    
    setTimeout(() => {
        transitionOverlay.remove();
        // استدعاء الدالة من skills.js
        if (typeof openSkillsModal === 'function') {
            openSkillsModal();
        } else {
            window.location.href = 'skills.html';
        }
    }, 1500);
}

function createTransitionOverlay() {
    const overlay = document.createElement('div');
    overlay.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: linear-gradient(135deg, #4361ee 0%, #4cc9f0 100%);
        z-index: 99998;
        display: flex;
        align-items: center;
        justify-content: center;
        opacity: 0;
        animation: fadeIn 0.5s ease forwards;
    `;
    
    document.body.appendChild(overlay);
    return overlay;
}

function showProgress() {
    const progress = JSON.parse(localStorage.getItem('userProgress')) || {
        points: 0,
        completedTasks: 0,
        watchedVideos: 0,
        completedTests: 0,
        gamesPlayed: 0,
        skillsLearned: 0
    };
    
    const progressHTML = `
        <div class="custom-modal">
            <div class="modal-header">
                <h2>📊 تقدمي الشخصي</h2>
                <button onclick="closeModal()" class="close-btn">✕</button>
            </div>
            <div class="modal-body">
                <div class="progress-stats">
                    ${Object.entries(progress).map(([key, value], index) => `
                        <div class="stat-item" style="animation-delay: ${index * 0.1}s">
                            <span>${getStatIcon(key)} ${getStatLabel(key)}:</span>
                            <span class="stat-value">${value}</span>
                        </div>
                    `).join('')}
                </div>
                <div class="progress-summary">
                    <h3>ملخص التقدم</h3>
                    <p>${getProgressMessage(progress)}</p>
                    <div class="progress-circle">
                        <div class="circle" style="--progress: ${calculateTotalProgress(progress)}%">
                            <span>${calculateTotalProgress(progress)}%</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    showModal(progressHTML);
}

function getStatIcon(key) {
    const icons = {
        points: '⭐',
        completedTasks: '✅',
        watchedVideos: '🎥',
        completedTests: '🧩',
        gamesPlayed: '🎮',
        skillsLearned: '🛠️'
    };
    return icons[key] || '📊';
}

function getStatLabel(key) {
    const labels = {
        points: 'النقاط الإجمالية',
        completedTasks: 'المهام المكتملة',
        watchedVideos: 'الفيديوهات المشاهدة',
        completedTests: 'الاختبارات المكتملة',
        gamesPlayed: 'الألعاب الملعوبة',
        skillsLearned: 'المهارات المتعلمة'
    };
    return labels[key] || key;
}

function getProgressMessage(progress) {
    const total = calculateTotalProgress(progress);
    if (total >= 80) return 'ممتاز! أنت على الطريق الصحيح لتصبح محترفاً! 🚀';
    if (total >= 60) return 'عمل رائع! استمر في التعلم والتقدم 💪';
    if (total >= 40) return 'جيد جداً! يمكنك تحقيق المزيد 📈';
    if (total >= 20) return 'بداية جيدة! استمر في اكتساب المهارات 🌱';
    return 'ابدأ رحلتك التعليمية الآن! 🌟';
}

function calculateTotalProgress(progress) {
    return Math.min(
        (progress.completedTasks * 10) + 
        (progress.watchedVideos * 15) + 
        (progress.completedTests * 20) +
        (progress.gamesPlayed * 5) +
        (progress.skillsLearned * 10), 
        100
    );
}

// دالة عرض النماذج مع تأثيرات
function showModal(html) {
    closeModal();
    
    const modal = document.createElement('div');
    modal.className = 'custom-modal-overlay';
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0,0,0,0.8);
        backdrop-filter: blur(10px);
        z-index: 10000;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 20px;
        opacity: 0;
        animation: fadeIn 0.3s ease forwards;
    `;
    
    modal.innerHTML = html;
    document.body.appendChild(modal);
    
    // إضافة تأثير ظهور للمحتوى
    setTimeout(() => {
        const modalContent = modal.querySelector('.custom-modal');
        if (modalContent) {
            modalContent.style.opacity = '0';
            modalContent.style.transform = 'translateY(30px) scale(0.95)';
            modalContent.style.animation = 'modalAppear 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) forwards 0.1s';
        }
    }, 50);
}

function closeModal() {
    const modal = document.querySelector('.custom-modal-overlay');
    if (modal) {
        modal.style.animation = 'fadeOut 0.3s ease forwards';
        setTimeout(() => modal.remove(), 300);
    }
}

// دالة تشغيل الفيديو مع تأثيرات متقدمة
function playVideo(videoId, button) {
    // تأثير على الزر قبل الفتح
    button.style.transform = 'scale(0.95)';
    button.style.transition = 'transform 0.2s ease';
    
    setTimeout(() => {
        // تحديث التقدم
        updateProgress('watchedVideos', 1);
        updateProgress('points', 10);
        
        // تعطيل الزر مع تأثير
        button.disabled = true;
        button.innerHTML = '<span class="check-icon">✓</span> تم المشاهدة';
        button.style.background = 'linear-gradient(135deg, var(--success) 0%, #2ecc71 100%)';
        button.style.transform = 'scale(1)';
        button.style.animation = 'pulseSuccess 1s ease';
        
        // إنشاء مشغل الفيديو
        const videoPlayer = document.createElement('div');
        videoPlayer.className = 'video-player-overlay';
        videoPlayer.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0,0,0,0.95);
            z-index: 10001;
            display: flex;
            align-items: center;
            justify-content: center;
            opacity: 0;
            animation: fadeIn 0.4s ease forwards;
        `;
        
        const videoUrl = `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0&modestbranding=1`;
        
        videoPlayer.innerHTML = `
            <div class="video-container" style="position: relative; width: 90%; max-width: 1000px; transform: scale(0.9); opacity: 0;">
                <div class="video-header" style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 15px; color: white;">
                    <h3 style="margin: 0; font-size: 1.2rem;">🎬 جاري تشغيل الفيديو التعليمي</h3>
                    <button onclick="closeVideoPlayer()" 
                            style="background: rgba(255,255,255,0.1); color: white; border: none; padding: 8px 15px; border-radius: 5px; cursor: pointer; display: flex; align-items: center; gap: 5px; transition: all 0.3s ease;">
                        <span>✕</span> إغلاق
                    </button>
                </div>
                <div class="video-wrapper" style="position: relative; padding-bottom: 56.25%; height: 0; border-radius: 15px; overflow: hidden; box-shadow: 0 20px 40px rgba(0,0,0,0.5);">
                    <iframe width="100%" height="100%" src="${videoUrl}" 
                            frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                            allowfullscreen
                            style="position: absolute; top: 0; left: 0; width: 100%; height: 100%;">
                    </iframe>
                </div>
                <div class="video-info" style="color: white; margin-top: 15px; padding: 15px; background: rgba(255,255,255,0.05); border-radius: 10px;">
                    <p>🎯 كسبت <strong>10 نقاط</strong> لمشاهدة هذا الفيديو التعليمي!</p>
                </div>
            </div>
        `;
        
        document.body.appendChild(videoPlayer);
        
        // تأثير ظهور الحاوية
        setTimeout(() => {
            const container = videoPlayer.querySelector('.video-container');
            container.style.transition = 'all 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)';
            container.style.transform = 'scale(1)';
            container.style.opacity = '1';
        }, 300);
    }, 200);
}

function closeVideoPlayer() {
    const player = document.querySelector('.video-player-overlay');
    if (player) {
        player.style.animation = 'fadeOut 0.3s ease forwards';
        setTimeout(() => player.remove(), 300);
    }
}

// دالة المهام مع تأثيرات متقدمة
function setupTaskListeners() {
    const taskItems = document.querySelectorAll('.task-item');
    taskItems.forEach((item, index) => {
        item.style.animationDelay = `${index * 0.1}s`;
        
        item.addEventListener('click', function() {
            const checkbox = this.querySelector('.task-checkbox');
            const isChecked = checkbox.classList.contains('checked');
            const points = parseInt(this.getAttribute('data-points')) || 10;
            
            if (!isChecked) {
                // تأثير على العنصر
                this.style.transform = 'scale(0.98)';
                this.style.transition = 'all 0.3s ease';
                
                setTimeout(() => {
                    // تأخير بسيط للتأثير
                    checkbox.classList.add('checked');
                    this.style.background = 'linear-gradient(135deg, #e8f5e8 0%, #d4edda 100%)';
                    this.style.transform = 'scale(1)';
                    this.style.boxShadow = '0 5px 15px rgba(46, 204, 113, 0.3)';
                    
                    // تأثير على علامة الاختيار
                    const checkIcon = checkbox.querySelector('.check-icon');
                    if (checkIcon) {
                        checkIcon.style.transform = 'scale(0)';
                        checkIcon.style.animation = 'scaleIn 0.3s ease forwards 0.2s';
                    }
                    
                    // تحديث التقدم
                    updateProgress('completedTasks', 1);
                    updateProgress('points', points);
                    
                    // إشعار خاص
                    showNotification(`🎉 مبروك! أكملت المهمة وكسبت ${points} نقطة`, 'success');
                    
                    // تأثير الكونفيتي
                    showConfetti();
                    
                    // تأثير اهتزاز خفيف
                    this.style.animation = 'taskComplete 0.5s ease';
                    setTimeout(() => {
                        this.style.animation = '';
                    }, 500);
                }, 150);
            }
        });
        
        // تأثير hover
        item.addEventListener('mouseenter', function() {
            if (!this.querySelector('.task-checkbox').classList.contains('checked')) {
                this.style.transform = 'translateY(-5px)';
                this.style.transition = 'transform 0.3s ease';
            }
        });
        
        item.addEventListener('mouseleave', function() {
            if (!this.querySelector('.task-checkbox').classList.contains('checked')) {
                this.style.transform = 'translateY(0)';
            }
        });
    });
}

// دالة عرض الإشعارات مع تأثيرات متقدمة
function showNotification(message, type = 'info') {
    // إزالة أي إشعارات سابقة
    const oldNotifications = document.querySelectorAll('.notification');
    oldNotifications.forEach(notif => {
        notif.style.animation = 'slideOutRight 0.3s ease forwards';
        setTimeout(() => notif.remove(), 300);
    });
    
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 25px;
        background: ${type === 'success' ? 'linear-gradient(135deg, #2ecc71, #27ae60)' : 
                     type === 'error' ? 'linear-gradient(135deg, #e74c3c, #c0392b)' :
                     'linear-gradient(135deg, #3498db, #2980b9)'};
        color: white;
        border-radius: 10px;
        box-shadow: 0 10px 25px rgba(0,0,0,0.2);
        z-index: 9999;
        transform: translateX(150%);
        opacity: 0;
        animation: slideInRight 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
        display: flex;
        align-items: center;
        gap: 10px;
        max-width: 350px;
    `;
    
    const icon = type === 'success' ? '✅' : type === 'error' ? '❌' : 'ℹ️';
    notification.innerHTML = `
        <span style="font-size: 1.2rem;">${icon}</span>
        <span>${message}</span>
    `;
    
    document.body.appendChild(notification);
    
    // إزالة الإشعار بعد 4 ثواني
    setTimeout(() => {
        if (notification.parentElement) {
            notification.style.animation = 'slideOutRight 0.5s ease forwards';
            setTimeout(() => notification.remove(), 500);
        }
    }, 4000);
}

// دالة تأثير الكونفيتي المتقدمة
function showConfetti() {
    const colors = ['#4361ee', '#4cc9f0', '#7209b7', '#f72585', '#4ade80'];
    
    for (let i = 0; i < 100; i++) {
        createConfettiPiece(colors);
    }
}

function createConfettiPiece(colors) {
    const confetti = document.createElement('div');
    confetti.style.cssText = `
        position: fixed;
        width: 10px;
        height: 10px;
        background: ${colors[Math.floor(Math.random() * colors.length)]};
        top: -20px;
        left: ${Math.random() * 100}vw;
        border-radius: ${Math.random() > 0.5 ? '50%' : '0'};
        z-index: 9998;
        opacity: ${Math.random() * 0.7 + 0.3};
        transform: rotate(${Math.random() * 360}deg);
    `;
    
    document.body.appendChild(confetti);
    
    const animation = confetti.animate([
        { 
            transform: `translate(0, 0) rotate(0deg)`,
            opacity: 1 
        },
        { 
            transform: `translate(${Math.random() * 100 - 50}px, 100vh) rotate(${Math.random() * 720}deg)`,
            opacity: 0 
        }
    ], {
        duration: Math.random() * 2000 + 2000,
        easing: 'cubic-bezier(0.215, 0.610, 0.355, 1)'
    });
    
    animation.onfinish = () => confetti.remove();
}

// تهيئة الأنيميشن للعناصر
function initAnimations() {
    const cards = document.querySelectorAll('.card, .test-card, .video-card, .skill-card');
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.animation = `cardAppear 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) forwards ${index * 0.1 + 0.5}s`;
    });
}

// إضافة event listeners متقدمة
function addEventListeners() {
    // أزرار الفيديو
    const videoButtons = document.querySelectorAll('.video-btn');
    videoButtons.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            const videoId = this.getAttribute('data-video');
            playVideo(videoId, this);
        });
    });
    
    // المهام
    setupTaskListeners();
    
    // تأثيرات التمرير
    window.addEventListener('scroll', function() {
        const cards = document.querySelectorAll('.card, .test-card, .video-card, .skill-card');
        cards.forEach(card => {
            const cardTop = card.getBoundingClientRect().top;
            if (cardTop < window.innerHeight - 100) {
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
                card.style.transition = 'all 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)';
            }
        });
    });
    
    // تأثيرات hover للبطاقات
    const interactiveCards = document.querySelectorAll('.interactive-card');
    interactiveCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
            this.style.boxShadow = '0 20px 40px rgba(0,0,0,0.15)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
            this.style.boxShadow = '';
        });
    });
    
    // إضافة تأثير النقر على جميع الأزرار التفاعلية
    const interactiveButtons = document.querySelectorAll('.interactive-btn, .action-btn');
    interactiveButtons.forEach(btn => {
        btn.addEventListener('mousedown', function() {
            this.style.transform = 'scale(0.95)';
        });
        
        btn.addEventListener('mouseup', function() {
            this.style.transform = 'scale(1)';
        });
        
        btn.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    });
}

// إضافة أنيميشن CSS
function addAnimationStyles() {
    const style = document.createElement('style');
    style.textContent = `
        @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
        }
        
        @keyframes fadeOut {
            from { opacity: 1; }
            to { opacity: 0; }
        }
        
        @keyframes fadeInUp {
            from { 
                opacity: 0; 
                transform: translateY(20px); 
            }
            to { 
                opacity: 1; 
                transform: translateY(0); 
            }
        }
        
        @keyframes slideInRight {
            from { 
                transform: translateX(150%); 
                opacity: 0; 
            }
            to { 
                transform: translateX(0); 
                opacity: 1; 
            }
        }
        
        @keyframes slideOutRight {
            from { 
                transform: translateX(0); 
                opacity: 1; 
            }
            to { 
                transform: translateX(150%); 
                opacity: 0; 
            }
        }
        
        @keyframes scaleIn {
            from { transform: scale(0); }
            to { transform: scale(1); }
        }
        
        @keyframes bounce {
            0%, 20%, 50%, 80%, 100% { transform: translateY(0); }
            40% { transform: translateY(-10px); }
            60% { transform: translateY(-5px); }
        }
        
        @keyframes pulse {
            0% { transform: scale(1); }
            50% { transform: scale(1.05); }
            100% { transform: scale(1); }
        }
        
        @keyframes pulseSuccess {
            0% { box-shadow: 0 0 0 0 rgba(46, 204, 113, 0.7); }
            70% { box-shadow: 0 0 0 15px rgba(46, 204, 113, 0); }
            100% { box-shadow: 0 0 0 0 rgba(46, 204, 113, 0); }
        }
        
        @keyframes spin {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
        }
        
        @keyframes shake {
            0%, 100% { transform: translateX(0); }
            10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
            20%, 40%, 60%, 80% { transform: translateX(5px); }
        }
        
        @keyframes cardAppear {
            from { 
                opacity: 0; 
                transform: translateY(30px) scale(0.95); 
            }
            to { 
                opacity: 1; 
                transform: translateY(0) scale(1); 
            }
        }
        
        @keyframes modalAppear {
            from { 
                opacity: 0; 
                transform: translateY(30px) scale(0.95); 
            }
            to { 
                opacity: 1; 
                transform: translateY(0) scale(1); 
            }
        }
        
        @keyframes taskComplete {
            0% { transform: scale(1); }
            25% { transform: scale(1.05); }
            50% { transform: scale(1); }
            75% { transform: scale(1.03); }
            100% { transform: scale(1); }
        }
        
        .progress-circle {
            display: flex;
            justify-content: center;
            margin: 20px 0;
        }
        
        .circle {
            width: 100px;
            height: 100px;
            border-radius: 50%;
            background: conic-gradient(#4cc9f0 0% var(--progress), #e0e0e0 var(--progress) 100%);
            display: flex;
            align-items: center;
            justify-content: center;
            position: relative;
        }
        
        .circle::before {
            content: '';
            position: absolute;
            width: 80px;
            height: 80px;
            background: white;
            border-radius: 50%;
        }
        
        body.dark-mode .circle::before {
            background: #2d2d2d;
        }
        
        .circle span {
            position: relative;
            z-index: 1;
            font-weight: bold;
            color: var(--primary);
        }
        
        .check-icon {
            display: inline-block;
            animation: scaleIn 0.3s ease forwards;
        }
        
        .interactive-card {
            transition: all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
            cursor: pointer;
        }
        
        .interactive-btn, .action-btn {
            transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
            cursor: pointer;
            position: relative;
            overflow: hidden;
        }
        
        .interactive-btn::after, .action-btn::after {
            content: '';
            position: absolute;
            top: 50%;
            left: 50%;
            width: 5px;
            height: 5px;
            background: rgba(255, 255, 255, 0.5);
            opacity: 0;
            border-radius: 100%;
            transform: scale(1, 1) translate(-50%);
            transform-origin: 50% 50%;
        }
        
        .interactive-btn:focus:not(:active)::after,
        .action-btn:focus:not(:active)::after {
            animation: ripple 1s ease-out;
        }
        
        @keyframes ripple {
            0% {
                transform: scale(0, 0);
                opacity: 0.5;
            }
            100% {
                transform: scale(20, 20);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
}

// تسجيل الخروج مع تأثيرات
function logout() {
    const transitionOverlay = createTransitionOverlay();
    transitionOverlay.innerHTML = `
        <div style="text-align: center; color: white;">
            <div class="loading-icon" style="font-size: 3rem; margin-bottom: 20px;">👋</div>
            <h3>جاري تسجيل الخروج...</h3>
            <p>نراكم قريباً في رحلة تعليمية جديدة!</p>
        </div>
    `;
    
    showNotification('👋 تم تسجيل الخروج بنجاح', 'info');
    
    setTimeout(() => {
        localStorage.removeItem('currentUser');
        window.location.href = 'login.html';
    }, 2000);
}

// تحميل الإعدادات
function loadSettings() {
    addAnimationStyles();
    
    // تعيين النسق إذا كان محفوظاً
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-mode');
    }
}

// تهيئة كل شيء عند تحميل الصفحة
setTimeout(() => {
    // تشغيل التأثيرات بعد تحميل الصفحة
    const elements = document.querySelectorAll('[data-animate]');
    elements.forEach((el, index) => {
        setTimeout(() => {
            el.style.animation = 'fadeInUp 0.8s ease forwards';
        }, index * 100);
    });
}, 1000);
