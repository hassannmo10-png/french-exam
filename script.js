/**
 * French Interactive Exam - Main Application Script
 * Premium Exam Platform with Full Features
 * ES6+ | Modular | Clean Code
 */

// ============================================
// APP STATE
// ============================================
const AppState = {
    currentPage: 'home',
    studentName: '',
    universityName: '',
    currentQuestion: 0,
    answers: {},
    timerInterval: null,
    timeRemaining: 3600, // 60 minutes in seconds
    totalTime: 3600,
    examStarted: false,
    examFinished: false,
    startTime: null,
    soundEnabled: true,
    reviewFilter: 'all',
    darkMode: false
};

// ============================================
// DOM ELEMENTS CACHE
// ============================================
const DOM = {};

function cacheDOM() {
    // Pages
    DOM.loadingScreen = document.getElementById('loading-screen');
    DOM.homePage = document.getElementById('home-page');
    DOM.examPage = document.getElementById('exam-page');
    DOM.resultsPage = document.getElementById('results-page');
    DOM.reviewPage = document.getElementById('review-page');
    DOM.certificatePage = document.getElementById('certificate-page');

    // Theme & Sound
    DOM.themeToggle = document.getElementById('theme-toggle');
    DOM.soundToggle = document.getElementById('sound-toggle');

    // Home
    DOM.studentForm = document.getElementById('student-form');
    DOM.studentNameInput = document.getElementById('student-name');
    DOM.universityNameInput = document.getElementById('university-name');

    // Exam
    DOM.examStudentName = document.getElementById('exam-student-name');
    DOM.timerDisplay = document.getElementById('timer-display');
    DOM.timerProgressBar = document.getElementById('timer-progress-bar');
    DOM.timerContainer = document.querySelector('.timer-container');
    DOM.questionCounter = document.getElementById('question-counter');
    DOM.progressPercentage = document.getElementById('progress-percentage');
    DOM.progressBarFill = document.getElementById('progress-bar-fill');
    DOM.questionCard = document.getElementById('question-card');
    DOM.qNum = document.getElementById('q-num');
    DOM.questionText = document.getElementById('question-text');
    DOM.optionsContainer = document.getElementById('options-container');
    DOM.btnPrev = document.getElementById('btn-prev');
    DOM.btnNext = document.getElementById('btn-next');
    DOM.btnFinish = document.getElementById('btn-finish');
    DOM.questionDots = document.getElementById('question-dots');

    // Results
    DOM.resultIcon = document.getElementById('result-icon');
    DOM.resultTitle = document.getElementById('result-title');
    DOM.resultMessage = document.getElementById('result-message');
    DOM.scoreCircleProgress = document.getElementById('score-circle-progress');
    DOM.scorePercentage = document.getElementById('score-percentage');
    DOM.gradeBadge = document.getElementById('grade-badge');
    DOM.gradeText = document.getElementById('grade-text');
    DOM.statCorrect = document.getElementById('stat-correct');
    DOM.statWrong = document.getElementById('stat-wrong');
    DOM.statTime = document.getElementById('stat-time');
    DOM.statScore = document.getElementById('stat-score');
    DOM.diffEasy = document.getElementById('diff-easy');
    DOM.diffEasyVal = document.getElementById('diff-easy-val');
    DOM.diffHard = document.getElementById('diff-hard');
    DOM.diffHardVal = document.getElementById('diff-hard-val');
    DOM.rankValue = document.getElementById('rank-value');
    DOM.btnReviewAll = document.getElementById('btn-review-all');
    DOM.btnReviewWrong = document.getElementById('btn-review-wrong');
    DOM.btnDownloadPdf = document.getElementById('btn-download-pdf');
    DOM.btnCertificate = document.getElementById('btn-certificate');
    DOM.btnRetry = document.getElementById('btn-retry');

    // Review
    DOM.btnBackResults = document.getElementById('btn-back-results');
    DOM.reviewTitleText = document.getElementById('review-title-text');
    DOM.reviewFilter = document.getElementById('review-filter');
    DOM.reviewList = document.getElementById('review-list');

    // Certificate
    DOM.certificateCanvas = document.getElementById('certificate-canvas');
    DOM.btnDownloadCert = document.getElementById('btn-download-cert');
    DOM.btnBackCert = document.getElementById('btn-back-cert');

    // Modals
    DOM.modalFinish = document.getElementById('modal-finish');
    DOM.modalTimeup = document.getElementById('modal-timeup');
    DOM.modalUnanswered = document.getElementById('modal-unanswered');
    DOM.modalCancel = document.getElementById('modal-cancel');
    DOM.modalConfirm = document.getElementById('modal-confirm');
    DOM.modalTimeupOk = document.getElementById('modal-timeup-ok');

    // Toast
    DOM.toastContainer = document.getElementById('toast-container');

    // Confetti
    DOM.confettiCanvas = document.getElementById('confetti-canvas');

    // Printable Report
    DOM.printableReport = document.getElementById('printable-report');
}

// ============================================
// AUDIO / SOUND EFFECTS
// ============================================
const AudioEngine = {
    ctx: null,

    init() {
        if (!this.ctx) {
            this.ctx = new (window.AudioContext || window.webkitAudioContext)();
        }
    },

    playTone(frequency, duration, type = 'sine', volume = 0.1) {
        if (!AppState.soundEnabled || !this.ctx) return;
        try {
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            osc.type = type;
            osc.frequency.setValueAtTime(frequency, this.ctx.currentTime);
            gain.gain.setValueAtTime(volume, this.ctx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + duration);
            osc.connect(gain);
            gain.connect(this.ctx.destination);
            osc.start();
            osc.stop(this.ctx.currentTime + duration);
        } catch (e) { /* silent fail */ }
    },

    click() {
        this.init();
        this.playTone(800, 0.08, 'sine', 0.05);
    },

    success() {
        this.init();
        [523, 659, 784, 1047].forEach((freq, i) => {
            setTimeout(() => this.playTone(freq, 0.3, 'sine', 0.08), i * 100);
        });
    },

    error() {
        this.init();
        [300, 250, 200].forEach((freq, i) => {
            setTimeout(() => this.playTone(freq, 0.3, 'triangle', 0.08), i * 100);
        });
    },

    finish() {
        this.init();
        [440, 554, 659, 880].forEach((freq, i) => {
            setTimeout(() => this.playTone(freq, 0.4, 'sine', 0.08), i * 150);
        });
    },

    tick() {
        this.init();
        this.playTone(1000, 0.05, 'sine', 0.03);
    },

    warning() {
        this.init();
        this.playTone(600, 0.2, 'square', 0.05);
    }
};

// ============================================
// TOAST NOTIFICATIONS
// ============================================
function showToast(message, type = 'info', duration = 3000) {
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;

    const icons = {
        success: 'fa-check-circle',
        error: 'fa-times-circle',
        warning: 'fa-exclamation-triangle',
        info: 'fa-info-circle'
    };

    toast.innerHTML = `
        <i class="fas ${icons[type]} toast-icon"></i>
        <span class="toast-message">${message}</span>
    `;

    DOM.toastContainer.appendChild(toast);

    setTimeout(() => {
        toast.classList.add('hiding');
        setTimeout(() => toast.remove(), 300);
    }, duration);
}

// ============================================
// PAGE NAVIGATION
// ============================================
function showPage(pageName) {
    // Hide all pages
    ['homePage', 'examPage', 'resultsPage', 'reviewPage', 'certificatePage'].forEach(p => {
        if (DOM[p]) {
            DOM[p].classList.add('hidden');
            DOM[p].classList.remove('active');
        }
    });

    // Show target page
    const target = DOM[`${pageName}Page`];
    if (target) {
        target.classList.remove('hidden');
        // Small delay for transition
        requestAnimationFrame(() => {
            target.classList.add('active');
        });
    }

    AppState.currentPage = pageName;
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ============================================
// THEME MANAGEMENT
// ============================================
function initTheme() {
    const savedTheme = localStorage.getItem('frenchExamTheme');
    if (savedTheme === 'dark') {
        AppState.darkMode = true;
        document.documentElement.setAttribute('data-theme', 'dark');
        DOM.themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
    }
}

function toggleTheme() {
    AppState.darkMode = !AppState.darkMode;
    if (AppState.darkMode) {
        document.documentElement.setAttribute('data-theme', 'dark');
        DOM.themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
        localStorage.setItem('frenchExamTheme', 'dark');
    } else {
        document.documentElement.removeAttribute('data-theme');
        DOM.themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
        localStorage.setItem('frenchExamTheme', 'light');
    }
    AudioEngine.click();
}

// ============================================
// SOUND TOGGLE
// ============================================
function toggleSound() {
    AppState.soundEnabled = !AppState.soundEnabled;
    DOM.soundToggle.innerHTML = AppState.soundEnabled 
        ? '<i class="fas fa-volume-up"></i>' 
        : '<i class="fas fa-volume-mute"></i>';
    showToast(AppState.soundEnabled ? 'الصوت مفعل' : 'الصوت معطل', 'info');
}

// ============================================
// LOADING SCREEN
// ============================================
function hideLoadingScreen() {
    setTimeout(() => {
        DOM.loadingScreen.classList.add('hidden');
    }, 2200);
}

// ============================================
// LOCAL STORAGE
// ============================================
function saveProgress() {
    if (!AppState.examStarted || AppState.examFinished) return;
    const data = {
        studentName: AppState.studentName,
        universityName: AppState.universityName,
        currentQuestion: AppState.currentQuestion,
        answers: AppState.answers,
        timeRemaining: AppState.timeRemaining,
        startTime: AppState.startTime,
        examStarted: AppState.examStarted
    };
    localStorage.setItem('frenchExamProgress', JSON.stringify(data));
}

function loadProgress() {
    const saved = localStorage.getItem('frenchExamProgress');
    if (!saved) return false;

    try {
        const data = JSON.parse(saved);
        if (data.examStarted && !data.examFinished) {
            AppState.studentName = data.studentName || '';
            AppState.universityName = data.universityName || '';
            AppState.currentQuestion = data.currentQuestion || 0;
            AppState.answers = data.answers || {};
            AppState.timeRemaining = data.timeRemaining || 3600;
            AppState.startTime = data.startTime || Date.now();
            AppState.examStarted = true;

            DOM.studentNameInput.value = AppState.studentName;
            DOM.universityNameInput.value = AppState.universityName;

            return true;
        }
    } catch (e) {
        localStorage.removeItem('frenchExamProgress');
    }
    return false;
}

function clearProgress() {
    localStorage.removeItem('frenchExamProgress');
}

// ============================================
// HOME PAGE
// ============================================
function initHomePage() {
    // Check for saved progress
    if (loadProgress()) {
        showToast('لديك امتحان سابق غير مكتمل! اضغط "بدء الامتحان" للمتابعة', 'warning', 5000);
    }

    DOM.studentForm.addEventListener('submit', (e) => {
        e.preventDefault();
        AudioEngine.click();

        const name = DOM.studentNameInput.value.trim();
        if (!name) {
            showToast('الرجاء إدخال اسم الطالب', 'error');
            return;
        }

        AppState.studentName = name;
        AppState.universityName = DOM.universityNameInput.value.trim();

        // If resuming, just go to exam
        if (AppState.examStarted) {
            startExam();
        } else {
            // Fresh start
            AppState.currentQuestion = 0;
            AppState.answers = {};
            AppState.timeRemaining = AppState.totalTime;
            AppState.startTime = Date.now();
            AppState.examStarted = true;
            AppState.examFinished = false;
            startExam();
        }
    });
}

function startExam() {
    DOM.examStudentName.textContent = AppState.studentName;
    showPage('exam');
    renderQuestion();
    renderQuestionDots();
    startTimer();
    saveProgress();
    showToast('بدأ الامتحان! بالتوفيق', 'success');
}

// ============================================
// EXAM LOGIC
// ============================================
function renderQuestion() {
    const q = QUESTIONS[AppState.currentQuestion];
    const total = QUESTIONS.length;

    // Update counters
    DOM.qNum.textContent = String(q.id).padStart(2, '0');
    DOM.questionText.textContent = q.question;
    DOM.questionCounter.textContent = `سؤال ${q.id} من ${total}`;

    const progress = ((AppState.currentQuestion + 1) / total) * 100;
    DOM.progressPercentage.textContent = `${Math.round(progress)}%`;
    DOM.progressBarFill.style.width = `${progress}%`;

    // Render options
    DOM.optionsContainer.innerHTML = '';
    const labels = ['a', 'b', 'c', 'd'];

    q.options.forEach((opt, idx) => {
        const optionEl = document.createElement('div');
        optionEl.className = 'option-item';
        const isSelected = AppState.answers[q.id] === opt;
        if (isSelected) optionEl.classList.add('selected');

        optionEl.innerHTML = `
            <div class="option-radio"></div>
            <span class="option-text">(${labels[idx]}) ${opt}</span>
        `;

        optionEl.addEventListener('click', () => selectAnswer(q.id, opt));
        DOM.optionsContainer.appendChild(optionEl);
    });

    // Update nav buttons
    DOM.btnPrev.disabled = AppState.currentQuestion === 0;
    DOM.btnNext.textContent = AppState.currentQuestion === total - 1 ? 'النتيجة' : 'التالي';
    DOM.btnNext.innerHTML = AppState.currentQuestion === total - 1 
        ? '<span>النتيجة</span><i class="fas fa-flag-checkered"></i>'
        : '<span>التالي</span><i class="fas fa-arrow-left"></i>';

    // Update dots
    updateQuestionDots();

    // Animation
    DOM.questionCard.style.animation = 'none';
    requestAnimationFrame(() => {
        DOM.questionCard.style.animation = 'fade-up 0.4s ease-out';
    });
}

function selectAnswer(questionId, answer) {
    AppState.answers[questionId] = answer;
    AudioEngine.click();
    renderQuestion();
    saveProgress();
    updateQuestionDots();
}

function renderQuestionDots() {
    DOM.questionDots.innerHTML = '';
    QUESTIONS.forEach((q, idx) => {
        const dot = document.createElement('div');
        dot.className = 'q-dot';
        dot.title = `سؤال ${q.id}`;
        dot.addEventListener('click', () => {
            AppState.currentQuestion = idx;
            AudioEngine.click();
            renderQuestion();
            saveProgress();
        });
        DOM.questionDots.appendChild(dot);
    });
    updateQuestionDots();
}

function updateQuestionDots() {
    const dots = DOM.questionDots.querySelectorAll('.q-dot');
    dots.forEach((dot, idx) => {
        const q = QUESTIONS[idx];
        dot.classList.remove('active', 'answered');
        if (idx === AppState.currentQuestion) dot.classList.add('active');
        if (AppState.answers[q.id]) dot.classList.add('answered');
    });
}

function goToPrev() {
    if (AppState.currentQuestion > 0) {
        AppState.currentQuestion--;
        AudioEngine.click();
        renderQuestion();
        saveProgress();
    }
}

function goToNext() {
    const total = QUESTIONS.length;
    if (AppState.currentQuestion < total - 1) {
        AppState.currentQuestion++;
        AudioEngine.click();
        renderQuestion();
        saveProgress();
    } else {
        // Last question - show finish modal
        showFinishModal();
    }
}

// ============================================
// TIMER
// ============================================
function startTimer() {
    if (AppState.timerInterval) clearInterval(AppState.timerInterval);
    updateTimerDisplay();

    AppState.timerInterval = setInterval(() => {
        AppState.timeRemaining--;
        updateTimerDisplay();
        saveProgress();

        if (AppState.timeRemaining <= 0) {
            clearInterval(AppState.timerInterval);
            AppState.timeRemaining = 0;
            showTimeUpModal();
        } else if (AppState.timeRemaining <= 300) { // 5 minutes
            DOM.timerContainer.classList.add('danger');
            DOM.timerContainer.classList.remove('warning');
            if (AppState.timeRemaining % 60 === 0) AudioEngine.warning();
        } else if (AppState.timeRemaining <= 600) { // 10 minutes
            DOM.timerContainer.classList.add('warning');
            if (AppState.timeRemaining % 120 === 0) AudioEngine.warning();
        }
    }, 1000);
}

function updateTimerDisplay() {
    const minutes = Math.floor(AppState.timeRemaining / 60);
    const seconds = AppState.timeRemaining % 60;
    DOM.timerDisplay.textContent = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;

    const progress = (AppState.timeRemaining / AppState.totalTime) * 100;
    DOM.timerProgressBar.style.width = `${progress}%`;
}

function stopTimer() {
    if (AppState.timerInterval) {
        clearInterval(AppState.timerInterval);
        AppState.timerInterval = null;
    }
}

// ============================================
// MODALS
// ============================================
function showFinishModal() {
    const unanswered = QUESTIONS.filter(q => !AppState.answers[q.id]).length;
    DOM.modalUnanswered.innerHTML = unanswered > 0 
        ? `لديك <strong>${unanswered}</strong> ${unanswered === 1 ? 'سؤال' : 'أسئلة'} لم تجب عليها.`
        : 'لقد أجبت على جميع الأسئلة!';
    DOM.modalFinish.classList.remove('hidden');
}

function hideFinishModal() {
    DOM.modalFinish.classList.add('hidden');
}

function showTimeUpModal() {
    DOM.modalTimeup.classList.remove('hidden');
    AudioEngine.error();
}

function hideTimeUpModal() {
    DOM.modalTimeup.classList.add('hidden');
    finishExam();
}

// ============================================
// FINISH EXAM
// ============================================
function finishExam() {
    stopTimer();
    AppState.examFinished = true;
    clearProgress();
    AudioEngine.finish();

    const results = calculateResults();
    showResults(results);

    if (results.percentage >= 80) {
        setTimeout(() => {
            launchConfetti();
            AudioEngine.success();
        }, 500);
    }
}

function calculateResults() {
    let correct = 0;
    let wrong = 0;
    const details = [];

    QUESTIONS.forEach(q => {
        const studentAnswer = AppState.answers[q.id];
        const isCorrect = studentAnswer === q.correctAnswer;

        if (isCorrect) correct++;
        else if (studentAnswer) wrong++;

        details.push({
            question: q,
            studentAnswer: studentAnswer || 'لم يتم الإجابة',
            isCorrect,
            isAnswered: !!studentAnswer
        });
    });

    const unanswered = QUESTIONS.length - correct - wrong;
    const score = Math.round((correct / QUESTIONS.length) * 100);
    const timeTaken = AppState.totalTime - AppState.timeRemaining;

    // Determine grade
    let grade, gradeClass, rank;
    if (score >= 95) { grade = 'Legendary'; gradeClass = 'legendary'; rank = 'الممتاز'; }
    else if (score >= 90) { grade = 'Excellent'; gradeClass = 'excellent'; rank = 'الأفضل'; }
    else if (score >= 80) { grade = 'Very Good'; gradeClass = 'very-good'; rank = 'الجيد جداً'; }
    else if (score >= 70) { grade = 'Good'; gradeClass = 'good'; rank = 'الجيد'; }
    else if (score >= 60) { grade = 'Pass'; gradeClass = 'pass'; rank = 'الناجح'; }
    else { grade = 'Failed'; gradeClass = 'fail'; rank = 'راسب'; }

    return {
        correct,
        wrong,
        unanswered,
        score,
        percentage: score,
        timeTaken,
        grade,
        gradeClass,
        rank,
        details
    };
}

// ============================================
// RESULTS PAGE
// ============================================
function showResults(results) {
    showPage('results');

    // Header
    const isSuccess = results.percentage >= 60;
    DOM.resultIcon.className = `result-icon ${isSuccess ? 'success' : 'fail'}`;
    DOM.resultIcon.innerHTML = isSuccess ? '<i class="fas fa-trophy"></i>' : '<i class="fas fa-times-circle"></i>';
    DOM.resultTitle.textContent = isSuccess ? 'تهانينا!' : 'حظ أوفر!';
    DOM.resultMessage.textContent = isSuccess 
        ? `أحسنت يا ${AppState.studentName}! لقد اجتزت الامتحان بنجاح.`
        : `لا تيأس يا ${AppState.studentName}! حاول مرة أخرى.`;

    // Score circle
    const circumference = 2 * Math.PI * 54; // r=54
    const offset = circumference - (results.percentage / 100) * circumference;

    // Create SVG gradient definition
    let svgDef = DOM.scoreCircleProgress.parentElement.querySelector('defs');
    if (!svgDef) {
        svgDef = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
        svgDef.innerHTML = `
            <linearGradient id="scoreGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" style="stop-color:#6366f1"/>
                <stop offset="100%" style="stop-color:#8b5cf6"/>
            </linearGradient>
        `;
        DOM.scoreCircleProgress.parentElement.insertBefore(svgDef, DOM.scoreCircleProgress);
    }

    setTimeout(() => {
        DOM.scoreCircleProgress.style.strokeDashoffset = offset;
    }, 300);

    // Animate percentage
    animateValue(DOM.scorePercentage, 0, results.percentage, 1500, '%');

    // Grade badge
    DOM.gradeBadge.className = `grade-badge ${results.gradeClass}`;
    DOM.gradeText.textContent = results.grade;

    // Stats
    DOM.statCorrect.textContent = results.correct;
    DOM.statWrong.textContent = results.wrong;
    DOM.statTime.textContent = formatTime(results.timeTaken);
    DOM.statScore.textContent = results.score;

    // Difficulty (simple split: first 12 easy, rest hard)
    const easyQuestions = QUESTIONS.slice(0, 12);
    const hardQuestions = QUESTIONS.slice(12);

    const easyCorrect = easyQuestions.filter(q => AppState.answers[q.id] === q.correctAnswer).length;
    const hardCorrect = hardQuestions.filter(q => AppState.answers[q.id] === q.correctAnswer).length;

    const easyPct = Math.round((easyCorrect / easyQuestions.length) * 100);
    const hardPct = Math.round((hardCorrect / hardQuestions.length) * 100);

    DOM.diffEasy.style.width = `${easyPct}%`;
    DOM.diffEasyVal.textContent = `${easyCorrect}/${easyQuestions.length}`;
    DOM.diffHard.style.width = `${hardPct}%`;
    DOM.diffHardVal.textContent = `${hardCorrect}/${hardQuestions.length}`;

    // Rank
    DOM.rankValue.textContent = results.rank;

    // Certificate button
    if (results.percentage >= 80) {
        DOM.btnCertificate.classList.remove('hidden');
    } else {
        DOM.btnCertificate.classList.add('hidden');
    }

    // Store results for review
    AppState.lastResults = results;
}

function animateValue(element, start, end, duration, suffix = '') {
    const startTime = performance.now();

    function update(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const easeProgress = 1 - Math.pow(1 - progress, 3); // ease-out cubic
        const current = Math.round(start + (end - start) * easeProgress);
        element.textContent = current + suffix;

        if (progress < 1) {
            requestAnimationFrame(update);
        }
    }

    requestAnimationFrame(update);
}

function formatTime(seconds) {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}د ${s}ث`;
}

// ============================================
// REVIEW PAGE
// ============================================
function showReview(filter = 'all') {
    AppState.reviewFilter = filter;
    const results = AppState.lastResults;

    // Update filter UI
    DOM.reviewFilter.querySelectorAll('.filter-badge').forEach(badge => {
        badge.classList.toggle('active', badge.dataset.filter === filter);
    });

    // Update title
    const titles = {
        all: 'مراجعة جميع الأسئلة',
        wrong: 'مراجعة الأخطاء',
        correct: 'مراجعة الإجابات الصحيحة'
    };
    DOM.reviewTitleText.textContent = titles[filter];

    // Filter questions
    let filtered = results.details;
    if (filter === 'wrong') {
        filtered = results.details.filter(d => !d.isCorrect && d.isAnswered);
    } else if (filter === 'correct') {
        filtered = results.details.filter(d => d.isCorrect);
    }

    // Render
    DOM.reviewList.innerHTML = '';

    if (filtered.length === 0) {
        DOM.reviewList.innerHTML = `
            <div class="glass-card" style="text-align:center; padding: 3rem;">
                <i class="fas fa-check-circle" style="font-size: 3rem; color: var(--success); margin-bottom: 1rem;"></i>
                <h3>لا توجد أسئلة هنا</h3>
                <p style="color: var(--text-secondary);">لا توجد أسئلة تطابق هذا الفلتر</p>
            </div>
        `;
        showPage('review');
        return;
    }

    filtered.forEach(d => {
        const item = document.createElement('div');
        item.className = `review-item ${d.isCorrect ? 'correct-item' : 'wrong-item'}`;

        const statusIcon = d.isCorrect ? '<i class="fas fa-check-circle" style="color: var(--success);"></i>' : '<i class="fas fa-times-circle" style="color: var(--danger);"></i>';
        const statusClass = d.isCorrect ? 'correct' : 'wrong';
        const statusText = d.isCorrect ? 'صحيحة' : 'خاطئة';

        const studentAnsClass = d.isCorrect ? 'correct-ans' : (d.isAnswered ? 'wrong-ans' : '');

        item.innerHTML = `
            <div class="review-item-header">
                <span class="review-item-num ${statusClass}">
                    <i class="fas ${d.isCorrect ? 'fa-check' : 'fa-times'}"></i>
                    سؤال ${d.question.id}
                </span>
                <span class="review-item-status">${statusIcon}</span>
            </div>
            <div class="review-question-text">${d.question.question}</div>
            <div class="review-answers">
                <div class="review-answer-box student ${studentAnsClass}">
                    <span class="review-answer-label">إجابتك:</span>
                    ${d.studentAnswer}
                </div>
                <div class="review-answer-box correct">
                    <span class="review-answer-label">الإجابة الصحيحة:</span>
                    ${d.question.correctAnswer}
                </div>
            </div>
            <div class="review-explanation">
                <div class="review-explanation-label">
                    <i class="fas fa-lightbulb"></i>
                    الشرح
                </div>
                <div class="review-explanation-text">${d.question.explanation}</div>
            </div>
        `;

        DOM.reviewList.appendChild(item);
    });

    showPage('review');
}

// ============================================
// CERTIFICATE GENERATION
// ============================================
function generateCertificate() {
    const canvas = DOM.certificateCanvas;
    const ctx = canvas.getContext('2d');
    const results = AppState.lastResults;

    // Background
    const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
    gradient.addColorStop(0, '#1e1b4b');
    gradient.addColorStop(0.5, '#312e81');
    gradient.addColorStop(1, '#1e1b4b');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Decorative border
    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 8;
    ctx.strokeRect(30, 30, canvas.width - 60, canvas.height - 60);

    ctx.strokeStyle = '#6366f1';
    ctx.lineWidth = 3;
    ctx.strokeRect(45, 45, canvas.width - 90, canvas.height - 90);

    // Corner decorations
    const drawCorner = (x, y, rot) => {
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(rot);
        ctx.fillStyle = '#fbbf24';
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(30, 0);
        ctx.lineTo(0, 30);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
    };
    drawCorner(30, 30, 0);
    drawCorner(canvas.width - 30, 30, Math.PI / 2);
    drawCorner(canvas.width - 30, canvas.height - 30, Math.PI);
    drawCorner(30, canvas.height - 30, -Math.PI / 2);

    // Title
    ctx.fillStyle = '#fbbf24';
    ctx.font = 'bold 48px "Cairo", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('شهادة إتمام الامتحان', canvas.width / 2, 130);

    // Subtitle
    ctx.fillStyle = '#a5b4fc';
    ctx.font = '24px "Poppins", sans-serif';
    ctx.fillText('Certificate of Completion', canvas.width / 2, 170);

    // Line
    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(200, 190);
    ctx.lineTo(canvas.width - 200, 190);
    ctx.stroke();

    // Student name
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 36px "Cairo", sans-serif';
    ctx.fillText('تُمنح هذه الشهادة إلى', canvas.width / 2, 250);

    ctx.fillStyle = '#fbbf24';
    ctx.font = 'bold 52px "Cairo", sans-serif';
    ctx.fillText(AppState.studentName, canvas.width / 2, 320);

    // Details
    ctx.fillStyle = '#c7d2fe';
    ctx.font = '22px "Cairo", sans-serif';
    ctx.fillText(`لاجتيازه امتحان اللغة الفرنسية بنجاح بدرجة`, canvas.width / 2, 380);

    ctx.fillStyle = '#fbbf24';
    ctx.font = 'bold 64px "Poppins", sans-serif';
    ctx.fillText(`${results.percentage}%`, canvas.width / 2, 460);

    ctx.fillStyle = '#a5b4fc';
    ctx.font = '28px "Cairo", sans-serif';
    ctx.fillText(`التقدير: ${results.grade}`, canvas.width / 2, 510);

    // Date
    const date = new Date().toLocaleDateString('ar-EG', { year: 'numeric', month: 'long', day: 'numeric' });
    ctx.fillStyle = '#94a3b8';
    ctx.font = '18px "Cairo", sans-serif';
    ctx.fillText(`تاريخ الإصدار: ${date}`, canvas.width / 2, 580);

    // Logo area
    ctx.fillStyle = '#6366f1';
    ctx.font = 'bold 20px "Poppins", sans-serif';
    ctx.fillText('French Interactive Exam Platform', canvas.width / 2, 640);

    showPage('certificate');
}

function downloadCertificate() {
    const canvas = DOM.certificateCanvas;
    const link = document.createElement('a');
    link.download = `شهادة_${AppState.studentName}_${Date.now()}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
    AudioEngine.success();
    showToast('تم تحميل الشهادة بنجاح!', 'success');
}

// ============================================
// PDF REPORT
// ============================================
function generatePDFReport() {
    const results = AppState.lastResults;

    // Fill report data
    document.getElementById('report-name').textContent = AppState.studentName;
    document.getElementById('report-uni').textContent = AppState.universityName || 'غير محدد';
    document.getElementById('report-date').textContent = new Date().toLocaleDateString('ar-EG');
    document.getElementById('report-score').textContent = results.score;
    document.getElementById('report-percent').textContent = results.percentage + '%';
    document.getElementById('report-grade').textContent = results.grade;

    const tbody = document.getElementById('report-tbody');
    tbody.innerHTML = '';

    results.details.forEach((d, idx) => {
        const row = document.createElement('tr');
        const statusClass = d.isCorrect ? 'status-correct' : (d.isAnswered ? 'status-wrong' : 'status-unanswered');
        const statusText = d.isCorrect ? 'صحيحة' : (d.isAnswered ? 'خاطئة' : 'لم يتم الإجابة');

        row.innerHTML = `
            <td>${idx + 1}</td>
            <td dir="ltr">${d.question.question}</td>
            <td>${d.studentAnswer}</td>
            <td>${d.question.correctAnswer}</td>
            <td class="${statusClass}">${statusText}</td>
            <td>${d.question.explanation}</td>
        `;
        tbody.appendChild(row);
    });

    // Show printable report and print
    DOM.printableReport.classList.remove('hidden');

    setTimeout(() => {
        window.print();
        DOM.printableReport.classList.add('hidden');
    }, 500);

    AudioEngine.click();
    showToast('جاري إعداد التقرير...', 'info');
}

// ============================================
// CONFETTI EFFECT
// ============================================
function launchConfetti() {
    const canvas = DOM.confettiCanvas;
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles = [];
    const colors = ['#6366f1', '#8b5cf6', '#06b6d4', '#10b981', '#f59e0b', '#fbbf24', '#ef4444', '#ec4899'];

    for (let i = 0; i < 200; i++) {
        particles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height - canvas.height,
            size: Math.random() * 8 + 4,
            color: colors[Math.floor(Math.random() * colors.length)],
            speedY: Math.random() * 3 + 2,
            speedX: Math.random() * 2 - 1,
            rotation: Math.random() * 360,
            rotationSpeed: Math.random() * 4 - 2
        });
    }

    let animationId;
    let frameCount = 0;

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        frameCount++;

        particles.forEach(p => {
            p.y += p.speedY;
            p.x += p.speedX;
            p.rotation += p.rotationSpeed;

            ctx.save();
            ctx.translate(p.x, p.y);
            ctx.rotate((p.rotation * Math.PI) / 180);
            ctx.fillStyle = p.color;
            ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
            ctx.restore();

            if (p.y > canvas.height + 20) {
                p.y = -20;
                p.x = Math.random() * canvas.width;
            }
        });

        if (frameCount < 300) {
            animationId = requestAnimationFrame(animate);
        } else {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
        }
    }

    animate();

    // Stop after 5 seconds
    setTimeout(() => {
        cancelAnimationFrame(animationId);
        ctx.clearRect(0, 0, canvas.width, canvas.height);
    }, 5000);
}

// ============================================
// RETRY EXAM
// ============================================
function retryExam() {
    // Reset state
    AppState.currentQuestion = 0;
    AppState.answers = {};
    AppState.timeRemaining = AppState.totalTime;
    AppState.examStarted = false;
    AppState.examFinished = false;
    AppState.startTime = null;
    AppState.timerInterval = null;
    AppState.lastResults = null;

    clearProgress();

    // Reset UI
    DOM.timerContainer.classList.remove('warning', 'danger');
    DOM.scoreCircleProgress.style.strokeDashoffset = 339.292;

    // Go home
    showPage('home');
    AudioEngine.click();
    showToast('يمكنك الآن إعادة الامتحان', 'info');
}

// ============================================
// EVENT LISTENERS
// ============================================
function initEventListeners() {
    // Theme toggle
    DOM.themeToggle.addEventListener('click', toggleTheme);

    // Sound toggle
    DOM.soundToggle.addEventListener('click', toggleSound);

    // Exam navigation
    DOM.btnPrev.addEventListener('click', goToPrev);
    DOM.btnNext.addEventListener('click', goToNext);
    DOM.btnFinish.addEventListener('click', showFinishModal);

    // Modals
    DOM.modalCancel.addEventListener('click', () => {
        AudioEngine.click();
        hideFinishModal();
    });
    DOM.modalConfirm.addEventListener('click', () => {
        AudioEngine.click();
        hideFinishModal();
        finishExam();
    });
    DOM.modalTimeupOk.addEventListener('click', () => {
        AudioEngine.click();
        hideTimeUpModal();
    });

    // Results actions
    DOM.btnReviewAll.addEventListener('click', () => {
        AudioEngine.click();
        showReview('all');
    });
    DOM.btnReviewWrong.addEventListener('click', () => {
        AudioEngine.click();
        showReview('wrong');
    });
    DOM.btnDownloadPdf.addEventListener('click', () => {
        AudioEngine.click();
        generatePDFReport();
    });
    DOM.btnCertificate.addEventListener('click', () => {
        AudioEngine.click();
        generateCertificate();
    });
    DOM.btnRetry.addEventListener('click', () => {
        AudioEngine.click();
        retryExam();
    });

    // Review page
    DOM.btnBackResults.addEventListener('click', () => {
        AudioEngine.click();
        showPage('results');
    });

    DOM.reviewFilter.querySelectorAll('.filter-badge').forEach(badge => {
        badge.addEventListener('click', () => {
            AudioEngine.click();
            showReview(badge.dataset.filter);
        });
    });

    // Certificate page
    DOM.btnDownloadCert.addEventListener('click', downloadCertificate);
    DOM.btnBackCert.addEventListener('click', () => {
        AudioEngine.click();
        showPage('results');
    });

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (AppState.currentPage !== 'exam' || AppState.examFinished) return;

        if (e.key === 'ArrowRight') goToNext();
        if (e.key === 'ArrowLeft') goToPrev();
        if (e.key >= '1' && e.key <= '4') {
            const idx = parseInt(e.key) - 1;
            const q = QUESTIONS[AppState.currentQuestion];
            if (q.options[idx]) {
                selectAnswer(q.id, q.options[idx]);
            }
        }
    });

    // Window resize for confetti
    window.addEventListener('resize', () => {
        DOM.confettiCanvas.width = window.innerWidth;
        DOM.confettiCanvas.height = window.innerHeight;
    });

    // Before unload - save progress
    window.addEventListener('beforeunload', () => {
        if (AppState.examStarted && !AppState.examFinished) {
            saveProgress();
        }
    });

    // Visibility change - save progress
    document.addEventListener('visibilitychange', () => {
        if (document.hidden && AppState.examStarted && !AppState.examFinished) {
            saveProgress();
        }
    });
}

// ============================================
// INITIALIZATION
// ============================================
function init() {
    cacheDOM();
    initTheme();
    initHomePage();
    initEventListeners();
    hideLoadingScreen();

    console.log('%c French Interactive Exam ', 'background: linear-gradient(135deg, #6366f1, #8b5cf6); color: white; font-size: 20px; padding: 10px 20px; border-radius: 10px;');
    console.log('%c Ready for excellence! ', 'color: #6366f1; font-size: 14px;');
}

// Start app when DOM is ready
document.addEventListener('DOMContentLoaded', init);
