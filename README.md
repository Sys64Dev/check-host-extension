<p align="center">
  <img src="docs/assets/logo.png" width="96" height="96" alt="Host &amp; IP Checker logo" />
</p>

<h1 align="center">Host &amp; IP Checker for check-host.net</h1>

<p align="center">
  Неофициальное компактное расширение <strong>check-host.net</strong> для <strong>Chrome</strong> и <strong>Firefox</strong>.<br />
  IP-геолокация, whois, Ping, HTTP, TCP, UDP и DNS с 61 сервера по всему миру в одном окне 780×600.
</p>

<p align="center">
  <img src="docs/assets/preview-info.png" alt="Host &amp; IP Checker preview" width="820" />
</p>

> Это неофициальный клиент [check-host.net](https://check-host.net). Расширение не связано с администрацией check-host.net и не одобрено ею. Иконка и логотип — оригинальная графика проекта.

## Живой сайт и политика конфиденциальности

- Главная страница (GitHub Pages): [https://sys64dev.github.io/check-host-extension/](https://sys64dev.github.io/check-host-extension/)
- Privacy Policy URL (EN, для Chrome Web Store): [https://sys64dev.github.io/check-host-extension/privacy.html](https://sys64dev.github.io/check-host-extension/privacy.html)
- Политика конфиденциальности (RU): [https://sys64dev.github.io/check-host-extension/privacy-ru.html](https://sys64dev.github.io/check-host-extension/privacy-ru.html)

## Возможности

- **Открытие в один клик.** При клике на иконку расширения домен активной вкладки подставляется сам и сразу загружает **Инфо**.
- **Все 6 инструментов:** `Инфо`, `Ping`, `HTTP`, `TCP-порт`, `UDP-порт`, `DNS`.
- **Инфо и геолокация:** DB-IP, IPGeolocation.io, IP2Location, MaxMind GeoIP, IPInfo.io, Amper, ipapi.is, IPInfo.zip, CloudFlare CDN, кнопка **whois** и ссылки BGP / DNS.
- **61 узел по всему миру:** флаги, сортировка по столбцам, карточка узла (узел, IP, AS, ссылка на bgp.tools), постоянная ссылка на отчёт.
- **Виджет «Ваш IP»:** IP, страна и флаг; иконка глаза скрывает/показывает IP; клик запускает Инфо по вашему IP.
- **Светлая / тёмная тема** и **RU / EN интерфейс** с сохранением настроек.
- **Без рекламы, аналитики и трекеров.** Только прямые запросы к `https://check-host.net`.

## Скриншоты

| Ping (61 узел) | Карточка узла | HTTP | Светлая тема (EN) |
| :---: | :---: | :---: | :---: |
| <img src="docs/assets/preview-ping.png" width="220" alt="Ping" /> | <img src="docs/assets/preview-node.png" width="220" alt="Node" /> | <img src="docs/assets/preview-http.png" width="220" alt="HTTP" /> | <img src="docs/assets/preview-light.png" width="220" alt="Light EN" /> |

## Структура репозитория

| Путь | Назначение |
| --- | --- |
| `manifest.json`, `background.js`, `popup.*`, `css/`, `icons/`, `images/` | Версия для **Firefox** (Manifest V2, v1.0.2) |
| `chrome/` | Версия для **Chrome / Chromium** (Manifest V3, v1.0.0) |
| `docs/` | Сайт проекта для GitHub Pages (`index.html`, `privacy.html`, `privacy-ru.html`) |
| `tools/build-xpi.ps1` | Сборка `check-host.xpi` для Firefox |
| `chrome-store/` | Сборка `.zip`, RGB-скриншоты, промо-плитка и гайд для Chrome Web Store |
| `store/` | Листинг, заметки ревьюеру и скриншоты для Firefox AMO |
| `.github/workflows/pages.yml` | Автодеплой папки `docs/` на GitHub Pages |

## Установка из исходников

### Firefox (Manifest V2)

1. Откройте `about:debugging#/runtime/this-firefox`.
2. Нажмите **«Загрузить временное дополнение…»**.
3. Выберите `manifest.json` в корне проекта (или готовый `check-host.xpi`).

Сборка и проверка:

```powershell
powershell -ExecutionPolicy Bypass -File tools\build-xpi.ps1
npx web-ext lint
```

### Chrome / Edge / Brave (Manifest V3)

1. Откройте `chrome://extensions`.
2. Включите **«Режим разработчика»**.
3. Нажмите **«Загрузить распакованное расширение»** и выберите папку `chrome/`.

Сборка архива для Chrome Web Store:

```powershell
powershell -ExecutionPolicy Bypass -File chrome-store\build-chrome-zip.ps1
```

## Приватность и данные

- При открытии окна домен активной вкладки (только имя хоста, без путей URL, кук и содержимого страниц) отправляется на `https://check-host.net` для показа Инфо; введённые вручную адреса — при запуске проверок.
- В нижней части окна расширения постоянно показано уведомление о передаче домена.
- Разработчик ничего не собирает и не хранит. Локально (`storage.local`) сохраняются только тема, язык, флаг маскировки IP и последний проверенный хост.
- Политика конфиденциальности: [`docs/privacy.html`](docs/privacy.html) (EN) и [`docs/privacy-ru.html`](docs/privacy-ru.html) (RU).

## Контакт

Вопросы и предложения: `ppasovic567@gmail.com`

## Включение GitHub Pages

После загрузки репозитория на GitHub:

1. Откройте **Settings → Pages**.
2. В разделе **Build and deployment** выберите **GitHub Actions** (сработает `.github/workflows/pages.yml`) либо **Deploy from a branch** → `main` / `/docs`.
3. Готовые адреса:
   - Главная страница: `https://sys64dev.github.io/check-host-extension/`
   - Privacy Policy URL для Chrome Web Store: `https://sys64dev.github.io/check-host-extension/privacy.html`
   - Политика (RU): `https://sys64dev.github.io/check-host-extension/privacy-ru.html`
4. После одобрения расширения в Chrome Web Store и Firefox AMO впишите ссылки в `SITE_LINKS` в начале файла `docs/site.js`.
