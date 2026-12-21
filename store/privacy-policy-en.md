# Privacy Policy — “Check-host.net” extension

Effective date: December 20, 2026

“Check-host.net” is an unofficial Firefox client for the check-host.net service. The extension is not affiliated with, sponsored by, or endorsed by check-host.net. All website, IP and check data is provided by the check-host.net service.

## 1. What the developer does NOT do

- Does not collect, receive or store users' personal data.
- Does not use analytics, counters, ads, trackers or identifiers.
- Does not sell or share data with third parties.
- Has no servers of its own: the extension makes no network requests anywhere except check-host.net.

## 2. What is sent to check-host.net and why

To work, the extension contacts the check-host.net service (check-host.net) over HTTPS:

| When | What is sent | Purpose |
| --- | --- | --- |
| You click the extension's toolbar button | The active tab's domain (hostname) | To immediately show website information: IP geolocation, whois, BGP/DNS links |
| You start a check (Info, Ping, HTTP, TCP port, UDP port, DNS) | The address you entered (domain or IP) and the check type | So the service performs the check and returns the result |
| You click “Retrieve whois data” | The address you entered | To fetch whois data |
| The extension popup opens | — (a request to check-host.net) | To show your IP and country in the “Your IP” widget |

With any network request to check-host.net, the service — like any website — sees your IP address and standard technical request data (browser User-Agent, headers). Processing of that data on check-host.net's side is governed by check-host.net's own privacy policy.

Only the active tab's domain (hostname) is read. Page content, URL paths, cookies, passwords and form data are neither read nor transmitted by the extension.

## 3. What is stored locally in the browser

The extension's local storage (`browser.storage.local`) keeps UI settings only:

- selected theme (dark/light);
- selected language (Russian/English);
- the “Your IP” widget masking flag;
- the last checked address (used as a fallback when the active tab has no domain).

This data never leaves your browser and is removed together with the extension.

## 4. Consent and opting out

The active tab's domain is sent to check-host.net only after you click the extension's toolbar button (or start a check manually). If you do not want to send the domain, do not open the extension on that tab or do not install it.

## 5. Changes

If what data is transmitted ever changes, this policy will be updated and the extension manifest will declare the corresponding data types.

## 6. Contact

Privacy questions: ppasovic567@gmail.com
