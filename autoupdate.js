/* BON CREATIONS 共通自動更新 v2
   起動・復帰・フォーカス・定期確認で最新版を検出し、古いアプリを自動更新する。 */
(function(){
"use strict";
if(window.BM_AU||window.BM_NO_AUTOUPDATE||!window.fetch||location.protocol==="file:")return;
window.BM_AU=1;
var VERSION_KEY="bm-ver",RELOAD_KEY="bm-auto-reload-version",busy=false,lastCheck=0,pending=0;
var INTERVAL=2*60*1000;
function versionNumber(v){var a=String(v||"").trim().split("-");return Number(a[a.length-1])||0}
function stored(){try{return Number(localStorage.getItem(VERSION_KEY))||0}catch(e){return 0}}
function save(n){try{localStorage.setItem(VERSION_KEY,String(n))}catch(e){}}
function hasActiveWork(){
 var el=document.activeElement;
 if(el&&(/^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName)||el.isContentEditable))return true;
 if(window.BM_GAME_ACTIVE===true)return true;
 return false;
}
function clearCaches(){
 if(!window.caches||!caches.keys)return Promise.resolve();
 return caches.keys().then(function(keys){return Promise.all(keys.map(function(k){return caches.delete(k)}))}).catch(function(){});
}
function updateWorker(){
 if(!navigator.serviceWorker||!navigator.serviceWorker.getRegistrations)return Promise.resolve();
 return navigator.serviceWorker.getRegistrations().then(function(regs){
  return Promise.all(regs.map(function(reg){return reg.update().catch(function(){})}));
 }).catch(function(){});
}
function show(){
 var old=document.getElementById("bm-auto-update");if(old)old.remove();
 var box=document.createElement("div");box.id="bm-auto-update";box.setAttribute("role","status");box.setAttribute("aria-live","polite");
 box.style.cssText="position:fixed;inset:0;z-index:2147483647;display:flex;align-items:center;justify-content:center;flex-direction:column;gap:12px;padding:20px;background:#F1E4CC;color:#2E241C;font:700 17px/1.7 sans-serif;text-align:center";
 var p=document.createElement("p");p.textContent="新しい版が届いたぞ。ボンたちが資料を整えておる。少し待つのだ。";box.appendChild(p);document.body.appendChild(box);
}
function reloadLatest(n,manual){
 if(busy)return;
 if(!manual&&hasActiveWork()){pending=n;return}
 busy=true;show();
 try{sessionStorage.setItem(RELOAD_KEY,String(n))}catch(e){}
 Promise.all([clearCaches(),updateWorker()]).then(function(){
  save(n);
  var u=new URL(location.href);
  u.searchParams.set("__bon_update",String(n));
  u.searchParams.set("__bon_time",String(Date.now()));
  setTimeout(function(){location.replace(u.href)},500);
 }).catch(function(){
  busy=false;var box=document.getElementById("bm-auto-update");if(box)box.remove();
 });
}
function check(force){
 if(busy||document.hidden)return;
 var now=Date.now();if(!force&&now-lastCheck<15000)return;lastCheck=now;
 fetch("./version.txt?auto_update="+now,{cache:"no-store"}).then(function(r){if(!r.ok)throw new Error("version check failed");return r.text()}).then(function(t){
  var n=versionNumber(t);if(!n)return;
  var old=stored();
  if(force){reloadLatest(n,true);return}
  if(!old||n>old){
   var attempted="";try{attempted=sessionStorage.getItem(RELOAD_KEY)||""}catch(e){}
   if(attempted!==String(n)){reloadLatest(n,false);return}
   save(n);
  }else if(n<old){save(n)}
  if(pending&& !hasActiveWork()){var p=pending;pending=0;reloadLatest(p,false)}
 }).catch(function(){});
}
window.BM_CHECK_UPDATE=function(){check(true)};
window.addEventListener("load",function(){check(false)});
window.addEventListener("pageshow",function(){check(false)});
window.addEventListener("focus",function(){check(false)});
document.addEventListener("visibilitychange",function(){if(!document.hidden)check(true)});
document.addEventListener("focusout",function(){if(pending)setTimeout(function(){check(true)},1200)});
setInterval(function(){check(false)},INTERVAL);
})();