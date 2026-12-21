/* houseonly.js — ホームに おいた「ボンたちのおうち」(?app=house)では、おうちだけを ひらく */
(function(){try{
var on=/[?&]app=house(?:&|$)/.test(location.search);try{if(on)sessionStorage.setItem("ohOnly","1");else if(sessionStorage.getItem("ohOnly")==="1")on=true}catch(e){}if(!on)return;
document.documentElement.classList.add("oh-only");
var st=document.createElement("style");
st.textContent='.oh-only a[href]:not([href^="#"]):not([href^="house.html"]):not([href^="javascript"]){display:none!important}.oh-only #topTabs,.oh-only #m-nav,.oh-only #bmlogo,.oh-only footer,.oh-only #ohPinBox,.oh-only button[aria-label="もどる"]{display:none!important}';
(document.head||document.documentElement).appendChild(st);
document.addEventListener("click",function(e){var a=e.target&&e.target.closest&&e.target.closest("a[href]");if(!a)return;var h=a.getAttribute("href")||"";if(h[0]==="#"||/^house\.html/.test(h)||/^javascript/.test(h))return;e.preventDefault();e.stopPropagation()},true);

function isHouse(u){try{var x=new URL(u,location.href);return x.origin===location.origin&&/\/(house\.html|bonhome\/(index\.html)?)$/.test(x.pathname)}catch(e){return false}}
try{if(window.navigation&&navigation.addEventListener)navigation.addEventListener("navigate",function(e){if(!e.cancelable)return;if(e.destination&&e.destination.sameDocument)return;if(e.destination&&e.destination.url&&!isHouse(e.destination.url)){e.preventDefault()}})}catch(e){}
try{var wo=window.open;window.open=function(u){if(u&&!isHouse(u))return null;return wo.apply(window,arguments)}}catch(e){}
window.addEventListener("beforeunload",function(){});
/* PC・スマホへのアプリインストール */
var deferred=null;
function installHelp(){
 var ua=navigator.userAgent||"";
 var ios=/iPhone|iPad|iPod/i.test(ua);
 var macSafari=/Macintosh/i.test(ua)&&/Safari/i.test(ua)&&!/Chrome|Chromium|Edg/i.test(ua);
 var android=/Android/i.test(ua);
 var chromium=/Chrome|Chromium|Edg/i.test(ua);
 if(ios){
  alert("この画面をSafariで開き、共有ボタン（□↑）を押して「ホーム画面に追加」を選んでください。表示されない場合は、共有メニューを下へスクロールしてください。");
 }else if(macSafari){
  alert("Safariのメニューバーから「ファイル」→「Dockに追加」を選んでください。");
 }else if(chromium||android){
  alert("ブラウザーのメニューを開き、「アプリをインストール」または「ホーム画面に追加」を選んでください。表示される項目名は端末によって異なります。");
 }else{
  alert("このブラウザーではアプリとして追加する機能を確認できません。Windows・MacではGoogle ChromeまたはMicrosoft Edge、iPhone・iPadではSafariで開いてお試しください。");
 }
}
function installButton(){
 var b=document.getElementById("houseInstallBtn");
 if(!b){
  b=document.createElement("button");b.id="houseInstallBtn";b.type="button";b.textContent="おうちをアプリに追加";
  b.style.cssText="position:fixed;right:16px;bottom:16px;z-index:10001;padding:12px 18px;border:2px solid #2E241C;border-radius:999px;background:#55602A;color:#FFF8EA;font:700 15px sans-serif;box-shadow:0 3px 0 rgba(46,36,28,.3);cursor:pointer";
  document.body.appendChild(b);
  b.addEventListener("click",async function(){
   if(deferred){
    var promptEvent=deferred;deferred=null;
    try{await promptEvent.prompt();await promptEvent.userChoice}catch(e){installHelp()}
    return;
   }
   installHelp();
  });
 }
}
if("serviceWorker" in navigator){window.addEventListener("load",function(){navigator.serviceWorker.register("./house-sw.js",{scope:"./"}).catch(function(e){console.warn("おうちのオフライン準備に失敗:",e)})})}
window.addEventListener("beforeinstallprompt",function(e){e.preventDefault();deferred=e;installButton()});
window.addEventListener("appinstalled",function(){var b=document.getElementById("houseInstallBtn");if(b)b.remove();deferred=null});
if(!((window.matchMedia&&matchMedia("(display-mode: standalone)").matches)||navigator.standalone===true)){
 if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",installButton,{once:true});else installButton();
}
}catch(e){}})();