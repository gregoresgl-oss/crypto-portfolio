// GGWALL Service Worker v3.3
// Push notification reliability fixes:
//  - Always show a notification when push event fires (even με null data)
//  - Robust error handling — no silent failures
//  - Fallback values για title/body/icon
//  - Use site icons paths που σίγουρα υπάρχουν
const CACHE = 'ggwall-v4.2';
const ASSETS = [
  './manifest.json',
  './icon192.png',
  './icon512.png',
  './icon192-maskable.png',
  './icon512-maskable.png',
];

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE)
      .then(c => c.addAll(ASSETS.map(url => new Request(url, {cache: 'reload'}))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('message', e => {
  if (e.data && e.data.type === 'SKIP_WAITING') self.skipWaiting();
});

self.addEventListener('fetch', e => {
  const url = e.request.url;

  // Skip non-http(s) schemes (chrome-extension://, moz-extension://, etc)
  if (!url.startsWith('http://') && !url.startsWith('https://')) return;

  // ALL HTML files: always network first (never serve stale)
  if (url.includes('.html') ||
      url.split(/[?#]/)[0] === self.registration.scope) {
    e.respondWith(
      fetch(e.request, {cache: 'no-cache'}).catch(() => caches.match(e.request))
    );
    return;
  }

  // API calls: ο service worker δεν ανακατεύεται. Χωρίς δίκτυο πρέπει να φαίνεται σφάλμα,
  // αλλιώς μια ψεύτικη άδεια απάντηση σβήνει τη σύνδεση του χρήστη.
  if (url.includes('coingecko.com') || url.includes('cosmos.directory') ||
      url.includes('alternative.me') || url.includes('koios.rest') ||
      url.includes('coinmarketcap.com') || url.includes('supabase.co')) {
    return;
  }

  // CDN scripts: network first, cache fallback
  if (url.includes('cdnjs.cloudflare.com') || url.includes('cdn.jsdelivr.net') ||
      url.includes('unpkg.com') || url.includes('fonts.googleapis.com') ||
      url.includes('fonts.gstatic.com')) {
    e.respondWith(
      fetch(e.request).then(res => {
        if (res.ok && res.type !== 'opaque') {
          const clone = res.clone();
          caches.open(CACHE).then(c => c.put(e.request, clone));
        }
        return res;
      }).catch(() => caches.match(e.request))
    );
    return;
  }

  // Δικά μας scripts: πρώτα από το δίκτυο, αλλιώς μένει παλιά έκδοση μετά από ανέβασμα
  if (url.startsWith(self.registration.scope) && url.split(/[?#]/)[0].endsWith('.js')) {
    e.respondWith(
      fetch(e.request, {cache: 'no-cache'}).then(res => {
        if (res.ok) {
          const clone = res.clone();
          caches.open(CACHE).then(c => c.put(e.request, clone));
        }
        return res;
      }).catch(() => caches.match(e.request))
    );
    return;
  }

  // Same-origin assets: cache first
  e.respondWith(
    caches.match(e.request).then(cached => cached || fetch(e.request).then(res => {
      if (res.ok) {
        const clone = res.clone();
        caches.open(CACHE).then(c => c.put(e.request, clone));
      }
      return res;
    }).catch(() => cached))
  );
});

// ── Εικόνα ειδοποίησης ανάλογα με το γεγονός (ζωγραφίζεται εδώ, χωρίς extra αρχεία) ──
const GG_G='#3ddc97', GG_R='#ff5f6d', GG_Y='#f5c24a', GG_B='#6fb1ff';
// Αυθεντικά λογότυπα (επίσημα αποθετήρια στο GitHub). Αν λείπει ή δεν φορτώσει, βγαίνει το όνομα.
const GG_LOGOS = {
  ATOM: 'cosmos/chain-registry/master/cosmoshub/images/atom.png',
  OSMO: 'cosmos/chain-registry/master/osmosis/images/osmo.png',
  JUNO: 'cosmos/chain-registry/master/juno/images/juno.png',
  TIA: 'cosmos/chain-registry/master/celestia/images/celestia.png',
  STARS: 'cosmos/chain-registry/master/stargaze/images/stars.png',
  AKT: 'cosmos/chain-registry/master/akash/images/akt.png',
  SCRT: 'cosmos/chain-registry/master/secretnetwork/images/scrt.png',
  INJ: 'cosmos/chain-registry/master/injective/images/inj.png',
  KAVA: 'cosmos/chain-registry/master/kava/images/kava.png',
  EVMOS: 'cosmos/chain-registry/master/evmos/images/evmos.png',
  SAGA: 'cosmos/chain-registry/master/saga/images/saga.png',
  DYM: 'cosmos/chain-registry/master/dymension/images/dymension-logo.png',
  ETH: 'cosmos/chain-registry/master/_non-cosmos/ethereum/images/eth-white.png',
  BTC: 'cosmos/chain-registry/master/_non-cosmos/bitcoin/images/btc.png',
  NLS: 'cosmos/chain-registry/master/nolus/images/nolus.png',
  STRD: 'cosmos/chain-registry/master/stride/images/strd.png',
  NTRN: 'cosmos/chain-registry/master/neutron/images/ntrn.png',
  AXL: 'cosmos/chain-registry/master/axelar/images/axl.png',
  ADA: 'trustwallet/assets/master/blockchains/cardano/info/logo.png',
};
async function ggLogo(sym){
  if (!Object.prototype.hasOwnProperty.call(GG_LOGOS, sym)) return null;
  const stop = new AbortController(), timer = setTimeout(() => stop.abort(), 4000);
  try {
    const r = await fetch('https://raw.githubusercontent.com/' + GG_LOGOS[sym], { signal: stop.signal });
    return r.ok ? await createImageBitmap(await r.blob()) : null;
  } catch (_) { return null; }
  finally { clearTimeout(timer); }
}

function ggKind(title){
  const t = String(title).toLowerCase();
  const p = /^\s*([↑↓])\s*(\S{1,12})/.exec(String(title));
  if (p) return { k: 'price', up: p[1] === '↑', sym: p[2].toUpperCase() };
  if (t.includes('system alert')) return { k: 'sysbad' };
  if (t.includes('jailed')) return { k: 'jailed' };
  if (t.includes('back online')) return { k: 'back' };
  if (t.includes('ggwall is back')) return { k: 'sysok' };
  if (t.includes('commission')) return { k: 'commission' };
  if (t.includes('unbonding started')) return { k: 'unstart' };
  if (t.includes('unbonding complete')) return { k: 'undone' };
  if (t.includes('unbonding cancel')) return { k: 'uncancel' };
  if (t.includes('new coin')) return { k: 'newcoin' };
  return null;
}
async function ggIcon(title){
  try {
    const n = ggKind(title);
    if (!n) return null;
    const c = new OffscreenCanvas(192, 192), x = c.getContext('2d');
    x.scale(2, 2);
    const col = { price: n.up ? GG_G : GG_R, sysbad: GG_R, jailed: GG_R, back: GG_G, sysok: GG_G,
      commission: GG_Y, unstart: GG_Y, undone: GG_G, uncancel: GG_Y, newcoin: GG_B }[n.k];
    const box = () => { x.beginPath(); x.roundRect(2, 2, 92, 92, 18); };
    x.fillStyle = '#15121f'; x.beginPath(); x.roundRect(0, 0, 96, 96, 20); x.fill();
    box(); x.globalAlpha = .1; x.fillStyle = col; x.fill();
    x.globalAlpha = .55; x.strokeStyle = col; x.lineWidth = 2; x.stroke(); x.globalAlpha = 1;
    x.strokeStyle = col; x.fillStyle = col; x.lineWidth = 6; x.lineCap = 'round'; x.lineJoin = 'round';
    const line = d => x.stroke(new Path2D(d)), fill = d => x.fill(new Path2D(d));
    const dot = (cx, cy, r) => { x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill(); };
    const text = (v, y, size) => { x.textAlign = 'center'; x.font = 'bold ' + size + 'px sans-serif'; x.fillText(v, 48, y, 82); };
    const shield = 'M48 18L74 28V47C74 63 63 73 48 79C33 73 22 63 22 47V28Z';
    switch (n.k) {
      case 'price': {
        const logo = await ggLogo(n.sym);
        if (logo) {
          x.save(); x.beginPath(); x.arc(44, 42, 30, 0, 7); x.clip(); if (n.sym === 'SAGA') { x.fillStyle = '#fff'; x.fill(); } x.drawImage(logo, 14, 12, 60, 60); x.restore();
          x.fillStyle = col; dot(70, 71, 20); x.strokeStyle = '#15121f'; x.lineWidth = 4; x.stroke();
          x.fillStyle = '#15121f'; fill(n.up ? 'M70 62L81 77H59Z' : 'M70 80L81 65H59Z');
        } else {
          fill(n.up ? 'M48 14L63 34H33Z' : 'M48 38L63 18H33Z'); x.fillStyle = '#fff'; text(n.sym, 70, 25);
        }
        break;
      }
      case 'unstart': line('M30 20H66M30 76H66M34 20C34 40 48 42 48 48S34 56 34 76M62 20C62 40 48 42 48 48S62 56 62 76'); fill('M40 72Q48 58 56 72Z'); break;
      case 'undone': x.beginPath(); x.roundRect(26, 45, 44, 32, 7); x.stroke(); line('M36 45V33a12 12 0 0 1 23-4'); dot(48, 61, 5); break;
      case 'uncancel': line('M27 40A23 23 0 1 1 27 57M24 22V41H43'); break;
      case 'jailed': line(shield); line('M48 35V52'); dot(48, 64, 4.5); break;
      case 'back': line(shield); line('M36 48L45 57L61 39'); break;
      case 'sysbad': line('M48 19L79 75H17Z'); line('M48 40V55'); dot(48, 65, 4.5); break;
      case 'sysok': x.beginPath(); x.arc(48, 48, 29, 0, 7); x.stroke(); line('M35 49L45 59L63 38'); break;
      case 'commission': text('%', 67, 54); break;
      case 'newcoin': for (const r of [29, 15]) { x.beginPath(); x.arc(48, 48, r, 0, 7); x.stroke(); } line('M48 48L69 28'); x.fillStyle = GG_Y; dot(33, 38, 5.5); break;
    }
    const blob = await c.convertToBlob({ type: 'image/png' });
    return await new Promise(res => { const f = new FileReader(); f.onload = () => res(f.result); f.onerror = () => res(null); f.readAsDataURL(blob); });
  } catch (err) {
    console.warn('[GGWALL SW] icon draw failed:', err);
    return null;
  }
}

// ── Push notification handler ────────────────────────────────────────────────
// CRITICAL: Browser MUST see showNotification() called within ~30s of every
// push event. Otherwise it marks the push as "silent", and after 2-3 silent
// pushes, it can revoke the subscription. We always call showNotification(),
// even when payload data is missing/malformed.
self.addEventListener('push', e => {
  let title = 'GGWALL';
  let body  = 'Νέα ειδοποίηση';
  let payload = {};

  // Try to parse incoming data — but never fail
  try {
    if (e.data) {
      try { payload = e.data.json(); }
      catch (_) { payload = { title: 'GGWALL', body: e.data.text() }; }
    }
  } catch (_) { /* keep defaults */ }

  if (payload && typeof payload === 'object') {
    if (payload.title) title = String(payload.title);
    if (payload.body)  body  = String(payload.body);
    else if (payload.message) body = String(payload.message);
  }

  const opts = {
    body: body,
    badge: './badge96.png',
    tag:   payload.tag || ('ggwall-' + Date.now()),
    data:  payload,
    vibrate: [120, 60, 120],
    requireInteraction: payload.requireInteraction === true,
    silent: false,
  };

  // Wrap σε waitUntil + αλυσίδα catch ώστε αν αποτύχει η εμφάνιση,
  // ξανά-προσπαθούμε με minimum payload για να μη χαθεί το event.
  e.waitUntil(
    ggIcon(title).then(img => {
      // Χωρίς ειδική εικόνα: στο Android δεν βάζουμε τίποτα (η εφαρμογή δείχνει ήδη το λογότυπο)
      if (img) opts.icon = img;
      else if (!/Android/i.test(self.navigator.userAgent)) opts.icon = './icon192.png';
      return self.registration.showNotification(title, opts);
    }).catch(err => {
      console.error('[GGWALL SW] showNotification failed:', err);
      return self.registration.showNotification('GGWALL', { body: 'Νέα ειδοποίηση' });
    })
  );
});

self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(
    self.clients.matchAll({type:'window', includeUncontrolled:true}).then(clients => {
      for (const c of clients) {
        if (c.url.startsWith(self.registration.scope)) {
          c.focus();
          return;
        }
      }
      return self.clients.openWindow('./?notif=1');
    })
  );
});

// ── Subscription change handler ──────────────────────────────────────────────
// Όταν το browser ανανεώσει αυτόματα την push subscription (rotated keys, etc),
// επανεγγραφόμαστε με τα ίδια keys αυτόματα. Χωρίς αυτό, οι users χάνουν τα
// notifications μέχρι να επαναφορτώσουν το app και να επανεγγραφούν χειροκίνητα.
self.addEventListener('pushsubscriptionchange', e => {
  e.waitUntil(
    self.registration.pushManager.subscribe({
      userVisibleOnly: true,
      applicationServerKey: e.oldSubscription
        ? e.oldSubscription.options.applicationServerKey
        : undefined,
    }).then(() => {
      // η νέα εγγραφή αποθηκεύεται στη βάση όταν ανοίξει η εφαρμογή (_resyncPush στο index.html)
    }).catch(err => console.error('[GGWALL SW] Resubscribe failed:', err))
  );
});
