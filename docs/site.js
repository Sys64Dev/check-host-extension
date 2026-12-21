'use strict';

/*
 * Update these 3 URLs after publishing on Chrome Web Store / Firefox AMO / GitHub.
 */
const SITE_LINKS = {
  chrome: '', // e.g. 'https://chromewebstore.google.com/detail/...'
  firefox: 'https://addons.mozilla.org/ru/firefox/addon/check-host-net-unofficial/',
  github: 'https://github.com/Sys64Dev/check-host-extension'
};

const I18N = {
  ru: {
    navPrivacy: 'Политика',
    navGithub: 'GitHub',
    badge: 'Неофициальное расширение для Chrome и Firefox',
    heroTitlePrefix: 'Host & IP Checker для ',
    heroSub: 'Компактный клиент check-host.net в одном окне браузера: IP-геолокация, whois, Ping, HTTP, TCP, UDP и DNS с 61 сервера по всему миру.',
    btnChrome: 'Скачать для Chrome',
    btnFirefox: 'Скачать для Firefox',
    btnGithub: 'GitHub (исходники)',
    btnNoteReady: 'Бесплатно, без рекламы, аналитики и сторонних трекеров.',
    btnNotePendingChrome: 'Ссылка на Chrome Web Store появится сразу после одобрения модерации.',
    tabInfo: 'Инфо',
    tabPing: 'Ping (61 узел)',
    tabNode: 'Карточка узла',
    tabHttp: 'HTTP',
    tabLight: 'Светлая тема (EN)',
    featuresTitle: 'Что умеет',
    f1Title: 'Открытие в один клик',
    f1Text: 'Нажмите на иконку расширения — домен активной вкладки подставится сам и сразу загрузит Инфо.',
    f2Title: '61 узел по всему миру',
    f2Text: 'Ping, HTTP, TCP-порт, UDP-порт и DNS с флагами, сортировкой по столбцам и постоянной ссылкой на отчёт.',
    f3Title: 'Все базы геолокации',
    f3Text: 'DB-IP, IPGeolocation, MaxMind, IPInfo, CloudFlare CDN, кнопка whois и ссылки BGP.tools / HE.net / PeeringDB.',
    f4Title: 'Виджет «Ваш IP»',
    f4Text: 'Показывает ваш IP и страну; значок глаза скрывает адрес от лишних глаз, клик запускает Инфо.',
    f5Title: 'Темы и языки',
    f5Text: 'Светлая и тёмная тема, русский и английский интерфейс. Настройки сохраняются локально.',
    f6Title: 'Без трекеров и рекламы',
    f6Text: 'Только прямые запросы на check-host.net. Открытый исходный код, без сборщиков и скрытой аналитики.',
    privTitle: 'Прозрачная работа с данными',
    privText: 'При открытии окна домен активной вкладки (только имя хоста, без путей и содержимого страниц) отправляется на check-host.net для выполнения проверки. Разработчик ничего не собирает и не хранит.',
    privEn: 'Privacy Policy (EN)',
    privRu: 'Политика (RU)',
    footerDisclaimer: 'Неофициальный клиент check-host.net. Не связан с администрацией check-host.net и не одобрен ею.'
  },
  en: {
    navPrivacy: 'Privacy',
    navGithub: 'GitHub',
    badge: 'Unofficial extension for Chrome and Firefox',
    heroTitlePrefix: 'Host & IP Checker for ',
    heroSub: 'A compact check-host.net client in your browser popup: IP geolocation, whois, Ping, HTTP, TCP, UDP, and DNS from 61 nodes worldwide.',
    btnChrome: 'Download for Chrome',
    btnFirefox: 'Download for Firefox',
    btnGithub: 'GitHub (source)',
    btnNoteReady: 'Free, no ads, no analytics, and no third-party trackers.',
    btnNotePendingChrome: 'The Chrome Web Store link will go live right after review approval.',
    tabInfo: 'Info',
    tabPing: 'Ping (61 nodes)',
    tabNode: 'Node details',
    tabHttp: 'HTTP',
    tabLight: 'Light theme (EN)',
    featuresTitle: 'Features',
    f1Title: 'One-click Info',
    f1Text: 'Click the toolbar icon: the active tab domain fills in automatically and loads full IP/host info right away.',
    f2Title: '61 nodes worldwide',
    f2Text: 'Ping, HTTP, TCP port, UDP port, and DNS with flags, sortable columns, and permanent report links.',
    f3Title: 'Geolocation & whois',
    f3Text: 'DB-IP, IPGeolocation, MaxMind, IPInfo, CloudFlare CDN, on-demand whois, plus BGP.tools / HE.net / PeeringDB links.',
    f4Title: '“Your IP” widget',
    f4Text: 'Shows your IP and country; the eye icon masks the address, and clicking it opens Info for your own IP.',
    f5Title: 'Themes & languages',
    f5Text: 'Light and dark themes, English and Russian UI. Preferences are saved locally in your browser.',
    f6Title: 'Zero trackers or ads',
    f6Text: 'Only direct requests to check-host.net. Plain open source code with no analytics or bundlers.',
    privTitle: 'Transparent data handling',
    privText: 'When you open the popup, the active tab hostname (domain only, never page content or URL paths) is sent to check-host.net to run checks. The developer collects and stores nothing.',
    privEn: 'Privacy Policy (EN)',
    privRu: 'Политика (RU)',
    footerDisclaimer: 'Unofficial client for check-host.net. Not affiliated with or endorsed by check-host.net.'
  }
};

function applyLinks() {
  const chromeBtn = document.getElementById('btnChrome');
  const firefoxBtn = document.getElementById('btnFirefox');
  const githubBtn = document.getElementById('btnGithub');
  const navGithub = document.getElementById('navGithub');
  const footerGithub = document.getElementById('footerGithub');

  let detectedRepo = SITE_LINKS.github;
  if (!detectedRepo && location.hostname.endsWith('.github.io')) {
    const user = location.hostname.replace(/\.github\.io$/, '');
    const seg = location.pathname.split('/').filter(Boolean)[0];
    if (user && seg) detectedRepo = 'https://github.com/' + user + '/' + seg;
  }

  if (SITE_LINKS.chrome) {
    chromeBtn.href = SITE_LINKS.chrome;
    chromeBtn.removeAttribute('aria-disabled');
  } else {
    chromeBtn.href = '#download';
    chromeBtn.dataset.pending = '1';
  }

  if (SITE_LINKS.firefox) {
    firefoxBtn.href = SITE_LINKS.firefox;
  }

  if (detectedRepo) {
    githubBtn.href = detectedRepo;
    if (navGithub) navGithub.href = detectedRepo;
    if (footerGithub) footerGithub.href = detectedRepo;
  }
}

function setLang(lang) {
  const key = lang === 'en' ? 'en' : 'ru';
  const d = I18N[key];
  document.documentElement.lang = key;
  try { localStorage.setItem('site_lang', key); } catch (e) { /* ignore */ }

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const k = el.getAttribute('data-i18n');
    if (d[k]) el.textContent = d[k];
  });

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.lang === key);
  });

  const note = document.getElementById('btnNote');
  const chromePending = !SITE_LINKS.chrome;
  if (note) note.textContent = chromePending ? d.btnNotePendingChrome : d.btnNoteReady;
}

function initTabs() {
  const img = document.getElementById('previewImg');
  const tabs = document.querySelectorAll('.tab-btn');
  tabs.forEach((btn) => {
    btn.addEventListener('click', () => {
      tabs.forEach((t) => t.classList.remove('active'));
      btn.classList.add('active');
      img.src = btn.dataset.src;
      img.alt = btn.textContent;
    });
  });
}

document.addEventListener('DOMContentLoaded', () => {
  applyLinks();
  initTabs();

  const chromeBtn = document.getElementById('btnChrome');
  if (chromeBtn) {
    chromeBtn.addEventListener('click', (e) => {
      if (chromeBtn.dataset.pending === '1') {
        e.preventDefault();
        const lang = document.documentElement.lang === 'en' ? 'en' : 'ru';
        alert(lang === 'en'
          ? 'Chrome Web Store listing is currently under review. You can check the source code on GitHub in the meantime.'
          : 'Страница в Chrome Web Store пока на модерации. Исходники уже доступны на GitHub.');
      }
    });
  }

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => setLang(btn.dataset.lang));
  });

  let saved = '';
  try { saved = localStorage.getItem('site_lang') || ''; } catch (e) { /* ignore */ }
  const initial = saved === 'en' || saved === 'ru'
    ? saved
    : ((navigator.language || '').toLowerCase().startsWith('ru') ? 'ru' : 'en');
  setLang(initial);
});
