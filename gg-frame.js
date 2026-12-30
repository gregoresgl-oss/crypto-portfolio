// GGWALL — History / News / Watchtower μέσα στην αρχική.
// Στην αρχική (ή στο demo) ανοίγει τις σελίδες σε παράθυρο στη μέση.
// Μέσα στο παράθυρο κρύβει το menu και τη μπάρα της ίδιας της σελίδας.
(function(){
  var file=function(h){ return String(h||'').split(/[?#]/)[0].split('/').pop(); };

  // ── μέσα στο παράθυρο ──
  var host=null; try{ if(window.parent!==window && window.parent.ggGo) host=window.parent; }catch(e){}
  if(host){
    document.documentElement.classList.add('gg-embed');
    var css=document.createElement('style');
    css.textContent=
      /* History */ 'html.gg-embed #topbar,html.gg-embed #sidebar,html.gg-embed #bottom-nav{display:none!important}'
     +'html.gg-embed #app-grid{display:block!important}html.gg-embed #main{margin:0!important;width:100%!important;max-width:none!important}'
     /* News */ +'html.gg-embed #themeToggle,html.gg-embed a.icon-btn[href="index.html"],html.gg-embed .gg-sidebar,html.gg-embed .bottom-nav{display:none!important}html.gg-embed body{padding-left:0!important}'
     /* Watchtower */ +'html.gg-embed .topbar{display:none!important}'
     +'html.gg-embed #gg-demo{display:none!important}'
     +'@media(max-width:767px){html.gg-embed body{padding-bottom:96px!important}}';
    document.head.appendChild(css);
    document.addEventListener('click',function(e){
      var a=e.target.closest&&e.target.closest('a[href]'); if(!a) return;
      var h=a.getAttribute('href'), f=file(h);
      var key={'news.html':'news','history.html':'history','demo-history.html':'history','demo-news.html':'news','pulse.html':'watchtower'}[f];
      if(!key && (f==='index.html'||f==='demo.html')) key=h.split('#')[1]||'portfolio';
      if(!key) return;
      e.preventDefault(); host.ggGo(key);
    },true);
    return;
  }

  // ── στην αρχική ──
  var PAGE=file(location.pathname);
  var PAGES=PAGE==='demo.html' ? {history:'demo-history.html',news:'demo-news.html'} : {history:'history.html',news:'news.html',watchtower:'pulse.html'};
  var frames={}, current=null, boot=null, app=null;
  var start=location.hash.slice(1); if(PAGES[start]) boot=start;

  function mark(key){
    [['.nav-item','nav-'],['.bnav-item','bn-']].forEach(function(p){
      document.querySelectorAll(p[0]).forEach(function(el){ el.classList.toggle('active',el.id===p[1]+key); });
    });
  }
  function place(){
    var box=document.getElementById('gg-frames'); if(!box) return;
    var top=document.getElementById('topbar'), side=document.getElementById('sidebar');
    box.style.top=(top?top.getBoundingClientRect().bottom:0)+'px';
    box.style.left=(side&&side.offsetWidth?side.getBoundingClientRect().right:0)+'px';
  }
  function setHash(key){
    if(window.history.replaceState) window.history.replaceState(null,'',location.pathname+location.search+(key?'#'+key:''));
  }
  function show(key,fromBack){
    var box=document.getElementById('gg-frames');
    if(!box){
      box=document.createElement('div'); box.id='gg-frames';
      box.style.cssText='position:fixed;right:0;bottom:0;z-index:250;background:var(--bg);';
      document.body.appendChild(box);
    }
    if(!frames[key]){
      var f=document.createElement('iframe'); f.id='gg-frame-'+key; f.src=PAGES[key]; f.title=key;
      f.style.cssText='position:absolute;inset:0;width:100%;height:100%;border:0;';
      f.onload=function(){
        if(key==='news'&&window._checkNewNews) setTimeout(window._checkNewNews,3000);
        if(key==='history'&&window._checkNewTransactions) setTimeout(window._checkNewTransactions,5000);
      };
      box.appendChild(f); frames[key]=f;
    }
    else if(['nav-','bn-'].some(function(p){ var d=document.getElementById(p+key+'-dot'); return d&&d.style.display!=='none'; })){
      // υπάρχει κάτι καινούριο: ξαναφόρτωσε τη σελίδα για να φανεί και να σημειωθεί ότι το είδες
      try{ frames[key].contentWindow.location.reload(); }catch(e){ frames[key].src=PAGES[key]; }
    }
    Object.keys(frames).forEach(function(k){ frames[k].style.display=k===key?'block':'none'; });
    box.style.display='block'; current=key; place(); mark(key);
    var dot=[document.getElementById('nav-'+key+'-dot'),document.getElementById('bn-'+key+'-dot')];
    dot.forEach(function(d){ if(d) d.style.display='none'; });
    if(!fromBack && location.hash!=='#'+key) window.history.pushState(null,'','#'+key);
  }
  function hide(){
    var box=document.getElementById('gg-frames'); if(box) box.style.display='none';
    current=null;
  }

  function init(){
    if(!document.getElementById('app-layout') || typeof window.navTo!=='function') return;
    var nav=window.navTo;
    window.navTo=function(sec){
      if(boot){ var k=boot; boot=null; nav(sec); show(k,true); setHash(k); return; }
      if(current){ hide(); setHash(''); }
      return nav(sec);
    };
    window.ggGo=function(key){ if(PAGES[key]) show(key); else window.navTo(key); };
    document.addEventListener('click',function(e){
      var a=e.target.closest&&e.target.closest('a[href]'); if(!a||e.ctrlKey||e.metaKey||e.shiftKey||a.target==='_blank') return;
      var f=file(a.getAttribute('href'));
      var key=Object.keys(PAGES).filter(function(k){ return PAGES[k]===f; })[0];
      if(!key) return;
      e.preventDefault();
      var cc=document.querySelector('.coin-chart-overlay'); if(cc) cc.remove();
      show(key);
    },true);
    window.addEventListener('popstate',function(){
      var k=location.hash.slice(1);
      if(PAGES[k]) show(k,true); else if(current){ hide(); nav(window._nav||'portfolio'); mark(window._nav||'portfolio'); }
    });
    window.addEventListener('resize',place);
    // ασφάλεια αν η αρχική δεν καλέσει ποτέ navTo
    setTimeout(function(){ if(boot){ var k=boot; boot=null; show(k,true); setHash(k); } },10000);
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',init); else init();
})();
