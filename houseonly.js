/* houseonly.js — ホームに おいた「ボンたちのおうち」(?app=house)では、おうちだけを ひらく */
(function(){try{
var on=/[?&]app=house(?:&|$)/.test(location.search);try{if(on)sessionStorage.setItem("ohOnly","1");else if(sessionStorage.getItem("ohOnly")==="1")on=true}catch(e){}if(!on)return;
document.documentElement.classList.add("oh-only");
var st=document.createElement("style");
st.textContent='.oh-only a[href]:not([href^="#"]):not([href^="house.html"]):not([href^="javascript"]){display:none!important}.oh-only #topTabs,.oh-only #m-nav,.oh-only #bmlogo,.oh-only footer,.oh-only #ohPinBox,.oh-only button[aria-label="もどる"]{display:none!important}';
(document.head||document.documentElement).appendChild(st);
document.addEventListener("click",function(e){var a=e.target&&e.target.closest&&e.target.closest("a[href]");if(!a)return;var h=a.getAttribute("href")||"";if(h[0]==="#"||/^house\.html/.test(h)||/^javascript/.test(h))return;e.preventDefault();e.stopPropagation()},true);

function isHouse(u){try{var x=new URL(u,location.href);return x.origin===location.origin&&/\/house\.html$/.test(x.pathname)}catch(e){return false}}
try{if(window.navigation&&navigation.addEventListener)navigation.addEventListener("navigate",function(e){if(!e.cancelable)return;if(e.destination&&e.destination.url&&!isHouse(e.destination.url)){e.preventDefault()}})}catch(e){}
try{var wo=window.open;window.open=function(u){if(u&&!isHouse(u))return null;return wo.apply(window,arguments)}}catch(e){}
window.addEventListener("beforeunload",function(){});
}catch(e){}})();
