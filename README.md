[README.md](https://github.com/user-attachments/files/30361998/README.md)
# French Interactive Exam Platform

## منصة الامتحان التفاعلي للغة الفرنسية

A premium, fully interactive French language exam platform built with pure HTML5, CSS3, and JavaScript ES6+.

---

## ✨ Features

### 🎨 Design
- **Glassmorphism** UI with backdrop blur effects
- **Gradient backgrounds** with animated floating shapes
- **Smooth animations** and page transitions
- **Dark Mode / Light Mode** toggle with localStorage persistence
- **Responsive Design** - Mobile First, Tablet, Desktop
- **Premium Typography** using Google Fonts (Cairo + Poppins)
- **Font Awesome** icons throughout
- **Hover effects** and ripple animations
- **Loading screen** with animated progress bar

### 📝 Exam Features
- **25 MCQ Questions** from Egyptian University Supplementary Exams
- **60-minute countdown timer** with visual progress bar
- **One question per screen** with smooth transitions
- **Radio button options** with custom styling
- **Previous / Next navigation** with keyboard support (Arrow keys, 1-4)
- **Question dots** for quick navigation
- **Progress bar** showing exam completion
- **No answers shown during the exam**

### 💾 Progress Saving
- **LocalStorage** auto-save on every answer
- Resume exam after page refresh or browser close
- Auto-clear on exam completion

### 📊 Results & Analytics
- **Professional results page** with animated score circle
- **Grade classification**: Legendary (95-100%), Excellent (90-94%), Very Good (80-89%), Good (70-79%), Pass (60-69%), Failed (<60%)
- **Detailed statistics**: Correct/Wrong answers, Time taken, Score out of 100
- **Question difficulty analysis**: Easy vs Hard question breakdown
- **Rank display**

### 🔍 Review System
- **Review all questions** with correct answers and explanations
- **Review wrong answers only** filter
- **Arabic explanations** for every question
- **Visual indicators** for correct/wrong answers

### 🏆 Certificate
- **Auto-generated certificate** for scores ≥ 80%
- **Canvas-based** professional design
- **Download as PNG** with student name and score

### 📄 PDF Report
- **Printable report** with full exam breakdown
- **Student info, score, grade, date**
- **Table with all questions**: Your answer, Correct answer, Status, Arabic explanation

### 🎵 Audio & Effects
- **Sound effects** using Web Audio API (click, success, error, finish, tick, warning)
- **Sound toggle** button
- **Confetti animation** on successful completion (≥ 80%)
- **Toast notifications** for user feedback

### 🌙 Additional Features
- **Theme toggle** (Dark/Light) with persistence
- **Keyboard shortcuts** during exam
- **Beforeunload protection** to save progress
- **Visibility API** integration for auto-save

---

## 📁 Project Structure

```
French-Exam/
├── index.html          # Main HTML file
├── style.css           # Complete stylesheet
├── script.js           # Application logic
├── questions.js        # 25 exam questions with Arabic explanations
├── assets/
│   ├── images/
│   ├── icons/
│   └── sounds/
└── README.md           # This file
```

---

## 🚀 How to Run

Simply open `index.html` in any modern web browser. No server or build process required!

```bash
# Option 1: Direct open
open index.html

# Option 2: Using Python simple server
python -m http.server 8000
# Then visit http://localhost:8000

# Option 3: Using Node.js serve
npx serve .
```

---

## 📱 Browser Support

- Chrome 80+
- Firefox 75+
- Safari 13+
- Edge 80+
- Opera 67+

---

## 🎯 Exam Details

- **Subject**: French Language
- **Source**: Egyptian Universities Supplementary Exams
- **Total Questions**: 25 MCQ
- **Total Marks**: 100
- **Duration**: 60 Minutes
- **Passing Score**: 60%

---

## 🛠️ Technical Stack

| Technology | Purpose |
|------------|---------|
| HTML5 | Semantic structure |
| CSS3 | Styling, animations, glassmorphism |
| JavaScript ES6+ | Application logic |
| Web Audio API | Sound effects |
| Canvas API | Certificate generation |
| LocalStorage | Progress persistence |
| CSS Grid & Flexbox | Responsive layout |

---

## 📄 License

This project is created for educational purposes.

---

**Made with ❤️ for French language learners**
