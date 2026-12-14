/* houseonly.js — ホームに おいた「ボンたちのおうち」(?app=house)では、おうちだけを ひらく */
(function(){try{
if(!/[?&]app=house(?:&|$)/.test(location.search))return;
document.documentElement.classList.add("oh-only");
var st=document.createElement("style");
st.textContent='.oh-only a[href]:not([href^="#"]):not([href^="house.html"]):not([href^="javascript"]){display:none!important}.oh-only #topTabs,.oh-only #m-nav,.oh-only #bmlogo,.oh-only footer,.oh-only #ohPinBox{display:none!important}';
(document.head||document.documentElement).appendChild(st);
document.addEventListener("click",function(e){var a=e.target&&e.target.closest&&e.target.closest("a[href]");if(!a)return;var h=a.getAttribute("href")||"";if(h[0]==="#"||/^house\.html/.test(h)||/^javascript/.test(h))return;e.preventDefault();e.stopPropagation()},true);
}catch(e){}})();
