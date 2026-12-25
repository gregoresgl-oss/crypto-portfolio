/* GGWALL: εποχιακό footer για History, News, Watchtower (ίδιο με του Portfolio) */
(function(){
var me=document.currentScript, DEMO=!!(me&&me.getAttribute('data-demo')!==null);
var _FOOT_MSG={xmas:'Καλές γιορτές 🎄',winter:'Καλό χειμώνα ⛄',spring:'Καλή άνοιξη 🌸',summer:'Καλό καλοκαίρι ⛵',autumn:'Καλό φθινόπωρο 🍂',easter:'Καλό Πάσχα 🥚',halloween:'Happy Halloween 🎃'};
function _footArt(name){
  var svg=function(cls,w,h,body){return '<svg class="'+cls+'" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'">'+body+'</svg>';};
  var hill=function(d,fill){return '<svg class="ft-bg" viewBox="0 0 1000 84" preserveAspectRatio="none"><path d="'+d+'" fill="'+fill+'"/></svg>';};
  var H='M0 72Q150 60 330 72T660 70T1000 66V84H0Z';
  var dots=function(n,col,min,max,top){var o='';for(var k=0;k<n;k++){var s=min+(k%4)*(max-min)/3;o+='<i style="left:'+((k*37.7+5)%99)+'%;top:'+((k*23)%top+5)+'px;width:'+s+'px;height:'+s+'px;background:'+col+';opacity:'+(.3+(k%3)*.18)+'"></i>';}return o;};
  var pine=function(x,h){var b=60;return '<path d="M'+x+' '+(b-h)+'l'+h*.3+' '+h*.42+'h-'+h*.13+'l'+h*.28+' '+h*.48+'h-'+h*.9+'l'+h*.28+' -'+h*.48+'h-'+h*.13+'z" fill="#2f6b48"/>';};
  var leafTree=function(x,r,col){return '<path d="M'+x+' 62V'+(62-r*2)+'" stroke="#7a5435" stroke-width="4" stroke-linecap="round"/><circle cx="'+x+'" cy="'+(56-r*2)+'" r="'+r+'" fill="'+col+'"/>';};
  var flower=function(x,y,col){return '<path d="M'+x+' 62V'+y+'" stroke="#4f8a4f" stroke-width="1.6"/><circle cx="'+x+'" cy="'+y+'" r="5" fill="'+col+'"/><circle cx="'+x+'" cy="'+y+'" r="1.6" fill="#f5d04a"/>';};
  var egg=function(x,r){return '<ellipse cx="'+x+'" cy="'+(60-r*1.25)+'" rx="'+r+'" ry="'+r*1.25+'" fill="#b81f28"/><ellipse cx="'+(x-r*.3)+'" cy="'+(60-r*1.7)+'" rx="'+r*.22+'" ry="'+r*.35+'" fill="#ff9a8a" opacity=".8"/>';};
  var candle=function(x,h){return '<rect x="'+(x-2)+'" y="'+(60-h)+'" width="4" height="'+h+'" fill="#e6d7b0"/><circle cx="'+x+'" cy="'+(54-h)+'" r="7" fill="#ffae2b" opacity=".22"/><ellipse cx="'+x+'" cy="'+(55-h)+'" rx="2.6" ry="4.5" fill="#ffae2b"/>';};
  var pumpkin=function(x,r){var y=60-r;return '<ellipse cx="'+x+'" cy="'+y+'" rx="'+r*1.25+'" ry="'+r+'" fill="#d4701f"/><ellipse cx="'+x+'" cy="'+y+'" rx="'+r*.6+'" ry="'+r+'" fill="#ee8a2c"/><rect x="'+(x-1.5)+'" y="'+(y-r-5)+'" width="3" height="6" fill="#4f7a35"/><path d="M'+(x-r*.7)+' '+(y-1)+'l'+r*.3+' -'+r*.4+'l'+r*.3+' '+r*.4+'zM'+(x+r*.1)+' '+(y-1)+'l'+r*.3+' -'+r*.4+'l'+r*.3+' '+r*.4+'zM'+(x-r*.6)+' '+(y+r*.3)+'q'+r*.6+' '+r*.55+' '+r*1.2+' 0z" fill="#ffd45a"/>';};
  var bat=function(x,y,s){return '<path transform="translate('+x+' '+y+') scale('+s+')" d="M0 14Q12 0 27 10Q29 5 31 8L32 4L33 8Q35 5 37 10Q52 0 64 14Q54 11 51 19Q45 13 40 21Q36 17 32 24Q28 17 24 21Q19 13 13 19Q10 11 0 14Z" fill="#9a7cc0"/>';};
  var L,R;
  switch(name){
    case 'xmas':
      L=pine(24,52)+pine(56,34)+'<circle cx="24" cy="8" r="3" fill="#f5c24a"/>';
      R=pine(24,34)+pine(58,50)+'<circle cx="58" cy="10" r="3" fill="#f5c24a"/>';
      return dots(34,'#aebbd6',2,3.5,50)+hill(H,'rgba(140,150,175,.28)')+svg('ft-l',90,62,L)+svg('ft-r',90,62,R);
    case 'winter':
      L='<g fill="#dfe8f6"><circle cx="30" cy="48" r="12"/><circle cx="30" cy="31" r="8.5"/><circle cx="30" cy="18" r="6"/></g><path d="M22 13h16M25 13V5h10v8" stroke="#3a4560" stroke-width="3" fill="none"/><path d="M30 19l9 2-9 2z" fill="#ee8a2c"/>'+pine(66,30);
      R=pine(22,30)+pine(52,46);
      return dots(46,'#aebbd6',1.5,4,56)+hill(H,'rgba(170,195,230,.3)')+svg('ft-l',90,62,L)+svg('ft-r',90,62,R);
    case 'spring':
      L=flower(14,36,'#d9353d')+flower(30,24,'#e98ab0')+flower(46,40,'#d9353d')+flower(64,30,'#c9b8f0')+flower(80,44,'#d9353d');
      R=flower(12,42,'#c9b8f0')+flower(30,30,'#d9353d')+flower(48,44,'#e98ab0')+flower(66,22,'#d9353d')+flower(82,38,'#e98ab0');
      return dots(16,'#e98ab0',2,4,50)+hill(H,'rgba(90,160,100,.32)')+svg('ft-l',90,62,L)+svg('ft-r',90,62,R);
    case 'summer':
      L='<path d="M10 46h60l-10 12H22z" fill="#c9553f"/><path d="M40 8v38" stroke="#b9a27a" stroke-width="2.5"/><path d="M43 10 66 42H43z" fill="#eef1f8"/><path d="M37 16 17 42H37z" fill="#f5c24a"/>';
      R='<circle cx="55" cy="24" r="13" fill="#f5c24a"/><circle cx="55" cy="24" r="21" fill="#f5c24a" opacity=".18"/>';
      return hill('M0 68q25-8 50 0t50 0t50 0t50 0t50 0t50 0t50 0t50 0t50 0t50 0t50 0t50 0t50 0t50 0t50 0t50 0t50 0t50 0t50 0t50 0V84H0Z','rgba(55,145,200,.36)')+svg('ft-l',90,62,L)+svg('ft-r',90,62,R);
    case 'autumn':
      L=leafTree(26,15,'#d9822b')+leafTree(58,10,'#b5482f');
      R=leafTree(30,10,'#c9a227')+leafTree(62,15,'#b5482f');
      var lv='';var lc=['#d9822b','#b5482f','#c9a227'];for(var k=0;k<22;k++)lv+='<i style="left:'+((k*41.3+9)%98)+'%;top:'+((k*29)%66+6)+'px;width:8px;height:5px;border-radius:80% 0;background:'+lc[k%3]+';opacity:.75;transform:rotate('+(k*47%180)+'deg)"></i>';
      return lv+hill(H,'rgba(170,110,50,.3)')+svg('ft-l',90,62,L)+svg('ft-r',90,62,R);
    case 'easter':
      L=egg(22,11)+egg(44,9)+egg(62,7);
      R=candle(24,22)+candle(44,34)+candle(64,16);
      return dots(18,'#c9a86a',1.5,3,48)+hill(H,'rgba(150,135,110,.25)')+svg('ft-l',90,62,L)+svg('ft-r',90,62,R);
    case 'halloween':
      L=pumpkin(28,15)+pumpkin(62,10);
      R=bat(2,4,.7)+bat(48,22,.45)+pumpkin(60,13);
      return dots(20,'#f3dfa4',1,2.5,46)+hill(H,'rgba(130,75,160,.3)')+svg('ft-l',90,62,L)+svg('ft-r',90,62,R);
  }
  return '';
}
function _decoMode(){
  try{ return localStorage.getItem('ggwall_deco_v2') || 'auto'; }catch(e){ return 'auto'; }
}
function _isXmas(){
  var t = (location.search.match(/[?&]deco=([a-z]+)/)||[])[1];
  if(t) return t === 'xmas';
  var m = _decoMode();
  if(m === 'xmas') return true;
  if(m !== 'auto') return false;
  var d = new Date();
  return d.getMonth() === 11 || (d.getMonth() === 0 && d.getDate() <= 6);
}
function _seasonName(){
  var test=(location.search.match(/[?&]deco=([a-z]+)/)||[])[1];
  if(test) return test;
  var mode=_decoMode();
  if(/^(winter|spring|summer|autumn|easter|halloween)$/.test(mode)) return mode;
  if(mode!=='auto') return null;
  var n=new Date(), day=new Date(n.getFullYear(),n.getMonth(),n.getDate()), y=day.getFullYear();
  // Ορθόδοξο Πάσχα (Meeus), γρηγοριανή ημερομηνία
  var d=(19*(y%19)+15)%30, e=(2*(y%4)+4*(y%7)-d+34)%7, m=d+e+114;
  var diff=Math.round((day-new Date(y,Math.floor(m/31)-1,(m%31)+14))/86400000);
  if(diff>=-6 && diff<=1) return 'easter';
  var md=(day.getMonth()+1)*100+day.getDate();
  if(md>=1201 || md<=106) return 'xmas';
  if(md>=1025 && md<=1031) return 'halloween';
  if(md<320) return 'winter';
  if(md<621) return 'spring';
  if(md<922) return 'summer';
  return 'autumn';
}
if(DEMO) _FOOT_MSG={xmas:'Happy holidays 🎄',winter:'Enjoy the winter ⛄',spring:'Happy spring 🌸',summer:'Enjoy the summer ⛵',autumn:'Happy autumn 🍂',easter:'Happy Easter 🥚',halloween:'Happy Halloween 🎃'};
var st=document.createElement('style'); st.textContent="\n#gg-foot{margin:24px 0 0;flex-shrink:0;position:relative;height:84px;border:1px solid var(--border,var(--hair));border-radius:14px;overflow:hidden;font:500 11px \"JetBrains Mono\",monospace;color:var(--muted);}\n#gg-foot svg{position:absolute;pointer-events:none;}\n#gg-foot .ft-bg{left:0;bottom:0;width:100%;height:100%;}\n#gg-foot .ft-l{left:22px;bottom:4px;}\n#gg-foot .ft-r{right:22px;bottom:4px;}\n#gg-foot i{position:absolute;border-radius:50%;pointer-events:none;}\n#gg-foot .ft-txt{position:relative;height:66px;display:flex;flex-direction:column;justify-content:center;align-items:center;gap:7px;text-align:center;padding:0 8px;}\n#gg-foot .ft-row{display:flex;align-items:center;justify-content:center;gap:10px;flex-wrap:wrap;}\n#gg-foot .ft-logo{width:18px;height:18px;border-radius:50%;border:1.5px solid var(--gold);display:inline-flex;align-items:center;justify-content:center;}\n#gg-foot .ft-logo b{width:6px;height:6px;border-radius:50%;background:var(--gold);}\n#gg-foot .ft-name{font-weight:700;letter-spacing:3px;font-size:12px;color:var(--gold);}\n#gg-foot .ft-msg{color:var(--text);opacity:.85;}\n#gg-foot.plain{height:auto;}\n#gg-foot.plain .ft-txt{height:58px;}\n@media (max-width:767px){#gg-foot .ft-l{left:4px;opacity:.6;}#gg-foot .ft-r{right:4px;opacity:.6;}#gg-foot{font-size:10px;}}\n";
/* το footer κλείνει τη σελίδα: μπαίνει στο τέλος του body, από άκρη σε άκρη, και πάντα στο κάτω μέρος */
var LAYOUT='#gg-foot{border:0!important;border-radius:0!important;height:120px;background:linear-gradient(180deg,transparent,rgba(140,150,175,.10));} #gg-foot .ft-txt{height:80px;} #gg-foot .ft-l,#gg-foot .ft-r{bottom:9px;} #gg-foot.plain{height:auto;} #gg-foot.plain .ft-txt{height:64px;} #gg-foot{width:auto;flex-shrink:0;} html body #app,html body .app,html body .shell{min-height:0!important;} html body .app{padding-bottom:16px!important;} @media (min-width:1500px){html body main>*{max-width:1900px!important;}html body .shell{max-width:1700px!important;}html body .app{max-width:1800px!important;}}';
var lastMt=24;
function fit(){
  var f=document.getElementById('gg-foot'); if(!f) return;
  var side=document.querySelector('#sidebar'), left=0;
  if(side){var r=side.getBoundingClientRect(); if(r.width&&r.left<=0&&r.right<innerWidth/2) left=r.right;}
  /* κενό κάτω από το footer μόνο όσο χρειάζεται για το κάτω μενού του κινητού */
  var embedded=document.documentElement.classList.contains('gg-embed');
  if(embedded&&innerWidth<768) document.body.style.removeProperty('padding-bottom');
  else{
    var nav=document.querySelector('#bottom-nav, .bottom-nav');
    var h=(nav&&!embedded&&getComputedStyle(nav).display!=='none')?nav.offsetHeight:0;
    document.body.style.setProperty('padding-bottom',h+'px','important');
  }
  var top=f.getBoundingClientRect().top+window.scrollY-lastMt;
  var pad=parseFloat(getComputedStyle(document.body).paddingBottom)||0;
  lastMt=Math.max(24,Math.floor(window.innerHeight-top-f.offsetHeight-pad));
  f.style.margin=lastMt+'px 0 0 '+left+'px';
}
function apply(){
  if(!st.parentNode){st.textContent+=LAYOUT;document.head.appendChild(st);}
  var f=document.getElementById('gg-foot');
  if(!f){
    f=document.createElement('footer');f.id='gg-foot';document.body.appendChild(f);
    window.addEventListener('resize',fit);
    if(window.ResizeObserver){
      var ro=new ResizeObserver(function(){requestAnimationFrame(fit);}); ro.observe(document.body);
      [].forEach.call(document.body.children,function(el){ if(el!==f&&!/^(SCRIPT|STYLE)$/.test(el.tagName)) ro.observe(el); });
    }
  }
  var name=_isXmas()?'xmas':_seasonName();
  var msg=name&&_FOOT_MSG[name];
  f.className=msg?'ft-'+name:'plain';
  f.innerHTML=(msg?'<div aria-hidden="true">'+_footArt(name)+'</div>':'')
    +'<div class="ft-txt"><div class="ft-row"><span class="ft-logo"><b></b></span><span class="ft-name">GGWALL</span><span>v3.0</span>'+(msg?'<span>·</span><span class="ft-msg">'+msg+'</span>':'')+'</div>'
    +'<div class="ft-row"><span>'+(DEMO?'Demo data':'Τιμές: CoinGecko')+'</span><span>·</span><span>© '+new Date().getFullYear()+'</span></div></div>';
  fit();
}
window.addEventListener('storage',function(e){if(e.key==='ggwall_deco_v2')apply();});
if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',apply); else apply();
})();
