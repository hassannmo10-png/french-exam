/**
 * French Exam Questions - 25 MCQ Questions
 * Source: Egyptian Universities Supplementary Exams
 * Subject: French Language
 * Total Marks: 100
 * Duration: 60 Minutes
 */

const EXAM_DATA = {
    title: "French Interactive Exam",
    subtitle: "الامتحانات التكميلية في الجامعات المصرية",
    totalQuestions: 25,
    durationMinutes: 60,
    fullMarks: 100
};

const QUESTIONS = [
    {
        id: 1,
        question: "Ne regardez pas (....), réponses",
        options: ["les", "la", "le", "une"],
        correctAnswer: "les",
        explanation: "الإجابة الصحيحة هي 'les' لأن كلمة 'réponses' جمع مؤنث، وتحتاج إلى أداة التعريف الجمع 'les'."
    },
    {
        id: 2,
        question: "Ce sont (...) clés",
        options: ["nos", "votre", "mon", "ma"],
        correctAnswer: "nos",
        explanation: "الإجابة الصحيحة هي 'nos' لأن كلمة 'clés' جمع، و'nos' هي الضمير المتصل للجمع (نحن) ويتناسب مع الجمع."
    },
    {
        id: 3,
        question: "Hier, elles (...) arrivées",
        options: ["est", "suis", "es", "sont"],
        correctAnswer: "sont",
        explanation: "الإجابة الصحيحة هي 'sont' لأن الفعل 'arriver' من أفعال الحركة التي تُبنى مع الفعل 'être' في الماضي المركب، و'elles' جمع مؤنث فيحتاج إلى 'sont'."
    },
    {
        id: 4,
        question: "Tu (....) m'attendre ici",
        options: ["devons", "devez", "doivent", "dois"],
        correctAnswer: "dois",
        explanation: "الإجابة الصحيحة هي 'dois' لأنها تصريف الفعل 'devoir' مع الضمير 'tu' في المضارع."
    },
    {
        id: 5,
        question: "Ce vélo est à nous. C'est (....) vélo",
        options: ["ton", "vos", "mon", "notre"],
        correctAnswer: "notre",
        explanation: "الإجابة الصحيحة هي 'notre' لأن الجملة الأولى تقول 'هذا الدراجة لنا'، إذن نحتاج إلى ضمير الملكية 'notre' (دراجتنا)."
    },
    {
        id: 6,
        question: "Les enfants arrivent (...) ? À 8 h",
        options: ["où", "quand", "pourquoi", "Comment"],
        correctAnswer: "quand",
        explanation: "الإجابة الصحيحة هي 'quand' (متى) لأن الإجابة تحدد الزمن 'À 8 h' (في الساعة الثامنة)."
    },
    {
        id: 7,
        question: "C'est la trousse de Jules. C'est (....) trousse",
        options: ["son", "sa", "ses", "leur"],
        correctAnswer: "sa",
        explanation: "الإجابة الصحيحة هي 'sa' لأن 'trousse' مؤنث مفرد، و'sa' هي ضمير الملكية للمفرد المؤنث."
    },
    {
        id: 8,
        question: "On mange (....) pâtes",
        options: ["de la", "du", "des", "un"],
        correctAnswer: "des",
        explanation: "الإجابة الصحيحة هي 'des' لأن 'pâtes' جمع مؤنث، ونستخدم 'des' مع الجمع في اللغة الفرنسية."
    },
    {
        id: 9,
        question: "Les élèves répondent (...) professeur.",
        options: ["à la", "le", "aux", "au"],
        correctAnswer: "au",
        explanation: "الإجابة الصحيحة هي 'au' لأن الفعل 'répondre' يحتاج إلى حرف الجر 'à'، وعند وجود 'le' تصبح 'au' (à + le = au)."
    },
    {
        id: 10,
        question: "Hier, j'ai (...) du ski",
        options: ["fais", "fait", "mangé", "faite"],
        correctAnswer: "fait",
        explanation: "الإجابة الصحيحة هي 'fait' لأنها المشاركة الماضية للفعل 'faire' في الماضي المركب مع الفعل 'avoir'. 'Faire du ski' تعني 'التزلج'."
    },
    {
        id: 11,
        question: "Il (...) mangé au restaurant",
        options: ["avons", "ont", "ai", "a"],
        correctAnswer: "a",
        explanation: "الإجابة الصحيحة هي 'a' لأنها تصريف الفعل 'avoir' مع الضمير 'il' في الماضي المركب."
    },
    {
        id: 12,
        question: "Je vais à (...) université",
        options: ["aux", "au", "l'", "un"],
        correctAnswer: "l'",
        explanation: "الإجابة الصحيحة هي 'l'' لأن كلمة 'université' تبدأ بحرف علة (vowel) وهي مؤنث، فنستخدم 'l'' بدلاً من 'la'."
    },
    {
        id: 13,
        question: "Je vais aller (...) supermarché",
        options: ["à la", "au", "aux", "le"],
        correctAnswer: "au",
        explanation: "الإجابة الصحيحة هي 'au' لأن 'supermarché' مذكر مفرد، ونقول 'aller au' (à + le = au)."
    },
    {
        id: 14,
        question: "Lucas et Mathieu (...) chanter",
        options: ["sait", "savons", "savent", "sais"],
        correctAnswer: "savent",
        explanation: "الإجابة الصحيحة هي 'savent' لأن 'Lucas et Mathieu' فاعل جمع (هم)، وتصريف الفعل 'savoir' مع 'ils' هو 'savent'."
    },
    {
        id: 15,
        question: "Je vais à (...) plage",
        options: ["les", "un", "le", "la"],
        correctAnswer: "la",
        explanation: "الإجابة الصحيحة هي 'la' لأن 'plage' (الشاطئ) اسم مؤنث مفرد، ونستخدم 'la' مع المؤنث المفرد."
    },
    {
        id: 16,
        question: "Nous (...) monter à cheval",
        options: ["sait", "savons", "savez", "sais"],
        correctAnswer: "savons",
        explanation: "الإجابة الصحيحة هي 'savons' لأنها تصريف الفعل 'savoir' مع الضمير 'nous' في المضارع. 'Savoir monter à cheval' تعني 'يعرف ركوب الخيل'."
    },
    {
        id: 17,
        question: "Je veux (...) pommes",
        options: ["une", "un", "des", "la"],
        correctAnswer: "des",
        explanation: "الإجابة الصحيحة هي 'des' لأن 'pommes' (تفاح) جمع، ونستخدم 'des' كأداة تعريف للجمع."
    },
    {
        id: 18,
        question: "Ce sont (...) livres",
        options: ["mon", "nos", "ton", "son"],
        correctAnswer: "nos",
        explanation: "الإجابة الصحيحة هي 'nos' لأن 'livres' جمع، و'nos' هي ضمير الملكية للجمع (كتبنا)."
    },
    {
        id: 19,
        question: "J'ai vu (...) lapins",
        options: ["une", "un", "des", "le"],
        correctAnswer: "des",
        explanation: "الإجابة الصحيحة هي 'des' لأن 'lapins' (أرانب) جمع، ونستخدم 'des' مع الجمع."
    },
    {
        id: 20,
        question: "Il prend (...) ballon",
        options: ["son", "sa", "ses", "leur"],
        correctAnswer: "son",
        explanation: "الإجابة الصحيحة هي 'son' لأن 'ballon' (كرة) مذكر مفرد، و'son' هو ضمير الملكية للمذكر المفرد."
    },
    {
        id: 21,
        question: "Tu as mal (...) tête",
        options: ["au", "à la", "aux", "les"],
        correctAnswer: "à la",
        explanation: "الإجابة الصحيحة هي 'à la' لأن التعبير 'avoir mal à la tête' يعني 'أشعر بألم في الرأس'، و'tête' مؤنث فنستخدم 'à la'."
    },
    {
        id: 22,
        question: "Vous voulez (...) frites",
        options: ["une", "la", "un", "des"],
        correctAnswer: "des",
        explanation: "الإجابة الصحيحة هي 'des' لأن 'frites' (بطاطس مقلية) جمع، ونستخدم 'des' مع الجمع."
    },
    {
        id: 23,
        question: "Il veut manger (...) glaces",
        options: ["une", "des", "un", "la"],
        correctAnswer: "des",
        explanation: "الإجابة الصحيحة هي 'des' لأن 'glaces' (آيس كريم) هنا جمع، ونستخدم 'des' مع الجمع."
    },
    {
        id: 24,
        question: "Je (...) du sport",
        options: ["fais", "faisons", "suis", "sommes"],
        correctAnswer: "fais",
        explanation: "الإجابة الصحيحة هي 'fais' لأن التعبير 'faire du sport' يعني 'ممارسة الرياضة'، وتصريف 'faire' مع 'je' هو 'fais'."
    },
    {
        id: 25,
        question: "Je (...) Mona",
        options: ["t'appelles", "nous appelons", "s'appelle", "m'appelle"],
        correctAnswer: "m'appelle",
        explanation: "الإجابة الصحيحة هي 'm'appelle' لأن الفعل 's'appeler' (يتسمى) مع الضمير 'je' يصبح 'je m'appelle' (اسمي)."
    }
];

// Export for module usage
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { EXAM_DATA, QUESTIONS };
}
