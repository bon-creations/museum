/* bonlight.js — 夜の 電気(💡スイッチ)。夜は はじめから ついている。きえた ままに したい ときは、おして けせるよ */
(function(){try{
var KEY="bm-light",off=false;try{off=localStorage.getItem(KEY)==="0"}catch(e){}
var H=document.documentElement;function sync(){H.classList.toggle("oh-lit",!off);document.querySelectorAll(".ohlightbtn").forEach(function(b){b.setAttribute("aria-pressed",off?"false":"true");b.title=off?"電気を つける":"電気を けす";b.setAttribute("aria-label",b.title)})}
var st=document.createElement("style");
st.textContent=
".oh-lit .ohstage.t-night:not(.asleep) .bhp .pd-n{opacity:.04!important}"+
".oh-lit .ohstage.t-night:not(.asleep) .ohtime{background:rgba(255,205,130,.10)!important}"+
".oh-lit .ohstage.t-night:not(.asleep) .ohtime::after{opacity:.4}"+
".oh-lit .hmst.t-night .bhr .dm-n{opacity:.06!important}.oh-lit .hmst.t-night .dim{background:rgba(70,50,20,.06)!important}"+
".ohlamp{position:absolute;inset:0;pointer-events:none;z-index:2;opacity:0;transition:opacity .5s;background:radial-gradient(ellipse 70% 55% at 50% 4%,rgba(255,226,160,.55),rgba(255,214,140,.22) 45%,transparent 75%);mix-blend-mode:screen}"+
".oh-lit .ohstage.t-night:not(.asleep) .ohlamp,.oh-lit .hmst.t-night .ohlamp{opacity:1}"+
".ohlightbtn{position:absolute;right:3%;top:3%;z-index:6;width:34px;height:34px;padding:0;border-radius:50%;border:2px solid #d9b26b;background:#fff7e6;font-size:17px;line-height:1;cursor:pointer;display:none;align-items:center;justify-content:center;box-shadow:0 1px 4px rgba(0,0,0,.25)}"+
".ohlightbtn[aria-pressed=false]{background:#3b3550;border-color:#6b6590;filter:grayscale(.6)}"+
".ohstage.t-night .ohlightbtn,.hmst.t-night .ohlightbtn{display:flex}";
document.head.appendChild(st);
function setup(){document.querySelectorAll(".ohstage,.hmst").forEach(function(s){if(s.querySelector(".ohlightbtn"))return;var l=document.createElement("div");l.className="ohlamp";l.setAttribute("aria-hidden","true");s.appendChild(l);var b=document.createElement("button");b.type="button";b.className="ohlightbtn";b.textContent="💡";b.addEventListener("click",function(e){e.stopPropagation();off=!off;try{localStorage.setItem(KEY,off?"0":"1")}catch(x){}sync()});s.appendChild(b)});sync()}
setup();new MutationObserver(function(){setup()}).observe(document.body,{childList:true,subtree:true});
}catch(e){}})();
