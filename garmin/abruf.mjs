// Holt deine Garmin-Daten über die Garmin Personal API, verschlüsselt sie mit TP_DATA_KEY (AES-256-GCM)
// und schreibt <ordner>/garmin.bin. Der Verlauf wird fortgeschrieben: Die vorherige garmin.bin wird von der
// eigenen Webseite geladen, entschlüsselt und ergänzt. Einmal pro Tag werden die letzten Wochen (beim ersten
// Mal alles seit 1.1.2026) über Zeitraum-Abfragen neu geholt, sonst nur die letzten 3 Tage.
// Das Protokoll ist öffentlich sichtbar: Es werden nur Statuscodes und Anzahlen ausgegeben, nie Werte.
import { writeFileSync, mkdirSync } from 'node:fs';
import { webcrypto as C } from 'node:crypto';

const OUT = process.argv[2] || '_site';
const KEY = (process.env.GARMIN_API_KEY || '').trim();
const DK = (process.env.TP_DATA_KEY || '').trim();
const H = process.env.GARMIN_BASE || 'https://personal.connectapi.garmin.com';
const FROM = '2026-01-01';
if (!KEY || !DK) { console.log('Secrets GARMIN_API_KEY oder TP_DATA_KEY fehlen – übersprungen'); process.exit(0); }
const dk = Buffer.from(DK.replace(/-/g, '+').replace(/_/g, '/'), 'base64');
if (dk.length !== 32) { console.log('TP_DATA_KEY hat das falsche Format'); process.exit(1); }
const AAD = new TextEncoder().encode('tp|garmin|v1');
const key = await C.subtle.importKey('raw', dk, 'AES-GCM', false, ['encrypt', 'decrypt']);

const ymd = d => new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Zurich', year: 'numeric', month: '2-digit', day: '2-digit' }).format(d);
const addD = (s, n) => { const d = new Date(s + 'T12:00:00Z'); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };
const TODAY = ymd(new Date());
const DRE = /^\d{4}-\d\d-\d\d$/;

/* ---------- vorherigen Stand laden ---------- */
let prev = null;
const repo = process.env.GITHUB_REPOSITORY || '';
const prevUrl = process.env.PREV_URL || (repo.includes('/') ? `https://${repo.split('/')[0]}.github.io/${repo.split('/')[1]}/daten/garmin.bin` : '');
const AAD_DET = new TextEncoder().encode('tp|garmin-det|v1');
async function loadEnc(url, aad) {
  const r = await fetch(url + '?t=' + Date.now(), { cache: 'no-store' });
  if (!r.ok) return null;
  const o = await r.json();
  const pt = await C.subtle.decrypt({ name: 'AES-GCM', iv: Buffer.from(o.iv, 'base64'), additionalData: aad }, key, Buffer.from(o.ct, 'base64'));
  return JSON.parse(new TextDecoder().decode(pt));
}
let prevDet = null;
if (prevUrl) {
  try { let p = null; try { p = await loadEnc(prevUrl, AAD); } catch { } if (!p) p = await loadEnc(prevUrl.replace(/daten\/garmin\.bin$/, 'garmin.bin'), AAD); if (p && p.v === 2) prev = p; console.log('Vorheriger Stand:', prev ? 'geladen' : 'keiner'); }
  catch { console.log('Vorheriger Stand: nicht lesbar'); }
  for (const u of [prevUrl.replace(/garmin\.bin$/, 'garmin-details.bin'), prevUrl.replace(/daten\/garmin\.bin$/, 'garmin-det.bin')]) { if (prevDet) break; try { const p = await loadEnc(u, AAD_DET); if (p && p.v === 1 && p.det) prevDet = p.det; } catch { } }
}
const out = { v: 2, ts: Date.now(), full: prev ? prev.full : '', days: prev ? prev.days : {}, acts: {} };
/* alle 10 Minuten: kleiner Abruf (heute); höchstens 1× pro Stunde der grosse Abruf */
const HEAVY = !prev || !prev.heavy || Date.now() - prev.heavy >= 55 * 60000 || process.env.TP_FULL === '1';
out.heavy = HEAVY ? Date.now() : prev.heavy;
console.log(HEAVY ? 'Grosser Abruf' : 'Kleiner Abruf (nur heute)');
for (const a of (prev && prev.acts) || []) out.acts[a.id] = a;

/* ---------- Token ---------- */
const tr = await fetch(H + '/personalapitoken-service/personal-api/personal-api-key/token', { method: 'POST', headers: { Authorization: 'ApiKey ' + KEY } });
console.log('Token:', tr.status);
if (!tr.ok) { console.log(tr.status === 401 || tr.status === 403 ? 'Garmin-Schlüssel ungültig oder abgelaufen' : 'Token-Abruf fehlgeschlagen'); process.exit(1); }
let token = (await tr.text()).trim();
if (token.startsWith('{')) { try { const j = JSON.parse(token); token = j.access_token || j.accessToken || j.token || token; } catch {} }

const stat = {};
async function get(path) {
  const label = path.split('?')[0].replace(/\d{4}-\d\d-\d\d/g, 'D').replace(/\/\d+(?=\/|$)/g, '/N');
  try {
    const r = await fetch(H + path, { headers: { Authorization: 'Bearer ' + token, Accept: 'application/json' } });
    stat[label] = stat[label] || {}; stat[label][r.status] = (stat[label][r.status] || 0) + 1;
    if (!r.ok) return null;
    const t = await r.text();
    try { return JSON.parse(t); } catch { return null; }
  } catch { stat[label] = stat[label] || {}; stat[label].netz = (stat[label].netz || 0) + 1; return null; }
}
async function getText(path, accept) {
  const label = path.split('?')[0].replace(/\d{4}-\d\d-\d\d/g, 'D').replace(/\/\d+(?=\/|$)/g, '/N');
  try {
    const r = await fetch(H + path, { headers: { Authorization: 'Bearer ' + token, Accept: accept || '*/*' } });
    stat[label] = stat[label] || {}; stat[label][r.status] = (stat[label][r.status] || 0) + 1;
    return r.ok ? await r.text() : null;
  } catch { stat[label] = stat[label] || {}; stat[label].netz = (stat[label].netz || 0) + 1; return null; }
}
async function first(...paths) { for (const p of paths) { const v = await get(p); if (v != null) return v; } return null; }

/* ---------- Werte aus beliebigen Antworten herausziehen ---------- */
// Feldname in der Garmin-Antwort → Kurzname in der App (erster Treffer gewinnt pro Quelle)
const ALIAS = {
  totalSteps: 'steps', totalDistanceMeters: 'distM', totalKilocalories: 'kcal', activeKilocalories: 'akcal',
  floorsAscended: 'floors', restingHeartRate: 'rhr', restingHeartRateValue: 'rhr', minHeartRate: 'hrMin', maxHeartRate: 'hrMax',
  averageStressLevel: 'stress', overallStressLevel: 'stress', maxStressLevel: 'stressMax',
  bodyBatteryHighestValue: 'bbHigh', bodyBatteryLowestValue: 'bbLow', bodyBatteryAtWakeTime: 'bbWake',
  bodyBatteryChargedValue: 'bbCharged', bodyBatteryDrainedValue: 'bbDrained', charged: 'bbCharged', drained: 'bbDrained',
  moderateIntensityMinutes: 'modMin', vigorousIntensityMinutes: 'vigMin',
  sleepTimeSeconds: 'sleepS', deepSleepSeconds: 'deepS', lightSleepSeconds: 'lightS', remSleepSeconds: 'remS', awakeSleepSeconds: 'awakeS',
  averageRespirationValue: 'resp', avgSleepStress: 'sleepStress', averageSpO2Value: 'spo2', averageSpo2: 'spo2',
  avgOvernightHrv: 'hrv', lastNightAvg: 'hrv', weeklyAvg: 'hrvWeek', lastNight5MinHigh: 'hrvHigh',
  balancedLow: 'hrvBalLow', balancedUpper: 'hrvBalUp',
  vo2MaxPreciseValue: 'vo2', vo2MaxValue: 'vo2', fitnessAge: 'fitAge', chronologicalAge: 'age',
  lowestSpo2: 'spo2Low', lowestSpO2Value: 'spo2Low', avgSleepSpO2: 'spo2', averageSleepSpO2: 'spo2',
  avgWakingRespirationValue: 'resp', lowestRespirationValue: 'respLow', highestRespirationValue: 'respHigh',
  activeSeconds: 'actS', highlyActiveSeconds: 'hiActS', sedentarySeconds: 'sedS',
  dailyStepGoal: 'stepGoal', intensityMinutesGoal: 'iminGoal', userFloorsAscendedGoal: 'floorGoal',
  restStressDuration: 'stRest', lowStressDuration: 'stLow', mediumStressDuration: 'stMed', highStressDuration: 'stHigh',
  averageHeartRate: 'hrAvg', maxAvgHeartRate: 'hrMaxAvg', minAvgHeartRate: 'hrMinAvg', lastSevenDaysAvgRestingHeartRate: 'rhr7',
  sleepNeed: 'sleepNeedMin', napTimeSeconds: 'napS', restlessMomentsCount: 'restless', avgSkinTempDeviationC: 'skinTemp', avgSkinTemperatureDeviation: 'skinTemp',
  overallScore: 'endurance', enduranceScore: 'endurance', hillScore: 'hill',
  bodyFat: 'fat', bodyWater: 'water', boneMass: 'bone', muscleMass: 'muscle', bmi: 'bmi',
  valueInML: 'hydML', goalInML: 'hydGoal', sweatLossInML: 'sweatML',
  lactateThresholdHeartRate: 'ltHr', heartRate: 'ltHr2', lactateThresholdSpeed: 'ltSpeed', speed: 'ltSpeed2',
  time5K: 'pr5k', time10K: 'pr10k', timeHalfMarathon: 'prHm', timeMarathon: 'prM'
};
const LIMIT = { steps: [0, 200000], distM: [0, 300000], kcal: [0, 20000], akcal: [0, 15000], floors: [0, 1000], rhr: [25, 130], hrMin: [20, 150], hrMax: [50, 230],
  stress: [0, 100], stressMax: [0, 100], bbHigh: [0, 100], bbLow: [0, 100], bbWake: [0, 100], bbCharged: [0, 100], bbDrained: [0, 100], modMin: [0, 1440], vigMin: [0, 1440],
  sleepS: [0, 57600], deepS: [0, 57600], lightS: [0, 57600], remS: [0, 57600], awakeS: [0, 57600], resp: [4, 40], sleepStress: [0, 100], spo2: [50, 100],
  hrv: [5, 250], hrvWeek: [5, 250], hrvHigh: [5, 300], hrvBalLow: [5, 250], hrvBalUp: [5, 250], vo2: [20, 95], fitAge: [10, 100], age: [10, 100], sleepScore: [0, 100],
  spo2Low: [50, 100], respLow: [4, 40], respHigh: [4, 60], actS: [0, 86400], hiActS: [0, 86400], sedS: [0, 86400], stepGoal: [0, 100000], iminGoal: [0, 3000], floorGoal: [0, 500],
  stRest: [0, 86400], stLow: [0, 86400], stMed: [0, 86400], stHigh: [0, 86400], hrAvg: [25, 200], hrMaxAvg: [30, 230], hrMinAvg: [20, 150], rhr7: [25, 130],
  sleepNeedMin: [0, 1440], napS: [0, 21600], restless: [0, 500], skinTemp: [-5, 5], endurance: [1000, 15000], hill: [0, 100],
  fat: [2, 70], water: [20, 80], bone: [0.5, 10000], muscle: [10, 150000], bmi: [10, 60], hydML: [0, 15000], hydGoal: [0, 15000], sweatML: [0, 15000],
  ltHr: [80, 220], ltHr2: [80, 220], ltSpeed: [1, 8], ltSpeed2: [1, 8], pr5k: [600, 3600], pr10k: [1200, 7200], prHm: [2700, 14400], prM: [5400, 28800] };
const dateOf = o => { for (const k of ['calendarDate', 'summaryDate', 'date']) { const v = o && o[k]; if (typeof v === 'string' && DRE.test(v.slice(0, 10))) return v.slice(0, 10); } return null; };
function harvest(node, ctx, fill, depth = 0) {
  if (!node || typeof node !== 'object' || depth > 7) return;
  if (Array.isArray(node)) { for (const x of node) harvest(x, ctx, fill, depth + 1); return; }
  const d = dateOf(node) || ctx;
  for (const [k, v] of Object.entries(node)) {
    if (v && typeof v === 'object') {
      if (k === 'sleepScores' && v.overall && Number.isFinite(Number(v.overall.value))) fill(d, 'sleepScore', Number(v.overall.value));
      if (k === 'bodyBatteryValuesArray' && Array.isArray(v)) { const vals = v.map(a => Number(a && a[1])).filter(Number.isFinite); if (vals.length) { fill(d, 'bbHigh', Math.max(...vals)); fill(d, 'bbLow', Math.min(...vals)); } }
      harvest(v, d, fill, depth + 1);
    } else if (ALIAS[k] && d) {
      const n = Number(v);
      if (Number.isFinite(n)) fill(d, ALIAS[k], n);
    } else if (k === 'status' && d && typeof v === 'string' && /^[A-Z_]{3,20}$/.test(v) && node.lastNightAvg !== undefined) fill(d, 'hrvStatus', v);
  }
}
function absorb(json, ctxDate) {
  const seen = {};
  harvest(json, ctxDate || null, (d, f, n) => {
    if (!d || d < FROM || d > TODAY) return;
    const lim = LIMIT[f]; if (lim && (n < lim[0] || n > lim[1])) return;
    const id = d + f; if (seen[id]) return; seen[id] = 1;
    (out.days[d] = out.days[d] || {})[f] = typeof n === 'number' ? Math.round(n * 100) / 100 : n;
  });
}

/* Gewicht: Garmin liefert Gramm */
function absorbWeight(json){
  const walk=(n,d0,depth=0)=>{if(!n||typeof n!=='object'||depth>6)return;if(Array.isArray(n)){n.forEach(x=>walk(x,d0,depth+1));return;}
    const d=dateOf(n)||d0;const w=Number(n.weight);
    if(d&&Number.isFinite(w)&&d>=FROM&&d<=TODAY){const kg=w>1000?w/1000:w;if(kg>30&&kg<250)(out.days[d]=out.days[d]||{}).weight=Math.round(kg*10)/10;}
    for(const v of Object.values(n))if(v&&typeof v==='object')walk(v,d,depth+1);};
  walk(json,null);
}
/* Trainingsbereitschaft und Trainingszustand (nicht sicher in der Personal API enthalten) */
function absorbTraining(json,d){
  if(!json)return;const e=(out.days[d]=out.days[d]||{});
  const walk=(n,depth=0)=>{if(!n||typeof n!=='object'||depth>7)return;if(Array.isArray(n)){n.forEach(x=>walk(x,depth+1));return;}
    if(n.score!=null&&(n.level!=null||n.feedbackShort!=null)&&Number.isFinite(Number(n.score))&&e.trReady==null){e.trReady=Number(n.score);if(typeof n.level==='string')e.trLevel=n.level.slice(0,20);}
    for(const k of ['trainingStatusFeedbackPhrase','trainingStatusPhrase'])if(typeof n[k]==='string'&&!e.trStatus)e.trStatus=n[k].slice(0,40);
    for(const v of Object.values(n))if(v&&typeof v==='object')walk(v,depth+1);};
  walk(json);
}
/* ---------- Zeitraum-Abfragen (1× pro Tag) ---------- */
const firstDay = Object.keys(out.days).filter(d => out.days[d].steps != null || out.days[d].sleepS != null).sort()[0];
const holes = !firstDay || firstDay > addD(FROM, 7);
/* Selbstheilung: fehlen Tage vom Jahresanfang (z. B. nach einem abgebrochenen Lauf), beim grossen Abruf nachholen */
const needFull = !prev || prev.full !== TODAY || (holes && HEAVY);
const start = !prev || !prev.full || holes ? FROM : addD(TODAY, -40);
if (needFull) {
  console.log('Zeitraum-Abfrage ab', start === FROM ? 'Jahresbeginn' : 'den letzten 40 Tagen');
  for (let s = start; s <= TODAY; s = addD(s, 30)) {
    const e = addD(s, 29) > TODAY ? TODAY : addD(s, 29);
    absorb(await first(`/usersummary-service/v2/dailysummaries?startDate=${s}&endDate=${e}`, `/usersummary-service/v2/dailysummaries/${s}/${e}`));
    absorb(await get(`/usersummary-service/stats/steps/daily/${s}/${e}`));
    absorb(await get(`/usersummary-service/stats/stress/daily/${s}/${e}`));
    absorb(await get(`/sleep-service/sleep/dailySleepSummariesByDate?startDate=${s}&endDate=${e}`));
    absorb(await get(`/hrv-service/hrv/daily/${s}/${e}`));
    absorb(await get(`/wellness-service/wellness/bodyBattery/reports/daily?startDate=${s}&endDate=${e}`));
    absorb(await get(`/metrics-service/metrics/maxmet/daily/${s}/${e}`));
    absorbWeight(await get(`/weight-service/weight/range/${s}/${e}`));
  }
  out.full = TODAY;
}

/* ---------- letzte 3 Tage einzeln (beim kleinen Abruf nur heute) ---------- */
for (let i = 0; i < (HEAVY ? 3 : 1); i++) {
  const d = addD(TODAY, -i);
  absorb(await get(`/sleep-service/sleep/dailySleep?date=${d}`), d);
  absorb(await get(`/hrv-service/hrv/${d}`), d);
  absorb(await first(`/usersummary-service/usersummary/daily?calendarDate=${d}`, `/usersummary-service/usersummary/daily?date=${d}`), d);
}
if (HEAVY) {
absorbWeight(await get(`/weight-service/weight/range/${addD(TODAY, -14)}/${TODAY}`));
absorbTraining(await get(`/metrics-service/metrics/trainingreadiness/${TODAY}`), TODAY);
/* weitere Werte – ob die Personal API sie liefert, steht im Actions-Log (Status pro Abfrage) */
for (let i = 0; i < 2; i++) {
  const d = addD(TODAY, -i);
  absorb(await get(`/wellness-service/wellness/daily/spo2/${d}`), d);
  absorb(await get(`/wellness-service/wellness/daily/respiration/${d}`), d);
  absorb(await get(`/usersummary-service/usersummary/hydration/daily/${d}`), d);
}
absorb(await get(`/fitnessage-service/fitnessage/${TODAY}`), TODAY);
absorb(await get(`/metrics-service/metrics/endurancescore?calendarDate=${TODAY}`), TODAY);
absorb(await get(`/metrics-service/metrics/hillscore?calendarDate=${TODAY}`), TODAY);
absorb(await get(`/metrics-service/metrics/racepredictions/latest`), TODAY);
absorb(await get(`/biometric-service/biometric/latestLactateThreshold`), TODAY);
absorb(await get(`/weight-service/weight/dateRange?startDate=${addD(TODAY, -30)}&endDate=${TODAY}`));
absorbTraining(await get(`/metrics-service/metrics/trainingstatus/aggregated/${TODAY}`), TODAY);
}

/* ---------- Aktivitäten ---------- */
const ACT_KEEP = ['activityName', 'startTimeLocal', 'duration', 'movingDuration', 'elapsedDuration', 'distance', 'averageHR', 'maxHR', 'calories', 'elevationGain',
  'averageSpeed', 'maxSpeed', 'vO2MaxValue', 'aerobicTrainingEffect', 'anaerobicTrainingEffect', 'activityTrainingLoad', 'averageRunningCadenceInStepsPerMinute',
  'avgStrideLength', 'steps', 'lapCount', 'elevationLoss', 'minElevation', 'maxElevation', 'averageRunningCadenceInStepsPerMinute', 'maxRunningCadenceInStepsPerMinute',
  'avgGroundContactTime', 'avgVerticalOscillation', 'avgVerticalRatio', 'avgPower', 'maxPower', 'normPower', 'minTemperature', 'maxTemperature', 'trainingEffectLabel',
  'moderateIntensityMinutes', 'vigorousIntensityMinutes', 'avgRespirationRate', 'locationName', 'differenceBodyBattery', 'waterEstimated', 'totalSets', 'totalReps'];
function addAct(a) {
  if (!a || typeof a !== 'object' || a.activityId == null) return;
  const st = String(a.startTimeLocal || '');
  if (!DRE.test(st.slice(0, 10)) || st.slice(0, 10) < FROM) return;
  const o = { id: String(a.activityId), type: String((a.activityType && a.activityType.typeKey) || 'other') };
  for (const k of ACT_KEEP) if (a[k] != null && (typeof a[k] === 'number' || typeof a[k] === 'string')) o[k] = typeof a[k] === 'string' ? a[k].slice(0, 80) : Math.round(a[k] * 100) / 100;
  for (const k of Object.keys(a)) if (/^(fastestSplit_\d+|hrTimeInZone_\d|powerTimeInZone_\d)$/.test(k) && Number.isFinite(Number(a[k]))) o[k] = Math.round(Number(a[k]) * 10) / 10;
  out.acts[o.id] = o;
}
/* Aktivitäten: 1× pro Tag bis Jahresbeginn zurückblättern, sonst nur die neusten.
   Garmin liefert pro Seite evtl. weniger als verlangt – weiterblättern, bis eine Seite leer ist. */
const oldestPrev = Object.values(out.acts).reduce((m, a) => { const d = String(a.startTimeLocal || '').slice(0, 10); return d && (!m || d < m) ? d : m; }, null);
const gap = !oldestPrev || oldestPrev > addD(FROM, 14);
/* Selbstheilung: reichen die Aktivitäten nicht bis Jahresanfang, beim grossen Abruf erneut zurückblättern */
const deep = needFull || !prev || !prev.actsDeep || (gap && HEAVY);
if (deep) console.log('Aktivitäten: zurückblättern bis Jahresanfang', gap ? '(Lücke ab ' + (oldestPrev || '–') + ')' : '');
let pos = 0, oldestAct = null; const pg = [], seenRun = new Set();
for (let p = 0; p < (deep ? 60 : 1); p++) {
  const list = await get(`/activitylist-service/activities/search/activities?start=${pos}&limit=${HEAVY ? 100 : 20}`);
  if (!Array.isArray(list) || !list.length) break;
  const before = Object.keys(out.acts).length, fresh = list.filter(x => x && x.activityId != null && !seenRun.has(String(x.activityId)));
  list.forEach(x => { if (x && x.activityId != null) seenRun.add(String(x.activityId)); }); list.forEach(addAct); pos += list.length;
  const oldest = String(list[list.length - 1].startTimeLocal || '').slice(0, 10);
  pg.push({ s: pos - list.length, n: list.length, neu: Object.keys(out.acts).length - before, bis: oldest });
  if (p > 0 && !fresh.length) break; // Garmin liefert immer dieselbe Seite
  if (oldest) oldestAct = oldest;
  if (oldest && oldest < FROM) break;
}
/* Falls die Liste nicht bis Jahresbeginn reicht: Abfrage nach Datum versuchen */
if (deep && (!oldestAct || oldestAct > addD(FROM, 14))) {
  for (let s0 = FROM; s0 <= TODAY; s0 = addD(s0, 30)) {
    const e0 = addD(s0, 29) > TODAY ? TODAY : addD(s0, 29);
    const list = await get(`/activitylist-service/activities/search/activities?startDate=${s0}&endDate=${e0}&start=0&limit=200`);
    const before = Object.keys(out.acts).length; if (Array.isArray(list)) list.forEach(addAct);
    pg.push({ von: s0, n: Array.isArray(list) ? list.length : -1, neu: Object.keys(out.acts).length - before });
  }
}
out.actsDeep = deep ? TODAY : (prev && prev.actsDeep) || '';

/* ---------- FIT-Datei lesen (ohne Zusatzpakete) ----------
   Garmin liefert über die Personal API pro Aktivität die Original-FIT-Datei als ZIP.
   Gelesen werden: record (Strecke, Puls, Tempo, Höhe, Kadenz, Leistung), lap, time_in_zone. */
import { inflateRawSync } from 'node:zlib';
const R = (v, n) => Math.round(v * n) / n;
const thin = (arr, n) => { if (arr.length <= n) return arr; const o2 = [], st = (arr.length - 1) / (n - 1); for (let i = 0; i < n; i++) o2.push(arr[Math.round(i * st)]); return o2; };
function unzipFit(buf) {
  if (buf.length > 12 && buf.toString('ascii', 8, 12) === '.FIT') return buf;
  let e = buf.length - 22; while (e >= 0 && buf.readUInt32LE(e) !== 0x06054b50) e--; if (e < 0) return null;
  let o = buf.readUInt32LE(e + 16); const n = buf.readUInt16LE(e + 10);
  for (let i = 0; i < n; i++) {
    if (buf.readUInt32LE(o) !== 0x02014b50) return null;
    const meth = buf.readUInt16LE(o + 10), csz = buf.readUInt32LE(o + 20), nl = buf.readUInt16LE(o + 28), xl = buf.readUInt16LE(o + 30), cl = buf.readUInt16LE(o + 32), lo = buf.readUInt32LE(o + 42);
    const name = buf.toString('utf8', o + 46, o + 46 + nl);
    if (/\.fit$/i.test(name)) { const d0 = lo + 30 + buf.readUInt16LE(lo + 26) + buf.readUInt16LE(lo + 28), raw = buf.subarray(d0, d0 + csz); return meth === 8 ? inflateRawSync(raw) : (meth === 0 ? raw : null); }
    o += 46 + nl + xl + cl;
  }
  return null;
}
function readFit(b) {
  const hs = b[0], end = hs + b.readUInt32LE(4), defs = {}, out = { rec: [], lap: [], zone: [] };
  const SZ = { 0: 1, 1: 1, 2: 1, 0x83: 2, 0x84: 2, 0x85: 4, 0x86: 4, 0x88: 4, 0x89: 8, 0x0a: 1, 0x8b: 2, 0x8c: 4, 0x07: 1, 0x0d: 1, 0x8e: 8, 0x8f: 8, 0x90: 8 };
  const rd = (bt, p, le) => {
    switch (bt) {
      case 0: case 2: { const v = b[p]; return v === 0xff ? null : v; } case 0x0a: { const v = b[p]; return v === 0 ? null : v; }
      case 1: { const v = b.readInt8(p); return v === 0x7f ? null : v; }
      case 0x83: { const v = le ? b.readInt16LE(p) : b.readInt16BE(p); return v === 0x7fff ? null : v; }
      case 0x84: { const v = le ? b.readUInt16LE(p) : b.readUInt16BE(p); return v === 0xffff ? null : v; } case 0x8b: { const v = le ? b.readUInt16LE(p) : b.readUInt16BE(p); return v === 0 ? null : v; }
      case 0x85: { const v = le ? b.readInt32LE(p) : b.readInt32BE(p); return v === 0x7fffffff ? null : v; }
      case 0x86: { const v = le ? b.readUInt32LE(p) : b.readUInt32BE(p); return v === 0xffffffff ? null : v; } case 0x8c: { const v = le ? b.readUInt32LE(p) : b.readUInt32BE(p); return v === 0 ? null : v; }
      case 0x88: { const v = le ? b.readFloatLE(p) : b.readFloatBE(p); return Number.isFinite(v) ? v : null; }
      case 0x89: { const v = le ? b.readDoubleLE(p) : b.readDoubleBE(p); return Number.isFinite(v) ? v : null; }
      default: return null;
    }
  };
  let p = hs, lastTs = 0;
  while (p < end && p < b.length) {
    const h = b[p++];
    if (h & 0x80) { // komprimierter Zeitstempel
      const lt = (h >> 5) & 3, off = h & 0x1f, d = defs[lt]; if (!d) break;
      lastTs = lastTs + ((off - (lastTs & 0x1f)) & 0x1f); p = take(d, p, lastTs); continue;
    }
    const lt = h & 0x0f;
    if (h & 0x40) {
      const le = b[p + 1] === 0, g = le ? b.readUInt16LE(p + 2) : b.readUInt16BE(p + 2), nf = b[p + 4]; p += 5;
      const f = []; for (let i = 0; i < nf; i++) { f.push({ n: b[p], s: b[p + 1], t: b[p + 2] }); p += 3; }
      let dev = 0; if (h & 0x20) { const nd = b[p++]; for (let i = 0; i < nd; i++) { dev += b[p + 1]; p += 3; } }
      defs[lt] = { g, le, f, dev, len: f.reduce((a, x) => a + x.s, 0) + dev };
    } else { const d = defs[lt]; if (!d) break; p = take(d, p, null); }
  }
  function take(d, p0, ts) {
    if (d.g === 20 || d.g === 19 || d.g === 216) {
      const m = {}; let q = p0;
      for (const x of d.f) {
        const bs = SZ[x.t] || 1;
        if (x.s > bs && x.t !== 7) { const arr = []; for (let k = 0; k + bs <= x.s; k += bs) arr.push(rd(x.t, q + k, d.le)); m[x.n] = arr; }
        else if (x.s === bs) m[x.n] = rd(x.t, q, d.le);
        q += x.s;
      }
      if (m[253] != null) lastTs = m[253]; else if (ts != null) m[253] = ts;
      (d.g === 20 ? out.rec : d.g === 19 ? out.lap : out.zone).push(m);
    } else { const m = d.f.find(x => x.n === 253 && x.s === 4); if (m) { let q = p0; for (const x of d.f) { if (x === m) { const v = rd(0x86, q, d.le); if (v != null) lastTs = v; } q += x.s; } } }
    return p0 + d.len;
  }
  return out;
}
function fitToDet(fit) {
  const d = {}, S = 180 / 2 ** 31, rec = fit.rec.filter(r => r[253] != null);
  if (rec.length > 2) {
    const t0 = rec[0][253];
    const rows = rec.map(r => ({ t: r[253] - t0, d: r[5] != null ? r[5] / 100 : null, hr: r[3], sp: r[73] != null ? r[73] / 1000 : (r[6] != null ? r[6] / 1000 : null), el: r[78] != null ? r[78] / 5 - 500 : (r[2] != null ? r[2] / 5 - 500 : null), cd: r[4] != null ? r[4] * 2 + (r[54] != null ? Math.round(r[54] / 128 * 2) : 0) : null, pw: r[7], la: r[0] != null ? r[0] * S : null, lo: r[1] != null ? r[1] * S : null }));
    const withD = rows.filter(r => r.d != null);
    if (withD.length > 2) {
      const keep = thin([...withD.keys()], 250), pick = k => keep.map(i => withD[i][k] == null ? null : withD[i][k]);
      d.s = { d: pick('d').map(v => R(v, 1)), t: pick('t'), hr: pick('hr'), sp: pick('sp').map(v => v == null ? null : R(v, 100)), el: pick('el').map(v => v == null ? null : R(v, 10)), cd: pick('cd'), pw: pick('pw') };
      for (const k of Object.keys(d.s)) if (!d.s[k].some(v => v != null)) delete d.s[k];
    }
    const pl = rows.filter(r => r.la != null && r.lo != null && Math.abs(r.la) <= 90).map(r => [r.la, r.lo]);
    if (pl.length > 1) d.pl = thin(pl, 350).map(q => [R(q[0], 1e5), R(q[1], 1e5)]);
  }
  if (fit.lap.length) d.laps = fit.lap.slice(0, 120).map(l => ({ d: R((l[9] || 0) / 100, 1), t: R((l[8] ?? l[7] ?? 0) / 1000, 1), hr: l[15] || undefined, mx: l[16] || undefined, up: l[21] ?? undefined, dn: l[22] ?? undefined, cd: l[17] ? l[17] * 2 : undefined }));
  const z = fit.zone.find(x => Array.isArray(x[2]) && x[2].some(v => v)) ;
  if (z) { const hb = Array.isArray(z[6]) ? z[6] : []; d.z = z[2].map((v, i) => ({ n: i, s: Math.round((v || 0) / 1000), lo: i ? hb[i - 1] : undefined })).filter(x => x.n > 0 || x.s > 0); if (d.z.length && d.z[0].n === 0) { /* Zone 0 = unter Zone 1 */ d.z = d.z.map(x => ({ ...x, n: x.n })); } }
  return d;
}
async function getBuf(path) {
  const label = path.split('?')[0].replace(/\/\d+(?=\/|$)/g, '/N');
  try {
    const r = await fetch(H + path, { headers: { Authorization: 'Bearer ' + token, Accept: 'application/octet-stream, application/zip, */*' } });
    stat[label] = stat[label] || {}; stat[label][r.status] = (stat[label][r.status] || 0) + 1;
    return r.ok ? Buffer.from(await r.arrayBuffer()) : null;
  } catch { stat[label] = stat[label] || {}; stat[label].netz = (stat[label].netz || 0) + 1; return null; }
}

/* ---------- Lauf-Details: Strecke, Verlauf, Splits, Pulszonen ---------- */
out.det = prevDet || {};
async function details(a) {
  /* 1. Weg: Original-FIT-Datei (von der Personal API unterstützt) */
  const zb = await getBuf(`/download-service/files/activity/${a.id}`);
  if (zb) { try { const fb = unzipFit(zb); if (fb) { const fd = fitToDet(readFit(fb)); if (fd.pl || fd.s) { fd.v = 2; fd.src = 'fit'; return fd; } } } catch (e) { console.log('FIT nicht lesbar:', String(e && e.message || e).slice(0, 80)); } }
  const d = { v: 2 };
  const det = await get(`/activity-service/activity/${a.id}/details?maxChartSize=1200&maxPolylineSize=2000`);
  if (det && typeof det === 'object') {
    const idx = {}; (det.metricDescriptors || []).forEach(m => { if (m && m.key != null) idx[m.key] = m.metricsIndex; });
    const rows = (det.activityDetailMetrics || []).map(r => r && r.metrics).filter(Array.isArray);
    const col = k => idx[k] == null ? null : rows.map(r => r[idx[k]]);
    const dist = col('sumDistance'), time = col('sumDuration') || col('sumElapsedDuration'), hr = col('directHeartRate'), spd = col('directSpeed') || col('directGradeAdjustedSpeed'), ele = col('directElevation'), cad = col('directRunCadence') || col('directDoubleCadence'), pw = col('directPower');
    if (dist && time) {
      const n = rows.length, keep = thin([...Array(n).keys()], 250);
      const pick = (c, f) => c ? keep.map(i => (c[i] == null || !Number.isFinite(Number(c[i]))) ? null : f(Number(c[i]))) : null;
      d.s = { d: pick(dist, v => R(v, 1)), t: pick(time, v => R(v, 1)), hr: pick(hr, v => Math.round(v)), sp: pick(spd, v => R(v, 100)), el: pick(ele, v => R(v, 10)), cd: pick(cad, v => Math.round(v)), pw: pick(pw, v => Math.round(v)) };
      for (const k of Object.keys(d.s)) if (!d.s[k]) delete d.s[k];
    }
    let poly = det.geoPolylineDTO && Array.isArray(det.geoPolylineDTO.polyline) ? det.geoPolylineDTO.polyline.map(p => [p.lat, p.lon]) : null;
    if ((!poly || !poly.length) && idx.directLatitude != null) poly = rows.map(r => [r[idx.directLatitude], r[idx.directLongitude]]);
    if (poly) { poly = poly.filter(p => Number.isFinite(p[0]) && Number.isFinite(p[1]) && Math.abs(p[0]) <= 90); if (poly.length > 1) d.pl = thin(poly, 350).map(p => [R(p[0], 1e5), R(p[1], 1e5)]); }
  }
  /* Ersatz, wenn die Detail-Abfrage keine Strecke liefert: Polyline, sonst GPX-Export */
  if (!d.pl) {
    const pj = await get(`/activity-service/activity/${a.id}/polyline/full-resolution/`);
    const arr = pj && (pj.polyline || (pj.geoPolylineDTO && pj.geoPolylineDTO.polyline));
    if (Array.isArray(arr)) { const pp = arr.map(p => [p.lat, p.lon]).filter(p => Number.isFinite(p[0]) && Number.isFinite(p[1])); if (pp.length > 1) d.pl = thin(pp, 350).map(p => [R(p[0], 1e5), R(p[1], 1e5)]); }
  }
  if (!d.pl || !d.s) {
    const gpx = await getText(`/download-service/export/gpx/activity/${a.id}`, 'application/gpx+xml, application/xml, */*');
    if (gpx && /<trkpt/.test(gpx)) {
      const pts = [...gpx.matchAll(/<trkpt[^>]*lat="([-\d.]+)"[^>]*lon="([-\d.]+)"[^>]*>([\s\S]*?)<\/trkpt>/g)].map(m => {
        const b = m[3], num = re => { const x = b.match(re); return x ? Number(x[1]) : null; };
        const tm = b.match(/<time>([^<]+)<\/time>/);
        return { lat: Number(m[1]), lon: Number(m[2]), el: num(/<ele>([-\d.]+)<\/ele>/), t: tm ? Date.parse(tm[1]) / 1000 : null, hr: num(/<(?:\w+:)?hr>(\d+)</), cd: num(/<(?:\w+:)?cad>(\d+)</) };
      }).filter(p => Number.isFinite(p.lat) && Number.isFinite(p.lon));
      if (pts.length > 1) {
        if (!d.pl) d.pl = thin(pts.map(p => [p.lat, p.lon]), 350).map(p => [R(p[0], 1e5), R(p[1], 1e5)]);
        if (!d.s && pts[0].t != null) {
          const rad = x => x * Math.PI / 180; let dist = 0; const t0 = pts[0].t;
          const rows = pts.map((p, i) => { if (i) { const q = pts[i - 1], dl = rad(p.lat - q.lat), dn = rad(p.lon - q.lon), h = Math.sin(dl / 2) ** 2 + Math.cos(rad(q.lat)) * Math.cos(rad(p.lat)) * Math.sin(dn / 2) ** 2; dist += 2 * 6371000 * Math.asin(Math.sqrt(h)); } return { d: dist, t: (p.t ?? t0) - t0, hr: p.hr, el: p.el, cd: p.cd != null && p.cd < 130 ? p.cd * 2 : p.cd }; });
          const keep = thin([...Array(rows.length).keys()], 250);
          const sp = keep.map((i, j) => { const a0 = rows[Math.max(0, i - 8)], b0 = rows[Math.min(rows.length - 1, i + 8)]; const dt = b0.t - a0.t; return dt > 0 ? R((b0.d - a0.d) / dt, 100) : null; });
          d.s = { d: keep.map(i => R(rows[i].d, 1)), t: keep.map(i => R(rows[i].t, 1)), sp, hr: keep.map(i => rows[i].hr ?? null), el: keep.map(i => rows[i].el != null ? R(rows[i].el, 10) : null), cd: keep.map(i => rows[i].cd ?? null) };
          for (const k of ['hr', 'el', 'cd']) if (!d.s[k].some(v => v != null)) delete d.s[k];
          d.src = 'gpx';
        }
      }
    }
  }
  const sp = await get(`/activity-service/activity/${a.id}/splits`);
  const laps = sp && (sp.lapDTOs || sp.laps);
  if (Array.isArray(laps) && laps.length) d.laps = laps.slice(0, 120).map(l => ({ d: R(l.distance || 0, 1), t: R(l.duration || l.movingDuration || 0, 1), hr: Math.round(l.averageHR || 0) || undefined, mx: Math.round(l.maxHR || 0) || undefined, up: l.elevationGain != null ? Math.round(l.elevationGain) : undefined, dn: l.elevationLoss != null ? Math.round(l.elevationLoss) : undefined, cd: Math.round(l.averageRunCadence || l.averageRunningCadenceInStepsPerMinute || 0) || undefined }));
  const z = await get(`/activity-service/activity/${a.id}/hrTimeInZones`);
  if (Array.isArray(z) && z.length) d.z = z.slice(0, 7).map(x => ({ n: x.zoneNumber, s: Math.round(x.secsInZone || 0), lo: x.zoneLowBoundary }));
  const sm = await get(`/activity-service/activity/${a.id}`);
  const S = sm && (sm.summaryDTO || sm.summary);
  if (S && typeof S === 'object') { d.sum = {}; for (const [k, v] of Object.entries(S)) if (typeof v === 'number' && Number.isFinite(v) && /elevation|cadence|stride|groundContact|verticalOsc|verticalRatio|power|trainingEffect|temperature|maxSpeed|averageSpeed|maxHR|averageHR|calories|respiration|steps|performance|stamina|bodyBattery|water/i.test(k)) d.sum[k] = R(v, 100); }
  return d;
}
if (HEAVY) {
  /* Läufe zuerst, dann alle anderen Aktivitäten mit Strecke (Velo, Wandern, Kiten …) */
  const byDate = (a, b) => (a.startTimeLocal < b.startTimeLocal ? 1 : -1), wDist = Object.values(out.acts).filter(a => a.distance > 300);
  const runs = wDist.filter(a => /run/i.test(a.type)).sort(byDate).slice(0, 40).concat(wDist.filter(a => !/run/i.test(a.type) && !/lap_swim|pool/i.test(a.type)).sort(byDate).slice(0, 25));
  let n = 0;
  for (const a of runs) {
    const o = out.det[a.id];
    if (n >= 15 || (o && (o.v || 1) >= 2 && (o.pl || (o.tries || 1) >= 3 || o.day === TODAY))) continue;
    n++; try { const nd = await details(a); nd.tries = (o ? (o.tries || 1) : 0) + 1; nd.day = TODAY; out.det[a.id] = nd; } catch { }
  }
  const keepIds = new Set(runs.map(a => a.id)); for (const id of Object.keys(out.det)) if (!keepIds.has(id)) delete out.det[id];
  console.log('Lauf-Details neu:', n, '· gespeichert:', Object.keys(out.det).length);
}

/* ---------- Werte für die Bereitschaft ableiten ---------- */
for (const [d, e] of Object.entries(out.days)) {
  if (e.ltHr == null && e.ltHr2 != null) e.ltHr = e.ltHr2; delete e.ltHr2;
  if (e.ltSpeed == null && e.ltSpeed2 != null) e.ltSpeed = e.ltSpeed2; delete e.ltSpeed2;
  if (e.muscle > 1000) e.muscle = Math.round(e.muscle / 100) / 10; if (e.bone > 100) e.bone = Math.round(e.bone / 100) / 10;
  if (e.sleepS != null) e.sleep = Math.round(e.sleepS / 36) / 100;
  e.bb = e.bbWake ?? e.bbHigh;
  if (e.bb == null) delete e.bb;
}
const acts = Object.values(out.acts).sort((a, b) => (a.startTimeLocal < b.startTimeLocal ? 1 : -1));
const vo2Run = acts.find(a => /run/i.test(a.type) && a.vO2MaxValue > 20);
const lastVo2 = Object.keys(out.days).sort().reverse().map(d => out.days[d].vo2).find(Number.isFinite);
const payload = {
  v: 2, ts: out.ts, full: out.full, heavy: out.heavy, actsDeep: out.actsDeep, days: out.days, acts, detIds: Object.keys(out.det), detMap: Object.keys(out.det).filter(k => out.det[k].pl),
  diag: { calls: { ...((prev && prev.diag && prev.diag.calls) || {}), ...stat }, pg: pg.length ? pg : (prev && prev.diag && prev.diag.pg) || [], last: HEAVY ? 'gross' : 'klein', oldestAct: acts.length ? acts[acts.length - 1].startTimeLocal.slice(0, 10) : null, firstDay: Object.keys(out.days).sort()[0] || null,
    types: Object.entries(acts.reduce((m, a) => { m[a.type] = (m[a.type] || 0) + 1; return m; }, {})).sort((a, b) => b[1] - a[1]) },
  vo2: lastVo2 ?? (vo2Run ? vo2Run.vO2MaxValue : null),
  runs: acts.filter(a => /run/i.test(a.type) && a.distance > 300).slice(0, 40).map(a => ({ gid: a.id, day: a.startTimeLocal.slice(0, 10), km: Math.round(a.distance / 10) / 100, min: Math.round((a.duration || a.movingDuration || 0) / 6) / 10, hr: Math.round(a.averageHR || 0), name: a.activityName || '' }))
};

for (const [p, s] of Object.entries(stat)) console.log(p, JSON.stringify(s));
console.log('Tage:', Object.keys(out.days).length, '· Aktivitäten:', acts.length);

async function writeEnc(file, obj, aad) {
  const iv = C.getRandomValues(new Uint8Array(12));
  const ct = await C.subtle.encrypt({ name: 'AES-GCM', iv, additionalData: aad }, key, new TextEncoder().encode(JSON.stringify(obj)));
  mkdirSync(`${OUT}/daten`, { recursive: true });
  writeFileSync(`${OUT}/daten/${file}`, JSON.stringify({ v: 1, iv: Buffer.from(iv).toString('base64'), ct: Buffer.from(ct).toString('base64') }));
}
await writeEnc('garmin.bin', payload, AAD);
/* Lauf-Details getrennt: die App lädt sie nur, wenn du einen Lauf öffnest */
await writeEnc('garmin-details.bin', { v: 1, ts: out.ts, det: out.det }, AAD_DET);
console.log('garmin.bin geschrieben');
