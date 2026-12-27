// GGWALL — συνδρομές: κάρτα στο Profile, σύνδεσμος Admin panel, οθόνη κλειδώματος
(function(){
  var URL_='https://rzrxulubttnjtxziodib.supabase.co';
  var KEY='sb_publishable_FA8PX4QT9DfxrhzxqiT_uw_LoXLsM7A';
  var ADMIN='9474f255-3aeb-43e1-a90d-9e62fc39010b';
  var TOKEN='sb-rzrxulubttnjtxziodib-auth-token';
  var MONO="font-family:'JetBrains Mono',monospace;";
  var sub=null, state='unknown';   // unknown | active | locked

  function session(){
    try{
      var s=JSON.parse(localStorage.getItem(TOKEN)); var t=s&&s.access_token; if(!t) return null;
      var p=JSON.parse(atob(t.split('.')[1].replace(/-/g,'+').replace(/_/g,'/')));
      return {token:t, uid:p.sub};
    }catch(e){ return null; }
  }
  function api(path,body){
    var s=session(); if(!s) return Promise.reject(new Error('no session'));
    var o={headers:{apikey:KEY,Authorization:'Bearer '+s.token,'Content-Type':'application/json'},cache:'no-store'};
    if(body){ o.method='POST'; o.body=JSON.stringify(body); }
    return fetch(URL_+'/rest/v1/'+path,o).then(function(r){
      if(!r.ok) throw new Error('HTTP '+r.status);
      return r.text().then(function(t){ return t?JSON.parse(t):null; });
    });
  }
  function esc(v){ return String(v==null?'':v).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];}); }
  function date(v){ var d=new Date(v); return ('0'+d.getDate()).slice(-2)+'/'+('0'+(d.getMonth()+1)).slice(-2)+'/'+d.getFullYear(); }
  function daysLeft(v){ return Math.max(0,Math.ceil((new Date(v)-Date.now())/86400000)); }
  function isActive(x){ return !!(x&&x.expires_at&&new Date(x.expires_at)>new Date()); }
  function days(n){ return n===1?'1 ημέρα':n+' ημέρες'; }

  // ── έλεγχος ──
  function check(){
    var s=session(); if(!s){ unlock(); return Promise.resolve(); }
    return api('subscriptions?select=started_at,expires_at&user_id=eq.'+encodeURIComponent(s.uid)).then(function(rows){
      if(!Array.isArray(rows)) return;
      sub=rows[0]||null; state=isActive(sub)?'active':'locked';
      try{ localStorage.setItem('gg-sub-cache',JSON.stringify({uid:s.uid,locked:state==='locked'})); }catch(e){}
      if(state==='locked') lock(); else unlock();
      card();
    }).catch(function(){ /* πρόβλημα δικτύου: δεν κλειδώνουμε, η βάση έχει τον τελευταίο λόγο */ });
  }

  // ── οθόνη κλειδώματος ──
  function logout(){
    if(typeof window._doLogout==='function') return window._doLogout();
    ['pin_ok','active_user','login_pin','login_ts'].forEach(function(k){ sessionStorage.removeItem(k); });
    localStorage.removeItem('ggwall_users_v1'); localStorage.removeItem(TOKEN);
    location.replace('login.html');
  }
  function lock(){
    var el=document.getElementById('gg-lock');
    if(!el){
      el=document.createElement('div'); el.id='gg-lock';
      el.style.cssText='position:fixed;inset:0;z-index:2147483000;background:#07080c;display:flex;align-items:center;justify-content:center;padding:18px;overflow:auto;';
      (document.body||document.documentElement).appendChild(el);
    }
    var s=session(), admin=s&&s.uid===ADMIN;
    el.innerHTML='<div style="margin:auto;width:100%;max-width:430px;padding:34px 24px;text-align:center;background:#0d0f16;border:1px solid rgba(245,194,74,.25);border-radius:20px;color:#e9e7de;font-family:\'Space Grotesk\',sans-serif">'
      +'<div style="font-size:44px">🔒</div><div style="font-size:21px;font-weight:700;margin:12px 0 8px">Δεν έχεις ενεργή συνδρομή</div>'
      +'<div style="color:#8b8f9e;font-size:13px;line-height:1.6">'+(sub?'Η συνδρομή σου έληξε στις '+date(sub.expires_at)+'.<br>':'')
      +'Τα δεδομένα σου δεν σβήνονται.<br>Για συνδρομή, επικοινώνησε με τον διαχειριστή.</div>'
      +'<button id="gg-l-re" style="width:100%;margin-top:22px;background:none;border:1px solid rgba(255,255,255,.14);border-radius:10px;padding:11px;color:inherit;font-size:13px;cursor:pointer">Έλεγχος ξανά</button>'
      +(admin?'<button id="gg-l-adm" style="width:100%;margin-top:9px;background:rgba(245,194,74,.12);border:1px solid rgba(245,194,74,.4);border-radius:10px;padding:11px;color:#f5c24a;font-size:13px;cursor:pointer">🛠 Admin panel</button>':'')
      +'<button id="gg-l-out" style="margin-top:9px;background:none;border:0;color:#ff5f6d;font-size:13px;padding:8px;cursor:pointer">Αποσύνδεση</button>'
      +'</div>';
    el.querySelector('#gg-l-re').onclick=check;
    el.querySelector('#gg-l-out').onclick=logout;
    if(admin) el.querySelector('#gg-l-adm').onclick=function(){ (window.top||window).location.href='admin.html'; };
  }
  function unlock(){ var el=document.getElementById('gg-lock'); if(el) el.remove(); }

  // ── κάρτα μέλους στο Profile ──
  function card(){
    var tab=document.getElementById('ut-profile'); if(!tab||state!=='active') return;
    var el=document.getElementById('gg-card');
    if(!el){ el=document.createElement('div'); el.id='gg-card'; tab.insertBefore(el,tab.firstChild); }
    var left=daysLeft(sub.expires_at), warn=left<7;
    var bg=warn?'linear-gradient(135deg,#ff8a5c,#e0453f 55%,#8c1c2b)':'linear-gradient(135deg,#f7d674,#c9932a 55%,#8a5f14)';
    var ink=warn?'#fff':'#1b1406', line=warn?'rgba(255,255,255,.3)':'rgba(27,20,6,.25)';
    var name=(document.getElementById('ov-name')||{}).textContent||'';
    el.style.cssText='position:relative;overflow:hidden;border-radius:15px;padding:16px 18px;margin-bottom:12px;background:'+bg+';color:'+ink+';';
    el.innerHTML='<div style="position:absolute;right:-30px;top:-30px;width:140px;height:140px;border-radius:50%;border:1px solid '+line+'"></div><div style="position:absolute;right:-5px;top:-5px;width:90px;height:90px;border-radius:50%;border:1px solid '+line+'"></div>'
      +'<div style="display:flex;justify-content:space-between;'+MONO+'font-weight:700;letter-spacing:3px;font-size:12px"><span>GGWALL</span><span>'+(warn?'⚠ ΛΗΓΕΙ':'★ PRO')+'</span></div>'
      +'<div style="'+MONO+'font-size:22px;font-weight:700;margin:18px 0 6px;letter-spacing:2px;text-transform:uppercase;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">'+esc(name)+'</div>'
      +'<div style="display:flex;justify-content:space-between;align-items:flex-end;'+MONO+'font-size:10px"><div>ΛΗΓΕΙ<br><b style="font-size:13px">'+date(sub.expires_at)+'</b></div><div style="text-align:right">ΑΠΟΜΕΝΟΥΝ<br><b style="font-size:13px">'+days(left)+'</b></div></div>';
  }

  // ── σύνδεσμος για το Admin panel (μόνο admin) ──
  function adminTab(){
    var s=session();
    if(!s||s.uid!==ADMIN) return;
    var prof=document.getElementById('ut-profile');
    if(prof&&!document.getElementById('gg-adm-link')){
      var link=document.createElement('a'); link.id='gg-adm-link'; link.href='admin.html'; link.textContent='🛠 Admin panel';
      link.style.cssText='display:block;text-align:center;text-decoration:none;margin-bottom:12px;padding:12px;border-radius:11px;font-size:13px;font-weight:700;background:rgba(245,194,74,.12);border:1px solid rgba(245,194,74,.45);color:#c9932a';
      prof.insertBefore(link,prof.firstChild);
    }
  }

  function start(){
    var s=session();
    try{ var c=JSON.parse(localStorage.getItem('gg-sub-cache')); if(s&&c&&c.locked&&c.uid===s.uid) lock(); }catch(e){}
    adminTab(); check();
    var ov=document.getElementById('user-overlay');
    if(ov) new MutationObserver(function(){ if(ov.classList.contains('open')){ adminTab(); card(); check(); } }).observe(ov,{attributes:true,attributeFilter:['class']});
    setInterval(check,300000);
    document.addEventListener('visibilitychange',function(){ if(!document.hidden) check(); });
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',start); else start();
})();
