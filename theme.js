/* 推しボンの 取りだしを ここに ひとつだけ おく(bmOshi.all=選んだ全員 / first=いちばん上 / chosen=選んであるか) */
(function(){if(window.bmOshi)return;var OK=["oko","niko","hyoe","mogu","nemu","tere","niji"];
function ls(k){try{return localStorage.getItem(k)}catch(e){return null}}
function all(){var a=[];try{a=JSON.parse(ls("bm-oshis")||"[]")||[]}catch(e){}if(!a.length){var v=ls("bm-oshi")||ls("bp-favorite-bon");if(v)a=[v]}return a.filter(function(x){return OK.indexOf(x)>=0})}
window.bmOshi={ids:OK,all:all,first:function(d){var a=all();return a.length?a[0]:(d===undefined?"":d)},chosen:function(){return all().length>0}}})();
window.bmIco=window.bmIco||function(n){var P={"link":"M10 14c-1.5-1.6-1.2-3.6.2-5l3-3c1.4-1.4 3.6-1.4 4.8 0 1.3 1.3 1.2 3.4-.1 4.7l-1.4 1.4M14 10c1.5 1.6 1.2 3.6-.2 5l-3 3c-1.4 1.4-3.6 1.4-4.8 0-1.3-1.3-1.2-3.4.1-4.7l1.4-1.4","gear":"M12 9a3 3 0 1 0 .1 0zM12 3v2.5M12 18.5V21M3 12h2.5M18.5 12H21M5.6 5.7l1.8 1.8M16.6 16.6l1.8 1.8M18.4 5.6l-1.8 1.8M7.4 16.6l-1.8 1.8","run":"M15.5 4.6a1.6 1.6 0 1 0 .1 0zM13 8.5l-3 2.5 2.5 2.5-1 5M10 11l-3.5.5M13 8.5l3 3 3 .5M12.5 13.5l3 2.5.5 3.5","hall":"M3 10l9-6 9 6M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 20h18","rainbow":"M3.5 18a8.5 8.5 0 0 1 17 0M7 18a5 5 0 0 1 10 0M10.3 18a1.7 1.7 0 0 1 3.4 0","book":"M12 6c-2-1.5-5-2-8-1.5v13c3-.5 6 0 8 1.5 2-1.5 5-2 8-1.5v-13c-3-.5-6 0-8 1.5zM12 6v13","game":"M6 8h12c2 0 3 2 3.2 5l.5 4c.1 1.5-1.5 2.2-2.6 1l-2.4-2.8H7.3L4.9 18c-1.1 1.2-2.7.5-2.6-1l.5-4C3 10 4 8 6 8zM8 11v3M6.5 12.5h3M15.5 11.5h.1M17.5 13.5h.1","palette":"M12 3.5c-5 0-8.5 3.4-8.5 7.8 0 4.100 3.300 6.200 6 5.700 2-.4 2.200 1.500 1.200 2.700-.7 1 .4 1.800 1.600 1.800 4.600 0 8.200-3.300 8.200-8 0-5-3.600-10-8.500-10zM7.500 11h.1M10 7.500h.1M14.500 7.500h.1M17 11h.1","shelf":"M4.5 5h4v15h-4zM9.5 8h4v12h-4zM14.5 6.5l3.800-1.200 3 14.500-3.800 1z","ticket":"M3.5 8.500h17v2.500a1.500 1.500 0 0 0 0 3v2.500h-17V14a1.500 1.500 0 0 0 0-3zM14 8.500v8","phones":"M4 15v-3a8 8 0 0 1 16 0v3M4 14h3v6H5a1 1 0 0 1-1-1zM20 14h-3v6h2a1 1 0 0 0 1-1z","mega":"M4 10v4l3 .5 9 4.500V5l-9 4.500zM7 14.500l1 5h2.500l-1-4.500M19 9.500v5","map":"M3.500 6l5.500-2 6 2 5.500-2v14l-5.500 2-6-2-5.500 2zM9 4v14M15 6v14","check":"M4.500 12.500l5 5 10-11","search":"M10.500 4a6.500 6.500 0 1 0 .1 0zM15.500 15.500L20 20"};return P[n]?'<svg class="bmi" viewBox="0 0 24 24" width="1.15em" height="1.15em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="vertical-align:-.22em"><path d="'+P[n]+'"/></svg>':""};
/* いろ(ダークモード) と オフライン対応。設定はこの端末だけに保存 */
window.bmSet=window.bmSet||{items:[],add:function(f,o){this.items.push({f:f,o:o||9});this.items.sort(function(a,b){return a.o-b.o});if(this.draw)this.draw()}};
(function(){
var K="bm-theme",root=document.documentElement,mode="auto";
try{mode="light";localStorage.removeItem(K);localStorage.removeItem("bm-oyasumi");if(0){mode=localStorage.getItem(K)||"auto";var ol=localStorage.getItem("bm-oyasumi");if(ol==="on"||ol==="night"){mode=ol==="on"?"oya":"night";localStorage.setItem(K,mode)}if(ol)localStorage.removeItem("bm-oyasumi")}}catch(e){}
var mq=window.matchMedia?matchMedia("(prefers-color-scheme: dark)"):null;
var st=document.createElement("style");st.id="bmtheme";
st.textContent='button[data-bmsb]{display:none!important}'+'#bmcopylink button,#bmcopylink a{white-space:nowrap}@media(max-width:430px){#bmcopylink{gap:4px!important;padding-left:8px!important;padding-right:8px!important}#bmcopylink button:not(#bmgear){padding:0 8px!important;font-size:12px!important;white-space:nowrap}#bmcopylink>*{flex-shrink:1;min-width:0}#bmcopylink #bmgear,#bmcopylink>a{min-width:40px!important;min-height:40px!important;width:40px;flex:0 0 40px}}'+'html[data-bm-theme="dark"]{--bg:#1E1A13;--card:#2A251B;--ink:#F3E8D2;--mute:#CBBBA0;--ochre-soft:#3A3322;--khaki:#B3C070;--leaf:#9BAD52;--teal:#B3C070;--ochre:#D9A862;--vermilion:#CF5F77;--magenta:#E07C95;color-scheme:dark}'+
'html[data-bm-theme="dark"] body{background-image:none}'+'html[data-bm-oyasumi]{--bg:#14110C;--card:#1F1B14;--mute:#B5A68C}'+'html[data-bm-oyasumi] img{filter:brightness(.82)}'+
'html[data-bm-theme="dark"] #bma11yui,html[data-bm-theme="dark"] #bmthemeui{background:#2A251B!important;color:#F3E8D2!important;border-color:#B3C070!important}'+
'html[data-bm-theme="dark"] #bma11yui button,html[data-bm-theme="dark"] #bmthemeui button{background:#1E1A13!important;color:#B3C070!important;border-color:#B3C070!important}'+
'html[data-bm-theme="dark"] #bma11yui button[aria-pressed="true"],html[data-bm-theme="dark"] #bmthemeui button[aria-pressed="true"]{background:#B3C070!important;color:#1E1A13!important}'+
'html[data-bm-theme="dark"] img{filter:brightness(.92)}'+
'html[data-bm-theme="dark"] .tdbubble,html[data-bm-theme="dark"] .bm-ann,html[data-bm-theme="dark"] .bm-ticket,html[data-bm-theme="dark"] .bm-toc{background:#2A251B!important;color:#F3E8D2!important}'+
'html[data-bm-theme="dark"] .bm-toc a{color:#F3E8D2!important}html[data-bm-theme="dark"] .bm-toc b{color:#E8A0B0!important}'+'html[data-bm-theme="dark"] .bm-ticket .tk-h,html[data-bm-theme="dark"] .bm-ticket .tk-h *,html[data-bm-theme="dark"] .bm-ticket summary{color:#E8A0B0!important}html[data-bm-theme="dark"] .bm-ticket .tk-n,html[data-bm-theme="dark"] .bm-ticket p{color:#F3E8D2!important}html[data-bm-theme="dark"] .bm-ticket .tk-s{color:#CBBBA0!important}'+'html[data-bm-theme="dark"] article.sheet>h3[style*="color:#"]{color:color-mix(in srgb,var(--c,#B3C070) 40%,#fff)!important}'+'html[data-bm-theme="dark"] .jbc .s{color:#2E241C!important}'+'html[data-bm-theme="dark"] .bm-fp{background:#1E1A13!important}html[data-bm-theme="dark"] .bm-fp .rm{background:#2A251B!important;box-shadow:none!important}html[data-bm-theme="dark"] .bm-fp .rm.now{background:#3A2128!important}html[data-bm-theme="dark"] .bm-fp .fp-t,html[data-bm-theme="dark"] .bm-fp .fp-z,html[data-bm-theme="dark"] .bm-fp .rm p,html[data-bm-theme="dark"] .bm-fp .rm li span{color:#CBBBA0!important}html[data-bm-theme="dark"] .bm-fp .rm h4,html[data-bm-theme="dark"] .bm-fp .rm li a{color:#F3E8D2!important}html[data-bm-theme="dark"] .bm-fp .rm li b,html[data-bm-theme="dark"] .bm-fp .rm li.cur a{color:#E8A0B0!important}html[data-bm-theme="dark"] .bm-fp .rm .st{background:#3A4220!important;color:#D6E39A!important}html[data-bm-theme="dark"] .bm-fp .rm .st.no{background:#3A3328!important;color:#B8A98E!important}html[data-bm-theme="dark"] .bm-fp .rm .st.here{background:#B4485C!important;color:#fff!important}'+'html[data-bm-theme="dark"] .bm-route b,html[data-bm-theme="dark"] .bm-ex .eh,html[data-bm-theme="dark"] .bm-ex .cd .d{color:#CBBBA0!important}html[data-bm-theme="dark"] .bm-route a,html[data-bm-theme="dark"] .bm-ex .cd .t{color:#F3E8D2!important}html[data-bm-theme="dark"] .bm-ex .cd .n{color:#E8A0B0!important}html[data-bm-theme="dark"] .bm-ex a.cd{background:#2A251B!important;box-shadow:none!important}html[data-bm-theme="dark"] .jbc .n{color:inherit}'+'html[data-bm-theme="dark"] #bmcopylink{background:linear-gradient(180deg,#1E1A13 78%,rgba(30,26,19,0))!important}'+'html[data-bm-theme="dark"] #topTabs a{color:#F3E8D2!important}html[data-bm-theme="dark"] #topTabs a[aria-current="page"]{color:#E8A0B0!important}';
(document.head||root).appendChild(st);
function night(){var h=new Date().getHours();return h>=21||h<5}
function oyaOn(){return false}
function dark(){return false}

function bmPc(c){var m=String(c).match(/[\d.]+/g)||[0,0,0,0];var x=m.map(Number);if(String(c).indexOf("color(")===0){x=[x[0]*255,x[1]*255,x[2]*255,x.length>3?x[3]:1]}else if(x.length===3)x.push(1);return x}
function bmLm(r,g,b){return [r,g,b].reduce(function(s,v,i){v/=255;v=v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4);return s+v*[.2126,.7152,.0722][i]},0)}
var bmT=0;
function bmfxRun(){
var q=document.querySelectorAll("[data-bmfx]");
for(var i=0;i<q.length;i++){var e=q[i],o=e.getAttribute("data-bmfx").split("|");if(o[0])e.style.setProperty("color",o[0],o[1]||"");else e.style.removeProperty("color");e.removeAttribute("data-bmfx")}
if(!dark()||!document.body)return;
var all=document.body.getElementsByTagName("*"),cache=new Map(),lim=Math.min(all.length,9000);
function bgOf(el){if(cache.has(el))return cache.get(el);var L=[],e=el,res;
while(e&&e.nodeType===1){var cs=getComputedStyle(e);if(cs.backgroundImage&&cs.backgroundImage!=="none"){res=null;break}var c=bmPc(cs.backgroundColor);if(c[3]>0){L.push(c);if(c[3]>=1)break}e=e.parentElement}
if(res===undefined){var r=30,g=26,b=19;if(L.length&&L[L.length-1][3]>=1){var s=L.pop();r=s[0];g=s[1];b=s[2]}
while(L.length){var k=L.pop(),al=k[3];r=k[0]*al+r*(1-al);g=k[1]*al+g*(1-al);b=k[2]*al+b*(1-al)}res=[r,g,b]}
cache.set(el,res);return res}
for(var n=0;n<lim;n++){var el=all[n];if(!(el instanceof HTMLElement))continue;var tg=el.tagName;if(tg==="SCRIPT"||tg==="STYLE"||tg==="NOSCRIPT")continue;
var has=false;for(var j=0;j<el.childNodes.length;j++){var cn=el.childNodes[j];if(cn.nodeType===3&&cn.nodeValue.trim()){has=true;break}}
if(!has)continue;var cs2=getComputedStyle(el);if(cs2.visibility==="hidden"||cs2.display==="none")continue;
var bg=bgOf(el);if(!bg)continue;var f=bmPc(cs2.color),a=f[3];
var fr=f[0]*a+bg[0]*(1-a),fg=f[1]*a+bg[1]*(1-a),fb=f[2]*a+bg[2]*(1-a);
var l1=bmLm(fr,fg,fb),l2=bmLm(bg[0],bg[1],bg[2]),cr=(Math.max(l1,l2)+.05)/(Math.min(l1,l2)+.05);
if(cr>=3)continue;
var nc=l2>.35?"#2E241C":"#F3E8D2",nl=l2>.35?bmLm(46,36,28):bmLm(243,232,210),cr2=(Math.max(nl,l2)+.05)/(Math.min(nl,l2)+.05);
if(cr2<=cr)continue;
el.setAttribute("data-bmfx",el.style.getPropertyValue("color")+"|"+el.style.getPropertyPriority("color"));el.style.setProperty("color",nc,"important")}}
function bmfxSched(){clearTimeout(bmT);bmT=setTimeout(function(){try{bmfxRun()}catch(e){}},120)}
document.addEventListener("toggle",bmfxSched,true);
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",bmfxSched);else bmfxSched();
window.addEventListener("load",function(){bmfxSched();setTimeout(bmfxSched,1500)});
try{new MutationObserver(bmfxSched).observe(document.documentElement,{childList:true,subtree:true,characterData:true})}catch(e){}
function ap(){if(oyaOn())root.setAttribute("data-bm-oyasumi","1");else root.removeAttribute("data-bm-oyasumi");
if(dark())root.setAttribute("data-bm-theme","dark");else root.removeAttribute("data-bm-theme");
var m=document.querySelector('meta[name="theme-color"]');if(m)m.setAttribute("content",dark()?"#1E1A13":"#55602A");bmfxSched()}
ap();if(mq&&mq.addEventListener)mq.addEventListener("change",ap);
function ui(){return;bmSet.add(function(d){
function draw(){d.textContent="";var l=document.createElement("div");l.textContent="いろ(あかるさ)";l.className="lb";d.appendChild(l);
[["auto","じどう"],["light","ライト"],["dark","ダーク"],["oya","おやすみ"],["night","よるだけ おやすみ"]].forEach(function(p){var on=mode===p[0];var b=document.createElement("button");b.type="button";b.className="sb";b.textContent=p[1];b.setAttribute("aria-pressed",on?"true":"false");
b.onclick=function(){mode=p[0];try{localStorage.setItem(K,mode)}catch(e){}ap();draw();if(oyaOn())toast("おやすみなさい。ゆっくり やすんでくれ。")};d.appendChild(b)});
var h=document.createElement("div");h.style.cssText="font-size:12px;opacity:.8";h.textContent="「おやすみ」は いちばん くらい 画面。「よるだけ おやすみ」は、夜9時〜朝5時に じどうで おやすみに なるよ。";d.appendChild(h)}
draw()},3)}
function toast(t){var o=document.getElementById("bmoya");if(o)o.remove();o=document.createElement("div");o.id="bmoya";o.setAttribute("role","status");o.textContent=t;
o.style.cssText="position:fixed;left:50%;bottom:max(24px,env(safe-area-inset-bottom));transform:translateX(-50%);max-width:88vw;z-index:10001;padding:10px 18px;border-radius:999px;border:2px solid var(--ink,#2E241C);background:var(--card,#FFF8EA);color:var(--ink,#2E241C);font:700 15px/1.6 sans-serif;box-shadow:0 4px 14px rgba(0,0,0,.35);text-align:center";
document.body.appendChild(o);setTimeout(function(){if(o.parentNode)o.remove()},4200)}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",function(){setTimeout(ui,0)});else setTimeout(ui,0);
/* オフライン: 見たページを端末に覚えておく */
/* v3535: museum/sw.js は別用途のキャッシュ worker なので、博物館全体への登録を停止する。
   以前の登録が残っている端末では、その worker だけを解除して新しい URL で読み直す。 */
(function(){
 try{
  if(!("serviceWorker" in navigator)||(location.pathname.indexOf("/museum/")!==0&&location.pathname!=="/museum")||location.search.indexOf("_bm_swfix=3535")>=0)return;
  navigator.serviceWorker.getRegistrations().then(function(regs){
   var stale=regs.filter(function(reg){
    return [reg.active,reg.waiting,reg.installing].some(function(worker){
     if(!worker||!worker.scriptURL)return false;
     try{var u=new URL(worker.scriptURL);return u.origin===location.origin&&u.pathname==="/museum/sw.js"}catch(e){return false}
    });
   });
   if(!stale.length)return;
   Promise.all(stale.map(function(reg){return reg.unregister()})).then(function(done){
    if(!done.some(Boolean))return;
    var next=new URL(location.href);
    next.searchParams.set("_bm_swfix","3535");
    next.searchParams.set("_bm_sw_ts",String(Date.now()));
    location.replace(next.href);
   }).catch(function(){});
  }).catch(function(){});
 }catch(e){}
})();
})();

/* 全ページの上部に「リンクをコピー」。今のページの アドレスを コピーする */
(function(){
function init(){
if(document.getElementById("bmcopylink"))return;
var row=document.createElement("div");row.id="bmcopylink";
row.style.cssText="display:flex;justify-content:flex-end;align-items:center;gap:8px;padding:max(6px,env(safe-area-inset-top)) max(12px,env(safe-area-inset-right)) 6px 12px;font-family:inherit;position:fixed;top:0;left:0;right:0;box-sizing:border-box;z-index:9990;background:linear-gradient(180deg,var(--bg,#F1E4CC) 78%,rgba(241,228,204,0))";
var b=document.createElement("button");b.type="button";b.innerHTML=bmIco("link")+" リンクをコピー";
b.setAttribute("aria-label","このページのリンクをコピー");
b.style.cssText="min-height:44px;padding:0 14px;border-radius:999px;border:2px solid var(--ink,#2E241C);background:var(--card,#FFF8EA);color:var(--ink,#2E241C);font:700 14px/1 sans-serif;cursor:pointer;box-shadow:0 2px 0 rgba(46,36,28,.25)";
var msg=document.createElement("span");msg.setAttribute("role","status");msg.style.cssText="font-size:13px;color:var(--ink,#2E241C)";
function url(){var u=location.href.replace(/([?&])btn=1(&|$)/,function(m,a,c){return c?a:""}).replace(/[?&]$/,"");return u}
function done(ok){msg.textContent=ok?"コピーしたよ！":"コピーできなかったぞ";b.innerHTML=ok?bmIco("check")+" コピーしたよ":bmIco("link")+" リンクをコピー";setTimeout(function(){msg.textContent="";b.innerHTML=bmIco("link")+" リンクをコピー"},2200)}
function fallback(t){try{var ta=document.createElement("textarea");ta.value=t;ta.setAttribute("readonly","");ta.style.cssText="position:fixed;left:-9999px;top:0;opacity:0";document.body.appendChild(ta);ta.select();ta.setSelectionRange(0,t.length);var ok=document.execCommand("copy");document.body.removeChild(ta);done(ok)}catch(e){done(false)}}
b.addEventListener("click",function(){var t=url();if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(t).then(function(){done(true)},function(){fallback(t)})}else fallback(t)});
var gb=document.createElement("button");gb.type="button";gb.id="bmgear";gb.innerHTML=bmIco("gear")+" 設定";gb.setAttribute("aria-label","設定をひらく。BGM・見やすさ・テーマ色");gb.setAttribute("title","設定をひらく");gb.setAttribute("aria-expanded","false");
gb.style.cssText="min-width:88px;min-height:44px;padding:0 12px;border-radius:999px;border:2px solid var(--ink,#2E241C);background:var(--card,#FFF8EA);color:var(--ink,#2E241C);font:700 15px/1 sans-serif;cursor:pointer;box-shadow:0 2px 0 rgba(46,36,28,.25);display:inline-flex;align-items:center;justify-content:center;gap:5px;white-space:nowrap";
var pn=document.createElement("div");pn.id="bmsetpanel";pn.hidden=true;pn.setAttribute("role","dialog");pn.setAttribute("aria-label","せってい");
var ps=document.createElement("style");ps.textContent="#bmsetpanel{position:fixed;top:56px;right:max(12px,env(safe-area-inset-right));width:min(92vw,340px);max-height:calc(100vh - 72px);overflow:auto;z-index:10000;padding:10px 14px 12px;border:2px solid var(--ink,#2E241C);border-radius:14px;background:var(--card,#FFF8EA);color:var(--ink,#2E241C);box-shadow:0 6px 18px rgba(0,0,0,.3);font:14px/1.8 sans-serif}#bmsetpanel[hidden]{display:none}#bmsetpanel .hd2{display:flex;justify-content:space-between;align-items:center;font-weight:700;font-size:16px}#bmsetpanel .x{min-width:44px;min-height:44px;border:0;background:none;color:inherit;font-size:20px;cursor:pointer}#bmsetpanel .sec{padding:8px 0;border-top:1.5px dashed var(--khaki,#5E7A1E)}#bmsetpanel .lb{font-weight:700;margin-bottom:2px}#bmsetpanel button.sb{font:inherit;font-size:14px;min-height:40px;padding:0 14px;margin:2px;border-radius:999px;border:2px solid var(--khaki,#5E7A1E);background:var(--card,#fff);color:var(--khaki,#5E7A1E);font-weight:700;cursor:pointer}#bmsetpanel button.sb[aria-pressed=true]{background:var(--khaki,#5E7A1E);color:var(--card,#fff)}#bmsetpanel details.grp{border-top:1.5px dashed var(--khaki,#5E7A1E)}#bmsetpanel details.grp>summary{font-weight:700;font-size:15px;min-height:44px;display:flex;align-items:center;cursor:pointer}#bmsetpanel details.grp>.sec:first-of-type{border-top:0}#bmsetpanel details.grp>summary::before{content:'▶';font-size:11px;margin-right:8px}#bmsetpanel details.grp[open]>summary::before{content:'▼'}#bmsetpanel details.grp>summary::-webkit-details-marker{display:none}#bmsetpanel .vol{display:flex;align-items:center;gap:8px;margin:4px 2px}#bmsetpanel .vol input{flex:1;min-width:0;accent-color:#e8a23a}";document.head.appendChild(ps);
var ph=document.createElement("div");ph.className="hd2";ph.innerHTML="<span>"+bmIco("gear")+" せってい</span>";var px=document.createElement("button");px.type="button";px.className="x";px.textContent="✕";px.setAttribute("aria-label","とじる");ph.appendChild(px);pn.appendChild(ph);
var pb=document.createElement("div");pn.appendChild(pb);
var GN=["おと","みため","あそび"],gopen={0:true};bmSet.draw=function(){pb.textContent="";var gd=GN.map(function(n,i){var d=document.createElement("details");d.className="grp";if(gopen[i])d.open=true;d.addEventListener("toggle",function(){gopen[i]=d.open});var sm=document.createElement("summary");sm.textContent=n;d.appendChild(sm);return d}),used=[0,0,0];bmSet.items.forEach(function(it){var s=document.createElement("div");s.className="sec";try{it.f(s)}catch(e){}var lb=s.querySelector(".lb"),t=lb?lb.textContent:"",gi=/BGM|テーマ曲/.test(t)?0:/かくれんぼ/.test(t)?2:1;gd[gi].appendChild(s);used[gi]++});gd.forEach(function(d,i){if(used[i])pb.appendChild(d)})};bmSet.draw();
function tg(on){pn.hidden=!on;gb.setAttribute("aria-expanded",on?"true":"false")}
gb.addEventListener("click",function(e){e.stopPropagation();tg(pn.hidden)});px.addEventListener("click",function(){tg(false);gb.focus()});
document.addEventListener("pointerdown",function(e){if(!pn.hidden&&!pn.contains(e.target)&&e.target!==gb&&!(e.target.closest&&e.target.closest("[data-bmsb]")))tg(false)});
document.addEventListener("keydown",function(e){if(e.key==="Escape"&&!pn.hidden){tg(false);gb.focus()}});
document.body.appendChild(pn);
var sl=document.createElement("a");sl.href="search.html";sl.setAttribute("aria-label","さがす");sl.innerHTML=bmIco("search");sl.style.cssText="min-width:44px;min-height:44px;padding:0;border-radius:50%;border:2px solid var(--ink,#2E241C);background:var(--card,#FFF8EA);color:var(--ink,#2E241C);font:700 22px/1 sans-serif;cursor:pointer;box-shadow:0 2px 0 rgba(46,36,28,.25);display:inline-flex;align-items:center;justify-content:center;text-decoration:none";
var rc=document.createElement("a");rc.href="mine.html";rc.setAttribute("aria-label","じぶんの きろく");rc.innerHTML=bmIco("book");rc.style.cssText="min-width:44px;min-height:44px;padding:0;border-radius:50%;border:2px solid var(--ink,#2E241C);background:var(--card,#FFF8EA);color:var(--ink,#2E241C);font:700 22px/1 sans-serif;cursor:pointer;box-shadow:0 2px 0 rgba(46,36,28,.25);display:inline-flex;align-items:center;justify-content:center;text-decoration:none";
row.appendChild(msg);row.appendChild(b);if(!/search\.html$/.test(location.pathname))row.appendChild(sl);if(!/mine\.html$/.test(location.pathname))row.appendChild(rc);row.appendChild(gb);
document.body.insertBefore(row,document.body.firstChild);var spc=document.createElement("div");spc.setAttribute("aria-hidden","true");row.parentNode.insertBefore(spc,row.nextSibling);
function place(){var lb=document.querySelector("[data-bmsb]"),bar=lb&&lb.parentNode;row.style.top="0px";if(bar&&bar!==row)bar.style.top=row.offsetHeight+"px";spc.style.height=row.offsetHeight+"px"}
place();[200,600,1500].forEach(function(t){setTimeout(place,t)});window.addEventListener("resize",place);
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();

/* ボンたちの かくれんぼ: ページの どこかに ちいさな ボンが かくれている日がある */
(function(){
var K="bm-kakure",OFF="bm-kakure-off";
var N={oko:"おこボン",niko:"にこボン",hyoe:"ひょえボン",mogu:"もぐボン",nemu:"ねむボン",tere:"てれボン",niji:"にじボン"},ID=Object.keys(N);
var off=false;try{off=localStorage.getItem(OFF)==="1"}catch(e){}
function load(){try{return JSON.parse(localStorage.getItem(K)||"{}")}catch(e){return {}}}
function save(o){try{localStorage.setItem(K,JSON.stringify(o))}catch(e){}}
function hash(t){var h=2166136261;for(var i=0;i<t.length;i++){h^=t.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}
function ymd(){var d=new Date();return d.getFullYear()+"-"+(d.getMonth()+1)+"-"+d.getDate()}
function ui(){bmSet.add(function(d){
function draw(){d.textContent="";var l=document.createElement("div");l.textContent="ボンたちの かくれんぼ";l.className="lb";d.appendChild(l);
var n=document.createElement("div");n.style.cssText="font-size:13px;opacity:.85";var o=load();n.textContent="ページの どこかに、ちいさな ボンが かくれている日が あるよ。いままでに みつけた かず："+(o.total||0);d.appendChild(n);
[[false,"する"],[true,"しない"]].forEach(function(p){var b=document.createElement("button");b.type="button";b.className="sb";b.textContent=p[1];b.setAttribute("aria-pressed",off===p[0]?"true":"false");
b.onclick=function(){off=p[0];try{localStorage.setItem(OFF,off?"1":"0")}catch(e){}draw();if(off){var h=document.getElementById("bmkk");if(h)h.remove()}else place()};d.appendChild(b)})}
draw()},5)}
function toast(t){var o=document.getElementById("bmoya");if(o)o.remove();o=document.createElement("div");o.id="bmoya";o.setAttribute("role","status");o.textContent=t;
o.style.cssText="position:fixed;left:50%;bottom:max(24px,env(safe-area-inset-bottom));transform:translateX(-50%);max-width:88vw;z-index:10001;padding:10px 18px;border-radius:999px;border:2px solid var(--ink,#2E241C);background:var(--card,#FFF8EA);color:var(--ink,#2E241C);font:700 15px/1.6 sans-serif;box-shadow:0 4px 14px rgba(0,0,0,.35);text-align:center";
document.body.appendChild(o);setTimeout(function(){if(o.parentNode)o.remove()},4200)}
function place(){
if(off||document.getElementById("bmkk"))return;
var path=location.pathname.replace(/^.*\//,"")||"index.html";
if(/^(search|games|mini|talk|punicare|nadenade|shiritori)/.test(path))return;
var day=ymd(),seed=hash(day+"|"+path);
if(seed%3!==0)return;
var o=load();if(o.day!==day){o.day=day;o.found={}}
if(o.found[path])return;
var host=document.querySelector("main")||document.body;
var els=[].slice.call(host.querySelectorAll("p,li,dd")).filter(function(e){return e.textContent.trim().length>20&&!e.closest("details:not([open]),summary,button,a,#bmcopylink,.news")});
if(els.length<3)return;
var who=ID[(seed>>>3)%ID.length],tgt=els[(seed>>>7)%els.length];
var b=document.createElement("button");b.id="bmkk";b.type="button";b.setAttribute("aria-label","ちいさな ボンが かくれているぞ。みつけた！");
b.style.cssText="display:inline-block;vertical-align:middle;margin:0 4px;padding:0;border:0;background:none;cursor:pointer;opacity:.9;min-width:32px;min-height:32px";
var im=document.createElement("img");im.src="icon_round_"+who+".png";im.alt="";im.width=24;im.height=24;im.style.cssText="width:24px;height:24px;border-radius:50%;pointer-events:none";b.appendChild(im);
b.onclick=function(){var q=load();if(q.day!==day){q.day=day;q.found={}}q.found[path]=1;q.total=(q.total||0)+1;save(q);b.remove();toast("みーつけた！ "+N[who]+"が かくれていたよ。(ぜんぶで "+q.total+" かい)")};
tgt.appendChild(b)}
function init(){ui();place()}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",function(){setTimeout(init,0)});else setTimeout(init,0);
})();


/* テーマ色(ボンの色)と文字の大きさ。⚙ の中で えらぶ。にじは ライト=グレー / ダーク=白。おしボンと同期もできる */
(function(){
var root=document.documentElement;
var ACC={sakusha:"#66752F",wine:"#7A2434",oko:"#C8402F",niko:"#9A6A0C",hyoe:"#2F3B7C",mogu:"#3F7B4C",nemu:"#7A4DB0",tere:"#D4527F",niji:"#7D7D7D"};
var NM=[["wine","ワインレッド"],["sakusha","さくしゃ"],["oko","おこ"],["niko","にこ"],["hyoe","ひょえ"],["mogu","もぐ"],["nemu","ねむ"],["tere","てれ"],["niji","にじ"],["random","ランダム"]];
var OK=["oko","niko","hyoe","mogu","nemu","tere","niji"];
function g(k){try{return localStorage.getItem(k)}catch(e){return null}}
function sv(k,v){try{if(v===null||v===undefined||v==="")localStorage.removeItem(k);else localStorage.setItem(k,v)}catch(e){}}
function oshis(){return window.bmOshi.all()}
var rnd=null,rnd2=null;
function syncOn(){return g("bm-accent-sync")!=="0"}
function key(){var k=g("bm-accent")||"wine";if(syncOn()){var a0=oshis();if(a0.length)return a0[0]}if(k==="random"){if(!rnd2)rnd2=OK[Math.floor(Math.random()*OK.length)];return rnd2}if(syncOn()){var a=oshis();if(a.length)return a[0]}return k}
function dark(){return root.getAttribute("data-bm-theme")==="dark"}
function color(k){if(k==="niji"&&dark())return"#FFFFFF";return k==="wine"?null:ACC[k]||null}
function apply(){var k=key(),c=color(k);
if(c&&k!=="wine"){root.style.setProperty("--vermilion",c);root.style.setProperty("--khaki",c)}else{root.style.removeProperty("--vermilion");root.style.removeProperty("--khaki")}
if(c==="#FFFFFF")root.setAttribute("data-bm-accwhite","1");else root.removeAttribute("data-bm-accwhite")}
window.bmAccent={apply:apply,key:key};
apply();
window.addEventListener("bm:oshi-change",apply);window.addEventListener("storage",function(e){if(!e||e.key==="bm-oshis"||e.key==="bm-oshi"||e.key==="bm-accent"||e.key==="bm-accent-sync")apply()});
try{new MutationObserver(apply).observe(root,{attributes:true,attributeFilter:["data-bm-theme"]})}catch(e){}
var st=document.createElement("style");
st.textContent='html[data-bm-theme="dark"] [style*="--c:#7D7D7D"]{--c:#FFFFFF!important}html[data-bm-theme="dark"] [style*="color:#7D7D7D"]{color:#FFFFFF!important}html[data-bm-theme="dark"] [style*="border-color:#7D7D7D"]{border-color:#FFFFFF!important}html[data-bm-theme="dark"] [style*="background:#7D7D7D"],html[data-bm-theme="dark"] [style*="background-color:#7D7D7D"]{background:#FFFFFF!important;color:#1E1A13!important}html[data-bm-theme="dark"] [fill="#7D7D7D"]{fill:#FFFFFF}html[data-bm-theme="dark"] [stroke="#7D7D7D"]{stroke:#FFFFFF}html[data-bm-accwhite] .go,html[data-bm-accwhite] .btn,html[data-bm-accwhite] button.sb[aria-pressed=true]{color:#1E1A13!important}';
(document.head||root).appendChild(st);
function ui(){
bmSet.add(function(d){
function draw(){d.textContent="";var l=document.createElement("div");l.className="lb";l.textContent="テーマ色(ボンの色)";d.appendChild(l);
var sync=syncOn()&&oshis().length>0,cur=g("bm-accent")||"wine";
NM.forEach(function(p){var on=!sync&&cur===p[0];var b=document.createElement("button");b.type="button";b.className="sb";b.textContent=p[1];b.setAttribute("aria-pressed",on?"true":"false");
b.onclick=function(){sv("bm-accent",p[0]==="wine"?null:p[0]);sv("bm-accent-sync","0");rnd=null;rnd2=null;apply();draw()};d.appendChild(b)});
d.appendChild(document.createElement("br"));
var sb=document.createElement("button");sb.type="button";sb.className="sb";sb.textContent="推しボンと 同期(曲と色): "+(sync?"オン":"オフ");sb.setAttribute("aria-pressed",sync?"true":"false");
sb.onclick=function(){sync=!sync;sv("bm-accent-sync",sync?null:"0");rnd=null;apply();try{var B=window.bmBgm;if(B&&B.setSrc){if(sync){var cs=B.src();if(cs!=="sync")sv("bm-bgm-prev",cs);B.setSrc("sync")}else if(B.src()==="sync"){B.setSrc(g("bm-bgm-prev")||"memoria")}}}catch(e){}draw()};d.appendChild(sb);
var h=document.createElement("div");h.style.cssText="font-size:12px;opacity:.8";
if(syncOn()&&!oshis().length){h.innerHTML='推しボンが まだ いないのだ。<a href="mine.html" style="color:inherit">じぶんのきろく</a>で えらんでくれ。'}
else if(sync){h.textContent="推しボンの 色と テーマ曲に そろうぞ。"}
else h.textContent="オンにすると、推しボンの 色と テーマ曲に そろうぞ。";
d.appendChild(h)}
draw()},3.6)}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",function(){setTimeout(ui,0)});else setTimeout(ui,0);
})();


/* ホーム画面から ひらいた とき(アプリ風)の 上の バーに「進む」を足す。もどる・進む を ブラウザの ように つかえる */
(function(){
function add(){
var sb=document.querySelector("button[data-bmsb]");if(!sb)return true;
var bar=sb.parentNode;if(!bar||bar.querySelector("[data-bmfw]"))return true;
var btns=[].slice.call(bar.querySelectorAll("button"));
var bk=null;btns.forEach(function(x){if(/もどる/.test(x.textContent+" "+(x.getAttribute("aria-label")||"")))bk=x});
var css=sb.style.cssText;
function mk(t,lab,fn){var x=document.createElement("button");x.type="button";x.innerHTML=t;x.setAttribute("aria-label",lab);x.style.cssText=css;x.addEventListener("click",fn);return x}
if(!bk){bk=mk('<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M20.2 12.4C16.2 11.7 9.2 12.3 4.5 12"/><path d="M10.3 6.1C8.1 8.4 6.1 10.4 4.4 12.1C6.5 13.9 8.3 15.7 10.5 18"/></svg>',"もどる",function(){if(history.length>1)history.back()});if(history.length<=1)bk.style.opacity=".45";bar.insertBefore(bk,bar.firstChild)}
var fw=mk('<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M3.8 12.3C7.8 11.6 14.8 12.4 19.5 12"/><path d="M13.7 6.1C15.9 8.5 17.9 10.4 19.6 12.1C17.5 13.9 15.7 15.7 13.5 18"/></svg>',"すすむ",function(){history.forward()});fw.setAttribute("data-bmfw","1");
bar.insertBefore(fw,bk.nextSibling);
bar.style.gap="4px";
bar.style.position="sticky";bar.style.top="0";bar.style.zIndex="9995";
[].slice.call(bar.querySelectorAll("button")).forEach(function(x){x.style.paddingLeft=x.style.paddingRight="10px";x.style.minWidth="0"});
return true}
function go(){var n=0;(function t(){if(add()&&document.querySelector("button[data-bmsb]")&&document.querySelector("[data-bmfw]"))return;if(++n<12)setTimeout(t,250)})()}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",go);else go();
})();

/* v642: 他ページにも メインメニュー(トップと同じ10項目) */
(function(){try{
var f=(location.pathname.split("/").pop()||"index.html").toLowerCase();
if(/^(index|talk)\.html$/.test(f)||f==="")return;
function go(){
if(document.getElementById("topTabs"))return;var m=document.querySelector("main");if(!m)return;
var L=[["トップ","index.html"],["Bonpedia","bonpedia.html"],["おへや","oheya.html?m=r"],["小説","novels.html"],["絵本","ehon.html"],["ゲーム","games.html"],["音楽","music.html"],["FAQ","hajimete.html#faq"],["更新","bon-central.html"],["つくった ひと","creators.html"],["ギャラリー","gallery.html"],["初めてのボンへ","hajimete.html"],["おしゃべり","talk.html"],["全展示","tenji.html"],["推しボン","mine.html#kaeru"],["マイ記録","mine.html#memory"],["設定","#set"]];
var cur="";if(/^games?/.test(f))cur="games.html";else if(/^world/.test(f))cur="bonpedia.html";else if(/^novel/.test(f))cur="novels.html";else if(/^ehon/.test(f))cur="ehon.html";else if(/^music/.test(f))cur="music.html";else if(/^gallery/.test(f))cur="gallery.html";else if(/^(news|koushin)/.test(f))cur="news.html";else if(/^search/.test(f))cur="search.html";else if(/^hajimete/.test(f))cur=(location.hash==="#faq"?"hajimete.html#faq":"hajimete.html");else if(/^tenji/.test(f))cur="tenji.html";else if(/^creators/.test(f))cur="creators.html";else if(/^(oheya|nadenade|talk)/.test(f))cur="oheya.html?m=r";
var st=document.createElement("style");st.textContent="#topTabs{position:sticky;top:56px;z-index:60;margin:0 -2px 14px;background:var(--card,#FFF8EA);border-bottom:3px solid #55602A;box-shadow:0 3px 0 rgba(85,96,42,.18)}#topTabs ul{list-style:none;margin:0;padding:0 4px;display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:0 2px}#topTabs ul::-webkit-scrollbar{display:none}#topTabs li{flex:1 1 auto}#topTabs li:first-child{margin-left:auto}#topTabs li:last-child{margin-right:auto}#topTabs a{display:flex;align-items:center;justify-content:center;min-height:46px;padding:2px 1px;font-size:clamp(9.5px,2.6vw,15px);line-height:1.25;text-align:center;overflow-wrap:anywhere;font-weight:700;color:#2E241C;text-decoration:none;border-bottom:4px solid transparent;margin-bottom:0}#topTabs a:hover,#topTabs a:focus-visible,#topTabs a[aria-current]{border-bottom-color:#7A2434;color:#7A2434}@media(min-width:760px){#topTabs a{font-size:17px;padding:0 6px}}@media(max-width:759px){#topTabs{position:static;margin:0 0 12px}#topTabs ul{display:flex;overflow-x:auto;-webkit-overflow-scrolling:touch;scrollbar-width:none;gap:0;padding:0 4px}#topTabs li{flex:none!important;margin:0!important}#topTabs a{min-height:46px;padding:2px 14px;font-size:15px;white-space:nowrap;overflow-wrap:normal}}";
document.head.appendChild(st);
var n=document.createElement("nav");n.id="topTabs";n.setAttribute("aria-label","メインメニュー");var u=document.createElement("ul");
L.forEach(function(x){var li=document.createElement("li"),a=document.createElement("a");a.href=x[1];a.textContent=x[0];if(x[1]==="#set"){a.href="#";a.setAttribute("role","button");a.addEventListener("click",function(e){e.preventDefault();var g=document.getElementById("bmgear");if(g)g.click()})}if(x[1]===cur)a.setAttribute("aria-current","page");li.appendChild(a);u.appendChild(li)});
n.appendChild(u);m.insertBefore(n,m.firstChild);setTimeout(function(){try{var c=u.querySelector("[aria-current]");if(c&&u.scrollWidth>u.clientWidth)u.scrollLeft=c.offsetLeft-(u.clientWidth-c.offsetWidth)/2}catch(e){}},0)}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",go);else go()
}catch(e){}})();
;(function(){try{var s=document.createElement("script");s.src="nijiha.js";s.defer=true;document.head.appendChild(s)}catch(e){}})();
;(function(){try{if(document.querySelector('script[src="foldtop.js"]'))return;var s=document.createElement("script");s.src="foldtop.js";s.defer=true;document.head.appendChild(s)}catch(e){}})();

try{if(!window.BM_AU&&!window.BM_NO_AUTOUPDATE){var _au=document.createElement("script");_au.src="autoupdate.js";(document.head||document.documentElement).appendChild(_au)}}catch(e){}

/* v1131: 年齢確認(BON UTOPIA)と、記録の保存のお知らせ */
(function(){try{
function el(t,c,h){var e=document.createElement(t);if(c)e.className=c;if(h)e.innerHTML=h;return e}
var st=document.createElement("style");st.textContent=".bmk-ov{position:fixed;inset:0;z-index:2147483100;background:rgba(30,24,16,.72);display:flex;align-items:center;justify-content:center;padding:16px}.bmk-card{box-sizing:border-box;width:100%;max-width:420px;background:#FFF8EA;color:#2E241C;border:2px solid #2E241C;border-radius:14px;padding:20px 18px 16px;font:16px/1.8 sans-serif;box-shadow:0 10px 30px rgba(0,0,0,.4)}.bmk-st{float:right;width:84px;height:auto;border-radius:12px;margin:0 0 6px 10px;background:#fff}.bmk-card h2{margin:0 0 8px;font-size:20px;color:#7A2434}.bmk-card p{margin:0 0 .8em}.bmk-b{display:flex;flex-direction:column;gap:8px;margin-top:10px}.bmk-b button{min-height:48px;border-radius:10px;border:2px solid #2E241C;font:700 16px/1.3 sans-serif;cursor:pointer;background:#fff;color:#2E241C}.bmk-b button.p{background:#7A2434;color:#fff;border-color:#7A2434}#bmNotice{position:fixed;left:max(8px,env(safe-area-inset-left));right:max(8px,env(safe-area-inset-right));bottom:max(8px,env(safe-area-inset-bottom));z-index:9990;display:flex;gap:10px;align-items:center;flex-wrap:wrap;background:#2E241C;color:#F6EBD3;border-radius:12px;padding:12px 14px;font:14px/1.7 sans-serif;box-shadow:0 4px 14px rgba(0,0,0,.35)}#bmNotice img{flex:none;width:64px;height:auto;border-radius:10px;background:#fff}#bmNotice p{margin:0;flex:1 1 220px}#bmNotice button{min-height:44px;padding:0 18px;border:0;border-radius:8px;background:#F6EBD3;color:#2E241C;font:700 15px/1 sans-serif;cursor:pointer}";document.head.appendChild(st);
/* 年齢確認 */
document.addEventListener("click",function(ev){var a=ev.target.closest&&ev.target.closest('a[href*="bon-creations.github.io/pachi"]');if(!a)return;
 var ok=false;try{ok=sessionStorage.getItem("bm-age18")==="1"}catch(e){}if(ok)return;ev.preventDefault();ev.stopPropagation();
 var href=a.href,tg=a.target,o=el("div","bmk-ov");o.setAttribute("role","dialog");o.setAttribute("aria-modal","true");o.setAttribute("aria-labelledby","bmkT");
 var c=el("div","bmk-card",'<img class="bmk-st" src="st_niji2.webp" alt="どうだ？と聞くにじボン" width="84" height="84"><h2 id="bmkT">年齢の確認</h2><p>「BON UTOPIA」は、18歳以上の方を対象としたシミュレーターです。</p><p>あなたは 18歳以上ですか？</p><div class="bmk-b"><button type="button" class="p" id="bmkY">はい、18歳以上です</button><button type="button" id="bmkN">いいえ</button></div><p id="bmkM" role="status" style="margin:10px 0 0;font-size:14px"></p>');
 o.appendChild(c);document.body.appendChild(o);var pv=document.body.style.overflow;document.body.style.overflow="hidden";
 function cl(){document.body.style.overflow=pv;o.remove();document.removeEventListener("keydown",kd)}function kd(e){if(e.key==="Escape")cl()}document.addEventListener("keydown",kd);
 document.getElementById("bmkY").addEventListener("click",function(){try{sessionStorage.setItem("bm-age18","1")}catch(e){}cl();if(tg==="_blank")window.open(href,"_blank","noopener");else location.href=href});
 document.getElementById("bmkN").addEventListener("click",function(){document.getElementById("bmkM").textContent="18歳未満の方は、ご利用いただけません。ほかの展示を ごらんください。";document.getElementById("bmkY").style.display="none";document.getElementById("bmkN").textContent="とじる";document.getElementById("bmkN").onclick=cl});
 document.getElementById("bmkY").focus()},true);
/* 保存のお知らせ */
var seen=false;try{seen=localStorage.getItem("bm-notice")==="1"}catch(e){}
if(!seen){function show(){if(document.getElementById("bmNotice"))return;var n=el("div","","");n.id="bmNotice";n.setAttribute("role","region");n.setAttribute("aria-label","記録の保存について");n.innerHTML='<img src="st_niko3.webp" alt="" width="64" height="64"><p>このサイトでは、スタンプ・お気に入り・設定などの記録を、お使いの端末のブラウザにだけ保存します。サーバーには送信されません。(動画など外部サービスの表示には、各サービスの規約が適用されます。)</p><button type="button">わかりました</button>';n.querySelector("button").addEventListener("click",function(){try{localStorage.setItem("bm-notice","1")}catch(e){}n.remove()});document.body.appendChild(n)}
 if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",function(){setTimeout(show,800)});else setTimeout(show,800)}
}catch(e){}})();

/* 来館のあいさつ: セッションの はじめに 1回だけ、にじボンが ひとこと */
(function(){try{if(sessionStorage.getItem("bm-greet"))return;sessionStorage.setItem("bm-greet","1")}catch(e){return}
var p=location.pathname;if(/shinjitsu|age|gate/i.test(p))return;
var now=new Date(),h=now.getHours(),last=0;try{last=+localStorage.getItem("bm-lastvisit")||0;localStorage.setItem("bm-lastvisit",String(now.getTime()))}catch(e){}
var gid=window.bmOshi.first("niji");var GN={oko:["おこボン","来館ね！ アタシが案内してあげるわ！"],niko:["にこボン","来てくれてありがとう！ いっしょに見ていこうね！"],hyoe:["ひょえボン","き、来てくれたんだね……！ ゆっくり見ていってね……"],mogu:["もぐボン","来てくれたんだね〜。うちといっしょに見ていこうね〜"],nemu:["ねむボン","来てくれたんだ……。僕とゆっくり見ていこう……"],tere:["てれボン","いらっしゃいませ。私がご案内しますね。"],niji:["にじボン","ようこそ、小さな博物館へ。我輩が案内しよう！"]};if(!GN[gid])gid="niji";var gn=GN[gid];var t=gn[1];if(last&&now.getTime()-last>3*3600000)t=gid==="niji"?"また来てくれたのか。待っていたぞ。":"また来てくれたんだね。待っていたよ。";
function go(){var o=document.createElement("div");o.id="bmgreet";o.setAttribute("role","status");o.textContent=gn[0]+"：「"+t+"」";
o.style.cssText="position:fixed;left:50%;bottom:max(24px,env(safe-area-inset-bottom));transform:translateX(-50%);max-width:88vw;z-index:10000;padding:10px 18px;border-radius:999px;border:2px solid var(--ink,#2E241C);background:var(--card,#FFF8EA);color:var(--ink,#2E241C);font:700 14px/1.6 sans-serif;box-shadow:0 4px 14px rgba(0,0,0,.3);text-align:center;pointer-events:none;opacity:0;transition:opacity .4s";
document.body.appendChild(o);setTimeout(function(){o.style.opacity="1"},50);setTimeout(function(){o.style.opacity="0";setTimeout(function(){if(o.parentNode)o.remove()},500)},4200)}
setTimeout(go,900)})();


/* v1153: 左上に 小さな ロゴ(押すと トップへ)。バージョンも ここに 小さく */
(function(){try{
var f=(location.pathname.split("/").pop()||"index.html").toLowerCase();
var st=document.createElement("style");
st.textContent='#bmlogo{display:flex;flex-direction:column;align-items:center;justify-content:center;margin-right:auto;flex:none;text-decoration:none;color:#7a6a58;min-width:44px;min-height:44px}#bmlogo img{width:34px;height:34px;display:block;border-radius:50%}#bmlogo small{font:700 9px/1.1 sans-serif;letter-spacing:.03em;min-height:10px;margin-top:1px}'
+'@media(max-width:430px){#bmcopylink button[aria-label="このページのリンクをコピー"]:not(#bmgear):not(#bmx){font-size:0!important;width:40px;min-width:40px!important;padding:0!important;display:inline-flex!important;align-items:center;justify-content:center}#bmcopylink button[aria-label="このページのリンクをコピー"]:not(#bmgear):not(#bmx) svg{width:22px!important;height:22px!important}}';
document.head.appendChild(st);
var tries=0;(function add(){var row=document.getElementById("bmcopylink");if(!row){if(tries++<60)setTimeout(add,100);return}
 if(document.getElementById("bmlogo"))return;
 var a=document.createElement("a");a.id="bmlogo";a.href="index.html";a.setAttribute("aria-label","BON CREATIONS トップへもどる");
 var im=document.createElement("img");im.src="bc_logo_s.webp";im.width=34;im.height=34;im.alt="";var sm=document.createElement("small");a.appendChild(im);a.appendChild(sm);
 row.insertBefore(a,row.firstChild);
 function fm(v){v=String(v||"").trim();var p=v.split("-");var n=+p[p.length-1];return n>0?"v"+n:""}
 var m=(f==="index.html"||f==="")?document.querySelector('meta[name="site-version"]'):null;
 if(m)sm.textContent=fm(m.content);
 else{try{fetch("version.txt?t="+Date.now(),{cache:"no-store"}).then(function(r){return r.text()}).then(function(t){var n=parseInt(t,10);if(n>0)sm.textContent="v"+n}).catch(function(){})}catch(e){}}
 /* ひみつ: ロゴの バージョンを 1.5秒いないに 7回 押す */
 var n=0,nt=0,el=null,tm=0;
 sm.addEventListener("click",function(e){e.preventDefault();e.stopPropagation();var now=Date.now();n=(now-nt<1500)?n+1:1;nt=now;
  if(n>=7){n=0;if(!el){el=document.createElement("div");el.setAttribute("role","status");el.style.cssText="position:fixed;left:50%;top:max(70px,env(safe-area-inset-top));transform:translateX(-50%);z-index:9999;max-width:88vw;padding:12px 18px;border:2px solid #2E241C;border-radius:16px;background:#FFF8EA;color:#2E241C;font:700 15px/1.6 sans-serif;text-align:center";document.body.appendChild(el)}
   el.textContent="ひみつ：ボンは7体。ぜんぶ数えられたかな？ボーン！";el.style.display="block";clearTimeout(tm);tm=setTimeout(function(){el.style.display="none"},3200)}})
})()}catch(e){}})();

/* 絵文字を手描きの質感に整える(文字・意味はそのまま) */
(function(){
 if(window.__bmHandEmoji)return;window.__bmHandEmoji=1;
 var css='.bm-hand-emoji{display:inline-block;filter:url(#bm-hand-emoji-filter);transform:rotate(-1.2deg);transform-origin:50% 60%;vertical-align:-.08em}.bm-hand-emoji:nth-of-type(even){transform:rotate(1.1deg)}';
 function install(){
  if(!document.body)return;
  if(!document.getElementById('bm-hand-emoji-style')){var st=document.createElement('style');st.id='bm-hand-emoji-style';st.textContent=css;document.head.appendChild(st)}
  if(!document.getElementById('bm-hand-emoji-defs')){
   var svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.id='bm-hand-emoji-defs';svg.setAttribute('aria-hidden','true');svg.setAttribute('width','0');svg.setAttribute('height','0');svg.style.cssText='position:absolute;overflow:hidden';
   svg.innerHTML='<defs><filter id="bm-hand-emoji-filter" x="-18%" y="-18%" width="136%" height="136%"><feTurbulence type="fractalNoise" baseFrequency=".045" numOctaves="1" seed="11" result="grain"/><feDisplacementMap in="SourceGraphic" in2="grain" scale="1.15" xChannelSelector="R" yChannelSelector="G"/></filter></defs>';
   document.body.insertBefore(svg,document.body.firstChild);
  }
  var re=/(?:\p{Extended_Pictographic}(?:\uFE0F|\uFE0E)?(?:\u200D\p{Extended_Pictographic}(?:\uFE0F|\uFE0E)?)*(?:\p{Emoji_Modifier})?|\p{Regional_Indicator}{2}|[#*0-9]\uFE0F?\u20E3)/gu;
  function walk(root){
   if(!root)return;
   var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:function(n){
    if(!n.nodeValue||!re.test(n.nodeValue)){re.lastIndex=0;return NodeFilter.FILTER_REJECT}re.lastIndex=0;
    var p=n.parentElement;if(!p||p.closest('script,style,textarea,input,select,option,code,pre,svg,[aria-hidden="true"],.bm-hand-emoji'))return NodeFilter.FILTER_REJECT;
    return NodeFilter.FILTER_ACCEPT;
   }}),nodes=[];while(w.nextNode())nodes.push(w.currentNode);
   nodes.forEach(function(n){var frag=document.createDocumentFragment(),last=0,m;re.lastIndex=0;while((m=re.exec(n.nodeValue))){if(m.index>last)frag.appendChild(document.createTextNode(n.nodeValue.slice(last,m.index)));var span=document.createElement('span');span.className='bm-hand-emoji';span.textContent=m[0];span.setAttribute('aria-label',m[0]);frag.appendChild(span);last=re.lastIndex}if(last<n.nodeValue.length)frag.appendChild(document.createTextNode(n.nodeValue.slice(last)));n.parentNode.replaceChild(frag,n)});
  }
  walk(document.body);
  if(window.MutationObserver){var ob=new MutationObserver(function(ms){ms.forEach(function(m){m.addedNodes.forEach(function(n){if(n.nodeType===Node.TEXT_NODE)walk(n.parentNode);else if(n.nodeType===Node.ELEMENT_NODE&&!n.classList.contains('bm-hand-emoji'))walk(n)})})});ob.observe(document.body,{childList:true,subtree:true})}
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',install,{once:true});else install();
})();


/* おためしバイト: 推しボンの一番目がおこボンなら、館内の案内見出しを赤いマーカー手書き風にする */
(function(){
function firstOshi(){return window.bmOshi.first("")}
function apply(){var on=firstOshi()==="oko";document.documentElement.classList.toggle("bm-oko-baito",on);if(!on)return;
if(!document.getElementById("bmOkoMarkerFont")){var l=document.createElement("link");l.id="bmOkoMarkerFont";l.rel="stylesheet";l.href="https://fonts.googleapis.com/css2?family=Yomogi&display=swap";document.head.appendChild(l)}
if(!document.getElementById("bmOkoMarkerStyle")){var st=document.createElement("style");st.id="bmOkoMarkerStyle";st.textContent='html.bm-oko-baito h1,html.bm-oko-baito h2,html.bm-oko-baito h3,html.bm-oko-baito .top-title,html.bm-oko-baito .section-title{font-family:"Yomogi",sans-serif!important;font-weight:900!important;color:#000!important;letter-spacing:.015em;text-shadow:none}html.bm-oko-baito h1,html.bm-oko-baito h2{transform:rotate(-.35deg);transform-origin:left center}html.bm-oko-baito #museumLead,html.bm-oko-baito #museumSocialNote{font-family:"Yomogi",sans-serif!important;font-weight:700;color:#9f2925}html.bm-oko-baito .tdtrial-note{border-left-color:#d52d26!important;background:rgba(213,45,38,.10)!important}';document.head.appendChild(st)}
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",apply,{once:true});else apply();
window.addEventListener("storage",function(e){if(e.key==="bm-oshis"||e.key==="bm-oshi")apply()});
})();


/* 推しボンの館内案内: 案内担当と職員の役職を分けて表示する */
(function(){
var BON={
 oko:{name:"おこボン",say:function(t){return "「ここは"+t+"ね。アタシが案内するわよ！」"}},
 niko:{name:"にこボン",say:function(t){return "「ここは"+t+"だよ！ いっしょに見ていこうね♪」"}},
 hyoe:{name:"ひょえボン",say:function(t){return "「ここは"+t+"。ボンも いっしょに 見ていくね……」"}},
 mogu:{name:"もぐボン",say:function(t){return "「ここは"+t+"だよ〜。ゆっくり見ていこうね〜」"}},
 nemu:{name:"ねむボン",say:function(t){return "「ここは"+t+"……僕と いっしょに 見ていこう……」"}},
 tere:{name:"てれボン",say:function(t){return "「ここは"+t+"です。私が ご案内しますね。」"}},
 niji:{name:"にじボン",say:function(t){return "「ここは"+t+"だ。我輩が 案内しよう！」"}}
};
var TOPIC={
 "creators.html":"つくった ひとの 部屋","gallery.html":"写真と イラストの 展示室",
 "games.html":"ゲームの 部屋","hajimete.html":"はじめてのボンのための 案内",
 "news.html":"新しい 展示のお知らせ","novels.html":"小説の 書庫",
 "oheya.html":"ボンたちの 暮らしを のぞく 部屋","search.html":"館内の 探しもの",
 "talk.html":"ボンたちと 話せる 部屋","wallpaper.html":"壁紙と アイコンの 部屋",
 "events.html":"季節の 行事と 暦","koushin.html":"博物館の 更新記録","bon-central.html":"更新の 中央案内室"
};
function first(){return window.bmOshi.first("niji")}
function init(){
var path=location.pathname.split("/").pop()||"index.html",topic=TOPIC[path]||(document.querySelector("h1")&&document.querySelector("h1").textContent.trim())||document.title||"このページ";
var boxes=null;
function paint(box,key){
var b=BON[key]||BON.niji,im=box.querySelector("img"),reduced=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches,seq=(box._bmGuideSeq||0)+1;box._bmGuideSeq=seq;
box.style.transition=reduced?"none":"opacity .28s ease,transform .28s ease";
box.style.opacity="0";box.style.transform="translateY(5px)";
setTimeout(function(){
if(box._bmGuideSeq!==seq)return;
[].slice.call(box.children).forEach(function(el){if(el.tagName==="P")el.remove()});
if(im){im.src="icon_round_"+key+".png";im.alt=b.name;im.style.transition=reduced?"none":"opacity .22s ease";im.style.opacity="1"}
var main=document.createElement("p");main.style.cssText="margin:0";var strong=document.createElement("b");strong.textContent=b.name;main.appendChild(strong);main.appendChild(document.createTextNode(b.say(topic)));
var role=document.createElement("p");role.style.cssText="margin:3px 0 0;font-size:12px;opacity:.8";
role.textContent=key==="niji"?"副館長として館内をご案内しておるぞ。":"案内担当：おためしバイト ／ 館内の管理・運営：副館長 にじボン";
var text=box.querySelector("[data-bm-guide-copy]");if(!text){text=document.createElement("div");text.setAttribute("data-bm-guide-copy","1");if(im)im.insertAdjacentElement("afterend",text);else box.appendChild(text)}
text.textContent="";text.appendChild(main);text.appendChild(role);
box.dataset.bmGuide=key;box.style.opacity="1";box.style.transform="translateY(0)";
},reduced?0:140);
}
function update(){var key=first();if(!BON[key])key="niji";boxes=document.querySelectorAll(".njg");boxes.forEach(function(box){if(box.dataset.bmGuide===key)return;paint(box,key)})}
update();window.addEventListener("bm:oshi-change",update);window.addEventListener("storage",function(e){if(!e||e.key==="bm-oshis"||e.key==="bm-oshi"||e.key==="bp-favorite-bon")update()});
var mo=new MutationObserver(function(records){var added=false;records.forEach(function(r){[].forEach.call(r.addedNodes,function(n){if(n.nodeType!==1)return;if((n.matches&&n.matches(".njg"))||(n.querySelector&&n.querySelector(".njg")))added=true})});if(added)update()});mo.observe(document.body,{childList:true,subtree:true});
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init,{once:true});else init();
})();


/* 推しボンがひょえボンなら、博物館全体の文字をクレヨン風にする */
(function(){
 function firstOshi(){return window.bmOshi.first("")}
 function apply(){var on=firstOshi()==="hyoe";document.documentElement.classList.toggle("bm-hyoe-crayon",on);if(!on)return;
  if(!document.getElementById("bmHyoeCrayonFont")){var l=document.createElement("link");l.id="bmHyoeCrayonFont";l.rel="stylesheet";l.href="https://fonts.googleapis.com/css2?family=Yomogi&display=swap";document.head.appendChild(l)}
  if(!document.getElementById("bmHyoeCrayonStyle")){var st=document.createElement("style");st.id="bmHyoeCrayonStyle";st.textContent='html.bm-hyoe-crayon body,html.bm-hyoe-crayon h1,html.bm-hyoe-crayon h2,html.bm-hyoe-crayon h3,html.bm-hyoe-crayon h4,html.bm-hyoe-crayon p,html.bm-hyoe-crayon li,html.bm-hyoe-crayon dd,html.bm-hyoe-crayon dt,html.bm-hyoe-crayon summary,html.bm-hyoe-crayon a,html.bm-hyoe-crayon label,html.bm-hyoe-crayon blockquote,html.bm-hyoe-crayon figcaption,html.bm-hyoe-crayon .sheet,html.bm-hyoe-crayon .card,html.bm-hyoe-crayon .lead,html.bm-hyoe-crayon .fine,html.bm-hyoe-crayon footer{font-family:"Yomogi",sans-serif!important;color:#000!important;text-shadow:none!important}';document.head.appendChild(st)}
 }
 if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",apply,{once:true});else apply();
 window.addEventListener("storage",function(e){if(e.key==="bm-oshis"||e.key==="bm-oshi")apply()});
 window.addEventListener("bm:oshi-change",apply);
})();


/* 推しボンの全ページ共通テーマ。案内役の変更を全ページへ即時反映 */
(function(){
var IDS=["oko","niko","hyoe","mogu","nemu","tere","niji"];
var CFG={
 oko:{font:"'Mochiy Pop One','Yomogi',sans-serif",color:"#000",shadow:""},
 niko:{font:"'M PLUS Rounded 1c','Yomogi',sans-serif",color:"#000",shadow:""},
 hyoe:{font:"'Yomogi',sans-serif",color:"#000",shadow:""},
 mogu:{font:"'Kiwi Maru','Yomogi',sans-serif",color:"#000",shadow:""},
 nemu:{font:"'Zen Kurenaido','Yomogi',sans-serif",color:"#000",shadow:""},
 tere:{font:"'Klee One','Yomogi',sans-serif",color:"#000",shadow:""},
 niji:{font:"'Shippori Mincho','Yomogi',serif",color:"#000",shadow:""}
};
function selected(){return window.bmOshi.first("niji")}
var font=document.createElement("link");font.rel="stylesheet";font.href="https://fonts.googleapis.com/css2?family=Mochiy+Pop+One&family=Klee+One&family=Kiwi+Maru&family=M+PLUS+Rounded+1c:wght@500;700&family=Shippori+Mincho:wght@500;600;700&family=Yomogi&family=Zen+Kurenaido&display=swap";font.id="bmOshiFonts";if(!document.getElementById(font.id))document.head.appendChild(font);
var st=document.createElement("style");st.id="bmOshiAllStyle";
st.textContent=IDS.map(function(id){
 var c=CFG[id];
 return "html.bm-oshi-"+id+" body,html.bm-oshi-"+id+" body :is(h1,h2,h3,h4,h5,p,li,dd,dt,summary,label,blockquote,figcaption,td,th,button,a,small,strong,em,span,.wp-leadp,.wp-article,.wd-body,.hc-voice,.njg,.njg2){font-family:"+c.font+"!important}"+
 "html.bm-oshi-"+id+" body :is(h1,h2,h3,h4,h5,p,li,dd,dt,summary,label,blockquote,figcaption,td,th,small,strong,em,.wp-leadp,.wp-article,.wd-body,.hc-voice,.njg,.njg2){color:"+c.color+"!important;"+c.shadow+"}";
}).join("");
var FSEL=":is(h1,h2,h3,h4,h5,p,li,dd,dt,summary,label,blockquote,figcaption,td,th,button,a,small,strong,em,span,.wp-leadp,.wp-article,.wd-body,.hc-voice,.njg,.njg2)";
st.textContent+="html.bm-fontdef body "+FSEL+"{font-family:"+CFG.hyoe.font+"!important}";
document.head.appendChild(st);
function chosen(){return window.bmOshi.chosen()}
function apply(){
 document.documentElement.classList.toggle("bm-fontdef",!chosen());
 var id=selected();
 IDS.forEach(function(x){document.documentElement.classList.toggle("bm-oshi-"+x,x===id)});
 document.documentElement.setAttribute("data-bm-oshi",id);
}
apply();
window.addEventListener("bm:oshi-change",apply);
window.addEventListener("storage",function(e){if(!e||e.key==="bm-oshis"||e.key==="bm-oshi"||e.key==="bp-favorite-bon")apply()});
})();

/* 推しボンの案内文を、本文の案内枠にも反映 */
(function(){
var N={oko:["おこボン","ここは"+(document.querySelector("h1")&&document.querySelector("h1").textContent||"このページ")+"ね。アタシが案内するわよ！"],niko:["にこボン","ここは"+(document.querySelector("h1")&&document.querySelector("h1").textContent||"このページ")+"だよ！ いっしょに見ていこうね♪"],hyoe:["ひょえボン","ここは"+(document.querySelector("h1")&&document.querySelector("h1").textContent||"このページ")+"……ボンといっしょに見ていこうね……"],mogu:["もぐボン","ここは"+(document.querySelector("h1")&&document.querySelector("h1").textContent||"このページ")+"だよ〜。ゆっくり見ていこうね〜"],nemu:["ねむボン","ここは"+(document.querySelector("h1")&&document.querySelector("h1").textContent||"このページ") +"……僕といっしょに見ていこう……"],tere:["てれボン","ここは"+(document.querySelector("h1")&&document.querySelector("h1").textContent||"このページ")+"です。私がご案内しますね。"],niji:["にじボン","ここは"+(document.querySelector("h1")&&document.querySelector("h1").textContent||"このページ")+"だ。我輩が案内しよう！"]};
function paint(){var id=window.bmOshi.first("niji");if(!N[id])id="niji";var n=N[id];[].forEach.call(document.querySelectorAll(".njg2"),function(el){if(el.dataset.bmOshiVoice===id)return;el.textContent=n[0]+"「"+n[1]+"」";el.dataset.bmOshiVoice=id})}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",paint,{once:true});else paint();
window.addEventListener("bm:oshi-change",paint);
window.addEventListener("storage",function(e){if(!e||e.key==="bm-oshis"||e.key==="bm-oshi"||e.key==="bp-favorite-bon")paint()});
})();
/* ダークテーマでは各ボンの色を明るくして読みやすさを保つ */
(function(){var C={oko:"#F08C7E",niko:"#F3CB68",hyoe:"#AFC4FF",mogu:"#9AD8A4",nemu:"#CBB0F3",tere:"#F3A5C1",niji:"#D7CBB5"};var st=document.createElement("style");st.id="bmOshiDarkContrast";st.textContent=Object.keys(C).map(function(k){return 'html[data-bm-theme="dark"].bm-oshi-'+k+' body :is(h1,h2,h3,h4,h5,p,li,dd,dt,summary,label,blockquote,figcaption,td,th,small,strong,em,.wp-leadp,.wp-article,.wd-body,.hc-voice,.njg,.njg2){color:'+C[k]+'!important}'}).join("");document.head.appendChild(st)})();


/* トップページの自己紹介とSNS案内も、選択中の推しボン本人の口調にする */
(function(){
var L={
 oko:["アタシはおためしバイトのおこボンよ！ ここにはゲームも音楽もイラストも、BON CREATIONSの作品がいっぱいあるわ。気になるものから見ていきなさいよね！","新しい作品やお知らせは公式SNSでも紹介しているわ。見逃さないようにチェックしなさいよ！"],
 niko:["わたしはおためしバイトのにこボンだよ！ ここにはゲームも音楽もイラストも、たのしい作品がいっぱいあるの。好きなところから、ゆっくり見ていってね！","新しい作品やお知らせは公式SNSでも紹介しているよ。よかったら、のぞいてみてね♪"],
 hyoe:["ひょえっ、来てくれたんだね！ ボンはおためしバイトのひょえボンだよ。ここにはゲームも音楽もおえかきもあるんだ。ゆっくり見ていってね……！","あたらしい作品やおしらせは、こうしきSNSにも のってるよ。よかったら のぞいてみてね……。"],
 mogu:["うちはおためしバイトのもぐボンだよ〜。ここにはゲームも音楽もイラストも、いろんな作品がいっぱいあるんだ。気になるものから、のんびり楽しんでいってね〜。","新しい作品やお知らせは公式SNSにも載っているよ〜。よかったら見てみてね〜。"],
 nemu:["僕はおためしバイトのねむボン……。ここにはゲームや音楽やイラストがあるよ。ふわぁ……あせらず、ゆっくり見ていってね……。","新しい作品やお知らせは公式SNSにも載っているよ……。気が向いたら、のぞいてみてね。"],
 tere:["私はおためしバイトのてれボンです。ここにはゲームや音楽、イラストなど、さまざまな作品があります。どうぞ、ゆっくりご覧くださいね。","新しい作品やお知らせは公式SNSでも紹介しています。よろしければ、のぞいてみてくださいね。"],
 niji:["うむ、我輩は副館長のにじボンである。ここにはゲーム、音楽、イラスト、デザインなど、ボンたちの創作が集まっておる。気になるものから巡っていくがよい！","新しい作品や制作のようす、お知らせは公式SNSでも紹介しておるぞ。気になる場所をのぞいてみるがよい。"]
};
function selected(){var id=window.bmOshi.first("niji");return L[id]?id:"niji"}
function paint(){var id=selected(),a=document.getElementById("museumLead"),b=document.getElementById("museumSocialNote");if(a)a.textContent=L[id][0];if(b)b.textContent=L[id][1]}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",paint,{once:true});else paint();
window.addEventListener("bm:oshi-change",paint);
window.addEventListener("storage",function(e){if(!e||["bm-oshis","bm-oshi","bp-favorite-bon"].indexOf(e.key)>=0)paint()});
})();


/* 推しボンの文字色・かげが、ボタン(色つきの地)やグラデ文字を読めなくしないように直す */
(function(){
if(document.getElementById("bmOshiFixStyle"))return;
var st=document.createElement("style");st.id="bmOshiFixStyle";
st.textContent='html body a.go,html body a.go *,html body .go,html body .go *,html body a.btn,html body a.btn *,html body .btn,html body .btn *,html body .bm-next,html body button.sb[aria-pressed=true]{color:var(--card,#FFF8EA)!important;text-shadow:none!important}'+
'html[data-bm-accwhite] body a.go,html[data-bm-accwhite] body a.go *,html[data-bm-accwhite] body .go,html[data-bm-accwhite] body .go *,html[data-bm-accwhite] body a.btn,html[data-bm-accwhite] body .btn{color:#1E1A13!important}'+
'html body [style*="color:transparent"],html body [style*="background-clip"],html body [style*="-webkit-text-fill-color"]{text-shadow:none!important}';
(document.head||document.documentElement).appendChild(st)})();
;(function(){try{var s=document.createElement("style");s.textContent="body:has(#bmNotice) #bmgreet{bottom:232px!important}";document.head.appendChild(s)}catch(e){}})();

/* 設定パネルの見た目(スマホの設定アプリ風) */
(function(){try{if(document.getElementById("rscss"))return;var l=document.createElement("link");l.id="rscss";l.rel="stylesheet";l.href="real_skin.css?v=14";document.head.appendChild(l)}catch(e){}})();
