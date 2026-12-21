# Публикация в Chrome Web Store — пошагово

- Privacy Policy URL: `https://sys64dev.github.io/check-host-extension/privacy.html`
- Главная страница проекта: `https://sys64dev.github.io/check-host-extension/`
- GitHub репозиторий: `https://github.com/Sys64Dev/check-host-extension`

## Вкладка Privacy practices (Конфиденциальность)

Single purpose description:
```text
Quickly check the active tab's domain or a user-entered hostname/IP using check-host.net (IP geolocation, whois, Ping, HTTP, TCP, UDP, and DNS) in a compact popup.
```

Permission justifications:
- `activeTab`: Reads only the active tab's hostname (domain) after the user clicks the extension toolbar icon, to prefill the input field and immediately load website/IP info from check-host.net. No page content, paths, cookies, or other tabs are accessed.
- `storage`: Stores UI preferences locally in the browser only: selected theme (light/dark), language (EN/RU), IP masking toggle for the "Your IP" widget, and the last checked host as a fallback for internal browser pages.
- `host_permissions` (`https://check-host.net/*`): Sends user-initiated and popup-open diagnostic requests directly to https://check-host.net (IP info, whois, Ping/HTTP/TCP/UDP/DNS checks, check results, and the "Your IP" widget) from the background service worker to avoid CORS restrictions. No other hosts are contacted.

Remote code: No, I am not using remote code.
Support email: `ppasovic567@gmail.com`
