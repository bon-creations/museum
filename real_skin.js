/* 本物風の見た目(はじめての方へ=ヘルプセンター / つくった人=プロフィール / じぶんの きろく=設定 / トップ=入館チケット) */
(function(){try{
var P=window.RS_PAGE||(/\/bonhome\/?(index\.html)?$/.test(location.pathname)?"bonhome.html":(location.pathname.split("/").pop()||"index.html"));
var SK={"hajimete.html":"help","creators.html":"prof","mine.html":"set","index.html":"top","news.html":"news","koushin.html":"upd","nenpyou.html":"tl","wallpaper.html":"wp","bon-test.html":"test","talk.html":"chat","events.html":"cal","oshi.html":"fan","card.html":"idc","letter.html":"mail","search.html":"srch","sleep.html":"zzz","baito.html":"job","job.html":"job","bonhome.html":"home","gallery.html":"alb","special.html":"spc","patrol.html":"rpt","sukimono.html":"prf2","tour.html":"trv","yobikata.html":"ctc","shiritori.html":"cht2","punicare.html":"pet","instinct.html":"hlp2","bon-central.html":"dash","nanabon.html":"dex"}[P];
if(!SK)return;
var H=document.documentElement,K="bm-skin",on=true;
try{on=localStorage.getItem(K)!=="off"}catch(e){}
function apply(){if(on)H.setAttribute("data-skin",SK);else H.removeAttribute("data-skin");var b=document.getElementById("rsToggle");if(b){b.textContent=on?"ふつうの 見た目にする":"本物風にする";b.setAttribute("aria-pressed",String(on))}var t=document.getElementById("rsTicket");if(t)t.style.display=(on&&SK==="top")?"":"none"}
if(!document.getElementById("rscss")){var l=document.createElement("link");l.id="rscss";l.rel="stylesheet";l.href="real_skin.css?v=12";document.head.appendChild(l)}
apply();
function el(t,c,h){var e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e}
window.addEventListener("DOMContentLoaded",function(){try{
var main=document.querySelector("main")||document.body;
var tg=el("button","rs-toggle");tg.type="button";tg.id="rsToggle";tg.addEventListener("click",function(){on=!on;try{localStorage.setItem(K,on?"on":"off")}catch(e){}apply()});
if(SK==="help"){
 var bar=el("div","rs-search",'<label for="rsq">しつもんを さがす</label><input id="rsq" type="search" autocomplete="off" placeholder="たとえば: ゲーム・音楽・ボンとは" ><p id="rsn" aria-live="polite"></p>');
 var hd=main.querySelector("header");(hd||main).insertAdjacentElement("afterend",bar);bar.appendChild(tg);
 var q=bar.querySelector("input"),n=bar.querySelector("#rsn");
 q.addEventListener("input",function(){var w=q.value.trim().toLowerCase(),ds=document.querySelectorAll("main details"),hit=0;
  ds.forEach(function(d){var m=!w||d.textContent.toLowerCase().indexOf(w)>=0;d.classList.toggle("rs-hide",!m);if(m&&w){hit++;d.open=true}});
  n.textContent=w?hit+"件 みつかったよ":""})}
else if(SK==="prof"){
 var card=el("section","rs-prof",'<img src="boncreations_logo.png" alt=""><div class="rs-pn"><b>BON CREATIONS</b><span>@irodori_Bon ・ @irodoribon</span><p>想像力を、かたちに。ボンたちと つくる 創作ブランド。</p></div>');
 var hd2=main.querySelector("header");(hd2||main).insertAdjacentElement("afterend",card);card.appendChild(tg)}
else if(SK==="set"){
 var hd3=main.querySelector("header");var s=el("div","rs-setbar");s.appendChild(tg);(hd3||main).insertAdjacentElement("afterend",s)}
else if(SK==="news"||SK==="upd"||SK==="tl"||SK==="wp"||SK==="test"||SK==="chat"||SK==="cal"||SK==="fan"||SK==="idc"||SK==="mail"||SK==="srch"||SK==="zzz"||SK==="job"||SK==="home"||SK==="alb"||SK==="spc"||SK==="rpt"||SK==="prf2"||SK==="trv"||SK==="ctc"||SK==="cht2"||SK==="pet"||SK==="hlp2"||SK==="dash"||SK==="dex"){var hd4=main.querySelector("header");var s4=el("div","rs-setbar");s4.appendChild(tg);if(hd4)hd4.insertAdjacentElement("afterend",s4);else main.insertBefore(s4,main.firstChild);
 var lab={news:"通知",upd:"バージョン履歴",tl:"タイムライン",wp:"壁紙",test:"診断",chat:"トーク"}[SK];var kk=main.querySelector(".kicker");if(kk&&!kk.dataset.o){kk.dataset.o=kk.textContent}}
else if(SK==="top"){
 var d=new Date(),ds2=d.getFullYear()+"."+("0"+(d.getMonth()+1)).slice(-2)+"."+("0"+d.getDate()).slice(-2);
 var t=el("section","rs-ticket",'<div class="rs-tl"><small>ADMIT ONE</small><b>入館チケット</b><span>ボンちゃんの 小さな博物館</span></div><div class="rs-tr"><small>DATE</small><b>'+ds2+'</b><em>ようこそ！</em></div>');t.id="rsTicket";
 main.insertBefore(t,main.firstChild);t.appendChild(tg)}
apply()}catch(e){}});
}catch(e){}})();
