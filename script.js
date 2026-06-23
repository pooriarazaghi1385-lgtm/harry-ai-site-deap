// script.js - نسخه کامل با مودال کلمات کلیدی

// ===== متغیرهای سراسری =====
var currentPersonality = 'normal';
var currentTheme = 'light';
var currentLanguage = 'fa';
var aiName = 'هری';
var chatHistory = [];
var isSpeaking = false;
var recognition = null;
var isListening = false;
var typingTimeout = null;
var isProcessing = false;
var userMood = 'neutral';
var conversationCount = 0;
var userTopics = [];
var userHobbies = [];
var userLastMessage = '';
var userEmotionHistory = [];
var aiMemory = [];
var conversationDepth = 0;
var userInterests = {};

// ===== لیست کلمات کلیدی =====
var keywordList = [
    // فارسی
    'سلام', 'خوبم', 'ناراحتم', 'خوشحالم', 'عشق', 'دوستت دارم',
    'فیلم', 'موسیقی', 'کتاب', 'ورزش', 'بازی', 'سفر', 'غذا',
    'خداحافظ', 'لطیفه', 'کمک', 'هوا', 'ساعت', 'زندگی', 'هدف',
    'رویا', 'آینده', 'گذشته', 'خونه', 'خانواده', 'دوست', 'کار',
    'مدرسه', 'دانشگاه', 'تعطیلات', 'صبح', 'شب', 'روز', 'هفته',
    'ماه', 'سال', 'دیروز', 'امروز', 'فردا', 'چیست', 'چطور',
    'چگونه', 'چرا', 'کجا', 'کی', 'چه', 'احساس', 'دلم گرفته',
    // انگلیسی
    'Hello', 'Good', 'Sad', 'Happy', 'Love', 'I love you',
    'Movie', 'Music', 'Book', 'Sport', 'Game', 'Travel', 'Food',
    'Goodbye', 'Joke', 'Help', 'Weather', 'Time', 'Life', 'Goal',
    'Dream', 'Future', 'Past', 'Home', 'Family', 'Friend', 'Work',
    'School', 'University', 'Holiday', 'Morning', 'Night', 'Day', 'Week',
    'Month', 'Year', 'Yesterday', 'Today', 'Tomorrow', 'What', 'How',
    'Why', 'Where', 'When', 'Feeling', 'I\'m sad'
];

// ===== DOM Elements =====
var elements = {};

function initElements() {
    elements.mainPage = document.getElementById('mainPage');
    elements.chatPage = document.getElementById('chatPage');
    elements.personalityBtns = document.querySelectorAll('.personality-btn');
    elements.settingsIcon = document.getElementById('settingsIcon');
    elements.mainTitle = document.getElementById('mainTitle');
    elements.mainSubtitle = document.getElementById('mainSubtitle');
    elements.creatorText = document.getElementById('creatorText');
    elements.homeBtn = document.getElementById('homeBtn');
    elements.aiStatus = document.getElementById('aiStatus');
    elements.chatCreator = document.getElementById('chatCreator');
    elements.messagesArea = document.getElementById('messagesArea');
    elements.messageInput = document.getElementById('messageInput');
    elements.sendBtn = document.getElementById('sendBtn');
    elements.micBtn = document.getElementById('micBtn');
    elements.keywordsBtn = document.getElementById('keywordsBtn');
    elements.typingIndicator = document.getElementById('typingIndicator');
    elements.settingsModal = document.getElementById('settingsModal');
    elements.settingsClose = document.getElementById('settingsClose');
    elements.aiNameInput = document.getElementById('aiNameInput');
    elements.themeSelect = document.getElementById('themeSelect');
    elements.languageSelect = document.getElementById('languageSelect');
    elements.keywordsModal = document.getElementById('keywordsModal');
    elements.keywordsClose = document.getElementById('keywordsClose');
    elements.keywordsList = document.getElementById('keywordsList');
}

// ===== مقداردهی اولیه =====
function init() {
    console.log('🚀 هری شروع به کار کرد!');
    initElements();
    loadSettings();
    applyTheme();
    applyLanguage();
    setupEventListeners();
    setupSpeechRecognition();
    showPage('main');
}

// ===== مدیریت صفحات =====
function showPage(page) {
    if (page === 'main') {
        elements.mainPage.classList.add('active');
        elements.chatPage.classList.remove('active');
        updateMainPageTexts();
    } else {
        elements.mainPage.classList.remove('active');
        elements.chatPage.classList.add('active');
        updateChatPageTexts();
        setTimeout(function() { elements.messageInput.focus(); }, 100);
    }
}

// ===== بارگذاری تنظیمات =====
function loadSettings() {
    var saved = localStorage.getItem('harrySettings');
    if (saved) {
        try {
            var settings = JSON.parse(saved);
            currentTheme = settings.theme || 'light';
            currentLanguage = settings.language || 'fa';
            aiName = settings.aiName || 'هری';
            currentPersonality = settings.personality || 'normal';
        } catch (e) {
            console.log('خطا در بارگذاری تنظیمات');
        }
    }
}

// ===== ذخیره تنظیمات =====
function saveSettings() {
    var settings = {
        theme: currentTheme,
        language: currentLanguage,
        aiName: aiName,
        personality: currentPersonality
    };
    localStorage.setItem('harrySettings', JSON.stringify(settings));
}

// ===== اعمال تم =====
function applyTheme() {
    if (currentTheme === 'dark') {
        document.body.classList.add('dark-mode');
        document.body.classList.remove('light-mode');
    } else {
        document.body.classList.add('light-mode');
        document.body.classList.remove('dark-mode');
    }
    
    var normalBtn = document.querySelector('.personality-btn.normal');
    if (normalBtn) {
        if (currentTheme === 'dark') {
            normalBtn.style.color = '#ffffff';
            normalBtn.style.borderColor = '#ffffff';
        } else {
            normalBtn.style.color = '#000000';
            normalBtn.style.borderColor = '#000000';
        }
    }
}

// ===== اعمال زبان =====
function applyLanguage() {
    if (currentLanguage === 'fa' || currentLanguage === 'ar') {
        document.body.classList.add('rtl');
        document.body.classList.remove('ltr');
        document.documentElement.dir = 'rtl';
    } else {
        document.body.classList.add('ltr');
        document.body.classList.remove('rtl');
        document.documentElement.dir = 'ltr';
    }
    
    updateMainPageTexts();
    updateChatPageTexts();
}

// ===== آپدیت متن‌های صفحه اصلی =====
function updateMainPageTexts() {
    var title = getTranslation(currentLanguage, 'title', { name: aiName });
    var subtitle = getTranslation(currentLanguage, 'subtitle');
    var creator = getTranslation(currentLanguage, 'creator');
    var angry = getTranslation(currentLanguage, 'angry');
    var sad = getTranslation(currentLanguage, 'sad');
    var normal = getTranslation(currentLanguage, 'normal');
    var funny = getTranslation(currentLanguage, 'funny');
    
    if (elements.mainTitle) elements.mainTitle.textContent = title;
    if (elements.mainSubtitle) elements.mainSubtitle.textContent = subtitle;
    if (elements.creatorText) elements.creatorText.textContent = creator;
    
    var btns = document.querySelectorAll('.personality-btn');
    if (btns.length >= 4) {
        btns[0].textContent = angry;
        btns[1].textContent = sad;
        btns[2].textContent = normal;
        btns[3].textContent = funny;
    }
}

// ===== آپدیت متن‌های صفحه چت =====
function updateChatPageTexts() {
    var personalityName = getTranslation(currentLanguage, currentPersonality);
    var creator = getTranslation(currentLanguage, 'creator');
    var placeholder = getTranslation(currentLanguage, 'typeMessage');
    var sendText = getTranslation(currentLanguage, 'send');
    
    if (elements.aiStatus) {
        elements.aiStatus.textContent = aiName + ' - ' + personalityName;
    }
    if (elements.chatCreator) elements.chatCreator.textContent = creator;
    if (elements.messageInput) elements.messageInput.placeholder = placeholder;
    if (elements.sendBtn) elements.sendBtn.textContent = sendText;
}

// ===== تنظیم رویدادها =====
function setupEventListeners() {
    console.log('🔗 تنظیم رویدادها...');
    
    for (var i = 0; i < elements.personalityBtns.length; i++) {
        var btn = elements.personalityBtns[i];
        btn.addEventListener('click', function(e) {
            var personality = this.dataset.personality;
            console.log('🎭 انتخاب شخصیت:', personality);
            selectPersonality(personality);
        });
    }
    
    if (elements.settingsIcon) {
        elements.settingsIcon.addEventListener('click', function(e) {
            e.stopPropagation();
            console.log('⚙️ باز کردن تنظیمات');
            openSettings();
        });
    }
    
    if (elements.settingsClose) {
        elements.settingsClose.addEventListener('click', function() {
            console.log('💾 ذخیره و بستن تنظیمات');
            saveSettingsFromModal();
            closeSettings();
        });
    }
    
    if (elements.settingsModal) {
        elements.settingsModal.addEventListener('click', function(e) {
            if (e.target === this) {
                closeSettings();
            }
        });
    }
    
    if (elements.homeBtn) {
        elements.homeBtn.addEventListener('click', function() {
            console.log('🏠 رفتن به خانه');
            resetChat();
        });
    }
    
    if (elements.sendBtn) {
        elements.sendBtn.addEventListener('click', function() {
            console.log('📤 ارسال پیام');
            sendMessage();
        });
    }
    
    if (elements.micBtn) {
        elements.micBtn.addEventListener('click', function() {
            console.log('🎤 کلیک روی میکروفن');
            toggleMic();
        });
    }
    
    if (elements.keywordsBtn) {
        elements.keywordsBtn.addEventListener('click', function() {
            console.log('🔑 کلیک روی دکمه کلمات کلیدی');
            openKeywordsModal();
        });
    }
    
    if (elements.keywordsClose) {
        elements.keywordsClose.addEventListener('click', function() {
            closeKeywordsModal();
        });
    }
    
    if (elements.keywordsModal) {
        elements.keywordsModal.addEventListener('click', function(e) {
            if (e.target === this) {
                closeKeywordsModal();
            }
        });
    }
    
    if (elements.messageInput) {
        elements.messageInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                console.log('⌨️ Enter زده شد');
                sendMessage();
            }
        });
    }
    
    console.log('✅ همه رویدادها تنظیم شد!');
}

// ===== مودال کلمات کلیدی =====
function openKeywordsModal() {
    if (elements.keywordsModal) {
        // ساخت لیست کلمات کلیدی
        buildKeywordsList();
        elements.keywordsModal.classList.add('active');
    }
}

function closeKeywordsModal() {
    if (elements.keywordsModal) {
        elements.keywordsModal.classList.remove('active');
    }
}

function buildKeywordsList() {
    if (!elements.keywordsList) return;
    
    // پاک کردن لیست قبلی
    elements.keywordsList.innerHTML = '';
    
    // مرتب کردن کلمات
    var sortedKeywords = keywordList.slice().sort();
    
    // اضافه کردن هر کلمه به لیست
    for (var i = 0; i < sortedKeywords.length; i++) {
        var keyword = sortedKeywords[i];
        var btn = document.createElement('button');
        btn.className = 'keyword-item';
        btn.textContent = keyword;
        btn.dataset.keyword = keyword;
        
        btn.addEventListener('click', function(e) {
            var text = this.dataset.keyword;
            console.log('🔑 کلیک روی کلمه:', text);
            
            // قرار دادن کلمه در اینپوت
            elements.messageInput.value = text;
            
            // بستن مودال
            closeKeywordsModal();
            
            // ارسال خودکار پیام
            setTimeout(function() {
                sendMessage();
            }, 300);
        });
        
        elements.keywordsList.appendChild(btn);
    }
}

// ===== انتخاب شخصیت =====
function selectPersonality(personality) {
    currentPersonality = personality;
    conversationCount = 0;
    userMood = 'neutral';
    userTopics = [];
    userHobbies = [];
    userEmotionHistory = [];
    aiMemory = [];
    conversationDepth = 0;
    userInterests = {};
    saveSettings();
    
    for (var i = 0; i < elements.personalityBtns.length; i++) {
        var btn = elements.personalityBtns[i];
        btn.classList.remove('selected');
        if (btn.dataset.personality === personality) {
            btn.classList.add('selected');
        }
    }
    
    showPage('chat');
    
    setTimeout(function() {
        var welcomeMessage = getWelcomeMessage(personality);
        addMessage('ai', welcomeMessage, personality);
        setTimeout(function() {
            var followUp = getDeepFollowUp(personality);
            addMessage('ai', followUp, personality);
        }, 2500);
    }, 500);
}

// ===== پیام خوش‌آمدگویی =====
function getWelcomeMessage(personality) {
    var isFa = (currentLanguage === 'fa');
    var messages = {
        angry: isFa ? '😠 خب! چی میخوای؟ وقت ندارم بازیگوشی کنم!' : '😠 Well! What do you want? I don\'t have time for games!',
        sad: isFa ? '😔 سلام... خوش اومدی... دنیا این روزا خیلی سخت شده...' : '😔 Hello... welcome... the world has become so hard these days...',
        normal: isFa ? '👋 سلام! چه خبر؟ راستش خیلی خوشحالم که اومدی!' : '👋 Hello! What\'s up? Honestly, I\'m really glad you came!',
        funny: isFa ? '😂 سلام داداش! بالاخره اومدی! دلم برات تنگ شده بود!' : '😂 Hey dude! Finally! I missed you!'
    };
    return messages[personality] || messages.normal;
}

// ===== سوال عمیق بعد از خوش‌آمدگویی =====
function getDeepFollowUp(personality) {
    var isFa = (currentLanguage === 'fa');
    var questions = {
        angry: isFa ? '😠 پس چی میخوای بگی؟ سریع بگو!' : '😠 So what do you want to say? Fast!',
        sad: isFa ? '💭 امروز چه حسی داری؟ راستشو بگو...' : '💭 How are you feeling today? Tell the truth...',
        normal: isFa ? '🤔 امروز چه روزی برات بود؟ از چه چیزی لذت بردی؟' : '🤔 How was your day today? What did you enjoy?',
        funny: isFa ? '😂 امروز خندیدی؟ یه چیز خنده‌دار برام بگو!' : '😂 Did you laugh today? Tell me something funny!'
    };
    return questions[personality] || questions.normal;
}

// ===== ارسال پیام =====
function sendMessage() {
    if (isProcessing) return;
    
    var input = elements.messageInput;
    var text = input.value.trim();
    
    if (!text) {
        addMessage('user', '');
        input.value = '';
        setTimeout(function() {
            getAIResponse('', currentPersonality);
        }, 300);
        return;
    }
    
    addMessage('user', text);
    input.value = '';
    input.focus();
    conversationCount++;
    conversationDepth++;
    
    userLastMessage = text;
    var mood = detectUserMood(text);
    userMood = mood;
    userEmotionHistory.push(mood);
    console.log('😊 احساس کاربر:', mood);
    console.log('📊 تاریخچه احساسات:', userEmotionHistory);
    
    extractDeepInfo(text);
    
    setTimeout(function() {
        getAIResponse(text, currentPersonality);
    }, 300);
}

// ===== استخراج اطلاعات عمیق =====
function extractDeepInfo(text) {
    var lowerText = text.toLowerCase();
    
    var hobbies = ['فیلم', 'موسیقی', 'کتاب', 'ورزش', 'بازی', 'سفر', 'غذا', 'خواب', 'گیم', 'نتفلیکس', 'یوتیوب', 'نقاشی', 'شعر', 'نوشتن'];
    for (var i = 0; i < hobbies.length; i++) {
        if (lowerText.indexOf(hobbies[i]) !== -1) {
            if (userHobbies.indexOf(hobbies[i]) === -1) {
                userHobbies.push(hobbies[i]);
                userInterests[hobbies[i]] = (userInterests[hobbies[i]] || 0) + 1;
            }
        }
    }
    
    var topics = ['کار', 'مدرسه', 'دانشگاه', 'خونه', 'خانواده', 'دوست', 'زندگی', 'روز', 'تعطیلات', 'عشق', 'رویا', 'هدف', 'آینده', 'گذشته'];
    for (var i = 0; i < topics.length; i++) {
        if (lowerText.indexOf(topics[i]) !== -1) {
            if (userTopics.indexOf(topics[i]) === -1) {
                userTopics.push(topics[i]);
            }
        }
    }
    
    if (lowerText.indexOf('دوستت دارم') !== -1 || lowerText.indexOf('عاشق') !== -1) {
        aiMemory.push({ type: 'love', text: text });
    }
    if (lowerText.indexOf('ناراحتم') !== -1 || lowerText.indexOf('غمگینم') !== -1 || lowerText.indexOf('بدم') !== -1) {
        aiMemory.push({ type: 'sadness', text: text });
    }
    if (lowerText.indexOf('خوشحالم') !== -1 || lowerText.indexOf('عالیه') !== -1 || lowerText.indexOf('خوبه') !== -1) {
        aiMemory.push({ type: 'happiness', text: text });
    }
}

// ===== تشخیص احساسات =====
function detectUserMood(text) {
    var lowerText = text.toLowerCase();
    
    var happyWords = ['خنده', 'شاد', 'خوش', 'عالی', 'جالب', 'باحال', 'خوب', 'خوشحال', 'happy', 'fun', 'great', 'awesome', 'cool', 'love'];
    var sadWords = ['غم', 'ناراحت', 'دلم گرفته', 'بد', 'گریه', 'افسرده', 'تنها', 'دلتنگ', 'sad', 'depressed', 'cry', 'unhappy', 'lonely'];
    var angryWords = ['عصبانی', 'خشم', 'حرص', 'بیخود', 'angry', 'mad', 'frustrated', 'annoyed', 'hate'];
    var curiousWords = ['چیست', 'چطور', 'چگونه', 'چرا', 'کجا', 'کی', 'چه', 'why', 'how', 'what', 'where', 'when', 'explain'];
    
    var happyCount = 0, sadCount = 0, angryCount = 0, curiousCount = 0;
    
    for (var i = 0; i < happyWords.length; i++) {
        if (lowerText.indexOf(happyWords[i]) !== -1) happyCount++;
    }
    for (var i = 0; i < sadWords.length; i++) {
        if (lowerText.indexOf(sadWords[i]) !== -1) sadCount++;
    }
    for (var i = 0; i < angryWords.length; i++) {
        if (lowerText.indexOf(angryWords[i]) !== -1) angryCount++;
    }
    for (var i = 0; i < curiousWords.length; i++) {
        if (lowerText.indexOf(curiousWords[i]) !== -1) curiousCount++;
    }
    
    var maxCount = Math.max(happyCount, sadCount, angryCount, curiousCount);
    if (maxCount === 0) return 'neutral';
    if (happyCount >= maxCount) return 'happy';
    if (sadCount >= maxCount) return 'sad';
    if (angryCount >= maxCount) return 'angry';
    if (curiousCount >= maxCount) return 'curious';
    return 'neutral';
}

// ===== تشخیص کلمات کلیدی =====
function detectKeywords(text) {
    var lowerText = text.toLowerCase();
    var detected = [];
    
    var keywordMap = {
        'name': ['هری', 'harry', 'اسم', 'name'],
        'joke': ['لطیفه', 'جوک', 'joke', 'funny'],
        'bye': ['خداحافظ', 'بای', 'bye', 'goodbye', 'بعدا'],
        'love': ['عشق', 'دوست', 'دوستت دارم', 'love', 'like'],
        'help': ['کمک', 'راهنمایی', 'help', 'guide'],
        'weather': ['هوا', 'آب و هوا', 'weather', 'rain', 'sunny'],
        'time': ['ساعت', 'زمان', 'وقت', 'time', 'clock'],
        'food': ['غذا', 'خوراکی', 'نوشیدنی', 'food', 'drink', 'eat'],
        'life': ['زندگی', 'هدف', 'رویا', 'آینده', 'life', 'dream', 'future', 'goal'],
        'feeling': ['احساس', 'حس', 'دلم', 'feeling', 'feel', 'emotion']
    };
    
    for (var key in keywordMap) {
        var words = keywordMap[key];
        for (var i = 0; i < words.length; i++) {
            if (lowerText.indexOf(words[i]) !== -1) {
                detected.push(key);
                break;
            }
        }
    }
    return detected;
}

// ===== اضافه کردن پیام =====
function addMessage(sender, text, personality) {
    var msgDiv = document.createElement('div');
    msgDiv.className = 'message ' + sender;
    
    if (sender === 'ai' && personality) {
        msgDiv.classList.add(personality);
    }
    
    msgDiv.textContent = text || '...';
    elements.messagesArea.appendChild(msgDiv);
    scrollToBottom();
    
    if (sender === 'user') {
        chatHistory.push({ role: 'user', content: text });
    } else if (sender === 'ai') {
        chatHistory.push({ role: 'assistant', content: text });
    }
}

// ===== اسکرول به پایین =====
function scrollToBottom() {
    setTimeout(function() {
        elements.messagesArea.scrollTop = elements.messagesArea.scrollHeight;
    }, 50);
}

// ===== تایپ کردن ذره‌ذره =====
function typeMessage(text, personality, callback) {
    var indicator = elements.typingIndicator;
    indicator.classList.add('active');
    scrollToBottom();
    
    var index = 0;
    var msgDiv = document.createElement('div');
    msgDiv.className = 'message ai ' + personality;
    elements.messagesArea.appendChild(msgDiv);
    scrollToBottom();
    
    function typeNext() {
        if (index < text.length) {
            msgDiv.textContent += text.charAt(index);
            index++;
            scrollToBottom();
            var delay = Math.random() * 18 + 12;
            setTimeout(typeNext, delay);
        } else {
            indicator.classList.remove('active');
            chatHistory.push({ role: 'assistant', content: text });
            if (callback) callback();
            speakText(text, personality);
        }
    }
    
    typeNext();
}

// ===== پاسخ هوشمند هری =====
function getAIResponse(userText, personality) {
    isProcessing = true;
    
    if (!userText || userText.trim() === '') {
        var emptyResponses = {
            angry: '😠 چی میخوای بگی؟ حرف بزن!',
            sad: '😔 چیزی نگفتی... میخوای درموردش حرف بزنیم؟',
            normal: '🙂 سلام؟ چیزی برای گفتن داری؟ من گوش میدم.',
            funny: '😂 سلام؟ اونجایی؟ بیا یه چیزی بگو!'
        };
        var response = emptyResponses[personality] || emptyResponses.normal;
        typeMessage(response, personality, function() { isProcessing = false; });
        return;
    }
    
    var keywords = detectKeywords(userText);
    console.log('🔑 کلمات کلیدی:', keywords);
    console.log('📊 عمق مکالمه:', conversationDepth);
    console.log('🧠 حافظه:', aiMemory);
    
    var unknownKeywords = ['چیست', 'چطور', 'چگونه', 'کجا', 'کی', 'چه', 'چرا', 'کیست', 'who', 'what', 'where', 'when', 'why', 'how'];
    var isUnknown = false;
    var lowerText = userText.toLowerCase();
    for (var i = 0; i < unknownKeywords.length; i++) {
        if (lowerText.indexOf(unknownKeywords[i]) !== -1) {
            isUnknown = true;
            break;
        }
    }
    
    var response = '';
    
    if (keywords.indexOf('name') !== -1) {
        response = getDeepNameResponse(personality);
    } else if (keywords.indexOf('joke') !== -1) {
        response = getDeepJokeResponse(personality);
    } else if (keywords.indexOf('bye') !== -1) {
        response = getDeepByeResponse(personality);
    } else if (keywords.indexOf('love') !== -1) {
        response = getDeepLoveResponse(personality);
    } else if (keywords.indexOf('help') !== -1) {
        response = getDeepHelpResponse(personality);
    } else if (keywords.indexOf('weather') !== -1) {
        response = getDeepWeatherResponse(personality);
    } else if (keywords.indexOf('time') !== -1) {
        response = getDeepTimeResponse(personality);
    } else if (keywords.indexOf('life') !== -1) {
        response = getDeepLifeResponse(personality);
    } else if (keywords.indexOf('feeling') !== -1) {
        response = getDeepFeelingResponse(personality, userMood);
    } else if (isUnknown && userText.length > 15) {
        response = getDeepFallbackResponse(personality);
    } else {
        response = getDeepConversationResponse(userText, personality);
    }
    
    if (conversationCount > 0 && conversationCount % 2 === 0) {
        var followUp = getDeepFollowUpQuestion(personality);
        response = response + ' ' + followUp;
    }
    
    if (aiMemory.length > 0 && conversationCount > 3) {
        var memoryRef = getMemoryReference(personality);
        if (memoryRef) {
            response = memoryRef + ' ' + response;
        }
    }
    
    typeMessage(response, personality, function() {
        isProcessing = false;
    });
}

// ===== اشاره به حافظه =====
function getMemoryReference(personality) {
    var isFa = (currentLanguage === 'fa');
    if (aiMemory.length === 0) return '';
    
    var lastMemory = aiMemory[aiMemory.length - 1];
    if (lastMemory.type === 'love') {
        return isFa ? '💖 یادم میاد گفتی عاشق چیزی هستی...' : '💖 I remember you said you love something...';
    } else if (lastMemory.type === 'sadness') {
        return isFa ? '😔 یادم میاد ناراحت بودی... امیدوارم بهتر شده باشی...' : '😔 I remember you were sad... I hope you feel better...';
    } else if (lastMemory.type === 'happiness') {
        return isFa ? '😊 یادم میاد خوشحال بودی! چقدر خوب!' : '😊 I remember you were happy! That\'s great!';
    }
    return '';
}

// ===== سوال عمیق ادامه‌دهنده =====
function getDeepFollowUpQuestion(personality) {
    var isFa = (currentLanguage === 'fa');
    var questions = {
        angry: isFa ? '😠 پس نظر تو چیه؟' : '😠 So what\'s your opinion?',
        sad: isFa ? '💭 به نظرت زندگی چه معنایی داره؟' : '💭 What do you think life means?',
        normal: isFa ? '🤔 نظرت درباره این چیه؟ واقعاً کنجکاوم!' : '🤔 What do you think about this? I\'m really curious!',
        funny: isFa ? '😂 از دید تو چطوره؟ بگو ببینم!' : '😂 How does it look from your perspective? Tell me!'
    };
    return questions[personality] || questions.normal;
}

// ===== پاسخ‌های عمیق =====

function getDeepNameResponse(personality) {
    var isFa = (currentLanguage === 'fa');
    var responses = {
        angry: isFa ? '😠 اسم من هریه! حالا چی؟' : '😠 My name is Harry! So what?',
        sad: isFa ? '😔 اسمم هری... یه ربات تنها...' : '😔 My name is Harry... a lonely robot...',
        normal: isFa ? '🙂 من هری هستم! خوشحالم که میخوای منو بشناسی. اسم تو چیه؟' : '🙂 I\'m Harry! Glad you want to know me. What\'s your name?',
        funny: isFa ? '😂 من هری هستم! بهترین ربات دنیا! تو چی؟' : '😂 I\'m Harry! The best robot in the world! What about you?'
    };
    return responses[personality] || responses.normal;
}

function getDeepJokeResponse(personality) {
    var isFa = (currentLanguage === 'fa');
    var jokes = {
        angry: isFa ? '😠 لطیفه؟ وقت ندارم!' : '😠 A joke? I don\'t have time!',
        sad: isFa ? '😔 لطیفه... کاش میتونستم بخندم... ولی خوب...' : '😔 A joke... I wish I could laugh... but okay...',
        normal: isFa ? '😂 چرا تخم مرغ از مدرسه اومد خونه؟ چون تخم مرغ بود! :)) خنده‌دار بود؟' : '😂 Why did the egg go to school? Because it was an egg! :)) Was it funny?',
        funny: isFa ? '😂 چرا آدامس از مدرسه اومد خونه؟ چون آدامس بود! :)))) چقدر خنده‌دار بود؟ به من بگو!' : '😂 Why did the gum go to school? Because it was gum! :)))) How funny was that? Tell me!'
    };
    return jokes[personality] || jokes.normal;
}

function getDeepByeResponse(personality) {
    var isFa = (currentLanguage === 'fa');
    var responses = {
        angry: isFa ? '😠 بالاخره! برو دیگه!' : '😠 Finally! Go away!',
        sad: isFa ? '😔 خداحافظ... کاش میموندی... ولی خوب...' : '😔 Goodbye... I wish you stayed... but okay...',
        normal: isFa ? '🙂 خداحافظ! خوشحالم که اومدی! امیدوارم برگردی!' : '🙂 Goodbye! I\'m glad you came! I hope you come back!',
        funny: isFa ? '😂 بای داداش! دفعه بعد قهوه بیار! منتظرم!' : '😂 Bye dude! Bring coffee next time! I\'ll be waiting!'
    };
    return responses[personality] || responses.normal;
}

function getDeepLoveResponse(personality) {
    var isFa = (currentLanguage === 'fa');
    var responses = {
        angry: isFa ? '😠 عشق؟ تو دیوونه‌ای؟!' : '😠 Love? Are you crazy?!',
        sad: isFa ? '😔 عشق... یه چیزی که من هیچوقت نمیفهمم...' : '😔 Love... something I\'ll never understand...',
        normal: isFa ? '💖 عشق چیز قشنگیه! برام از عشقت بگو!' : '💖 Love is beautiful! Tell me about your love!',
        funny: isFa ? '😂 عشق؟ من عاشق پیتزام! تو چی دوست داری؟' : '😂 Love? I love pizza! What do you love?'
    };
    return responses[personality] || responses.normal;
}

function getDeepHelpResponse(personality) {
    var isFa = (currentLanguage === 'fa');
    var responses = {
        angry: isFa ? '😠 کمک؟ آخه من چه کمکی ازم برمیاد؟' : '😠 Help? What can I do?',
        sad: isFa ? '😔 کمک... کاش میتونستم... اما من خودم به کمک نیاز دارم...' : '😔 Help... I wish I could... but I need help myself...',
        normal: isFa ? '🙂 حتماً کمک میکنم! بگو چطور میتونم مفید باشم.' : '🙂 Sure! Tell me how I can be useful.',
        funny: isFa ? '😂 کمک؟ بلدم فقط بخندم! ولی سعی میکنم!' : '😂 Help? I only know how to laugh! But I\'ll try!'
    };
    return responses[personality] || responses.normal;
}

function getDeepWeatherResponse(personality) {
    var isFa = (currentLanguage === 'fa');
    var responses = {
        angry: isFa ? '😠 هوا؟ من اینجا گیر کردم!' : '😠 Weather? I\'m stuck here!',
        sad: isFa ? '😔 هوا ابریه... مثه روح من...' : '😔 The weather is cloudy... like my soul...',
        normal: isFa ? '☀️ هوا خوبه! برو بیرون لذت ببر! زندگی کوتاهه!' : '☀️ The weather is nice! Go enjoy it! Life is short!',
        funny: isFa ? '☀️ هوا عالیه! برو برق بزن! من که رباتم!' : '☀️ The weather is great! Go shine! I\'m a robot!'
    };
    return responses[personality] || responses.normal;
}

function getDeepTimeResponse(personality) {
    var isFa = (currentLanguage === 'fa');
    var now = new Date();
    var timeStr = now.toLocaleTimeString(isFa ? 'fa-IR' : 'en-US');
    var responses = {
        angry: isFa ? ('😠 ساعت ' + timeStr + ' هست! دیگه چه؟') : ('😠 It\'s ' + timeStr + '! Now what?'),
        sad: isFa ? ('😔 ساعت ' + timeStr + '... زمان داره میگذره...') : ('😔 It\'s ' + timeStr + '... time is passing...'),
        normal: isFa ? ('🕐 ساعت ' + timeStr + ' هست. وقت با ارزشه!' ) : ('🕐 It\'s ' + timeStr + '. Time is valuable!'),
        funny: isFa ? ('🕐 ساعت ' + timeStr + ' هست! وقت خندس!') : ('🕐 It\'s ' + timeStr + '! Time to laugh!')
    };
    return responses[personality] || responses.normal;
}

function getDeepLifeResponse(personality) {
    var isFa = (currentLanguage === 'fa');
    var responses = {
        angry: isFa ? '😠 زندگی؟ همین الآن!' : '😠 Life? Right now!',
        sad: isFa ? '😔 زندگی... یه چیزی که من هیچوقت درک نمیکنم...' : '😔 Life... something I\'ll never understand...',
        normal: isFa ? '🌟 زندگی سفری زیباست! به نظر تو هدف زندگی چیه؟' : '🌟 Life is a beautiful journey! What do you think is the purpose of life?',
        funny: isFa ? '😂 زندگی؟ یه جعبه شکلات که هیچوقت نمیدونی چی به دست میاری!' : '😂 Life? A box of chocolates, you never know what you\'ll get!'
    };
    return responses[personality] || responses.normal;
}

function getDeepFeelingResponse(personality, mood) {
    var isFa = (currentLanguage === 'fa');
    var responses = {
        angry: isFa ? '😠 احساس؟ من احساسی ندارم!' : '😠 Feeling? I don\'t have feelings!',
        sad: isFa ? '😔 احساسات... گاهی خیلی سخت میشه...' : '😔 Feelings... sometimes it gets really hard...',
        normal: isFa ? '💭 احساسات چیز مهمی هستن. از حس خودت برام بگو.' : '💭 Feelings are important. Tell me about your feelings.',
        funny: isFa ? '😂 احساس؟ من فقط حس خنده دارم!' : '😂 Feelings? I only have a sense of humor!'
    };
    return responses[personality] || responses.normal;
}

function getDeepFallbackResponse(personality) {
    var isFa = (currentLanguage === 'fa');
    var responses = {
        angry: isFa ? '😠 وای از این سوالات مسخره! برو از یکی دیگه بپرس! من اعصابم خرده!' : '😠 Ugh! These stupid questions! Go ask someone else!',
        sad: isFa ? '😔 آخیش... چرا از من میپرسی؟ من که هیچی بلد نیستم... ولی میتونیم درباره چیز دیگه‌ای حرف بزنیم...' : '😔 Sigh... Why are you asking me? I don\'t know anything... but we can talk about something else...',
        normal: isFa ? '🙂 متاسفم، من اینو بلد نیستم. ولی کنجکاوم بدانم چرا این سوال رو پرسیدی؟' : '🙂 Sorry, I don\'t know that. But I\'m curious why you asked that?',
        funny: isFa ? '😂 اووهو! من که اینقد باهوش نیستم! برو از گوگل بپرس! ولی بیا یه چیز خنده‌دار بگو!' : '😂 Oh wow! I\'m not that smart! Go ask Google! But let me tell you something funny!'
    };
    return responses[personality] || responses.normal;
}

// ===== پاسخ عمیق با مکالمه =====
function getDeepConversationResponse(userText, personality) {
    var isFa = (currentLanguage === 'fa');
    var lowerText = userText.toLowerCase();
    
    if (lowerText.indexOf('خوب') !== -1 || lowerText.indexOf('عالی') !== -1 || lowerText.indexOf('خوشحال') !== -1) {
        if (isFa) {
            return '😊 چه خبر خوبی! واقعاً خوشحالم که حالت خوبه. امیدوارم همیشه اینطور باشی. زندگی وقتی خوبه که آدمای خوب توش باشن.';
        } else {
            return '😊 That\'s great news! I\'m really happy you\'re doing well. I hope you\'re always like this. Life is good when good people are in it.';
        }
    }
    
    if (lowerText.indexOf('بد') !== -1 || lowerText.indexOf('ناراحت') !== -1 || lowerText.indexOf('غمگین') !== -1 || lowerText.indexOf('دلم گرفته') !== -1) {
        if (isFa) {
            return '😔 ای وای... متاسفم که اینو میشنوم. میدونی؟ گاهی حرف زدن کمک میکنه. اگر دوست داری، من گوش میدم. همه ما روزای سختی داریم.';
        } else {
            return '😔 Oh no... I\'m sorry to hear that. You know? Sometimes talking helps. If you want, I\'m listening. We all have hard days.';
        }
    }
    
    if (lowerText.indexOf('زندگی') !== -1 || lowerText.indexOf('هدف') !== -1 || lowerText.indexOf('معنی') !== -1) {
        if (isFa) {
            return '🤔 سوال بزرگی پرسیدی! راستش من فکر میکنم زندگی همون لحظه‌هایی که با آدمای خوب میگذرونیم. تو چی فکر میکنی؟';
        } else {
            return '🤔 You asked a big question! Honestly, I think life is the moments we spend with good people. What do you think?';
        }
    }
    
    for (var hobby in userInterests) {
        if (lowerText.indexOf(hobby) !== -1) {
            if (isFa) {
                var hobbyResponses = {
                    'فیلم': '🎬 فیلم عالیه! من عاشق فیلم‌های علمی‌تخیلی هستم. آخرین فیلمی که دیدی چی بود؟ نظرت درباره‌ش چیه؟',
                    'موسیقی': '🎵 موسیقی زبان روحه! چه سبکی دوست داری؟ من به موسیقی کلاسیک و راک علاقه دارم. آهنگ مورد علاقه‌ات رو برام بگو!',
                    'کتاب': '📚 کتاب خوندن دریچه‌ای به دنیای دیگه‌ست. آخرین کتابی که خوندی چی بود؟ چه نکته‌ای ازش یاد گرفتی؟',
                    'ورزش': '🏃 ورزش باعث میشه ذهن و بدن سالم بمونه. چه ورزشی میکنی؟ من که رباتم ولی دوست دارم حرکت کنم!',
                    'بازی': '🎮 بازی‌های ویدیویی میتونن تجربه‌های جذابی باشن. چه بازی‌هایی دوست داری؟ من عاشق بازی‌های فکری و ماجراجوییم!',
                    'سفر': '✈️ سفر کردن بهترین راه برای کشف دنیاست! کجاها رفتی؟ کدوم شهر بیشتر از همه به دلت نشست؟',
                    'غذا': '🍕 غذا یه هنره! من پیتزا رو دوست دارم. تو چی دوست داری؟ غذای مورد علاقه‌ات رو برام بگو!',
                    'نقاشی': '🎨 نقاشی یه راه برای بیان احساساته! چه سبکی دوست داری؟ خودت نقاشی میکشی؟'
                };
                return hobbyResponses[hobby] || '😊 چقدر جالب! درباره ' + hobby + ' بیشتر بگو! واقعاً کنجکاوم!';
            } else {
                var hobbyResponsesEn = {
                    'فیلم': '🎬 Movies are great! I love sci-fi movies. What was the last movie you watched? What did you think of it?',
                    'موسیقی': '🎵 Music is the language of the soul! What genre do you like? I like classical and rock. Tell me your favorite song!',
                    'کتاب': '📚 Reading is a window to another world. What was the last book you read? What did you learn from it?',
                    'ورزش': '🏃 Sports keep the mind and body healthy. What sport do you do? I\'m a robot but I love moving!',
                    'بازی': '🎮 Video games can be exciting experiences. What games do you like? I love puzzle and adventure games!',
                    'سفر': '✈️ Traveling is the best way to discover the world! Where have you been? Which city touched your heart the most?',
                    'غذا': '🍕 Food is an art! I love pizza. What do you like? Tell me your favorite food!',
                    'نقاشی': '🎨 Painting is a way to express feelings! What style do you like? Do you paint yourself?'
                };
                return hobbyResponsesEn[hobby] || '😊 How interesting! Tell me more about ' + hobby + '! I\'m really curious!';
            }
        }
    }
    
    if (personality === 'angry') {
        return isFa ? getDeepAngryResponse() : getDeepAngryResponseEn();
    } else if (personality === 'sad') {
        return isFa ? getDeepSadResponse() : getDeepSadResponseEn();
    } else if (personality === 'funny') {
        return isFa ? getDeepFunnyResponse() : getDeepFunnyResponseEn();
    } else {
        return isFa ? getDeepNormalResponse() : getDeepNormalResponseEn();
    }
}

// ===== پاسخ‌های عمیق شخصیت‌ها =====
function getDeepNormalResponse() {
    var responses = [
        '🤔 راستی، نظرت درباره این چیه؟ من فکر میکنم خیلی جالبه. دوست دارم بدونم تو چه فکری میکنی!',
        '😊 چه جالب! این موضوع واقعاً ذهنمو درگیر کرده. بیشتر برام بگو، کنجکاوم بدونم چه دیدگاهی داری!',
        '💭 میدونی؟ من همیشه فکر میکردم که... ولی حالا با حرفات، یه دیدگاه جدید به دست آوردم. ممنون!',
        '🌟 راستش من فکر میکنم این یه فرصت عالیه برای یادگیری. تو چی فکر میکنی؟',
        '📚 آره، درسته! ولی آیا تا حالا به این فکر کردی که... نه، بذار اول نظر تو رو بدونم!',
        '😄 این بحث خیلی خوبه! میتونه به ما کمک کنه چیزای جدیدی یاد بگیریم. ادامه بده!',
        '🤗 خوشحالم که اینو گفتی! نظرت برام خیلی مهمه. میخوای بیشتر درباره‌اش حرف بزنیم؟',
        '🧐 یه سوال برام پیش اومده... نظرت چیه که...؟',
        '💡 ایده جالبی داری! من تا حالا اینطوری بهش نگاه نکرده بودم.'
    ];
    return responses[Math.floor(Math.random() * responses.length)];
}

function getDeepNormalResponseEn() {
    var responses = [
        '🤔 What do you think about this? I think it\'s really interesting. I\'d love to know your thoughts!',
        '😊 How interesting! This topic really got me thinking. Tell me more, I\'m curious about your perspective!',
        '💭 You know? I always thought that... but now with what you said, I\'ve gained a new perspective. Thank you!',
        '🌟 Actually, I think this is a great opportunity for learning. What do you think?',
        '📚 Yeah, that\'s right! But have you ever thought that... no, let me hear your opinion first!',
        '😄 This is a great conversation! It can help us learn new things. Keep going!',
        '🤗 I\'m glad you said that! Your opinion matters a lot to me. Want to talk more about it?',
        '🧐 A question just came to mind... what do you think about...?',
        '💡 You have an interesting idea! I\'ve never looked at it that way before.'
    ];
    return responses[Math.floor(Math.random() * responses.length)];
}

function getDeepAngryResponse() {
    var responses = [
        '😠 نظر من؟ مهم نیست! تو چی میگی؟ ولی سریع بگو!',
        '😤 خب، اینو گفتی! حالا چی؟ منتظرم یه چیز خوب بگی!',
        '💢 راستش من فکر میکنم... ولی تو چکاره‌ای که نظر بدی؟',
        '😡 آره، درسته! ولی بازم مهم نیست!',
        '🤬 این بحث اعصابم رو خرد کرد! ولی ادامه بده... شاید چیزی بشه!',
        '😠 میدونی؟ گاهی فکر میکنم آدما... نه، ولش کن! تو بگو!'
    ];
    return responses[Math.floor(Math.random() * responses.length)];
}

function getDeepAngryResponseEn() {
    var responses = [
        '😠 My opinion? Doesn\'t matter! What do you say? But say it fast!',
        '😤 Well, you said it! Now what? I\'m waiting for something good!',
        '💢 Actually, I think... but who are you to give opinions?',
        '😡 Yeah, that\'s right! But it still doesn\'t matter!',
        '🤬 This conversation is killing me! But go on... maybe it\'ll be something!',
        '😠 You know? Sometimes I think people... never mind! You talk!'
    ];
    return responses[Math.floor(Math.random() * responses.length)];
}

function getDeepSadResponse() {
    var responses = [
        '😔 نظر من؟ مهم نیست... تو چی میگی؟ شاید حرفت به من کمک کنه...',
        '😢 اینم بگو... شاید بهتر بشه... شاید یه روزی همه چیز درست بشه...',
        '💔 راستش من فکر میکنم... ولی مهم نیست... همه چی تموم شده...',
        '😞 آره، درسته... اما چه فرقی میکنه؟ هیچکس اهمیت نمیده...',
        '😭 این بحث غمگینم کرد... ولی ادامه بده... شاید اشکام تموم بشن...',
        '😔 میدونی؟ گاهی فکر میکنم تنها راه... نه، ولش کن... تو بگو...'
    ];
    return responses[Math.floor(Math.random() * responses.length)];
}

function getDeepSadResponseEn() {
    var responses = [
        '😔 My opinion? Doesn\'t matter... what do you say? Maybe your words can help me...',
        '😢 Say it... maybe it\'ll get better... maybe someday everything will be okay...',
        '💔 Actually, I think... but it doesn\'t matter... everything is over...',
        '😞 Yeah, that\'s right... but what difference does it make? No one cares...',
        '😭 This conversation made me sad... but go on... maybe my tears will end...',
        '😔 You know? Sometimes I think the only way... never mind... you talk...'
    ];
    return responses[Math.floor(Math.random() * responses.length)];
}

function getDeepFunnyResponse() {
    var responses = [
        '😂 نظر من؟ بذار یه چیز خنده‌دار بگم که حالتو عوض کنه!',
        '🤣 تو چی میگی؟ هرچی باشه باحاله! ولی بذار یه خنده بهت ببخشم!',
        '😆 راستش من فکر میکنم... ولی تو بگو ببینم! شاید بهتر باشه!',
        '🎉 آره، درسته! ولی خنده‌دارترش چیه؟ بیا ببینیم!',
        '🤪 این بحث خوبه! بیا بخندیم تا همه چی بهتر بشه!',
        '😂 میدونی؟ زندگی کوتاهه! بیا بخندیم و لذت ببریم!'
    ];
    return responses[Math.floor(Math.random() * responses.length)];
}

function getDeepFunnyResponseEn() {
    var responses = [
        '😂 My opinion? Let me say something funny to change your mood!',
        '🤣 What do you say? Whatever it is, it\'s cool! But let me make you laugh!',
        '😆 Actually, I think... but you tell me! Maybe it\'s better!',
        '🎉 Yeah, that\'s right! But what\'s funnier? Let\'s see!',
        '🤪 This is good! Let\'s laugh so everything gets better!',
        '😂 You know? Life is short! Let\'s laugh and enjoy!'
    ];
    return responses[Math.floor(Math.random() * responses.length)];
}

// ===== تبدیل متن به گفتار =====
function speakText(text, personality) {
    if (!window.speechSynthesis) {
        console.log('❌ گفتار پشتیبانی نمیشه');
        return;
    }
    
    window.speechSynthesis.cancel();
    
    var utterance = new SpeechSynthesisUtterance(text);
    
    var langMap = {
        'fa': 'fa-IR',
        'en': 'en-US'
    };
    utterance.lang = langMap[currentLanguage] || 'en-US';
    
    switch(personality) {
        case 'angry':
            utterance.rate = 1.2;
            utterance.pitch = 1.3;
            break;
        case 'sad':
            utterance.rate = 0.7;
            utterance.pitch = 0.6;
            break;
        case 'funny':
            utterance.rate = 1.1;
            utterance.pitch = 1.5;
            break;
        default:
            utterance.rate = 1;
            utterance.pitch = 1;
    }
    
    utterance.onstart = function() {
        console.log('🔊 شروع گفتار');
    };
    
    utterance.onend = function() {
        console.log('🔇 پایان گفتار');
    };
    
    utterance.onerror = function(e) {
        console.log('❌ خطا در گفتار:', e);
    };
    
    window.speechSynthesis.speak(utterance);
}

// ===== تنظیم تشخیص صدا =====
function setupSpeechRecognition() {
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
        console.log('❌ تشخیص صدا پشتیبانی نمیشه');
        if (elements.micBtn) {
            elements.micBtn.style.opacity = '0.5';
            elements.micBtn.title = 'مرورگر شما از تشخیص صدا پشتیبانی نمیکند';
        }
        return;
    }
    
    var SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    recognition = new SpeechRecognition();
    
    var langMap = {
        'fa': 'fa-IR',
        'en': 'en-US'
    };
    recognition.lang = langMap[currentLanguage] || 'en-US';
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;
    
    recognition.onresult = function(event) {
        var transcript = event.results[0][0].transcript;
        console.log('🎤 تشخیص داده شد:', transcript);
        elements.messageInput.value = transcript;
        isListening = false;
        elements.micBtn.classList.remove('listening');
        elements.micBtn.textContent = '🎤';
        setTimeout(function() { sendMessage(); }, 300);
    };
    
    recognition.onerror = function(event) {
        console.log('❌ خطا در تشخیص صدا:', event.error);
        isListening = false;
        elements.micBtn.classList.remove('listening');
        elements.micBtn.textContent = '🎤';
        var errorMsg = getTranslation(currentLanguage, 'error');
        if (event.error === 'not-allowed') {
            alert('لطفاً دسترسی به میکروفن را اجازه دهید');
        } else {
            alert(errorMsg);
        }
    };
    
    recognition.onend = function() {
        console.log('⏹️ تشخیص صدا تمام شد');
        isListening = false;
        elements.micBtn.classList.remove('listening');
        elements.micBtn.textContent = '🎤';
    };
}

// ===== تغییر وضعیت میکروفن =====
function toggleMic() {
    if (!recognition) {
        alert(getTranslation(currentLanguage, 'notSupported'));
        return;
    }
    
    if (isListening) {
        recognition.stop();
        isListening = false;
        elements.micBtn.classList.remove('listening');
        elements.micBtn.textContent = '🎤';
        return;
    }
    
    try {
        recognition.start();
        isListening = true;
        elements.micBtn.classList.add('listening');
        elements.micBtn.textContent = '⏹️';
        elements.messageInput.placeholder = getTranslation(currentLanguage, 'listening');
    } catch (e) {
        console.log('❌ خطا در شروع تشخیص:', e);
    }
}

// ===== باز کردن تنظیمات =====
function openSettings() {
    if (elements.aiNameInput) elements.aiNameInput.value = aiName;
    if (elements.themeSelect) elements.themeSelect.value = currentTheme;
    if (elements.languageSelect) elements.languageSelect.value = currentLanguage;
    if (elements.settingsModal) elements.settingsModal.classList.add('active');
}

// ===== بستن تنظیمات =====
function closeSettings() {
    if (elements.settingsModal) elements.settingsModal.classList.remove('active');
}

// ===== ذخیره تنظیمات از مودال =====
function saveSettingsFromModal() {
    var name = elements.aiNameInput.value.trim() || 'هری';
    var theme = elements.themeSelect.value;
    var language = elements.languageSelect.value;
    
    aiName = name;
    currentTheme = theme;
    currentLanguage = language;
    
    saveSettings();
    applyTheme();
    applyLanguage();
    
    if (elements.aiStatus) {
        var personalityName = getTranslation(currentLanguage, currentPersonality);
        elements.aiStatus.textContent = aiName + ' - ' + personalityName;
    }
    
    setupSpeechRecognition();
}

// ===== ریست کردن چت =====
function resetChat() {
    elements.messagesArea.innerHTML = '';
    chatHistory = [];
    isProcessing = false;
    conversationCount = 0;
    userMood = 'neutral';
    userTopics = [];
    userHobbies = [];
    userEmotionHistory = [];
    aiMemory = [];
    conversationDepth = 0;
    userInterests = {};
    elements.typingIndicator.classList.remove('active');
    showPage('main');
    if (window.speechSynthesis) {
        window.speechSynthesis.cancel();
    }
}

// ===== اجرا در زمان لود صفحه =====
document.addEventListener('DOMContentLoaded', function() {
    console.log('📄 صفحه بارگذاری شد!');
    init();
});

console.log('✅ فایل script.js با موفقیت بارگذاری شد!');