document.addEventListener('DOMContentLoaded', () => {
    
    // === 1. НАСТРОЙКА FIREBASE ===
    // Твои реальные данные из консоли Firebase
    const firebaseConfig = {
        apiKey: "AIzaSyAjUS-ktnGlChFRMCrevCU4vmLkIpFYU_U",
        authDomain: "pray-app-ec7e3.firebaseapp.com",
        projectId: "pray-app-ec7e3",
        storageBucket: "pray-app-ec7e3.firebasestorage.app",
        messagingSenderId: "48559856304",
        appId: "1:48559856304:web:595af2a6d6e1f9eb687975"
    };

    // Инициализация Firebase
    try {
        // Проверяем, загрузилась ли библиотека (из index.html)
        if (typeof firebase !== 'undefined') {
            firebase.initializeApp(firebaseConfig);
            console.log("Firebase initialized successfully");
        } else {
            console.error("Firebase SDK not found. Check internet connection.");
        }
    } catch (e) {
        console.error("Firebase init error:", e);
    }

    // Получаем объекты авторизации, только если firebase загружен
    let auth, provider;
    if (typeof firebase !== 'undefined') {
        auth = firebase.auth();
        provider = new firebase.auth.GoogleAuthProvider();
    }


    // === 2. БАЗА МОЛИТВ ===
    const prayers = [
        "Lord, I pause in this moment to seek Your peace. Quiet the noise in my mind and help me to focus on Your presence. Let a sense of calm wash over me, removing all anxiety and stress. I trust that You are holding me right now. Amen.",
        "God, in the midst of a busy life, teach my soul to be still. Help me to breathe deeply and remember that You are in control. Remove the rush from my heart and replace it with Your steady rhythm. I choose to rest in Your assurance. Amen.",
        "Father, I release the tension I am carrying in my body and my spirit. I hand over the things I cannot control and the problems I cannot solve. Fill me with the lightness of Your grace. Let me feel the weight lift off my shoulders. Amen.",
        "Lord, when my emotions feel overwhelming, be my anchor. Steady my heart and give me a clear mind. Help me not to react out of fear or anger, but to respond with wisdom. Keep me grounded in Your truth. Amen.",
        "Dear God, make my heart a sanctuary where I can find rest. No matter what is happening around me, let me find safety in You. Guard my inner world from chaos and confusion. I find my shelter in Your love. Amen.",
        "Lord Almighty, I need Your strength right now. I feel my own energy fading, so I ask You to renew me. Remind me that I can do all things through You who strengthens me. Lift me up and help me to keep moving forward. Amen.",
        "God, give me the courage to face whatever this moment brings. Take away the fear of the unknown and replace it with faith. Help me to stand firm in my convictions and to act with bravery. I know I am never alone. Amen.",
        "Father, when the road feels long and difficult, give me the endurance to persevere. Help me not to give up when things get hard. Remind me that every step forward is a victory. Keep my eyes fixed on the purpose You have for me. Amen.",
        "Lord, I face obstacles that seem too big for me. I ask for Your power to overcome them. Turn these challenges into opportunities for growth. Show me the way around, over, or through this mountain. I trust in Your mighty power. Amen.",
        "Dear God, cover me with Your protection. Guard my mind from lies and my heart from discouragement. Let Your truth be my shield against negativity. I stand strong, knowing that You are fighting for me. Amen.",
        "Lord of Wisdom, I ask for guidance in my decisions. I don't want to lean on my own understanding. Open my eyes to see the right path and open my ears to hear Your voice. Grant me the discernment to choose what is best. Amen.",
        "Father, clear the fog from my mind. Help me to see my situation exactly as it is, without fear or bias. Give me a fresh perspective and a sharp mind to understand what I need to do next. Let Your light reveal the truth. Amen.",
        "God, help me to focus on what truly matters. Remove the distractions that waste my time and energy. Give me the discipline to attend to the tasks at hand with excellence. Let my actions be purposeful and effective. Amen.",
        "Lord, set a guard over my mouth. Before I speak, let me filter my words through love and kindness. Give me the wisdom to know when to speak and when to stay silent. Let my words bring life and healing to others. Amen.",
        "Dear God, help me to understand the people around me. Give me empathy to see things from their point of view. Where there is confusion, bring clarity; where there is conflict, bring peace. Make me an instrument of understanding. Amen.",
        "Lord, I thank You for the gift of life. Help me to stop and appreciate the blessings I have right now. For the air I breathe and the beat of my heart, I am grateful. Keep my heart thankful in all circumstances. Amen.",
        "Father, I choose to trust You with my life. Even when I don't see the full picture, I believe that You are good. I surrender my need to know everything and rest in the knowledge that You are leading me. My hope is in You. Amen.",
        "God, teach me to be content in this present moment. Help me not to wish my time away or envy what others have. Fill me with a satisfaction that comes from knowing You. Let me find joy in the here and now. Amen.",
        "Lord, I thank You for providing for my needs. I trust that You will continue to take care of me. Release me from the worry of scarcity and give me a generous spirit. I believe that Your resources are endless. Amen.",
        "Dear God, when fear knocks at my door, let faith answer. I reject the spirit of fear and embrace the spirit of power and love. Remind me that You are bigger than any problem I face. I walk in confidence today. Amen.",
        "Lord, soften my heart. Help me to be kind to everyone I encounter, including myself. Let Your love flow through me, making me patient and gracious. May my presence bring warmth to this world. Amen.",
        "Father, I choose to forgive those who have wronged me. I release the heavy burden of resentment. Cleanse my heart from bitterness and set me free. Help me to move forward with a light and loving spirit. Amen.",
        "God, I lift up the people I love to You. Watch over them wherever they are. Bless them with health, peace, and joy. Keep them safe and let them feel Your love surrounding them right now. Amen.",
        "Lord, give me an abundance of patience. When people are difficult, help me to respond with grace rather than irritation. Remind me that everyone is fighting a hard battle. Let me be a source of encouragement. Amen.",
        "Dear God, bring unity where there is division in my life. Help me to be a peacemaker. Bridge the gaps between me and others with Your love. Let harmony rule in my relationships and my interactions. Amen.",
        "Lord, lead me. I am listening. Show me the next step, however small it may be. I don't need to see the whole staircase, just the step in front of me. I am willing to follow where You lead. Amen.",
        "Father, keep me humble. Remind me that every good gift comes from You. Help me to serve others without seeking praise. Let my life be a reflection of Your grace, not my own ego. Amen.",
        "God, refresh my spirit. I feel the wear and tear of life, and I need Your restoring touch. Pour Your energy into me and revive my passion. Make all things new inside my heart. Amen.",
        "Lord, help me to be fully present. Don't let me miss this moment by worrying about the future or dwelling on the past. Open my eyes to see Your hand at work right now. I am here with You. Amen.",
        "Almighty God, I dedicate this time and my life to You. Use me as You see fit. May my thoughts, words, and actions align with Your will. I am Yours, now and always. Amen.",
        "Lord, I come to You feeling a bit weighed down by the cares of life and the noise of the world. Today, I make a conscious choice to trade my anxiety for Your perfect peace. Amen.",
        "Father, as I start this day, I place my trust in You. Let my light shine before others, that they may see Your good works. Guide my steps and protect my heart from anything that is not of You. I walk in Your victory. Amen.",
        "Lord, thank You for Your endless mercy. Even when I stumble, Your love remains constant. Pick me up, dust me off, and set my feet back on the solid rock. I am forever grateful for Your grace. Amen.",
        "God, grant me the serenity to accept the things I cannot change, the courage to change the things I can, and the wisdom to know the difference. Let peace reign in my heart today. Amen.",
        "Heavenly Father, I pray for a breakthrough. Where I see a wall, show me a door. Where I see an end, show me a new beginning. I believe that You are making a way where there seems to be no way. Amen."
    ];

    // === 3. ЭЛЕМЕНТЫ ===
    const loadingPage = document.getElementById('loading-page');
    const mainPage = document.getElementById('main-page');
    const prayerPage = document.getElementById('prayer-page');
    const infoPage = document.getElementById('info-page');
    const loginPage = document.getElementById('login-page');
    const navBar = document.getElementById('bottom-nav');

    // Элементы профиля
    const loginForm = document.getElementById('login-form');
    const userInfo = document.getElementById('user-info');
    const userAvatar = document.getElementById('user-avatar');
    const userName = document.getElementById('user-name');
    const userEmail = document.getElementById('user-email');
    const userIcons = document.querySelectorAll('.user-icon'); // Все иконки в шапках

    // Элементы Стрика
    const streakCounterEl = document.getElementById('streak-counter');
    const checkInBtn = document.getElementById('check-in-btn');
    const circles = [
        document.getElementById('day-1'), document.getElementById('day-2'), 
        document.getElementById('day-3'), document.getElementById('day-4'), 
        document.getElementById('day-5'), document.getElementById('day-6'), 
        document.getElementById('day-0')
    ];

    // Навигация
    const navItems = {
        'main-page': document.getElementById('nav-main'),
        'prayer-page': document.getElementById('nav-prayer'),
        'info-page': document.getElementById('nav-info')
    };

    // === 4. АВТОРИЗАЦИЯ GOOGLE ===
    
    // Функция входа
    window.loginWithGoogle = function() {
        if (!auth) {
            alert("Firebase not loaded properly.");
            return;
        }
        auth.signInWithPopup(provider)
            .then((result) => {
                console.log("User signed in:", result.user);
                updateProfileUI(result.user);
            }).catch((error) => {
                console.error("Error signing in:", error);
                alert("Login failed: " + error.message);
            });
    };

    // Функция выхода
    window.logoutGoogle = function() {
        if (!auth) return;
        auth.signOut().then(() => {
            console.log("User signed out");
            updateProfileUI(null);
        });
    };

    // Слушатель состояния (запоминает вход при перезагрузке)
    if (auth) {
        auth.onAuthStateChanged((user) => {
            updateProfileUI(user);
        });
    }

    // Обновление интерфейса профиля
    function updateProfileUI(user) {
        if (user) {
            // Если вошли
            loginForm.style.display = 'none';
            userInfo.style.display = 'block';
            
            userAvatar.src = user.photoURL;
            userName.textContent = user.displayName;
            userEmail.textContent = user.email;

            // Подсвечиваем иконку человечка
            userIcons.forEach(icon => icon.classList.add('logged-in'));
        } else {
            // Если вышли
            loginForm.style.display = 'block';
            userInfo.style.display = 'none';
            userIcons.forEach(icon => icon.classList.remove('logged-in'));
        }
    }


    // === 5. НАВИГАЦИЯ ===
    window.showScreen = function(screenId) {
        [loadingPage, mainPage, prayerPage, infoPage, loginPage].forEach(page => {
            if (page) {
                page.classList.remove('active');
                page.classList.remove('fade-out');
            }
        });
        
        const target = document.getElementById(screenId);
        if (target) {
            target.classList.add('active');
            // Управление видимостью Навбара
            if (target.classList.contains('has-nav')) {
                navBar.style.display = 'flex';
            } else {
                navBar.style.display = 'none';
            }
        }
        updateNavBar(screenId);
    };

    function updateNavBar(screenId) {
        Object.values(navItems).forEach(item => {
            if(item) item.classList.remove('active');
        });
        if (navItems[screenId]) navItems[screenId].classList.add('active');
    }

    window.goToPrayer = function() {
        showScreen('prayer-page');
        startTypewriterEffect(); 
    };

    window.openLogin = function() {
        showScreen('login-page');
    };
    window.closeLogin = function() {
        showScreen('main-page');
    };

    // === 6. АНИМАЦИЯ ТЕКСТА ===
    const textContainer = document.getElementById('prayer-text-content');
    let typingInterval;

    function startTypewriterEffect() {
        if (!textContainer) return;
        const text = prayers[Math.floor(Math.random() * prayers.length)];
        textContainer.innerHTML = '<span class="typing-cursor"></span>';
        textContainer.classList.add('typing-cursor');
        let i = 0;
        clearInterval(typingInterval);
        typingInterval = setInterval(() => {
            if (!textContainer) return;
            textContainer.innerText = text.substring(0, i + 1); 
            i++;
            if (i >= text.length) clearInterval(typingInterval);
        }, 30);
    }

    // === 7. STREAK (ЛОКАЛЬНЫЙ) ===
    const STORAGE_KEY = 'prayerAppV2_Data';
    let userData = { streak: 0, lastCheckInDate: null, weekData: [false, false, false, false, false, false, false] };

    try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) userData = JSON.parse(saved);
    } catch (e) { localStorage.removeItem(STORAGE_KEY); }

    function initStreakSystem() {
        if (!streakCounterEl) return; 
        const today = new Date();
        const todayStr = today.toISOString().split('T')[0];
        
        if (userData.lastCheckInDate) {
            const yesterday = new Date(today);
            yesterday.setDate(yesterday.getDate() - 1);
            const yesterdayStr = yesterday.toISOString().split('T')[0];
            if (userData.lastCheckInDate !== todayStr && userData.lastCheckInDate !== yesterdayStr) {
                userData.streak = 0;
            }
        }
        const dayOfWeek = today.getDay(); 
        if (dayOfWeek === 1 && userData.lastCheckInDate !== todayStr) {
             userData.weekData = [false, false, false, false, false, false, false];
        }
        updateUI();
    }

    function updateUI() {
        if (streakCounterEl) streakCounterEl.innerText = userData.streak;
        if (checkInBtn) {
            const todayStr = new Date().toISOString().split('T')[0];
            if (userData.lastCheckInDate === todayStr) {
                checkInBtn.disabled = true;
                checkInBtn.innerText = "Checked In";
            } else {
                checkInBtn.disabled = false;
                checkInBtn.innerText = "check in";
            }
        }
        circles.forEach((circle, index) => {
            if (circle) {
                if (userData.weekData[index]) circle.classList.add('completed');
                else circle.classList.remove('completed');
            }
        });
        localStorage.setItem(STORAGE_KEY, JSON.stringify(userData));
    }

    if (checkInBtn) {
        checkInBtn.addEventListener('click', () => {
            const today = new Date();
            const todayStr = today.toISOString().split('T')[0];
            userData.streak++;
            userData.lastCheckInDate = todayStr;
            let dayIndex = today.getDay() - 1; 
            if (dayIndex === -1) dayIndex = 6; 
            userData.weekData[dayIndex] = true;
            streakCounterEl.classList.remove('pop');
            void streakCounterEl.offsetWidth; 
            streakCounterEl.classList.add('pop');
            updateUI();
        });
    }

    // === ЗАПУСК ===
    setTimeout(() => {
        if (loadingPage) loadingPage.classList.add('fade-out');
        setTimeout(() => {
            showScreen('main-page');
            initStreakSystem(); 
        }, 500); 
    }, 2000);

    if ('serviceWorker' in navigator) {
        navigator.serviceWorker.register('sw.js');
    }
});