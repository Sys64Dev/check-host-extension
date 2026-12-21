Add-on: Check-host.net 1.0.2 (ID: cheack-host@local.addon). Unofficial client for check-host.net; not affiliated with or endorsed by check-host.net.

What it does: a compact popup (780x600) showing check-host.net information and checks for the active tab's domain or a hostname typed by the user: Info (IP/geo/whois), Ping, HTTP, TCP port, UDP port, DNS.

Code overview: plain, unminified HTML/CSS/JS included as-is in the package (no separate source archive needed). No content scripts, no page injection, no eval, no remote code, no third-party JS.
- background.js: the only code that calls fetch(); proxies requests to https://check-host.net and replies to the popup via runtime.sendMessage.
- popup.js, popup.html, popup.css: UI, polling, sorting, themes/languages, local settings.
Endpoints used (all https://check-host.net):
- GET /ip/widget.js — on popup open, for the user's own IP/country widget.
- GET /ip-info?host=<host>&lang=<ru|en> — on popup open for the active tab's domain or when the user clicks a check; the HTML is parsed with DOMParser and its tables are shown.
- POST /ip-info/whois — only after clicking "Retrieve whois data".
- GET /check-{ping,http,tcp,udp,dns}?host=<host> — only after clicking the matching button (no max_nodes = all 61 default nodes).
- GET /check-result/<id> — result polling every 1.5 s (max 60 s).

Permissions:
- activeTab: read the active tab's domain after the toolbar button click to prefill the host field and show Info. No access to other pages.
- storage: local settings only (theme, language, IP-mask flag, last checked host).
- https://check-host.net/*: the data requests listed above.

Data / consent: the manifest declares browsingActivity because the active tab's hostname (not URL path, page content or cookies) is sent to check-host.net when the popup opens — the add-on's core function, started by the user's click. The popup displays a persistent footer notice explaining that the active tab domain or entered host is sent to check-host.net. No analytics, ads, telemetry or developer servers; the developer collects and stores nothing. check-host.net is the only host contacted.

Assets: icons/icon*.png, images/favicon.png, images/mainlogo.png and images/mainlogo-dark.png are original custom logo artwork created for this extension (distinct gradient "C" mark). css/site.css, UI icons, preloaders and country flags in images/ are sourced for UI compatibility; no ads. Desktop Firefox 142+; Android not targeted.
