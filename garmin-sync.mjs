// Holt Schlaf, HRV, Ruhepuls, Body Battery, VO2max und Läufe über die Garmin Personal API,
// verschlüsselt alles mit TP_DATA_KEY (AES-256-GCM) und schreibt <ordner>/garmin.bin.
// Das Protokoll ist öffentlich sichtbar: Es werden nur Statuscodes ausgegeben, nie Daten.
import { writeFileSync } from 'node:fs';
import { webcrypto as C } from 'node:crypto';

const OUT = process.argv[2] || '_site';
const KEY = (process.env.GARMIN_API_KEY || '').trim();
const DK = (process.env.TP_DATA_KEY || '').trim();
const H = process.env.GARMIN_BASE || 'https://personal.connectapi.garmin.com';
if (!KEY || !DK) { console.log('Secrets GARMIN_API_KEY oder TP_DATA_KEY fehlen – übersprungen'); process.exit(0); }
const dk = Buffer.from(DK.replace(/-/g, '+').replace(/_/g, '/'), 'base64');
if (dk.length !== 32) { console.log('TP_DATA_KEY hat das falsche Format'); process.exit(1); }

const ymd = d => new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Zurich', year: 'numeric', month: '2-digit', day: '2-digit' }).format(d);
const days = [0, 1, 2].map(i => ymd(new Date(Date.now() - i * 864e5)));
const start = days[days.length - 1], end = days[0];

const tr = await fetch(H + '/personalapitoken-service/personal-api/personal-api-key/token', { method: 'POST', headers: { Authorization: 'ApiKey ' + KEY } });
console.log('Token:', tr.status);
if (!tr.ok) { console.log(tr.status === 401 || tr.status === 403 ? 'Garmin-Schlüssel ungültig oder abgelaufen' : 'Token-Abruf fehlgeschlagen'); process.exit(1); }
let token = (await tr.text()).trim();
if (token.startsWith('{')) { try { const j = JSON.parse(token); token = j.access_token || j.accessToken || j.token || token; } catch {} }

async function get(path) {
  try {
    const r = await fetch(H + path, { headers: { Authorization: 'Bearer ' + token, Accept: 'application/json' } });
    console.log(path.split('?')[0].replace(/\d{4}-\d\d-\d\d/g, 'DATUM'), r.status);
    if (!r.ok) return null;
    const t = await r.text();
    try { return JSON.parse(t); } catch { return null; }
  } catch (e) { console.log(path.split('?')[0], 'Netzwerkfehler'); return null; }
}
async function first(...paths) { for (const p of paths) { const v = await get(p); if (v != null) return v; } return null; }
function find(o, keys, lo, hi) {
  for (const k of keys) {
    const q = [o], seen = new Set();
    while (q.length) {
      const x = q.shift();
      if (!x || typeof x !== 'object' || seen.has(x)) continue;
      seen.add(x);
      if (!Array.isArray(x) && Object.prototype.hasOwnProperty.call(x, k)) { const v = Number(x[k]); if (Number.isFinite(v) && v >= lo && v <= hi) return v; }
      for (const v of Object.values(x)) if (v && typeof v === 'object') q.push(v);
    }
  }
  return null;
}

const out = { v: 1, ts: Date.now(), days: {}, vo2: null, runs: [] };
for (const d of days) {
  const sleep = await get(`/sleep-service/sleep/dailySleep?date=${d}`);
  const hrv = await get(`/hrv-service/hrv/${d}`);
  const sum = await first(`/usersummary-service/usersummary/daily?calendarDate=${d}`, `/usersummary-service/usersummary/daily?date=${d}`);
  const e = {};
  const sl = find(sleep, ['sleepTimeSeconds'], 0, 16 * 3600); if (sl != null) e.sleep = Math.round(sl / 36) / 100;
  e.hrv = find(hrv, ['lastNightAvg', 'lastNight'], 5, 250) ?? find(sleep, ['avgOvernightHrv'], 5, 250);
  e.rhr = find([sum, sleep], ['restingHeartRate', 'restingHeartRateValue'], 25, 130);
  e.bb = find(sum, ['bodyBatteryAtWakeTime', 'bodyBatteryHighestValue'], 0, 100);
  for (const k of Object.keys(e)) if (e[k] == null) delete e[k];
  if (Object.keys(e).length) out.days[d] = e;
}
if (Object.values(out.days).every(e => e.bb == null)) {
  const bb = await get(`/wellness-service/wellness/bodyBattery/reports/daily?startDate=${start}&endDate=${end}`);
  if (Array.isArray(bb)) for (const r of bb) {
    const d = String(r.date || r.calendarDate || '').slice(0, 10), vals = Array.isArray(r.bodyBatteryValuesArray) ? r.bodyBatteryValuesArray.map(a => Number(a && a[1])).filter(Number.isFinite) : [];
    if (out.days[d] && vals.length) out.days[d].bb = Math.max(...vals.slice(0, Math.ceil(vals.length / 2)));
  }
}
out.vo2 = find(await get(`/metrics-service/metrics/maxmet/daily/${start}/${end}`), ['vo2MaxPreciseValue', 'vo2MaxValue'], 20, 90);
const acts = await get('/activitylist-service/activities/search/activities?start=0&limit=20');
for (const a of Array.isArray(acts) ? acts : []) {
  const ty = String((a.activityType && a.activityType.typeKey) || '');
  if (!/run/i.test(ty)) continue;
  const day = String(a.startTimeLocal || '').slice(0, 10), km = Number(a.distance) / 1000, min = Number(a.duration || a.movingDuration) / 60;
  if (!/^\d{4}-\d\d-\d\d$/.test(day) || !(km > 0.3)) continue;
  if (out.vo2 == null && Number(a.vO2MaxValue) > 20) out.vo2 = Number(a.vO2MaxValue);
  out.runs.push({ gid: String(a.activityId), day, km: Math.round(km * 100) / 100, min: Number.isFinite(min) ? Math.round(min * 10) / 10 : 0, hr: Math.round(Number(a.averageHR) || 0), name: String(a.activityName || '').slice(0, 60) });
}
console.log('Tage mit Werten:', Object.keys(out.days).length, '· Läufe:', out.runs.length);

const key = await C.subtle.importKey('raw', dk, 'AES-GCM', false, ['encrypt']);
const iv = C.getRandomValues(new Uint8Array(12));
const ct = await C.subtle.encrypt({ name: 'AES-GCM', iv, additionalData: new TextEncoder().encode('tp|garmin|v1') }, key, new TextEncoder().encode(JSON.stringify(out)));
writeFileSync(`${OUT}/garmin.bin`, JSON.stringify({ v: 1, iv: Buffer.from(iv).toString('base64'), ct: Buffer.from(ct).toString('base64') }));
console.log('garmin.bin geschrieben');
