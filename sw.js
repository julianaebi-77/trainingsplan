// Offline-Cache nur für die eigenen App-Dateien (keine Daten): zuerst Netz für Updates, sonst Cache.
const CACHE = 'trainingsplan-v11';
const FILES = ['./', './index.html', './app.js', './rbh.js', './manifest.webmanifest', './apple-touch-icon.png', './icon-192.png', './icon-512.png','./pack-update.bin','./img/rbh/male-front-light.webp','./img/rbh/male-back-light.webp','./img/rbh/male-front-dark.webp','./img/rbh/male-back-dark.webp'].concat(["./img/bank_lh-0.jpg", "./img/bank_lh-1.jpg", "./img/bauchmaschine-0.jpg", "./img/bauchmaschine-1.jpg", "./img/beinheben-0.jpg", "./img/beinheben-1.jpg", "./img/brust_dips-0.jpg", "./img/brust_dips-1.jpg", "./img/butterfly-0.jpg", "./img/butterfly-1.jpg", "./img/butterfly_reverse-0.jpg", "./img/butterfly_reverse-1.jpg", "./img/curl_schraeg-0.jpg", "./img/curl_schraeg-1.jpg", "./img/face_pull-0.jpg", "./img/face_pull-1.jpg", "./img/hammercurl-0.jpg", "./img/hammercurl-1.jpg", "./img/high_row-0.jpg", "./img/high_row-1.jpg", "./img/kabel_crunch-0.jpg", "./img/kabel_crunch-1.jpg", "./img/kabel_curl-0.jpg", "./img/kabel_curl-1.jpg", "./img/kabel_kreuz-0.jpg", "./img/kabel_kreuz-1.jpg", "./img/kabel_reverse-0.jpg", "./img/kabel_reverse-1.jpg", "./img/kabel_rudern-0.jpg", "./img/kabel_rudern-1.jpg", "./img/kh_bank-0.jpg", "./img/kh_bank-1.jpg", "./img/kh_rudern-0.jpg", "./img/kh_rudern-1.jpg", "./img/kh_schraeg-0.jpg", "./img/kh_schraeg-1.jpg", "./img/kh_schulterdruecken-0.jpg", "./img/kh_schulterdruecken-1.jpg", "./img/klimmzug_unterst-0.jpg", "./img/klimmzug_unterst-1.jpg", "./img/latzug_breit-0.jpg", "./img/latzug_breit-1.jpg", "./img/latzug_eng-0.jpg", "./img/latzug_eng-1.jpg", "./img/lh_curl-0.jpg", "./img/lh_curl-1.jpg", "./img/lh_rudern-0.jpg", "./img/lh_rudern-1.jpg", "./img/liegestuetz-0.jpg", "./img/liegestuetz-1.jpg", "./img/maschine_bank-0.jpg", "./img/maschine_bank-1.jpg", "./img/plank-0.jpg", "./img/plank-1.jpg", "./img/rudermaschine-0.jpg", "./img/rudermaschine-1.jpg", "./img/schraegbank_lh-0.jpg", "./img/schraegbank_lh-1.jpg", "./img/schraegbrustpresse-0.jpg", "./img/schraegbrustpresse-1.jpg", "./img/schulterpresse-0.jpg", "./img/schulterpresse-1.jpg", "./img/scottcurl-0.jpg", "./img/scottcurl-1.jpg", "./img/seitenhebemaschine-0.jpg", "./img/seitenhebemaschine-1.jpg", "./img/seitheben_kabel-0.jpg", "./img/seitheben_kabel-1.jpg", "./img/seitheben_kh-0.jpg", "./img/seitheben_kh-1.jpg", "./img/tbar-0.jpg", "./img/tbar-1.jpg", "./img/trizeps_dips-0.jpg", "./img/trizeps_dips-1.jpg", "./img/trizeps_lh_liegen-0.jpg", "./img/trizeps_lh_liegen-1.jpg", "./img/trizeps_seil-0.jpg", "./img/trizeps_seil-1.jpg", "./img/trizeps_stange-0.jpg", "./img/trizeps_stange-1.jpg", "./img/trizeps_ueberkopf-0.jpg", "./img/trizeps_ueberkopf-1.jpg", "./img/waden_sitzend-0.jpg", "./img/waden_sitzend-1.jpg", "./img/waden_stehend-0.jpg", "./img/waden_stehend-1.jpg", "./img/wadenpresse-0.jpg", "./img/wadenpresse-1.jpg"]);
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  if (/\/garmin(-det)?\.bin$/.test(url.pathname)) {
    const k = new Request(url.origin + url.pathname);
    e.respondWith(fetch(e.request, { cache: 'no-store' })
      .then(res => { if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(k, copy)); } return res; })
      .catch(() => caches.match(k).then(r => r || new Response('', { status: 504 }))));
    return;
  }
  e.respondWith(
    fetch(e.request, { cache: 'no-cache' })
      .then(res => { if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); } return res; })
      .catch(() => caches.match(e.request).then(r => r || caches.match('./index.html')))
  );
});
