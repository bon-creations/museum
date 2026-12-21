(function(){
"use strict";
if(window.BM_AU||window.BM_NO_AUTOUPDATE||!window.fetch||location.protocol==="file:")return;
window.BM_AU=1;

/* ブラウザ版・ホーム画面アプリ版は、同じ version.txt と共通の更新記録を使う */
var VK="bm-ver",RK="bm-auto-reload-version";
var busy=false,last=0,pending=0,INTERVAL=120000;
var SCRIPT_URL=document.currentScript&&document.currentScript.src||location.href;

function num(v){var a=String(v||"").trim().split("-");return Number(a[a.length-1])||0}
function pageVersion(){
 var m=document.querySelector('meta[name="site-version"]');
 return m?num(m.getAttribute("content")):0;
}
function pageBuild(){
 var m=document.querySelector('meta[name="site-build"]');
 return m?String(m.getAttribute("content")||""):"";
}
function probePublishedBuild(){
 var u=new URL(location.href);
 u.searchParams.set("__bm_build_probe",String(Date.now()));
 return fetch(u.href,{cache:"no-store",credentials:"same-origin"})
  .then(function(r){if(!r.ok)throw Error("build probe failed");return r.text()})
  .then(function(html){
   var m=html.match(/<meta\s+name=["']site-build["']\s+content=["']([^"']+)["']/i);
   if(!m)m=html.match(/<meta\s+content=["']([^"']+)["']\s+name=["']site-build["']/i);
   return m?m[1]:"";
  });
}
function probePublishedVersion(){
 var u=new URL(location.href);
 u.searchParams.set("__bm_probe",String(Date.now()));
 return fetch(u.href,{cache:"no-store",credentials:"same-origin"})
  .then(function(r){if(!r.ok)throw Error("page probe failed");return r.text()})
  .then(function(html){
   var m=html.match(/<meta\s+name=["']site-version["']\s+content=["']([^"']+)["']/i);
   if(!m)m=html.match(/<meta\s+content=["']([^"']+)["']\s+name=["']site-version["']/i);
   return m?num(m[1]):0;
  });
}
function get(k){try{return Number(localStorage.getItem(k))||0}catch(e){return 0}}
function put(k,n){try{localStorage.setItem(k,String(n))}catch(e){}}
function active(){
 var e=document.activeElement;
 return !!(e&&(/^(INPUT|TEXTAREA|SELECT)$/.test(e.tagName)||e.isContentEditable))||window.BM_GAME_ACTIVE===true;
}

/* キャッシュ全消去は行わない。各Service Worker自身に旧キャッシュの整理を任せる */
function waitForWorker(worker){
 if(!worker||worker.state==="activated"||worker.state==="redundant")return Promise.resolve();
 return new Promise(function(resolve){
  var done=false,timer=setTimeout(finish,5000);
  function finish(){if(done)return;done=true;clearTimeout(timer);resolve()}
  worker.addEventListener("statechange",function(){
   if(worker.state==="activated"||worker.state==="redundant")finish();
  });
 });
}
function workers(){
 if(!navigator.serviceWorker||!navigator.serviceWorker.getRegistrations)return Promise.resolve();
 return navigator.serviceWorker.getRegistrations().then(function(regs){
  return Promise.all(regs.map(function(reg){
   return reg.update().catch(function(){}).then(function(){
    return waitForWorker(reg.installing||reg.waiting);
   });
  }));
 }).catch(function(){});
}
function reload(n){
 if(busy)return;
 if(active()){pending=n;return}
 busy=true;
 var o=document.createElement("div");
 o.id="bm-auto-update";o.setAttribute("role","status");o.setAttribute("aria-live","polite");
 o.style.cssText="position:fixed;inset:0;z-index:2147483647;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px;padding:24px;background:#F1E4CC;color:#2E241C;font:700 17px/1.7 sans-serif;text-align:center";
 var im=document.createElement("img");im.alt="にじの更新中";im.decoding="async";im.loading="eager";im.fetchPriority="high";
 im.style.cssText="display:block;width:min(360px,82vw);max-height:58vh;object-fit:contain;border-radius:12px";
 var msg=document.createElement("p");msg.textContent="新しい版が届いたぞ。ボンたちが資料を整えておる。少し待つのだ。";
 msg.style.cssText="max-width:32em;margin:0;padding:0;font:700 16px/1.8 sans-serif;color:#2E241C";
 o.appendChild(im);o.appendChild(msg);document.body.appendChild(o);
 var imageReady=new Promise(function(resolve){
  var done=false,timer=setTimeout(finish,4500);
  function finish(){if(done)return;done=true;clearTimeout(timer);resolve()}
  im.onload=finish;
  im.onerror=function(){im.alt="にじの更新中";im.style.minHeight="100px";im.style.background="#FFF8EA";finish()};
  var u=new URL("./koushin_chu.webp",location.href);u.searchParams.set("v",String(n));im.src=u.href;
 });
 put(RK,n);
 Promise.all([workers(),imageReady]).then(function(){
  var u=new URL(location.href);
  u.searchParams.set("__bon_update",String(n));
  u.searchParams.set("__bon_time",String(Date.now()));
  setTimeout(function(){location.replace(u.href)},700);
 }).catch(function(){busy=false;o.remove()});
}
function check(force){
 if(busy||document.hidden)return;
 var now=Date.now();
 if(!force&&now-last<15000)return;
 last=now;
 fetch("./version.txt?auto_update="+now,{cache:"no-store",credentials:"same-origin"})
  .then(function(r){if(!r.ok)throw Error("version check failed");return r.text()})
  .then(function(t){
   var n=num(t);if(!n)return;
   var current=pageVersion();
   if(current){
    if(current>=n){
     var localBuild=pageBuild();
     if(localBuild){
      probePublishedBuild().then(function(publishedBuild){
       if(publishedBuild&&publishedBuild!==localBuild){
        var marker=new URL(location.href).searchParams.get("__bon_update");
        if(marker!==String(n)){reload(n);return}
       }
      }).catch(function(){});
     }
     put(VK,n);
     try{localStorage.removeItem(RK)}catch(e){}
     var clean=new URL(location.href);
     if(clean.searchParams.has("__bon_update")||clean.searchParams.has("__bon_time")){
      clean.searchParams.delete("__bon_update");clean.searchParams.delete("__bon_time");
      history.replaceState(null,"",clean.href);
     }
    }else{
     probePublishedVersion().then(function(published){
      if(published>=n){
       var marker=new URL(location.href).searchParams.get("__bon_update");
       if(marker!==String(n)){reload(n);return}
        var retry=new URL(location.href);retry.searchParams.delete("__bon_update");retry.searchParams.delete("__bon_time");history.replaceState(null,"",retry.href);
       }
     }).catch(function(){});
     return;
    }
   }else{
    var old=get(VK),tried=get(RK);
    if(n>old){
     if(tried!==n){reload(n);return}
     put(VK,n);
    }else if(n<old){put(VK,n)}
   }
   if(pending&&!active()){var p=pending;pending=0;reload(p)}
  }).catch(function(){});
}

/* 手動更新: 公開版を検証してから、キャッシュを迂回したURLへ移動する */
window.BM_FORCE_UPDATE=function(onStatus){
 if(busy)return;
 busy=true;
 function say(s){if(typeof onStatus==="function")onStatus(s)}
 function fail(){busy=false;say("更新を取得できません。通信を確認して再試行してください")}
 if(!navigator.onLine){fail();return}
 var stamp=Date.now(),page=new URL(location.href),latest=0;
 page.searchParams.set("__bm_manual_probe",String(stamp));
 say("公開版を確認中…");
 Promise.all([
  workers(),
  fetch("./version.txt?manual_update="+stamp,{cache:"no-store",credentials:"same-origin"}).then(function(r){if(!r.ok)throw Error("version check failed");return r.text()})
 ]).then(function(results){
  latest=num(results[1]);if(!latest)throw Error("version is empty");
  say("最新ページを確認中…");
  return fetch(page.href,{cache:"no-store",credentials:"same-origin"}).then(function(r){
   if(!r.ok)throw Error("page refresh failed");
   return r.text();
  }).then(function(html){
   var m=html.match(/<meta\s+name=["']site-version["']\s+content=["']([^"']+)["']/i);
   if(!m)m=html.match(/<meta\s+content=["']([^"']+)["']\s+name=["']site-version["']/i);
   var published=m?num(m[1]):latest;/* ページに版数メタが無い(house.htmlなど)ときは、公開版の番号で代用 */
   if(!published||published<latest)throw Error("published page is not ready");
   return published;
  });
 }).then(function(published){
  say("最新版 v"+published+" を読み込んでおる…");
  try{localStorage.setItem(VK,String(published));localStorage.removeItem(RK)}catch(e){}
  var target=new URL(location.href);
  target.searchParams.delete("__bm_manual_probe");
  target.searchParams.delete("__bm_probe");
  target.searchParams.delete("__bm_build_probe");
  target.searchParams.set("__bm_refresh",String(published));
  target.searchParams.set("__bm_time",String(Date.now()));
  location.replace(target.href);
 }).catch(fail);
};
window.BM_CHECK_UPDATE=function(){check(true)};
/* 手動更新はボタン自身のonclickからアプリ外枠を再読込する */
window.addEventListener("load",function(){check(true)});
window.addEventListener("pageshow",function(){check(true)});
window.addEventListener("focus",function(){check(true)});
document.addEventListener("visibilitychange",function(){if(!document.hidden)check(true)});
document.addEventListener("focusout",function(){if(pending)setTimeout(function(){check(true)},1200)});
setInterval(function(){check(false)},INTERVAL);
})();