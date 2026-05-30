var questionsData = {
    libya: [
        { question: "ما اسم أول صحيفة ليبية صدرت؟", answers: [{ text: "الفجر الجديد", correct: false }, { text: "طرابلس الغرب", correct: true }, { text: "الرائد", correct: false }, { text: "الوطن", correct: false }], explanation: "صحيفة 'طرابلس الغرب' صدرت عام 1866م في العهد العثماني." },
        { question: "في أي عام بدأ البث الإذاعي الرسمي في ليبيا؟", answers: [{ text: "1945", correct: false }, { text: "1954", correct: true }, { text: "1960", correct: false }, { text: "1951", correct: false }], explanation: "بدأ البث الإذاعي الليبي رسمياً عام 1954 من طرابلس ثم بنغازي 1955." },
        { question: "ما اسم وكالة الأنباء الليبية الرسمية؟", answers: [{ text: "ليبيا الآن", correct: false }, { text: "وال", correct: true }, { text: "أخبار ليبيا", correct: false }, { text: "ليبيا برس", correct: false }], explanation: "وكالة الأنباء الليبية (وال) تأسست عام 1964 ومقرها طرابلس." },
        { question: "ما اسم أول قناة تلفزيونية ليبية؟", answers: [{ text: "ليبيا الفضائية", correct: false }, { text: "القناة الليبية", correct: true }, { text: "تلفزيون طرابلس", correct: false }, { text: "قناة ليبيا", correct: false }], explanation: "انطلقت القناة الليبية عام 1968 من طرابلس وبنغازي معاً." },
        { question: "من هو الإعلامي الذي أطلق أول إذاعة ليبية خاصة؟", answers: [{ text: "محمود المصراتي", correct: false }, { text: "جمعة الفاخري", correct: true }, { text: "محمد القمودي", correct: false }, { text: "عبد الرزاق العرادي", correct: false }], explanation: "جمعة الفاخري أسس 'صوت ليبيا الحرة' كأول إذاعة خاصة." },
        { question: "في أي مدينة صدرت أول صحيفة أهلية ليبية؟", answers: [{ text: "طرابلس", correct: false }, { text: "بنغازي", correct: true }, { text: "مصراتة", correct: false }, { text: "الزاوية", correct: false }], explanation: "صدرت صحيفة 'اللواء' في بنغازي عام 1912م." },
        
        { question: "متى تأسست نقابة الصحفيين الليبيين؟", answers: [{ text: "1960", correct: false }, { text: "1972", correct: true }, { text: "1980", correct: false }, { text: "1955", correct: false }], explanation: "تأسست نقابة الصحفيين الليبيين رسمياً عام 1972م." },
        { question: "ما اسم أول مجلة ثقافية ليبية؟", answers: [{ text: "الثقافة العربية", correct: false }, { text: "الفصول الأربعة", correct: true }, { text: "الرائد الثقافي", correct: false }, { text: "ليبيا الثقافية", correct: false }], explanation: "مجلة 'الفصول الأربعة' من أوائل المجلات الثقافية الليبية." },
        { question: "في أي عام تأسست وكالة الأنباء الليبية (وال)؟", answers: [{ text: "1960", correct: false }, { text: "1964", correct: true }, { text: "1968", correct: false }, { text: "1970", correct: false }], explanation: "تأسست وكالة وال عام 1964م كوكالة الأنباء الرسمية." },
        { question: "ما اسم أول صحيفة ليبية بعد الاستقلال؟", answers: [{ text: "الاستقلال", correct: false }, { text: "الرائد", correct: true }, { text: "الوطن", correct: false }, { text: "ليبيا الجديدة", correct: false }], explanation: "صحيفة 'الرائد' صدرت بعد استقلال ليبيا عام 1951." },
        { question: "كم عدد الإذاعات المحلية في ليبيا حالياً تقريباً؟", answers: [{ text: "أقل من 10", correct: false }, { text: "أكثر من 20", correct: true }, { text: "5 فقط", correct: false }, { text: "15", correct: false }], explanation: "يوجد في ليبيا أكثر من 20 إذاعة محلية متنوعة." },
    
        { question: "في أي عهد صدرت صحيفة طرابلس الغرب؟", answers: [{ text: "العهد الإيطالي", correct: false }, { text: "العهد العثماني", correct: true }, { text: "العهد البريطاني", correct: false }, { text: "بعد الاستقلال", correct: false }], explanation: "صدرت في العهد العثماني عام 1866م." }
    ],
    arab: [
        { question: "ما أول صحيفة عربية على الإطلاق؟", answers: [{ text: "الأهرام", correct: false }, { text: "الوقائع المصرية", correct: true }, { text: "الحياة", correct: false }, { text: "الشرق الأوسط", correct: false }], explanation: "صدرت 'الوقائع المصرية' عام 1828م في عهد محمد علي." },
        { question: "من الإعلامي العربي الذي قابل John Kennedy؟", answers: [{ text: "غسان تويني", correct: false }, { text: "محمد حسنين هيكل", correct: true }, { text: "طلال سلمان", correct: false }, { text: "سليم اللوزي", correct: false }], explanation: "محمد حسنين هيكل قابل الرئيس Kennedy عام 1962." },
        { question: "ما أطول برنامج إذاعي عربي؟", answers: [{ text: "دنيا الهوى", correct: false }, { text: "همسة عتاب", correct: true }, { text: "طريق السلامة", correct: false }, { text: "همسة في أذنك", correct: false }], explanation: "برنامج 'همسة عتاب' استمر أكثر من 50 عاماً." },
        { question: "أول دولة عربية أسست تلفزيوناً؟", answers: [{ text: "مصر", correct: false }, { text: "العراق", correct: true }, { text: "لبنان", correct: false }, { text: "سوريا", correct: false }], explanation: "العراق أول دولة عربية تؤسس محطة تلفزيونية عام 1956." },
        { question: "من أسس صحيفة الأهرام؟", answers: [{ text: "سليم تقلا", correct: false }, { text: "بشارة تقلا", correct: true }, { text: "جرجي زيدان", correct: false }, { text: "يعقوب صروف", correct: false }], explanation: "بشارة تقلا وأخوه سليم أسسا الأهرام عام 1875." },

        { question: "من هي أول مذيعة تلفزيونية عربية؟", answers: [{ text: "سناء منصور", correct: false }, { text: "ليلى رستم", correct: true }, { text: "نادية صالح", correct: false }, { text: "سامية شرابي", correct: false }], explanation: "ليلى رستم أول مذيعة على شاشة التلفزيون المصري." },
        { question: "ما أقدم إذاعة عربية لا تزال تبث؟", answers: [{ text: "إذاعة القاهرة", correct: true }, { text: "إذاعة بغداد", correct: false }, { text: "إذاعة دمشق", correct: false }, { text: "إذاعة بيروت", correct: false }], explanation: "إذاعة القاهرة بدأت بثها عام 1934." },
    
        { question: "في أي عام تأسست جامعة الدول العربية إعلامياً؟", answers: [{ text: "1940", correct: false }, { text: "1945", correct: true }, { text: "1950", correct: false }, { text: "1935", correct: false }], explanation: "تأسست جامعة الدول العربية عام 1945 في القاهرة." },
        { question: "ما اسم أول مجلة أطفال عربية؟", answers: [{ text: "ماجد", correct: false }, { text: "سندباد", correct: true }, { text: "باسم", correct: false }, { text: "العربي الصغير", correct: false }], explanation: "مجلة 'سندباد' المصرية من أوائل مجلات الأطفال." },
        { question: "من أسس دار الهلال المصرية؟", answers: [{ text: "جرجي زيدان", correct: true }, { text: "يعقوب صروف", correct: false }, { text: "فارس نمر", correct: false }, { text: "شاهين مكاريوس", correct: false }], explanation: "جرجي زيدان أسس دار الهلال عام 1892." },
        { question: "ما اسم إذاعة BBC العربية عند تأسيسها؟", answers: [{ text: "بي بي سي عربي", correct: false }, { text: "القسم العربي", correct: true }, { text: "راديو لندن", correct: false }, { text: "إذاعة الشرق", correct: false }], explanation: "بدأت BBC العربية باسم 'القسم العربي' عام 1938." }
    ],
    world: [
        { question: "أول إعلان تلفزيوني في العالم كان عام؟", answers: [{ text: "1925", correct: false }, { text: "1941", correct: true }, { text: "1955", correct: false }, { text: "1930", correct: false }], explanation: "أول إعلان كان لساعات Bulova عام 1941 وكلف 9 دولارات." },
        { question: "أين اخترعت أول كاميرا سينمائية؟", answers: [{ text: "أمريكا", correct: false }, { text: "فرنسا", correct: true }, { text: "ألمانيا", correct: false }, { text: "بريطانيا", correct: false }], explanation: "الأخوان Lumiere في فرنسا اخترعاها عام 1895." },
        { question: "من اخترع أول مطبعة؟", answers: [{ text: "Thomas Edison", correct: false }, { text: "Johannes Gutenberg", correct: true }, { text: "Leonardo da Vinci", correct: false }, { text: "Galileo", correct: false }], explanation: "Johannes Gutenberg اخترع المطبعة عام 1440م." },
        { question: "من أسس شبكة CNN؟", answers: [{ text: "Rupert Murdoch", correct: false }, { text: "Ted Turner", correct: true }, { text: "Jeff Bezos", correct: false }, { text: "Bill Gates", correct: false }], explanation: "Ted Turner أسس CNN عام 1980." },
        { question: "ما أشهر جائزة صحفية أمريكية؟", answers: [{ text: "Oscar", correct: false }, { text: "Pulitzer Prize", correct: true }, { text: "Emmy", correct: false }, { text: "Tony", correct: false }], explanation: "جائزة Pulitzer Prize أنشئت عام 1917." },
        { question: "ما اسم أول صحيفة يومية في العالم؟", answers: [{ text: "The Times", correct: false }, { text: "The Daily Courant", correct: true }, { text: "New York Times", correct: false }, { text: "Le Monde", correct: false }], explanation: "The Daily Courant صدرت في إنجلترا عام 1702." },
        { question: "في أي عام ظهر أول راديو؟", answers: [{ text: "1895", correct: true }, { text: "1901", correct: false }, { text: "1910", correct: false }, { text: "1888", correct: false }], explanation: "Marconi نجح في أول إرسال راديوي عام 1895." },
        { question: "ما أقدم وكالة أنباء في العالم؟", answers: [{ text: "Reuters", correct: false }, { text: "AFP", correct: true }, { text: "AP", correct: false }, { text: "TASS", correct: false }], explanation: "وكالة AFP الفرنسية تأسست عام 1835 باسم Havas." },
        { question: "كم عدد الصحف اليومية في العالم تقريباً؟", answers: [{ text: "50 ألف", correct: false }, { text: "200 ألف", correct: false }, { text: "500 مليون نسخة", correct: true }, { text: "مليار نسخة", correct: false }], explanation: "تطبع حوالي 500 مليون نسخة صحيفة يومياً حول العالم." },
        { question: "من اخترع التلفاز الإلكتروني؟", answers: [{ text: "John Baird", correct: false }, { text: "Philo Farnsworth", correct: true }, { text: "Thomas Edison", correct: false }, { text: "Nikola Tesla", correct: false }], explanation: "Philo Farnsworth اخترع أول تلفاز إلكتروني عام 1927." },
        { question: "ما اسم أطول فيلم وثائقي؟", answers: [{ text: "Earth", correct: false }, { text: "Logistics", correct: true }, { text: "Planet", correct: false }, { text: "Life", correct: false }], explanation: "فيلم Logistics السويدي مدته 720 ساعة." },
        { question: "في أي بلد ظهرت أول صحيفة مطبوعة؟", answers: [{ text: "فرنسا", correct: false }, { text: "ألمانيا", correct: true }, { text: "إنجلترا", correct: false }, { text: "إيطاليا", correct: false }], explanation: "أول صحيفة مطبوعة ظهرت في ألمانيا عام 1605." },
        { question: "ما اسم مؤسس وكالة Reuters؟", answers: [{ text: "Paul Reuters", correct: true }, { text: "John Reuters", correct: false }, { text: "William Reuters", correct: false }, { text: "Charles Reuters", correct: false }], explanation: "Paul Julius Reuters أسس الوكالة عام 1851." }
    ]
};

var currentQuestions = [];
var currentQuestionIndex = 0;
var userScore = 0;
var currentCategory = "";
var timerInterval = null;
var timeLeft = 30;
var lives = 5;
var helpUsed = false;
var currentStreak = 0;
var bestStreak = 0;
var highScore = 0;
var questionAnswered = false;
var versusMode = false;
var player1Name = "";
var player2Name = "";
var player1Score = 0;
var player2Score = 0;
var currentPlayer = 1;
var versusQuestionsPerPlayer = 5;

function loadSavedData() {
    var sh = localStorage.getItem("highScore");
    if (sh) { highScore = parseInt(sh); document.getElementById("highScoreDisplay").textContent = highScore; }
    var sb = localStorage.getItem("bestStreak");
    if (sb) { bestStreak = parseInt(sb); document.getElementById("bestStreakDisplay").textContent = bestStreak; }
}

function saveData() {
    localStorage.setItem("highScore", highScore);
    localStorage.setItem("bestStreak", bestStreak);
}

function selectMode(mode) {
    if (mode === "versus") {
        document.getElementById("splashScreen").style.display = "none";
        document.getElementById("versusScreen").style.display = "block";
        return;
    }
    versusMode = false;
    startQuiz(mode);
}

function startVersus() {
    player1Name = document.getElementById("player1Name").value || "اللاعب 1";
    player2Name = document.getElementById("player2Name").value || "اللاعب 2";
    versusMode = true;
    currentPlayer = 1;
    player1Score = 0;
    player2Score = 0;
    currentQuestionIndex = 0;
    currentQuestions = shuffleArray(questionsData.libya.concat(questionsData.arab, questionsData.world)).slice(0, versusQuestionsPerPlayer * 2);
    document.getElementById("versusScreen").style.display = "none";
    document.getElementById("mainApp").style.display = "block";
    document.getElementById("categoryBadge").textContent = "⚔️ " + player1Name + " VS " + player2Name;
    document.getElementById("score").textContent = "0";
    document.getElementById("livesContainer").textContent = "";
    document.getElementById("streakBadge").style.display = "none";
    document.getElementById("help-btn").style.display = "none";
    showVersusQuestion();
}

function showVersusQuestion() {
    if (currentQuestionIndex >= versusQuestionsPerPlayer * 2) { showVersusResult(); return; }
    if (timerInterval) clearInterval(timerInterval);
    questionAnswered = false;
    timeLeft = 15;
    document.getElementById("next-btn").style.display = "none";
    document.getElementById("explanation").style.display = "none";
    var pn = currentPlayer === 1 ? player1Name : player2Name;
    document.getElementById("questionCounter").textContent = "🎮 " + pn + " | سؤال " + (Math.floor(currentQuestionIndex / 2) + 1) + "/" + versusQuestionsPerPlayer;
    var q = currentQuestions[currentQuestionIndex];
    document.getElementById("question-text").textContent = q.question;
    var ab = document.getElementById("answer-buttons");
    ab.innerHTML = "";
    shuffleArray(q.answers.slice()).forEach(function(a) {
        var btn = document.createElement("button");
        btn.textContent = a.text;
        btn.onclick = function() { if (!questionAnswered) versusAnswer(a, q); };
        ab.appendChild(btn);
    });
    timerInterval = setInterval(function() {
        timeLeft--;
        if (timeLeft <= 0) { clearInterval(timerInterval); versusTimeOut(); }
    }, 1000);
}

function versusAnswer(sa, q) {
    if (timerInterval) clearInterval(timerInterval);
    questionAnswered = true;
    var btns = document.getElementById("answer-buttons").querySelectorAll("button");
    btns.forEach(function(b) { b.disabled = true; });
    var ca = q.answers.find(function(a) { return a.correct; });
    btns.forEach(function(b) {
        if (b.textContent === ca.text) b.classList.add("correct");
        if (b.textContent === sa.text && !sa.correct) b.classList.add("wrong");
    });
    if (sa.correct) { if (currentPlayer === 1) player1Score++; else player2Score++; }
    document.getElementById("score").textContent = player1Name + ": " + player1Score + " | " + player2Name + ": " + player2Score;
    document.getElementById("explanation").textContent = (sa.correct ? "✅" : "❌") + " " + q.explanation;
    document.getElementById("explanation").style.display = "block";
    document.getElementById("next-btn").style.display = "block";
    document.getElementById("next-btn").textContent = currentPlayer === 1 ? "دور " + player2Name : "دور " + player1Name;
}

function versusTimeOut() {
    questionAnswered = true;
    var btns = document.getElementById("answer-buttons").querySelectorAll("button");
    btns.forEach(function(b) { b.disabled = true; });
    var q = currentQuestions[currentQuestionIndex];
    var ca = q.answers.find(function(a) { return a.correct; });
    btns.forEach(function(b) { if (b.textContent === ca.text) b.classList.add("correct"); });
    document.getElementById("explanation").textContent = "⏰ انتهى الوقت! " + q.explanation;
    document.getElementById("explanation").style.display = "block";
    document.getElementById("next-btn").style.display = "block";
    document.getElementById("next-btn").textContent = currentPlayer === 1 ? "دور " + player2Name : "دور " + player1Name;
}

function showVersusResult() {
    document.getElementById("mainApp").style.display = "none";
    document.getElementById("versusResultScreen").style.display = "block";
    document.getElementById("player1Result").innerHTML = "<h3>" + player1Name + "</h3><div class='vp-score'>" + player1Score + "</div>";
    document.getElementById("player2Result").innerHTML = "<h3>" + player2Name + "</h3><div class='vp-score'>" + player2Score + "</div>";
    if (player1Score > player2Score) document.getElementById("versusWinner").textContent = "🏆 " + player1Name + "فورم عليك";
    else if (player2Score > player1Score) document.getElementById("versusWinner").textContent = "🏆 " + player2Name + " فورم عليك";
    else document.getElementById("versusWinner").textContent = "🤝 ماقسمناش";
}

function startQuiz(category) {
    versusMode = false;
    currentCategory = category;
    lives = 5;
    helpUsed = false;
    currentStreak = 0;
    userScore = 0;
    currentQuestionIndex = 0;
    if (category === "all") currentQuestions = questionsData.libya.concat(questionsData.arab, questionsData.world);
    else currentQuestions = questionsData[category].slice();
    currentQuestions = shuffleArray(currentQuestions);
    document.getElementById("splashScreen").style.display = "none";
    document.getElementById("mainApp").style.display = "block";
    document.getElementById("resultScreen").style.display = "none";
    document.getElementById("versusResultScreen").style.display = "none";
    var names = { libya: "🇱🇾 إعلام ليبي", arab: "🌍 إعلام عربي", world: "🌎 إعلام عالمي", all: "🎯 الكل" };
    document.getElementById("categoryBadge").textContent = names[category];
    document.getElementById("score").textContent = "0";
    document.getElementById("livesContainer").textContent = "🎤🎤🎤🎤🎤";
    document.getElementById("streakBadge").style.display = "none";
    document.getElementById("help-btn").style.display = "inline-block";
    document.getElementById("help-btn").disabled = false;
    document.getElementById("helpCount").textContent = "(1)";
    showQuestion();
}

function showQuestion() {
    if (timerInterval) clearInterval(timerInterval);
    questionAnswered = false;
    timeLeft = 30;
    document.getElementById("next-btn").style.display = "none";
    document.getElementById("next-btn").textContent = "الي بعده←";
    document.getElementById("explanation").style.display = "none";
    document.getElementById("questionCounter").textContent = "سؤال " + (currentQuestionIndex + 1) + " من " + currentQuestions.length;
    var q = currentQuestions[currentQuestionIndex];
    document.getElementById("question-text").textContent = q.question;
    var ab = document.getElementById("answer-buttons");
    ab.innerHTML = "";
    shuffleArray(q.answers.slice()).forEach(function(a) {
        var btn = document.createElement("button");
        btn.textContent = a.text;
        btn.onclick = function() { if (!questionAnswered) selectAnswer(a, q); };
        ab.appendChild(btn);
    });
    timerInterval = setInterval(function() {
        timeLeft--;
        if (timeLeft <= 0) { clearInterval(timerInterval); timeOut(); }
    }, 1000);
}

function timeOut() {
    questionAnswered = true;
    lives--;
    currentStreak = 0;
    updateLives();
    document.getElementById("streakBadge").style.display = "none";
    var btns = document.getElementById("answer-buttons").querySelectorAll("button");
    btns.forEach(function(b) { b.disabled = true; });
    var q = currentQuestions[currentQuestionIndex];
    var ca = q.answers.find(function(a) { return a.correct; });
    btns.forEach(function(b) { if (b.textContent === ca.text) b.classList.add("correct"); });
    document.getElementById("explanation").textContent = "⏰ انتهى الوقت! " + q.explanation;
    document.getElementById("explanation").style.display = "block";
    if (lives <= 0) document.getElementById("next-btn").textContent = "انتهت فرصك - النتيجة";
    document.getElementById("next-btn").style.display = "block";
}

function selectAnswer(sa, q) {
    if (timerInterval) clearInterval(timerInterval);
    questionAnswered = true;
    var btns = document.getElementById("answer-buttons").querySelectorAll("button");
    btns.forEach(function(b) { b.disabled = true; });
    var ca = q.answers.find(function(a) { return a.correct; });
    btns.forEach(function(b) {
        if (b.textContent === ca.text) b.classList.add("correct");
        if (b.textContent === sa.text && !sa.correct) b.classList.add("wrong");
    });
    if (sa.correct) {
        userScore++;
        currentStreak++;
        if (currentStreak > bestStreak) { bestStreak = currentStreak; saveData(); document.getElementById("bestStreakDisplay").textContent = bestStreak; }
        document.getElementById("streakBadge").style.display = "inline-block";
        document.getElementById("streakCount").textContent = currentStreak;
        document.getElementById("score").textContent = userScore;
    } else {
        currentStreak = 0;
        lives--;
        updateLives();
        document.getElementById("streakBadge").style.display = "none";
    }
    document.getElementById("explanation").textContent = (sa.correct ? "✅ " : "❌ ") + q.explanation;
    document.getElementById("explanation").style.display = "block";
    if (lives <= 0) document.getElementById("next-btn").textContent = "انتهت فرصك - النتيجة";
    document.getElementById("next-btn").style.display = "block";
}

function updateLives() {
    var h = "";
    for (var i = 0; i < 5; i++) h += i < lives ? "🎤" : "❌";
    document.getElementById("livesContainer").textContent = h;
}

function useHelp() {
    if (helpUsed || questionAnswered) return;
    helpUsed = true;
    document.getElementById("help-btn").disabled = true;
    document.getElementById("helpCount").textContent = "(0)";
    var btns = document.getElementById("answer-buttons").querySelectorAll("button");
    var q = currentQuestions[currentQuestionIndex];
    var wrong = [];
    btns.forEach(function(b) {
        var a = q.answers.find(function(x) { return x.text === b.textContent; });
        if (a && !a.correct) wrong.push(b);
    });
    shuffleArray(wrong).slice(0, 2).forEach(function(b) { b.classList.add("removed"); b.disabled = true; });
}

document.getElementById("next-btn").addEventListener("click", function() {
    if (versusMode) {
        currentQuestionIndex++;
        currentPlayer = currentPlayer === 1 ? 2 : 1;
        if (currentQuestionIndex >= versusQuestionsPerPlayer * 2) showVersusResult();
        else showVersusQuestion();
        return;
    }
    if (lives <= 0) { showResult(); return; }
    currentQuestionIndex++;
    if (currentQuestionIndex < currentQuestions.length) showQuestion();
    else showResult();
});

function confirmQuit() { if (confirm("خروج؟ ستفقد تقدمك.")) goHome(); }

function goHome() {
    if (timerInterval) clearInterval(timerInterval);
    versusMode = false;
    document.getElementById("splashScreen").style.display = "block";
    document.getElementById("mainApp").style.display = "none";
    document.getElementById("resultScreen").style.display = "none";
    document.getElementById("versusScreen").style.display = "none";
    document.getElementById("versusResultScreen").style.display = "none";
}

function retryQuiz() { startQuiz(currentCategory); }

function showResult() {
    if (timerInterval) clearInterval(timerInterval);
    if (userScore > highScore) { highScore = userScore; saveData(); document.getElementById("highScoreDisplay").textContent = highScore; }
    if (currentStreak > bestStreak) { bestStreak = currentStreak; saveData(); }
    document.getElementById("mainApp").style.display = "none";
    document.getElementById("resultScreen").style.display = "block";
    document.getElementById("resultScore").textContent = userScore + " / " + currentQuestions.length;
    document.getElementById("resultStreak").textContent = bestStreak;
    document.getElementById("resultHighScore").textContent = highScore;
    var pct = Math.round((userScore / currentQuestions.length) * 100);
    if (pct >= 90) { document.getElementById("resultEmoji").textContent = "🏆"; document.getElementById("resultTitle").textContent = "ياسوس"; document.getElementById("resultMessage").textContent = ""; }
    else if (pct >= 70) { document.getElementById("resultEmoji").textContent = "🌟"; document.getElementById("resultTitle").textContent = "خوذ نجمة"; document.getElementById("resultMessage").textContent = ""; }
    else if (pct >= 50) { document.getElementById("resultEmoji").textContent = "😎"; document.getElementById("resultTitle").textContent = "المهم نجحت"; document.getElementById("resultMessage").textContent = ""; }
    else { document.getElementById("resultEmoji").textContent = "😂"; document.getElementById("resultTitle").textContent = "فاشل"; document.getElementById("resultMessage").textContent = ""; }
}

function shareResult() {
    var t = "نتيجتي : " + userScore + "/" + currentQuestions.length + " | ستريك: " + bestStreak + " | اعلى: " + highScore;
    window.open("https://wa.me/?text=" + encodeURIComponent(t), "_blank");
}

function shuffleArray(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
        var j = Math.floor(Math.random() * (i + 1));
        var tmp = a[i]; a[i] = a[j]; a[j] = tmp;
    }
    return a;
}

window.addEventListener("DOMContentLoaded", function() {
    loadSavedData();
    updateLives();
});