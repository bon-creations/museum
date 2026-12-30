/* 展示風(絵本・ゲーム・音楽・アート・スタンプ)。ページごとに壁と額の色をかえる。「ふつうの一覧」にもどせる */
(function(){try{
var P=window.TJP_PAGE||(location.pathname.split("/").pop()||"index.html");
var TH={"ehon.html":"ehon","games.html":"games","music.html":"music","art.html":"art"}[P];
if(!TH)return;
var K="bm-tjpage",H=document.documentElement,view="real";
try{var v=localStorage.getItem(K);if(v==="list"||v==="tenji"||v==="real")view=v}catch(e){}
H.setAttribute("data-tjp",TH);
function set(v){view=v;try{localStorage.setItem(K,v)}catch(e){}
H.setAttribute("data-view",v==="real"?"list":v);H.setAttribute("data-tjlist",v);
var b=document.querySelectorAll(".tj-switch button");for(var i=0;i<b.length;i++)b[i].setAttribute("aria-pressed",String(b[i].getAttribute("data-v")===v))}
H.setAttribute("data-view",view==="real"?"list":view);H.setAttribute("data-tjlist",view);
["tenji_room.css?v=6","tenji_page.css?v=4"].forEach(function(h,i){var id="tjpcss"+i;if(!document.getElementById(id)){var l=document.createElement("link");l.id=id;l.rel="stylesheet";l.href=h;document.head.appendChild(l)}});
function txt(e){return(e?e.textContent:"").replace(/\s+/g," ").trim()}
function ytThumb(card){var f=card.querySelector("iframe");if(!f)return"";var m=(f.getAttribute("src")||"").match(/embed\/([\w-]{6,})/);return m?"https://i.ytimg.com/vi/"+m[1]+"/hqdefault.jpg":""}

function el(t,c,h){var e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e}
function esc(x){return String(x==null?"":x).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function go(it,e){if(it.ext)return;var t=it.scroll&&it.href&&it.href.length>1&&document.querySelector(it.href);if(t){e.preventDefault();set("list");setTimeout(function(){t.scrollIntoView({behavior:"smooth",block:"start"})},50)}}
function buildReal(R){var box=el("section","rl rl-"+TH);var r=R[0],it=r.items;
if(TH==="games"){box.innerHTML='<div class="rl-top"><span>Today</span><h2>ゲーム</h2></div>';
 var h=it[0];var hero=el("a","rl-hero");hero.href=h.ext||h.href||"#";if(h.ext){hero.target="_blank";hero.rel="noopener"}
 hero.innerHTML=(h.img?'<img src="'+esc(h.img)+'" alt="">':'')+'<div class="rl-hcap"><small>きょうの おすすめ</small><b>'+esc(h.name)+'</b></div>';hero.addEventListener("click",function(e){go(h,e)});box.appendChild(hero);
 box.appendChild(el("h3","rl-sec","ぜんぶの ゲーム"));var ul=el("ul","rl-rows");
 it.forEach(function(g){var li=el("li","rl-row");var a=el("a","rl-ic");a.href=g.href||"#";a.innerHTML=g.img?'<img loading="lazy" src="'+esc(g.img)+'" alt="">':"";a.addEventListener("click",function(e){go(g,e)});
  var mid=el("div","rl-mid",'<b>'+esc(g.name)+'</b><span>'+esc(g.tag||"BON CREATIONS")+'</span><em>'+esc((g.desc||"").slice(0,44))+'</em>');
  var b=el("a","rl-get",g.ext?"あそぶ":"みる");b.href=g.ext||g.href||"#";if(g.ext){b.target="_blank";b.rel="noopener"}b.addEventListener("click",function(e){go(g,e)});
  li.appendChild(a);li.appendChild(mid);li.appendChild(b);ul.appendChild(li)});box.appendChild(ul)}
else if(TH==="music"){var c0=it[0];box.innerHTML='<div class="rl-album"><div class="rl-cover">'+(c0.img?'<img src="'+esc(c0.img)+'" alt="">':'')+'</div><div class="rl-at"><h2>BON MUSIC</h2><p>BON CREATIONS ・ '+it.length+'曲</p></div></div>';
 var ul=el("ol","rl-tracks");it.forEach(function(g,i){var li=el("li","rl-tr");var a=el("a","rl-trl");a.href=g.href||"#";a.innerHTML='<i>'+(i+1)+'</i><span class="rl-tc">'+(g.img?'<img loading="lazy" src="'+esc(g.img)+'" alt="" onerror="this.parentNode.textContent=\'♪\'">':'♪')+'</span><span class="rl-tn"><b>'+esc(g.name)+'</b><em>BON CREATIONS</em></span><u>▶</u>';a.addEventListener("click",function(e){go(g,e)});li.appendChild(a);ul.appendChild(li)});box.appendChild(ul)}
else if(TH==="ehon"){box.innerHTML='<h2 class="rl-bh">ボンの ほんだな</h2>';var sh=el("div","rl-shelf");
 it.forEach(function(g){var a=el("a","rl-book");a.href=g.href;a.innerHTML='<span class="rl-cv">'+(g.img?'<img loading="lazy" src="'+esc(g.img)+'" alt="">':'')+'</span><span class="rl-bt">'+(g.tag?'<small>'+esc(g.tag)+'</small>':'')+esc(g.name)+'</span>';sh.appendChild(a)});box.appendChild(sh);box.appendChild(el("p","rl-bn","ひょうしを おすと、えほんが ひらくよ。"))}
else if(TH==="art"){var all=[];R.forEach(function(rr){rr.items.forEach(function(x){all.push({n:x.name,src:x.img,s:rr.title.replace(/ 展示室$/,"")})})});
 box.innerHTML='<div class="rl-prof"><img src="icon_round_niji.png" alt=""><div><b>ボンちゃんの アート</b><span>@BON_CREATIONS</span></div><dl><dt>'+all.length+'</dt><dd>さくひん</dd></dl></div>';
 var tabs=el("div","rl-tabs"),gr=el("div","rl-grid"),cur=0,names=["すべて"].concat(R.map(function(rr){return rr.title.replace(/ 展示室$/,"")}));
 var likes={};try{likes=JSON.parse(localStorage.getItem("bm-artlike")||"{}")}catch(e){}
 function lb(i,L){var x=L[i];var o=el("div","rl-lb");var on=likes[x.src];o.innerHTML='<div class="rl-lbs"><img src="'+esc(x.src)+'" alt=""><p><b>'+esc(x.n)+'</b><small>'+esc(x.s)+'</small></p><div class="rl-lbn"><button type="button" class="pv">◀</button><button type="button" class="lk" aria-pressed="'+(!!on)+'">'+(on?"♥":"♡")+'</button><button type="button" class="cl">とじる</button><button type="button" class="nx">▶</button></div></div>';
  o.addEventListener("click",function(e){if(e.target===o)o.remove()});
  o.querySelector(".cl").onclick=function(){o.remove()};o.querySelector(".pv").onclick=function(){o.remove();lb((i+L.length-1)%L.length,L)};o.querySelector(".nx").onclick=function(){o.remove();lb((i+1)%L.length,L)};
  var k=o.querySelector(".lk");k.onclick=function(){likes[x.src]=!likes[x.src];try{localStorage.setItem("bm-artlike",JSON.stringify(likes))}catch(e){}k.textContent=likes[x.src]?"♥":"♡";k.setAttribute("aria-pressed",String(!!likes[x.src]))};document.body.appendChild(o)}
 function draw(k){cur=k;[].forEach.call(tabs.children,function(b,i){b.setAttribute("aria-selected",String(i===k))});var L=k===0?all:all.filter(function(x){return x.s===names[k]});gr.innerHTML="";L.forEach(function(x,i){var b=el("button","rl-tile");b.type="button";b.setAttribute("aria-label",x.n);b.innerHTML='<img loading="lazy" src="'+esc(x.src)+'" alt="">'+(likes[x.src]?'<i>♥</i>':'');b.onclick=function(){lb(i,L)};gr.appendChild(b)})}
 names.forEach(function(t,i){var b=el("button","",esc(t));b.type="button";b.onclick=function(){draw(i)};tabs.appendChild(b)});box.appendChild(tabs);box.appendChild(gr);draw(0)}
return box}
function rooms(){var R=[],main=document.querySelector("main")||document.body;
if(TH==="ehon"){var it=[].slice.call(document.querySelectorAll(".ehcard")).map(function(c){var a=c.querySelector("h3 a"),im=c.querySelector("img");var tg=c.querySelector(".tags .tag.on");return a&&{name:txt(a),img:im&&im.getAttribute("src"),href:a.getAttribute("href"),go:"よむ ▶",tag:tg?txt(tg):""}}).filter(Boolean);
 if(it.length)R.push({title:"ボンの えほん 展示室",sub:"ひょえボンの えほんを、ずらっと かざったよ。",items:it,anchor:document.querySelector(".ehcard"),flat:1})}
else if(TH==="games"){var it=[].slice.call(document.querySelectorAll("main article.sheet")).map(function(c){var h=c.querySelector("h3");if(!h)return null;var im=c.querySelector("img.shot");var ps=[].slice.call(c.querySelectorAll("p")).filter(function(p){return!p.classList.contains("oshi")&&!p.classList.contains("fine")&&txt(p).length>6}),g=c.querySelector("a.go[href^=http]"),tg=[].slice.call(c.querySelectorAll(".tags .tag:not(.on):not(.st-upd):not(.st-done):not(.app):not(.wip)")).filter(function(t){return!/^(ブラウザ|スマホ|アプリ|セーブ|じっくり|すぐ遊べる|二次創作|18歳|PC|要望)/.test(txt(t))})[0];return{name:txt(h),img:im&&im.getAttribute("src"),href:h.id?"#"+h.id:"",go:"くわしく ▶",scroll:1,desc:ps[0]?txt(ps[0]):"",ext:g&&g.href,tag:tg?txt(tg):""}}).filter(Boolean);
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
var RL={games:"ストア風",music:"音楽アプリ風",ehon:"ほんだな",art:"イラストSNS風"}[TH];sw.innerHTML='<button type="button" data-v="real">'+RL+'</button><button type="button" data-v="tenji">展示室</button><button type="button" data-v="list">ふつうの一覧</button>';
sw.addEventListener("click",function(e){var b=e.target.closest("button");if(b)set(b.getAttribute("data-v"))});
host.parentNode.insertBefore(sw,host);var rb=buildReal(R);rb.className+=" rl-wrap";host.parentNode.insertBefore(rb,host);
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
