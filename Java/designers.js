// designers.js - وظائف قسم فريق AM

// عناصر DOM
const designersModal = document.getElementById('designersModal');

// متغيرات عامة
let isDesignersModalOpen = false;
let designersData = [
    {
        id: 1,
        name: "عبدالحميد علي سالم",
        role: "مطور الواجهة",
        bio: "مطور واجهات أمامية متخصص في جافاسكريبت وتجربة المستخدم. يركز على جعل التطبيقات سهلة الاستخدام وسريعة الاستجابة.",
        skills: ["JavaScript", "CSS3", "Responsive Design", "React", "Vue.js"],
        experience: "4 سنوات",
        projects: 38,
        imgSrc: "Abdelhamid Ali Salem.jpeg"
    },
    {
        id: 2,
        name: "مصطفى عبدالحميد",
        role: "مصمم واجهات",
        bio: "مصمم واجهات مستخدم متخصص في التصميم الشامل والوصول للجميع. خبرة 5 سنوات في تصميم واجهات لذوي الاحتياجات الخاصة.",
        skills: ["UI/UX", "تصميم شمولي", "تجربة المستخدم", "Figma", "Adobe XD"],
        experience: "5 سنوات",
        projects: 42,
        imgSrc: "Mostafa Abdelhamid Hitler.jpeg"
    }
];

// ==================== الدوال الأساسية ====================

// فتح نافذة فريق AM
window.openDesigners = function() {
    designersModal.style.display = 'block';
    document.body.style.overflow = 'hidden';
    isDesignersModalOpen = true;
    
    // إضافة تأثير عند الفتح
    setTimeout(() => {
        designersModal.classList.add('active');
    }, 10);
    
    // تحميل وتحسين الصور
    loadAndOptimizeImages();
    
    console.log("تم فتح نافذة فريق AM");
};

// إغلاق نافذة فريق AM
window.closeDesigners = function() {
    designersModal.classList.remove('active');
    
    setTimeout(() => {
        designersModal.style.display = 'none';
        document.body.style.overflow = 'auto';
        isDesignersModalOpen = false;
    }, 300);
    
    console.log("تم إغلاق نافذة فريق AM");
};

// تحميل وتحسين الصور
function loadAndOptimizeImages() {
    const designerImgs = document.querySelectorAll('.designer-img');
    
    designerImgs.forEach(img => {
        const originalSrc = img.src || img.getAttribute('src');
        const designerName = img.alt || '';
        
        img.classList.add('loading');
        
        if (!originalSrc || originalSrc.includes('undefined')) {
            if (designerName.includes('عبدالحميد')) {
                img.src = 'https://via.placeholder.com/400x400/7ED321/FFFFFF?text=عبدالحميد+علي';
            } else if (designerName.includes('مصطفى')) {
                img.src = 'https://via.placeholder.com/400x400/4A90E2/FFFFFF?text=مصطفى+عبدالحميد';
            }
        }
        
        img.onload = function() {
            this.classList.remove('loading');
            this.classList.add('loaded');
            console.log(`✅ تم تحميل صورة: ${this.alt}`);
        };
        
        img.onerror = function() {
            this.classList.remove('loading');
            console.log(`❌ فشل تحميل صورة: ${this.alt}`);
            
            if (this.alt.includes('عبدالحميد')) {
                this.src = 'https://via.placeholder.com/400x400/7ED321/FFFFFF?text=عبدالحميد+علي';
            } else if (this.alt.includes('مصطفى')) {
                this.src = 'https://via.placeholder.com/400x400/4A90E2/FFFFFF?text=مصطفى+عبدالحmيد';
            }
        };
    });
}

// ==================== تهيئة الصفحة ====================

// تهيئة قسم فريق AM عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', function() {
    console.log('بدء تهيئة قسم فريق AM...');
    
    // إضافة مستمعي الأحداث
    setupEventListeners();
    
    console.log('اكتملت تهيئة قسم فريق AM');
});

// إعداد مستمعي الأحداث
function setupEventListeners() {
    // إغلاق النافذة عند النقر على زر الإغلاق
    const closeButtons = document.querySelectorAll('.close');
    closeButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const modal = this.closest('.modal');
            if (modal.id === 'designersModal') {
                closeDesigners();
            }
        });
    });
    
    // إغلاق النافذة عند النقر خارجها
    window.addEventListener('click', function(event) {
        if (event.target === designersModal) {
            closeDesigners();
        }
    });
    
    // إغلاق النافذة عند الضغط على زر Escape
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape' && isDesignersModalOpen) {
            closeDesigners();
        }
    });
}

console.log('✅ تم تحميل ملف designers.js بنجاح');