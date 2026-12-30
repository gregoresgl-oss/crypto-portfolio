/* GGWALL: εποχιακό footer για History, News, Watchtower (ίδιο με του Portfolio) */
(function(){
var me=document.currentScript, DEMO=!!(me&&me.getAttribute('data-demo')!==null);
var _FOOT_MSG={xmas:'Καλές γιορτές',winter:'Καλό χειμώνα',spring:'Καλή άνοιξη',summer:'Καλό καλοκαίρι',autumn:'Καλό φθινόπωρο',easter:'Καλό Πάσχα',halloween:'Happy Halloween'};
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
      var fx=function(x){return '<g transform="translate('+x+' 1) scale(.272)">'+"<rect x=\"44\" y=\"198\" width=\"15\" height=\"18\" rx=\"2\" fill=\"#5b3d1f\"/><path d=\"M52 151Q67 184 96 202Q89 193 81 202Q74 193 67 202Q59 193 52 202Q45 193 37 202Q30 193 23 202Q15 193 8 202Q37 184 52 151Z\" fill=\"#256a43\"/><path d=\"M52 151Q61 170 71 182Q56 173 50 182Q42 166 52 151\" fill=\"#eef4fb\" opacity=\".85\"/><path d=\"M52 129Q65 160 88 177Q82 168 76 177Q70 168 64 177Q58 168 52 177Q46 168 40 177Q34 168 28 177Q22 168 16 177Q39 160 52 129Z\" fill=\"#2d7a4d\"/><path d=\"M52 129Q59 147 67 158Q56 149 50 158Q44 143 52 129\" fill=\"#eef4fb\" opacity=\".85\"/><path d=\"M52 106Q62 136 80 152Q75 143 71 152Q66 143 61 152Q57 143 52 152Q47 143 43 152Q38 143 33 152Q29 143 24 152Q42 136 52 106Z\" fill=\"#358a58\"/><path d=\"M52 106Q58 124 64 134Q55 125 51 134Q46 120 52 106\" fill=\"#eef4fb\" opacity=\".85\"/><path d=\"M52 84Q59 112 72 126Q68 117 65 126Q62 117 59 126Q55 117 52 126Q49 117 45 126Q42 117 39 126Q35 117 32 126Q45 112 52 84Z\" fill=\"#3f9a63\"/><path d=\"M52 84Q56 100 60 109Q54 102 51 109Q48 97 52 84\" fill=\"#eef4fb\" opacity=\".85\"/><path class=\"tw t1\" d=\"M52 73l3 6.5 7 .8-5.200 4.800 1.400 7-6.200-3.500-6.200 3.500 1.400-7-5.200-4.800 7-.8z\" fill=\"#ffd36b\"/><rect x=\"204\" y=\"202\" width=\"14\" height=\"18\" rx=\"2\" fill=\"#5b3d1f\"/><path d=\"M212 161Q226 190 252 206Q246 197 239 206Q232 197 225 206Q219 197 212 206Q205 197 199 206Q192 197 185 206Q178 197 172 206Q198 190 212 161Z\" fill=\"#256a43\"/><path d=\"M212 161Q220 178 229 188Q216 180 210 188Q203 175 212 161\" fill=\"#eef4fb\" opacity=\".85\"/><path d=\"M212 142Q223 169 245 184Q239 175 234 184Q228 175 223 184Q217 175 212 184Q207 175 201 184Q196 175 190 184Q185 175 179 184Q201 169 212 142Z\" fill=\"#2d7a4d\"/><path d=\"M212 142Q219 158 226 167Q215 159 210 167Q205 154 212 142\" fill=\"#eef4fb\" opacity=\".85\"/><path d=\"M212 122Q221 148 237 162Q233 153 229 162Q225 153 220 162Q216 153 212 162Q208 153 204 162Q199 153 195 162Q191 153 187 162Q203 148 212 122Z\" fill=\"#358a58\"/><path d=\"M212 122Q217 137 223 146Q215 138 211 146Q206 134 212 122\" fill=\"#eef4fb\" opacity=\".85\"/><path d=\"M212 102Q218 126 230 139Q227 130 224 139Q221 130 218 139Q215 130 212 139Q209 130 206 139Q203 130 200 139Q197 130 194 139Q206 126 212 102Z\" fill=\"#3f9a63\"/><path d=\"M212 102Q216 116 220 124Q214 118 211 124Q208 113 212 102\" fill=\"#eef4fb\" opacity=\".85\"/><path class=\"tw t1\" d=\"M212 91l3 6.5 7 .8-5.200 4.800 1.400 7-6.200-3.500-6.200 3.500 1.400-7-5.200-4.800 7-.8z\" fill=\"#ffd36b\"/><rect x=\"118\" y=\"200\" width=\"23\" height=\"18\" rx=\"2\" fill=\"#5b3d1f\"/><path d=\"M130 125Q153 176 194 204Q184 195 173 204Q162 195 151 204Q141 195 130 204Q119 195 109 204Q98 195 87 204Q76 195 66 204Q107 176 130 125Z\" fill=\"#256a43\"/><path d=\"M130 125Q143 155 157 172Q136 158 127 172Q116 149 130 125\" fill=\"#eef4fb\" opacity=\".85\"/><circle class=\"tw t0\" cx=\"91\" cy=\"190\" r=\"2.6\" fill=\"#ff6b78\"/><circle class=\"tw t1\" cx=\"120\" cy=\"187\" r=\"2.6\" fill=\"#6fb1ff\"/><circle class=\"tw t2\" cx=\"149\" cy=\"188\" r=\"2.6\" fill=\"#ffd36b\"/><circle class=\"tw t0\" cx=\"174\" cy=\"191\" r=\"2.6\" fill=\"#4ce0ad\"/><path d=\"M130 90Q148 138 182 165Q174 156 165 165Q156 156 147 165Q139 156 130 165Q121 156 113 165Q104 156 95 165Q86 156 78 165Q112 138 130 90Z\" fill=\"#2d7a4d\"/><path d=\"M130 90Q140 118 152 135Q135 121 127 135Q118 112 130 90\" fill=\"#eef4fb\" opacity=\".85\"/><circle class=\"tw t2\" cx=\"99\" cy=\"151\" r=\"2.6\" fill=\"#4ce0ad\"/><circle class=\"tw t0\" cx=\"122\" cy=\"148\" r=\"2.6\" fill=\"#ffd36b\"/><circle class=\"tw t1\" cx=\"146\" cy=\"149\" r=\"2.6\" fill=\"#ff6b78\"/><circle class=\"tw t2\" cx=\"166\" cy=\"151\" r=\"2.6\" fill=\"#6fb1ff\"/><path d=\"M130 55Q144 101 171 125Q164 116 157 125Q150 116 144 125Q137 116 130 125Q123 116 116 125Q110 116 103 125Q96 116 89 125Q116 101 130 55Z\" fill=\"#358a58\"/><path d=\"M130 55Q138 82 147 97Q134 85 128 97Q121 76 130 55\" fill=\"#eef4fb\" opacity=\".85\"/><circle class=\"tw t1\" cx=\"106\" cy=\"112\" r=\"2.6\" fill=\"#6fb1ff\"/><circle class=\"tw t2\" cx=\"124\" cy=\"108\" r=\"2.6\" fill=\"#ffd36b\"/><circle class=\"tw t0\" cx=\"142\" cy=\"110\" r=\"2.6\" fill=\"#4ce0ad\"/><circle class=\"tw t1\" cx=\"158\" cy=\"112\" r=\"2.6\" fill=\"#ffd36b\"/><path d=\"M130 20Q140 63 159 86Q154 77 149 86Q144 77 140 86Q135 77 130 86Q125 77 120 86Q116 77 111 86Q106 77 101 86Q120 63 130 20Z\" fill=\"#3f9a63\"/><path d=\"M130 20Q136 45 142 60Q133 48 129 60Q124 40 130 20\" fill=\"#eef4fb\" opacity=\".85\"/><circle class=\"tw t0\" cx=\"113\" cy=\"72\" r=\"2.6\" fill=\"#ffd36b\"/><circle class=\"tw t1\" cx=\"126\" cy=\"69\" r=\"2.6\" fill=\"#ff6b78\"/><circle class=\"tw t2\" cx=\"139\" cy=\"70\" r=\"2.6\" fill=\"#6fb1ff\"/><circle class=\"tw t0\" cx=\"150\" cy=\"73\" r=\"2.6\" fill=\"#ffd36b\"/><path class=\"tw t1\" d=\"M130 9l3 6.5 7 .8-5.200 4.800 1.400 7-6.200-3.500-6.200 3.500 1.400-7-5.200-4.800 7-.8z\" fill=\"#ffd36b\"/>"+'</g>';};
      L=fx(2); R=fx(19);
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
if(DEMO) _FOOT_MSG={xmas:'Happy holidays',winter:'Enjoy the winter',spring:'Happy spring',summer:'Enjoy the summer',autumn:'Happy autumn',easter:'Happy Easter',halloween:'Happy Halloween'};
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
      /* αμέσως, πριν ζωγραφιστεί η οθόνη: με καθυστέρηση ενός καρέ το footer φαινόταν να τρεμοπαίζει όταν μίκραινε η σελίδα.
         Παρακολουθούμε τα παιδιά του body, όχι το body, γιατί το ύψος του το αλλάζει το ίδιο το fit(). */
      var ro=new ResizeObserver(function(){fit();});
      var watch=function(el){ if(el.nodeType===1&&el!==f&&!/^(SCRIPT|STYLE)$/.test(el.tagName)) ro.observe(el); };
      [].forEach.call(document.body.children,watch);
      if(window.MutationObserver) new MutationObserver(function(list){list.forEach(function(m){[].forEach.call(m.addedNodes,watch);});}).observe(document.body,{childList:true});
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
