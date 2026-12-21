'use strict';

/*
 * Host & IP Checker for check-host.net — background service worker (Chrome MV3).
 * All network requests to check-host.net run here to avoid CORS limits.
 */

const ext = (typeof browser !== 'undefined' && browser.runtime) ? browser : chrome;
const SITE = 'https://check-host.net';
const ALLOWED_CHECKS = new Set(['ping', 'http', 'tcp', 'udp', 'dns']);

async function fetchWithTimeout(url, options = {}, timeoutMs = 25000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, Object.assign({}, options, { signal: controller.signal }));
  } finally {
    clearTimeout(timer);
  }
}

async function handle(msg) {
  switch (msg && msg.type) {
    case 'me': {
      const r = await fetchWithTimeout(`${SITE}/ip/widget.js?_=${Date.now()}`, { cache: 'no-store' });
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return await r.text();
    }

    case 'info': {
      const host = String(msg.host || '').trim();
      if (!host) throw new Error('Empty host');
      const lang = msg.lang === 'ru' ? 'ru' : 'en';
      const url = `${SITE}/ip-info?host=${encodeURIComponent(host)}&lang=${lang}`;
      const r = await fetchWithTimeout(url, {
        cache: 'no-store',
        headers: { 'Accept': 'text/html' }
      }, 30000);
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return await r.text();
    }

    case 'whois': {
      const host = String(msg.host || '').trim();
      if (!host) throw new Error('Empty host');
      const r = await fetchWithTimeout(`${SITE}/ip-info/whois`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: 'host=' + encodeURIComponent(host)
      }, 40000);
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return await r.text();
    }

    case 'startCheck': {
      const type = String(msg.checkType || '');
      if (!ALLOWED_CHECKS.has(type)) throw new Error('Bad check type');
      const host = String(msg.host || '').trim();
      if (!host) throw new Error('Empty host');
      const url = `${SITE}/check-${type}?host=${encodeURIComponent(host)}`;
      const r = await fetchWithTimeout(url, {
        cache: 'no-store',
        headers: { 'Accept': 'application/json' }
      }, 30000);
      const text = await r.text();
      let data;
      try {
        data = JSON.parse(text);
      } catch (e) {
        throw new Error('Bad response');
      }
      if (!r.ok && !data) throw new Error('HTTP ' + r.status);
      return data;
    }

    case 'result': {
      const id = String(msg.id || '');
      if (!/^[a-z0-9]+$/i.test(id)) throw new Error('Bad request id');
      const r = await fetchWithTimeout(`${SITE}/check-result/${encodeURIComponent(id)}`, {
        cache: 'no-store',
        headers: { 'Accept': 'application/json' }
      }, 20000);
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return await r.json();
    }

    default:
      throw new Error('Unknown message type');
  }
}

ext.runtime.onMessage.addListener((msg, sender, sendResponse) => {
  handle(msg).then(
    (data) => sendResponse({ ok: true, data }),
    (err) => sendResponse({ ok: false, error: String((err && err.message) || err) })
  );
  // keep the message channel open for the async response
  return true;
});
