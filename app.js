const PLAY = "https://play.google.com/store/apps/details?id=";
const IOS = "https://apps.apple.com/uz/app/id";
const GH = "https://github.com/AdilxanKenesov/";
const GL = "https://gitlab.com/adilxankenesov11/";
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

function icon(name) {
  if (name === "linkedin") {
    return '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><rect x="1" y="1" width="22" height="22" rx="4"/>' +
      '<text x="12" y="17" text-anchor="middle" font-family="Arial, sans-serif" font-weight="700" font-size="12" fill="#151a33">in</text></svg>';
  }
  return `<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="${ICONS[name]}"/></svg>`;
}
const storeIcon = { "Google Play": "googleplay", "App Store": "appstore", GitHub: "github", GitLab: "gitlab" };

/* ---------------- copy ---------------- */
const T = {
  en: {
    skip: "Skip to content",
    nav_apps: "Apps", nav_projects: "Projects", nav_path: "Path", nav_contact: "Contact",
    hello: "Hi, I’m Adilxan",
    headline: "I build Flutter apps that people use every day.",
    intro: "Flutter developer from Nukus. I take an app from the first screen to the store release: 8 apps on Google Play, 2 on the App Store. Open to roles in Tashkent or remote.",
    cta_resume: "Download resume", cta_tg: "Message me on Telegram",
    apps_title: "Apps in the stores",
    apps_lede: "Built and published at Data Business Center. Every number below comes from Google Play Console and Firebase.",
    proj_title: "More projects",
    proj_lede: "Native Android and Flutter work with open source code.",
    skills_title: "What I work with",
    path_title: "Path",
    awards_title: "Awards",
    contact_title: "Hiring a Flutter developer? Let’s talk.",
    contact_text: "Telegram is the fastest way to reach me. I usually reply within a few hours.",
    full_cv: "Full CV (PDF)",
    my_part: "My part",
    role_team: "team project",
    caption: (a) => `<b>${a.name}</b>${a.native ? ' <span class="kt">Kotlin</span>' : ' <span class="ft">Flutter</span>'} ${a.cap.en}`,
  },
  uz: {
    skip: "Asosiy qismga oʻtish",
    nav_apps: "Ilovalar", nav_projects: "Loyihalar", nav_path: "Yoʻl", nav_contact: "Aloqa",
    hello: "Salom, men Adilxan",
    headline: "Odamlar har kuni foydalanadigan Flutter ilovalarini yarataman.",
    intro: "Nukuslik Flutter dasturchi. Ilovani birinchi ekrandan doʻkonga chiqarishgacha olib boraman: 8 ta ilova Google Play’da, 2 tasi App Store’da. Toshkentda yoki masofaviy ishlashga tayyorman.",
    cta_resume: "Rezyumeni yuklab olish", cta_tg: "Telegram’da yozish",
    apps_title: "Doʻkonlardagi ilovalar",
    apps_lede: "Data Business Center’da yaratib, chiqarganman. Pastdagi raqamlar Google Play Console va Firebase’dan olingan.",
    proj_title: "Boshqa loyihalar",
    proj_lede: "Kodi ochiq native Android va Flutter loyihalari.",
    skills_title: "Nimalar bilan ishlayman",
    path_title: "Yoʻl",
    awards_title: "Yutuqlar",
    contact_title: "Flutter dasturchi kerakmi? Gaplashamiz.",
    contact_text: "Menga eng tez Telegram orqali yetib borasiz. Odatda bir necha soat ichida javob beraman.",
    full_cv: "Toʻliq CV (PDF)",
    my_part: "Mening hissam",
    role_team: "jamoaviy loyiha",
    caption: (a) => `<b>${a.name}</b>${a.native ? ' <span class="kt">Kotlin</span>' : ' <span class="ft">Flutter</span>'} ${a.cap.uz}`,
  },
  ru: {
    skip: "Перейти к содержанию",
    nav_apps: "Приложения", nav_projects: "Проекты", nav_path: "Путь", nav_contact: "Контакты",
    hello: "Привет, я Адилхан",
    headline: "Делаю Flutter-приложения, которыми люди пользуются каждый день.",
    intro: "Flutter-разработчик из Нукуса. Веду приложение от первого экрана до релиза в сторе: 8 приложений в Google Play, 2 в App Store. Открыт к работе в Ташкенте или удалённо.",
    cta_resume: "Скачать резюме", cta_tg: "Написать в Telegram",
    apps_title: "Приложения в сторах",
    apps_lede: "Создал и опубликовал в Data Business Center. Все цифры ниже взяты из Google Play Console и Firebase.",
    proj_title: "Другие проекты",
    proj_lede: "Нативный Android и Flutter с открытым кодом.",
    skills_title: "С чем работаю",
    path_title: "Путь",
    awards_title: "Награды",
    contact_title: "Ищете Flutter-разработчика? Давайте обсудим.",
    contact_text: "Быстрее всего со мной связаться в Telegram. Обычно отвечаю в течение нескольких часов.",
    full_cv: "Полное CV (PDF)",
    my_part: "Моя часть",
    role_team: "командный проект",
    caption: (a) => `<b>${a.name}</b>${a.native ? ' <span class="kt">Kotlin</span>' : ' <span class="ft">Flutter</span>'} ${a.cap.ru}`,
  },
};

/* ---------------- apps (phone + shipped list) ---------------- */
const APPS = [
  {
    id: "xalq", name: "Xalq murojaati", img: "assets/apps/xalq.webp", color: "#2c5fb8",
    cap: { en: "citizen appeals to the Supreme Council of Karakalpakstan, 1.5K+ installs.",
           uz: "Joqarǵı Keńesga fuqarolar murojaati, 1,5K+ oʻrnatish.",
           ru: "обращения граждан в Жокаргы Кенес, 1,5K+ установок." },
    what: { en: "Official app for citizen appeals to the Supreme Council (Joqarǵı Keńes) of Karakalpakstan. I moved it from Kotlin to Flutter and shipped it to Android and iOS as a regular update, so nobody lost the app or their data.",
            uz: "Qoraqalpogʻiston Respublikasi Joqarǵı Keńesiga fuqarolar murojaati uchun rasmiy ilova. Uni Kotlin’dan Flutter’ga koʻchirib, Android va iOS’ga oddiy yangilanish sifatida chiqardim — hech kim ilovani ham, maʼlumotini ham yoʻqotmadi.",
            ru: "Официальное приложение для обращений граждан в Жокаргы Кенес Республики Каракалпакстан. Перенёс его с Kotlin на Flutter и выпустил для Android и iOS обычным обновлением — никто не потерял ни приложение, ни данные." },
    tech: "Clean Architecture, Cubit, go_router, Dio, Google Maps, FCM, 3 languages",
    nums: { en: ["1.5K+ installs", "620 monthly active devices", "97%+ crash-free users"],
            uz: ["1,5K+ oʻrnatish", "oyiga 620 faol qurilma", "97%+ crash-free"],
            ru: ["1,5K+ установок", "620 активных устройств в месяц", "97%+ без сбоев"] },
    links: [["Google Play", PLAY + "com.visionsystems.murojaat"], ["App Store", IOS + "1658670240"]],
  },
  {
    id: "gastro", name: "QR Gastronomy", img: "assets/apps/gastro.webp", color: "#3c5a3a",
    cap: { en: "scan a table QR code to open the menu, 270+ installs, 5.0★.",
           uz: "stoldagi QR orqali menyu, 270+ oʻrnatish, 5.0★.",
           ru: "меню по QR-коду на столе, 270+ установок, 5.0★." },
    what: { en: "Restaurant guide for Uzbekistan in 4 languages. Guests scan the QR code on a table to open the menu, find places nearby on the map and leave a review.",
            uz: "Oʻzbekiston uchun 4 tilli restoranlar qoʻllanmasi. Mehmon stoldagi QR kodni skanerlab menyuni ochadi, xaritada yaqin joylarni topadi va sharh qoldiradi.",
            ru: "Гид по ресторанам Узбекистана на 4 языках. Гость сканирует QR-код на столе, открывает меню, находит места рядом на карте и оставляет отзыв." },
    tech: "Clean Architecture with 9 use cases, BLoC, Yandex MapKit, QR scanner, 11 screens",
    nums: { en: ["270+ installs in 6 months", "+520%", "5.0★"], uz: ["6 oyda 270+ oʻrnatish", "+520%", "5.0★"], ru: ["270+ установок за 6 месяцев", "+520%", "5.0★"] },
    links: [["Google Play", PLAY + "uz.visionsystemcorp.gastronomic"], ["App Store", IOS + "6761453845"], ["GitHub", GH + "gastronomic"]],
  },
  {
    id: "nura", name: "NURA", img: "assets/apps/nura.webp", color: "#b9576f",
    cap: { en: "pregnancy care with a doctor chat, built solo end to end.",
           uz: "shifokor bilan chatli homiladorlik ilovasi, toʻliq oʻzim yaratganman.",
           ru: "приложение для беременных с чатом врача, сделал целиком сам." },
    what: { en: "Pregnancy-care app that connects patients with their doctor and clinic: real-time chat, medication reminders, lab and ultrasound results. I built all of it alone, including the Kotlin/Ktor backend and the React admin panel.",
            uz: "Homiladorlarni shifokor va klinika bilan bogʻlaydigan ilova: real vaqtdagi chat, dori eslatmalari, tahlil va UZI natijalari. Hammasini, jumladan Kotlin/Ktor backend va React admin panelni ham, oʻzim yozganman.",
            ru: "Приложение, которое связывает беременных с врачом и клиникой: чат в реальном времени, напоминания о лекарствах, анализы и УЗИ. Сделал всё сам, включая бэкенд на Kotlin/Ktor и админ-панель на React." },
    tech: "Cubit, WebSockets, local notifications, Ktor, PostgreSQL, JWT, Docker, React",
    nums: { en: ["Full stack, solo", "~50 backend tests"], uz: ["Toʻliq stack, yakka", "~50 ta backend test"], ru: ["Full stack, в одиночку", "~50 тестов бэкенда"] },
    links: [["Google Play", PLAY + "uz.visioncrop.nura"], ["GitHub", GH + "nura"]],
  },
  {
    id: "uybazar", name: "UY BAZAR", img: "assets/apps/uybazar.webp", color: "#2f6bff", team: true,
    cap: { en: "real estate from realtors’ Instagram videos; I built the Flutter app.",
           uz: "makler videolaridan koʻchmas mulk eʼlonlari; Flutter ilovani men yozganman.",
           ru: "недвижимость из Instagram-видео риелторов; Flutter-приложение сделал я." },
    what: { en: "Real-estate platform that turns realtors’ Instagram videos into listings with AI. My part is the Flutter app: an Instagram-style video feed, map, filters and an AI assistant chat with voice input.",
            uz: "Makler Instagram videolarini AI yordamida eʼlonlarga aylantiradigan koʻchmas mulk platformasi. Mening hissam — Flutter ilova: Instagram uslubidagi video lenta, xarita, filtrlar va ovozli AI yordamchi.",
            ru: "Платформа недвижимости, которая с помощью ИИ превращает Instagram-видео риелторов в объявления. Моя часть — Flutter-приложение: видеолента в стиле Instagram, карта, фильтры и ИИ-ассистент с голосовым вводом." },
    tech: "Riverpod, go_router, Dio, video_player, flutter_map, FCM",
    nums: { en: ["~20K lines of Dart", "38 test files"], uz: ["~20K qator Dart", "38 ta test fayl"], ru: ["~20K строк Dart", "38 файлов тестов"] },
    links: [["Google Play", PLAY + "uz.dbc.uybazar"]],
  },
];

const NATIVE_PHONE = [
  { id: "puzzle", name: "Jungle 15 Puzzle", img: "assets/apps/puzzle.webp", native: true,
    cap: { en: "sliding puzzle with a world leaderboard on Firestore.", uz: "Firestore’da jahon reytingi bor boshqotirma.", ru: "пятнашки с мировым рейтингом на Firestore." } },
  { id: "neon", name: "Neon 2048", img: "assets/apps/neon.webp", native: true,
    cap: { en: "the 2048 puzzle in neon, with undo and autosave.", uz: "neon uslubidagi 2048, bekor qilish va avtosaqlash bilan.", ru: "2048 в неоне, с отменой хода и автосохранением." } },
  { id: "hydro", name: "Hydro", img: "assets/apps/hydro.webp", native: true,
    cap: { en: "water reminders, streaks and a home-screen widget.", uz: "suv eslatmalari, ketma-ketlik va bosh ekran vidjeti.", ru: "напоминания о воде, серии и виджет на главном экране." } },
  { id: "lingua", name: "LinguaQuiz", img: "assets/apps/lingua.webp", native: true,
    cap: { en: "English with pictures: 10 levels, fully offline.", uz: "rasmli ingliz tili: 10 daraja, toʻliq oflayn.", ru: "английский с картинками: 10 уровней, полностью офлайн." } },
];
const PHONE = [...APPS, ...NATIVE_PHONE];

/* phone screens — mock UIs in each app's own language */
const SCREENS = {
  xalq: (a) => `
    <div class="bar w" style="--n:0"><img src="${a.img}" alt="">Xalıq múrájatı</div>
    <div class="h w" style="--n:1">Jańa múrájat</div>
    <div class="field w" style="--n:2">Múrájat teması</div>
    <div class="field tall w" style="--n:3">Mashqalanı tolıq jazıń…</div>
    <div class="row2 w" style="--n:4"><div class="tile" style="background:#7fa3dd">＋</div>
      <div class="tile" style="background:#cfe0f7;color:#2c5fb8">📍</div></div>
    <span class="chip w" style="--n:5;background:#fff4dc;color:#a16a00">Kórip shıǵılmaqta</span>
    <div class="pbtn w" style="--n:6;background:#2c5fb8">Jiberiw</div>`,
  gastro: (a) => `
    <div class="bar w" style="--n:0"><img src="${a.img}" alt="">QR Gastronomic</div>
    <div class="qr w" style="--n:1"><i></i></div>
    <div class="card w" style="--n:2"><b>Restoran</b> <span style="float:right;color:#c58a00">★ 5.0</span>
      <div style="color:#6a7189">Ochiq · 23:00 gacha</div></div>
    <div class="card w" style="--n:3">
      <div class="line-item"><span>Palov</span><b>45 000</b></div>
      <div class="line-item"><span>Shashlik</span><b>18 000</b></div>
      <div class="line-item" style="border:0"><span>Koʻk choy</span><b>6 000</b></div></div>
    <div class="pbtn w" style="--n:4;background:#3c5a3a">Sharh qoldirish</div>`,
  nura: (a) => `
    <div class="bar w" style="--n:0"><img src="${a.img}" alt="">Nura</div>
    <div class="ring w" style="--n:1"><div><b>24</b>hafta</div></div>
    <div class="card w" style="--n:2;display:flex;justify-content:space-between;align-items:center">
      <span><b>Foliy kislota</b><br><span style="color:#6a7189">09:00</span></span>
      <span style="width:24px;height:24px;border-radius:50%;background:#b9576f;display:grid;place-items:center;color:#fff">✓</span></div>
    <div class="bubble w" style="--n:3">Tahlil natijalari yaxshi 👍</div>
    <div class="bubble me w" style="--n:4;background:#b9576f">Rahmat, doktor!</div>`,
  uybazar: (a) => `
    <div class="bar w" style="--n:0"><img src="${a.img}" alt="">UY BAZAR</div>
    <div class="video w" style="--n:1"><span class="play"></span><div class="rail"><i></i><i></i><i></i></div>
      <div class="price">$42 000</div><div>3 xonali · Nukus</div></div>
    <div class="bubble w" style="--n:2">Markazga yaqin 2 xonali uy bormi?</div>
    <div class="bubble me w" style="--n:3;background:#2f6bff">🎙 0:04</div>`,
  puzzle: (a) => `
    <div class="jungle"></div>
    <div class="pz-title w" style="--n:0">PUZZLE<b>15</b></div>
    <div class="pz-board w" style="--n:1">
      ${[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,""].map((v) =>
        v === "" ? '<i class="gap"></i>' : `<i class="${v === 15 ? "slide" : ""}">${v}</i>`).join("")}
    </div>
    <div class="pz-stats w" style="--n:2"><span>⭐⭐⭐</span><span>Moves 42</span></div>
    <div class="pz-play w" style="--n:3">PLAY</div>`,
  neon: (a) => `
    <div class="neon-bg"></div>
    <div class="nn-head w" style="--n:0"><div class="nn-logo"><i>2</i><i>0</i><i>4</i><i>8</i></div>
      <div class="nn-score"><span>SCORE<b>2 048</b></span><span>BEST<b>8 192</b></span></div></div>
    <div class="nn-board w" style="--n:1">
      ${[2,0,4,0, 0,8,16,0, 4,32,64,2, 128,256,512,"1K"].map((v, i) =>
        v ? `<i class="${i === 14 ? "merge" : ""}" data-v="${v}">${v}</i>` : "<i></i>").join("")}
    </div>
    <div class="nn-hint w" style="--n:2">Swipe to merge ✦</div>`,
  hydro: (a) => `
    <div class="hy-hello w" style="--n:0"><span>Monday</span><b>Good afternoon</b></div>
    <div class="hy-card w" style="--n:1">
      <div><span>TODAY</span><b>1,500 ml</b><small>of 2,500 ml</small><em>60%</em></div>
      <div class="glass"><div class="water"><svg viewBox="0 0 120 20" preserveAspectRatio="none"><path d="M0 10 Q15 0 30 10 T60 10 T90 10 T120 10 V20 H0Z"/></svg></div></div>
    </div>
    <div class="hy-quick w" style="--n:2"><i>+100</i><i>+200</i><i class="on">+250</i><i>+500</i></div>
    <div class="hy-streak w" style="--n:3"><b>🔥 13-day streak</b><div>${"MTWTFSS".split("").map((d, i) => `<span class="${i < 6 ? "ok" : ""}">${i < 6 ? "✓" : ""}</span>`).join("")}</div></div>
    <div class="hy-fab w" style="--n:4">+</div>`,
  lingua: (a) => `
    <div class="lq-top w" style="--n:0"><span class="flag">🇬🇧</span><div><b>Welcome!</b><small>Progress: 1/10</small></div></div>
    <div class="lq-h w" style="--n:1">Learn English Daily</div>
    <div class="lq-grid w" style="--n:2">
      <div class="lv" style="background:linear-gradient(160deg,#ff8a6b,#ff5a5f)"><span>🍎🍌</span><b>Level 1</b><small>Fruits</small></div>
      <div class="lv lock" style="background:linear-gradient(160deg,#1f5c4b,#123c33)"><span>🔒</span><b>Level 2</b><small>Animals</small></div>
      <div class="lv lock" style="background:linear-gradient(160deg,#2e3768,#1d2348)"><span>🔒</span><b>Level 3</b><small>Home</small></div>
      <div class="lv lock" style="background:linear-gradient(160deg,#6b3d78,#4a2756)"><span>🔒</span><b>Level 4</b><small>Family</small></div>
    </div>`,
};

/* ---------------- other projects ---------------- */
const OTHERS = [
  { name: "SwiftChat", ic: "kotlin", d: { en: "Offline-first messenger: 12 modules, Compose, WebSocket sync, video calls, CI with screenshot tests.", uz: "Oflayn ishlay oladigan messenjer: 12 modul, Compose, WebSocket sinxronizatsiya, video qoʻngʻiroqlar, CI.", ru: "Мессенджер offline-first: 12 модулей, Compose, синхронизация по WebSocket, видеозвонки, CI." }, links: [["GitHub", GH + "SwiftChat"]] },
  { name: "Kurs", ic: "flutter", d: { en: "Exchange rates for 74 currencies: charts, converter, archive since 2000, offline cache, 11 tests.", uz: "74 valyuta kursi: grafiklar, konvertor, 2000-yildan beri arxiv, oflayn kesh, 11 ta test.", ru: "Курсы 74 валют: графики, конвертер, архив с 2000 года, офлайн-кэш, 11 тестов." }, links: [["GitHub", GH + "currency_app"]] },
  { name: "Hydro: Water Reminder", img: "assets/apps/hydro.webp", d: { en: "Water reminders on WorkManager, a home-screen widget and Firebase.", uz: "WorkManager eslatmalari, bosh ekran vidjeti va Firebase.", ru: "Напоминания на WorkManager, виджет на главном экране и Firebase." }, links: [["Google Play", PLAY + "com.visionsystems.waterreminder"], ["GitHub", GH + "WaterReminder"]] },
  { name: "Jungle 15 Puzzle", img: "assets/apps/puzzle.webp", d: { en: "Puzzle game with a world leaderboard on Firestore and Google sign-in.", uz: "Firestore’da jahon reytingi va Google orqali kirish bor boshqotirma.", ru: "Головоломка с мировым рейтингом на Firestore и входом через Google." }, links: [["Google Play", PLAY + "uz.visionsystemscorp.puzzle15game"], ["GitHub", GH + "Puzzle15_Game"]] },
  { name: "Music App", ic: "kotlin", d: { en: "Streaming client: background playback with Media3, offline downloads with WorkManager and Room.", uz: "Musiqa ilovasi: Media3 bilan fonda ijro, WorkManager va Room bilan oflayn yuklab olish.", ru: "Музыкальный клиент: фоновое воспроизведение на Media3, офлайн-загрузки через WorkManager и Room." }, links: [["GitLab", GL + "MusicApp"]] },
  { name: "Neon 2048", img: "assets/apps/neon.webp", d: { en: "The 2048 puzzle with undo, autosave and custom-drawn board.", uz: "Bekor qilish va avtosaqlash bor 2048 oʻyini.", ru: "Игра 2048 с отменой хода и автосохранением." }, links: [["Google Play", PLAY + "uz.visionsystemcorp.app.game2048"], ["GitHub", GH + "2048_Game"]] },
  { name: "Recipes App", ic: "kotlin", d: { en: "13 screens, Orbit MVI, Paging 3, cooking mode with step timers, Uzbek and Russian.", uz: "13 ta ekran, Orbit MVI, Paging 3, qadam taymerli pishirish rejimi.", ru: "13 экранов, Orbit MVI, Paging 3, режим готовки с таймерами шагов." }, links: [["GitLab", GL + "RecipesApp"]] },
  { name: "LinguaQuiz", img: "assets/apps/lingua.webp", d: { en: "Offline English quizzes with pictures: 10 levels, 50 quizzes.", uz: "Rasmli oflayn ingliz tili testlari: 10 daraja, 50 ta test.", ru: "Офлайн-тесты по английскому с картинками: 10 уровней, 50 тестов." }, links: [["Google Play", PLAY + "com.visionsystems.linguaquiz"]] },
];

/* ---------------- skills / path / awards ---------------- */
const TOOLS = {
  en: [["flutter", "Flutter", "Dart 3, BLoC and Cubit, Riverpod, Provider, get_it, go_router, Dio, Retrofit, Freezed, WebSockets, local notifications, localization"],
       ["dart", "Architecture", "Clean Architecture (feature-first), repository pattern, use cases, dependency injection, MVI, MVVM"],
       ["firebase", "Services", "Firebase Auth, Cloud Messaging, Crashlytics, Google Maps, Yandex MapKit, Google ML Kit, REST APIs"],
       ["kotlin", "Native Android", "Kotlin, Jetpack Compose, Coroutines and Flow, Hilt, Room, WorkManager, Media3"],
       ["android", "Backend and delivery", "Kotlin + Ktor, PostgreSQL, JWT, Docker, Git, GitHub Actions, Play Console, App Store Connect"]],
};
TOOLS.uz = TOOLS.en.map((r, i) => [r[0], ["Flutter", "Arxitektura", "Servislar", "Native Android", "Backend va chiqarish"][i], r[2]]);
TOOLS.ru = TOOLS.en.map((r, i) => [r[0], ["Flutter", "Архитектура", "Сервисы", "Нативный Android", "Бэкенд и релизы"][i], r[2]]);

const PATH = {
  en: [["Oct 2025 – now", "Mobile Developer (Flutter), Data Business Center", "Nukus, freelance. 4 Flutter and 4 Kotlin apps released; shared Flutter foundation for the team’s apps.", true],
       ["2025 – 2026", "GITA IT Academy, Tashkent", "Mobile development course: native Android and Flutter."],
       ["2024 – 2025", "PDP University", "Software Engineering, Flutter track. Left before graduating to work on commercial apps. Built a tablet app for the university cafeteria with Google ML Kit."],
       ["2020 – 2024", "Tashkent University of Information Technologies", "B.Sc. in Computer Engineering."]],
  uz: [["2025-yil oktabr – hozir", "Mobil dasturchi (Flutter), Data Business Center", "Nukus, freelance. 4 ta Flutter va 4 ta Kotlin ilova chiqardim; jamoa ilovalari uchun umumiy Flutter asosini yaratdim.", true],
       ["2025 – 2026", "GITA IT Academy, Toshkent", "Mobil dasturlash kursi: native Android va Flutter."],
       ["2024 – 2025", "PDP University", "Dasturiy injiniring, Flutter yoʻnalishi. Tijoriy ilovalarda ishlash uchun tamomlamasdan ketganman. Universitet oshxonasi uchun Google ML Kit asosida planshet ilova yaratdim."],
       ["2020 – 2024", "Toshkent axborot texnologiyalari universiteti", "Kompyuter injiniringi, bakalavr."]],
  ru: [["окт. 2025 – сейчас", "Мобильный разработчик (Flutter), Data Business Center", "Нукус, фриланс. Выпустил 4 приложения на Flutter и 4 на Kotlin; общая Flutter-основа для приложений команды.", true],
       ["2025 – 2026", "GITA IT Academy, Ташкент", "Курс мобильной разработки: нативный Android и Flutter."],
       ["2024 – 2025", "PDP University", "Программная инженерия, Flutter-направление. Ушёл до выпуска, чтобы работать над коммерческими приложениями. Сделал планшетное приложение для университетской столовой на Google ML Kit."],
       ["2020 – 2024", "Ташкентский университет информационных технологий", "Бакалавр, компьютерная инженерия."]],
};

const WINS = {
  en: [["InnovAItion Hack 2025, “Best Website”", "Cup of the Chairman of the Supreme Council of Karakalpakstan, with IT Park Karakalpakstan. Nov 2025."],
       ["Angel Connect hackathon", "AI hackathon by IT Park “AI LAB”, ProBusiness club and U-Enter, March 2025, 36 teams. Our team TechDiff built smart-camera customer traffic analytics for retail."],
       ["“Zamonaviy kasblar”, “Best Website”", "Karakalpakstan stage of the Five Initiatives Olympiad, November 2026. Advanced to the national stage."]],
  uz: [["InnovAItion Hack 2025, “Eng yaxshi veb-sayt”", "Qoraqalpogʻiston Respublikasi Joqarǵı Keńesi Raisi kubogi, IT Park Karakalpakstan bilan. 2025-yil noyabr."],
       ["Angel Connect hakatoni", "IT Park “AI LAB”, ProBusiness klubi va U-Enter tomonidan oʻtkazilgan AI hakaton, 2025-yil mart, 36 jamoa. TechDiff jamoamiz chakana savdo uchun aqlli kamera orqali xaridorlar oqimini tahlil qiluvchi yechim yaratdi."],
       ["“Zamonaviy kasblar”, “Eng yaxshi veb-sayt”", "Besh tashabbus olimpiadasining Qoraqalpogʻiston bosqichi, 2026-yil noyabr. Respublika bosqichiga chiqdi."]],
  ru: [["InnovAItion Hack 2025, «Лучший веб-сайт»", "Кубок Председателя Жокаргы Кенеса Республики Каракалпакстан, совместно с IT Park Karakalpakstan. Ноябрь 2025."],
       ["Хакатон Angel Connect", "AI-хакатон от IT Park «AI LAB», клуба ProBusiness и U-Enter, март 2025, 36 команд. Наша команда TechDiff сделала аналитику потока покупателей с умной камерой для ритейла."],
       ["«Zamonaviy kasblar», «Лучший веб-сайт»", "Этап Республики Каракалпакстан олимпиады «Пять инициатив», ноябрь 2026. Прошёл на республиканский этап."]],
};

/* ---------------- render ---------------- */
const $ = (s) => document.querySelector(s);
let lang = "en";
let current = 0;
let timer = null;
let userTook = false;

function storeLinks(links) {
  return links.map(([l, u], i) =>
    `<a class="store${i ? " ghost" : ""}" href="${u}" target="_blank" rel="noopener">${icon(storeIcon[l])}${l}</a>`).join("");
}

function renderStatic() {
  const t = T[lang];
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i]").forEach((el) => { el.textContent = t[el.dataset.i]; });
  document.querySelectorAll(".lang button").forEach((b) => b.classList.toggle("on", b.dataset.lang === lang));
  document.querySelectorAll('a.btn[href^="https://t.me"]').forEach((a) => a.insertAdjacentHTML("afterbegin", icon("telegram")));
  $("#resumeBtn").href = lang === "uz" ? "assets/Adilxan_Kenesov_Resume_UZ.pdf" : "assets/Adilxan_Kenesov_Resume_EN.pdf";

  $("#shipped").innerHTML = APPS.map((a) => `
    <li class="ship">
      <img src="${a.img}" alt="${a.name} icon" loading="lazy">
      <div>
        <h3>${a.name}${a.team ? `<span class="role-tag">${t.role_team}</span>` : ""}</h3>
        <p class="what">${a.what[lang]}</p>
        <p class="tech">${a.tech}</p>
      </div>
      <div class="result">
        <div class="nums">${a.nums[lang].map((n) => `<span>${n}</span>`).join("")}</div>
        <div class="stores">${storeLinks(a.links)}</div>
      </div>
    </li>`).join("");

  $("#others").innerHTML = OTHERS.map((p) => `
    <li class="other">
      <span class="ic">${p.img ? `<img src="${p.img}" alt="" loading="lazy">` : icon(p.ic)}</span>
      <div>
        <h3>${p.name}</h3>
        <p>${p.d[lang]}</p>
        <div class="stores">${storeLinks(p.links)}</div>
      </div>
    </li>`).join("");

  $("#tools").innerHTML = TOOLS[lang].map(([ic, k, v]) => `<dt>${icon(ic)}${k}</dt><dd>${v}</dd>`).join("");
  $("#pathList").innerHTML = PATH[lang].map(([w, h, p, now]) =>
    `<li${now ? ' class="now"' : ""}><div class="when">${w}</div><h3>${h}</h3><p>${p}</p></li>`).join("");
  $("#wins").innerHTML = WINS[lang].map(([h, p]) =>
    `<li><span class="place">1st</span><h3>${h}</h3><p>${p}</p></li>`).join("");
  if (lang !== "en") $("#wins").querySelectorAll(".place").forEach((e) => { e.textContent = lang === "uz" ? "1-oʻrin" : "1-е"; e.style.fontSize = "18px"; });

  $("#switch").innerHTML = PHONE.map((a, i) =>
    `<button role="tab" aria-selected="${i === current}" aria-label="${a.name}" title="${a.name}" data-k="${i}"><img src="${a.img}" alt=""><span>${a.name}</span></button>`).join("");
  $("#switch").querySelectorAll("button").forEach((b) => b.addEventListener("click", () => { userTook = true; stopAuto(); show(+b.dataset.k); }));
  $("#caption").innerHTML = t.caption(PHONE[current]);
  try { localStorage.setItem("lang", lang); } catch (e) {}
}

function show(i, first = false) {
  current = i;
  const a = PHONE[i];
  const screen = $("#screen");
  screen.dataset.app = a.id;
  screen.innerHTML = `<div class="app">${SCREENS[a.id](a)}</div>`;
  const app = screen.firstElementChild;
  void app.offsetWidth;
  app.classList.add("on");
  $("#switch").querySelectorAll("button").forEach((b, k) => b.setAttribute("aria-selected", k === i));
  $("#caption").innerHTML = T[lang].caption(a);
  orbit(i);
  if (!reduceMotion) {
    const sw = $("#sweep"); sw.classList.remove("go"); void sw.offsetWidth; sw.classList.add("go");
    if (!first) { screen.classList.remove("flip"); void screen.offsetWidth; screen.classList.add("flip"); }
    if (!first && !a.native) { const tag = $("#reloadTag"); tag.classList.remove("show"); void tag.offsetWidth; tag.classList.add("show"); }
  }
}

function startAuto() {
  if (reduceMotion || userTook) return;
  stopAuto();
  timer = setInterval(() => show((current + 1) % PHONE.length), 5200);
}
function stopAuto() { clearInterval(timer); timer = null; }

/* 3D icons floating around the phone: apps not on screen */
function orbit(i) {
  const others = PHONE.filter((_, k) => k !== i).slice(0, 5);
  $("#orbit").innerHTML = others.map((a, k) => `<img src="${a.img}" alt="" style="--k:${k}">`).join("");
}

/* 3D tilt on app icons in the lists */
function iconTilt() {
  if (reduceMotion || !matchMedia("(pointer: fine)").matches) return;
  document.addEventListener("pointermove", (e) => {
    const img = e.target.closest(".ship > img, .other .ic");
    document.querySelectorAll(".tilted").forEach((el) => { if (el !== img) { el.style.transform = ""; el.classList.remove("tilted"); } });
    if (!img) return;
    const r = img.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
    img.classList.add("tilted");
    img.style.transform = `perspective(300px) rotateY(${x * 28}deg) rotateX(${-y * 28}deg) translateZ(14px) scale(1.06)`;
  });
}

/* subtle tilt toward the pointer */
function tilt() {
  if (reduceMotion || !matchMedia("(pointer: fine)").matches) return;
  const phone = $("#phone");
  const hero = $("#hero");
  hero.addEventListener("pointermove", (e) => {
    const r = hero.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - .5;
    const y = (e.clientY - r.top) / r.height - .5;
    phone.style.transform = `rotateY(${-10 + x * 16}deg) rotateX(${4 - y * 10}deg)`;
    const o = $("#orbit"); o.style.setProperty("--px", `${x * 30}px`); o.style.setProperty("--py", `${y * 30}px`);
  });
  hero.addEventListener("pointerleave", () => { phone.style.transform = ""; const o = $("#orbit"); o.style.setProperty("--px", "0px"); o.style.setProperty("--py", "0px"); });
}

/* ---------------- boot ---------------- */
try {
  const q = new URLSearchParams(location.search).get("lang");
  const saved = localStorage.getItem("lang");
  const nav = (navigator.language || "").slice(0, 2);
  lang = (q && T[q]) ? q : saved || (nav === "ru" ? "ru" : nav === "uz" ? "uz" : "en");
} catch (e) {}

document.querySelectorAll(".lang button").forEach((b) => b.addEventListener("click", () => { lang = b.dataset.lang; renderStatic(); }));
$("#year").textContent = new Date().getFullYear();
renderStatic();
show(0, true);
startAuto();
$("#phone").addEventListener("mouseenter", stopAuto);
$("#phone").addEventListener("mouseleave", startAuto);
tilt();
iconTilt();
addEventListener("scroll", () => document.querySelector(".top").classList.toggle("scrolled", scrollY > 40), { passive: true });

/* icons in static links */
document.querySelectorAll(".elsewhere a").forEach((a) => {
  const k = a.textContent.trim().toLowerCase();
  if (ICONS[k] || k === "linkedin") a.insertAdjacentHTML("afterbegin", icon(k));
});
