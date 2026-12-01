const PLAY = "https://play.google.com/store/apps/details?id=";
const IOS = "https://apps.apple.com/uz/app/id";
const GH = "https://github.com/AdilxanKenesov/";
const GL = "https://gitlab.com/adilxankenesov11/";

// ---------- UI strings ----------
const T = {
  en: {
    nav_apps: "Apps", nav_projects: "Projects", nav_exp: "Experience", nav_contact: "Contact",
    hero_kicker: "Mobile apps for Android and iOS",
    hero_lead: "I take apps from idea to Google Play and the App Store: architecture, UI, API integration, push notifications and localization. Clean Architecture and BLoC in Flutter, with a native Android (Kotlin) background.",
    hero_resume: "Download resume", hero_contact: "Contact me",
    stats: [["8", "apps on Google Play"], ["2", "apps on the App Store"], ["1.5K+", "installs of my top app"], ["3×", "1st place in competitions"]],
    apps_title: "Apps in the stores",
    apps_sub: "Flutter apps I built and published at Data Business Center — used by real people every day.",
    proj_title: "More projects",
    proj_sub: "Native Android and Flutter projects with source code on GitHub and GitLab.",
    skills_title: "Skills", exp_title: "Experience", edu_title: "Education", awards_title: "Awards",
    contact_title: "Let’s work together",
    contact_sub: "Open to Flutter developer roles — Tashkent, hybrid or remote. The fastest way to reach me is Telegram.",
    phone: "Phone", footer: "Flutter Developer", source: "Source", install: "installs",
  },
  uz: {
    nav_apps: "Ilovalar", nav_projects: "Loyihalar", nav_exp: "Tajriba", nav_contact: "Aloqa",
    hero_kicker: "Android va iOS uchun mobil ilovalar",
    hero_lead: "Ilovani gʻoyadan Google Play va App Store’gacha olib chiqaman: arxitektura, UI, API integratsiya, push xabarlar va lokalizatsiya. Flutter’da Clean Architecture va BLoC, native Android (Kotlin) tajribasi bilan.",
    hero_resume: "Rezyumeni yuklab olish", hero_contact: "Bogʻlanish",
    stats: [["8", "ilova Google Play’da"], ["2", "ilova App Store’da"], ["1.5K+", "eng katta ilovam oʻrnatilishi"], ["3×", "tanlovlarda 1-oʻrin"]],
    apps_title: "Doʻkonlardagi ilovalar",
    apps_sub: "Data Business Center’da yaratib, doʻkonlarga chiqargan Flutter ilovalarim — ulardan har kuni haqiqiy odamlar foydalanadi.",
    proj_title: "Boshqa loyihalar",
    proj_sub: "Native Android va Flutter loyihalari, kodi GitHub va GitLab’da ochiq.",
    skills_title: "Koʻnikmalar", exp_title: "Ish tajribasi", edu_title: "Taʼlim", awards_title: "Yutuqlar",
    contact_title: "Birga ishlaymiz",
    contact_sub: "Flutter dasturchi lavozimlariga ochiqman — Toshkent, gibrid yoki masofaviy. Eng tez aloqa — Telegram.",
    phone: "Telefon", footer: "Flutter dasturchi", source: "Kod", install: "oʻrnatish",
  },
  ru: {
    nav_apps: "Приложения", nav_projects: "Проекты", nav_exp: "Опыт", nav_contact: "Контакты",
    hero_kicker: "Мобильные приложения для Android и iOS",
    hero_lead: "Довожу приложения от идеи до Google Play и App Store: архитектура, UI, интеграция с API, push-уведомления и локализация. Clean Architecture и BLoC во Flutter, плюс опыт нативной Android-разработки на Kotlin.",
    hero_resume: "Скачать резюме", hero_contact: "Связаться",
    stats: [["8", "приложений в Google Play"], ["2", "приложения в App Store"], ["1.5K+", "установок главного приложения"], ["3×", "1-е место на конкурсах"]],
    apps_title: "Приложения в сторах",
    apps_sub: "Flutter-приложения, которые я создал и опубликовал в Data Business Center, — ими каждый день пользуются реальные люди.",
    proj_title: "Другие проекты",
    proj_sub: "Нативные Android- и Flutter-проекты с открытым кодом на GitHub и GitLab.",
    skills_title: "Навыки", exp_title: "Опыт работы", edu_title: "Образование", awards_title: "Награды",
    contact_title: "Давайте работать вместе",
    contact_sub: "Открыт к вакансиям Flutter-разработчика — Ташкент, гибрид или удалённо. Быстрее всего ответлю в Telegram.",
    phone: "Телефон", footer: "Flutter-разработчик", source: "Код", install: "установок",
  },
};

// ---------- featured apps ----------
const APPS = [
  {
    name: "Xalq murojaati", tag: "Flutter · Android + iOS",
    desc: {
      en: "Official app for citizen appeals to the Supreme Council (Joqarǵı Keńes) of Karakalpakstan. I migrated it from Kotlin to Flutter and shipped it to Android and iOS as a regular update, so no users were lost.",
      uz: "Qoraqalpogʻiston Respublikasi Joqarǵı Keńesiga fuqarolar murojaatlari uchun rasmiy ilova. Uni Kotlin’dan Flutter’ga koʻchirib, Android va iOS’ga oddiy yangilanish sifatida chiqardim — birorta foydalanuvchi yoʻqolmadi.",
      ru: "Официальное приложение для обращений граждан в Жокаргы Кенес Республики Каракалпакстан. Перенёс его с Kotlin на Flutter и выпустил для Android и iOS как обычное обновление — без потери пользователей.",
    },
    metrics: { en: ["1.5K+ installs", "620 monthly active devices", "97%+ crash-free"], uz: ["1,5K+ oʻrnatish", "oyiga 620 faol qurilma", "97%+ crash-free"], ru: ["1,5K+ установок", "620 активных устройств в месяц", "97%+ без сбоев"] },
    stack: "Clean Architecture · Cubit · go_router · Dio · Google Maps · FCM · 3 languages",
    links: [["Google Play", PLAY + "com.visionsystems.murojaat"], ["App Store", IOS + "1658670240"]],
  },
  {
    name: "QR Gastronomy", tag: "Flutter · Android + iOS",
    desc: {
      en: "Restaurant guide for Uzbekistan in 4 languages: scan the QR code on a table to open the menu, find places nearby on the map and leave a review.",
      uz: "Oʻzbekiston uchun 4 tilli restoranlar qoʻllanmasi: stol ustidagi QR kodni skanerlab menyuni ochish, xaritada yaqin joylarni topish va sharh qoldirish.",
      ru: "Гид по ресторанам Узбекистана на 4 языках: сканируй QR-код на столе, чтобы открыть меню, находи заведения рядом на карте и оставляй отзывы.",
    },
    metrics: { en: ["270+ installs in 6 months", "+520%", "5.0★"], uz: ["6 oyda 270+ oʻrnatish", "+520%", "5.0★"], ru: ["270+ установок за 6 месяцев", "+520%", "5.0★"] },
    stack: "Clean Architecture · BLoC · Yandex MapKit · QR scanner · 11 screens",
    links: [["Google Play", PLAY + "uz.visionsystemcorp.gastronomic"], ["App Store", IOS + "6761453845"], ["GitHub", GH + "gastronomic"]],
  },
  {
    name: "NURA", tag: "Flutter · full-stack",
    desc: {
      en: "Pregnancy-care app that connects patients with their doctor and clinic. I built everything solo: the Flutter app, the Kotlin/Ktor backend and the React admin panel.",
      uz: "Homiladorlarni shifokor va klinika bilan bogʻlaydigan ilova. Hammasini oʻzim yaratganman: Flutter ilova, Kotlin/Ktor backend va React admin panel.",
      ru: "Приложение для беременных, которое связывает пациенток с врачом и клиникой. Сделал всё сам: Flutter-приложение, бэкенд на Kotlin/Ktor и админ-панель на React.",
    },
    metrics: { en: ["Real-time chat", "Medication reminders", "~50 backend tests"], uz: ["Real vaqtdagi chat", "Dori eslatmalari", "~50 ta backend test"], ru: ["Чат в реальном времени", "Напоминания о лекарствах", "~50 тестов бэкенда"] },
    stack: "Cubit · WebSockets · Ktor · PostgreSQL · JWT · Docker · React",
    links: [["Google Play", PLAY + "uz.visioncrop.nura"], ["GitHub", GH + "nura"]],
  },
  {
    name: "UY BAZAR", tag: "Flutter · team project",
    desc: {
      en: "Real-estate platform that turns realtors’ Instagram videos into listings with AI. I built the Flutter app: Instagram-style video feed, map, filters and an AI assistant chat with voice input.",
      uz: "Makler Instagram videolarini AI yordamida eʼlonlarga aylantiradigan koʻchmas mulk platformasi. Flutter ilovani men yozganman: Instagram uslubidagi video lenta, xarita, filtrlar va ovozli AI yordamchi.",
      ru: "Платформа недвижимости, которая с помощью ИИ превращает Instagram-видео риелторов в объявления. Я сделал Flutter-приложение: видеолента в стиле Instagram, карта, фильтры и ИИ-ассистент с голосовым вводом.",
    },
    metrics: { en: ["~20K lines of Dart", "38 test files"], uz: ["~20K qator Dart", "38 ta test fayl"], ru: ["~20K строк на Dart", "38 файлов тестов"] },
    stack: "Riverpod · go_router · Dio · video_player · flutter_map · FCM",
    links: [["Google Play", PLAY + "uz.dbc.uybazar"]],
  },
];

// ---------- other projects ----------
const PROJECTS = [
  { name: "SwiftChat", k: true, d: { en: "Offline-first messenger: 12 modules, Compose, WebSocket sync, video calls, CI with screenshot tests.", uz: "Oflayn ishlay oladigan messenjer: 12 modul, Compose, WebSocket sinxronizatsiya, video qoʻngʻiroqlar, CI.", ru: "Мессенджер offline-first: 12 модулей, Compose, синхронизация по WebSocket, видеозвонки, CI." }, links: [["GitHub", GH + "SwiftChat"]] },
  { name: "Kurs", k: false, d: { en: "Exchange rates for 74 currencies: charts, converter, archive since 2000, offline cache, 11 tests.", uz: "74 valyuta kursi: grafiklar, konvertor, 2000-yildan beri arxiv, oflayn kesh, 11 ta test.", ru: "Курсы 74 валют: графики, конвертер, архив с 2000 года, офлайн-кэш, 11 тестов." }, links: [["GitHub", GH + "currency_app"]] },
  { name: "Music App", k: true, d: { en: "Streaming client: background playback with Media3, offline downloads with WorkManager and Room.", uz: "Musiqa ilovasi: Media3 bilan fonda ijro, WorkManager va Room bilan oflayn yuklab olish.", ru: "Музыкальный клиент: фоновое воспроизведение на Media3, офлайн-загрузки через WorkManager и Room." }, links: [["GitLab", GL + "MusicApp"]] },
  { name: "Recipes App", k: true, d: { en: "13 screens, Orbit MVI, Paging 3, cooking mode with step timers, Uzbek and Russian.", uz: "13 ta ekran, Orbit MVI, Paging 3, qadam taymerli pishirish rejimi, oʻzbek va rus tillari.", ru: "13 экранов, Orbit MVI, Paging 3, режим готовки с таймерами шагов, узбекский и русский." }, links: [["GitLab", GL + "RecipesApp"]] },
  { name: "Hydro: Water Reminder", k: true, d: { en: "Water reminders with WorkManager, home-screen widget and Firebase.", uz: "WorkManager eslatmalari, bosh ekran vidjeti va Firebase.", ru: "Напоминания о воде на WorkManager, виджет на главном экране и Firebase." }, links: [["Play", PLAY + "com.visionsystems.waterreminder"], ["GitHub", GH + "WaterReminder"]] },
  { name: "Jungle 15 Puzzle", k: true, d: { en: "Puzzle game with a world leaderboard on Firestore and Google sign-in.", uz: "Firestore’da jahon reytingi va Google orqali kirish bor boshqotirma oʻyini.", ru: "Головоломка с мировым рейтингом на Firestore и входом через Google." }, links: [["Play", PLAY + "uz.visionsystemscorp.puzzle15game"], ["GitHub", GH + "Puzzle15_Game"]] },
];

// ---------- skills ----------
const SKILLS = {
  en: [["Flutter & Dart", ["Dart 3", "BLoC / Cubit", "Riverpod", "Provider", "get_it", "go_router", "Dio", "Retrofit", "Freezed", "WebSockets", "Localization"]],
       ["Architecture", ["Clean Architecture", "Repository pattern", "Use cases", "Dependency injection", "MVI", "MVVM"]],
       ["Services", ["Firebase Auth", "FCM", "Crashlytics", "Google Maps", "Yandex MapKit", "Google ML Kit", "REST APIs"]],
       ["Native Android & backend", ["Kotlin", "Jetpack Compose", "Coroutines & Flow", "Hilt", "Room", "WorkManager", "Ktor", "PostgreSQL", "Docker"]]],
};
SKILLS.uz = SKILLS.en.map(([k, v], i) => [["Flutter va Dart", "Arxitektura", "Servislar", "Native Android va backend"][i], v]);
SKILLS.ru = SKILLS.en.map(([k, v], i) => [["Flutter и Dart", "Архитектура", "Сервисы", "Нативный Android и бэкенд"][i], v]);

// ---------- experience / education / awards ----------
const EXP = {
  en: [{ t: "Mobile Developer (Flutter)", o: "Data Business Center, Nukus · freelance", d: "Oct 2025 – Present",
         b: ["Released 4 Flutter apps (Android + iOS) and 4 native Kotlin apps on Google Play and the App Store.",
             "Migrated the government app Xalq murojaati from Kotlin to Flutter without losing users.",
             "Built a shared Flutter foundation: Clean Architecture, BLoC/Cubit, go_router, Dio interceptors, FCM, localization."] },
       { t: "Freelance Mobile Developer", o: "PDP University", d: "", b: ["Built a tablet app for the university cafeteria using Google ML Kit."] }],
  uz: [{ t: "Mobil dasturchi (Flutter)", o: "Data Business Center, Nukus · freelance", d: "2025-yil oktabr – hozir",
         b: ["4 ta Flutter (Android + iOS) va 4 ta native Kotlin ilovani Google Play va App Store’ga chiqardim.",
             "Xalq murojaati davlat ilovasini Kotlin’dan Flutter’ga foydalanuvchilarni yoʻqotmasdan koʻchirdim.",
             "Umumiy Flutter asosini yaratdim: Clean Architecture, BLoC/Cubit, go_router, Dio interceptorlar, FCM, lokalizatsiya."] },
       { t: "Freelance mobil dasturchi", o: "PDP University", d: "", b: ["Universitet oshxonasi uchun Google ML Kit asosida planshet ilova yaratdim."] }],
  ru: [{ t: "Мобильный разработчик (Flutter)", o: "Data Business Center, Нукус · фриланс", d: "окт. 2025 – наст. время",
         b: ["Выпустил 4 Flutter-приложения (Android + iOS) и 4 нативных приложения на Kotlin в Google Play и App Store.",
             "Перенёс государственное приложение Xalq murojaati с Kotlin на Flutter без потери пользователей.",
             "Создал общую основу для Flutter-приложений: Clean Architecture, BLoC/Cubit, go_router, интерсепторы Dio, FCM, локализация."] },
       { t: "Мобильный разработчик (фриланс)", o: "PDP University", d: "", b: ["Сделал планшетное приложение для университетской столовой на Google ML Kit."] }],
};
const EDU = {
  en: [["GITA IT Academy, Tashkent", "Mobile Development", "2025 – 2026"], ["PDP University", "Flutter Development", "2024 – 2025"], ["Tashkent University of Information Technologies", "B.Sc. Computer Engineering", "2020 – 2024"]],
  uz: [["GITA IT Academy, Toshkent", "Mobil dasturlash", "2025 – 2026"], ["PDP University", "Flutter dasturlash", "2024 – 2025"], ["Toshkent axborot texnologiyalari universiteti", "Kompyuter injiniringi, bakalavr", "2020 – 2024"]],
  ru: [["GITA IT Academy, Ташкент", "Мобильная разработка", "2025 – 2026"], ["PDP University", "Flutter-разработка", "2024 – 2025"], ["Ташкентский университет информационных технологий", "Бакалавр, компьютерная инженерия", "2020 – 2024"]],
};
const AWARDS = {
  en: [["1st place, “Best Website”", "InnovAItion Hack 2025 — Cup of the Chairman of the Supreme Council of Karakalpakstan"],
       ["1st place", "Angel Connect hackathon — IT Park “AI LAB”, ProBusiness, U-Enter"],
       ["1st place, “Best Website”", "“Zamonaviy kasblar” competition — Karakalpakstan stage, 2026"]],
  uz: [["1-oʻrin, “Eng yaxshi veb-sayt”", "InnovAItion Hack 2025 — Qoraqalpogʻiston Respublikasi Joqarǵı Keńesi Raisi kubogi"],
       ["1-oʻrin", "Angel Connect hakatoni — IT Park “AI LAB”, ProBusiness, U-Enter"],
       ["1-oʻrin, “Eng yaxshi veb-sayt”", "“Zamonaviy kasblar” tanlovi — Qoraqalpogʻiston bosqichi, 2026"]],
  ru: [["1-е место, «Лучший веб-сайт»", "InnovAItion Hack 2025 — Кубок Председателя Жокаргы Кенеса Республики Каракалпакстан"],
       ["1-е место", "Хакатон Angel Connect — IT Park «AI LAB», ProBusiness, U-Enter"],
       ["1-е место, «Лучший веб-сайт»", "Конкурс «Zamonaviy kasblar» — этап Республики Каракалпакстан, 2026"]],
};

// ---------- render ----------
const $ = (s) => document.querySelector(s);

function linksHtml(links, ghost = false) {
  return links.map(([l, u], i) => `<a ${ghost || i > 0 ? 'class="ghost"' : ""} href="${u}" target="_blank" rel="noopener">${l} ↗</a>`).join("");
}

function render(lang) {
  const t = T[lang];
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i]").forEach((el) => { el.textContent = t[el.dataset.i]; });
  document.querySelectorAll(".lang button").forEach((b) => b.classList.toggle("on", b.dataset.lang === lang));

  const resume = $("#resumeBtn");
  resume.href = lang === "uz" ? "assets/Adilxan_Kenesov_Resume_UZ.pdf" : "assets/Adilxan_Kenesov_Resume_EN.pdf";

  $("#stats").innerHTML = t.stats.map(([b, s]) => `<div class="stat"><b>${b}</b><span>${s}</span></div>`).join("");

  $("#appCards").innerHTML = APPS.map((a) => `
    <article class="card">
      <div class="top"><h3>${a.name}</h3><span class="tag">${a.tag}</span></div>
      <p>${a.desc[lang]}</p>
      <div class="metrics">${a.metrics[lang].map((m) => `<span>${m}</span>`).join("")}</div>
      <div class="stack">${a.stack}</div>
      <div class="store">${linksHtml(a.links)}</div>
    </article>`).join("");

  $("#projCards").innerHTML = PROJECTS.map((p) => `
    <article class="pc">
      <h3>${p.name}<span class="tag ${p.k ? "k" : ""}">${p.k ? "Kotlin" : "Flutter"}</span></h3>
      <p>${p.d[lang]}</p>
      <div class="store">${linksHtml(p.links)}</div>
    </article>`).join("");

  $("#skillList").innerHTML = SKILLS[lang].map(([k, v]) => `
    <div class="sk"><h3>${k}</h3><div class="chips">${v.map((s) => `<span>${s}</span>`).join("")}</div></div>`).join("");

  $("#expList").innerHTML = EXP[lang].map((e) => `
    <div class="ti"><h3>${e.t}</h3><div class="meta">${e.o}${e.d ? " · " + e.d : ""}</div>
    <ul>${e.b.map((x) => `<li>${x}</li>`).join("")}</ul></div>`).join("");

  $("#eduList").innerHTML = EDU[lang].map(([n, p, d]) => `
    <div class="ti"><h3>${n}</h3><div class="meta">${p} · ${d}</div></div>`).join("");

  $("#awardList").innerHTML = AWARDS[lang].map(([b, p]) => `<div class="aw"><b>🏆 ${b}</b><p>${p}</p></div>`).join("");

  try { localStorage.setItem("lang", lang); } catch (e) {}
}

document.querySelectorAll(".lang button").forEach((b) => b.addEventListener("click", () => render(b.dataset.lang)));
$("#year").textContent = new Date().getFullYear();

let start = "en";
try {
  const q = new URLSearchParams(location.search).get("lang");
  const saved = (q && T[q]) ? q : localStorage.getItem("lang");
  const nav = (navigator.language || "").slice(0, 2);
  start = saved || (nav === "ru" ? "ru" : nav === "uz" ? "uz" : "en");
} catch (e) {}
render(start);
