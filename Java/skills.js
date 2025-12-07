// المهارات الحياتية
const skills = {
    communication: {
        name: "مهارات التواصل",
        icon: "💬",
        exercises: [
            {
                title: "التعريف بالنفس",
                steps: [
                    "قل: أهلاً، أنا اسمي [اسمك]",
                    "أعطِ عمرك: عمري [عمرك] سنوات", 
                    "قل ما تحب أن تفعله: أحب أن العب وأتعلم",
                    "قل: تشرفت بمعرفتك"
                ],
                practice: "حاول أن تعرف بنفسك لمرآة أو لأحد أفراد العائلة"
            },
            {
                title: "طلب المساعدة",
                steps: [
                    "ابدأ بكلمة لطيفة: من فضلك",
                    "اطلب ما تريده بوضوح: هل يمكنك مساعدتي في...",
                    "اشرح ما تحتاجه: أحتاج مساعدة في...",
                    "اشكر الشخص: شكراً لك، أقدر مساعدتك"
                ],
                practice: "تمرن على طلب أشياء بسيطة من حولك"
            }
        ]
    },
    daily: {
        name: "المهارات اليومية", 
        icon: "🏠",
        exercises: [
            {
                title: "ترتيب الغرفة",
                steps: [
                    "اجمع كل الألعاب وضعهما في السلة",
                    "رتب السرير ونظم الوسائد",
                    "نظف الطاولة وارفع الأوراق",
                    "رتب الكتب على الرف بشكل منظم"
                ],
                practice: "حاول ترتيب غرفتك الآن خطوة بخطوة"
            },
            {
                title: "ارتداء الملابس",
                steps: [
                    "اختر الملابس المناسبة للمناسبة",
                    "ارتدي الملابس الداخلية أولاً",
                    "ثم ارتدي الملابس الرئيسية", 
                    "تأكد من أن الملابس نظيمة ومريحة",
                    "ارتدي الحذاء المناسب"
                ],
                practice: "تمرن على ارتداء ملابسك بنفسك كل يوم"
            }
        ]
    },
    social: {
        name: "المهارات الاجتماعية",
        icon: "👥",
        exercises: [
            {
                title: "التحية والوداع",
                steps: [
                    "عند المقابلة قل: السلام عليكم أو أهلاً",
                    "ابتسم وانظر في عيني الشخص",
                    "اسأل عن الأحوال: كيف حالك؟",
                    "عند المغادرة قل: مع السلامة أو إلى اللقاء"
                ],
                practice: "حاول أن تحيي ثلاثة أشخاص اليوم"
            }
        ]
    }
};

function openSkillsModal() {
    const skillsHTML = `
        <div class="skills-modal">
            <div class="modal-header">
                <h2>🛠️ المهارات الحياتية</h2>
                <button onclick="closeModal()" class="close-btn">✕</button>
            </div>
            <div class="skills-categories">
                ${Object.entries(skills).map(([key, category]) => `
                    <div class="skill-category" onclick="showSkillExercises('${key}')">
                        <div class="category-icon">${category.icon}</div>
                        <h3>${category.name}</h3>
                        <p>${category.exercises.length} تمارين متاحة</p>
                    </div>
                `).join('')}
            </div>
        </div>
    `;
    
    showModal(skillsHTML);
}

function showSkillExercises(skillType) {
    const skill = skills[skillType];
    const exercisesHTML = `
        <div class="exercises-modal">
            <div class="modal-header">
                <h2>${skill.icon} ${skill.name}</h2>
                <button onclick="openSkillsModal()" class="back-btn">← رجوع</button>
            </div>
            <div class="exercises-list">
                ${skill.exercises.map((exercise, index) => `
                    <div class="exercise-item" onclick="startExercise('${skillType}', ${index})">
                        <div class="exercise-icon">${index + 1}</div>
                        <div class="exercise-info">
                            <h4>${exercise.title}</h4>
                            <p>${exercise.steps.length} خطوة</p>
                        </div>
                        <button class="btn">ابدأ التمرين</button>
                    </div>
                `).join('')}
            </div>
        </div>
    `;
    
    showModal(exercisesHTML);
}

function startExercise(skillType, exerciseIndex) {
    const exercise = skills[skillType].exercises[exerciseIndex];
    let currentStep = 0;
    
    const exerciseHTML = `
        <div class="exercise-modal">
            <div class="modal-header">
                <h2>${exercise.title}</h2>
                <button onclick="showSkillExercises('${skillType}')" class="back-btn">← رجوع</button>
            </div>
            <div class="exercise-content">
                <div class="progress-steps">
                    <span>الخطوة ${currentStep + 1} من ${exercise.steps.length}</span>
                    <div class="step-progress">
                        <div class="step-fill" style="width: ${(currentStep / exercise.steps.length) * 100}%"></div>
                    </div>
                </div>
                <div class="step-display">
                    <div class="step-card">
                        <h3>${exercise.steps[currentStep]}</h3>
                    </div>
                </div>
                <div class="step-actions">
                    <button class="btn btn-secondary" onclick="previousStep(${exercise.steps.length})" ${currentStep === 0 ? 'disabled' : ''}>
                        السابق
                    </button>
                    <button class="btn" onclick="nextStep(${exercise.steps.length}, '${skillType}', ${exerciseIndex})" id="nextBtn">
                        ${currentStep === exercise.steps.length - 1 ? 'إنهاء التمرين' : 'التالي →'}
                    </button>
                </div>
            </div>
        </div>
    `;
    
    showModal(exerciseHTML);
    
    // حفظ المتغيرات في window للوصول العالمي
    window.currentExercise = {
        skillType,
        exerciseIndex,
        currentStep,
        totalSteps: exercise.steps.length,
        exercise
    };
}

function nextStep(totalSteps, skillType, exerciseIndex) {
    window.currentExercise.currentStep++;
    
    if (window.currentExercise.currentStep < totalSteps) {
        document.querySelector('.step-card h3').textContent = 
            window.currentExercise.exercise.steps[window.currentExercise.currentStep];
        
        document.querySelector('.progress-steps span').textContent = 
            `الخطوة ${window.currentExercise.currentStep + 1} من ${totalSteps}`;
        
        document.querySelector('.step-fill').style.width = 
            `${(window.currentExercise.currentStep / totalSteps) * 100}%`;
        
        // تحديث زر السابق
        document.querySelector('.btn-secondary').disabled = false;
        
        // تحديث زر التالي
        if (window.currentExercise.currentStep === totalSteps - 1) {
            document.getElementById('nextBtn').textContent = 'إنهاء التمرين';
        }
    } else {
        // إنهاء التمرين
        showNotification('🎉 مبروك! أكملت التمرين بنجاح', 'success');
        updateProgress('skillsLearned', 1);
        updateProgress('points', 30);
        
        // عرض نافذة الممارسة
        showPracticeWindow(window.currentExercise.exercise.practice);
    }
}

function previousStep(totalSteps) {
    if (window.currentExercise.currentStep > 0) {
        window.currentExercise.currentStep--;
        
        document.querySelector('.step-card h3').textContent = 
            window.currentExercise.exercise.steps[window.currentExercise.currentStep];
        
        document.querySelector('.progress-steps span').textContent = 
            `الخطوة ${window.currentExercise.currentStep + 1} من ${totalSteps}`;
        
        document.querySelector('.step-fill').style.width = 
            `${(window.currentExercise.currentStep / totalSteps) * 100}%`;
        
        // تحديث زر السابق
        if (window.currentExercise.currentStep === 0) {
            document.querySelector('.btn-secondary').disabled = true;
        }
        
        // تحديث زر التالي
        document.getElementById('nextBtn').textContent = 'التالي →';
    }
}

function showPracticeWindow(practiceText) {
    const practiceHTML = `
        <div class="practice-modal">
            <div class="modal-header">
                <h2>💪 وقت الممارسة</h2>
                <button onclick="closeModal()" class="close-btn">✕</button>
            </div>
            <div class="practice-content">
                <div class="practice-icon">🎯</div>
                <h3>تدرب الآن</h3>
                <p>${practiceText}</p>
                <div class="practice-tips">
                    <h4>نصائح للممارسة:</h4>
                    <ul>
                        <li>كرر التمرين عدة مرات</li>
                        <li>اطلب المساعدة إذا احتجت</li>
                        <li>كن صبوراً مع نفسك</li>
                        <li>احتفل بتقدمك</li>
                    </ul>
                </div>
                <button class="btn" onclick="closeModal()">حسناً، سأتدرب</button>
            </div>
        </div>
    `;
    
    showModal(practiceHTML);
}

// إضافة الأنماط للمهارات
const skillsStyle = document.createElement('style');
skillsStyle.textContent = `
    .skills-categories {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
        gap: 20px;
        margin-top: 20px;
    }
    
    .skill-category {
        background: #f8f9fa;
        border-radius: 20px;
        padding: 25px;
        text-align: center;
        transition: all 0.3s ease;
        cursor: pointer;
        border: 2px solid transparent;
    }
    
    body.dark-mode .skill-category {
        background: #3d3d3d;
    }
    
    .skill-category:hover {
        transform: translateY(-5px);
        border-color: var(--primary);
        box-shadow: 0 15px 30px rgba(0,0,0,0.1);
    }
    
    .category-icon {
        font-size: 50px;
        margin-bottom: 15px;
    }
    
    .exercises-list {
        display: flex;
        flex-direction: column;
        gap: 15px;
        margin-top: 20px;
    }
    
    .exercise-item {
        display: flex;
        align-items: center;
        gap: 15px;
        padding: 20px;
        background: #f8f9fa;
        border-radius: 15px;
        transition: all 0.3s ease;
        cursor: pointer;
    }
    
    body.dark-mode .exercise-item {
        background: #3d3d3d;
    }
    
    .exercise-item:hover {
        transform: translateX(10px);
        background: #e9ecef;
    }
    
    body.dark-mode .exercise-item:hover {
        background: #4d4d4d;
    }
    
    .exercise-icon {
        width: 40px;
        height: 40px;
        background: var(--primary);
        color: white;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        font-weight: bold;
    }
    
    .exercise-info {
        flex: 1;
    }
    
    .exercise-info h4 {
        margin: 0 0 5px 0;
        color: var(--text);
    }
    
    .exercise-info p {
        margin: 0;
        color: #666;
    }
    
    body.dark-mode .exercise-info p {
        color: #ccc;
    }
    
    .exercise-content {
        text-align: center;
    }
    
    .progress-steps {
        margin: 20px 0;
    }
    
    .step-progress {
        width: 100%;
        height: 8px;
        background: #e9ecef;
        border-radius: 4px;
        margin: 10px 0;
        overflow: hidden;
    }
    
    body.dark-mode .step-progress {
        background: #4a5568;
    }
    
    .step-fill {
        height: 100%;
        background: var(--success);
        border-radius: 4px;
        transition: width 0.3s ease;
    }
    
    .step-display {
        margin: 30px 0;
    }
    
    .step-card {
        background: var(--primary);
        color: white;
        padding: 30px;
        border-radius: 20px;
        min-height: 150px;
        display: flex;
        align-items: center;
        justify-content: center;
    }
    
    .step-card h3 {
        font-size: 24px;
        margin: 0;
        text-align: center;
    }
    
    .step-actions {
        display: flex;
        justify-content: center;
        gap: 15px;
        margin-top: 20px;
    }
    
    .btn-secondary {
        background: #6c757d;
    }
    
    .btn-secondary:hover {
        background: #5a6268;
    }
    
    .btn:disabled {
        background: #ccc;
        cursor: not-allowed;
        transform: none;
    }
    
    .practice-content {
        text-align: center;
        padding: 20px;
    }
    
    .practice-icon {
        font-size: 80px;
        margin-bottom: 20px;
    }
    
    .practice-tips {
        background: #f8f9fa;
        padding: 20px;
        border-radius: 15px;
        margin: 20px 0;
        text-align: right;
    }
    
    body.dark-mode .practice-tips {
        background: #3d3d3d;
    }
    
    .practice-tips ul {
        list-style: none;
        padding: 0;
        margin: 10px 0;
    }
    
    .practice-tips li {
        padding: 5px 0;
        position: relative;
        padding-right: 20px;
    }
    
    .practice-tips li:before {
        content: "✓";
        position: absolute;
        right: 0;
        color: var(--success);
        font-weight: bold;
    }
`;
document.head.appendChild(skillsStyle);