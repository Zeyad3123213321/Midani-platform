// ==================== ملف tests.js - النسخة المحسنة ====================
const tests = {
    colors: {
        title: "🎨 اختبار الألوان",
        videoId: "jGNK-8-3aAE",
        questions: [
            {
                question: "ما لون التفاحة الناضجة؟",
                options: ["أحمر", "أزرق", "أخضر", "أصفر"],
                correct: 0,
                explanation: "التفاحة الناضجة تكون حمراء اللون لأنها تحتوي على صبغة الأنثوسيانين"
            },
            {
                question: "ما لون البحر؟",
                options: ["أحمر", "أزرق", "أخضر", "أصفر"],
                correct: 1,
                explanation: "البحر يظهر باللون الأزرق بسبب انعكاس لون السماء وامتصاص الماء للألوان الأخرى"
            },
            {
                question: "ما لون الشجرة؟",
                options: ["أحمر", "أزرق", "أخضر", "أصفر"],
                correct: 2,
                explanation: "الشجرة تكون خضراء اللون بسبب وجود مادة الكلوروفيل في أوراقها"
            },
            {
                question: "ما لون الموز؟",
                options: ["أحمر", "أزرق", "أخضر", "أصفر"],
                correct: 3,
                explanation: "الموز الناضج يكون أصفر اللون بينما الموز غير الناضج يكون أخضر"
            },
            {
                question: "ما لون النار؟",
                options: ["أحمر", "أزرق", "أخضر", "أصفر"],
                correct: 0,
                explanation: "النار تكون حمراء اللون بسبب درجة الحرارة المرتفعة وحرق المواد"
            }
        ]
    },
    animals: {
        title: "🐵 اختبار الحيوانات", 
        videoId: "CTk0V5b-_hM",
        questions: [
            {
                question: "أي حيوان يقول 'مواء'؟",
                options: ["كلب", "قطة", "بقرة", "أسد"],
                correct: 1,
                explanation: "القطة تقول 'مواء' عند التواصل مع البشر"
            },
            {
                question: "أي حيوان يطير؟",
                options: ["سمكة", "عصفور", "أرنب", "فيل"],
                correct: 1,
                explanation: "العصفور يطير في السماء بمساعدة جناحيه القويين"
            },
            {
                question: "أي حيوان يعيش في الماء؟",
                options: ["قرد", "حصان", "سمكة", "دجاجة"],
                correct: 2,
                explanation: "السمكة تعيش في الماء وتتنفس عن طريق الخياشيم"
            },
            {
                question: "أي حيوان يعطي الحليب؟",
                options: ["قطة", "كلب", "بقرة", "دجاجة"],
                correct: 2,
                explanation: "البقرة تعطي الحليب الذي نصنع منه الجبن والزبادي"
            },
            {
                question: "أي حيوان يبيض؟",
                options: ["بقرة", "دجاجة", "كلب", "قطة"],
                correct: 1,
                explanation: "الدجاجة تبيض البيض الذي نأكله في وجباتنا"
            }
        ]
    },
    shapes: {
        title: "🔺 اختبار الأشكال",
        videoId: "ZR_6BeEJcfI", 
        questions: [
            {
                question: "أي شكل له ٣ أضلاع؟",
                options: ["مربع", "مستطيل", "مثلث", "دائرة"],
                correct: 2,
                explanation: "المثلث له ٣ أضلاع و٣ زوايا"
            },
            {
                question: "أي شكل دائري؟",
                options: ["مربع", "مستطيل", "مثلث", "دائرة"],
                correct: 3,
                explanation: "الدائرة شكل دائري ليس له زوايا أو أضلاع"
            },
            {
                question: "أي شكل له ٤ أضلاع متساوية؟",
                options: ["مربع", "مستطيل", "مثلث", "دائرة"],
                correct: 0,
                explanation: "المربع له ٤ أضلاع متساوية و٤ زوايا قائمة"
            },
            {
                question: "أي شكل ليس له زوايا؟",
                options: ["مربع", "مستطيل", "مثلث", "دائرة"],
                correct: 3,
                explanation: "الدائرة ليس لها زوايا لأنها مستديرة بالكامل"
            },
            {
                question: "أي شكل يشبه الصندوق؟",
                options: ["مربع", "مستطيل", "مثلث", "دائرة"],
                correct: 0,
                explanation: "المربع يشبه الصندوق لأنه ذو شكل منتظم"
            }
        ]
    }
};

// متغيرات الاختبار
let currentTestData = null;
let currentQuestionIndex = 0;
let testScore = 0;
let userAnswers = [];
let timerInterval = null;
let timeLeft = 0;

// دالة بدء الاختبار
function startTest(testType) {
    currentTestData = tests[testType];
    currentQuestionIndex = 0;
    testScore = 0;
    userAnswers = [];
    
    // إعداد المؤقت (60 ثانية لكل سؤال)
    timeLeft = 60 * currentTestData.questions.length;
    
    showTestQuestion();
    
    // بدء المؤقت
    startTimer();
}

// دالة عرض السؤال
function showTestQuestion() {
    if (!currentTestData || currentQuestionIndex >= currentTestData.questions.length) {
        finishTest();
        return;
    }
    
    const question = currentTestData.questions[currentQuestionIndex];
    const testHTML = `
        <div class="test-modal" id="testModal">
            <div class="modal-header test-header">
                <h2>${currentTestData.title}</h2>
                <button onclick="closeTest()" class="close-btn">✕</button>
            </div>
            
            <div class="test-container">
                <!-- مؤشر التقدم -->
                <div class="test-progress">
                    <div class="progress-info">
                        <span class="progress-text">السؤال ${currentQuestionIndex + 1} من ${currentTestData.questions.length}</span>
                        <div class="score-display">⭐ ${testScore} نقطة</div>
                    </div>
                    <div class="progress-bar">
                        <div class="progress-fill" style="width: ${((currentQuestionIndex + 1) / currentTestData.questions.length) * 100}%"></div>
                    </div>
                    <div class="timer-container">
                        <span class="timer-icon">⏱️</span>
                        <span class="timer-text" id="testTimer">${formatTime(timeLeft)}</span>
                    </div>
                </div>
                
                <!-- منطقة السؤال المركزية -->
                <div class="question-center">
                    <div class="question-number">
                        <span class="number-badge">${currentQuestionIndex + 1}</span>
                    </div>
                    
                    <div class="question-card">
                        <h3 class="question-text">${question.question}</h3>
                        <div class="question-icon">
                            ${getQuestionIcon(currentTestData.title, currentQuestionIndex)}
                        </div>
                    </div>
                    
                    <!-- شبكة الأجوبة -->
                    <div class="options-grid">
                        ${question.options.map((option, index) => `
                            <div class="option-card" onclick="handleTestAnswer(${index})" data-index="${index}">
                                <div class="option-icon">${getOptionIcon(index)}</div>
                                <div class="option-text">${option}</div>
                            </div>
                        `).join('')}
                    </div>
                    
                    <!-- تلميحات وإرشادات -->
                    <div class="test-hints">
                        <div class="hint-card">
                            <span class="hint-icon">💡</span>
                            <span class="hint-text">اختر الإجابة الصحيحة ثم اضغط للتحقق</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    // إضافة أنماط الاختبار إذا لم تكن موجودة
    addTestStyles();
    
    // عرض النافذة
    showModal(testHTML);
    
    // إضافة تأثيرات للأجوبة
    setupOptionCards();
}

// دالة معالجة الإجابة
function handleTestAnswer(selectedIndex) {
    const question = currentTestData.questions[currentQuestionIndex];
    const optionCards = document.querySelectorAll('.option-card');
    
    // تعطيل جميع الأزرار
    optionCards.forEach(card => {
        card.style.pointerEvents = 'none';
        card.classList.add('disabled');
    });
    
    // تشغيل الصوت
    playAnswerSound();
    
    if (selectedIndex === question.correct) {
        // الإجابة الصحيحة
        optionCards[selectedIndex].classList.add('correct-answer');
        
        // إضافة النقاط
        testScore += 20;
        
        // حفظ الإجابة
        userAnswers[currentQuestionIndex] = {
            selected: selectedIndex,
            correct: true,
            userAnswer: question.options[selectedIndex],
            correctAnswer: question.options[question.correct]
        };
        
        // عرض رسالة النجاح
        showTestNotification('🎉 إجابة صحيحة! +20 نقطة', 'success');
        
        // تحديث النقاط مباشرة
        const scoreElement = document.querySelector('.score-display');
        if (scoreElement) {
            scoreElement.innerHTML = `⭐ ${testScore} نقطة`;
        }
    } else {
        // الإجابة الخاطئة
        optionCards[selectedIndex].classList.add('wrong-answer');
        optionCards[question.correct].classList.add('correct-answer');
        
        // حفظ الإجابة
        userAnswers[currentQuestionIndex] = {
            selected: selectedIndex,
            correct: false,
            userAnswer: question.options[selectedIndex],
            correctAnswer: question.options[question.correct]
        };
        
        // عرض رسالة الخطأ
        showTestNotification('❌ إجابة خاطئة، حاول في السؤال القادم', 'error');
    }
    
    // الانتقال للسؤال التالي بعد 3 ثوانٍ
    setTimeout(() => {
        currentQuestionIndex++;
        if (currentQuestionIndex < currentTestData.questions.length) {
            showTestQuestion();
        } else {
            finishTest();
        }
    }, 3000);
}

// دالة إنهاء الاختبار
function finishTest() {
    // إيقاف المؤقت
    stopTimer();
    
    // حساب النسبة المئوية
    const totalQuestions = currentTestData.questions.length;
    const percentage = (testScore / (totalQuestions * 20)) * 100;
    
    // تحديد المستوى
    let message = '';
    let emoji = '';
    let level = '';
    
    if (percentage >= 90) {
        message = 'ممتاز! أداء رائع جداً 👑';
        emoji = '🏆';
        level = 'مستوى متقدم';
    } else if (percentage >= 70) {
        message = 'جيد جداً! مستواك ممتاز ⭐';
        emoji = '⭐⭐';
        level = 'مستوى متوسط';
    } else if (percentage >= 50) {
        message = 'حاول مرة أخرى للوصول لمستوى أفضل 💪';
        emoji = '⭐';
        level = 'مستوى مبتدئ';
    } else {
        message = 'لا تيأس، استمر في التعلم 📚';
        emoji = '📖';
        level = 'يحتاج ممارسة';
    }
    
    // حساب المدة الزمنية
    const timeSpent = 60 * totalQuestions - timeLeft;
    
    const resultsHTML = `
        <div class="results-modal">
            <div class="modal-header results-header">
                <h2>🎯 نتائج الاختبار ${emoji}</h2>
                <button onclick="closeModal()" class="close-btn">✕</button>
            </div>
            
            <div class="results-content">
                <!-- النتيجة الرئيسية -->
                <div class="main-result">
                    <div class="result-circle">
                        <div class="circle-progress" style="--percentage: ${percentage}">
                            <span class="percentage">${Math.round(percentage)}%</span>
                        </div>
                        <div class="result-details">
                            <div class="result-score">⭐ ${testScore} نقطة</div>
                            <div class="result-level">${level}</div>
                        </div>
                    </div>
                    
                    <h3 class="result-message">${message}</h3>
                    <p class="result-summary">أكملت ${totalQuestions} أسئلة في ${formatTime(timeSpent)}</p>
                </div>
                
                <!-- إحصائيات التفصيلية -->
                <div class="detailed-stats">
                    <div class="stat-card">
                        <div class="stat-icon">✅</div>
                        <div class="stat-value">${userAnswers.filter(a => a.correct).length}</div>
                        <div class="stat-label">إجابات صحيحة</div>
                    </div>
                    <div class="stat-card">
                        <div class="stat-icon">❌</div>
                        <div class="stat-value">${userAnswers.filter(a => !a.correct).length}</div>
                        <div class="stat-label">إجابات خاطئة</div>
                    </div>
                    <div class="stat-card">
                        <div class="stat-icon">⏱️</div>
                        <div class="stat-value">${formatTime(timeSpent)}</div>
                        <div class="stat-label">الوقت المستغرق</div>
                    </div>
                    <div class="stat-card">
                        <div class="stat-icon">📊</div>
                        <div class="stat-value">${Math.round(percentage)}%</div>
                        <div class="stat-label">معدل النجاح</div>
                    </div>
                </div>
                
                <!-- مراجعة الإجابات -->
                <div class="answers-review">
                    <h4>📋 مراجعة الإجابات:</h4>
                    <div class="answers-list">
                        ${currentTestData.questions.map((question, index) => {
                            const userAnswer = userAnswers[index];
                            const isCorrect = userAnswer.correct;
                            return `
                                <div class="answer-item ${isCorrect ? 'correct' : 'incorrect'}">
                                    <div class="answer-header">
                                        <span class="answer-number">س ${index + 1}</span>
                                        <span class="answer-status">
                                            ${isCorrect ? '✅ صحيحة' : '❌ خاطئة'}
                                        </span>
                                    </div>
                                    <div class="answer-question">${question.question}</div>
                                    <div class="answer-details">
                                        <div class="user-answer">
                                            <span class="detail-label">إجابتك:</span>
                                            <span class="user-choice">${userAnswer.userAnswer}</span>
                                        </div>
                                        ${!isCorrect ? `
                                            <div class="correct-answer">
                                                <span class="detail-label">الإجابة الصحيحة:</span>
                                                <span class="correct-choice">${userAnswer.correctAnswer}</span>
                                            </div>
                                        ` : ''}
                                    </div>
                                    <div class="answer-explanation">
                                        <span class="explanation-icon">💡</span>
                                        <span>${question.explanation}</span>
                                    </div>
                                </div>
                            `;
                        }).join('')}
                    </div>
                </div>
                
                <!-- أزرار الإجراءات -->
                <div class="results-actions">
                    <button class="btn share-btn" onclick="shareResults()">
                        <span class="btn-icon">📤</span>
                        مشاركة النتيجة
                    </button>
                    <button class="btn retry-btn" onclick="retryTest('${Object.keys(tests).find(key => tests[key] === currentTestData)}')">
                        <span class="btn-icon">🔄</span>
                        إعادة الاختبار
                    </button>
                    <button class="btn close-btn" onclick="closeModal()">
                        <span class="btn-icon">🏠</span>
                        العودة للرئيسية
                    </button>
                </div>
            </div>
        </div>
    `;
    
    showModal(resultsHTML);
    
    // تحديث التقدم العام
    updateProgress('completedTests', 1);
    updateProgress('points', Math.floor(testScore / 2));
    
    // حفظ النتيجة
    saveTestResult(currentTestData.title, testScore, percentage);
}

// دالة إعادة الاختبار
function retryTest(testType) {
    closeModal();
    setTimeout(() => {
        startTest(testType);
    }, 500);
}

// دالة إغلاق الاختبار
function closeTest() {
    stopTimer();
    
    if (currentQuestionIndex < currentTestData.questions.length && 
        currentQuestionIndex > 0) {
        if (confirm('هل تريد الخروج قبل إنهاء الاختبار؟ ستفقد تقدمك الحالي.')) {
            closeModal();
        }
    } else {
        closeModal();
    }
}

// دالة بدء المؤقت
function startTimer() {
    stopTimer(); // إيقاف أي مؤقت سابق
    
    timerInterval = setInterval(() => {
        timeLeft--;
        
        const timerElement = document.getElementById('testTimer');
        if (timerElement) {
            timerElement.textContent = formatTime(timeLeft);
            
            // تغيير اللون عند اقتراب النهاية
            if (timeLeft <= 30) {
                timerElement.classList.add('time-warning');
            }
        }
        
        if (timeLeft <= 0) {
            finishTest();
        }
    }, 1000);
}

// دالة إيقاف المؤقت
function stopTimer() {
    if (timerInterval) {
        clearInterval(timerInterval);
        timerInterval = null;
    }
}

// ==================== دوال المساعدة ====================

// تنسيق الوقت
function formatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
}

// الحصول على أيقونة للسؤال
function getQuestionIcon(testTitle, questionIndex) {
    const icons = {
        '🎨 اختبار الألوان': ['🔴', '🔵', '🟢', '🟡', '🔥'],
        '🐵 اختبار الحيوانات': ['🐱', '🐦', '🐠', '🐄', '🥚'],
        '🔺 اختبار الأشكال': ['🔺', '🔵', '🟦', '⭕', '📦']
    };
    
    const iconSet = icons[testTitle] || ['❓'];
    return iconSet[questionIndex % iconSet.length];
}

// الحصول على أيقونة للخيار
function getOptionIcon(index) {
    const icons = ['❶', '❷', '❸', '❹'];
    return icons[index] || '○';
}

// تشغيل صوت الإجابة
function playAnswerSound() {
    const audio = new Audio('data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAZGF0YQQAAAAAAA==');
    audio.volume = 0.3;
    audio.play().catch(() => {});
}

// عرض إشعار الاختبار
function showTestNotification(message, type) {
    const notification = document.createElement('div');
    notification.className = `test-notification ${type}`;
    notification.innerHTML = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.classList.add('hide');
        setTimeout(() => notification.remove(), 300);
    }, 2000);
}

// إعداد تأثيرات بطاقات الخيارات
function setupOptionCards() {
    const optionCards = document.querySelectorAll('.option-card');
    
    optionCards.forEach((card, index) => {
        // تأثير عند المرور
        card.addEventListener('mouseenter', () => {
            if (!card.classList.contains('disabled')) {
                card.style.transform = 'translateY(-5px) scale(1.02)';
            }
        });
        
        card.addEventListener('mouseleave', () => {
            if (!card.classList.contains('disabled')) {
                card.style.transform = 'translateY(0) scale(1)';
            }
        });
        
        // تأثير الضغط
        card.addEventListener('mousedown', () => {
            if (!card.classList.contains('disabled')) {
                card.style.transform = 'translateY(2px) scale(0.98)';
            }
        });
        
        card.addEventListener('mouseup', () => {
            if (!card.classList.contains('disabled')) {
                card.style.transform = 'translateY(-5px) scale(1.02)';
            }
        });
    });
}

// حفظ نتيجة الاختبار
function saveTestResult(testName, score, percentage) {
    const testResults = JSON.parse(localStorage.getItem('testResults') || '[]');
    
    testResults.push({
        test: testName,
        score: score,
        percentage: percentage,
        date: new Date().toLocaleDateString('ar-SA'),
        time: new Date().toLocaleTimeString('ar-SA', { hour: '2-digit', minute: '2-digit' })
    });
    
    // حفظ آخر 10 نتائج فقط
    if (testResults.length > 10) {
        testResults.shift();
    }
    
    localStorage.setItem('testResults', JSON.stringify(testResults));
}

// مشاركة النتيجة
function shareResults() {
    const testName = currentTestData.title.replace(/[🎨🐵🔺]/g, '').trim();
    const percentage = (testScore / (currentTestData.questions.length * 20)) * 100;
    
    const shareText = `🎯 حصلت على ${Math.round(percentage)}% في اختبار ${testName} على منصة التعلم الذكي!`;
    
    if (navigator.share) {
        navigator.share({
            title: 'نتيجة الاختبار',
            text: shareText,
            url: window.location.href
        });
    } else {
        navigator.clipboard.writeText(shareText).then(() => {
            alert('✅ تم نسخ النتيجة إلى الحافظة!');
        });
    }
}

// ==================== إضافة أنماط CSS للاختبارات ====================
function addTestStyles() {
    if (document.querySelector('#testStyles')) return;
    
    const style = document.createElement('style');
    style.id = 'testStyles';
    style.textContent = `
        /* ===== أنماط نافذة الاختبار ===== */
        .test-modal {
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            width: 95%;
            max-width: 800px;
            background: white;
            border-radius: 24px;
            box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
            z-index: 1000;
            overflow: hidden;
            animation: testModalIn 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
            max-height: 90vh;
            display: flex;
            flex-direction: column;
        }
        
        @keyframes testModalIn {
            from {
                opacity: 0;
                transform: translate(-50%, -60%) scale(0.9);
            }
            to {
                opacity: 1;
                transform: translate(-50%, -50%) scale(1);
            }
        }
        
        .test-header {
            background: linear-gradient(135deg, var(--primary), var(--secondary));
            color: white;
            padding: 25px 30px;
            text-align: center;
            border-bottom: 3px solid rgba(255, 255, 255, 0.2);
        }
        
        .test-header h2 {
            margin: 0;
            font-size: 28px;
            font-weight: 800;
            text-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
        }
        
        /* ===== منطقة التقدم ===== */
        .test-progress {
            background: #f8f9fa;
            padding: 20px 30px;
            border-bottom: 2px solid #e9ecef;
        }
        
        .progress-info {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 15px;
        }
        
        .progress-text {
            font-size: 18px;
            font-weight: 600;
            color: var(--dark);
            background: rgba(67, 97, 238, 0.1);
            padding: 8px 16px;
            border-radius: 20px;
        }
        
        .score-display {
            background: linear-gradient(135deg, #FFD700, #FFA500);
            color: #7B3F00;
            padding: 10px 20px;
            border-radius: 20px;
            font-weight: bold;
            font-size: 18px;
            box-shadow: 0 4px 15px rgba(255, 215, 0, 0.3);
        }
        
        .progress-bar {
            height: 10px;
            background: #e0e0e0;
            border-radius: 5px;
            overflow: hidden;
            margin-bottom: 15px;
        }
        
        .progress-fill {
            height: 100%;
            background: linear-gradient(90deg, var(--primary), var(--secondary));
            border-radius: 5px;
            transition: width 0.5s ease;
        }
        
        .timer-container {
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 10px;
            background: rgba(0, 0, 0, 0.05);
            padding: 8px 20px;
            border-radius: 20px;
            font-weight: bold;
        }
        
        .timer-text.time-warning {
            color: #ff4444;
            animation: pulse 1s infinite;
        }
        
        @keyframes pulse {
            0%, 100% { opacity: 1; }
            50% { opacity: 0.7; }
        }
        
        /* ===== منطقة السؤال المركزية ===== */
        .test-container {
            flex: 1;
            overflow-y: auto;
            padding: 0;
        }
        
        .question-center {
            padding: 40px 30px;
            display: flex;
            flex-direction: column;
            align-items: center;
        }
        
        .question-number {
            margin-bottom: 25px;
        }
        
        .number-badge {
            display: inline-block;
            width: 50px;
            height: 50px;
            background: linear-gradient(135deg, var(--primary), var(--secondary));
            color: white;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 24px;
            font-weight: bold;
            box-shadow: 0 8px 20px rgba(67, 97, 238, 0.3);
        }
        
        .question-card {
            background: white;
            padding: 40px;
            border-radius: 20px;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.08);
            margin-bottom: 40px;
            width: 100%;
            max-width: 600px;
            text-align: center;
            border: 2px solid #f0f0f0;
            position: relative;
        }
        
        .question-text {
            font-size: 26px;
            color: var(--dark);
            margin-bottom: 25px;
            line-height: 1.4;
            font-weight: 700;
        }
        
        .question-icon {
            font-size: 48px;
            margin-top: 15px;
            animation: bounce 2s infinite;
        }
        
        @keyframes bounce {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-10px); }
        }
        
        /* ===== شبكة الخيارات ===== */
        .options-grid {
            display: grid;
            grid-template-columns: repeat(2, 1fr);
            gap: 20px;
            width: 100%;
            max-width: 700px;
            margin-bottom: 40px;
        }
        
        @media (max-width: 768px) {
            .options-grid {
                grid-template-columns: 1fr;
            }
        }
        
        .option-card {
            background: white;
            border: 2px solid #e9ecef;
            border-radius: 18px;
            padding: 25px;
            cursor: pointer;
            transition: all 0.3s ease;
            display: flex;
            align-items: center;
            gap: 15px;
            text-align: right;
        }
        
        .option-card:hover:not(.disabled) {
            transform: translateY(-5px);
            box-shadow: 0 15px 30px rgba(0, 0, 0, 0.1);
            border-color: var(--primary);
        }
        
        .option-icon {
            font-size: 28px;
            color: var(--primary);
            flex-shrink: 0;
            width: 45px;
            height: 45px;
            display: flex;
            align-items: center;
            justify-content: center;
            background: rgba(67, 97, 238, 0.1);
            border-radius: 12px;
        }
        
        .option-text {
            font-size: 20px;
            font-weight: 600;
            color: var(--dark);
            flex: 1;
        }
        
        /* حالات الخيارات */
        .option-card.correct-answer {
            background: linear-gradient(135deg, #4CAF50, #2E7D32);
            color: white;
            border-color: #4CAF50;
            animation: correctPulse 0.5s ease;
        }
        
        .option-card.correct-answer .option-icon,
        .option-card.correct-answer .option-text {
            color: white;
        }
        
        .option-card.wrong-answer {
            background: linear-gradient(135deg, #ff4444, #cc0000);
            color: white;
            border-color: #ff4444;
            animation: wrongShake 0.5s ease;
        }
        
        .option-card.wrong-answer .option-icon,
        .option-card.wrong-answer .option-text {
            color: white;
        }
        
        .option-card.disabled {
            cursor: not-allowed;
            opacity: 0.9;
        }
        
        @keyframes correctPulse {
            0% { transform: scale(1); }
            50% { transform: scale(1.05); }
            100% { transform: scale(1); }
        }
        
        @keyframes wrongShake {
            0%, 100% { transform: translateX(0); }
            25% { transform: translateX(-5px); }
            75% { transform: translateX(5px); }
        }
        
        /* ===== التلميحات ===== */
        .test-hints {
            width: 100%;
            max-width: 600px;
        }
        
        .hint-card {
            background: linear-gradient(135deg, #FFF3CD, #FFE8A1);
            border: 1px solid #FFD351;
            border-radius: 15px;
            padding: 15px 20px;
            display: flex;
            align-items: center;
            gap: 12px;
            color: #856404;
            font-weight: 600;
        }
        
        /* ===== نتائج الاختبار ===== */
        .results-modal {
            max-height: 85vh;
            overflow-y: auto;
        }
        
        .results-header {
            background: linear-gradient(135deg, #4CAF50, #2E7D32);
        }
        
        .main-result {
            text-align: center;
            padding: 30px;
            background: #f8f9fa;
        }
        
        .result-circle {
            display: flex;
            align-items: center;
            justify-content: center;
            margin: 20px 0;
            gap: 40px;
            flex-wrap: wrap;
        }
        
        .circle-progress {
            width: 180px;
            height: 180px;
            background: conic-gradient(
                var(--primary) 0% calc(var(--percentage) * 1%),
                #e0e0e0 calc(var(--percentage) * 1%) 100%
            );
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            position: relative;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
        }
        
        .circle-progress::before {
            content: '';
            position: absolute;
            width: 140px;
            height: 140px;
            background: white;
            border-radius: 50%;
        }
        
        .percentage {
            position: relative;
            z-index: 1;
            font-size: 42px;
            font-weight: 800;
            background: linear-gradient(135deg, var(--primary), var(--secondary));
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
        }
        
        .result-details {
            text-align: right;
        }
        
        .result-score {
            font-size: 32px;
            font-weight: 800;
            color: #FF9800;
            margin-bottom: 10px;
        }
        
        .result-level {
            background: rgba(67, 97, 238, 0.1);
            color: var(--primary);
            padding: 8px 20px;
            border-radius: 20px;
            font-weight: 600;
        }
        
        .result-message {
            font-size: 26px;
            color: var(--dark);
            margin: 20px 0 10px;
        }
        
        .result-summary {
            color: var(--gray);
            font-size: 18px;
        }
        
        /* ===== الإحصائيات التفصيلية ===== */
        .detailed-stats {
            display: grid;
            grid-template-columns: repeat(4, 1fr);
            gap: 15px;
            padding: 30px;
            background: white;
            border-top: 2px solid #f0f0f0;
            border-bottom: 2px solid #f0f0f0;
        }
        
        @media (max-width: 768px) {
            .detailed-stats {
                grid-template-columns: repeat(2, 1fr);
            }
        }
        
        @media (max-width: 480px) {
            .detailed-stats {
                grid-template-columns: 1fr;
            }
        }
        
        .stat-card {
            background: #f8f9fa;
            padding: 20px;
            border-radius: 15px;
            text-align: center;
            transition: transform 0.3s ease;
        }
        
        .stat-card:hover {
            transform: translateY(-5px);
            background: white;
            box-shadow: 0 10px 20px rgba(0,0,0,0.1);
        }
        
        .stat-icon {
            font-size: 32px;
            margin-bottom: 10px;
        }
        
        .stat-value {
            font-size: 28px;
            font-weight: 800;
            color: var(--primary);
            margin: 10px 0;
        }
        
        .stat-label {
            color: var(--gray);
            font-size: 14px;
        }
        
        /* ===== مراجعة الإجابات ===== */
        .answers-review {
            padding: 30px;
        }
        
        .answers-review h4 {
            font-size: 22px;
            margin-bottom: 25px;
            color: var(--dark);
            display: flex;
            align-items: center;
            gap: 10px;
        }
        
        .answers-list {
            display: flex;
            flex-direction: column;
            gap: 20px;
        }
        
        .answer-item {
            background: white;
            border-radius: 15px;
            padding: 25px;
            border: 2px solid #e9ecef;
            transition: all 0.3s ease;
        }
        
        .answer-item.correct {
            border-color: #4CAF50;
            background: rgba(76, 175, 80, 0.05);
        }
        
        .answer-item.incorrect {
            border-color: #ff4444;
            background: rgba(255, 68, 68, 0.05);
        }
        
        .answer-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 15px;
            padding-bottom: 15px;
            border-bottom: 1px solid #eee;
        }
        
        .answer-number {
            background: var(--primary);
            color: white;
            padding: 5px 15px;
            border-radius: 15px;
            font-weight: 600;
        }
        
        .answer-status {
            font-weight: 600;
            display: flex;
            align-items: center;
            gap: 8px;
        }
        
        .answer-question {
            font-size: 18px;
            margin-bottom: 20px;
            color: var(--dark);
            line-height: 1.5;
        }
        
        .answer-details {
            display: flex;
            gap: 30px;
            margin-bottom: 20px;
            flex-wrap: wrap;
        }
        
        .user-answer, .correct-answer {
            flex: 1;
            min-width: 200px;
        }
        
        .detail-label {
            display: block;
            color: var(--gray);
            font-size: 14px;
            margin-bottom: 5px;
        }
        
        .user-choice, .correct-choice {
            display: inline-block;
            padding: 8px 16px;
            background: white;
            border-radius: 10px;
            font-weight: 600;
            border: 2px solid #ddd;
        }
        
        .answer-item.correct .user-choice {
            border-color: #4CAF50;
            background: rgba(76, 175, 80, 0.1);
        }
        
        .answer-item.incorrect .user-choice {
            border-color: #ff4444;
            background: rgba(255, 68, 68, 0.1);
        }
        
        .answer-item.incorrect .correct-choice {
            border-color: #4CAF50;
            background: rgba(76, 175, 80, 0.1);
            color: #2E7D32;
        }
        
        .answer-explanation {
            background: rgba(0, 0, 0, 0.03);
            padding: 15px;
            border-radius: 10px;
            color: var(--dark);
            display: flex;
            align-items: flex-start;
            gap: 12px;
            font-size: 15px;
            line-height: 1.5;
        }
        
        .explanation-icon {
            font-size: 20px;
            flex-shrink: 0;
            margin-top: 2px;
        }
        
        /* ===== أزرار الإجراءات ===== */
        .results-actions {
            display: flex;
            gap: 15px;
            padding: 30px;
            background: #f8f9fa;
            border-top: 2px solid #e9ecef;
            justify-content: center;
            flex-wrap: wrap;
        }
        
        .share-btn {
            background: linear-gradient(135deg, #2196F3, #1976D2);
        }
        
        .retry-btn {
            background: linear-gradient(135deg, #FF9800, #EF6C00);
        }
        
        .close-btn {
            background: linear-gradient(135deg, #9E9E9E, #757575);
        }
        
        .btn-icon {
            margin-left: 8px;
        }
        
        /* ===== إشعارات الاختبار ===== */
        .test-notification {
            position: fixed;
            top: 100px;
            right: 50%;
            transform: translateX(50%);
            padding: 15px 30px;
            border-radius: 50px;
            font-weight: 600;
            z-index: 2000;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
            animation: slideDown 0.5s ease;
            display: flex;
            align-items: center;
            gap: 10px;
        }
        
        .test-notification.success {
            background: linear-gradient(135deg, #4CAF50, #2E7D32);
            color: white;
        }
        
        .test-notification.error {
            background: linear-gradient(135deg, #ff4444, #cc0000);
            color: white;
        }
        
        .test-notification.hide {
            animation: slideUp 0.3s ease forwards;
        }
        
        @keyframes slideDown {
            from {
                opacity: 0;
                transform: translateX(50%) translateY(-50px);
            }
            to {
                opacity: 1;
                transform: translateX(50%) translateY(0);
            }
        }
        
        @keyframes slideUp {
            from {
                opacity: 1;
                transform: translateX(50%) translateY(0);
            }
            to {
                opacity: 0;
                transform: translateX(50%) translateY(-50px);
            }
        }
        
        /* ===== تحسينات للوضع الداكن ===== */
        body.dark-mode .test-modal,
        body.dark-mode .question-card,
        body.dark-mode .option-card,
        body.dark-mode .answer-item,
        body.dark-mode .stat-card {
            background: #2d2d2d;
            color: #e0e0e0;
        }
        
        body.dark-mode .test-progress,
        body.dark-mode .main-result,
        body.dark-mode .results-actions {
            background: #1e1e1e;
        }
        
        body.dark-mode .detailed-stats {
            background: #2d2d2d;
            border-color: #4a5568;
        }
        
        body.dark-mode .answer-explanation {
            background: rgba(255, 255, 255, 0.05);
        }
        
        body.dark-mode .option-card {
            border-color: #4a5568;
        }
        
        body.dark-mode .question-card {
            border-color: #4a5568;
        }
        
        body.dark-mode .result-message,
        body.dark-mode .answer-question,
        body.dark-mode .option-text {
            color: #e0e0e0;
        }
        
        body.dark-mode .circle-progress::before {
            background: #2d2d2d;
        }
        
        body.dark-mode .detail-label {
            color: #a0a0a0;
        }
        
        body.dark-mode .hint-card {
            background: rgba(255, 243, 205, 0.1);
            border-color: #856404;
            color: #FFD351;
        }
    `;
    
    document.head.appendChild(style);
}

// ==================== تهيئة الاختبارات عند تحميل الصفحة ====================
document.addEventListener('DOMContentLoaded', function() {
    // إضافة مستمعي الأحداث لبطاقات الاختبار
    const testCards = document.querySelectorAll('.test-card');
    
    testCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px)';
            this.style.boxShadow = '0 15px 30px rgba(0,0,0,0.2)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = '0 5px 15px rgba(0,0,0,0.1)';
        });
        
        // تأثير النقر
        card.addEventListener('mousedown', function() {
            this.style.transform = 'translateY(-5px) scale(0.98)';
        });
        
        card.addEventListener('mouseup', function() {
            this.style.transform = 'translateY(-10px) scale(1)';
        });
    });
    
    // تهيئة بيانات الاختبار إذا لم تكن موجودة
    if (!localStorage.getItem('testResults')) {
        localStorage.setItem('testResults', '[]');
    }
});