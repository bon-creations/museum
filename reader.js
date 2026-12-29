/* 小説の読みやすさ: 文字の大きさ・行間(この端末だけに保存) */
(function(){
var K="bm-readfs",o={fs:0,lh:1};try{var v=JSON.parse(localStorage.getItem(K));if(v)o=v}catch(e){}
var FS=[["小",16],["中",18],["大",21]],LH=[["せまい",1.8],["ふつう",2],["ひろい",2.4]];
var st=document.createElement("style");document.head.appendChild(st);
function apply(){st.textContent='p[style*="line-height:2"]{font-size:'+FS[o.fs][1]+'px!important;line-height:'+LH[o.lh][1]+'!important}'}
apply();
var nav=document.querySelector('nav[aria-label="もくじ"]');if(!nav)return;
var bar=document.createElement("div");bar.className="sheet plain";bar.style.cssText="margin-top:10px";
bar.innerHTML='<h3 style="margin:0 0 6px">よみやすさ</h3><div id="rdF" style="display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin-bottom:6px"><span style="font-size:14px">もじ</span></div><div id="rdL" style="display:flex;flex-wrap:wrap;gap:6px;align-items:center"><span style="font-size:14px">ぎょうかん</span></div>';
nav.parentNode.insertBefore(bar,nav.nextSibling);
function mk(box,list,key){list.forEach(function(x,i){var b=document.createElement("button");b.type="button";b.textContent=x[0];b.setAttribute("aria-pressed",o[key]===i?"true":"false");
function sty(){var on=o[key]===i;b.style.cssText="font:inherit;font-size:15px;min-height:40px;padding:4px 14px;border-radius:999px;border:2px solid #5E7A1E;font-weight:700;cursor:pointer;background:"+(on?"#5E7A1E":"transparent")+";color:"+(on?"#fff":"#5E7A1E")}
sty();b.addEventListener("click",function(){o[key]=i;try{localStorage.setItem(K,JSON.stringify(o))}catch(e){}apply();[].forEach.call(box.querySelectorAll("button"),function(c,j){c.setAttribute("aria-pressed",j===i?"true":"false");var on=j===i;c.style.background=on?"#5E7A1E":"transparent";c.style.color=on?"#fff":"#5E7A1E"})});box.appendChild(b)})}
mk(document.getElementById("rdF"),FS,"fs");mk(document.getElementById("rdL"),LH,"lh");
})();

/* しおり(読みかけの章を自動で覚える)・はいけい色 (この端末だけに保存) */
(function(){
function ready(f){if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",f);else f()}
ready(function(){
var L=document.getElementById("rdL");if(!L)return;var bar=L.parentNode;
var BK="bm-bg",MK="bm-mark:"+location.pathname.replace(/^.*\//,"");
var BG=[["ふつう",""],["しろ","w"],["よる","d"]],CSS={w:":root{--bg:#fff;--card:#fff}body{background-image:none!important}",d:":root{--bg:#1E1A16;--card:#2A241E;--ink:#F3E8D2;--mute:#D5C6AC;--khaki:#B7C46A;--leaf:#A9BE63;--ochre-soft:#4A3D2A;--teal:#B7C46A;--magenta:#E7A0B0;--vermilion:#B4485C}body{background-image:none!important;color:#F3E8D2}"};
var bg="";try{bg=localStorage.getItem(BK)||""}catch(e){}
var st=document.createElement("style");document.head.appendChild(st);function ap(){st.textContent=CSS[bg]||""}ap();
function btn(t,on,fn){var b=document.createElement("button");b.type="button";b.textContent=t;b.setAttribute("aria-pressed",on?"true":"false");b.onclick=fn;b.style.cssText="font:inherit;font-size:15px;min-height:40px;padding:4px 14px;border-radius:999px;border:2px solid #5E7A1E;font-weight:700;cursor:pointer;background:"+(on?"#5E7A1E":"transparent")+";color:"+(on?"#fff":"#5E7A1E");return b}
function row(lbl){var d=document.createElement("div");d.style.cssText="display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin-top:6px";var s=document.createElement("span");s.style.fontSize="14px";s.textContent=lbl;d.appendChild(s);bar.appendChild(d);return d}
var rb=row("はいけい");function drawB(){[].slice.call(rb.querySelectorAll("button")).forEach(function(b){b.remove()});BG.forEach(function(x){rb.appendChild(btn(x[0],bg===x[1],function(){bg=x[1];try{localStorage.setItem(BK,bg)}catch(e){}if(window.bmBg)bmBg(bg);ap();drawB()}))})}drawB();
var heads=[].slice.call(document.querySelectorAll("main h2[id]")).filter(function(h){return h.querySelector(".t")&&/^n\d+$/.test(h.id)});
if(heads.length<2)return;
var rm=row("しおり");var cur=null,saved=null;try{saved=JSON.parse(localStorage.getItem(MK))}catch(e){}
function title(h){return h.querySelector(".t").textContent.trim()}
function drawM(){[].slice.call(rm.querySelectorAll("button")).forEach(function(b){b.remove()});
if(saved&&document.getElementById(saved.id)){rm.appendChild(btn("つづきから よむ："+saved.t,false,function(){var h=document.getElementById(saved.id);if(h)h.scrollIntoView({block:"start"})}));rm.appendChild(btn("しおりを けす",false,function(){saved=null;try{localStorage.removeItem(MK)}catch(e){}drawM()}))}
else{var s=document.createElement("button");s.type="button";s.disabled=true;s.textContent="よみすすめると、ここで つづきから よめるよ";s.style.cssText="font:inherit;font-size:14px;background:none;border:0;color:inherit;opacity:.75;padding:0";rm.appendChild(s)}}
drawM();
var tm=null;function track(){var y=window.innerHeight*0.3,c=null;heads.forEach(function(h){if(h.getBoundingClientRect().top<y)c=h});if(!c||c===cur)return;cur=c;clearTimeout(tm);tm=setTimeout(function(){saved={id:c.id,t:title(c)};try{localStorage.setItem(MK,JSON.stringify(saved))}catch(e){}},1500)}
window.addEventListener("scroll",track,{passive:true});
});
})();

/* よむ時間の目安 */
(function(){
function ready(f){if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",f);else f()}
ready(function(){var L=document.getElementById("rdL");if(!L)return;var bar=L.parentNode;
var n=0;[].forEach.call(document.querySelectorAll("main article.sheet.plain"),function(a){n+=a.textContent.replace(/\s+/g,"").length});
if(n<300)return;var m=Math.max(1,Math.round(n/500));if(m>=10)m=Math.round(m/5)*5;
var d=document.createElement("div");d.style.cssText="margin-top:6px;font-size:14px";d.textContent="よむ時間の目安：約"+m+"分（"+n.toLocaleString()+"字）";bar.appendChild(d)})
})();

/* 小説の 作品情報(小説投稿サイトふう): ページの 内容から 自動で つくる */
(function(){
function ready(f){if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",f);else f()}
ready(function(){try{
var nav=document.querySelector('nav[aria-label="もくじ"]');if(!nav||document.getElementById("nvInfo"))return;
var heads=[].slice.call(document.querySelectorAll("main h2[id]")).filter(function(h){return /^n\d+$/.test(h.id)});if(heads.length<2)return;
var ks=[].slice.call(document.querySelectorAll("header .kicker")).map(function(k){return k.textContent.trim()}).filter(Boolean);
var n=0;[].forEach.call(document.querySelectorAll("main article.sheet.plain"),function(a){n+=a.textContent.replace(/\s+/g,"").length});
var m=Math.max(1,Math.round(n/500));if(m>=10)m=Math.round(m/5)*5;
var cat=(ks[0]||"");if(/^BON STORY/.test(cat))cat=cat.replace(/^BON STORY\s*[／\/]?\s*/,"");
var box=document.createElement("div");box.id="nvInfo";box.className="sheet plain";box.style.cssText="margin-top:10px";
var rows=[];if(cat)rows.push(["ジャンル",cat]);rows.push(["エピソード","全"+heads.length+"章"]);rows.push(["文字数","約"+(Math.round(n/100)*100).toLocaleString()+"字"]);rows.push(["よむ時間","約"+m+"分"]);
var t='<h3 style="margin:0 0 6px">作品情報</h3><dl style="margin:0;display:grid;grid-template-columns:max-content 1fr;gap:4px 14px;font-size:15px;line-height:1.7">';
rows.forEach(function(r){t+='<dt style="font-weight:700;color:#55602A">'+r[0]+'</dt><dd style="margin:0">'+r[1].replace(/&/g,"&amp;").replace(/</g,"&lt;")+'</dd>'});
box.innerHTML=t+'</dl>';
var lead=document.querySelector(".gl-lead");
if(lead&&!lead.querySelector(".nv-ab")){var ab=document.createElement("b");ab.className="nv-ab";ab.style.cssText="display:block;font-size:13px;letter-spacing:.08em;color:#55602A;margin-bottom:2px";ab.textContent="あらすじ";lead.insertBefore(ab,lead.firstChild)}
nav.parentNode.insertBefore(box,nav);
var h3=nav.querySelector("h3");if(h3)h3.textContent="エピソード一覧";
}catch(e){}})
})();

/* v1132: 小説の読んだ きろく(この端末だけ)。novels.html の「続きから読む」に使う */
(function(){try{var f=(location.pathname.split("/").pop()||"");if(!/^novel/.test(f)||f==="novels.html")return;
var mx=0,tm=null;function save(){try{var o=JSON.parse(localStorage.getItem("bm-nread")||"{}");if(typeof o!=="object"||!o)o={};var p=Math.max(mx,(o[f]&&o[f].p)||0);o[f]={p:Math.round(p*100)/100,t:Date.now()};localStorage.setItem("bm-nread",JSON.stringify(o))}catch(e){}}
function calc(){var d=document.documentElement,h=d.scrollHeight-innerHeight;var p=h>0?(scrollY+innerHeight*0.2)/(h+innerHeight*0.2):1;if(p>mx)mx=Math.min(1,p);clearTimeout(tm);tm=setTimeout(save,600)}
addEventListener("scroll",calc,{passive:true});addEventListener("pagehide",save);setTimeout(calc,1500)}catch(e){}})();

/* しおり: 「ここまで読んだ」を押すと、この端末に保存。次に開いたとき、つづきから読める */
(function(){
var secs=document.querySelectorAll('section[aria-labelledby]');if(!secs.length)return;
var K="bm-shiori:"+location.pathname.split("/").pop(),cur=-1;
try{var v=localStorage.getItem(K);if(v!==null)cur=parseInt(v,10)}catch(e){}
function title(i){var h=secs[i].querySelector(".t");return h?h.textContent.trim():"第"+(i+1)+"章"}
var btns=[];
function paint(){btns.forEach(function(b,i){var on=i===cur;b.textContent=on?"しおり中（ここまで読んだ）":"ここまで読んだ";b.setAttribute("aria-pressed",on?"true":"false");b.style.background=on?"#5E7A1E":"transparent";b.style.color=on?"#fff":"#5E7A1E"});
if(box){box.style.display=cur>=0&&secs[cur]?"block":"none";if(cur>=0&&secs[cur])lnk.textContent="つづきから よむ：「"+title(cur)+"」"}}
var box=document.createElement("div"),lnk=document.createElement("a"),clr=document.createElement("button");
box.className="sheet plain";box.style.cssText="margin-top:10px;display:none";
box.innerHTML='<h3 style="margin:0 0 6px">しおり</h3>';
lnk.href="#";lnk.style.cssText="font-size:16px;font-weight:700;display:inline-block;min-height:40px;line-height:40px";
lnk.onclick=function(e){e.preventDefault();if(secs[cur])secs[cur].scrollIntoView({behavior:"smooth",block:"end"})};
clr.type="button";clr.textContent="しおりを消す";clr.style.cssText="font:inherit;font-size:14px;min-height:40px;margin-left:12px;padding:4px 12px;border-radius:999px;border:2px solid #5E7A1E;background:transparent;color:#5E7A1E;cursor:pointer";
clr.onclick=function(){cur=-1;try{localStorage.removeItem(K)}catch(e){}paint()};
box.appendChild(lnk);box.appendChild(clr);
var nav=document.querySelector('nav[aria-label="もくじ"]');if(nav)nav.parentNode.insertBefore(box,nav.nextSibling);
secs.forEach(function(s,i){var b=document.createElement("button");b.type="button";
b.style.cssText="font:inherit;font-size:15px;min-height:44px;margin:8px 0 4px;padding:4px 16px;border-radius:999px;border:2px solid #5E7A1E;font-weight:700;cursor:pointer";
b.onclick=function(){cur=i;try{localStorage.setItem(K,String(i))}catch(e){}paint()};
s.appendChild(b);btns.push(b)});
paint();
/* 一覧の「続きから読む」から来たとき(#shiori)は、しおりの章へ直接とぶ */
if(location.hash==="#shiori"&&cur>=0&&secs[cur])setTimeout(function(){secs[cur].scrollIntoView({block:"start"})},400);
})();

/* 章ごとの「リンクをコピー」: 友だちに「この章から読んで」と教えやすくする */
(function(){
var secs=document.querySelectorAll('section[aria-labelledby]');if(!secs.length)return;
var st=document.createElement("style");st.textContent="section[aria-labelledby]>h2[id]{scroll-margin-top:16px}";document.head.appendChild(st);
function copy(txt,done){
 function fb(){try{var a=document.createElement("textarea");a.value=txt;a.setAttribute("readonly","");a.style.cssText="position:fixed;left:-999px;top:0;opacity:0";document.body.appendChild(a);a.select();var ok=document.execCommand("copy");document.body.removeChild(a);done(ok)}catch(e){done(false)}}
 try{if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(txt).then(function(){done(true)},fb);return}}catch(e){}
 fb()}
[].forEach.call(secs,function(s){var h=s.querySelector("h2[id]");if(!h||h.parentNode!==s)return;
 var b=document.createElement("button");b.type="button";b.textContent="この章の リンクを コピー";
 b.style.cssText="font:inherit;font-size:13px;min-height:36px;margin:2px 0 0;padding:2px 12px;border-radius:999px;border:2px solid #5E7A1E;background:transparent;color:#5E7A1E;font-weight:700;cursor:pointer";
 b.onclick=function(){var u=location.href.split("#")[0]+"#"+h.id;copy(u,function(ok){b.textContent=ok?"コピーしたよ":"コピーできなかったよ";setTimeout(function(){b.textContent="この章の リンクを コピー"},1800)})};
 h.parentNode.insertBefore(b,h.nextSibling)});
})();

/* 章のおわりに「← まえの 章 / つぎの 章 →」(ないページにも、おなじ形で足す) */
(function(){
var cs=document.createElement("style");cs.textContent=".chnav{padding-right:36px;align-items:center}.chnav a{display:inline-flex;align-items:center;min-height:44px;padding:4px 14px;border:2px solid #5E7A1E;border-radius:999px;color:#5E7A1E!important;background:rgba(255,255,255,.85);font-weight:700;text-decoration:none!important;font-size:14px}";document.head.appendChild(cs);
var secs=[].filter.call(document.querySelectorAll('section[aria-labelledby]'),function(s){var h=s.querySelector("h2[id]");return h&&/^n\d+$/.test(h.id)&&h.parentNode===s});
if(secs.length<2)return;
var ato=document.querySelector('section[aria-labelledby="ato"],section[aria-labelledby="atogaki"]');
secs.forEach(function(s,i){if(s.querySelector(".chnav"))return;
 var p=secs[i-1],n=secs[i+1]||ato;
 var d=document.createElement("p");d.className="chnav";d.style.cssText="display:flex;justify-content:space-between;gap:10px;margin:14px 0 0;font-size:15px";
 function mk(sec,txt){var a=document.createElement("a");a.href="#"+sec.getAttribute("aria-labelledby");a.textContent=txt;return a}
 d.appendChild(p?mk(p,"← まえの 章"):document.createElement("span"));
 if(n)d.appendChild(mk(n,n===ato?"あとがき →":"つぎの 章 →"));
 s.appendChild(d)});
})();

/* 「あと 約N分」: いま読んでいる場所から、おわりまでの目安(1分=500字) */
(function(){
var art=document.querySelectorAll("article.sheet");if(!art.length)return;
var len=0;[].forEach.call(art,function(a){len+=(a.textContent||"").length});if(len<3000)return;
var el=document.createElement("div");el.setAttribute("aria-hidden","true");
el.style.cssText="position:fixed;left:10px;bottom:10px;z-index:40;background:rgba(255,255,255,.92);color:#5E7A1E;border:2px solid #5E7A1E;border-radius:999px;padding:3px 12px;font-size:12px;font-weight:700;pointer-events:none;display:none";
document.body.appendChild(el);var tk=false;
function upd(){tk=false;var de=document.documentElement,max=de.scrollHeight-innerHeight;if(max<=0)return;var p=Math.min(1,Math.max(0,(window.pageYOffset||de.scrollTop)/max));
 if(p<0.02){el.style.display="none";return}
 var m=Math.ceil(len*(1-p)/500);el.textContent=m<=0?"もうすぐ おわり":"あと 約"+m+"分";el.style.display="block"}
addEventListener("scroll",function(){if(!tk){tk=true;requestAnimationFrame(upd)}},{passive:true});
})();

/* 検索から来たとき: さがしたことばに しるし(マーカー)をつけて、そこまで進む */
(function(){
var h=null;try{h=JSON.parse(sessionStorage.getItem("bm-hl")||"null");sessionStorage.removeItem("bm-hl")}catch(e){}
if(!h||!h.q||Date.now()-h.t>60000)return;
var f=location.pathname.split("/").pop()||"";if(h.p!==f)return;
var q=String(h.q).toLowerCase();if(q.length<1)return;
var roots=document.querySelectorAll("article.sheet");
for(var i=0;i<roots.length;i++){var w=document.createTreeWalker(roots[i],NodeFilter.SHOW_TEXT,null);var n;
 while((n=w.nextNode())){var k=n.nodeValue.toLowerCase().indexOf(q);if(k<0)continue;
  var par=n.parentNode;if(par&&/^(SCRIPT|STYLE|BUTTON)$/.test(par.nodeName))continue;
  var r=n.splitText(k);r.splitText(q.length);var m=document.createElement("mark");m.style.cssText="background:#FFE680;color:inherit;border-radius:3px;padding:0 1px";
  r.parentNode.replaceChild(m,r);m.appendChild(r);
  setTimeout(function(){m.scrollIntoView({block:"center"})},500);return}}
})();

/* 小説のおわりに「まえの話 / つぎの話」(一覧のならびの、となりの話) */
(function(){
var f=location.pathname.split("/").pop();if(!/^novel[\w]*\.html$/.test(f)||f==="novels.html")return;
var arts=document.querySelectorAll("article.sheet");if(!arts.length)return;
var host=arts[arts.length-1].parentNode;
try{fetch("novels.html").then(function(r){return r.text()}).then(function(tx){
 var d=new DOMParser().parseFromString(tx,"text/html"),cs=[].slice.call(d.querySelectorAll(".ncard")),L=[];
 cs.forEach(function(c){var a=c.querySelector('a[href^="novel"]');if(!a)return;var h=a.getAttribute("href").split("#")[0];var t=c.querySelector("h3");L.push([h,t?t.textContent.replace(/\s+/g," ").trim():h])});
 var i=-1;for(var j=0;j<L.length;j++)if(L[j][0]===f){i=j;break}if(i<0)return;
 var box=document.createElement("nav");box.setAttribute("aria-label","となりの話");box.style.cssText="display:flex;gap:8px;flex-wrap:wrap;justify-content:center;margin:18px 0 6px";
 function mk(x,lab){var a=document.createElement("a");a.href=x[0];a.textContent=lab+" "+x[1].slice(0,24);a.style.cssText="flex:1 1 150px;max-width:260px;min-height:44px;display:flex;align-items:center;justify-content:center;text-align:center;padding:6px 12px;border-radius:14px;border:2px solid #5E7A1E;color:#5E7A1E;background:#fff;font-weight:700;font-size:14px;text-decoration:none";box.appendChild(a)}
 if(i>0)mk(L[i-1],"◀ まえの話");if(i<L.length-1)mk(L[i+1],"つぎの話 ▶");
 if(box.childNodes.length)host.insertBefore(box,arts[arts.length-1].nextSibling)
}).catch(function(){})}catch(e){}
})();
