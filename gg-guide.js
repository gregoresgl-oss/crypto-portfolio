/* GGWALL demo guide — οδηγός των σελίδων Portfolio, History και Coin Radar. Ανοίγει μόνο από το κουμπί «Guide» της μπάρας του demo. */
(function(){
if(window.__ggGuide)return; window.__ggGuide=1;
try{if(window.parent!==window&&window.parent.ggGo)return}catch(e){}
var DOC=document,FRAME=null;
var MASCOT="data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2096%2096%22%3E%3Cdefs%3E%3CradialGradient%20id%3D%22bg%22%20cx%3D%22.4%22%20cy%3D%220.3%22%20r%3D%22.8%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%231f6f8f%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%2307151f%22%2F%3E%3C%2FradialGradient%3E%3CradialGradient%20id%3D%22su%22%20cx%3D%22.4%22%20cy%3D%220.3%22%20r%3D%22.8%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23ffffff%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%239aa6c2%22%2F%3E%3C%2FradialGradient%3E%3CradialGradient%20id%3D%22he%22%20cx%3D%22.4%22%20cy%3D%220.3%22%20r%3D%22.8%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23ffffff%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23a7b1cc%22%2F%3E%3C%2FradialGradient%3E%3ClinearGradient%20id%3D%22vi%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23ffe59a%22%2F%3E%3Cstop%20offset%3D%22.45%22%20stop-color%3D%22%23e59a2f%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%235b2b63%22%2F%3E%3C%2FlinearGradient%3E%3CclipPath%20id%3D%22c%22%3E%3Ccircle%20cx%3D%2248%22%20cy%3D%2248%22%20r%3D%2248%22%2F%3E%3C%2FclipPath%3E%3C%2Fdefs%3E%3Cg%20clip-path%3D%22url%28%23c%29%22%3E%3Crect%20width%3D%2296%22%20height%3D%2296%22%20fill%3D%22url%28%23bg%29%22%2F%3E%3Ccircle%20cx%3D%2214%22%20cy%3D%2228%22%20r%3D%221.2%22%20fill%3D%22%23fff%22%20opacity%3D%22.8%22%2F%3E%3Ccircle%20cx%3D%2222%22%20cy%3D%2214%22%20r%3D%220.8%22%20fill%3D%22%23fff%22%20opacity%3D%22.8%22%2F%3E%3Ccircle%20cx%3D%2280%22%20cy%3D%2222%22%20r%3D%221.4%22%20fill%3D%22%23fff%22%20opacity%3D%22.8%22%2F%3E%3Ccircle%20cx%3D%2286%22%20cy%3D%2248%22%20r%3D%220.8%22%20fill%3D%22%23fff%22%20opacity%3D%22.8%22%2F%3E%3Ccircle%20cx%3D%2210%22%20cy%3D%2256%22%20r%3D%220.9%22%20fill%3D%22%23fff%22%20opacity%3D%22.8%22%2F%3E%3Ccircle%20cx%3D%2270%22%20cy%3D%229%22%20r%3D%220.9%22%20fill%3D%22%23fff%22%20opacity%3D%22.8%22%2F%3E%3Cpath%20d%3D%22M14%2098%20C14%2074%2030%2068%2048%2068%20C66%2068%2082%2074%2082%2098%20Z%22%20fill%3D%22url%28%23su%29%22%2F%3E%3Crect%20x%3D%2238%22%20y%3D%2278%22%20width%3D%2220%22%20height%3D%2213%22%20rx%3D%223%22%20fill%3D%22%232a3350%22%2F%3E%3Ccircle%20cx%3D%2243%22%20cy%3D%2284.500%22%20r%3D%222.200%22%20fill%3D%22%23ff7a6b%22%2F%3E%3Ccircle%20cx%3D%2250%22%20cy%3D%2284.500%22%20r%3D%222.200%22%20fill%3D%22%23f5c24a%22%2F%3E%3Cellipse%20cx%3D%2248%22%20cy%3D%2270%22%20rx%3D%2220%22%20ry%3D%226%22%20fill%3D%22%23c5cde0%22%2F%3E%3Ccircle%20cx%3D%2248%22%20cy%3D%2243%22%20r%3D%2230%22%20fill%3D%22url%28%23he%29%22%2F%3E%3Crect%20x%3D%2225%22%20y%3D%2227%22%20width%3D%2246%22%20height%3D%2234%22%20rx%3D%2217%22%20fill%3D%22url%28%23vi%29%22%20stroke%3D%22%232a3350%22%20stroke-width%3D%223%22%2F%3E%3Cpath%20d%3D%22M31%2052%20L40%2046%20L46%2049%20L55%2039%20L64%2042%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%222.600%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%20opacity%3D%22.9%22%2F%3E%3Ccircle%20cx%3D%2264%22%20cy%3D%2242%22%20r%3D%222.600%22%20fill%3D%22%23fff%22%2F%3E%3Cpath%20d%3D%22M31%2037%20C35%2032%2040%2031%2045%2031%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%223%22%20stroke-linecap%3D%22round%22%20opacity%3D%22.6%22%2F%3E%3Cpath%20d%3D%22M48%2013%20V5%22%20stroke%3D%22%23c5cde0%22%20stroke-width%3D%223%22%2F%3E%3Ccircle%20cx%3D%2248%22%20cy%3D%225.500%22%20r%3D%223.500%22%20fill%3D%22%23ff7a6b%22%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E";
function q(s){return DOC.querySelector(s)}
function qa(s){return [].slice.call(DOC.querySelectorAll(s))}
function txc(word){return qa('.tx-card').filter(function(c){return c.offsetHeight>0&&c.textContent.indexOf(word)>=0})[0]}
function I(d){return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'+d+'</svg>'}
var IC={tap:I('<path d="M9 11V5a2 2 0 0 1 4 0v6l5 1.5a2 2 0 0 1 1.4 2.3L18.500 21H11l-5-6a1.8 1.8 0 0 1 2.600-2.400z"/>'),
 eye:I('<path d="M2 12s3.500-6 10-6 10 6 10 6-3.500 6-10 6-10-6-10-6z"/><circle cx="12" cy="12" r="2.800"/>'),
 up:I('<path d="M3 17l6-6 4 4 8-8M15 7h6v6"/>'),
 info:I('<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.500v.1"/>'),
 coin:I('<circle cx="12" cy="12" r="9"/><path d="M15 9.500a4 4 0 1 0 0 5"/>'),
 clock:I('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.500 2"/>'),
 shield:I('<path d="M12 3l8 3v6c0 5-3.500 7.500-8 9-4.500-1.500-8-4-8-9V6z"/><path d="M8.500 12l2.500 2.500 4.500-5"/>'),
 bell:I('<path d="M6 16v-5a6 6 0 0 1 12 0v5l2 2H4z"/><path d="M10 21h4"/>'),
 vote:I('<path d="M5 12l4 4 10-10"/><path d="M4 20h16"/>')};
var STEPS=[
 {title:'Hi, I am Alex',text:'Welcome aboard. This is my practice copy of GGWALL with made-up wallets. I will walk you through everything on this page, one stop at a time.',tips:[['info','Use Next and Back, or your arrow keys'],['info','Press ✕ whenever you want to explore alone']]},
 {t:function(){return q('#hero-card')},title:'Your total value',text:'Everything you own across all wallets, in euro, with the change over the last 24 hours next to it.',tips:[['eye','The eye button hides your amounts from people nearby'],['up','Green means up since yesterday, red means down']],mt:['info','Below: what is liquid, unclaimed rewards and the market mood (F&G)']},
 {t:function(){return q('#hero-alt')},title:'Altseason meter',text:'A score from 0 to 100 that shows whether the market currently favours Bitcoin or the other coins.',tips:[['info','Low: Bitcoin season. High: altcoin season']]},
 {t:function(){return q('#hero-alt .alt-mid')},title:'Your coins vs Bitcoin',text:'For each coin you hold: how it did against Bitcoin over the last 90 days.',tips:[['up','Plus: it did better than Bitcoin. Minus: it did worse']]},
 {t:function(){return q('#ph-chart')},title:'How your portfolio moved',text:'The line follows your total value. The highest and lowest points of the period are marked on it.',tips:[['tap','Switch period: 1D, 7D, 30D, 2M, 3M or 1Y'],['tap','Hover or touch the line to read any moment']]},
 {t:function(){return q('#alloc-card')},title:'Your coins',text:'One row per coin: its share of your portfolio, what it is worth and how its price changed today. Bitcoin and Ethereum prices sit on top for reference.',tips:[['coin','The small chart icon opens the coin with your average buy price']]},
 {t:function(){return q('#right-col .card')},title:'Staked, liquid, unbonding',text:'How much of your money is working in staking and how much is free to move.',tips:[['clock','Unbonding shows what is on its way out and in how many days']]},
 {t:function(){return q('#fg-card')},title:'Fear and Greed',text:'The mood of the whole crypto market from 0 (extreme fear) to 100 (extreme greed).',tips:[['info','Compare with yesterday, 7 and 30 days ago']]},
 {t:function(){return q('#slot-iframe-1')},title:'Rewards and validators',text:'Rewards you have earned but not claimed yet, coin by coin. Underneath you see how many of your validators are healthy.',tips:[['info','The green ! is only a reminder, not a button: it appears when unclaimed rewards pass €100'],['shield','A jailed validator pays nothing until it returns: consider moving your stake']]},
 {t:function(){return q('#slot-iframe-2')},title:'Governance votes',text:'Proposals that are open for voting on your networks, how the vote stands and how much time is left.',tips:[['vote','The Mintscan button opens the full proposal on the real site']]},
 {t:function(){return q('#staking-content')},title:'What staking earns you',text:'For every coin: the yearly rate (APR) and the expected income per day, week, month and year.',tips:[['tap','Tap the validator count to see who holds your stake']]},
 {t:function(){var h=[].slice.call(document.querySelectorAll('#wgt-main div,.wgt-main div,div')).filter(function(e){return !e.children.length&&/^yearly staking rewards$/i.test(e.textContent.trim())})[0];while(h&&h.offsetHeight<120)h=h.parentElement;return h},title:'Your yearly staking rewards',text:'The total you can expect from staking in one year, at today\'s prices.',tips:[['coin','On the side: the same amount per day, week and month'],['info','The coloured bar shows how much each coin contributes']]},
 {fx:1,t:function(){return q('#tb-ver')},title:'Version badge',text:'Shows which version of GGWALL you are using. The tag next to it says DEMO here.',tips:[['info','On the full site, tapping it opens the list of changes']]},
 {fx:1,t:function(){return q('#live-pill')},title:'LIVE and last update',text:'The time shows when prices were last updated. An open page refreshes them by itself every 5 minutes.',tips:[['clock','If the time looks old, reload the page']]},
 {fx:1,t:function(){return q('#theme-toggle')},title:'Light or dark',text:'Switches the look of the whole app between the dark and the light theme.',tips:[['tap','Tap once to switch, tap again to go back']]},
 {fx:1,t:function(){return q('#user-btn')},title:'Your profile',text:'Tap your picture to open your account: picture, username, PIN, wallets and notifications.',tips:[['eye','In the demo you can look around, but nothing is saved']]},
 {title:'Extra: alerts that find you',text:'On the full site GGWALL can send you an email and a push notification, even when the app is closed. You choose which in your profile, under Notif.',tips:[['clock','Unbonding started, finished or cancelled'],['shield','A validator of yours is jailed, or comes back'],['shield','A validator raises its commission'],['up','A price moves ±20, 40, 60, 80 or 100% within 24 hours'],['coin','An unknown new token appears in your wallet'],['info','The demo sends nothing']]},
 {fx:1,t:function(){return mob()?q('#bottom-nav'):q('#sidebar')},title:'The menu',text:'Portfolio, History, Coin Radar and Cardano are open in this demo. History has every transaction, your wallets and your real average price.',tips:[['shield','Greyed items with a lock cannot be clicked here: they work only on the full site'],['info','Next: use the button below, or pick History in the Tours bar']],go:'history'}
];

var HSTEPS=[
 {title:'Your History',text:'Alex here again. Every transaction of your wallets in one place, with what you put in, what you took out and what you earned.',tips:[['info','Use Next and Back, or your arrow keys'],['info','Press ✕ whenever you want to explore alone']]},
 {t:function(){return q('.hero-top')},title:'Choose the period',text:'Everything on the chart can be shown for all time, two years, one year, 90 days or 30 days.',tips:[['tap','Tap ALL, 2Y, 1Y, 90D or 30D']]},
 {t:function(){return q('.hero-stats')||q('#hero-value')},title:'What you invested',text:'The big number is the money you put in. Next to it: what it is worth now and the difference.',tips:[['up','Green difference: you are ahead. Red: you are behind']]},
 {t:function(){return q('.hero-chart-wrap')},title:'The story in a chart',text:'The line is your invested money over time. The bars are each month: money in, rewards and money out.',tips:[['tap','Hover or touch a month to read it, click to keep it open']]},
 {t:function(){return q('.counts')},title:'Totals at a glance',text:'How many transactions you have, with the value of everything that came in, went out and was earned.',tips:[['coin','Staking counts delegations and similar moves']]},
 {t:function(){return q('#mo-chips-card')},title:'Your real average price',text:'For each coin: your average price next to the price today, and the percentage you are up or down.',tips:[['coin','Claim & Stake rewards cost you nothing, so they lower your average'],['info','Rewards you only claimed do not change it'],['info','The small line shows the average without auto rewards']]},
 {t:function(){return q('.wallets')},title:'Your wallets',text:'Tap a wallet to see only its transactions. Each one can have its own name, colour and picture.',tips:[['shield','Blue device pictures mark Ledger wallets, orange ones the rest'],['tap','Select a wallet and press the pencil to change it (saving is off in the demo)']]},
 {before:function(){if(STAB)htab('all')},t:function(){return q('.filterbar')},title:'Find anything',text:'Filter by type, search by text, or narrow the list to one coin and one period.',tips:[['tap','Send, Receive, Stake, Rewards, Swap'],['shield','Spam has its own button, next card']]},
 {before:function(){htab('spam')},t:function(){var r=spamRows();var b=q('.filterbar .spam-tab');return r.length?[b].concat(r):b},title:'Scam and spam',text:'Scam transactions, such as fake airdrops, are kept in this separate tab and do not mix with your real history. The red number shows how many there are.',tips:[['shield','Never open a link written in a memo or token name'],['shield','Never sign anything to claim a gift, and never give your seed phrase']]},
 {t:function(){var a=txc('Auto-restake');if(!a)return null;var b=a.nextElementSibling;return b&&/Delegate/.test(b.textContent)?[a,b]:a},title:'Claim & Stake',text:'This button in Keplr claims your rewards and stakes them in one step. Here it shows as two lines together.',tips:[['coin','Auto-restake: the reward you received'],['shield','Delegate: the same amount going to your validator']]},
 {before:function(){if(STAB)htab('all');var c=txc('Claim Rewards')||q('.tx-card');if(c&&!/(^| )open( |$)/.test(c.className)){var id=c.getAttribute('data-txid');c.querySelector('.tx-main').click();OPENED=id}},t:function(){return q('.tx-card.open')},title:'Open a transaction',text:'Tap any line to see its details: transaction hash, block, fee, memo and wallet.',tips:[['tap','Copy the hash, or check it on Mintscan (off in the demo)'],['info','Tap again to close it']]},
 {fx:1,top:1,t:function(){return mob()?document.querySelector('#bottom-nav'):document.querySelector('#sidebar')},title:'Next: Coin Radar',text:'That was History. Coin Radar shows the tokens that arrived in your wallets without you buying them.',tips:[['info','Next: use the button below, or pick Coin Radar in the Tours bar']],go:'radar'}
];

var RTAB=false;
function rows(){return qa('#rdr .rd-r').filter(function(r){return r.offsetHeight>0})}
function tab(i){var b=qa('#rdr .rd-tabs button')[i];if(b){b.click();RTAB=i>0}}
function side(s){var e=qa(s).filter(function(x){return x.offsetHeight>0})[0];return e?(s==='.rdx-al'?e.closest('.rdx-mx')||e:s==='.rdx-dn'?e.closest('.rdx-mx')||e:e):false}
var RSTEPS=[
 {title:'Coin Radar',text:'Alex here. The radar watches your wallets for tokens you did not buy: airdrops and tokens that arrived from other chains.',tips:[['info','Use Next and Back, or your arrow keys'],['info','Press ✕ whenever you want to explore alone']]},
 {t:function(){return q('#rdr .rd-hero')},title:'The scan at a glance',text:'How many tokens were found, what they are worth together and how many look like spam. You also see when the list was last updated.',tips:[['info','Green dot: the radar is on']]},
 {before:function(){tab(0)},t:function(){return q('#rdr .rd-tabs')},title:'Four views',text:'Switch between everything, only what has a price, unknown tokens and spam.',tips:[['tap','Tap a button to filter the list']]},
 {before:function(){tab(0)},t:function(){var r=rows();return r.length?r.slice(0,3):null},title:'Reading a line',text:'Name of the token, the chain it is on, when it was found and in how many of your wallets.',tips:[['coin','Right side: how many you have, their value and the price of one']]},
 {before:function(){tab(0)},t:function(){return rows().filter(function(r){return /NEW/.test(r.textContent)})[0]},title:'What is new',text:'Recent finds carry a NEW tag. The menu also shows a number when something new arrives.',tips:[['info','Opening this page clears the number']]},
 {before:function(){tab(2)},t:function(){var r=rows();return r.length?r.slice(0,3):q('#rdr .rd-list')},title:'Unknown tokens',text:'Tokens with no trusted price are listed here without a value, so a fake token cannot look valuable.',tips:[['shield','Unknown does not mean bad, but check before you touch it']]},
 {before:function(){tab(3)},t:function(){var r=rows();return r.length?r.slice(0,3):q('#rdr .rd-list')},title:'Scam and spam',text:'Scam tokens are kept in their own tab, so they do not mix with your real ones. History has the same kind of tab for scam transactions.',tips:[['shield','Never open a link written in a token name'],['shield','Never sign anything to claim a gift, and never give your seed phrase']]},
 {before:function(){tab(0)},t:function(){return side('.rdx-dn')},title:'Found per chain',text:'Where the tokens were found, chain by chain.',tips:[['info','The number in the middle is the total']]},
 {t:function(){return side('.rdx-sf')},title:'Stay safe',text:'Three rules that protect your money when unknown tokens show up.',tips:[['shield','No one ever needs your seed phrase']]},
 {t:function(){return side('.rdx-al')},title:'New coin alerts',text:'On the full site you get a push notification and an email when a new token appears in one of your wallets.',tips:[['info','You turn them on or off in your profile, under Notif']]},
 {fx:1,top:1,t:function(){return mob()?document.querySelector('#bottom-nav'):document.querySelector('#sidebar')},title:'That was Coin Radar',text:'Pick another tour from the Tours bar at the bottom whenever you like.',tips:[['info','You can reopen the guide on any of these pages']]}
];
var OPENED=null,STAB=false;
function htab(t){var b=q('.filterbar [data-type="'+t+'"]');if(b){b.click();STAB=t==='spam'}}
function spamRows(){return qa('.tx-card').filter(function(c){return c.offsetHeight>0}).slice(0,3)}
function undo(){if(STAB)htab('all');if(RTAB){RTAB=false;tab(0)}if(OPENED===null)return;var c=q('.tx-card[data-txid="'+OPENED+'"]');OPENED=null;if(c&&/(^| )open( |$)/.test(c.className))c.querySelector('.tx-main').click()}
var css=document.createElement('style'); css.textContent=
'#ggg-hole{position:fixed;z-index:100000;border-radius:18px;border:2px solid #f5c24a;box-shadow:0 0 0 9999px rgba(5,7,16,.76),0 0 34px rgba(245,194,74,.55),inset 0 0 22px rgba(245,194,74,.14);transition:all .45s cubic-bezier(.3,.9,.3,1);pointer-events:none;animation:ggg-p 2.200s ease-in-out infinite}'+
'@keyframes ggg-p{50%{border-color:#ffe29a}}'+
'#ggg-block{position:fixed;inset:0;z-index:99999}'+
'#ggg-in{max-height:calc(100vh - 40px);overflow:auto}#ggg-card{position:fixed;z-index:100001;width:390px;box-sizing:border-box;padding:1.5px;border-radius:22px;background:linear-gradient(145deg,#ffd873,#7c6cf0 45%,#2b3150 80%);box-shadow:0 24px 60px rgba(0,0,0,.65);transition:left .45s cubic-bezier(.3,.9,.3,1),top .45s cubic-bezier(.3,.9,.3,1);font-family:"Space Grotesk",system-ui,sans-serif;color:#ece8de}'+
'#ggg-in{border-radius:21px;background:radial-gradient(120% 90% at 100% 0,#252a52 0,#141828 55%,#10131f 100%);padding:20px 20px 16px}'+
'#ggg-top{display:flex;align-items:center;gap:14px;margin-bottom:10px}#ggg-top img{width:58px;height:58px;border-radius:50%;flex:none;box-shadow:0 0 0 2px #f5c24a,0 0 18px rgba(245,194,74,.45);animation:ggg-f 3.500s ease-in-out infinite}'+
'@keyframes ggg-f{50%{transform:translateY(-4px)}}'+
'#ggg-n{font:600 10px "JetBrains Mono",monospace;letter-spacing:2px;color:#9a93c8}#ggg-h{font-weight:700;font-size:19px;line-height:1.25;color:#ffd873;margin-top:3px}'+
'#ggg-x{margin-left:auto;align-self:flex-start;background:rgba(255,255,255,.06);border:0;border-radius:50%;width:30px;height:30px;color:#b9b6c9;cursor:pointer;flex:none;font-size:13px}'+
'#ggg-t{font-size:14px;line-height:1.6}'+
'.ggg-tip{display:flex;gap:10px;align-items:center;margin-top:9px;padding:8px 10px;border-radius:12px;background:rgba(124,108,240,.13);font-size:12.500px;line-height:1.45;color:#cfcbe4}.ggg-tip svg{width:18px;height:18px;flex:none;color:#ffd873}'+
'#ggg-bar{height:4px;border-radius:4px;background:#262b42;margin:16px 0 12px;overflow:hidden}#ggg-bar i{display:block;height:100%;border-radius:4px;background:linear-gradient(90deg,#7c6cf0,#ffd873);transition:width .45s}'+
'#ggg-btn{display:flex;justify-content:flex-end;gap:8px}#ggg-btn button{font:700 13px "Space Grotesk",system-ui,sans-serif;border-radius:12px;padding:10px 18px;cursor:pointer;border:1px solid #363d5c;background:transparent;color:#d9d6e8}#ggg-btn .n{border:0;background:linear-gradient(180deg,#ffdd80,#f0b535);color:#221800;padding:10px 26px}'+
'#ggg-open{font:700 13px "Space Grotesk",system-ui,sans-serif;display:inline-flex;align-items:center;gap:7px;white-space:nowrap;cursor:pointer;padding:9px 15px;border-radius:12px;border:1.5px solid #f5c24a;background:rgba(245,194,74,.08);color:#ffd873;margin-right:8px;flex:none}#ggg-open img{width:22px;height:22px;border-radius:50%}'+
'@media(max-width:700px){#ggg-card{left:10px!important;right:10px;width:auto;top:auto!important;bottom:10px}#ggg-in{padding:14px 14px 12px}#ggg-top img{width:44px;height:44px}#ggg-h{font-size:16px}#ggg-t{font-size:13px}.ggg-tip{font-size:12px;margin-top:6px;padding:6px 9px}#ggg-bar{margin:10px 0}#ggg-open{padding:8px 10px}#ggg-open img{display:none}}';
document.head.appendChild(css);
var cur='',i=0,list=[],hole,card,block,hidden=[];
function mob(){return innerWidth<=700}
function vis(e){return e&&e.getClientRects().length&&e.offsetHeight>0}
function els(e){return e&&e.length!==undefined&&!e.tagName?e:[e]}
function target(s){if(!s.t)return null;var e=(mob()&&s.m)?s.m():s.t();if(!e)return false;return vis(els(e)[0])?e:false}
/* θέση πάνω στην οθόνη, ακόμα κι όταν το στοιχείο είναι μέσα στο παράθυρο του History */
function rect(e){
  var a=els(e).map(function(x){return x.getBoundingClientRect()}),r={left:Math.min.apply(0,a.map(function(z){return z.left})),top:Math.min.apply(0,a.map(function(z){return z.top})),right:Math.max.apply(0,a.map(function(z){return z.right})),bottom:Math.max.apply(0,a.map(function(z){return z.bottom}))};
  if(FRAME&&els(e)[0].ownerDocument!==document){var f=FRAME.getBoundingClientRect();r={left:r.left+f.left,right:r.right+f.left,top:Math.max(f.top,r.top+f.top),bottom:Math.min(f.bottom,r.bottom+f.top)}}
  return r;
}
function context(){
  DOC=document;FRAME=null;
  var f=[].slice.call(document.querySelectorAll('#gg-frames iframe')).filter(function(x){return x.offsetWidth>0&&getComputedStyle(x).visibility!=='hidden'&&/history/.test(x.src)})[0];
  if(f){FRAME=f;DOC=f.contentDocument;return HSTEPS}
  if(/history/.test(location.pathname))return HSTEPS;
  var rd=document.querySelector('#rdr');return rd&&rd.offsetHeight>0?RSTEPS:STEPS;
}
function el(tag,id){var e=document.createElement(tag);e.id=id;document.body.appendChild(e);return e}
function start(){
  var all=context();cur=tourOf(all);list=all.filter(function(s){return s.before||target(s)!==false}); i=0;
  block=el('div','ggg-block');hole=el('div','ggg-hole');card=el('div','ggg-card');card.setAttribute('role','dialog');card.setAttribute('aria-label','Guide');
  var ex=exitBtn(),bar=ex; while(bar&&bar.parentElement&&getComputedStyle(bar).position!=='fixed')bar=bar.parentElement;
  if(bar&&bar!==document.body){hidden=[bar,bar.style.visibility];bar.style.visibility='hidden'}
  addEventListener('keydown',key);addEventListener('resize',show);show();
}
function stop(){undo();[block,hole,card].forEach(function(e){e&&e.remove()});if(hidden[0])hidden[0].style.visibility=hidden[1];removeEventListener('keydown',key);removeEventListener('resize',show)}
function toRadar(){
  stop();
  var a=document.getElementById('nav-radar'),b=document.getElementById('bn-radar'),x=a&&a.offsetHeight>0?a:b;
  if(!x){location.href='demo.html#radar-guide';return}
  x.click();var n=0,iv=setInterval(function(){var c=context();if((c===RSTEPS&&document.querySelector('#rdr .rd-r'))||++n>60){clearInterval(iv);if(c===RSTEPS)start()}},300);
}
function toHistory(){
  stop();
  if(!window.ggGo){location.href='demo-history.html#guide';return}
  window.ggGo('history');var n=0,iv=setInterval(function(){var c=context();if((c===HSTEPS&&DOC.querySelector('.tx-card'))||++n>40){clearInterval(iv);if(c===HSTEPS)start()}},300);
}
function key(e){if(e.key==='Escape')stop();else if(e.key==='ArrowRight')go(1);else if(e.key==='ArrowLeft')go(-1)}
function go(d){var n=i+d;if(n<0)return;if(n>=list.length)return stop();i=n;show()}
function tourOf(l){return l===HSTEPS?'history':l===RSTEPS?'radar':'portfolio'}
function show(){
  if(i===list.length-1&&cur){try{sessionStorage.setItem('gg_tour_'+cur,'1')}catch(e){}mark()}
  var s=list[i];if(!s.before)undo();else s.before();var e=target(s);if(e===false)e=null;
  card.innerHTML='<div id="ggg-in"><div id="ggg-top"><img alt="" src="'+MASCOT+'"><div><div id="ggg-n">STEP '+(i+1)+' OF '+list.length+'</div><div id="ggg-h">'+s.title+'</div></div><button id="ggg-x" aria-label="Close">✕</button></div><div id="ggg-t">'+s.text+'</div>'+
    (mob()&&s.mt?s.tips.concat([s.mt]):s.tips).map(function(t){return '<div class="ggg-tip">'+IC[t[0]]+'<span>'+t[1]+'</span></div>'}).join('')+
    '<div id="ggg-bar"><i style="width:'+((i+1)/list.length*100)+'%"></i></div><div id="ggg-btn">'+(i?'<button class="b">Back</button>':'')+(s.go?'<button class="g">Continue in '+(s.go==='radar'?'Coin Radar':'History')+'</button>':'')+'<button class="n">'+(i===0?'Start tour':i===list.length-1?'Finish':'Next')+'</button></div></div>';
  card.querySelector('#ggg-x').onclick=stop;card.querySelector('.n').onclick=function(){go(1)};
  var g=card.querySelector('.g');if(g)g.onclick=s.go==='radar'?toRadar:toHistory;
  var b=card.querySelector('.b');if(b)b.onclick=function(){go(-1)};
  var W=innerWidth,H=innerHeight,cw=card.offsetWidth,ch=card.offsetHeight;
  if(!e){hole.style.cssText+=';left:'+W/2+'px;top:'+H/2+'px;width:0;height:0;border-color:transparent';card.style.left=(W-cw)/2+'px';card.style.top=(H-ch)/2+'px';return}
  var free=mob()?H-ch-20:H, fixed=!!s.fx, first=els(e)[0];
  if(!fixed){
    var old=first.style.scrollMarginTop;first.style.scrollMarginTop='66px';
    var rr=rect(e);first.scrollIntoView({block:(!mob()&&rr.bottom-rr.top<H-140&&first.offsetHeight<H-140)?'center':'start',behavior:'instant'});first.style.scrollMarginTop=old;
  }
  if(mob()&&first.id==='bottom-nav'){card.style.bottom=(H-first.getBoundingClientRect().top+14)+'px';free=H}else card.style.bottom='';
  var r=rect(e),x=Math.max(6,r.left-6),y=Math.max(6,r.top-6),w=Math.min(W-6,r.right+6)-x,h=Math.min((mob()&&!fixed)?free:H-6,r.bottom+6)-y;
  hole.style.left=x+'px';hole.style.top=y+'px';hole.style.width=w+'px';hole.style.height=h+'px';hole.style.borderColor='';
  if(mob())return;
  if(!fixed&&x+w+cw+24>=W&&x-cw-24<=0&&h>H-ch-110){ // δεν χωράει δίπλα: δείχνω το πάνω μέρος και η κάρτα μπαίνει από κάτω
    first.style.scrollMarginTop='66px';first.scrollIntoView({block:'start',behavior:'instant'});first.style.scrollMarginTop='';
    r=rect(e);y=Math.max(6,r.top-6);h=Math.min(r.bottom+6,H-ch-30)-y;hole.style.top=y+'px';hole.style.height=h+'px';
  }
  var cx,cy=Math.min(Math.max(14,y+h/2-ch/2),H-ch-14);
  if(x+w+cw+24<W)cx=x+w+18;else if(x-cw-24>0)cx=x-cw-18;else{cx=Math.min(Math.max(14,x+w/2-cw/2),W-cw-14);cy=(y+h+ch+20<H)?y+h+16:(y-ch-16>0)?y-ch-16:H-ch-14;if(cy===H-ch-14)cx=Math.max(14,x+w-cw-14)}
  card.style.left=cx+'px';card.style.top=cy+'px';
}
function exitBtn(){return [].slice.call(document.querySelectorAll('button,a')).filter(function(e){return /Exit demo/.test(e.textContent)})[0]}
function here(){var c=context();return c===HSTEPS?'history':c===RSTEPS?'radar':(window._nav&&window._nav!=='portfolio'?'':'portfolio')}
function mark(){
  var h=here();[].forEach.call(document.querySelectorAll('#gg-demo .gx-p'),function(p){var k=p.getAttribute('data-tour'),d=false;try{d=sessionStorage.getItem('gg_tour_'+k)==='1'}catch(e){}p.classList.toggle('on',k===h);p.classList.toggle('done',d)});
}
function toPortfolio(){
  if(!window.ggGo){location.href='demo.html#guide';return}
  window.ggGo('portfolio');var n=0,iv=setInterval(function(){var c=context(),h=document.getElementById('hero-card');if((c===STEPS&&h&&h.offsetHeight>0)||++n>40){clearInterval(iv);scrollTo(0,0);setTimeout(start,400)}},300);
}
function tour(k){
  if(document.getElementById('ggg-card'))return;
  if(k===here()){start();return}
  if(k==='history')toHistory();else if(k==='radar')toRadar();else toPortfolio();
}
function wire(){
  var o=document.getElementById('ggg-open');
  if(o&&!o._gg){o._gg=1;o.onclick=function(ev){ev.stopPropagation();var h=here();if(h)start();else toPortfolio()};o.onkeydown=function(ev){if(ev.key==='Enter')o.click()}}
  [].forEach.call(document.querySelectorAll('#gg-demo .gx-p'),function(p){if(p._gg)return;p._gg=1;p.onclick=function(){tour(p.getAttribute('data-tour'))};p.onkeydown=function(ev){if(ev.key==='Enter')p.click()}});
}
setInterval(function(){wire();if(document.getElementById('gg-demo'))mark()},600);wire();
if(location.hash==='#guide')setTimeout(start,3500);
if(location.hash==='#radar-guide')setTimeout(toRadar,4500);
var tries=0,iv=setInterval(function(){
  var ex=exitBtn();
  if(ex&&!document.getElementById('ggg-open')){var b=document.createElement('span');b.id='ggg-open';b.setAttribute('role','button');b.tabIndex=0;b.innerHTML='<img alt="" src="'+MASCOT+'">Guide';
    b.onclick=function(ev){ev.stopPropagation();start()};b.onkeydown=function(ev){if(ev.key==='Enter'){start()}};ex.parentNode.insertBefore(b,ex)}
  if(++tries>40)clearInterval(iv)},500);
})();
