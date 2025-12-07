// الألعاب التعليمية - نسخة محسنة كاملة
const games = {
    memory: {
        name: "لعبة الذاكرة",
        description: "ابحث عن الورقتين المتطابقتين",
        instructions: "انقر على الورقتين لقلبهما وإيجاد المتطابقات",
        cards: ['🎨', '🐵', '🔺', '⭐', '🎮', '📚', '🎧', '🎯', '🚀', '💡', '🎪', '🎭'],
        timeLimit: 90,
        baseScore: 10
    },
    colors: {
        name: "لعبة الألوان", 
        description: "طابق الألوان مع أسمائها",
        instructions: "انقر على اللون الذي يتطابق مع الاسم",
        timeLimit: 60,
        baseScore: 15,
        colors: [
            {name: 'أحمر', color: '#ff0000', emoji: '🔴'},
            {name: 'أزرق', color: '#0000ff', emoji: '🔵'},
            {name: 'أخضر', color: '#00ff00', emoji: '🟢'},
            {name: 'أصفر', color: '#ffff00', emoji: '🟡'},
            {name: 'برتقالي', color: '#ffa500', emoji: '🟠'},
            {name: 'بنفسجي', color: '#800080', emoji: '🟣'},
            {name: 'وردي', color: '#ff69b4', emoji: '💖'},
            {name: 'بني', color: '#8b4513', emoji: '🟤'},
            {name: 'أبيض', color: '#ffffff', emoji: '⚪'},
            {name: 'أسود', color: '#000000', emoji: '⚫'},
            {name: 'ذهبي', color: '#ffd700', emoji: '🌟'},
            {name: 'فضي', color: '#c0c0c0', emoji: '💿'}
        ]
    },
    shapes: {
        name: "لعبة الأشكال",
        description: "تعرف على الأشكال الهندسية",
        instructions: "اختر الشكل الذي يتطابق مع الاسم",
        timeLimit: 60,
        baseScore: 15,
        shapes: [
            {name: 'مربع', emoji: '⬜', description: 'له 4 أضلاع متساوية'},
            {name: 'مثلث', emoji: '🔺', description: 'له 3 أضلاع'},
            {name: 'دائرة', emoji: '⭕', description: 'شكل دائري'},
            {name: 'مستطيل', emoji: '🟦', description: 'له 4 أضلاع'},
            {name: 'نجمة', emoji: '⭐', description: 'شكل نجمي'},
            {name: 'قلب', emoji: '❤️', description: 'شكل قلب'},
            {name: 'معين', emoji: '💠', description: 'أضلاعه متساوية'},
            {name: 'شبه منحرف', emoji: '📐', description: 'له ضلعان متوازيان'},
            {name: 'خماسي', emoji: '⬟', description: 'له 5 أضلاع'},
            {name: 'سداسي', emoji: '⬡', description: 'له 6 أضلاع'},
            {name: 'بيضاوي', emoji: '🥚', description: 'شكل بيضاوي'},
            {name: 'هلال', emoji: '🌙', description: 'شكل هلال'}
        ]
    }
};

class GameManager {
    constructor() {
        this.flippedCards = [];
        this.matchedCards = [];
        this.attempts = 0;
        this.timer = null;
        this.gameScore = 0;
        this.gameType = '';
        this.timeRemaining = 0;
        this.gameActive = false;
        this.currentQuestion = 0;
        this.totalQuestions = 8;
        this.performanceLevel = '';
        this.usedQuestions = new Set();
        this.currentGameQuestions = [];
    }

    openGamesModal() {
        const gamesHTML = `
            <div class="games-modal fullscreen-modal">
                <div class="modal-header">
                    <h2><span class="animated-icon">🎮</span> الألعاب التعليمية</h2>
                    <button onclick="gameManager.closeModal()" class="close-btn">✕</button>
                </div>
                <div class="games-intro">
                    <p>اختر لعبة لبدء مغامرة تعليمية ممتعة!</p>
                </div>
                <div class="games-grid-modal">
                    <div class="game-card-modal" onclick="gameManager.startGame('memory')">
                        <div class="game-icon animated-icon">🎴</div>
                        <h3>لعبة الذاكرة</h3>
                        <p>تمرن على التركيز والذاكرة</p>
                        <div class="game-difficulty">
                            <span class="star">⭐</span>
                            <span class="star">⭐</span>
                            <span class="star">⭐</span>
                        </div>
                        <button class="btn game-btn">
                            <span class="btn-text">العب الآن</span>
                            <span class="btn-icon">🎯</span>
                        </button>
                    </div>
                    
                    <div class="game-card-modal" onclick="gameManager.startGame('colors')">
                        <div class="game-icon animated-icon">🎨</div>
                        <h3>لعبة الألوان</h3>
                        <p>تعلم الألوان بطريقة مسلية</p>
                        <div class="game-difficulty">
                            <span class="star">⭐</span>
                            <span class="star">⭐</span>
                        </div>
                        <button class="btn game-btn">
                            <span class="btn-text">العب الآن</span>
                            <span class="btn-icon">🎯</span>
                        </button>
                    </div>
                    
                    <div class="game-card-modal" onclick="gameManager.startGame('shapes')">
                        <div class="game-icon animated-icon">🔺</div>
                        <h3>لعبة الأشكال</h3>
                        <p>تعرف على الأشكال الهندسية</p>
                        <div class="game-difficulty">
                            <span class="star">⭐</span>
                            <span class="star">⭐</span>
                        </div>
                        <button class="btn game-btn">
                            <span class="btn-text">العب الآن</span>
                            <span class="btn-icon">🎯</span>
                        </button>
                    </div>
                </div>
                <div class="games-progress">
                    <h4>🎯 إحصائيات الألعاب</h4>
                    <div class="progress-stats">
                        <div class="stat">
                            <span>الألعاب الملعوبة:</span>
                            <span id="gamesPlayedStat">0</span>
                        </div>
                        <div class="stat">
                            <span>أعلى نتيجة:</span>
                            <span id="highScoreStat">0</span>
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        this.showModal(gamesHTML);
        this.updateGameStats();
    }

    startGame(type) {
        this.gameType = type;
        this.flippedCards = [];
        this.matchedCards = [];
        this.attempts = 0;
        this.gameScore = 0;
        this.gameActive = true;
        this.currentQuestion = 0;
        this.timeRemaining = games[type].timeLimit;
        this.performanceLevel = '';
        this.usedQuestions.clear();
        this.currentGameQuestions = [];
        
        switch(type) {
            case 'memory':
                this.startMemoryGame();
                break;
            case 'colors':
                this.startColorGame();
                break;
            case 'shapes':
                this.startShapesGame();
                break;
        }
    }

    startMemoryGame() {
        // إنشاء أزواج من البطاقات
        const cards = [...games.memory.cards, ...games.memory.cards];
        const shuffledCards = this.shuffleArray(cards);
        
        const memoryHTML = `
            <div class="game-modal fullscreen-modal">
                <div class="modal-header">
                    <h2><span class="animated-icon">🎴</span> ${games.memory.name}</h2>
                    <button onclick="gameManager.closeGame()" class="close-btn">✕</button>
                </div>
                <div class="game-content">
                    <div class="game-info">
                        <div class="game-stats">
                            <div class="stat-box">
                                <div class="stat-icon">⏱️</div>
                                <div class="stat-content">
                                    <span class="stat-label">الوقت</span>
                                    <span class="stat-value" id="timer">${this.timeRemaining}s</span>
                                </div>
                            </div>
                            <div class="stat-box">
                                <div class="stat-icon">🎯</div>
                                <div class="stat-content">
                                    <span class="stat-label">المحاولات</span>
                                    <span class="stat-value" id="attempts">0</span>
                                </div>
                            </div>
                            <div class="stat-box">
                                <div class="stat-icon">⭐</div>
                                <div class="stat-content">
                                    <span class="stat-label">النقاط</span>
                                    <span class="stat-value" id="score">0</span>
                                </div>
                            </div>
                        </div>
                        <div class="game-progress">
                            <div class="progress-label">التقدم</div>
                            <div class="progress-bar">
                                <div class="progress-fill" id="memoryProgress" style="width: 0%"></div>
                            </div>
                        </div>
                    </div>
                    
                    <div class="game-instruction-card">
                        <div class="instruction-icon">💡</div>
                        <div class="memory-instruction">
                            ${games.memory.instructions}
                        </div>
                    </div>
                    
                    <div class="memory-game-container">
                        <div class="memory-grid" id="memoryGrid">
                            ${shuffledCards.map((card, index) => `
                                <div class="memory-card" data-index="${index}" data-value="${card}" onclick="gameManager.flipMemoryCard(this)">
                                    <div class="card-inner">
                                        <div class="card-front">
                                            <div class="card-pattern"></div>
                                            <div class="card-question">؟</div>
                                        </div>
                                        <div class="card-back">
                                            <div class="card-content">
                                                <span class="card-emoji">${card}</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                    
                    <div class="game-controls">
                        <button class="btn btn-secondary" onclick="gameManager.restartGame()">
                            <span class="btn-icon">🔄</span>
                            <span>إعادة اللعبة</span>
                        </button>
                        <button class="btn btn-help" onclick="gameManager.showHint()">
                            <span class="btn-icon">💡</span>
                            <span>مساعدة</span>
                        </button>
                    </div>
                </div>
            </div>
        `;
        
        this.showModal(memoryHTML);
        this.startTimer();
        this.initMemoryCards();
    }

    shuffleArray(array) {
        const newArray = [...array];
        for (let i = newArray.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
        }
        return newArray;
    }

    initMemoryCards() {
        const cards = document.querySelectorAll('.memory-card');
        cards.forEach(card => {
            card.classList.remove('flipped', 'matched');
            card.style.transform = 'rotateY(0deg)';
        });
    }

    flipMemoryCard(cardElement) {
        if (!this.gameActive) return;
        
        const card = cardElement;
        const index = card.dataset.index;
        const value = card.dataset.value;
        
        // التحقق إذا كانت البطاقة قابلة للقلب
        if (card.classList.contains('flipped') || 
            card.classList.contains('matched') || 
            this.flippedCards.length >= 2) {
            return;
        }
        
        // إضافة تأثير قلبة البطاقة
        card.classList.add('flipped');
        this.flippedCards.push({ card, value, index });
        
        if (this.flippedCards.length === 2) {
            this.attempts++;
            document.getElementById('attempts').textContent = this.attempts;
            
            const [card1, card2] = this.flippedCards;
            
            if (card1.value === card2.value) {
                // تطابق ناجح
                setTimeout(() => {
                    card1.card.classList.add('matched');
                    card2.card.classList.add('matched');
                    this.matchedCards.push(card1.index, card2.index);
                    this.flippedCards = [];
                    
                    // تحديث النقاط
                    this.gameScore += games.memory.baseScore;
                    document.getElementById('score').textContent = this.gameScore;
                    
                    // تحديث شريط التقدم
                    const progress = (this.matchedCards.length / (games.memory.cards.length * 2)) * 100;
                    document.getElementById('memoryProgress').style.width = `${progress}%`;
                    
                    this.showNotification('🎉 أحسنت! تطابق صحيح', 'success');
                    
                    // التحقق من الفوز
                    if (this.matchedCards.length === games.memory.cards.length * 2) {
                        this.completeGame();
                    }
                }, 500);
            } else {
                // لا تطابق
                setTimeout(() => {
                    card1.card.classList.remove('flipped');
                    card2.card.classList.remove('flipped');
                    this.flippedCards = [];
                    
                    // خصم نقطة للمحاولة الخاطئة
                    this.gameScore = Math.max(0, this.gameScore - 2);
                    document.getElementById('score').textContent = this.gameScore;
                }, 1000);
            }
        }
    }

    startColorGame() {
        this.currentQuestion = 0;
        this.currentGameQuestions = this.prepareUniqueQuestions('colors');
        this.showColorQuestion();
    }

    prepareUniqueQuestions(gameType) {
        let items = [];
        let questions = [];
        
        if (gameType === 'colors') {
            items = games.colors.colors;
        } else if (gameType === 'shapes') {
            items = games.shapes.shapes;
        }
        
        // نسخ العناصر وخلطها
        const shuffledItems = this.shuffleArray([...items]);
        
        // اختيار عدد محدد من العناصر الفريدة
        for (let i = 0; i < Math.min(this.totalQuestions, shuffledItems.length); i++) {
            questions.push({
                item: shuffledItems[i],
                type: Math.random() > 0.5 ? 'name' : 'description'
            });
        }
        
        return questions;
    }

    showColorQuestion() {
        if (this.currentQuestion >= this.currentGameQuestions.length) {
            this.completeGame();
            return;
        }
        
        const questionData = this.currentGameQuestions[this.currentQuestion];
        const targetColor = questionData.item;
        this.currentQuestion++;
        
        // تحضير الخيارات الأخرى
        const allColors = games.colors.colors;
        const otherColors = allColors.filter(c => c.name !== targetColor.name);
        const shuffledColors = this.shuffleArray([...otherColors]).slice(0, 3);
        const allOptions = this.shuffleArray([targetColor, ...shuffledColors]);
        
        // تخزين الإجابة الصحيحة في متغير
        window.correctColorAnswer = targetColor.name;
        
        const colorHTML = `
            <div class="game-modal fullscreen-modal">
                <div class="modal-header">
                    <h2><span class="animated-icon">🎨</span> ${games.colors.name}</h2>
                    <button onclick="gameManager.closeGame()" class="close-btn">✕</button>
                </div>
                <div class="game-content">
                    <div class="game-info">
                        <div class="game-stats">
                            <div class="stat-box">
                                <div class="stat-icon">🎯</div>
                                <div class="stat-content">
                                    <span class="stat-label">السؤال</span>
                                    <span class="stat-value">${this.currentQuestion}/${this.currentGameQuestions.length}</span>
                                </div>
                            </div>
                            <div class="stat-box">
                                <div class="stat-icon">⭐</div>
                                <div class="stat-content">
                                    <span class="stat-label">النقاط</span>
                                    <span class="stat-value" id="colorScore">${this.gameScore}</span>
                                </div>
                            </div>
                            <div class="stat-box">
                                <div class="stat-icon">⏱️</div>
                                <div class="stat-content">
                                    <span class="stat-label">الوقت</span>
                                    <span class="stat-value" id="colorTimer">${this.timeRemaining}s</span>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <div class="game-instruction-card">
                        <div class="instruction-icon">💡</div>
                        <p style="color: white !important; font-weight: bold !important; text-shadow: 0 2px 4px rgba(0,0,0,0.7) !important;">${games.colors.instructions}</p>
                    </div>
                    
                    <div class="question-container">
                        <div class="question-card">
                            <div class="color-question">
                                <span class="color-emoji">${targetColor.emoji}</span>
                                <h3 class="question-text">
                                    اختر اللون: 
                                    <span class="color-name-highlight" style="color: ${targetColor.color}; 
                                           text-shadow: 0 0 20px ${targetColor.color}80">
                                        ${targetColor.name}
                                    </span>
                                </h3>
                            </div>
                        </div>
                    </div>
                    
                    <div class="options-grid">
                        ${allOptions.map(color => `
                            <div class="color-option" onclick="gameManager.checkColorAnswer('${color.name}', this)">
                                <div class="option-content">
                                    <div class="color-display" style="background: ${color.color}"></div>
                                    <div class="option-details">
                                        <span class="option-name">${color.name}</span>
                                        <span class="option-emoji">${color.emoji}</span>
                                    </div>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                    
                    <div class="game-controls">
                        <button class="btn btn-secondary" onclick="gameManager.completeGame()">
                            <span class="btn-icon">🏁</span>
                            <span>إنهاء اللعبة</span>
                        </button>
                    </div>
                </div>
            </div>
        `;
        
        this.showModal(colorHTML);
        if (!this.timer) this.startTimer();
    }

    checkColorAnswer(selected, element) {
        if (!this.gameActive) return;
        
        const correct = window.correctColorAnswer;
        const isCorrect = selected === correct;
        
        // منع النقر المتعدد
        const options = document.querySelectorAll('.color-option');
        options.forEach(opt => opt.style.pointerEvents = 'none');
        
        // إظهار الإجابة الصحيحة
        options.forEach(opt => {
            const nameElement = opt.querySelector('.option-name');
            if (nameElement && nameElement.textContent === correct) {
                opt.classList.add('correct');
            }
        });
        
        if (isCorrect) {
            this.gameScore += games.colors.baseScore;
            document.getElementById('colorScore').textContent = this.gameScore;
            this.showNotification('🎉 أحسنت! الإجابة صحيحة', 'success');
        } else {
            element.classList.add('incorrect');
            this.showNotification('❌ إجابة خاطئة', 'error');
        }
        
        // الانتقال للسؤال التالي بعد تأخير
        setTimeout(() => {
            if (this.gameActive) {
                this.showColorQuestion();
            }
        }, 1500);
    }

    startShapesGame() {
        this.currentQuestion = 0;
        this.currentGameQuestions = this.prepareUniqueQuestions('shapes');
        this.showShapeQuestion();
    }

    showShapeQuestion() {
        if (this.currentQuestion >= this.currentGameQuestions.length) {
            this.completeGame();
            return;
        }
        
        const questionData = this.currentGameQuestions[this.currentQuestion];
        const targetShape = questionData.item;
        const questionType = questionData.type;
        this.currentQuestion++;
        
        // تحضير الخيارات الأخرى
        const allShapes = games.shapes.shapes;
        const otherShapes = allShapes.filter(s => s.name !== targetShape.name);
        const shuffledShapes = this.shuffleArray([...otherShapes]).slice(0, 3);
        const allOptions = this.shuffleArray([targetShape, ...shuffledShapes]);
        
        // تخزين الإجابة الصحيحة
        window.correctShapeAnswer = targetShape.name;
        window.questionType = questionType;
        
        const shapesHTML = `
            <div class="game-modal fullscreen-modal">
                <div class="modal-header">
                    <h2><span class="animated-icon">🔺</span> ${games.shapes.name}</h2>
                    <button onclick="gameManager.closeGame()" class="close-btn">✕</button>
                </div>
                <div class="game-content">
                    <div class="game-info">
                        <div class="game-stats">
                            <div class="stat-box">
                                <div class="stat-icon">🎯</div>
                                <div class="stat-content">
                                    <span class="stat-label">السؤال</span>
                                    <span class="stat-value">${this.currentQuestion}/${this.currentGameQuestions.length}</span>
                                </div>
                            </div>
                            <div class="stat-box">
                                <div class="stat-icon">⭐</div>
                                <div class="stat-content">
                                    <span class="stat-label">النقاط</span>
                                    <span class="stat-value" id="shapeScore">${this.gameScore}</span>
                                </div>
                            </div>
                            <div class="stat-box">
                                <div class="stat-icon">⏱️</div>
                                <div class="stat-content">
                                    <span class="stat-label">الوقت</span>
                                    <span class="stat-value" id="shapeTimer">${this.timeRemaining}s</span>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <div class="game-instruction-card">
                        <div class="instruction-icon">💡</div>
                        <p style="color: white !important; font-weight: bold !important; text-shadow: 0 2px 4px rgba(0,0,0,0.7) !important;">${games.shapes.instructions}</p>
                    </div>
                    
                    <div class="question-container">
                        <div class="question-card">
                            <div class="shape-question">
                                ${questionType === 'name' 
                                    ? `
                                        <h3 class="question-text">
                                            ما هو هذا الشكل؟
                                            <span class="shape-emoji-question">${targetShape.emoji}</span>
                                        </h3>
                                    ` 
                                    : `
                                        <h3 class="question-text">
                                            أي شكل له هذه الصفات؟
                                        </h3>
                                        <div class="shape-description">
                                            ${targetShape.description}
                                        </div>
                                    `
                                }
                            </div>
                        </div>
                    </div>
                    
                    <div class="options-grid">
                        ${allOptions.map(shape => `
                            <div class="shape-option" onclick="gameManager.checkShapeAnswer('${shape.name}', this)">
                                <div class="option-content">
                                    <div class="shape-display">
                                        <span class="shape-emoji-large">${shape.emoji}</span>
                                    </div>
                                    <div class="option-details">
                                        <span class="option-name">${questionType === 'name' ? shape.name : shape.emoji}</span>
                                    </div>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                    
                    <div class="game-controls">
                        <button class="btn btn-secondary" onclick="gameManager.completeGame()">
                            <span class="btn-icon">🏁</span>
                            <span>إنهاء اللعبة</span>
                        </button>
                    </div>
                </div>
            </div>
        `;
        
        this.showModal(shapesHTML);
        if (!this.timer) this.startTimer();
    }

    checkShapeAnswer(selected, element) {
        if (!this.gameActive) return;
        
        const correct = window.correctShapeAnswer;
        const questionType = window.questionType;
        const isCorrect = selected === correct;
        
        // منع النقر المتعدد
        const options = document.querySelectorAll('.shape-option');
        options.forEach(opt => opt.style.pointerEvents = 'none');
        
        // إظهار الإجابة الصحيحة
        options.forEach(opt => {
            const nameElement = opt.querySelector('.option-name');
            if (nameElement) {
                const displayName = questionType === 'name' ? nameElement.textContent : opt.querySelector('.shape-emoji-large').textContent;
                const targetShape = games.shapes.shapes.find(s => s.name === correct);
                const correctDisplay = questionType === 'name' ? targetShape.name : targetShape.emoji;
                
                if (displayName === correctDisplay) {
                    opt.classList.add('correct');
                }
            }
        });
        
        if (isCorrect) {
            this.gameScore += games.shapes.baseScore;
            document.getElementById('shapeScore').textContent = this.gameScore;
            this.showNotification('🎉 أحسنت! الإجابة صحيحة', 'success');
        } else {
            element.classList.add('incorrect');
            this.showNotification('❌ إجابة خاطئة', 'error');
        }
        
        // الانتقال للسؤال التالي بعد تأخير
        setTimeout(() => {
            if (this.gameActive) {
                this.showShapeQuestion();
            }
        }, 1500);
    }

    startTimer() {
        if (this.timer) clearInterval(this.timer);
        
        this.timer = setInterval(() => {
            this.timeRemaining--;
            
            // تحديث العرض في جميع النوافذ
            const timerElements = document.querySelectorAll('#timer, #colorTimer, #shapeTimer');
            timerElements.forEach(el => {
                if (el) el.textContent = `${this.timeRemaining}s`;
            });
            
            // تغيير لون المؤقت عند اقتراب النهاية
            if (this.timeRemaining <= 10) {
                timerElements.forEach(el => {
                    if (el) {
                        el.style.color = '#ff4757';
                        el.classList.add('pulse');
                    }
                });
            }
            
            if (this.timeRemaining <= 0) {
                clearInterval(this.timer);
                this.showNotification('⏰ انتهى الوقت!', 'error');
                this.completeGame();
            }
        }, 1000);
    }

    completeGame() {
        clearInterval(this.timer);
        this.gameActive = false;
        
        let message = '';
        let emoji = '';
        let reward = 0;
        let level = '';
        let celebrationType = '';
        
        const maxScore = this.gameType === 'memory' ? 
            games.memory.baseScore * games.memory.cards.length : 
            (this.gameType === 'colors' ? games.colors.baseScore * this.totalQuestions : games.shapes.baseScore * this.totalQuestions);
        const percentage = maxScore > 0 ? (this.gameScore / maxScore) * 100 : 0;
        
        // تحديد مستوى الأداء ونوع الاحتفال
        if (percentage >= 90) {
            message = '🎉 مذهل! أداء استثنائي';
            emoji = '🏆';
            reward = 100;
            level = 'legendary';
            celebrationType = 'legendary';
        } else if (percentage >= 70) {
            message = '✨ ممتاز! أحسنت عملاً رائعاً';
            emoji = '🥇';
            reward = 75;
            level = 'excellent';
            celebrationType = 'excellent';
        } else if (percentage >= 50) {
            message = '👍 جيد جداً! استمر في التقدم';
            emoji = '🥈';
            reward = 50;
            level = 'good';
            celebrationType = 'good';
        } else if (percentage >= 30) {
            message = '💪 ليس سيئاً، يمكنك التحسن';
            emoji = '🥉';
            reward = 30;
            level = 'average';
            celebrationType = 'average';
        } else {
            message = '📚 حاول مرة أخرى، ستتحسن مع الممارسة';
            emoji = '🎯';
            reward = 20;
            level = 'beginner';
            celebrationType = 'beginner';
        }
        
        this.performanceLevel = level;
        
        const completionHTML = `
            <div class="completion-modal fullscreen-modal ${level}">
                <div class="modal-header">
                    <h2><span class="animated-icon">${emoji}</span> إكمال اللعبة</h2>
                    <button onclick="gameManager.closeModal()" class="close-btn">✕</button>
                </div>
                <div class="completion-content">
                    <div class="celebration" id="celebrationContainer">
                        <div class="level-badge">${level.toUpperCase()}</div>
                        <div class="trophy">
                            ${emoji}
                        </div>
                    </div>
                    
                    <div class="results-summary">
                        <h3 class="result-title">${message}</h3>
                        <p class="result-subtitle">لقد أنهيت ${games[this.gameType].name} بنجاح!</p>
                    </div>
                    
                    <div class="results-stats">
                        <div class="result-stat">
                            <div class="stat-icon">⭐</div>
                            <div class="stat-info">
                                <span class="stat-label">النقاط المكتسبة</span>
                                <span class="stat-value">${this.gameScore}</span>
                            </div>
                        </div>
                        <div class="result-stat">
                            <div class="stat-icon">🎯</div>
                            <div class="stat-info">
                                <span class="stat-label">المحاولات</span>
                                <span class="stat-value">${this.attempts}</span>
                            </div>
                        </div>
                        <div class="result-stat">
                            <div class="stat-icon">💰</div>
                            <div class="stat-info">
                                <span class="stat-label">المكافأة</span>
                                <span class="stat-value reward-value">+${reward} نقطة</span>
                            </div>
                        </div>
                    </div>
                    
                    <div class="performance-meter">
                        <div class="meter-labels">
                            <span>مبتدئ</span>
                            <span>متوسط</span>
                            <span>جيد</span>
                            <span>ممتاز</span>
                            <span>أسطوري</span>
                        </div>
                        <div class="meter-bar">
                            <div class="meter-fill" style="width: ${percentage}%"></div>
                            <div class="meter-pointer" style="left: ${percentage}%">
                                <div class="pointer-dot"></div>
                            </div>
                        </div>
                        <div class="percentage-display">${Math.round(percentage)}%</div>
                    </div>
                    
                    <div class="completion-actions">
                        <button class="btn btn-secondary" onclick="gameManager.restartGame()">
                            <span class="btn-icon">🔄</span>
                            <span>إعادة اللعب</span>
                        </button>
                        <button class="btn" onclick="gameManager.openGamesModal()">
                            <span class="btn-icon">🏠</span>
                            <span>قائمة الألعاب</span>
                        </button>
                        <button class="btn btn-share" onclick="gameManager.shareResults()">
                            <span class="btn-icon">📤</span>
                            <span>مشاركة النتيجة</span>
                        </button>
                    </div>
                </div>
            </div>
        `;
        
        this.showModal(completionHTML);
        this.triggerCelebration(celebrationType);
        this.saveGameStats(reward);
        this.showPerformanceConfetti();
    }

    triggerCelebration(celebrationType) {
        setTimeout(() => {
            const container = document.getElementById('celebrationContainer');
            if (!container) return;

            // تنظيف أي احتفالات سابقة
            container.querySelectorAll('.celebration-effect').forEach(el => el.remove());
            
            switch(celebrationType) {
                case 'legendary':
                    this.createLegendaryCelebration(container);
                    break;
                case 'excellent':
                    this.createExcellentCelebration(container);
                    break;
                case 'good':
                    this.createGoodCelebration(container);
                    break;
                case 'average':
                    this.createAverageCelebration(container);
                    break;
                case 'beginner':
                    this.createBeginnerCelebration(container);
                    break;
            }
        }, 500);
    }

    createLegendaryCelebration(container) {
        for(let i = 0; i < 50; i++) {
            const confetti = document.createElement('div');
            confetti.className = 'celebration-effect legendary-confetti';
            confetti.style.cssText = `
                position: absolute;
                width: 10px;
                height: 10px;
                background: ${this.getRandomColor()};
                border-radius: 50%;
                top: 50%;
                left: 50%;
                animation: legendaryConfetti 2s ease-out forwards;
                z-index: 1000;
                opacity: 0.9;
                box-shadow: 0 0 10px ${this.getRandomColor()};
            `;
            
            const angle = Math.random() * Math.PI * 2;
            const velocity = 100 + Math.random() * 200;
            const x = Math.cos(angle) * velocity;
            const y = Math.sin(angle) * velocity;
            
            confetti.style.setProperty('--x', `${x}%`);
            confetti.style.setProperty('--y', `${y}%`);
            confetti.style.setProperty('--rotation', `${Math.random() * 720}deg`);
            
            container.appendChild(confetti);
            
            setTimeout(() => {
                if (confetti.parentNode) confetti.remove();
            }, 2000);
        }
    }

    createExcellentCelebration(container) {
        for(let i = 0; i < 5; i++) {
            const ring = document.createElement('div');
            ring.className = 'celebration-effect excellent-ring';
            ring.style.cssText = `
                position: absolute;
                top: 50%;
                left: 50%;
                transform: translate(-50%, -50%);
                width: ${(i + 1) * 80}px;
                height: ${(i + 1) * 80}px;
                border: 3px solid ${this.getRainbowColor(i)};
                border-radius: 50%;
                animation: excellentRing 1.5s ease-out ${i * 0.2}s forwards;
                z-index: 1000;
                opacity: 0;
            `;
            container.appendChild(ring);
            
            setTimeout(() => {
                if (ring.parentNode) ring.remove();
            }, 2000);
        }
    }

    createGoodCelebration(container) {
        for(let i = 0; i < 3; i++) {
            const circle = document.createElement('div');
            circle.className = 'celebration-effect good-circle';
            circle.style.cssText = `
                position: absolute;
                top: 50%;
                left: 50%;
                transform: translate(-50%, -50%);
                width: ${(i + 1) * 100}px;
                height: ${(i + 1) * 100}px;
                border: 2px solid rgba(76, 201, 240, ${0.3 - (i * 0.1)});
                border-radius: 50%;
                animation: goodCircle 1s ease-out ${i * 0.3}s forwards;
                z-index: 999;
                opacity: 0;
            `;
            container.appendChild(circle);
            
            setTimeout(() => {
                if (circle.parentNode) circle.remove();
            }, 2000);
        }
    }

    createAverageCelebration(container) {
        for(let i = 0; i < 10; i++) {
            const dot = document.createElement('div');
            dot.className = 'celebration-effect average-dot';
            dot.style.cssText = `
                position: absolute;
                width: 8px;
                height: 8px;
                background: #4cc9f0;
                border-radius: 50%;
                top: ${Math.random() * 100}%;
                left: ${Math.random() * 100}%;
                animation: averageDot 1.5s ease-in-out ${i * 0.1}s infinite;
                z-index: 1000;
                opacity: 0.6;
            `;
            container.appendChild(dot);
            
            setTimeout(() => {
                if (dot.parentNode) dot.remove();
            }, 3000);
        }
    }

    createBeginnerCelebration(container) {
        const ripple = document.createElement('div');
        ripple.className = 'celebration-effect beginner-ripple';
        ripple.style.cssText = `
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            width: 200px;
            height: 200px;
            border: 2px solid rgba(255, 255, 255, 0.3);
            border-radius: 50%;
            animation: beginnerRipple 2s ease-out;
            z-index: 999;
        `;
        container.appendChild(ripple);
        
        setTimeout(() => {
            if (ripple.parentNode) ripple.remove();
        }, 2000);
    }

    getRandomColor() {
        const colors = [
            '#4361ee', '#4cc9f0', '#f72585', '#7209b7', 
            '#4ade80', '#f59e0b', '#ef4444', '#8b5cf6'
        ];
        return colors[Math.floor(Math.random() * colors.length)];
    }

    getRainbowColor(index) {
        const colors = ['#ff0000', '#ff8800', '#ffff00', '#00ff00', '#0088ff', '#8800ff'];
        return colors[index % colors.length];
    }

    shareResults() {
        const shareText = `🎮 حصلت على ${this.gameScore} نقطة في ${games[this.gameType].name}! 
مستواي: ${this.performanceLevel.toUpperCase()}`;
        
        if (navigator.share) {
            navigator.share({
                title: 'نتيجة اللعبة التعليمية',
                text: shareText
            });
        } else {
            navigator.clipboard.writeText(shareText).then(() => {
                this.showNotification('📋 تم نسخ النتيجة إلى الحافظة!', 'success');
            }).catch(() => {
                this.showNotification('❌ تعذر نسخ النتيجة', 'error');
            });
        }
    }

    restartGame() {
        this.closeModal();
        setTimeout(() => {
            this.startGame(this.gameType);
        }, 300);
    }

    closeGame() {
        if (this.gameActive) {
            if (confirm('هل تريد إنهاء اللعبة؟ سيتم فقدان تقدمك الحالي.')) {
                this.closeModal();
            }
        } else {
            this.closeModal();
        }
    }

    closeModal() {
        clearInterval(this.timer);
        const modal = document.querySelector('.custom-modal-overlay');
        if (modal) {
            modal.style.animation = 'slideOut 0.3s ease forwards';
            setTimeout(() => modal.remove(), 300);
        }
    }

    showModal(html) {
        this.closeModal();
        
        const modal = document.createElement('div');
        modal.className = 'custom-modal-overlay games-overlay';
        modal.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0,0,0,0.95);
            backdrop-filter: blur(10px);
            z-index: 10000;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 20px;
            opacity: 0;
            animation: slideIn 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
            overflow: hidden;
        `;
        
        modal.innerHTML = html;
        document.body.appendChild(modal);
        
        setTimeout(() => {
            const modalContent = modal.querySelector('.fullscreen-modal');
            if (modalContent) {
                modalContent.style.width = '100%';
                modalContent.style.height = '100%';
                modalContent.style.maxWidth = 'none';
                modalContent.style.maxHeight = 'none';
                modalContent.style.borderRadius = '0';
            }
        }, 10);
    }

    showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `game-notification ${type}`;
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${type === 'success' ? '#22c55e' : type === 'error' ? '#ef4444' : '#3b82f6'};
            color: white;
            padding: 15px 25px;
            border-radius: 10px;
            box-shadow: 0 5px 15px rgba(0,0,0,0.3);
            z-index: 10001;
            animation: notificationSlide 0.3s ease;
            font-weight: bold;
            max-width: 400px;
        `;
        notification.textContent = message;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.animation = 'notificationSlideOut 0.3s ease forwards';
            setTimeout(() => notification.remove(), 300);
        }, 3000);
    }

    showHint() {
        if (this.gameType === 'memory' && this.flippedCards.length === 1) {
            const flippedCard = this.flippedCards[0];
            const matchingCards = document.querySelectorAll(`.memory-card[data-value="${flippedCard.value}"]:not(.flipped)`);
            
            if (matchingCards.length > 0) {
                matchingCards.forEach(card => {
                    card.classList.add('hint');
                    setTimeout(() => card.classList.remove('hint'), 1000);
                });
                this.showNotification('💡 هذه بطاقتك المطابقة!', 'info');
            }
        }
    }

    saveGameStats(reward) {
        const stats = JSON.parse(localStorage.getItem('gameStats')) || {
            gamesPlayed: 0,
            highScore: 0,
            totalPoints: 0,
            performanceLevels: {}
        };
        
        stats.gamesPlayed++;
        stats.highScore = Math.max(stats.highScore, this.gameScore);
        stats.totalPoints += reward;
        
        if (!stats.performanceLevels[this.performanceLevel]) {
            stats.performanceLevels[this.performanceLevel] = 0;
        }
        stats.performanceLevels[this.performanceLevel]++;
        
        localStorage.setItem('gameStats', JSON.stringify(stats));
        
        this.updateGameStats();
    }

    updateGameStats() {
        const stats = JSON.parse(localStorage.getItem('gameStats')) || {
            gamesPlayed: 0,
            highScore: 0,
            totalPoints: 0
        };
        
        const gamesPlayedEl = document.getElementById('gamesPlayedStat');
        const highScoreEl = document.getElementById('highScoreStat');
        
        if (gamesPlayedEl) gamesPlayedEl.textContent = stats.gamesPlayed;
        if (highScoreEl) highScoreEl.textContent = stats.highScore;
    }

    showPerformanceConfetti() {
        let confettiCount = 50;
        let colors = ['#4361ee', '#4cc9f0'];
        
        switch(this.performanceLevel) {
            case 'legendary':
                confettiCount = 100;
                colors = ['#FFD700', '#FFA500', '#FF6B6B', '#4ECDC4', '#45B7D1'];
                break;
            case 'excellent':
                confettiCount = 80;
                colors = ['#4361ee', '#4cc9f0', '#f72585', '#7209b7'];
                break;
            case 'good':
                confettiCount = 60;
                colors = ['#4cc9f0', '#4ade80', '#f59e0b'];
                break;
            case 'average':
                confettiCount = 40;
                colors = ['#f59e0b', '#94a3b8', '#4cc9f0'];
                break;
            default:
                confettiCount = 30;
                colors = ['#94a3b8', '#4cc9f0', '#f59e0b'];
        }
        
        for(let i = 0; i < confettiCount; i++) {
            setTimeout(() => {
                const confetti = document.createElement('div');
                confetti.className = 'performance-confetti';
                confetti.style.cssText = `
                    position: fixed;
                    width: 10px;
                    height: 10px;
                    background: ${colors[Math.floor(Math.random() * colors.length)]};
                    top: -20px;
                    left: ${Math.random() * 100}%;
                    border-radius: ${Math.random() > 0.5 ? '50%' : '2px'};
                    animation: confettiFall ${2 + Math.random() * 2}s linear forwards;
                    z-index: 9999;
                    transform: rotate(${Math.random() * 360}deg);
                    pointer-events: none;
                `;
                
                document.body.appendChild(confetti);
                
                setTimeout(() => confetti.remove(), 3000);
            }, i * 20);
        }
    }
}

const gameManager = new GameManager();

function openGamesSection() {
    gameManager.openGamesModal();
}

// إضافة الأنماط المطلوبة
document.addEventListener('DOMContentLoaded', function() {
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from { 
                transform: translateY(-50px) scale(0.95); 
                opacity: 0; 
            }
            to { 
                transform: translateY(0) scale(1); 
                opacity: 1; 
            }
        }
        
        @keyframes slideOut {
            from { 
                transform: translateY(0) scale(1); 
                opacity: 1; 
            }
            to { 
                transform: translateY(-50px) scale(0.95); 
                opacity: 0; 
            }
        }
        
        @keyframes notificationSlide {
            from {
                transform: translateX(100%);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        
        @keyframes notificationSlideOut {
            from {
                transform: translateX(0);
                opacity: 1;
            }
            to {
                transform: translateX(100%);
                opacity: 0;
            }
        }
        
        @keyframes pulse {
            0%, 100% { transform: scale(1); opacity: 1; }
            50% { transform: scale(1.1); opacity: 0.8; }
        }
        
        .pulse {
            animation: pulse 1s infinite !important;
        }
        
        /* أنماط النافذة الكاملة */
        .fullscreen-modal {
            width: 100% !important;
            height: 100% !important;
            max-width: none !important;
            max-height: none !important;
            border-radius: 0 !important;
            margin: 0 !important;
            padding: 20px !important;
            overflow-y: auto !important;
        }
        
        /* أنماط المستويات المختلفة */
        .completion-modal.legendary {
            border-color: #FFD700;
            box-shadow: 0 0 50px rgba(255, 215, 0, 0.5);
        }
        
        .completion-modal.excellent {
            border-color: #4361ee;
            box-shadow: 0 0 40px rgba(67, 97, 238, 0.5);
        }
        
        .completion-modal.good {
            border-color: #4cc9f0;
            box-shadow: 0 0 30px rgba(76, 201, 240, 0.5);
        }
        
        .completion-modal.average {
            border-color: #f59e0b;
            box-shadow: 0 0 20px rgba(245, 158, 11, 0.5);
        }
        
        .completion-modal.beginner {
            border-color: #94a3b8;
            box-shadow: 0 0 10px rgba(148, 163, 184, 0.5);
        }
        
        .level-badge {
            position: absolute;
            top: 20px;
            right: 20px;
            background: linear-gradient(135deg, #f72585, #7209b7);
            color: white;
            padding: 8px 20px;
            border-radius: 25px;
            font-weight: bold;
            font-size: 14px;
            text-transform: uppercase;
            letter-spacing: 1px;
            z-index: 1002;
            animation: badgePulse 2s ease-in-out infinite;
        }
        
        @keyframes badgePulse {
            0%, 100% { transform: scale(1); }
            50% { transform: scale(1.05); }
        }
        
        /* حركات احتفالية */
        @keyframes legendaryConfetti {
            0% {
                transform: translate(0, 0) rotate(0deg);
                opacity: 1;
            }
            100% {
                transform: translate(var(--x), var(--y)) rotate(var(--rotation));
                opacity: 0;
            }
        }
        
        @keyframes excellentRing {
            0% {
                opacity: 0;
                transform: translate(-50%, -50%) scale(0);
            }
            50% {
                opacity: 1;
            }
            100% {
                opacity: 0;
                transform: translate(-50%, -50%) scale(1.2);
            }
        }
        
        @keyframes goodCircle {
            0% {
                opacity: 0;
                transform: translate(-50%, -50%) scale(0);
            }
            70% {
                opacity: 0.5;
            }
            100% {
                opacity: 0;
                transform: translate(-50%, -50%) scale(1);
            }
        }
        
        @keyframes averageDot {
            0%, 100% {
                transform: translateY(0);
                opacity: 0.6;
            }
            50% {
                transform: translateY(-15px);
                opacity: 1;
            }
        }
        
        @keyframes beginnerRipple {
            0% {
                width: 0;
                height: 0;
                opacity: 1;
            }
            100% {
                width: 300px;
                height: 300px;
                opacity: 0;
            }
        }
        
        @keyframes confettiFall {
            0% {
                transform: translateY(0) rotate(0deg);
                opacity: 1;
            }
            100% {
                transform: translateY(100vh) rotate(720deg);
                opacity: 0;
            }
        }
        
        /* عداد الأداء */
        .performance-meter {
            margin: 30px 0;
            padding: 25px;
            background: rgba(255, 255, 255, 0.05);
            border-radius: 20px;
        }
        
        .meter-labels {
            display: flex;
            justify-content: space-between;
            margin-bottom: 10px;
            color: #a0a0c0;
            font-size: 12px;
        }
        
        .meter-bar {
            height: 15px;
            background: rgba(255, 255, 255, 0.1);
            border-radius: 10px;
            position: relative;
            overflow: hidden;
            margin: 20px 0;
        }
        
        .meter-fill {
            height: 100%;
            background: linear-gradient(90deg, 
                #ef4444 0%,
                #f59e0b 25%,
                #4cc9f0 50%,
                #4361ee 75%,
                #8b5cf6 100%
            );
            border-radius: 10px;
            transition: width 1.5s cubic-bezier(0.34, 1.56, 0.64, 1);
        }
        
        .meter-pointer {
            position: absolute;
            top: -10px;
            transform: translateX(-50%);
            transition: left 1.5s cubic-bezier(0.34, 1.56, 0.64, 1);
        }
        
        .pointer-dot {
            width: 15px;
            height: 15px;
            background: white;
            border-radius: 50%;
            border: 3px solid #4361ee;
            box-shadow: 0 0 10px rgba(67, 97, 238, 0.8);
            animation: pointerPulse 2s ease-in-out infinite;
        }
        
        @keyframes pointerPulse {
            0%, 100% {
                transform: scale(1);
            }
            50% {
                transform: scale(1.2);
            }
        }
        
        .percentage-display {
            text-align: center;
            color: white;
            font-size: 32px;
            font-weight: bold;
            margin-top: 15px;
        }
        
        .games-modal {
            background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%);
            border-radius: 20px;
            padding: 30px;
            width: 100%;
            height: 100%;
            border: 2px solid #4361ee;
            box-shadow: 0 20px 50px rgba(0,0,0,0.5);
        }
        
        .games-intro {
            text-align: center;
            margin: 20px 0;
            color: #4cc9f0;
            font-size: 18px;
        }
        
        .games-grid-modal {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
            gap: 25px;
            margin: 30px 0;
        }
        
        .game-card-modal {
            background: rgba(255, 255, 255, 0.05);
            backdrop-filter: blur(10px);
            border-radius: 20px;
            padding: 30px;
            text-align: center;
            transition: all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
            cursor: pointer;
            border: 2px solid transparent;
            position: relative;
            overflow: hidden;
        }
        
        .game-card-modal:hover {
            transform: translateY(-10px) scale(1.02);
            border-color: #4cc9f0;
            box-shadow: 0 15px 30px rgba(67, 97, 238, 0.3);
        }
        
        .game-icon {
            font-size: 60px;
            margin-bottom: 20px;
            display: inline-block;
        }
        
        .animated-icon {
            display: inline-block;
            animation: float 3s ease-in-out infinite;
        }
        
        @keyframes float {
            0%, 100% { transform: translateY(0) rotate(0deg); }
            50% { transform: translateY(-10px) rotate(5deg); }
        }
        
        .game-card-modal h3 {
            color: white;
            margin: 15px 0;
            font-size: 22px;
        }
        
        .game-card-modal p {
            color: #a0a0c0;
            margin-bottom: 20px;
            line-height: 1.6;
        }
        
        .game-difficulty {
            margin: 20px 0;
        }
        
        .star {
            font-size: 20px;
            margin: 0 3px;
            color: #ffd700;
            text-shadow: 0 0 10px rgba(255, 215, 0, 0.5);
        }
        
        .game-btn {
            background: linear-gradient(135deg, #4361ee 0%, #4cc9f0 100%);
            border: none;
            padding: 12px 30px;
            border-radius: 50px;
            color: white;
            font-weight: bold;
            cursor: pointer;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            gap: 10px;
            transition: all 0.3s ease;
            margin-top: 15px;
        }
        
        .game-btn:hover {
            transform: scale(1.05);
            box-shadow: 0 10px 20px rgba(67, 97, 238, 0.4);
        }
        
        .games-progress {
            margin-top: 40px;
            padding: 20px;
            background: rgba(255, 255, 255, 0.05);
            border-radius: 15px;
        }
        
        .games-progress h4 {
            color: white;
            margin-bottom: 15px;
            text-align: center;
        }
        
        .progress-stats {
            display: flex;
            justify-content: space-around;
            gap: 20px;
        }
        
        .progress-stats .stat {
            display: flex;
            flex-direction: column;
            align-items: center;
            padding: 15px;
            background: rgba(255, 255, 255, 0.1);
            border-radius: 10px;
            min-width: 150px;
        }
        
        .progress-stats .stat span:first-child {
            color: #a0a0c0;
            font-size: 14px;
            margin-bottom: 5px;
        }
        
        .progress-stats .stat span:last-child {
            color: white;
            font-size: 24px;
            font-weight: bold;
        }
        
        /* أنماط لعبة الذاكرة - تم إصلاحها */
        .game-modal {
            background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%);
            border-radius: 20px;
            padding: 25px;
            width: 100%;
            height: 100%;
            border: 2px solid #4361ee;
        }
        
        .game-info {
            display: flex;
            flex-direction: column;
            gap: 20px;
            margin-bottom: 25px;
        }
        
        .game-stats {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 15px;
        }
        
        .stat-box {
            background: rgba(255, 255, 255, 0.1);
            border-radius: 15px;
            padding: 15px;
            display: flex;
            align-items: center;
            gap: 15px;
            transition: all 0.3s ease;
        }
        
        .stat-box:hover {
            background: rgba(255, 255, 255, 0.15);
            transform: translateY(-2px);
        }
        
        .stat-icon {
            font-size: 28px;
            background: rgba(67, 97, 238, 0.2);
            width: 50px;
            height: 50px;
            border-radius: 12px;
            display: flex;
            align-items: center;
            justify-content: center;
        }
        
        .stat-content {
            display: flex;
            flex-direction: column;
        }
        
        .stat-label {
            color: #a0a0c0;
            font-size: 12px;
            margin-bottom: 5px;
        }
        
        .stat-value {
            color: white;
            font-size: 24px;
            font-weight: bold;
        }
        
        .game-progress {
            background: rgba(255, 255, 255, 0.1);
            border-radius: 15px;
            padding: 15px;
        }
        
        .progress-label {
            color: #a0a0c0;
            margin-bottom: 10px;
            font-size: 14px;
        }
        
        .progress-bar {
            height: 10px;
            background: rgba(255, 255, 255, 0.1);
            border-radius: 5px;
            overflow: hidden;
        }
        
        .progress-fill {
            height: 100%;
            background: linear-gradient(90deg, #4cc9f0, #4361ee);
            border-radius: 5px;
            transition: width 0.5s ease;
        }
        
        .game-instruction-card {
            background: rgba(76, 201, 240, 0.1);
            border: 2px solid #4cc9f0;
            border-radius: 15px;
            padding: 20px;
            margin-bottom: 25px;
            display: flex;
            align-items: center;
            gap: 15px;
        }
        
        .instruction-icon {
            font-size: 32px;
            color: #4cc9f0;
        }
        
        .memory-instruction {
            color: white !important;
            font-size: 18px !important;
            text-align: center;
            padding: 15px;
            background: rgba(255, 255, 255, 0.05);
            border-radius: 12px;
            border-left: 4px solid #f72585;
            margin: 20px auto;
            max-width: 600px;
            font-weight: bold !important;
            text-shadow: 0 2px 4px rgba(0, 0, 0, 0.7) !important;
        }
        
        .memory-game-container {
            margin: 25px 0;
            flex: 1;
            display: flex;
            align-items: center;
            justify-content: center;
        }
        
        .memory-grid {
            display: grid;
            grid-template-columns: repeat(4, 1fr);
            gap: 15px;
            perspective: 1000px;
            max-width: 800px;
            margin: 0 auto;
        }
        
        .memory-card {
            height: 120px;
            cursor: pointer;
            transform-style: preserve-3d;
            transition: transform 0.6s cubic-bezier(0.34, 1.56, 0.64, 1);
            position: relative;
        }
        
        .memory-card.flipped {
            transform: rotateY(180deg);
        }
        
        .memory-card.matched {
            transform: rotateY(180deg);
            cursor: default;
        }
        
        .memory-card.matched .card-back {
            background: linear-gradient(135deg, #4ade80, #22c55e);
            box-shadow: 0 0 20px rgba(34, 197, 94, 0.5);
        }
        
        .memory-card.hint {
            animation: pulseHint 1s ease;
        }
        
        @keyframes pulseHint {
            0%, 100% { transform: scale(1); }
            50% { transform: scale(1.1); box-shadow: 0 0 30px #4cc9f0; }
        }
        
        .card-inner {
            position: relative;
            width: 100%;
            height: 100%;
            transform-style: preserve-3d;
            transition: transform 0.6s cubic-bezier(0.34, 1.56, 0.64, 1);
        }
        
        .card-front, .card-back {
            position: absolute;
            width: 100%;
            height: 100%;
            backface-visibility: hidden;
            border-radius: 15px;
            display: flex;
            align-items: center;
            justify-content: center;
        }
        
        .card-front {
            background: linear-gradient(135deg, #4361ee 0%, #4cc9f0 100%);
            transform: rotateY(0deg);
        }
        
        .card-pattern {
            position: absolute;
            width: 100%;
            height: 100%;
            background: radial-gradient(circle, transparent 20%, rgba(255,255,255,0.1) 80%);
            border-radius: 15px;
        }
        
        .card-question {
            font-size: 40px;
            color: white;
            font-weight: bold;
        }
        
        .card-back {
            background: linear-gradient(135deg, #7209b7 0%, #f72585 100%);
            transform: rotateY(180deg);
        }
        
        .card-content {
            font-size: 50px;
            animation: bounceIn 0.6s ease;
        }
        
        @keyframes bounceIn {
            0% { transform: scale(0); }
            70% { transform: scale(1.2); }
            100% { transform: scale(1); }
        }
        
        .game-controls {
            display: flex;
            justify-content: center;
            gap: 20px;
            margin-top: 30px;
            flex-wrap: wrap;
        }
        
        .btn {
            background: linear-gradient(135deg, #4361ee 0%, #4cc9f0 100%);
            border: none;
            padding: 12px 24px;
            border-radius: 50px;
            color: white;
            font-weight: bold;
            cursor: pointer;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            gap: 10px;
            transition: all 0.3s ease;
            min-width: 150px;
        }
        
        .btn-secondary {
            background: rgba(255, 255, 255, 0.1);
            border: 2px solid #4cc9f0;
        }
        
        .btn-help {
            background: rgba(255, 215, 0, 0.1);
            border: 2px solid #ffd700;
        }
        
        .btn-share {
            background: linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%);
        }
        
        .modal-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 30px;
            padding-bottom: 20px;
            border-bottom: 2px solid rgba(255, 255, 255, 0.1);
        }
        
        .modal-header h2 {
            color: white;
            margin: 0;
            font-size: 28px;
            display: flex;
            align-items: center;
            gap: 10px;
        }
        
        .close-btn {
            background: rgba(239, 68, 68, 0.2);
            border: 2px solid #ef4444;
            color: white;
            width: 40px;
            height: 40px;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            font-size: 20px;
            transition: all 0.3s ease;
        }
        
        .close-btn:hover {
            background: #ef4444;
            transform: rotate(90deg);
        }
        
        /* أنماط لعبة الألوان والأشكال */
        .game-content {
            display: flex;
            flex-direction: column;
            height: calc(100% - 100px);
        }
        
        .question-container {
            margin: 30px 0;
            text-align: center;
        }
        
        .question-card {
            background: rgba(255, 255, 255, 0.1);
            border-radius: 20px;
            padding: 25px;
            text-align: center;
        }
        
        .question-text {
            color: #ffffff;
            font-size: 28px;
            margin: 0;
            text-shadow: 0 2px 10px rgba(0, 0, 0, 0.5);
            font-weight: bold;
            line-height: 1.4;
        }
        
        /* لعبة الألوان */
        .color-question {
            color: #ffffff;
            background: linear-gradient(135deg, #f72585, #7209b7);
            padding: 10px 20px;
            border-radius: 15px;
            display: inline-block;
            margin: 10px;
            box-shadow: 0 5px 15px rgba(114, 9, 183, 0.4);
            border: 2px solid rgba(47, 11, 11, 0.2);
        }
        
        .color-name-highlight {
            font-weight: bold;
            text-shadow: 0 0 20px currentColor;
            padding: 5px 15px;
            border-radius: 10px;
            background: rgba(255, 255, 255, 0.1);
            margin: 0 5px;
        }
        
        .color-emoji {
            font-size: 40px;
            display: inline-block;
            margin-right: 10px;
            vertical-align: middle;
            animation: bounce 2s infinite;
        }
        
        /* لعبة الأشكال */
        .shape-question {
            color: #fbf7f7ff;
            background: linear-gradient(135deg, #4361ee, #4cc9f0);
            padding: 15px 25px;
            border-radius: 20px;
            display: inline-block;
            margin: 15px 0;
            box-shadow: 0 5px 20px rgba(67, 97, 238, 0.4);
            border: 2px solid rgba(76, 201, 240, 0.3);
        }
        
        .shape-emoji-question {
            font-size: 50px;
            display: inline-block;
            margin: 0 15px;
            vertical-align: middle;
            animation: rotate 3s infinite linear;
        }
        
        .shape-description {
            background: rgba(67, 97, 238, 0.2);
            padding: 12px 20px;
            border-radius: 12px;
            border-right: 4px solid #4cc9f0;
            margin-top: 10px;
            color: #e2e8f0;
            font-size: 22px;
        }
        
        /* تأثيرات الحركة */
        @keyframes bounce {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-10px); }
        }
        
        @keyframes rotate {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
        }
        
        .options-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
            gap: 20px;
            margin: 30px 0;
            flex: 1;
        }
        
        .color-option, .shape-option {
            background: rgba(255, 255, 255, 0.1);
            border-radius: 15px;
            padding: 20px;
            cursor: pointer;
            transition: all 0.3s ease;
            border: 2px solid transparent;
        }
        
        .color-option:hover, .shape-option:hover {
            background: rgba(255, 255, 255, 0.15);
            transform: translateY(-5px);
            border-color: #4cc9f0;
        }
        
        .color-option.correct, .shape-option.correct {
            background: rgba(34, 197, 94, 0.3) !important;
            border-color: #22c55e !important;
            transform: scale(1.05);
        }
        
        .color-option.incorrect, .shape-option.incorrect {
            background: rgba(239, 68, 68, 0.3) !important;
            border-color: #ef4444 !important;
            transform: scale(0.95);
        }
        
        .option-content {
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 15px;
        }
        
        .color-display {
            width: 80px;
            height: 80px;
            border-radius: 50%;
            border: 4px solid white;
            box-shadow: 0 5px 15px rgba(0,0,0,0.3);
        }
        
        .shape-display {
            width: 100px;
            height: 100px;
            display: flex;
            align-items: center;
            justify-content: center;
        }
        
        .shape-emoji-large {
            font-size: 60px;
        }
        
        .option-details {
            text-align: center;
        }
        
        .option-name {
            color: white;
            font-size: 18px;
            font-weight: bold;
            display: block;
        }
        
        .option-emoji {
            font-size: 24px;
            display: block;
            margin-top: 5px;
        }
        
        /* أنماط شاشة الإكمال */
        .completion-modal {
            background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%);
            border-radius: 20px;
            padding: 30px;
            width: 100%;
            height: 100%;
            border: 2px solid #4361ee;
        }
        
        .celebration {
            position: relative;
            height: 150px;
            margin: 30px 0;
        }
        
        .trophy {
            font-size: 100px;
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
        }
        
        .legendary .trophy {
            animation: trophySpin 3s linear infinite;
        }
        
        .excellent .trophy {
            animation: trophyFloat 2s ease-in-out infinite;
        }
        
        @keyframes trophySpin {
            0% { transform: translate(-50%, -50%) rotateY(0deg); }
            100% { transform: translate(-50%, -50%) rotateY(360deg); }
        }
        
        @keyframes trophyFloat {
            0%, 100% { transform: translate(-50%, -50%) translateY(0); }
            50% { transform: translate(-50%, -50%) translateY(-20px); }
        }
        
        .results-summary {
            text-align: center;
            margin: 30px 0;
        }
        
        .result-title {
            font-size: 28px;
            color: white;
            margin-bottom: 10px;
            text-align: center;
        }
        
        .result-subtitle {
            color: #a0a0c0;
            text-align: center;
            font-size: 18px;
            margin-bottom: 30px;
        }
        
        .results-stats {
            background: rgba(255, 255, 255, 0.05);
            border-radius: 20px;
            padding: 25px;
            margin: 30px 0;
        }
        
        .result-stat {
            display: flex;
            align-items: center;
            gap: 20px;
            padding: 15px 0;
            border-bottom: 1px solid rgba(255, 255, 255, 0.1);
        }
        
        .result-stat:last-child {
            border-bottom: none;
        }
        
        .result-stat .stat-icon {
            font-size: 32px;
            width: 60px;
            height: 60px;
        }
        
        .stat-info {
            flex: 1;
        }
        
        .stat-label {
            color: #a0a0c0;
            font-size: 14px;
            display: block;
            margin-bottom: 5px;
        }
        
        .stat-value {
            color: white;
            font-size: 28px;
            font-weight: bold;
            display: block;
        }
        
        .reward-value {
            color: #4ade80 !important;
        }
        
        .completion-actions {
            display: flex;
            justify-content: center;
            gap: 20px;
            margin-top: 30px;
            flex-wrap: wrap;
        }
        
        /* التجاوب مع الشاشات الصغيرة */
        @media (max-width: 768px) {
            .games-grid-modal {
                grid-template-columns: 1fr;
            }
            
            .memory-grid {
                grid-template-columns: repeat(3, 1fr);
            }
            
            .options-grid {
                grid-template-columns: repeat(2, 1fr);
            }
            
            .game-stats {
                grid-template-columns: 1fr;
            }
            
            .progress-stats {
                flex-direction: column;
                align-items: center;
            }
            
            .completion-actions {
                flex-direction: column;
                align-items: center;
            }
            
            .game-controls {
                flex-direction: column;
                align-items: center;
            }
            
            .btn {
                width: 100%;
                max-width: 300px;
            }
            
            .modal-header h2 {
                font-size: 22px;
            }
            
            .question-text {
                font-size: 22px;
            }
            
            .color-emoji, .shape-emoji-question {
                font-size: 35px;
            }
            
            .shape-description {
                font-size: 18px;
            }
            
            .color-question, .shape-question {
                padding: 10px 15px;
                margin: 5px;
            }
        }
        
        @media (max-width: 480px) {
            .memory-grid {
                grid-template-columns: repeat(2, 1fr);
            }
            
            .options-grid {
                grid-template-columns: 1fr;
            }
            
            .memory-card {
                height: 100px;
            }
            
            .question-text {
                font-size: 18px;
            }
            
            .color-emoji, .shape-emoji-question {
                font-size: 30px;
                margin: 0 5px;
            }
            
            .color-name-highlight {
                padding: 3px 10px;
            }
        }
    `;
    document.head.appendChild(style);
});

// جعل الدالة متاحة عالمياً
window.openGamesSection = openGamesSection;
window.gameManager = gameManager;