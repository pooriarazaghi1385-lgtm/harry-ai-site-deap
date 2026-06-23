// translations.js - دیکشنری کامل برای 8 زبان

const translations = {
    // فارسی (پیشفرض)
    fa: {
        title: "به هوش مصنوعی {name} خوش آمدید",
        subtitle: "برای شروع تجربه‌ای جذاب و مفرح، یکی از این شخصیت‌ها را انتخاب کنید",
        angry: "خشمگین",
        sad: "غمگین",
        normal: "عادی",
        funny: "شوخ",
        settings: "تنظیمات",
        home: "خانه",
        creator: "سازنده: پوریا رزاقی",
        aiName: "اسم هوش مصنوعی",
        defaultName: "هری",
        theme: "تم سایت",
        light: "روشن",
        dark: "تیره",
        language: "زبان",
        typeMessage: "پیام خود را بنویسید...",
        send: "ارسال",
        mic: "ضبط صدا",
        listening: "در حال گوش دادن...",
        clickMic: "برای شروع صحبت، روی میکروفن کلیک کنید",
        error: "خطا! دوباره تلاش کنید",
        notSupported: "مرورگر شما از تشخیص صدا پشتیبانی نمیکند",
        aiResponse: {
            angry: "با عصبانیت: {text}",
            sad: "با ناراحتی: {text}",
            normal: "{text}",
            funny: "با شوخی: {text}"
        },
        fallback: "برو از یکی دیگه بپرس من اینجا گیر افتادم",
        fallbackAngry: "وای از این سوالات مسخره! برو از یکی دیگه بپرس، من اعصابم خرده!",
        fallbackSad: "آخیش... چرا از من میپرسی؟ من که هیچی بلد نیستم... برو از یکی دیگه بپرس...",
        fallbackNormal: "متاسفم، من اینو بلد نیستم. لطفاً از شخص دیگری بپرسید.",
        fallbackFunny: "اوه هو! من که اینقد باهوش نیستم! برو از گوگل بپرس، شاید اون بلد باشه! 🤣"
    },
    
    // انگلیسی
    en: {
        title: "Welcome to {name} AI",
        subtitle: "Choose one of these personalities for an exciting experience",
        angry: "Angry",
        sad: "Sad",
        normal: "Normal",
        funny: "Funny",
        settings: "Settings",
        home: "Home",
        creator: "Creator: Pooria Razzaghi",
        aiName: "AI Name",
        defaultName: "Harry",
        theme: "Theme",
        light: "Light",
        dark: "Dark",
        language: "Language",
        typeMessage: "Type your message...",
        send: "Send",
        mic: "Voice input",
        listening: "Listening...",
        clickMic: "Click the mic to start speaking",
        error: "Error! Try again",
        notSupported: "Your browser doesn't support voice recognition",
        aiResponse: {
            angry: "Angrily: {text}",
            sad: "Sadly: {text}",
            normal: "{text}",
            funny: "Funny: {text}"
        },
        fallback: "Go ask someone else, I'm stuck here",
        fallbackAngry: "Ugh! These stupid questions! Go ask someone else, I'm losing my mind!",
        fallbackSad: "Sigh... Why are you asking me? I don't know anything... Go ask someone else...",
        fallbackNormal: "Sorry, I don't know that. Please ask someone else.",
        fallbackFunny: "Oh wow! I'm not that smart! Go ask Google, maybe they know! 🤣"
    },
    
    // چینی
    zh: {
        title: "欢迎来到 {name} 人工智能",
        subtitle: "选择这些角色之一，体验精彩",
        angry: "愤怒",
        sad: "悲伤",
        normal: "正常",
        funny: "幽默",
        settings: "设置",
        home: "主页",
        creator: "创作者：Pooria Razzaghi",
        aiName: "人工智能名称",
        defaultName: "哈利",
        theme: "主题",
        light: "明亮",
        dark: "黑暗",
        language: "语言",
        typeMessage: "输入您的消息...",
        send: "发送",
        mic: "语音输入",
        listening: "正在聆听...",
        clickMic: "点击麦克风开始说话",
        error: "错误！再试一次",
        notSupported: "您的浏览器不支持语音识别",
        aiResponse: {
            angry: "愤怒地：{text}",
            sad: "悲伤地：{text}",
            normal: "{text}",
            funny: "幽默地：{text}"
        },
        fallback: "去问别人吧，我卡在这里了",
        fallbackAngry: "哎呀！这些愚蠢的问题！去问别人吧，我要疯了！",
        fallbackSad: "唉... 你为什么要问我？我什么都不知道... 去问别人吧...",
        fallbackNormal: "抱歉，我不知道。请去问别人。",
        fallbackFunny: "哦哇！我没那么聪明！去问谷歌吧，也许他们知道！🤣"
    },
    
    // فرانسوی
    fr: {
        title: "Bienvenue à l'IA {name}",
        subtitle: "Choisissez l'une de ces personnalités pour une expérience passionnante",
        angry: "Fâché",
        sad: "Triste",
        normal: "Normal",
        funny: "Drôle",
        settings: "Paramètres",
        home: "Accueil",
        creator: "Créateur: Pooria Razzaghi",
        aiName: "Nom de l'IA",
        defaultName: "Harry",
        theme: "Thème",
        light: "Clair",
        dark: "Sombre",
        language: "Langue",
        typeMessage: "Écrivez votre message...",
        send: "Envoyer",
        mic: "Entrée vocale",
        listening: "Écoute...",
        clickMic: "Cliquez sur le micro pour parler",
        error: "Erreur! Réessayez",
        notSupported: "Votre navigateur ne prend pas en charge la reconnaissance vocale",
        aiResponse: {
            angry: "Avec colère: {text}",
            sad: "Avec tristesse: {text}",
            normal: "{text}",
            funny: "Avec humour: {text}"
        },
        fallback: "Va demander à quelqu'un d'autre, je suis coincé ici",
        fallbackAngry: "Ugh! Ces questions stupides! Va demander à quelqu'un d'autre, je perds la tête!",
        fallbackSad: "Soupir... Pourquoi tu me demandes? Je ne sais rien... Va demander à quelqu'un d'autre...",
        fallbackNormal: "Désolé, je ne sais pas. Veuillez demander à quelqu'un d'autre.",
        fallbackFunny: "Oh wow! Je ne suis pas si intelligent! Va demander à Google, peut-être qu'ils savent! 🤣"
    },
    
    // اسپانیایی
    es: {
        title: "Bienvenido a la IA {name}",
        subtitle: "Elige una de estas personalidades para una experiencia emocionante",
        angry: "Enojado",
        sad: "Triste",
        normal: "Normal",
        funny: "Divertido",
        settings: "Configuración",
        home: "Inicio",
        creator: "Creador: Pooria Razzaghi",
        aiName: "Nombre de la IA",
        defaultName: "Harry",
        theme: "Tema",
        light: "Claro",
        dark: "Oscuro",
        language: "Idioma",
        typeMessage: "Escribe tu mensaje...",
        send: "Enviar",
        mic: "Entrada de voz",
        listening: "Escuchando...",
        clickMic: "Haz clic en el micrófono para hablar",
        error: "Error! Intenta de nuevo",
        notSupported: "Tu navegador no soporta reconocimiento de voz",
        aiResponse: {
            angry: "Con enojo: {text}",
            sad: "Con tristeza: {text}",
            normal: "{text}",
            funny: "Con humor: {text}"
        },
        fallback: "Ve a preguntarle a alguien más, estoy atascado aquí",
        fallbackAngry: "Ugh! Estas preguntas estúpidas! Ve a preguntarle a alguien más, me estoy volviendo loco!",
        fallbackSad: "Suspiro... ¿Por qué me preguntas? No sé nada... Ve a preguntarle a alguien más...",
        fallbackNormal: "Lo siento, no sé eso. Por favor, pregúntale a alguien más.",
        fallbackFunny: "Oh wow! No soy tan inteligente! Ve a preguntarle a Google, tal vez ellos sepan! 🤣"
    },
    
    // ایتالیایی
    it: {
        title: "Benvenuto all'IA {name}",
        subtitle: "Scegli una di queste personalità per un'esperienza entusiasmante",
        angry: "Arrabbiato",
        sad: "Triste",
        normal: "Normale",
        funny: "Divertente",
        settings: "Impostazioni",
        home: "Home",
        creator: "Creatore: Pooria Razzaghi",
        aiName: "Nome dell'IA",
        defaultName: "Harry",
        theme: "Tema",
        light: "Chiaro",
        dark: "Scuro",
        language: "Lingua",
        typeMessage: "Scrivi il tuo messaggio...",
        send: "Invia",
        mic: "Input vocale",
        listening: "Ascoltando...",
        clickMic: "Clicca sul microfono per parlare",
        error: "Errore! Riprova",
        notSupported: "Il tuo browser non supporta il riconoscimento vocale",
        aiResponse: {
            angry: "Con rabbia: {text}",
            sad: "Con tristezza: {text}",
            normal: "{text}",
            funny: "Con umorismo: {text}"
        },
        fallback: "Vai a chiedere a qualcun altro, sono bloccato qui",
        fallbackAngry: "Ugh! Queste domande stupide! Vai a chiedere a qualcun altro, sto perdendo la testa!",
        fallbackSad: "Sospiro... Perché mi chiedi? Non so niente... Vai a chiedere a qualcun altro...",
        fallbackNormal: "Scusa, non lo so. Per favore, chiedi a qualcun altro.",
        fallbackFunny: "Oh wow! Non sono così intelligente! Vai a chiedere a Google, forse loro sanno! 🤣"
    },
    
    // هندی
    hi: {
        title: "{name} AI में आपका स्वागत है",
        subtitle: "एक रोमांचक अनुभव के लिए इनमें से एक व्यक्तित्व चुनें",
        angry: "क्रोधी",
        sad: "उदास",
        normal: "सामान्य",
        funny: "मजाकिया",
        settings: "सेटिंग्स",
        home: "होम",
        creator: "निर्माता: Pooria Razzaghi",
        aiName: "AI का नाम",
        defaultName: "हैरी",
        theme: "थीम",
        light: "हल्का",
        dark: "गहरा",
        language: "भाषा",
        typeMessage: "अपना संदेश लिखें...",
        send: "भेजें",
        mic: "आवाज इनपुट",
        listening: "सुन रहा हूँ...",
        clickMic: "बोलने के लिए माइक पर क्लिक करें",
        error: "त्रुटि! पुनः प्रयास करें",
        notSupported: "आपका ब्राउज़र वॉयस रिकग्निशन का समर्थन नहीं करता",
        aiResponse: {
            angry: "गुस्से से: {text}",
            sad: "उदासी से: {text}",
            normal: "{text}",
            funny: "मज़ाकिया: {text}"
        },
        fallback: "किसी और से पूछो, मैं यहाँ फंस गया हूँ",
        fallbackAngry: "उह! ये बेवकूफी भरे सवाल! किसी और से पूछो, मैं पागल हो रहा हूँ!",
        fallbackSad: "आह... तुम मुझसे क्यों पूछ रहे हो? मुझे कुछ नहीं पता... किसी और से पूछो...",
        fallbackNormal: "माफ करना, मुझे नहीं पता। कृपया किसी और से पूछें।",
        fallbackFunny: "ओह वाह! मैं इतना स्मार्ट नहीं हूँ! Google से पूछो, शायद वे जानते हों! 🤣"
    },
    
    // عربی
    ar: {
        title: "مرحباً بكم في {name} الذكاء الاصطناعي",
        subtitle: "اختر واحدة من هذه الشخصيات لتجربة مثيرة",
        angry: "غاضب",
        sad: "حزين",
        normal: "طبيعي",
        funny: "مضحك",
        settings: "الإعدادات",
        home: "الرئيسية",
        creator: "المبدع: Pooria Razzaghi",
        aiName: "اسم الذكاء الاصطناعي",
        defaultName: "هاري",
        theme: "المظهر",
        light: "فاتح",
        dark: "داكن",
        language: "اللغة",
        typeMessage: "اكتب رسالتك...",
        send: "إرسال",
        mic: "الإدخال الصوتي",
        listening: "يستمع...",
        clickMic: "انقر على الميكروفون لبدء التحدث",
        error: "خطأ! حاول مرة أخرى",
        notSupported: "متصفحك لا يدعم التعرف على الصوت",
        aiResponse: {
            angry: "بغضب: {text}",
            sad: "بحزن: {text}",
            normal: "{text}",
            funny: "بمزاح: {text}"
        },
        fallback: "اذهب واسأل شخصاً آخر، أنا عالق هنا",
        fallbackAngry: "آه! هذه الأسئلة الغبية! اذهب واسأل شخصاً آخر، أنا أفقد صوابي!",
        fallbackSad: "تنهيدة... لماذا تسألني؟ أنا لا أعرف شيئاً... اذهب واسأل شخصاً آخر...",
        fallbackNormal: "آسف، لا أعرف ذلك. من فضلك اسأل شخصاً آخر.",
        fallbackFunny: "يا للروعة! أنا لست بهذا الذكاء! اذهب واسأل جوجل، ربما هم يعرفون! 🤣"
    }
};

// تابع برای دریافت ترجمه با جایگزینی متغیرها
function getTranslation(lang, key, data = {}) {
    const langData = translations[lang] || translations.fa;
    let text = langData[key];
    
    if (!text) {
        // اگر کلید پیدا نشد، از فارسی استفاده کن
        text = translations.fa[key] || key;
    }
    
    // جایگزینی متغیرها مثل {name}
    for (let [k, v] of Object.entries(data)) {
        text = text.replace(new RegExp(`{${k}}`, 'g'), v);
    }
    
    return text;
}