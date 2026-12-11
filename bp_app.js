/* bp_app.js — ホーム画面アプリ(PWA)で ひらいた ときだけ、ボンペディアの なかに とどめる */
(function(){try{
var app=window.__BPAPP||/[?&]app=1(?:&|$)/.test(location.search)||(window.matchMedia&&window.matchMedia("(display-mode: standalone)").matches)||window.navigator.standalone===true;
if(!app||window.__bpappDone)return;window.__bpappDone=1;
var OK=/^(bp_[^\/]*\.html|bonpedia\.html|shinjitsu\.html)$/;
function page(u){var p=u.pathname.split("/").pop();return p}
function allowed(a){try{var u=new URL(a.getAttribute("href"),location.href);
 if(u.protocol==="javascript:"||u.protocol==="mailto:")return true;
 if(u.origin!==location.origin)return false;
 var p=page(u);return OK.test(p)||(u.pathname===location.pathname&&u.hash!==""&&u.search===location.search)}catch(e){return true}}
/* ボンペディア いがいの ページで ひらいた ときは、トップへ もどす */
if(!OK.test(page(location))&&location.pathname.split("/").pop()!==""){location.replace("bonpedia.html")}
var st=document.createElement("style");st.textContent=
".bpw-bar a.back,.wp-tr a[href='koushin.html'],#topTabs,#bmcopylink,#bmlogo,#bmgear,details.wp-menu .wp-site,.bpw-foot a[href='index.html'],.bpw-foot a[href='koushin.html']{display:none!important}";
st.textContent += "body{padding-block:max(0px,env(safe-area-inset-top)) 20px!important}";document.head.appendChild(st);
function toast(){var t=document.getElementById("bpapp-toast");if(!t){t=document.createElement("div");t.id="bpapp-toast";t.setAttribute("role","status");t.style.cssText="position:fixed;left:12px;right:12px;bottom:18px;z-index:99999;padding:12px 16px;border-radius:12px;background:#2E241C;color:#FFF8EA;font-size:15px;line-height:1.6;text-align:center;box-shadow:0 4px 0 rgba(0,0,0,.25)";t.textContent="このアプリでは ボンペディアの なかだけ 見られるよ。ほかの ページは ブラウザで ひらいてね。";document.body.appendChild(t)}t.style.display="block";clearTimeout(t._h);t._h=setTimeout(function(){t.style.display="none"},3200)}
document.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest("a[href]");if(!a)return;if(app){try{var u=new URL(a.getAttribute("href"),location.href);if(u.origin===location.origin&&OK.test(page(u))){u.searchParams.set("app","1");a.setAttribute("href",u.pathname+u.search+u.hash)}}catch(e){}}if(allowed(a))return;e.preventDefault();e.stopPropagation();toast()},true);
var wo=window.open;window.open=function(u){try{var a=document.createElement("a");a.setAttribute("href",u||"");if(allowed(a))return wo.apply(window,arguments)}catch(e){}toast();return null};
/* サイトの メニュー(博物館へ もどる 一覧)は しまう */
function hideSite(){[].slice.call(document.querySelectorAll("details.wp-menu h4,details.wp-menu summary,details.wp-menu b")).forEach(function(h){if(/サイトの\s*メニュー/.test(h.textContent)){var n=h.closest(".wp-site")||h.parentElement;if(n&&!n.matches("details.wp-menu")){n.style.display="none"}}})}
var k=0;(function tick(){hideSite();if(++k<25)setTimeout(tick,200)})();
}catch(e){}})();
