// GGWALL — γλώσσα: Αγγλικά (προεπιλογή) / Ελληνικά.
// Ο κώδικας του site γράφεται στα ελληνικά. Στα αγγλικά, αυτό το αρχείο μεταφράζει ό,τι εμφανίζεται.
// Νέο ελληνικό κείμενο στο site = νέα γραμμή στο D.
(function(){
  var lang='en';
  try{ if(localStorage.getItem('gg-lang')==='el') lang='el'; }catch(e){}
  document.documentElement.lang=lang;
  var D={
"Φόρτωση": "Loading",
"Έκδοση & Changelog": "Version & changelog",
"Αλλαγή θέματος": "Change theme",
"Ρυθμίσεις": "Settings",
"Όνομα χρήστη": "Username",
"(2ο πορτοφόλι)": "(2nd wallet)",
"Καλωσήρθες": "Welcome",
"Φορτώνει το portfolio σου…": "Loading your portfolio…",
"Σύνδεση με RPC": "Connecting to RPC",
"Ανάκτηση πορτοφολιών": "Fetching wallets",
"Φόρτωση staking": "Loading staking",
"Συγχρονισμός τιμών": "Syncing prices",
"ΤΟ ΗΞΕΡΕΣ;": "DID YOU KNOW?",
"Εκκρεμείς Unbonding": "Pending unbonding",
"Προφίλ": "Profile",
"Όνομα Χρήστη": "Username",
"Εμφανίζεται στο dashboard και στους άλλους χρήστες.": "Shown on the dashboard and to other users.",
"Νέο PIN": "New PIN",
"(προαιρετικά)": "(optional)",
"Άφησε κενό για να μην αλλάξει.": "Leave empty to keep it unchanged.",
"Γραφικό κάρτας": "Card artwork",
"Αυτόματο (ανά εποχή)": "Automatic (by season)",
"Κανονικό": "Standard",
"Χειμώνας": "Winter",
"Άνοιξη": "Spring",
"Καλοκαίρι": "Summer",
"Φθινόπωρο": "Autumn",
"Χριστουγεννιάτικο": "Christmas",
"Πάσχα": "Easter",
"Χωρίς γραφικό": "No artwork",
"Αποθήκευση": "Save",
"Αποσύνδεση": "Log out",
"Όλες": "All",
"Καμία": "None",
"επιλεγμένες": "selected",
"Έτοιμο": "Done",
"Εφαρμογή στο textarea": "Apply to textarea",
"Ακύρωση": "Cancel",
"Stake address ή payment address δεκτές": "Stake address or payment address accepted",
"Αποθήκευση Wallets": "Save wallets",
"Μόνο public addresses ·": "Public addresses only ·",
"Ποτέ": "Never",
"seed phrases ή private keys.": "seed phrases or private keys.",
"Min εμφάνιση coin (€)": "Minimum coin value to show (€)",
"0€ = δείξε όλα · Coins κάτω από αυτή την αξία κρύβονται": "0€ = show all · Coins below this value are hidden",
"Σε τροχιά": "In orbit",
"Σαρώνει συνεχώς": "Always scanning",
"Διαρροή τροχιάς": "Orbit leak",
"Coins αποχωρούν χωρίς εσένα": "Coins leaving without you",
"Σήμα κινδύνου": "Danger signal",
"Validator εκτός λειτουργίας": "Validator offline",
"Σήμα ζωής": "Life signal",
"Validator επανέρχεται online": "Validator back online",
"Νέο σήμα": "New signal",
"Άγνωστο token στο wallet": "Unknown token in your wallet",
"Παλμοί τιμών": "Price pulses",
"Σήμα όταν μια τιμή κινηθεί": "Alert when a price moves",
"τις τελευταίες 24 ώρες.": "in the last 24 hours.",
"Έλεγχος κάθε 5 λεπτά": "Checked every 5 minutes",
"Εγκατάσταση GGWALL": "Install GGWALL",
"Πρόσβαση χωρίς browser, push notifications": "Open without a browser, push notifications",
"Εγκατάσταση": "Install",
"Πάτα σε ένα coin και ανοίγει το γράφημά του, με πράσινες κουκίδες στις αγορές σου.": "Click any coin to open its chart, with green dots on your purchases.",
"Στο γράφημα κάθε coin βλέπεις και τη μέση τιμή αγοράς σου.": "Every coin chart also shows your average buy price.",
"Με το μάτι στην κάρτα του portfolio θολώνουν όλα τα ποσά, σε όλες τις σελίδες.": "The eye on the portfolio card blurs all amounts, on every page.",
"Το κουμπί πάνω δεξιά αλλάζει από σκούρο σε ανοιχτό θέμα.": "The button at the top right switches between dark and light theme.",
"Στο History βρίσκεις όλες τις συναλλαγές σου, με φίλτρα και περιόδους.": "History lists all your transactions, with filters and time ranges.",
"Το Watchtower δείχνει ποιοι validators κερδίζουν ή χάνουν ψήφους, με εξήγηση από AI.": "Watchtower shows which validators gain or lose stake, with an AI explanation.",
"Το Altseason Score (0–100) βγαίνει από τέσσερις δείκτες 90 ημερών. Το έχει και το Telegram.": "The Altseason Score (0–100) combines four 90-day indicators. It is on Telegram too.",
"Στη σελίδα Cardano θα δεις stake pool, DRep και rewards ανά epoch.": "The Cardano page shows your stake pool, DRep and rewards per epoch.",
"Το Telegram bot δείχνει τιμές, portfolio, staking και γραφήματα στο κινητό.": "The Telegram bot brings prices, portfolio, staking and charts to your phone.",
"Πάτα την έκδοση δίπλα στο λογότυπο για να δεις τι καινούριο έχει.": "Click the version next to the logo to see what is new.",
"Το site και το login αλλάζουν μόνα τους με την εποχή και τις γιορτές.": "The site and the login change with the seasons and holidays.",
"Είσαι εδώ": "You are here",
"Κλείσιμο": "Close",
"Η ΔΙΑΔΡΟΜΗ ΜΕΧΡΙ ΕΔΩ": "THE JOURNEY SO FAR",
"Δεκέμβριος": "December",
"Ιαν": "Jan",
"Φεβ": "Feb",
"Μαρ": "Mar",
"Απρ": "Apr",
"Ιουν": "Jun",
"Δεκ": "Dec",
"Όλα": "All",
"Εμφάνιση ποσών": "Show amounts",
"Καλές γιορτές": "Happy holidays",
"Καλό χειμώνα": "Have a good winter",
"Καλή άνοιξη": "Happy spring",
"Καλό καλοκαίρι": "Have a great summer",
"Καλό φθινόπωρο": "Happy autumn",
"Καλό Πάσχα": "Happy Easter",
"Τιμές: CoinGecko": "Prices: CoinGecko",
"Ενημέρωση": "Updated",
"ΤΑ COINS ΣΟΥ vs BTC · 90 ΗΜΕΡΕΣ": "YOUR COINS vs BTC · 90 DAYS",
"ΟΥΔΕΤΕΡΟ": "NEUTRAL",
"Εύρος alts": "Alt breadth",
"Πώς υπολογίζεται": "How it is calculated",
"Δείχνει αν τα altcoins πήγαν": "Shows whether altcoins did",
"καλύτερα ή χειρότερα από το Bitcoin": "better or worse than Bitcoin",
"τις τελευταίες 90 ημέρες, και πόσο φοβισμένη είναι η αγορά.": "over the last 90 days, and how fearful the market is.",
"Ουδέτερο": "Neutral",
"Σε κάθε παράγοντα, 50 είναι ουδέτερο και ψηλότερα είναι καλύτερα για τα alts.": "For every factor, 50 is neutral and higher is better for alts.",
"Εύρος alts · βάρος 50%": "Alt breadth · weight 50%",
"Πόσα από τα 50 μεγαλύτερα alts ξεπέρασαν το BTC σε 90 ημέρες, ως ποσοστό. Δεν μετράνε stablecoins και wrapped, staked ή tokenized νομίσματα. Όσα δεν έχουν ιστορικό 90 ημερών μένουν έξω.": "How many of the 50 largest alts beat BTC over 90 days, as a percentage. Stablecoins and wrapped, staked or tokenized coins do not count. Coins without 90 days of history are left out.",
"ETH / BTC · βάρος 20%": "ETH / BTC · weight 20%",
"Απόδοση του ETH σε σχέση με το BTC σε 90 ημέρες. Ισοπαλία = 50, +35% ή περισσότερο = 100, −35% ή χειρότερα = 0.": "ETH performance against BTC over 90 days. Even = 50, +35% or more = 100, −35% or worse = 0.",
"BTC dom. · βάρος 15%": "BTC dom. · weight 15%",
"Αλλαγή του μεριδίου του BTC απέναντι στα 50 alts (χωρίς stablecoins) σε 90 ημέρες. Αν πέφτει, ανεβαίνει ο βαθμός. Περίπου 8 μονάδες πτώση = 100, 8 άνοδος = 0. Είναι δικός μας υπολογισμός, όχι το επίσημο BTC dominance.": "Change in BTC's share against the 50 alts (no stablecoins) over 90 days. If it falls, the score rises. About 8 points down = 100, 8 up = 0. This is our own calculation, not the official BTC dominance.",
"Stablecoins · βάρος 15%": "Stablecoins · weight 15%",
"Αλλαγή του μεριδίου των 8 μεγαλύτερων stablecoins σε 90 ημέρες (μέσα στο σύνολο BTC + alts + stablecoins). Αν ανεβαίνει, ο κόσμος έχει φύγει από το ρίσκο και ο βαθμός πέφτει. Περίπου 3,3 μονάδες άνοδος = 0, 3,3 πτώση = 100.": "Change in the share of the 8 largest stablecoins over 90 days (within BTC + alts + stablecoins). If it rises, people have moved away from risk and the score falls. About 3.3 points up = 0, 3.3 down = 100.",
"Σημερινός υπολογισμός": "Today's calculation",
"Τι ΔΕΝ είναι": "What it is NOT",
"Δεν προβλέπει το μέλλον και δεν είναι σήμα αγοράς ή πώλησης.": "It does not predict the future and is not a buy or sell signal.",
"Alt season δεν σημαίνει ότι οι τιμές ανεβαίνουν. Τα alts μπορεί απλώς να πέφτουν λιγότερο από το BTC.": "Alt season does not mean prices are rising. Alts may just be falling less than BTC.",
"Τα βάρη και τα όρια είναι δική μας επιλογή και δεν έχουν δοκιμαστεί σε παλιά δεδομένα.": "The weights and limits are our own choice and have not been tested on past data.",
"Στοιχεία από CoinGecko, ανανέωση 2 φορές την ημέρα": "Data from CoinGecko, refreshed twice a day",
"τελευταία:": "last:",
"ΣΥΝΟΛΙΚΗ ΑΞΙΑ": "TOTAL VALUE",
"Απόκρυψη ποσών": "Hide amounts",
"ΣΥΝΟΨΗ": "OVERVIEW",
"Τελευταίες 24h": "Last 24h",
"αγορά": "market",
"ΤΑ ASSETS ΜΟΥ · ΚΑΤΑΝΟΜΗ": "MY ASSETS · ALLOCATION",
"Δεν βρέθηκαν δεδομένα": "No data found",
"Χθες": "Yesterday",
"7 ημ. πριν": "7d ago",
"30 ημ. πριν": "30d ago",
"Δεν βρέθηκαν staked tokens": "No staked tokens found",
"ΗΜΕΡΑ": "DAY",
"ΕΒΔΟΜΑΔΑ": "WEEK",
"ΜΗΝΑΣ": "MONTH",
"ΧΡΟΝΟΣ": "YEAR",
"σήμερα": "today",
"ΚΑΛΥΤΕΡΟ 24Η": "BEST 24H",
"από όσα έχεις": "of what you hold",
"ΧΕΙΡΟΤΕΡΟ 24Η": "WORST 24H",
"ΤΑ COINS ΣΟΥ ΣΗΜΕΡΑ": "YOUR COINS TODAY",
"λόγω αλλαγής τιμών, 24h": "from price changes, 24h",
"ΤΑ COINS ΣΟΥ": "YOUR COINS",
"με σειρά αξίας": "sorted by value",
"ΤΙΜΗ": "PRICE",
"7 ΗΜΕΡΕΣ": "7 DAYS",
"ΕΧΕΙΣ": "YOU HOLD",
"Δεν υπάρχουν coins πάνω από το ελάχιστο ποσό εμφάνισης.": "No coins above your minimum display value.",
"ΣΥΓΚΡΙΣΗ": "COMPARISON",
"πορτοφόλι": "wallet",
"πορτοφόλια": "wallets",
"χωρίς τιμή": "no price",
"ΑΛΛΑ TOKENS": "OTHER TOKENS",
"αξία": "value",
"χωρίς τιμή, κάτω από 1€ ή άγνωστα": "no price, under 1€ or unknown",
"Άγνωστο": "Unknown",
"ΕΤΗΣΙΕΣ ΑΠΟΔΟΣΕΙΣ STAKING": "YEARLY STAKING REWARDS",
"με βάση τις τρέχουσες τιμές": "at current prices",
"ΑΝΑΛΥΣΗ ΚΑΤΑΝΟΜΗΣ": "ALLOCATION BREAKDOWN",
"Περιμένω τα πρώτα στοιχεία του pool…": "Waiting for the first pool data…",
"Το wallet δεν κάνει stake σε κανένα pool.": "This wallet is not staking in any pool.",
"Κλείνει στο epoch": "Retires at epoch",
"Έχει κλείσει": "Retired",
"Ενεργό": "Active",
"Χωρίς DRep · δεν γίνεται ανάληψη rewards": "No DRep · rewards cannot be withdrawn",
"Ιστοσελίδα pool": "Pool website",
"ΠΡΟΜΗΘΕΙΑ": "MARGIN",
"Δεν υπάρχουν ακόμη rewards ανά epoch.": "No rewards per epoch yet.",
"Σύνολο": "Total",
"Φορτώνει το γράφημα…": "Loading chart…",
"ημ.": "d",
"Δεν υπάρχουν καταγεγραμμένες κινήσεις.": "No recorded transactions.",
"Λήψη": "Received",
"Αποστολή": "Sent",
"Ανάληψη rewards": "Rewards withdrawal",
"Έχουν αναληφθεί": "Withdrawn so far",
"ΤΟ POOL ΜΟΥ": "MY POOL",
"REWARDS ΑΝΑ EPOCH (ADA)": "REWARDS PER EPOCH (ADA)",
"Εκτίμηση (APR": "Estimate (APR",
"/ ημέρα ·": "/ day ·",
"/ εβδομάδα ·": "/ week ·",
"/ χρόνο": "/ year",
"ΤΙΜΗ ADA · 30 ΗΜΕΡΕΣ": "ADA PRICE · 30 DAYS",
"ΤΕΛΕΥΤΑΙΕΣ ΚΙΝΗΣΕΙΣ": "LATEST TRANSACTIONS",
"Τελευταία ενημέρωση:": "Last update:",
"ΥΨΗΛΟ": "HIGH",
"ΧΑΜΗΛΟ": "LOW",
"ΔΙΑΚΥΜΑΝΣΗ": "RANGE",
"πριν 24h": "24h ago",
"αρχή": "start",
"υψηλό": "high",
"χαμηλό": "low",
"Δεν φορτώθηκε το ιστορικό τιμών. Δοκίμασε ξανά σε λίγο.": "Price history did not load. Try again shortly.",
"Δεν υπάρχει ακόμα ιστορικό τιμών για αυτή την περίοδο.": "No price history for this period yet.",
"Πάτα ένα coin για να εμφανιστεί.": "Click a coin to show it.",
"Όλες οι γραμμές ξεκινούν από την ίδια στιγμή:": "All lines start at the same moment:",
"(τόσο πάει πίσω το ιστορικό του": "(as far back as the history goes for",
"Αποθηκεύτηκε": "Saved",
"Αποθηκεύτηκαν": "Saved",
"Βάλε τουλάχιστον μία cosmos1... διεύθυνση πρώτα": "Enter at least one cosmos1... address first",
"Παραγωγή διευθύνσεων...": "Deriving addresses...",
"Η αρχική διεύθυνση δεν αφαιρείται": "The original address cannot be removed",
"chains παρήχθησαν — κλικ row για επιλογή": "chains derived — click a row to select",
"Όλες ενεργές": "All active",
"Μόνο COSMOS": "COSMOS only",
"διευθύνσεις εφαρμόστηκαν — πάτα Αποθήκευση": "addresses applied — press Save",
"Συγχρονισμός...": "Syncing...",
"Φόρτωση τιμών...": "Loading prices...",
"Φόρτωση υπολοίπων από chains...": "Loading balances from chains...",
"Τελευταίος συγχρονισμός:": "Last sync:",
"Συγχρονισμός ολοκληρώθηκε": "Sync complete",
"Συγχρονισμός": "Sync",
"Παλμοί τιμών αποθηκεύτηκαν": "Price pulses saved",
"Εκτός τροχιάς": "Off orbit",
"Push δεν υποστηρίζεται": "Push is not supported",
"Δεν δόθηκε άδεια": "Permission not granted",
"Galactic Watch ενεργό": "Galactic Watch on",
"Push απενεργοποιήθηκε": "Push turned off",
"Εκκρεμές Unbonding": "Pending unbonding",
"Δεν υπάρχουν εκκρεμή unbonding": "No pending unbonding",
"Σφάλμα φόρτωσης": "Failed to load",
"Άγνωστος validator": "Unknown validator",
"ενεργό": "active",
"ενεργά": "active",
"ημέρα": "day",
"ημέρες": "days",
"αποδεσμεύονται": "unlock",
"μέσα στην επόμενη ημέρα": "within the next day",
"μέσα στις επόμενες": "within the next",
"Η αξία σου": "Your value",
"Μ.Ο.": "Avg",
"Μ.Ο. λήψης σου": "Your average cost",
"Πότε έλαβες": "When you received",
"Τώρα σε σχέση με τη λήψη": "Now vs. when received",
"θέλει +": "needs +",
"% για να φτάσει εκεί": "% to get there",
"είσαι πάνω από τον μέσο όρο": "you are above your average",
"/ μέρα": "/ day",
"Αδιανέμητα": "Unclaimed",
"Σε σχέση με BTC · 90 μέρες": "Against BTC · 90 days",
"Πάει καλύτερα από το Bitcoin": "Doing better than Bitcoin",
"Πάει χειρότερα από το Bitcoin": "Doing worse than Bitcoin",
"Χαμηλό": "Low",
"Υψηλό": "High",
"Τώρα: +": "Now: +",
"% από το χαμηλό της περιόδου": "% above the period low",
"Δεν υπάρχουν δεδομένα για αυτό το διάστημα": "No data for this period",
"Τιμή": "Price",
"πάτα μια κουκίδα για τη συναλλαγή": "click a dot to see the transaction",
"Λήψεις": "Received",
"Όλες στο History →": "All in History →",
"ΟΛΑ": "ALL",
"Όλο το διάστημα, από": "All time, since",
"Τα σημερινά σου θα άξιζαν": "Your current holdings would have been worth",
"Έλαβες": "You received",
"24 ώρες": "24 hours",
"7 μέρες": "7 days",
"30 μέρες": "30 days",
"3 μήνες": "3 months",
"1 χρόνος": "1 year",
"2 χρόνια": "2 years",
"1 ημέρα": "1 day",
"από": "from",
"Δεν έχεις ενεργή συνδρομή": "You have no active subscription",
"Η συνδρομή σου έληξε στις": "Your subscription expired on",
"Τα δεδομένα σου δεν σβήνονται.": "Your data is not deleted.",
"Για συνδρομή, επικοινώνησε με τον διαχειριστή.": "To subscribe, contact the administrator.",
"Έλεγχος ξανά": "Check again",
"Διαχείριση συνδρομών": "Manage subscriptions",
"ΛΗΓΕΙ": "EXPIRES",
"ΑΠΟΜΕΝΟΥΝ": "REMAINING",
"ΧΡΗΣΤΕΣ ·": "USERS ·",
"ΕΝΕΡΓΟΙ ΑΠΟ": "ACTIVE OF",
"ΛΗΓΕΙ ΣΕ": "EXPIRES IN",
"ΗΜ.": "DAYS",
"ΕΝΕΡΓΗ": "ACTIVE",
"ΕΛΗΞΕ": "EXPIRED",
"ΧΩΡΙΣ": "NONE",
"Λήγει": "Expires",
"Έληξε": "Expired",
"Δεν είχε ποτέ συνδρομή": "Never subscribed",
"(εσύ)": "(you)",
"+1 μήνας": "+1 month",
"+3 μήνες": "+3 months",
"+1 έτος": "+1 year",
"Διακοπή": "Stop",
"χρήστη": "user",
"Διακοπή συνδρομής για": "Stop the subscription for",
"Προσθήκη": "Add",
"1 έτους": "1 year",
"μήνα": "month",
"μηνών": "months",
"στον": "to",
"Δεν έγινε:": "Failed:",
"Δεν φορτώθηκε η λίστα (": "The list did not load (",
"Συνδρομές": "Subscriptions",
"±20%, ±40%, ±60%, ±80% ή ±100%": "±20%, ±40%, ±60%, ±80% or ±100%",
"σε": "in"
};

  var GR=/[\u0386-\u03CE]/, L='A-Za-z\\u0386-\\u03CE';
  function rx(k){
    var e=k.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
    var a=new RegExp('^['+L+']').test(k)?'(^|[^'+L+'])':'()';
    var b=new RegExp('['+L+']$').test(k)?'(?!['+L+'])':'';
    return new RegExp(a+e+b,'g');
  }
  var list=null;
  function tr(s){
    if(typeof s!=='string'||!GR.test(s)) return s;
    var t=s.replace(/\s+/g,' ').trim();
    if(Object.prototype.hasOwnProperty.call(D,t)) return s.match(/^\s*/)[0]+D[t]+s.match(/\s*$/)[0];
    if(!list) list=Object.keys(D).sort(function(a,b){return b.length-a.length;}).map(function(k){return [k,rx(k),D[k]];});
    var out=s.replace(/(\d)\s?η(?![\u0386-\u03CE.])/g,'$1d').replace(/(\d)\s?ω(?![\u0386-\u03CE])/g,'$1h').replace(/(^|\s)σε (?=\d)/g,'$1in ');
    for(var i=0;i<list.length&&GR.test(out);i++){
      if(out.indexOf(list[i][0])<0) continue;
      out=out.replace(list[i][1],function(m,pre){return pre+list[i][2];});
    }
    return out;
  }
  window.ggLang=lang; window.ggT=lang==='en'?tr:function(s){return s;};

  // ── διακόπτης στο Profile ──
  function addSwitch(){
    var tab=document.getElementById('ut-profile');
    if(!tab||document.getElementById('gg-lang-row')) return;
    var row=document.createElement('div'); row.id='gg-lang-row'; row.setAttribute('data-noi18n','');
    row.style.cssText='display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:12px;padding:10px 12px;border-radius:11px;border:1px solid rgba(245,194,74,.35);font-size:13px;font-weight:700';
    row.innerHTML='<span>🌐 '+(lang==='en'?'Language':'Γλώσσα')+'</span><span style="display:flex;gap:6px"></span>';
    [['en','English'],['el','Ελληνικά']].forEach(function(o){
      var b=document.createElement('button'); b.type='button'; b.textContent=o[1];
      var on=o[0]===lang;
      b.style.cssText='cursor:pointer;border-radius:8px;padding:7px 12px;font-size:12px;font-weight:700;border:1px solid '+(on?'#f5c24a':'rgba(128,128,128,.35)')+';background:'+(on?'#f5c24a':'transparent')+';color:'+(on?'#1b1406':'inherit');
      b.onclick=function(){ if(on) return; try{localStorage.setItem('gg-lang',o[0]);}catch(e){} location.reload(); };
      row.lastChild.appendChild(b);
    });
    tab.insertBefore(row,tab.firstChild);
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',addSwitch); else addSwitch();
  if(lang!=='en') return;

  // ── μετάφραση ──
  var ATTR=['title','placeholder','aria-label'], SKIP='script,style,textarea,[data-noi18n]';
  function text(n){ var p=n.parentElement; if(!p||!GR.test(n.nodeValue)||p.closest(SKIP)) return; var v=tr(n.nodeValue); if(v!==n.nodeValue) n.nodeValue=v; }
  function attrs(el){
    if(el.closest('[data-noi18n]')) return;
    ATTR.forEach(function(a){ var v=el.getAttribute(a); if(v&&GR.test(v)){ var w=tr(v); if(w!==v) el.setAttribute(a,w); } });
  }
  function walk(n){
    if(n.nodeType===3) return text(n);
    if(n.nodeType!==1) return;
    attrs(n);
    var w=document.createTreeWalker(n,5), c;
    while((c=w.nextNode())){ if(c.nodeType===3) text(c); else attrs(c); }
  }
  new MutationObserver(function(ms){
    ms.forEach(function(m){
      if(m.type==='characterData') text(m.target);
      else if(m.type==='attributes') attrs(m.target);
      else m.addedNodes.forEach(walk);
    });
  }).observe(document.documentElement,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:ATTR});
  walk(document.documentElement);

  // ημερομηνίες στα αγγλικά (οι αριθμοί μένουν όπως είναι)
  ['toLocaleDateString','toLocaleTimeString','toLocaleString'].forEach(function(f){
    var o=Date.prototype[f];
    Date.prototype[f]=function(l,opt){ return o.call(this,l==='el-GR'||l===undefined?'en-GB':l,opt); };
  });
  if(window.CanvasRenderingContext2D){
    ['fillText','strokeText','measureText'].forEach(function(f){
      var o=CanvasRenderingContext2D.prototype[f];
      CanvasRenderingContext2D.prototype[f]=function(){ arguments[0]=tr(arguments[0]); return o.apply(this,arguments); };
    });
  }
  var c=window.confirm, a=window.alert;
  window.confirm=function(m){ return c.call(window,tr(String(m)).replace(/;$/,'?')); };
  window.alert=function(m){ return a.call(window,tr(String(m))); };
})();
