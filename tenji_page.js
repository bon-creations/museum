/* 展示風(絵本・ゲーム・音楽・アート・スタンプ)。ページごとに壁と額の色をかえる。「ふつうの一覧」にもどせる */
(function(){try{
var P=window.TJP_PAGE||(location.pathname.split("/").pop()||"index.html");
var TH={"ehon.html":"ehon","games.html":"games","music.html":"music","art.html":"art","nijibon-stamps.html":"stamp"}[P];
if(!TH)return;
var K="bm-tjpage",H=document.documentElement,view="tenji";
try{var v=localStorage.getItem(K);if(v==="list"||v==="tenji")view=v}catch(e){}
H.setAttribute("data-tjp",TH);
function set(v){view=v;try{localStorage.setItem(K,v)}catch(e){}
H.setAttribute("data-view",v);H.setAttribute("data-tjlist",v);
var b=document.querySelectorAll(".tj-switch button");for(var i=0;i<b.length;i++)b[i].setAttribute("aria-pressed",String(b[i].getAttribute("data-v")===v))}
H.setAttribute("data-view",view);H.setAttribute("data-tjlist",view);
["tenji_room.css?v=6","tenji_page.css?v=2"].forEach(function(h,i){var id="tjpcss"+i;if(!document.getElementById(id)){var l=document.createElement("link");l.id=id;l.rel="stylesheet";l.href=h;document.head.appendChild(l)}});
function txt(e){return(e?e.textContent:"").replace(/\s+/g," ").trim()}
function ytThumb(card){var f=card.querySelector("iframe");if(!f)return"";var m=(f.getAttribute("src")||"").match(/embed\/([\w-]{6,})/);return m?"https://i.ytimg.com/vi/"+m[1]+"/hqdefault.jpg":""}
function rooms(){var R=[],main=document.querySelector("main")||document.body;
if(TH==="ehon"){var it=[].slice.call(document.querySelectorAll(".ehcard")).map(function(c){var a=c.querySelector("h3 a"),im=c.querySelector("img");return a&&{name:txt(a),img:im&&im.getAttribute("src"),href:a.getAttribute("href"),go:"よむ ▶"}}).filter(Boolean);
 if(it.length)R.push({title:"ボンの えほん 展示室",sub:"ひょえボンの えほんを、ずらっと かざったよ。",items:it,anchor:document.querySelector(".ehcard"),flat:1})}
else if(TH==="games"){var it=[].slice.call(document.querySelectorAll("main article.sheet")).map(function(c){var h=c.querySelector("h3");if(!h)return null;var im=c.querySelector("img.shot");return{name:txt(h),img:im&&im.getAttribute("src"),href:h.id?"#"+h.id:"",go:"くわしく ▶",scroll:1}}).filter(Boolean);
 if(it.length)R.push({title:"ボンたちの ゲーム 展示室",sub:"がめんの 額から、あそびたい ゲームを えらんでね。",items:it,anchor:document.querySelector("main article.sheet"),flat:1})}
else if(TH==="music"){var it=[].slice.call(document.querySelectorAll("article.sheet.track")).map(function(c){var h=c.querySelector("h3");if(!h)return null;var im=c.querySelector("figure img");return{name:txt(h),img:(im&&im.getAttribute("src"))||ytThumb(c),href:c.id?"#"+c.id:"",go:"きく ▶",scroll:1}}).filter(Boolean);
 if(it.length)R.push({title:"BON MUSIC 展示室",sub:"ジャケットの 額から、きょくへ とべるよ。",items:it,anchor:document.querySelector("article.sheet.track"),flat:1})}
else{var secs=[].slice.call(main.querySelectorAll(TH==="stamp"?"section.person":"section")).filter(function(s){return s.querySelector("h2")&&s.querySelector("img")});
 secs.forEach(function(s){var items=[].slice.call(s.querySelectorAll("img")).filter(function(im){return!im.closest("svg")&&(im.getAttribute("width")|0)!==24}).map(function(im){var f=im.closest("figure"),cap=f&&f.querySelector("figcaption");return{name:txt(cap)||(im.getAttribute("alt")||"").slice(0,28),img:im.getAttribute("src"),href:im.getAttribute("src"),go:"おおきく ▶"}});
  if(!items.length)return;var intro=s.querySelector(".zintro,.gl-lead");R.push({title:txt(s.querySelector("h2"))+" 展示室",sub:intro?txt(intro):"",items:items,anchor:s,sec:s})})}
return R}
window.addEventListener("DOMContentLoaded",function(){try{
var R=rooms();if(!R.length)return;var n=0;
var first=R[0].anchor;var host=first;while(host.parentNode&&host.parentNode!==(document.querySelector("main")||document.body))host=host.parentNode;
var sw=document.createElement("div");sw.className="tj-switch";sw.setAttribute("role","group");sw.setAttribute("aria-label","見た目のきりかえ");
sw.innerHTML='<button type="button" data-v="tenji">展示室</button><button type="button" data-v="list">ふつうの一覧</button>';
sw.addEventListener("click",function(e){var b=e.target.closest("button");if(b)set(b.getAttribute("data-v"))});
host.parentNode.insertBefore(sw,host);
R.forEach(function(r){var room=document.createElement("section");room.className="tj-room";
var tt=document.createElement("div");tt.className="tj-title";tt.textContent=r.title;room.appendChild(tt);
if(r.sub){var sb=document.createElement("p");sb.className="tj-sub";sb.textContent=r.sub.length>120?r.sub.slice(0,118)+"…":r.sub;room.appendChild(sb)}
var tr=document.createElement("div");tr.className="tj-track";
r.items.forEach(function(it){n++;var sl=document.createElement("div");sl.className="tj-slide";
var a=document.createElement("a");a.className="tj-frame";a.href=it.href||"#";a.setAttribute("aria-label",it.name);
if(it.img){var im=document.createElement("img");im.loading="lazy";im.decoding="async";im.alt="";im.src=it.img;a.appendChild(im)}else{a.innerHTML='<span class="tj-prep">準備中</span>'}
var pl=document.createElement("a");pl.className="tj-plate";pl.href=it.href||"#";pl.innerHTML='<div class="tj-no">展示 No.'+n+'</div><div class="tj-name"></div><div class="tj-go"></div>';
pl.querySelector(".tj-name").textContent=it.name;pl.querySelector(".tj-go").textContent=it.go||"ひらく ▶";
if(it.scroll){[a,pl].forEach(function(x){x.addEventListener("click",function(e){var t=it.href&&it.href.length>1&&document.querySelector(it.href);if(t){e.preventDefault();set("list");setTimeout(function(){t.scrollIntoView({behavior:"smooth",block:"start"})},50)}})})}
sl.appendChild(a);sl.appendChild(pl);tr.appendChild(sl)});
room.appendChild(tr);
var nv=document.createElement("div");nv.className="tj-nav";nv.innerHTML='<button type="button" aria-label="まえへ">◀</button><span aria-live="polite">1 / '+tr.children.length+'</span><button type="button" aria-label="つぎへ">▶</button>';room.appendChild(nv);
var lab=nv.querySelector("span"),bs=nv.querySelectorAll("button");
function idx(){return Math.round(tr.scrollLeft/tr.clientWidth)}
function go(i){i=Math.max(0,Math.min(tr.children.length-1,i));tr.scrollTo({left:i*tr.clientWidth,behavior:"smooth"})}
tr.addEventListener("scroll",function(){lab.textContent=(idx()+1)+" / "+tr.children.length});
bs[0].addEventListener("click",function(){go(idx()-1)});bs[1].addEventListener("click",function(){go(idx()+1)});
if(r.sec){r.sec.classList.add("tjp-orig");r.sec.parentNode.insertBefore(room,r.sec)}else{host.parentNode.insertBefore(room,host)}});
set(view)}catch(e){}});
}catch(e){}})();
