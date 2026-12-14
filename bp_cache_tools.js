(function(){
"use strict";
var button=document.getElementById("bp-clear-cache");
if(!button)return;
button.addEventListener("click",function(){
 if(!navigator.onLine){alert("最新データの取得にはインターネット接続が必要です。接続してからお試しください。");return}
 if(!confirm("Bonpediaの古いキャッシュを整理して、最新ページを読み込みます。推しボンや保存データは削除しません。よろしいですか？"))return;
 button.disabled=true;button.setAttribute("aria-busy","true");
 var overlay=document.createElement("div");
 overlay.id="bp-cache-update-overlay";overlay.setAttribute("role","status");overlay.setAttribute("aria-live","polite");
 overlay.style.cssText="position:fixed;inset:0;z-index:2147483647;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px;padding:24px;background:#F1E4CC;color:#2E241C;font:700 17px/1.7 sans-serif;text-align:center";
 var img=document.createElement("img");img.alt="にじの更新中";img.decoding="async";img.loading="eager";img.fetchPriority="high";img.style.cssText="display:block;width:min(360px,82vw);max-height:58vh;object-fit:contain;border-radius:12px";
 var msg=document.createElement("p");msg.textContent="新しい版が届いたぞ。ボンたちが資料を整えておる。少し待つのだ。";msg.style.cssText="max-width:32em;margin:0;padding:0;font:700 16px/1.8 sans-serif;color:#2E241C";
 overlay.appendChild(img);overlay.appendChild(msg);document.body.appendChild(overlay);
 var imageReady=new Promise(function(resolve){var done=false,timer=setTimeout(finish,4500);function finish(){if(done)return;done=true;clearTimeout(timer);resolve()}img.onload=finish;img.onerror=finish;var u=new URL("./bp_updating.webp",location.href);u.searchParams.set("v","1707");img.src=u.href});
 var cacheTask=window.caches&&caches.keys?caches.keys().then(function(keys){return Promise.all(keys.filter(function(k){return k.indexOf("bonpedia-pwa-")===0}).map(function(k){return caches.delete(k)}))}):Promise.resolve();
 var workerTask=navigator.serviceWorker&&navigator.serviceWorker.getRegistrations?navigator.serviceWorker.getRegistrations().then(function(regs){return Promise.all(regs.filter(function(reg){var w=reg.active||reg.waiting||reg.installing;return w&&w.scriptURL&&new URL(w.scriptURL).pathname.endsWith("/bp_sw.js")}).map(function(reg){return reg.unregister()}))}):Promise.resolve();
 Promise.all([imageReady,cacheTask,workerTask]).then(function(){var u=new URL(location.href);u.searchParams.set("__bp_cache_clear","1707");u.searchParams.set("__bp_cache_time",String(Date.now()));setTimeout(function(){location.replace(u.href)},700)}).catch(function(){button.disabled=false;button.removeAttribute("aria-busy");overlay.remove();alert("キャッシュ整理に失敗しました。通常の更新をお試しください。")});
});
})();