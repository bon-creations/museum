(function(){
"use strict";
if(window.BM_AU||window.BM_NO_AUTOUPDATE||!window.fetch||location.protocol==="file:")return;
window.BM_AU=1;
var VK="bm-ver",RK="bm-auto-reload-version",busy=false,last=0,pending=0,INTERVAL=120000,SCRIPT_URL=document.currentScript&&document.currentScript.src||location.href;
function num(v){var a=String(v||"").trim().split("-");return Number(a[a.length-1])||0}
function get(){try{return Number(localStorage.getItem(VK))||0}catch(e){return 0}}
function put(n){try{localStorage.setItem(VK,String(n))}catch(e){}}
function active(){var e=document.activeElement;return !!(e&&(/^(INPUT|TEXTAREA|SELECT)$/.test(e.tagName)||e.isContentEditable))||window.BM_GAME_ACTIVE===true}
function clear(){return window.caches&&caches.keys?caches.keys().then(function(a){return Promise.all(a.map(function(k){return caches.delete(k)}))}).catch(function(){}):Promise.resolve()}
function workers(){return navigator.serviceWorker&&navigator.serviceWorker.getRegistrations?navigator.serviceWorker.getRegistrations().then(function(a){return Promise.all(a.map(function(r){return r.update().catch(function(){})}))}).catch(function(){}):Promise.resolve()}
function reload(n){
 if(busy)return;
 if(active()){pending=n;return}
 busy=true;
 var o=document.createElement("div");
 o.id="bm-auto-update";o.setAttribute("role","status");o.setAttribute("aria-live","polite");
 o.style.cssText="position:fixed;inset:0;z-index:2147483647;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px;padding:24px;background:#F1E4CC;color:#2E241C;font:700 17px/1.7 sans-serif;text-align:center";
 var im=document.createElement("img");im.alt="にじの更新中";im.decoding="async";
 im.src=new URL("bp_updating.webp",SCRIPT_URL).href;
 im.style.cssText="display:block;width:min(360px,82vw);max-height:58vh;object-fit:contain;border-radius:12px";
 im.onerror=function(){im.style.display="none"};
 var msg=document.createElement("p");msg.textContent="新しい版が届いたぞ。ボンたちが資料を整えておる。少し待つのだ。";
 msg.style.cssText="max-width:32em;margin:0;padding:0;font:700 16px/1.8 sans-serif;color:#2E241C";
 o.appendChild(im);o.appendChild(msg);document.body.appendChild(o);
 try{sessionStorage.setItem(RK,String(n))}catch(e){}
 Promise.all([clear(),workers()]).then(function(){put(n);var u=new URL(location.href);u.searchParams.set("__bon_update",String(n));u.searchParams.set("__bon_time",String(Date.now()));setTimeout(function(){location.replace(u.href)},500)}).catch(function(){busy=false;o.remove()});
}
function check(force){if(busy||document.hidden)return;var now=Date.now();if(!force&&now-last<15000)return;last=now;fetch("./version.txt?auto_update="+now,{cache:"no-store"}).then(function(r){if(!r.ok)throw Error("version check failed");return r.text()}).then(function(t){var n=num(t);if(!n)return;var old=get();if(!old||n>old){var tried="";try{tried=sessionStorage.getItem(RK)||""}catch(e){}if(tried!==String(n)){reload(n);return}put(n)}else if(n<old)put(n);if(pending&&!active()){var p=pending;pending=0;reload(p)}}).catch(function(){})}
window.BM_CHECK_UPDATE=function(){check(true)};
window.addEventListener("load",function(){check(true)});
window.addEventListener("pageshow",function(){check(true)});
window.addEventListener("focus",function(){check(true)});
document.addEventListener("visibilitychange",function(){if(!document.hidden)check(true)});
document.addEventListener("focusout",function(){if(pending)setTimeout(function(){check(true)},1200)});
setInterval(function(){check(false)},INTERVAL);
})();