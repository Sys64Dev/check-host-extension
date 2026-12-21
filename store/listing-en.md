# AMO listing — English (en-US)

## Name
Check-host.net

## Summary (max 250 chars)
Unofficial check-host.net client in a compact Firefox popup: Info, Ping, HTTP, TCP, UDP and DNS. Checks the active tab's domain in one click, with all data coming directly from check-host.net.

## Description

Check-host.net is an unofficial, compact client for check-host.net in Firefox. It is not affiliated with, sponsored by, or endorsed by check-host.net; all data and checks are provided by the check-host.net service.

Features:

- Info right on open. Click the toolbar button: the active tab's domain is filled in and full website / IP info loads immediately — 8 geolocation databases, CloudFlare CDN, whois on demand, BGP and DNS links.
- Ping from 61 nodes worldwide: packet loss, rtt min / avg / max, IP address.
- HTTP: response code, load time, server IP.
- TCP port and UDP port: connect to the specified port (e.g. example.com:443).
- DNS: A, AAAA and other records with TTL.
- Results table with country flags, click-to-sort headers, node tooltip (node, IP, AS number, bgp.tools link) and a permanent report link.
- "Your IP" widget: the eye icon masks/unmasks the IP, clicking the IP opens Info for your own address.
- Dark and light themes, English and Russian interface — settings are remembered.

How it works:

Every request goes directly to check-host.net: the extension uses the service's publicly available API and pages (/check-ping, /check-http, /check-tcp, /check-udp, /check-dns, /check-result, /ip-info, /ip-info/whois, /ip/widget.js). There are no ads, no analytics and no third-party scripts.

Data transmission:

When you open the extension popup, the active tab's domain is sent to check-host.net to show information about it right away. Hostnames you type are also sent to check-host.net to run checks. The developer does not receive or store this data. Settings (theme, language, last checked host, IP masking flag) are stored locally in the browser only.

Permissions:

- Access the active tab — to read the open page's domain after you click the toolbar button.
- Storage — to keep UI settings locally.
- Access to check-host.net — to load information and run checks.

Limitations:

- Maps in the Info cards are not embedded — only the data tables are shown.
- The node tooltip shows node, IP and AS number (datacenter and ISP are not available via the API).

## Categories
Web Development

## Tags
check-host, ping, http, dns, tcp, udp, whois, ip, network, website monitoring

## Support email
ppasovic567@gmail.com

## Privacy policy
URL: https://sys64dev.github.io/check-host-extension/privacy.html
