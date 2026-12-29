const { TelegramClient } = require("telegram");
const { StringSession } = require("telegram/sessions");
const { NewMessage } = require("telegram/events");
const http = require("http");
const crypto = require("crypto");
const fs = require("fs");
const path = require("path");

const { API_ID, API_HASH, SESSION, GOOGLE_KEY, BOT_TOKEN } = process.env;
const WATCH_NAME = (process.env.WATCH_NAME || "octopy").toLowerCase();
const DEBUG = process.env.DEBUG === "1";
// ποσα δευτερολεπτα μενει μια διαδρομη στην καρτελα "Διαδρομη" (το ονομα της μεταβλητης μενει το παλιο)
const ACTIVE_SECS = parseInt(process.env.COLLAPSE_SECS || "600", 10);
let WEBHOOK_URL = (process.env.WEBHOOK_URL || "").replace(/\/+$/, "");
if (WEBHOOK_URL && !/^https?:\/\//i.test(WEBHOOK_URL)) WEBHOOK_URL = "https://" + WEBHOOK_URL;
const STYLE = (process.env.STYLE || "full").toLowerCase(); // full | compact
const VERSION = "56 (check)";

if (!API_ID || !API_HASH || !SESSION || !GOOGLE_KEY || !BOT_TOKEN) {
  console.error("Λείπουν μεταβλητές. Χρειάζονται: API_ID, API_HASH, SESSION, GOOGLE_KEY, BOT_TOKEN");
  process.exit(1);
}

// Η οθονη του mini app (αρχειο app.html διπλα στο bot.js)
let APP_HTML = null;
try { APP_HTML = fs.readFileSync(path.join(__dirname, "app.html"), "utf8"); }
catch { console.log("Δεν βρεθηκε το app.html"); }

// ---------- Γλωσσες (αλλαζουν απο το ⚙️ του mini app) ----------
const DATA_DIR = process.env.RAILWAY_VOLUME_MOUNT_PATH || process.env.DATA_DIR || __dirname;
const SETTINGS_FILE = path.join(DATA_DIR, "settings.json");
const TEXTS = {
  el: { wRain: "Βροχή", wSnow: "Χιόνι", wIce: "Πάγος / χιόνι", from: "από τις", until: "έως", now: "τώρα",
    soon: "Σε λίγο βροχή", today: "Καιρός βάρδιας", dry: "Χωρίς βροχή τις επόμενες 12 ώρες",
    testError: "Σφαλμα στη δοκιμη. Δες τα logs στο Railway." },
  de: { wRain: "Regen", wSnow: "Schnee", wIce: "Glätte / Schnee", from: "ab", until: "bis", now: "jetzt",
    soon: "Bald Regen", today: "Wetter zur Schicht", dry: "Kein Regen in den nächsten 12 Stunden",
    testError: "Fehler beim Test. Siehe Logs in Railway." },
  en: { wRain: "Rain", wSnow: "Snow", wIce: "Ice / snow", from: "from", until: "until", now: "now",
    soon: "Rain soon", today: "Shift weather", dry: "No rain in the next 12 hours",
    testError: "Test failed. Check the Railway logs." },
};
let LANG = "el";
let MIN_RATE = 1.0; // οριο €/km: απο εκει και πανω πρασινο, απο κατω κοκκινο
let TRAIN_MSG = "shift"; // μηνυμα βλαβων στο Telegram: off | shift (18:00-05:00) | all
const TRAIN_MODES = ["off", "shift", "all"];
let SUMMARY_HOUR = null; // ωρα (0-23) για τη συνοψη καιρου, null = κλειστη
const validHour = (h) => h === null || (Number.isInteger(h) && h >= 0 && h <= 23);
const validRate = (v) => Number.isFinite(v) && v >= 0.1 && v <= 10;
try {
  const saved = JSON.parse(fs.readFileSync(SETTINGS_FILE, "utf8"));
  if (Object.prototype.hasOwnProperty.call(TEXTS, saved.lang)) LANG = saved.lang;
  if (validRate(saved.minRate)) MIN_RATE = saved.minRate;
  if (validHour(saved.summaryHour)) SUMMARY_HOUR = saved.summaryHour;
  if (TRAIN_MODES.includes(saved.trainMsg)) TRAIN_MSG = saved.trainMsg;
} catch {}

function saveSettings() {
  try { fs.writeFileSync(SETTINGS_FILE, JSON.stringify({ lang: LANG, minRate: MIN_RATE, summaryHour: SUMMARY_HOUR, trainMsg: TRAIN_MSG })); }
  catch (e) { console.error("Οι ρυθμισεις δεν αποθηκευτηκαν:", e.message); }
}

function setRate(v) {
  if (!validRate(v)) return false;
  MIN_RATE = Math.round(v * 100) / 100;
  saveSettings();
  return true;
}
function setSummaryHour(v) {
  const h = v === "off" ? null : /^\d{1,2}$/.test(v || "") ? Number(v) : undefined;
  if (!validHour(h)) return false;
  SUMMARY_HOUR = h;
  saveSettings();
  return true;
}
const T = () => TEXTS[LANG];

function setLang(lang) {
  if (!Object.prototype.hasOwnProperty.call(TEXTS, lang)) return false;
  LANG = lang;
  saveSettings();
  return true;
}

// ---------- Ανάγνωση μηνύματος Octopy ----------
const ARROW = /→|->|➜|➡️?|⟶/;

function parse(text) {
  const lines = text.split("\n").map((l) => l.trim()).filter(Boolean);
  const i = lines.findIndex((l) => ARROW.test(l));
  if (i < 0) return null;
  const parts = lines[i].split(ARROW).map((s) => s.trim()).filter(Boolean);
  if (parts.length === 2) return { origin: parts[0], destination: parts[1] };
  if (i < 1 || i + 1 >= lines.length) return null;
  return { origin: lines[i - 1], destination: lines[i + 1] };
}

function num(s) {
  return parseFloat(String(s).replace(",", "."));
}

// Παιρνει μονο ο,τι υπαρχει. Ο,τι λειπει μενει null (και δεν εμφανιζεται).
function botNumbers(text) {
  const priceM = text.match(/^\s*([≈~]?)\s*(\d+(?:[.,]\d+)?)\s*€/m);
  const priceApprox = priceM ? priceM[1] : "";
  const m = text.match(/(\d+(?:[.,]\d+)?)\s*Km\s*(?:\|\s*(\d+)\s*Min)?/i);
  return {
    price: priceM ? num(priceM[2]) : null,
    priceApprox,
    km: m ? num(m[1]) : null,
    min: m && m[2] ? parseInt(m[2], 10) : null,
  };
}

function customerName(text) {
  // πρωτη γραμμη: "8,54 € | Ονομα", "≈8,54 € | Ονομα" ή "Unbekannt | Ονομα"
  const first = text.split("\n").find((l) => l.includes("|") && /€|unbekannt/i.test(l));
  if (!first) return null;
  const name = (first.split("|")[1] || "").trim();
  if (!name || /^(map|karte)$/i.test(name) || /^\d+([.,]\d+)?\s*(km|min)\b/i.test(name)) return null;
  return name;
}

// "Terminal 2" μονο του ειναι ασαφες για το Google (βρισκε τον χαρτη της Ευρωπης)
function fixAddress(a) {
  if (/^terminal\s*\d$/i.test(a.trim())) return a.trim() + ", Flughafen München, 85356 München, Germany";
  return a;
}

// ---------- Google ----------
async function googleRoute(origin, destination) {
  const ask = async (withShortest) => {
    const res = await fetch("https://routes.googleapis.com/directions/v2:computeRoutes", {
    method: "POST",
    signal: AbortSignal.timeout(8000),
    headers: {
      "Content-Type": "application/json",
      "X-Goog-Api-Key": GOOGLE_KEY,
      "X-Goog-FieldMask": "routes.distanceMeters,routes.duration,routes.staticDuration,routes.legs.steps.navigationInstruction,routes.legs.steps.distanceMeters,routes.routeLabels",
    },
    body: JSON.stringify({
      origin: { address: cleanForGoogle(origin) },
      destination: { address: cleanForGoogle(destination) },
      travelMode: "DRIVE",
      routingPreference: "TRAFFIC_AWARE_OPTIMAL",
      computeAlternativeRoutes: true,
      regionCode: "DE",
      languageCode: LANG,
      ...(withShortest ? { requestedReferenceRoutes: ["SHORTER_DISTANCE"] } : {}),
    }),
  });
    return res.json();
  };
  let data = await ask(true);
  if (!data.routes || !data.routes[0]) {
    console.log("Η συντομη διαδρομη δεν δοθηκε, ξαναδοκιμαζω χωρις αυτη:", JSON.stringify(data));
    data = await ask(false);
  }
  if (!data.routes || !data.routes[0]) throw new Error(JSON.stringify(data));
  const conv = (r) => {
    const labels = (r.routeLabels || []).join("+");
    const leg = (r.legs && r.legs[0]) || {};
    const firstStep = leg.steps && leg.steps[0];
    const secs = parseInt(r.duration);
    const staticSecs = r.staticDuration ? parseInt(r.staticDuration) : null; // χρονος χωρις κινηση
    return {
      labels,
      secs,
      km: r.distanceMeters / 1000,
      min: Math.round(secs / 60),
      pct: staticSecs ? (secs - staticSecs) / staticSecs : null,        // π.χ. 0.25 = +25%
      delay: staticSecs ? Math.round((secs - staticSecs) / 60) : null,  // επιπλεον λεπτα λογω κινησης
      first: firstStep && firstStep.navigationInstruction && firstStep.navigationInstruction.instructions
        ? String(firstStep.navigationInstruction.instructions).split("\n")[0].trim()
        : null,
      firstDist: firstStep && firstStep.distanceMeters ? firstStep.distanceMeters : null,
    };
  };
  const all = data.routes.map(conv);
  const fastest = all.reduce((a, b) => (b.secs < a.secs ? b : a));
  // Η διαδρομη με τα λιγοτερα χιλιομετρα (ανεξαρτητα απο τον χρονο)
  const shortest = all.reduce((a, b) => (b.km < a.km ? b : a));
  const routes = all.map((r) => ({ km: Math.round(r.km * 10) / 10, min: r.min, labels: r.labels }));
  return { ...shortest, fastest, routes, sent: [cleanForGoogle(origin), cleanForGoogle(destination)] };
}

// ---------- Ελεγχος: βγαζει νοημα η διαδρομη του Google; ----------
const MAX_KM_NO_OCTOPY = 200;
function badDistance(km, octopyKm) {
  if (km == null) return false;
  if (octopyKm == null) return km > MAX_KM_NO_OCTOPY;
  return km > octopyKm * 1.8 + 3 || km < octopyKm * 0.5 - 2;
}

// Αν το αποτελεσμα ειναι παραλογο και καποια διευθυνση δεν εχει ταχ. κωδικα, ξαναρωταμε με "München"
async function checkedRoute(origin, destination, octopyKm) {
  const first = await googleRoute(origin, destination);
  if (!badDistance(first.km, octopyKm)) return first;
  const addTown = (a) => (/\b\d{4,5}\b|München|Munich|Terminal/i.test(a) ? a : a + ", München");
  const [o, d] = [addTown(origin), addTown(destination)];
  if (o === origin && d === destination) return first;
  const second = await googleRoute(o, d).catch(() => null);
  return second && !badDistance(second.km, octopyKm) ? second : first;
}

// ---------- Μορφη μηνυματος ----------
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const short = (a) => a.split(",")[0].trim();

// Χωρα: δεν γραφεται για Γερμανια, γραφεται μονο οταν η διευθυνση ειναι αλλου (π.χ. Salzburg)
const DE_NAMES = /^(deutschland|germany|allemagne|alemania|germania|duitsland|tyskland|niemcy|německo|almanya|đức|германия|німеччина|γερμανία|de)$/i;
const OTHER_COUNTRIES = /^(österreich|oesterreich|austria|at|italien|italy|italia|schweiz|switzerland|suisse|ch|tschechien|czechia|czech republic|česko|frankreich|france|ungarn|hungary|slowenien|slovenia|kroatien|croatia|liechtenstein|polen|poland|niederlande|netherlands|belgien|belgium|luxemburg|luxembourg|dänemark|denmark|slowakei|slovakia|spanien|spain)$/i;

function parts(addr) {
  return addr.split(",").map((x) => x.trim()).filter(Boolean);
}

function isForeign(addr) {
  const ps = parts(addr);
  const last = ps[ps.length - 1] || "";
  if (OTHER_COUNTRIES.test(last)) return true;
  // Χωρις ονομα χωρας: 4ψηφιος ΤΚ (π.χ. 5020 Salzburg) αντι για 5ψηφιο γερμανικο
  if (/\b\d{5}\b/.test(addr)) return false;
  return /(^|[\s,])\d{4}\s+[A-ZÄÖÜ]/.test(addr);
}

// Αφαιρει τη χωρα Γερμανια (σε οποια γλωσσα κι αν ερθει, π.χ. "Đức") απο το τελος.
// Αν το τελευταιο κομματι δεν εχει ψηφια και το προηγουμενο εχει 5ψηφιο ΤΚ, ειναι χωρα.
function dropCountry(ps) {
  const last = ps[ps.length - 1] || "";
  const prev = ps[ps.length - 2] || "";
  const looksLikeCountry = !/\d/.test(last) && /\b\d{5}\b/.test(prev) && !OTHER_COUNTRIES.test(last);
  if (ps.length > 1 && (DE_NAMES.test(last) || looksLikeCountry)) ps.pop();
  return ps;
}

function cleanCountry(addr) {
  return dropCountry(parts(addr)).join(", ");
}

// Διευθυνση για το Google: χωρις χωρα απο το Octopy, χωρις συνοικιες ("München-Ramersdorf-Perlach"
// -> "München"), και με "Deutschland" στο τελος για να ψαξει σιγουρα στη Γερμανια.
function cleanForGoogle(addr) {
  const t = fixAddress(addr);
  if (t !== addr) return t; // Terminal 1/2: ειναι ηδη πληρες
  if (isForeign(addr)) return addr;
  const s = cleanCountry(addr).replace(/(\b\d{5}\s+(?:München|Munich))-[^,]+/i, "$1");
  return s + ", Deutschland";
}

// Τι δειχνουμε για μια διευθυνση
function display(addr) {
  const c = cleanCountry(addr);
  if (STYLE === "compact" && !isForeign(addr)) return short(c);
  return c;
}

function mapsLink(o, d) {
  return (
    "https://www.google.com/maps/dir/?api=1&origin=" + encodeURIComponent(fixAddress(o)) +
    "&destination=" + encodeURIComponent(fixAddress(d)) + "&travelmode=driving"
  );
}

// Ενδειξη κινησης: συγκρινει τον χρονο με κινηση και χωρις κινηση.
// Ορια (αλλαξε τα αν θες): ελευθερα < 15% | αυξημενη 15-40% | μποτιλιαρισμα > 40%
// Για να μη "χτυπαει" σε μικρες διαδρομες, χρειαζονται και τουλαχιστον 2 λεπτα (🟡) ή 3 λεπτα (🔴) καθυστερηση
function trafficEmoji(g) {
  if (g.pct == null) return "";
  if (g.pct < 0.15 || g.delay < 2) return "🟢 ";
  if (g.pct < 0.4 || g.delay < 3) return "🟡 ";
  return "🔴 ";
}

// g = απαντηση Google. status: "pending" (περιμενουμε), "failed" (δεν απαντησε), "ok"
// Πριν απαντησει το Google, τα km και τα λεπτα ειναι του Octopy (αν τα γραφει)
function rideInfo(text, p, g, status) {
  const b = botNumbers(text);
  const ok = status === "ok";
  const suspect = ok && badDistance(g.km, b.km); // τοτε δειχνουμε τα νουμερα του Octopy
  const use = ok && !suspect;
  const km = use ? g.km : b.km;
  const differs = use && b.km != null && Math.abs(b.km - g.km) > Math.max(0.5, g.km * 0.15);
  const f = use ? g.fastest : null;
  const shorter = f && f.km - g.km >= 0.3;
  const nav = "https://www.google.com/maps/dir/?api=1&travelmode=driving&destination=";
  return {
    name: customerName(text),
    price: b.price,
    priceApprox: b.priceApprox,
    status,
    km,
    min: use ? g.min : b.min,
    traffic: use ? trafficEmoji(g).trim() : "",
    suspect: suspect ? { km: Math.round(g.km * 10) / 10 } : null,
    fastest: shorter ? { km: f.km, min: f.min } : null,
    octopy: differs ? { km: b.km, min: b.min } : null,
    origin: display(p.origin),
    destination: display(p.destination),
    first: use ? g.first : null,
    navPickup: nav + encodeURIComponent(cleanForGoogle(p.origin)),
    navRoute: mapsLink(p.origin, p.destination),
  };
}

async function botApi(method, body) {
  const res = await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/${method}`, {
    method: "POST",
    signal: AbortSignal.timeout(10000),
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const data = await res.json();
  if (!data.ok) console.error("Telegram " + method + " απετυχε:", JSON.stringify(data));
  return data;
}

// Μηνυμα στο chat: μονο για καιρο και απαντησεις σε εντολες (οχι για διαδρομες)
async function notify(chatId, html) {
  const data = await botApi("sendMessage", { chat_id: chatId, text: html, parse_mode: "HTML", disable_web_page_preview: true });
  return data.ok ? data.result.message_id : null;
}

// ---------- Ιστορικο διαδρομων ----------
// Αν υπαρχει Volume στο Railway, το αρχειο μενει και μετα απο νεο ανεβασμα (DATA_DIR πιο πανω)
const DATA_FILE = path.join(DATA_DIR, "rides.json");
const ACTIVE_MS = (ACTIVE_SECS > 0 ? ACTIVE_SECS : 600) * 1000;
const NAME_DAYS = 30; // μετα σβηνεται το ονομα του πελατη
const rides = new Map(); // id -> διαδρομη

function loadRides() {
  if (!fs.existsSync(DATA_FILE)) return;
  try {
    for (const [id, r] of JSON.parse(fs.readFileSync(DATA_FILE, "utf8"))) {
      if (r.info.status === "pending") r.info.status = "failed";
      const o = r.info.octopy; // παλια εγγραφη: διαφορα Google - Octopy
      if (o && badDistance(r.info.km, o.km)) {
        r.info = { ...r.info, suspect: { km: Math.round(r.info.km * 10) / 10 }, km: o.km, min: o.min, octopy: null, traffic: "", fastest: null };
      }
      rides.set(id, r);
    }
  } catch (e) {
    console.error("Το ιστορικο δεν διαβαστηκε, κραταω αντιγραφο:", e.message);
    fs.copyFileSync(DATA_FILE, DATA_FILE + ".bak-" + Date.now());
  }
}

function saveRides() {
  try {
    while (rides.size > 3000) rides.delete(rides.keys().next().value);
    fs.writeFileSync(DATA_FILE + ".tmp", JSON.stringify([...rides].filter(([, r]) => !r.test))); // οι δοκιμες δεν αποθηκευονται
    fs.renameSync(DATA_FILE + ".tmp", DATA_FILE);
  } catch (e) {
    console.error("Το ιστορικο δεν αποθηκευτηκε:", e.message);
  }
}

function forgetOldNames() {
  let changed = false;
  for (const r of rides.values()) {
    if (r.info.name && Date.now() - r.info.at > NAME_DAYS * 86400000) { r.info.name = null; changed = true; }
  }
  if (changed) saveRides();
}

const publicRide = (id, r) => ({ id, taken: r.taken, takenAt: r.takenAt || null, test: r.test, wrong: Boolean(r.wrong), ...r.info });

// Η "μερα" για τη συνοψη αλλαζει στις SHIFT_START, ωστε η νυχτερινη βαρδια να μενει μαζι
const SHIFT_START = 5;
const BERLIN = new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Berlin", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", hourCycle: "h23" });
const whenCache = new WeakMap();

// { day: "2026-12-29" (μερα βαρδιας), hour: 0-23 (ωρα Μοναχου) }
function when(t) {
  const [date, hour] = BERLIN.format(t).split(" ");
  const h = Number(hour);
  const d = new Date(date + "T12:00:00Z");
  if (h < SHIFT_START) d.setUTCDate(d.getUTCDate() - 1);
  return { day: d.toISOString().slice(0, 10), hour: h };
}

const rideWhen = (r) => {
  let w = whenCache.get(r);
  if (!w) whenCache.set(r, (w = when(r.info.at)));
  return w;
};

// Συνοψη απο τις διαδρομες που ανελαβες: σημερα, αυτη την εβδομαδα (απο Δευτερα), αυτο τον μηνα
function stats(now = Date.now()) {
  const today = when(now).day;
  const monday = new Date(today + "T12:00:00Z");
  monday.setUTCDate(monday.getUTCDate() - ((monday.getUTCDay() + 6) % 7));
  const from = { day: today, week: monday.toISOString().slice(0, 10), month: today.slice(0, 8) + "01" };
  const out = {};
  for (const key of Object.keys(from)) out[key] = { count: 0, sum: 0, km: 0, approx: false, unknown: 0, paid: 0, paidKm: 0, hours: Array(24).fill(0) };
  for (const r of rides.values()) {
    if (!r.taken || r.test || now - r.info.at > 33 * 86400000) continue;
    const { day, hour } = rideWhen(r);
    const { price, priceApprox, km } = r.info;
    for (const key of Object.keys(from)) {
      if (day < from[key]) continue;
      const s = out[key];
      s.count++;
      if (km != null) s.km += km;
      if (price == null) { s.unknown++; continue; }
      s.sum += price;
      s.hours[hour] += price;
      if (priceApprox) s.approx = true;
      if (km > 0) { s.paid += price; s.paidKm += km; }
    }
  }
  for (const s of Object.values(out)) {
    s.rate = s.paidKm ? s.paid / s.paidKm : null;
    delete s.paid; delete s.paidKm;
  }
  return out;
}

function appState() {
  const all = [...rides].map(([id, r]) => publicRide(id, r)).reverse(); // νεοτερες πρωτα
  const newest = all[0];
  const current = newest && Date.now() - newest.at < ACTIVE_MS ? newest : null;
  return { current, history: all.filter((r) => r !== current && !r.test).slice(0, 200), stats: stats(), shiftStart: SHIFT_START,
    transit: { list: incidents().slice(0, 15), ok: transit.ok } };
}

// ---------- Νεα διαδρομη ----------
const appReady = () => Boolean(APP_HTML && WEBHOOK_URL.startsWith("https://"));

// 1) γραφεται ΑΜΕΣΩΣ με ο,τι λεει το Octopy  2) συμπληρωνεται οταν απαντησει το Google
async function addRide(text, test = false, receivedAt = null) {
  const p = parse(text);
  if (!p) return false;
  const started = Date.now();
  const octopyKm = botNumbers(text).km;
  const route = checkedRoute(p.origin, p.destination, octopyKm)
    .catch((e) => { console.error("Google απετυχε:", e.message); return null; });

  const id = crypto.randomBytes(8).toString("hex");
  // raw: το μηνυμα του Octopy χωρις την πρωτη γραμμη (τιμη | ονομα)
  const raw = text.split("\n").filter((l) => !(l.includes("|") && /€|unbekannt/i.test(l))).join("\n").trim();
  const ride = { taken: false, takenAt: null, test, raw, octopyKm, info: { ...rideInfo(text, p, null, "pending"), at: started } };
  rides.set(id, ride);
  saveRides();

  const g = await route;
  const googleMs = Date.now() - started;
  ride.info = { ...rideInfo(text, p, g, g ? "ok" : "failed"), name: ride.info.name, at: started };
  if (g) ride.google = { sent: g.sent, routes: g.routes };
  if (ride.info.suspect) console.log("ΠΡΟΣΟΧΗ παραλογα χλμ:", JSON.stringify({ octopyKm, ...ride.google }));
  saveRides();
  // Χρονοι, για να φαινεται στα logs που καθυστερει
  const lag = receivedAt ? `Octopy → bot ${Math.max(0, Math.round(started / 1000 - receivedAt))} δευτ. | ` : "";
  console.log(`Χρονοι: ${lag}Google ${googleMs} ms`);
  return true;
}

function markWrong(id) {
  const ride = rides.get(id);
  if (!ride) return "missing";
  ride.wrong = !ride.wrong;
  saveRides();
  return ride.wrong ? "marked" : "unmarked";
}

// Αρχειο με οσες σημειωσες ως λαθος (ή βγηκαν παραλογες), για να διορθωθει το προγραμμα
async function sendReport(chatId) {
  const list = [...rides.values()].filter((r) => !r.test && (r.wrong || r.info.suspect || r.info.status === "failed")).slice(-100);
  if (!list.length) return 0;
  const text = list.map((r) => [
    `== ${new Date(r.info.at).toLocaleString("de-DE", { timeZone: "Europe/Berlin" })} ${r.wrong ? "[ΛΑΘΟΣ]" : ""}${r.info.suspect ? "[ΠΑΡΑΛΟΓΑ ΧΛΜ]" : ""} status=${r.info.status}`,
    `Octopy km: ${r.octopyKm ?? "?"} | εφαρμογη km: ${r.info.km ?? "?"}${r.info.suspect ? " | Google km: " + r.info.suspect.km : ""}`,
    `Μηνυμα: ${r.raw ? r.raw.replace(/\n/g, " // ") : r.info.origin + " → " + r.info.destination}`,
    r.google ? `Στο Google: ${r.google.sent.join("  →  ")}\nΔιαδρομες: ${r.google.routes.map((x) => `${x.km}km/${x.min}min ${x.labels}`).join(" | ")}` : "",
  ].filter(Boolean).join("\n")).join("\n\n");
  const form = new FormData();
  form.append("chat_id", chatId);
  form.append("document", new Blob([text], { type: "text/plain" }), "lathi.txt");
  const res = await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendDocument`, { method: "POST", body: form, signal: AbortSignal.timeout(15000) });
  const data = await res.json();
  if (!data.ok) throw new Error(data.description);
  return list.length;
}

function takeRide(id) {
  const ride = rides.get(id);
  if (!ride) return "missing";
  if (ride.taken) return "already";
  ride.taken = true;
  ride.takenAt = Date.now();
  saveRides();
  return "ok";
}

// ---------- Καιρος (Bright Sky / DWD, Μοναχο) ----------
const PLACE = "lat=48.137&lon=11.575&tz=Europe/Berlin";
const HOUR = 3600000;
const WARN_HOURS = 3; // ποσες ωρες μπροστα κοιταμε για ειδοποιηση
const WARN_PROB = 60; // ελαχιστη πιθανοτητα βροχης / χιονιου
let weatherCache = { at: 0, hours: [], alerts: [] };

async function brightSky(path) {
  const res = await fetch("https://api.brightsky.dev/" + path, { signal: AbortSignal.timeout(8000) });
  if (!res.ok) throw new Error("Bright Sky " + res.status);
  return res.json();
}

async function getWeather() {
  if (weatherCache.at && Date.now() - weatherCache.at < 10 * 60 * 1000) return weatherCache;
  const from = new Date(Math.floor(Date.now() / HOUR) * HOUR);
  const to = new Date(from.getTime() + 24 * HOUR);
  const [w, a] = await Promise.all([
    brightSky(`weather?${PLACE}&date=${encodeURIComponent(from.toISOString())}&last_date=${encodeURIComponent(to.toISOString())}`),
    brightSky(`alerts?${PLACE}`).catch((e) => { console.error("Προειδοποιησεις DWD:", e.message); return null; }),
  ]);
  const hours = (w.weather || []).filter((h) => h.temperature != null).map((h) => ({
    time: h.timestamp, temp: h.temperature, rain: h.precipitation,
    prob: h.precipitation_probability, icon: h.icon,
  }));
  weatherCache = { at: Date.now(), hours, alerts: a ? a.alerts || [] : weatherCache.alerts };
  return weatherCache;
}

const clock = (t) => new Date(t).toLocaleTimeString("de-DE", { hour: "2-digit", minute: "2-digit", timeZone: "Europe/Berlin" });

// Η βροχη καθε γραμμης αφορα την ωρα ΠΡΙΝ απο το time της
function wetKind(h) {
  const wet = h.prob != null ? h.prob >= WARN_PROB : h.rain >= 0.1;
  if (!wet) return null;
  if (["snow", "sleet", "hail"].includes(h.icon)) return "snow";
  return h.temp <= 1 ? "ice" : "rain";
}

const ROAD = /snow|\bice\b|icy|glaze|slipper|freez|sleet|glätte|glatteis|schnee/i;
const DWD_EL = [[/thunder/i, "Καταιγίδα"], [/snow|schnee/i, "Χιόνι"], [/ice|icy|glaze|slipper|freez|sleet|glätte|glatteis/i, "Πάγος / γλίστρα"],
  [/rain/i, "Ισχυρή βροχή"], [/gale|storm|gust|wind|hurricane/i, "Θυελλώδεις άνεμοι"], [/fog/i, "Ομίχλη"], [/frost/i, "Παγετός"], [/heat/i, "Καύσωνας"]];

function dwdName(a) {
  if (LANG === "de") return a.event_de || a.event_en;
  if (LANG === "el") return (DWD_EL.find(([re]) => re.test(a.event_en || "")) || [null, a.event_en])[1];
  return a.event_en || a.event_de;
}

// Οι ειδοποιησεις που ισχυουν τωρα ή μεσα στις επομενες ωρες, οι κοκκινες πρωτα
function warnings(now = Date.now()) {
  if (now - weatherCache.at > HOUR) return []; // πολυ παλια στοιχεια
  const out = [];
  const end = now + WARN_HOURS * HOUR;
  for (const a of weatherCache.alerts) {
    if (a.status === "test" || a.category === "health") continue;
    if (Date.parse(a.onset) > end || (a.expires && Date.parse(a.expires) <= now)) continue;
    const road = ROAD.test(`${a.event_en} ${a.event_de}`);
    const severe = a.severity === "severe" || a.severity === "extreme";
    if (!road && !severe && a.severity !== "moderate") continue; // π.χ. απλος παγετος
    const start = Date.parse(a.onset) > now ? ` ${T().from} ${clock(a.onset)}` : "";
    const stop = a.expires ? ` ${T().until} ${clock(a.expires)}` : "";
    out.push({ level: road || severe ? "red" : "orange", key: "dwd:" + a.event_code,
      text: `⚠️ DWD: ${dwdName(a)}${start}${stop}` });
  }
  const groups = {};
  for (const h of weatherCache.hours) {
    const t = Date.parse(h.time);
    if (t <= now || t - HOUR >= end) continue;
    const kind = wetKind(h);
    if (!kind) continue;
    const g = groups[kind] || (groups[kind] = { from: t - HOUR, prob: null });
    if (h.prob != null) g.prob = Math.max(g.prob || 0, h.prob);
  }
  for (const [kind, g] of Object.entries(groups)) {
    const label = kind === "snow" ? "❄️ " + T().wSnow : kind === "ice" ? "🧊 " + T().wIce : "❗ " + T().wRain;
    out.push({ level: kind === "rain" ? "orange" : "red", key: kind,
      text: `${label}${g.prob != null ? " " + g.prob + "%" : ""} ${g.from > now ? T().from + " " + clock(g.from) : T().now}` });
  }
  return out.sort((a, b) => (a.level === "red" ? 0 : 1) - (b.level === "red" ? 0 : 1));
}

// Τωρινος καιρος και ειδοποιησεις για την εφαρμογη (χωρις να περιμενει το δικτυο)
function weatherState() {
  const now = Date.now();
  if (now - weatherCache.at > HOUR || !weatherCache.hours.length) return null;
  const cur = weatherCache.hours.reduce((a, b) => (Math.abs(Date.parse(b.time) - now) < Math.abs(Date.parse(a.time) - now) ? b : a));
  return { icon: cur.icon, temp: Math.round(cur.temp), warnings: warnings(now).map(({ level, text }) => ({ level, text })) };
}

function summaryText() {
  const now = Date.now();
  const next = weatherCache.hours.filter((h) => Date.parse(h.time) > now && Date.parse(h.time) - HOUR < now + 12 * HOUR);
  if (!next.length) return null;
  const temps = next.map((h) => Math.round(h.temp));
  const wet = next.find((h) => wetKind(h));
  const wetLabel = wet && { snow: "❄️ " + T().wSnow, ice: "🧊 " + T().wIce, rain: "🌧 " + T().wRain }[wetKind(wet)];
  const from = wet && Date.parse(wet.time) - HOUR;
  const lines = [`<b>🌤 ${T().today}</b>`, `🌡 ${Math.min(...temps)}° … ${Math.max(...temps)}°`,
    wet ? `${wetLabel} ${from > now ? T().from + " " + clock(from) : T().now}` : T().dry];
  for (const w of warnings(now)) if (w.key.startsWith("dwd:")) lines.push(esc(w.text));
  return lines.join("\n");
}

// Τι εχει ηδη σταλει, ωστε καθε γεγονος να ειδοποιει μια φορα
const WEATHER_FILE = path.join(DATA_DIR, "weather.json");
let sentWeather = { seen: {}, summaryDay: "" };
try { sentWeather = { ...sentWeather, ...JSON.parse(fs.readFileSync(WEATHER_FILE, "utf8")) }; } catch {}

async function weatherTick(chatId) {
  await getWeather();
  const now = Date.now();
  const before = JSON.stringify(sentWeather);
  // νεο = δεν το εχουμε δει τις τελευταιες 3 ωρες
  const fresh = (key) => {
    const isNew = !(now - sentWeather.seen[key] < WARN_HOURS * HOUR);
    sentWeather.seen[key] = now;
    return isNew;
  };
  const red = warnings(now).filter((w) => w.level === "red").filter((w) => fresh(w.key));
  const messages = [];
  if (red.length) messages.push(red.map((w) => `<b>🔴 ${esc(w.text)}</b>`).join("\n"));

  const at = (ms) => weatherCache.hours.find((h) => { const t = Date.parse(h.time); return t > now + ms && t <= now + ms + HOUR; });
  const current = at(0), coming = at(HOUR);
  const wetNow = current && wetKind(current), wetSoon = coming && wetKind(coming);
  if (wetNow || wetSoon) {
    const isNew = fresh("soon");
    if (isNew && !wetNow && wetSoon === "rain") messages.push(`<b>🌧 ${T().soon}</b> (${T().from} ${clock(Date.parse(coming.time) - HOUR)})`);
  }

  const day = new Date(now).toLocaleDateString("de-DE", { timeZone: "Europe/Berlin" });
  const hourNow = Number(clock(now).slice(0, 2));
  if (SUMMARY_HOUR === hourNow && sentWeather.summaryDay !== day) {
    const text = summaryText();
    if (text) { messages.push(text); sentWeather.summaryDay = day; }
  }

  if (JSON.stringify(sentWeather) !== before) {
    try { fs.writeFileSync(WEATHER_FILE, JSON.stringify(sentWeather)); }
    catch (e) { console.error("Ο καιρος δεν αποθηκευτηκε:", e.message); }
  }
  for (const m of messages) await notify(chatId, m);
}

// ---------- Εκδηλωσεις ("Αποψε") ----------
// Χωροι: σελιδες προγραμματος του in-muenchen.de. Ποδοσφαιρο: OpenLigaDB. Clubs: δικη μας λιστα.
const VENUES = [
  { key: "olympiahalle", name: "Olympiahalle", size: 3, address: "Spiridon-Louis-Ring 21, 80809 München" },
  { key: "sap-garden", name: "SAP Garden", size: 3, address: "SAP Garden, Toni-Merkens-Weg, 80809 München" },
  { key: "zenith", name: "Zenith", size: 2, address: "Lilienthalallee 29, 80939 München" },
  { key: "tonhalle", name: "TonHalle", size: 1, address: "TonHalle München, Werksviertel, 81671 München" },
  { key: "backstage", name: "Backstage", size: 1, address: "Reitknechtstraße 6, 80639 München" },
];
const FOOTBALL = [
  { league: "bl1", team: /FC Bayern/i, name: "Allianz Arena", size: 3, address: "Allianz Arena, 80939 München" },
  { league: "bl3", team: /1860/, name: "Grünwalder Stadion", size: 3, address: "Grünwalder Stadion, 81547 München" },
];
// days: 0 = Κυριακη ... 6 = Σαββατο. Αλλαξε εδω αν αλλαξει καποιο club.
const CLUBS = [
  { name: "Pacha", days: [4, 5, 6], open: "22:00", close: "06:00", size: 2, address: "Maximiliansplatz 5, 80333 München" },
  { name: "P1", days: [5, 6], open: "22:00", close: "05:00", size: 2, address: "Prinzregentenstraße 1, 80538 München" },
  { name: "Neuraum", days: [5, 6], open: "22:30", close: "05:00", size: 2, address: "Arnulfstraße 17, 80335 München" },
];
const EVENTS_REFRESH = 3 * HOUR;
const eventSources = {}; // key -> { events, ok }
const navTo = (address) => "https://www.google.com/maps/dir/?api=1&travelmode=driving&destination=" + encodeURIComponent(address);

// "2026-12-29" + "22:00" ωρα Μοναχου -> χρονος
function berlinTime(day, hm) {
  const summer = Date.parse(`${day}T${hm}:00+02:00`);
  return BERLIN.format(summer).endsWith(" " + hm.slice(0, 2)) ? summer : Date.parse(`${day}T${hm}:00+01:00`);
}
const addDays = (day, n) => new Date(Date.parse(day + "T12:00:00Z") + n * 86400000).toISOString().slice(0, 10);

const decode = (t) => String(t || "").replace(/<[^>]+>/g, "")
  .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(n)).replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
  .replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&ndash;/g, "–").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").trim();

// "Mi, 6.1.2027 16:00 Uhr", "Do, 24.12. 21:30–23:30 Uhr", "Heute 20:00 Uhr"
function parseWhen(text, now) {
  const clockM = text.match(/(\d{1,2}):(\d{2})(?:\s*[–-]\s*(\d{1,2}):(\d{2}))?/);
  if (!clockM) return null;
  const today = BERLIN.format(now).slice(0, 10);
  let day;
  const d = text.match(/(\d{1,2})\.(\d{1,2})\.(\d{4})?/);
  if (d) {
    const make = (y) => `${y}-${d[2].padStart(2, "0")}-${d[1].padStart(2, "0")}`;
    day = make(d[3] || today.slice(0, 4));
    if (!d[3] && day < addDays(today, -7)) day = make(Number(today.slice(0, 4)) + 1);
  } else if (/heute/i.test(text)) day = today;
  else if (/morgen/i.test(text)) day = addDays(today, 1);
  else return null;
  const start = berlinTime(day, `${clockM[1].padStart(2, "0")}:${clockM[2]}`);
  let end = null;
  if (clockM[3] && `${clockM[3]}:${clockM[4]}` !== "23:59") { // το 23:59 σημαινει "αγνωστη ληξη"
    end = berlinTime(day, `${clockM[3].padStart(2, "0")}:${clockM[4]}`);
    if (end <= start) end += 86400000;
  }
  return Number.isFinite(start) ? { start, end } : null;
}

function parseVenue(html, venue, now = Date.now()) {
  const out = [];
  for (const card of html.split(/class="teaser-item[ "]/).slice(1)) {
    const pick = (re) => decode((card.match(re) || [])[1]);
    const title = pick(/class="title"[^>]*>([\s\S]*?)<\/a>/);
    const time = parseWhen(pick(/class="date__when"[^>]*>([\s\S]*?)<\/b>/), now);
    if (!title || !time || /event-badge--(cancelled|postponed)/.test(card)) continue;
    const genre = pick(/class="event-genre__tag"[^>]*>([\s\S]*?)<\/span>/);
    const hall = pick(/class="location__link"[^>]*>([\s\S]*?)<\/a>/).split(":").pop().trim() || venue.name;
    const sport = /hockey|basketball|handball|sport|darts|tennis|boxen/i.test(genre + " " + title);
    const length = sport ? 2.5 : 2.75;
    out.push({
      title, genre, venue: hall, start: time.start, end: time.end || time.start + length * HOUR, estimated: !time.end,
      size: /klein/i.test(hall) ? 2 : venue.size, soldOut: /Ausverkauft/i.test(card),
      until: pick(/class="event-series__until"[^>]*>([\s\S]*?)<\/span>/).replace(/^bis\s*(\w\w,\s*)?/, ""),
      address: venue.address, club: false,
    });
  }
  return out;
}

function parseMatches(matches, src) {
  return (matches || []).filter((m) => m.team1 && src.team.test(m.team1.teamName || "")).map((m) => {
    const start = Date.parse(m.matchDateTimeUTC || m.matchDateTime);
    return { title: `${m.team1.teamName} – ${(m.team2 || {}).teamName || "?"}`, genre: "Fußball", venue: src.name,
      start, end: start + 2 * HOUR, estimated: true, size: src.size, soldOut: false, until: "", address: src.address, club: false };
  }).filter((e) => Number.isFinite(e.start));
}

async function loadSource(key, load) {
  const old = eventSources[key] || { events: [] };
  try {
    eventSources[key] = { events: await load(), ok: true };
  } catch (e) {
    eventSources[key] = { events: old.events, ok: false };
    console.error(`Εκδηλωσεις ${key}:`, e.message);
  }
}

async function getPage(url) {
  const res = await fetch(url, { signal: AbortSignal.timeout(20000), headers: { "User-Agent": "TaxiCheck/1.0 (personal use)" } });
  if (!res.ok) throw new Error("HTTP " + res.status);
  return res;
}

async function refreshEvents() {
  const now = Date.now();
  const [year, month] = BERLIN.format(now).split("-").map(Number);
  const season = month >= 7 ? year : year - 1;
  for (const v of VENUES) {
    await loadSource(v.key, async () => {
      const events = parseVenue(await (await getPage(`https://www.in-muenchen.de/locations/${v.key}.html`)).text(), v);
      if (!events.length) throw new Error("δεν βρεθηκε καμια εκδηλωση στη σελιδα");
      return events;
    });
  }
  for (const f of FOOTBALL) {
    await loadSource(f.league, async () => parseMatches(await (await getPage(`https://api.openligadb.de/getmatchdata/${f.league}/${season}`)).json(), f));
  }
  console.log("Εκδηλωσεις:", Object.entries(eventSources).map(([k, v]) => `${k} ${v.ok ? v.events.length : "ΣΦΑΛΜΑ"}`).join(" | "));
}

// Οι επομενες 7 μερες βαρδιας: οσα τελειωνουν απο τις 18:00 και μετα, και τα clubs
function eventList(now = Date.now()) {
  const first = when(now).day;
  const days = Array.from({ length: 7 }, (_, i) => ({ day: addDays(first, i), events: [] }));
  const byDay = new Map(days.map((d) => [d.day, d]));
  const seen = new Set();
  const all = Object.values(eventSources).flatMap((s) => s.events);
  for (const { day } of days) {
    const weekday = new Date(day + "T12:00:00Z").getUTCDay();
    for (const c of CLUBS) {
      if (!c.days.includes(weekday)) continue;
      all.push({ title: c.name, venue: c.name, genre: "Club", start: berlinTime(day, c.open), end: berlinTime(addDays(day, 1), c.close),
        estimated: false, size: c.size, soldOut: false, until: "", address: c.address, club: true });
    }
  }
  for (const e of all.sort((a, b) => a.end - b.end)) {
    const target = byDay.get(when(e.start).day);
    const endHour = when(e.end).hour;
    if (!target || e.end < now - HOUR / 2 || (endHour < 18 && endHour >= 8)) continue;
    const key = e.venue + e.title + e.start;
    if (seen.has(key)) continue;
    seen.add(key);
    const { address, ...rest } = e;
    target.events.push({ ...rest, nav: navTo(address) });
  }
  return { days, failed: Object.entries(eventSources).filter(([, v]) => !v.ok).map(([k]) => k) };
}

// ---------- Βλαβες U-Bahn / S-Bahn ----------
// Ανεπισημη διευθυνση της MVG: ρωταμε αραια (καθε 5 λεπτα)
const MVG_URL = "https://www.mvg.de/api/bgw-pt/v3/messages";
const TRANSIT_REFRESH = 5 * 60000;
const PLACES = [ // σταθμοι που, αν αναφερονται στο μηνυμα, παιρνουν κουμπι πλοηγησης
  "Hauptbahnhof", "Marienplatz", "Ostbahnhof", "Pasing", "Sendlinger Tor", "Odeonsplatz", "Karlsplatz", "Münchner Freiheit",
  "Giesing", "Harras", "Laim", "Donnersbergerbrücke", "Rosenheimer Platz", "Leuchtenbergring", "Trudering",
  "Neuperlach Süd", "Olympiazentrum", "Fröttmaning", "Scheidplatz", "Innsbrucker Ring", "Messestadt",
];
let transit = { messages: [], at: 0, ok: true };

async function refreshTransit() {
  try {
    const messages = await (await getPage(MVG_URL)).json();
    if (!Array.isArray(messages)) throw new Error("αγνωστη μορφη απαντησης");
    transit = { messages, at: Date.now(), ok: true };
    const n = incidents().length;
    if (n !== refreshTransit.last) console.log(`MVG: ${messages.length} μηνυματα, ${n} ενεργες βλαβες U/S`);
    refreshTransit.last = n;
  } catch (e) {
    transit.ok = false;
    console.error("MVG:", e.message);
  }
}

function incidents(now = Date.now()) {
  if (now - transit.at > 30 * 60000) return []; // παλια στοιχεια δεν δειχνονται
  const out = new Map();
  for (const m of transit.messages) {
    if (m.type !== "INCIDENT") continue;
    const lines = [...new Set((m.lines || []).filter((l) => /^(UBAHN|SBAHN)$/.test(l.transportType)).map((l) => l.label))].sort();
    if (!lines.length) continue;
    const spans = m.incidentDurations && m.incidentDurations.length ? m.incidentDurations : [{ from: m.validFrom, to: m.validTo }];
    const span = spans.find((x) => (!x.from || x.from <= now) && (!x.to || x.to >= now));
    if (!span) continue;
    const title = decode(m.title);
    const text = decode(String(m.description || "").replace(/<(br|\/p|\/li)[^>]*>/gi, " ")).replace(/\s+/g, " ").slice(0, 600);
    const since = span.from || m.publication || now;
    const found = PLACES.filter((p) => `${title} ${text}`.includes(p)).slice(0, 3);
    out.set(lines.join() + title, {
      id: lines.join() + "|" + title, lines, title, text, since,
      fresh: now - since < 3 * HOUR, // μονο οι καινουριες βγαινουν πανω ως προειδοποιηση
      places: found.map((name) => ({ name, nav: navTo(`${name}, München`) })),
    });
  }
  return [...out.values()].sort((a, b) => b.since - a.since);
}

// Μηνυμα στο Telegram: ενα ανα νεα βλαβη. Οταν φτιαχτει, το ιδιο μηνυμα γινεται ✅ (χωρις νεο ηχο)
const TRAIN_FILE = path.join(DATA_DIR, "transit.json");
let trainSent = []; // { id, lines, title, at, messageId, missed, done }
try { trainSent = JSON.parse(fs.readFileSync(TRAIN_FILE, "utf8")); } catch {}

const inShift = (now = Date.now()) => { const h = when(now).hour; return h >= 18 || h < SHIFT_START; };
const clockOf = (t) => new Date(t).toLocaleTimeString("de-DE", { timeZone: "Europe/Berlin", hour: "2-digit", minute: "2-digit" });
const airportLine = (lines) => lines.includes("S1") || lines.includes("S8"); // γραμμες αεροδρομιου
const trainText = (x) => `🚨${airportLine(x.lines) ? "✈️" : ""} <b>${esc(x.lines.join(" · "))}</b>\n<b>${esc(x.title)}</b>${x.text ? "\n" + esc(x.text.slice(0, 300)) : ""}`;
const trainButtons = (x) => (x.places.length ? { inline_keyboard: [x.places.map((p) => ({ text: "🧭 " + p.name, url: p.nav }))] } : undefined);

async function trainAlerts(chatId, now = Date.now()) {
  if (!transit.ok || now - transit.at > 30 * 60000) return; // χωρις φρεσκα στοιχεια δεν αλλαζει τιποτα
  const active = incidents(now);
  const ids = new Set(active.map((x) => x.id));
  for (const m of trainSent.filter((m) => !m.done)) {
    if (ids.has(m.id)) { m.missed = 0; continue; }
    if (++m.missed < 2) continue; // πρεπει να λειψει δυο φορες στη σειρα
    m.done = now;
    await botApi("editMessageText", { chat_id: chatId, message_id: m.messageId, parse_mode: "HTML",
      text: `✅ <b>${esc(m.lines.join(" · "))}</b> — αποκαταστάθηκε\n<s>${esc(m.title)}</s>\n${clockOf(m.at)} – ${clockOf(now)}` }).catch(() => {});
  }
  if (TRAIN_MSG === "all" || (TRAIN_MSG === "shift" && inShift(now))) {
    for (const x of active) {
      if (!x.fresh || trainSent.some((m) => m.id === x.id && (!m.done || now - m.done < HOUR))) continue;
      const data = await botApi("sendMessage", { chat_id: chatId, text: trainText(x), parse_mode: "HTML",
        disable_web_page_preview: true, reply_markup: trainButtons(x) });
      if (data.ok) trainSent.push({ id: x.id, lines: x.lines, title: x.title, at: x.since, messageId: data.result.message_id, missed: 0, done: null });
    }
  }
  trainSent = trainSent.filter((m) => now - (m.done || now) < 24 * HOUR).slice(-100);
  try { fs.writeFileSync(TRAIN_FILE, JSON.stringify(trainSent)); }
  catch (e) { console.error("Οι βλαβες δεν αποθηκευτηκαν:", e.message); }
}

// ---------- /check : δοκιμαζει ΤΩΡΑ ολες τις πραγματικες πηγες ----------
async function healthReport() {
  const out = [`<b>🔧 Έλεγχος · έκδοση ${esc(VERSION)}</b>`];
  const count = (list) => Object.entries(list.reduce((a, k) => ({ ...a, [k]: (a[k] || 0) + 1 }), {})).map(([k, v]) => `${k} ${v}`).join(", ") || "τίποτα";
  const line = async (name, job) => {
    try { out.push(`✅ ${name}: ${esc(await job())}`); }
    catch (e) { out.push(`❌ ${name}: ${esc(e.message).slice(0, 150)}`); }
  };
  await line("Google", async () => {
    const g = await googleRoute("Marienplatz 1, 80331 München", "Münchner Freiheit 1, 80802 München");
    return `${g.routes.map((r) => `${r.km} km ${r.labels}`).join(" | ")}`;
  });
  await line("Καιρός", async () => {
    weatherCache.at = 0;
    const w = await getWeather();
    if (Date.now() - weatherCache.at > 60000 || !w.hours.length) throw new Error("δεν ανανεώθηκε");
    return `${w.hours.length} ώρες`;
  });
  await line("MVG", async () => {
    await refreshTransit();
    if (!transit.ok) throw new Error("δεν απάντησε");
    const lines = transit.messages.flatMap((m) => (m.lines || []).map((l) => l.transportType));
    return `${transit.messages.length} μηνύματα\n   τύποι: ${count(transit.messages.map((m) => m.type))}\n   γραμμές: ${count(lines)}\n   ενεργές βλάβες U/S: ${incidents().length}`;
  });
  await refreshEvents().catch((e) => console.error("Εκδηλωσεις:", e.message));
  for (const [key, v] of Object.entries(eventSources)) {
    out.push(v.ok ? `✅ ${key}: ${v.events.length} εκδηλώσεις` : `❌ ${key}: δεν διαβάστηκε`);
  }
  out.push(process.env.RAILWAY_VOLUME_MOUNT_PATH ? "✅ Ιστορικό: μόνιμο" : "❌ Ιστορικό: χωρίς Volume");
  out.push(`🔔 Μηνύματα βλαβών: ${{ off: "κλειστά", shift: "18–05", all: "όλη μέρα" }[TRAIN_MSG]}`);
  return out.join("\n");
}

// ---------- Ασφαλεια: μονο εσυ, μεσα απο το Telegram ----------
function validInitData(initData, ownerId) {
  if (!initData) return false;
  const params = new URLSearchParams(initData);
  const hash = params.get("hash") || "";
  params.delete("hash");
  const check = [...params.entries()].map(([k, v]) => `${k}=${v}`).sort().join("\n");
  const secret = crypto.createHmac("sha256", "WebAppData").update(BOT_TOKEN).digest();
  const mine = crypto.createHmac("sha256", secret).update(check).digest("hex");
  if (hash.length !== mine.length || !crypto.timingSafeEqual(Buffer.from(hash), Buffer.from(mine))) return false;
  if (Date.now() / 1000 - Number(params.get("auth_date")) > 7 * 86400) return false;
  try { return String(JSON.parse(params.get("user")).id) === String(ownerId); } catch { return false; }
}

// ---------- Δοκιμαστικα μηνυματα ----------
const sample = (price) =>
  `${price} | Test | 0,7 Km | 2 Min | Map\n\n` +
  "Landsberger Str. 2, 82110 Germering, Deutschland\n→\n" +
  "Hubertusstraße 1, 82110 Germering-Harthaus, Deutschland";
const SAMPLES = { "/test1": sample("5,00 €"), "/test2": sample("≈5,00 €"), "/test3": sample("Unbekannt") };
const COMMAND_SECS = 60; // μετα σβηνονται οι εντολες απο το chat

// HTTP server: mini app
const PORT = parseInt(process.env.PORT || "3000", 10);
let _myId = null;

function send(res, code, type, body) {
  res.writeHead(code, { "Content-Type": type + ";charset=utf-8", "Cache-Control": "no-store" });
  res.end(body);
}
const sendJson = (res, code, obj) => send(res, code, "application/json", JSON.stringify(obj));

http.createServer(async (req, res) => {
  try {
    const u = new URL(req.url, "http://localhost");

    if (u.pathname === "/app" && APP_HTML) return send(res, 200, "text/html", APP_HTML);

    if (u.pathname.startsWith("/api/")) {
      if (!_myId) return sendJson(res, 503, { error: "starting" });
      if (!validInitData(req.headers["x-init-data"], _myId)) return sendJson(res, 401, { error: "unauthorized" });
      const id = u.searchParams.get("ride") || "";
      if (u.pathname === "/api/state") {
        // Αν δεν αλλαξε τιποτα απο την προηγουμενη φορα, απανταμε με λιγα bytes
        const state = { ...appState(), lang: LANG, minRate: MIN_RATE, summaryHour: SUMMARY_HOUR, trainMsg: TRAIN_MSG, weather: weatherState() };
        const tag = crypto.createHash("sha1").update(JSON.stringify(state)).digest("hex").slice(0, 16);
        return sendJson(res, 200, req.headers["x-have"] === tag ? { same: true } : { ...state, tag });
      }
      if (u.pathname === "/api/rate" && req.method === "POST") {
        return setRate(Number(u.searchParams.get("v"))) ? sendJson(res, 200, { minRate: MIN_RATE }) : sendJson(res, 400, { error: "rate" });
      }
      if (u.pathname === "/api/lang" && req.method === "POST") {
        return setLang(u.searchParams.get("l")) ? sendJson(res, 200, { lang: LANG }) : sendJson(res, 400, { error: "lang" });
      }
      if (u.pathname === "/api/summary" && req.method === "POST") {
        return setSummaryHour(u.searchParams.get("h")) ? sendJson(res, 200, { summaryHour: SUMMARY_HOUR }) : sendJson(res, 400, { error: "hour" });
      }
      if (u.pathname === "/api/took" && req.method === "POST") return sendJson(res, 200, { result: takeRide(id) });
      if (u.pathname === "/api/wrong" && req.method === "POST") return sendJson(res, 200, { result: markWrong(id) });
      if (u.pathname === "/api/report" && req.method === "POST") return sendJson(res, 200, { count: await sendReport(_myId) });
      if (u.pathname === "/api/trains" && req.method === "POST") {
        const mode = u.searchParams.get("m");
        if (!TRAIN_MODES.includes(mode)) return sendJson(res, 400, { error: "mode" });
        TRAIN_MSG = mode;
        saveSettings();
        return sendJson(res, 200, { trainMsg: TRAIN_MSG });
      }
      if (u.pathname === "/api/events") return sendJson(res, 200, eventList());
      if (u.pathname === "/api/weather") return sendJson(res, 200, { hours: (await getWeather()).hours });
      return sendJson(res, 404, { error: "missing" });
    }

    res.writeHead(404);
    res.end();
  } catch (e) {
    console.error("Σφαλμα στον server:", e);
    if (!res.headersSent) sendJson(res, 500, { error: "server" });
  }
}).listen(PORT, () => console.log("HTTP server port", PORT));

(async () => {
  const client = new TelegramClient(new StringSession(SESSION), Number(API_ID), API_HASH, {
    connectionRetries: 5,
  });
  await client.connect();
  const me = await client.getMe();
  const myId = String(me.id);
  loadRides();
  forgetOldNames();
  setInterval(forgetOldNames, 6 * 3600000);
  console.log("Ιστορικο:", rides.size, "διαδρομες |", process.env.RAILWAY_VOLUME_MOUNT_PATH ? "μονιμο (Volume)" : "ΠΡΟΣΩΡΙΝΟ (δεν υπαρχει Volume)");
  _myId = myId;
  // Κουμπι μενου διπλα στο πεδιο γραφης: ανοιγει το mini app οποτε θες
  if (appReady()) {
    await botApi("setChatMenuButton", { chat_id: myId, menu_button: { type: "web_app", text: "Taxi", web_app: { url: `${WEBHOOK_URL}/app` } } });
  } else {
    console.log("Mini app ανενεργο: λειπει το app.html ή το WEBHOOK_URL (https)");
  }
  console.log("Εκδοση bot.js:", VERSION, "| στυλ:", STYLE);
  console.log("Το Telegram ID μου:", myId);
  console.log("Συνδεθηκε στο Telegram. Παρακολουθω μηνυματα απο bot που περιεχει:", WATCH_NAME);

  // Καιρος: ελεγχος καθε λεπτο (τα στοιχεια ανανεωνονται καθε 10 λεπτα)
  let weatherBusy = false;
  const tick = async () => {
    if (weatherBusy) return;
    weatherBusy = true;
    try { await weatherTick(myId); }
    catch (e) { console.error("Καιρος:", e.message); }
    weatherBusy = false;
  };
  tick();
  setInterval(tick, 60000);

  refreshEvents().catch((e) => console.error("Εκδηλωσεις:", e.message));
  setInterval(() => refreshEvents().catch((e) => console.error("Εκδηλωσεις:", e.message)), EVENTS_REFRESH);

  const checkTrains = () => refreshTransit().then(() => trainAlerts(myId)).catch((e) => console.error("Βλαβες:", e.message));
  checkTrains();
  setInterval(checkTrains, TRANSIT_REFRESH);

  if (DEBUG) {
    client.addEventHandler((event) => {
      const m = event.message;
      console.log("[DEBUG] μηνυμα: out=" + m.out + " private=" + m.isPrivate + " chatId=" + String(m.chatId) + " μηκος=" + (m.message || "").length + " αρχη=" + (m.message || "").slice(0, 6));
    }, new NewMessage({}));
  }

  // Μηνυματα απο το Octopy
  client.addEventHandler(async (event) => {
    try {
      const msg = event.message;
      if (!msg || !msg.isPrivate || msg.out) return;
      const sender = await msg.getSender();
      if (!sender || !sender.bot) return;

      const name = `${sender.firstName || ""} ${sender.username || ""}`.toLowerCase();
      if (!name.includes(WATCH_NAME)) return;

      const text = msg.message || "";
      if (!(await addRide(text, false, msg.date))) {
        console.log("Μηνυμα χωρις διευθυνσεις (αγνοειται):", text.slice(0, 80).replace(/\n/g, " "));
      }
    } catch (e) {
      console.error("Σφαλμα:", e);
    }
  }, new NewMessage({ incoming: true }));



  // Εντολες: /test1 (σταθερη τιμη)  /test2 (≈)  /test3 (Unbekannt)  /test Α → Β  /wetter
  // Σβηνονται μετα απο COMMAND_SECS, μαζι με τις απαντησεις τους
  const eraseReply = (messageId) => {
    if (messageId) setTimeout(() => botApi("deleteMessage", { chat_id: myId, message_id: messageId }).catch(() => {}), COMMAND_SECS * 1000);
  };
  const eraseCommand = (msg) => setTimeout(async () => {
    try { await client.deleteMessages(await msg.getInputChat(), [msg.id], { revoke: true }); }
    catch (e) { console.error("Η εντολη δεν σβηστηκε:", e.message); }
  }, COMMAND_SECS * 1000);

  client.addEventHandler(async (event) => {
    try {
      const msg = event.message;
      if (!msg || !msg.isPrivate) return;
      const text = (msg.message || "").trim();
      const word = text.split(/\s+/)[0].toLowerCase();
      if (word !== "/wetter" && word !== "/check" && !/^\/test\d*$/.test(word)) return;
      const chat = String(msg.chatId || (msg.peerId && msg.peerId.userId) || "");
      const fromMe = String(msg.senderId || "") === myId;
      if (chat !== myId && !fromMe) {
        console.log("/test σε αλλη συνομιλια (αγνοειται). chat=" + chat + " εγω=" + myId);
        return;
      }
      eraseCommand(msg);
      if (word === "/check") {
        await notify(myId, await healthReport()); // μενει στο chat για να το δεις
        return;
      }
      if (word === "/wetter") {
        await getWeather();
        const summary = summaryText();
        if (summary) eraseReply(await notify(myId, summary));
        return;
      }
      console.log("Δοκιμη", word);
      const custom = text.slice(word.length).trim();
      const input = ARROW.test(custom)
        ? custom.split(ARROW).map((s) => s.trim()).join("\n→\n")
        : SAMPLES[word] || SAMPLES["/test1"];
      await addRide(input, true);
    } catch (e) {
      console.error("Σφαλμα στην εντολη:", e);
      eraseReply(await notify(myId, T().testError).catch(() => null));
    }
  }, new NewMessage({}));
})();
