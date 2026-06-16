const levelsData = {
    1: {
        name: "المستوى 1: أساسيات اللغة",
        questions: [
            { type: "choice", title: "ترجم الكلمة التالية:", question: "Boy", options: ["ولد", "بنت", "رجل", "امرأة"], correct: "ولد" },
            { type: "listening", title: "استمع واكتب بالإنجليزية الجملة التالية:", question: "Hello world", correct: "Hello world" },
            { type: "choice", title: "ما ترجمة كلمة 'Apple'؟", question: "Apple", options: ["تفاحة", "موز", "برتقال", "تمر"], correct: "تفاحة" },
            { type: "listening", title: "استمع واكتب بالإنجليزية:", question: "The car is fast", correct: "The car is fast" },
            { type: "choice", title: "ترجم هذه الجملة للغة العربية:", question: "She is a doctor.", options: ["هي طبيبة", "هو مهندس", "أنا معلم", "هم أصدقاء"], correct: "هي طبيبة" },
            { type: "listening", title: "استمع واكتب:", question: "I see a bird", correct: "I see a bird" },
            { type: "choice", title: "ما معنى 'Good morning'؟", question: "Good morning", options: ["صباح الخير", "مساء الخير", "تصبح على خير", "أهلاً بك"], correct: "صباح الخير" },
            { type: "listening", title: "استمع واكتب بالإنجليزية:", question: "He has a book", correct: "He has a book" },
            { type: "choice", title: "اختر الكلمة الصحيحة لـ 'مفتاح':", question: "مفتاح", options: ["Door", "Key", "Window", "Table"], correct: "Key" },
            { type: "listening", title: "استمع واكتب العبارة:", question: "Open the window", correct: "Open the window" },
            { type: "choice", title: "ترجم الكلمة:", question: "Water", options: ["ماء", "عصير", "شاي", "حليب"], correct: "ماء" },
            { type: "listening", title: "استمع واكتب:", question: "I drink tea", correct: "I drink tea" },
            { type: "choice", title: "ما معنى الجملة الإنجليزية التالية؟", question: "The sky is blue.", options: ["السماء زرقاء", "البحر عميق", "الجو حار", "الشمس مشرقة"], correct: "السماء زرقاء" },
            { type: "listening", title: "استمع واكتب العبارة بدقة:", question: "Time is gold", correct: "Time is gold" },
            { type: "choice", title: "اختر الترجمة الصحيحة لـ 'قطة نائمة':", question: "قطة نائمة", options: ["A sleeping cat", "A running dog", "A flying bird", "A big house"], correct: "A sleeping cat" },
            { type: "listening", title: "استمع جيداً واكتب:", question: "The dog is loyal", correct: "The dog is loyal" },
            { type: "choice", title: "ما عكس كلمة 'Hot' علمياً؟", question: "Hot", options: ["Cold", "Big", "Fast", "Happy"], correct: "Cold" },
            { type: "listening", title: "استمع واكتب بالإنجليزية:", question: "Life is beautiful", correct: "Life is beautiful" },
            { type: "choice", title: "ترجم الجملة التالية:", question: "This is my school.", options: ["هذه مدرستي", "هذا بيتي", "هذا كتابي", "هذه سيارتي"], correct: "هذه مدرستي" },
            { type: "listening", title: "السؤال الأخير بالمستوى! استمع واكتب:", question: "We love learning", correct: "We love learning" }
        ]
    },
    2: {
        name: "المستوى 2: مهارات التعارف",
        questions: [
            { type: "choice", title: "كيف تسأل شخصاً عن حاله؟", question: "كيف حالك؟", options: ["How are you?", "What is your name?", "Where are you from?", "Goodbye"], correct: "How are you?" },
            { type: "listening", title: "استمع واكتب العبارة بالإنجليزية:", question: "What is your name", correct: "What is your name" },
            { type: "choice", title: "ترجم الجملة التالية للعربية:", question: "Nice to meet you.", options: ["سررت بلقائك", "أنا بخير شكراً", "من أين أنت؟", "أراك لاحقاً"], correct: "سررت بلقائك" },
            { type: "listening", title: "استمع واكتب الجملة:", question: "I am from Egypt", correct: "I am from Egypt" },
            { type: "choice", title: "كيف تقول 'كم عمرك؟' بالإنجليزية؟", question: "كم عمرك؟", options: ["How old are you?", "How much is it?", "Who are you?", "Where do you live?"], correct: "How old are you?" },
            { type: "listening", title: "استمع واكتب الجملة بدقة:", question: "I am twenty years old", correct: "I am twenty years old" },
            { type: "choice", title: "ترجم هذه الإجابة التعارفية:", question: "I live in a big city.", options: ["أنا أعيش في مدينة كبيرة", "أنا أدرس في مدرسة صغيرة", "أنا أعمل في شركة", "أنا مسافر غداً"], correct: "أنا أعيش في مدينة كبيرة" },
            { type: "listening", title: "استمع واكتب:", question: "Where do you work", correct: "Where do you work" },
            { type: "choice", title: "ما معنى 'My friend'؟", question: "My friend", options: ["صديقي", "أخي", "أبي", "معلمي"], correct: "صديقي" },
            { type: "listening", title: "استمع واكتب العبارة الترحيبية:", question: "Welcome to my home", correct: "Welcome to my home" },
            { type: "choice", title: "ترجم هذه الجملة التعارفية:", question: "What is your hobby?", options: ["ما هي هوايتك؟", "ما هو عملك؟", "أين تسكن Bars؟", "ما اسم صديقك؟"], correct: "ما هي هوايتك؟" },
            { type: "listening", title: "استمع واكتب الجملة الإنجليزية:", question: "I like reading books", correct: "I like reading books" },
            { type: "choice", title: "ما معنى الإجابة التالية؟", question: "I am a software engineer.", options: ["أنا مهندس برمجيات", "أنا طبيب أسنان", "أنا طيار مدني", "أنا محاسب مالي"], correct: "أنا مهندس برمجيات" },
            { type: "listening", title: "استمع واكتب المقولة الوداعية:", question: "See you later my friend", correct: "See you later my friend" },
            { type: "choice", title: "كيف تعبر عن شكرك وامتنانك؟", question: "شكراً جزيلاً لك", options: ["Thank you very much", "You are welcome", "Excuse me", "Never mind"], correct: "Thank you very much" },
            { type: "listening", title: "استمع واكتب جملة رد الشكر:", question: "You are welcome", correct: "You are welcome" },
            { type: "choice", title: "ترجم الجملة التالية:", question: "Do you speak Arabic?", options: ["هل تتحدث العربية؟", "هل تفهم الإنجليزية؟", "هل أنت من مصر؟", "ما هي لغتك؟"], correct: "هل تتحدث العربية؟" },
            { type: "listening", title: "استمع واكتب الجملة:", question: "Yes I speak English too", correct: "Yes I speak English too" },
            { type: "choice", title: "ما معنى العبارة العائلية الحوارية؟", question: "I love my family.", options: ["أنا أحب عائلتي", "أنا أساعد أصدقائي", "أنا أحب عائلتي", "أنا أزور أقاربي"], correct: "أنا أحب عائلتي" },
            { type: "listening", title: "سؤال نهاية مستوى التعارف! استمع واكتب:", question: "Have a nice day", correct: "Have a nice day" }
        ]
    },
    3: {
        name: "المستوى 3: السفر والتسوق",
        questions: [
            { type: "choice", title: "أين تجد هذا السؤال عادة؟ 'Where is my passport?'", question: "Where is my passport?", options: ["أين جواز سفري؟", "أين حقيبتي؟", "أين تذكرتي؟", "أين الفندق؟"], correct: "أين جواز سفري؟" },
            { type: "listening", title: "استمع واكتب الجملة المطلوبة في المطار:", question: "Where is the airport", correct: "Where is the airport" },
            { type: "choice", title: "ترجم الجملة الحيوية للسفر:", question: "I want to book a room.", options: ["أريد حجز غرفة", "أريد شراء تذكرة", "أريد تناول الطعام", "أريد إلغاء الرحلة"], correct: "أريد حجز غرفة" },
            { type: "listening", title: "استمع واكتب حوار الفندق الإنجليزي:", question: "Is there free wifi here", correct: "Is there free wifi here" },
            { type: "choice", title: "ما الترجمة العلمية للسؤال عن الثمن؟", question: "كم ثمن هذا؟", options: ["How much is this?", "How many are they?", "Where is the market?", "Can I help you?"], correct: "How much is this?" },
            { type: "listening", title: "استمع واكتب جملة الدفع النقدي البسيطة:", question: "I want to pay cash", correct: "I want to pay cash" },
            { type: "choice", title: "ما معنى الكلمة اللوجستية 'The train station'؟", question: "The train station", options: ["محطة القطار", "موقف الحافلات", "مطار المدينة", "ميناء السفن"], correct: "محطة القطار" },
            { type: "listening", title: "استمع واكتب اتجاه الطريق المسموع:", question: "Turn right then go straight", correct: "Turn right then go straight" },
            { type: "choice", title: "ترجم هذه العبارة الاستفسارية بالتسوق:", question: "Can I try this on?", options: ["هل يمكنني قياس هذه الملابس؟", "كم سعر هذا الفستان؟", "هل يوجد خصم مالي؟", "أين صندوق المحاسبة؟"], correct: "هل يمكنني قياس هذه الملابس؟" },
            { type: "listening", title: "استمع واكتب العبارة التسوقية المباشرة:", question: "This is very expensive", correct: "This is very expensive" },
            { type: "choice", title: "ما معنى العبارة السياحية الاستكشافية؟", question: "I am a tourist here.", options: ["أنا سائح هنا", "أنا أعمل هنا", "أنا طالب مغترب", "أنا تائه في المدينة"], correct: "أنا سائح هنا" },
            { type: "listening", title: "استمع واكتب الجملة الاستغاثية بالسفر:", question: "Please help me find the hotel", correct: "Please help me find the hotel" },
            { type: "choice", title: "ترجم جملة المقهى والمطعم التالية:", question: "Show me the menu, please.", options: ["أرني قائمة الطعام من فضلك", "أحضر لي الحساب لو سمحت", "أين يقع المطبخ؟", "أريد كوباً من الماء"], correct: "أرني قائمة الطعام من فضلك" },
            { type: "listening", title: "استمع واكتب طلبك الصباحي بالنظام الصوتي:", question: "I need a cup of coffee", correct: "I need a cup of coffee" },
            { type: "choice", title: "اختر الكلمة المطابقة للمصطلح الجغرافي 'سوق مركزي':", question: "سوق مركزي", options: ["Supermarket", "Museum", "Hospital", "Cinema"], correct: "Supermarket" },
            { type: "listening", title: "استمع واكتب الجملة الإنجليزية اللوجستية:", question: "The market is open now", correct: "The market is open now" },
            { type: "choice", title: "ترجم هذه المقولة الإنجليزية الترحالية الحماسية:", question: "Traveling broadens the mind.", options: ["السفر يوسع المدارك والعقل", "القراءة تغذي الروح والنفس", "العمل يحقق الطموح والأمل", "الرياضة تقوي البنية والجسد"], correct: "السفر يوسع المدارك والعقل" },
            { type: "listening", title: "استمع واكتب الجملة المتوقعة بالمطار السحابي:", question: "Have a safe flight", correct: "Have a safe flight" },
            { type: "choice", title: "ما معنى العبارة الاستدلالية المكانية؟", question: "Is it far from here?", options: ["هل هو بعيد من هنا؟", "هل هو قريب من بيتي؟", "متى يفتح هذا المكان؟", "كيف أذهب هناك برّاً؟"], correct: "هل هو بعيد من هنا؟" },
            { type: "listening", title: "السؤال رقم 20 الأخير! استمع واكتب الجملة الختامية:", question: "Welcome to our beautiful country", correct: "Welcome to our beautiful country" }
        ]
    }
};

let totalXp = 0;
let currentLevelId = null;
let currentQuestionIndex = 0;
let selectedAnswer = null;
let currentLevelXp = 0;
let hearts = 3; 

function initLevelsScreen() {
    document.getElementById("levelsScreen").classList.remove("hidden");
    document.getElementById("quizScreen").classList.add("hidden");
    document.getElementById("totalXpCount").textContent = totalXp;

    const levelsGrid = document.getElementById("levelsGrid");
    levelsGrid.innerHTML = "";

    Object.keys(levelsData).forEach(levelId => {
        const levelContainer = document.createElement("div");
        levelContainer.style.textAlign = "center";

        const btn = document.createElement("button");
        btn.className = "level-card";
        btn.textContent = `⭐ ${levelId}`;
        btn.onclick = () => startLevel(levelId);

        const title = document.createElement("div");
        title.className = "level-title-text";
        title.textContent = levelsData[levelId].name;

        levelContainer.appendChild(btn);
        levelContainer.appendChild(title);
        levelsGrid.appendChild(levelContainer);
    });
}

function startLevel(levelId) {
    currentLevelId = levelId;
    currentQuestionIndex = 0;
    currentLevelXp = 0;
    hearts = 3; 
    
    document.getElementById("levelsScreen").classList.add("hidden");
    document.getElementById("quizScreen").classList.remove("hidden");
    
    const xpElement = document.getElementById("xpCount");
    if (xpElement) xpElement.textContent = currentLevelXp;
    
    updateHeartsUI();
    resetAvatarVisuals();
    loadQuestion();
}

function updateHeartsUI() {
    let heartIcons = "";
    for (let i = 0; i < hearts; i++) { heartIcons += "❤️ "; }
    if (hearts === 0) { heartIcons = "💔 انتهت المحاولات!"; }
    document.getElementById("heartsContainer").textContent = heartIcons;
}

function resetAvatarVisuals() {
    const avatar = document.getElementById("avatar");
    const mouth = document.getElementById("avatarMouth");
    avatar.className = "character"; 
    mouth.style.borderRadius = "0 0 10px 10px"; 
    mouth.style.height = "8px";
    document.getElementById("speechBubble").textContent = "ركّز جيداً، لنجمع نقاط الـ XP سوياً! 🔥";
}

function loadQuestion() {
    const activeQuestions = levelsData[currentLevelId].questions;
    const currentQuestion = activeQuestions[currentQuestionIndex];
    
    document.getElementById("questionTitle").textContent = `سؤال ${currentQuestionIndex + 1} من أصل 20 (${levelsData[currentLevelId].name})`;
    document.getElementById("feedbackMessage").className = "feedback-message hidden";
    
    const actionBtn = document.getElementById("actionBtn");
    actionBtn.textContent = "تحقق من الإجابة";
    actionBtn.onclick = checkAnswer;
    actionBtn.style.backgroundColor = "#58cc02";
    actionBtn.style.borderBottomColor = "#46a302";

    const optionsContainer = document.getElementById("optionsContainer");
    const inputContainer = document.getElementById("inputContainer");
    const listenBtn = document.getElementById("listenBtn");
    const questionText = document.getElementById("questionText");

    if (currentQuestion.type === "choice") {
        optionsContainer.classList.remove("hidden");
        inputContainer.classList.add("hidden");
        listenBtn.classList.add("hidden");
        questionText.classList.remove("hidden");
        questionText.textContent = currentQuestion.question;

        optionsContainer.innerHTML = "";
        selectedAnswer = null;
        currentQuestion.options.forEach(option => {
            const button = document.createElement("button");
            button.className = "option-btn";
            button.textContent = option;
            button.onclick = () => selectOption(button, option);
            optionsContainer.appendChild(button);
        });
    } else if (currentQuestion.type === "listening") {
        optionsContainer.classList.add("hidden");
        inputContainer.classList.remove("hidden");
        listenBtn.classList.remove("hidden");
        questionText.classList.add("hidden");
        
        document.getElementById("userTextInput").value = "";
        selectedAnswer = null;
        listenToText();
    }

    const progressPercent = (currentQuestionIndex / activeQuestions.length) * 100;
    document.getElementById("progressBar").style.width = `${progressPercent}%`;
}

function listenToText() {
    const activeQuestions = levelsData[currentLevelId].questions;
    const currentQuestion = activeQuestions[currentQuestionIndex];
    const utterance = new SpeechSynthesisUtterance(currentQuestion.question);
    utterance.lang = 'en-US';
    window.speechSynthesis.speak(utterance);
}

function selectOption(button, optionValue) {
    const buttons = document.querySelectorAll(".option-btn");
    buttons.forEach(btn => btn.classList.remove("selected"));
    button.classList.add("selected");
    selectedAnswer = optionValue;
}

function checkAnswer() {
    const activeQuestions = levelsData[currentLevelId].questions;
    const currentQuestion = activeQuestions[currentQuestionIndex];
    const feedbackMessage = document.getElementById("feedbackMessage");
    const avatar = document.getElementById("avatar");
    const mouth = document.getElementById("avatarMouth");
    const speechBubble = document.getElementById("speechBubble");
    
    let isCorrect = false;

    if (currentQuestion.type === "choice") {
        if (!selectedAnswer) { alert("الرجاء اختيار إجابة أولاً!"); return; }
        isCorrect = (selectedAnswer === currentQuestion.correct);
    } else if (currentQuestion.type === "listening") {
        const userInput = document.getElementById("userTextInput").value.trim();
        if (userInput === "") { alert("الرجاء كتابة الجملة التي استمعت إليها!"); return; }
        isCorrect = (userInput.toLowerCase() === currentQuestion.correct.toLowerCase());
    }

    feedbackMessage.classList.remove("hidden");

    if (isCorrect) {
        avatar.className = "character happy-jump";
        mouth.style.borderRadius = "50%"; 
        mouth.style.height = "15px";
        
        const randomHappyWords = ["ممتاز! عمل عبقري! 🌟", "بيرفكت! واصل التقدم! 🏆", "أنت مذهل جداً اليوم! 🚀"];
        const phrase = randomHappyWords[Math.floor(Math.random() * randomHappyWords.length)];
        speechBubble.textContent = phrase;
        
        speakVoiceFeedback("Excellent! Perfect!");

        feedbackMessage.textContent = "إجابة رائعة وصحيحة مئة بالمئة!";
        feedbackMessage.className = "feedback-message correct";
        currentLevelXp += 10;
        
        const xpElement = document.getElementById("xpCount");
        if (xpElement) xpElement.textContent = currentLevelXp;
    } else {
        avatar.className = "character sad-cry";
        mouth.style.borderRadius = "10px 10px 0 0"; 
        mouth.style.height = "8px";
        
        speechBubble.textContent = "أوه! حاول.. حاول في السؤال التالي لا تيأس! 🥺";
        speakVoiceFeedback("Don't give up! Try again.");

        feedbackMessage.textContent = `للفائدة العلمية الإجابة هي: (${currentQuestion.correct})`;
        feedbackMessage.className = "feedback-message incorrect";
        
        hearts--;
        updateHeartsUI();
    }

    const actionBtn = document.getElementById("actionBtn");
    actionBtn.textContent = "تابع التحدي";
    actionBtn.onclick = () => {
        if (hearts <= 0) {
            handleGameOver();
        } else {
            resetAvatarVisuals();
            nextQuestion();
        }
    };
    actionBtn.style.backgroundColor = "#1cb0f6";
    actionBtn.style.borderBottomColor = "#1899d6";
}

function speakVoiceFeedback(text) {
    window.speechSynthesis.cancel(); 
    const msg = new SpeechSynthesisUtterance(text);
    msg.lang = 'en-US';
    msg.rate = 1.1; 
    window.speechSynthesis.speak(msg);
}

function handleGameOver() {
    window.speechSynthesis.cancel();
    alert("للأسف نفدت محاولاتك الثلاث (❤️0)! لا بأس، التكرار يعلم الشطار، حاول دخول المستوى مجدداً.");
    exitToLevels();
}

function nextQuestion() {
    const activeQuestions = levelsData[currentLevelId].questions;
    currentQuestionIndex++;

    if (currentQuestionIndex < activeQuestions.length) {
        loadQuestion();
    } else {
        totalXp += currentLevelXp;
        document.getElementById("progressBar").style.width = "100%";
        document.getElementById("optionsContainer").classList.add("hidden");
        document.getElementById("inputContainer").classList.add("hidden");
        document.getElementById("listenBtn").classList.add("hidden");
        
        document.getElementById("questionText").classList.remove("hidden");
        document.getElementById("questionText").textContent = `عبقري! لقد انتصرت على الـ 20 سؤالاً وتخطيت هذا المستوى بالكامل بنجاح مذهل!`;
        
        document.getElementById("questionTitle").textContent = "تم سحق المستوى! 🔥";
        document.getElementById("feedbackMessage").className = "feedback-message correct";
        document.getElementById("feedbackMessage").textContent = `رصيدك الإضافي المحقق: +${currentLevelXp} XP!`;
        
        speakVoiceFeedback("Congratulations! You are the best!");

        const actionBtn = document.getElementById("actionBtn");
        actionBtn.textContent = "العودة المظفرة لقائمة المستويات";
        actionBtn.onclick = exitToLevels;
    }
}

function exitToLevels() {
    window.speechSynthesis.cancel();
    initLevelsScreen();
}

window.onload = initLevelsScreen;