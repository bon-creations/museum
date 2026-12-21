/* bonhome_logo.js v1: おうちの いちばん上に ロゴ。おすと ホームへ。あわせて、ダーク設定+推しボン色でも 文字が うすく ならない ように 直す */
(function(){
"use strict";
var css=document.createElement("style");
css.textContent="#hmLogo{display:flex;align-items:center;justify-content:center;gap:10px;margin:8px auto 4px;padding:6px 14px;min-height:48px;max-width:420px;border:2px solid #55602A;border-radius:999px;background:#FFF8EA;color:#2E241C;text-decoration:none;font-weight:700;font-size:18px;line-height:1.2;-webkit-tap-highlight-color:transparent;cursor:pointer;box-shadow:0 3px 0 rgba(85,96,42,.25)}#hmLogo img{width:34px;height:34px;border-radius:50%;object-fit:cover;flex:none}#hmLogo small{display:block;font-size:10px;letter-spacing:.12em;opacity:.7;font-weight:400}#hmLogo:active{transform:translateY(2px);box-shadow:none}"+
"html.oh-only.oh-only[data-bm-theme] body main :is(h1,h2,h3,h4,h5,p,li,dd,dt,summary,label,small,strong,em,b,figcaption,.sm,.rnaway):not(button *):not(#hmLogo *){color:#2E241C!important;text-shadow:none!important}";
document.head.appendChild(css);
function $(i){return document.getElementById(i)}
function home(e){
  if(e)e.preventDefault();
  var room=$("ohRoom"),back=$("ohBack");
  try{if(room&&!room.hidden&&back)back.click()}catch(x){}
  var n=0;(function t(){var b=$("hmN-home");if(b){b.click();window.scrollTo(0,0);return}if(n++<10)setTimeout(t,120);else{window.scrollTo(0,0)}})();
}
function build(){
  if($("hmLogo"))return;
  var main=document.querySelector("main");if(!main)return;
  var a=document.createElement("a");a.id="hmLogo";a.href="#";a.setAttribute("aria-label","居間へ もどる");
  a.innerHTML='<img src="bc_logo_s.webp" alt="" width="34" height="34"><span><small>BON CREATIONS</small>ボンたちのおうち</span>';
  a.addEventListener("click",home);
  main.insertBefore(a,main.firstChild);
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",build);else build();
})();
(function(){var st=document.createElement("style");st.textContent="#hmN-care{display:none!important}html.oh-only #hmN-oshi{display:none!important}";document.head.appendChild(st)})();
(function(){var NM={oko:"おこ",niko:"にこ",hyoe:"ひょえ",mogu:"もぐ",nemu:"ねむ",tere:"てれ",niji:"にじ"};
function cur(){var o="";try{var a=JSON.parse(localStorage.getItem("bm-oshis")||"[]");o=(a&&a[0])||localStorage.getItem("bm-oshi")||""}catch(e){}return NM[o]?o:""}
function upd(){var b=document.getElementById("hmN-oshi");if(!b)return false;var o=cur();var ic='\u2B50',lb="推しボン";if(o){ic='<img src="icon_bc2_'+o+'_s.png" alt="" width="24" height="24" style="border-radius:50%;display:block">';lb=NM[o]+"ボン"}
b.innerHTML='<span class="i2" aria-hidden="true">'+ic+'</span><span>'+lb+'</span>';return true}
var n=0;(function t(){if(!upd()&&n++<20)setTimeout(t,150)})();
window.addEventListener("bm:oshi-change",function(){setTimeout(upd,50)});window.addEventListener("storage",upd);
document.addEventListener("click",function(){setTimeout(upd,80)},true)})();


