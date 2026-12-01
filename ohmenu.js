/* ohmenu.js — おへや 第1段階：既存の機能には 触れず、まわりを 足すだけ(新しい保存キーは bm-oh-freq / bm-oh-ac のみ) */
(function(){try{
function $(i){return document.getElementById(i)}
function ls(k){try{return localStorage.getItem(k)}catch(e){return null}}
function ss(k,v){try{localStorage.setItem(k,v)}catch(e){}}
var tabs=document.querySelector(".ohtabs"),panel=document.querySelector(".ohpanel");
if(!tabs||!panel||!window.OhTabs)return;
/* 1) きろく タブ：にっきを まとめる */
var diary=$("ohDiary");
var t=document.createElement("button");t.type="button";t.className="ohtab ohroom";t.setAttribute("role","tab");t.setAttribute("data-t","kiroku");t.setAttribute("aria-selected","false");t.textContent="きろく";
t.addEventListener("click",function(){OhTabs.sel("kiroku",true)});tabs.appendChild(t);
var p=document.createElement("div");p.className="ohpn ohroom";p.setAttribute("data-t","kiroku");p.setAttribute("role","tabpanel");p.setAttribute("aria-label","きろく");p.hidden=true;
var w=document.createElement("div");w.className="ohkiroku";
var kl=document.createElement("div");kl.className="ohkl";
function jump(id,txt){var b=document.createElement("button");b.type="button";b.textContent=txt;b.addEventListener("click",function(){var e=$(id);if(!e)return;e.open=true;e.scrollIntoView({behavior:"smooth",block:"center"})});kl.appendChild(b)}
jump("bdayfold","ボンたちの 1日");jump("hubp-badge","バッジ");
w.appendChild(kl);if(diary)w.appendChild(diary);p.appendChild(w);
var note=panel.querySelector(".ohpnote");panel.insertBefore(p,note||null);
/* 2) よく使う 操作 */
var K="bm-oh-freq",F={};try{F=JSON.parse(ls(K))||{}}catch(e){}
var fq=document.createElement("div");fq.className="ohfreq";fq.hidden=true;panel.parentNode.insertBefore(fq,panel);
function drawF(){var ks=Object.keys(F).filter(function(k){return document.querySelector('.ohpn .ohbtn[data-a="'+k+'"]')}).sort(function(a,b){return F[b]-F[a]}).slice(0,3);
var tot=0;ks.forEach(function(k){tot+=F[k]});if(tot<3||!ks.length){fq.hidden=true;return}
fq.innerHTML="";var s=document.createElement("span");s.textContent="よく つかう";fq.appendChild(s);
ks.forEach(function(k){var src=document.querySelector('.ohpn .ohbtn[data-a="'+k+'"]');var b=document.createElement("button");b.type="button";b.textContent=src.textContent.trim();b.addEventListener("click",function(){src.click()});fq.appendChild(b)});fq.hidden=false}
/* 3) 生活ようす */
var st=document.createElement("div");st.className="ohst";st.setAttribute("aria-live","polite");var tl=$("ohTimeL");if(tl&&tl.parentNode)tl.parentNode.insertBefore(st,tl.nextSibling);
var last="",lastT=0;
var IDS={"おこ":"oko","にこ":"niko","ひょえ":"hyoe","もぐ":"mogu","ねむ":"nemu","てれ":"tere","にじ":"niji"};
function who(){var n=($("ohName")||{}).textContent||"";for(var k in IDS)if(n.indexOf(k)===0)return IDS[k];return null}
function drawS(){var room=$("ohRoom");if(!room||room.hidden){st.innerHTML="";return}
var n=new Date(),slot=window.BonDay?BonDay.slot(n.getHours()):"",id=who(),stg=$("ohStage"),asleep=!!(stg&&stg.classList.contains("asleep"));
var mood="";try{if(window.BonDay&&id){var seed=n.getFullYear()*10000+(n.getMonth()+1)*100+n.getDate()+n.getHours();mood=BonDay.mood(id,slot,seed)}}catch(e){}
var act=asleep?"ねている":(last&&Date.now()-lastT<90000?last:"のんびり すごしている");
var g=$("ohGuest"),guest=g&&g.textContent.trim()&&!g.hidden&&g.offsetParent?" ・ いっしょ":"";
st.innerHTML="";function chip(tx,c){var s=document.createElement("span");if(c)s.className=c;s.textContent=tx;st.appendChild(s)}
if(slot)chip(slot);chip(act+guest,asleep?"z":"");if(mood)chip("きぶん："+mood)}
/* 4) 使ったら とじる(おためし) */
var ac=document.createElement("label");ac.className="ohac";var ci=document.createElement("input");ci.type="checkbox";ci.checked=ls("bm-oh-ac")==="1";ci.addEventListener("change",function(){ss("bm-oh-ac",ci.checked?"1":"0")});ac.appendChild(ci);ac.appendChild(document.createTextNode("ボタンを おしたら パネルを とじる"));panel.parentNode.insertBefore(ac,panel.nextSibling);
document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest(".ohpn .ohbtn[data-a],.ohpn .ohfd[data-f]");if(!b)return;
var a=b.getAttribute("data-a");if(a&&a!=="feedmenu"){F[a]=(F[a]||0)+1;ss(K,JSON.stringify(F))}
last=(b.textContent||"").trim().slice(0,14);lastT=Date.now();
if(b.classList.contains("ohfd"))last=last+" を たべている";
setTimeout(function(){drawF();drawS();if(ci.checked&&a!=="feedmenu"){var on=document.querySelector(".ohtab.on");if(on&&on.getAttribute("aria-selected")==="true")OhTabs.sel(on.getAttribute("data-t"),true)}},60)},true);
setInterval(drawS,4000);document.addEventListener("click",function(){setTimeout(drawS,200)});drawF();drawS();
}catch(e){}})();
