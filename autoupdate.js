/* 自動こうしん: 新しい版があったら、勝手に最新にして読みこみなおす。更新中は「整備中だぞ！」の絵を出す。
   ・ページを開いたとき、と、長く(30分いじょう)はなれて もどってきたとき に確かめる。
   ・あそんでいる 最中には 切りかえない(ゲームの とちゅうで きえないように)。 */
(function(){
if(window.BM_AU||window.BM_NO_AUTOUPDATE)return;window.BM_AU=1;
if(!window.fetch||location.protocol==="file:")return;
var K="bm-ver",RK="bm-rl",busy=false,hiddenAt=0;
function num(v){var a=String(v||"").trim().split("-");return +a[a.length-1]||0}
function mine(){
  try{return +localStorage.getItem(K)||0}catch(e){return 0}
}
function remember(n){try{localStorage.setItem(K,String(n))}catch(e){}}

function overlay(){
  var o=document.createElement("div");o.id="bmau";o.setAttribute("role","status");o.setAttribute("aria-live","polite");
  o.style.cssText="position:fixed;left:0;top:0;right:0;bottom:0;z-index:2147483000;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;padding:12px;box-sizing:border-box;background:#f5ecff;color:#2E241C;font:700 16px/1.6 sans-serif;text-align:center";
  var st=document.createElement("style");
  st.textContent="@keyframes bmauD{0%,80%,100%{opacity:.25}40%{opacity:1}}#bmau .d{display:inline-block;animation:bmauD 1.2s infinite}#bmau .d:nth-child(2){animation-delay:.2s}#bmau .d:nth-child(3){animation-delay:.4s}@media(prefers-reduced-motion:reduce){#bmau .d{animation:none;opacity:1}}";
  o.appendChild(st);
  var bp=/\/(bonpedia|bp_)[^\/]*?(\.html)?$/.test(location.pathname);
  var im=new Image();im.alt=bp?"Bonpediaの 記事を 更新中。にじボンが 本を 読んで わらっている":"更新中。副館長の にじボンが 博物館を 整えているよ";im.decoding="async";
  im.style.cssText="max-width:min(92vw,520px);max-height:74vh;width:auto;height:auto;object-fit:contain;border-radius:18px;box-shadow:0 4px 18px rgba(80,50,120,.25)";
  im.onerror=function(){im.style.display="none"};
  im.src=bp?"bp_updating.webp":"koushin_chu.webp";
  o.appendChild(im);
  var p=document.createElement("p");p.style.cssText="margin:0";
  p.innerHTML='あたらしい 版に こうしん中<span class="d">.</span><span class="d">.</span><span class="d">.</span><br><small style="font-weight:400">すこし まっててね</small>';
  o.appendChild(p);
  document.body.appendChild(o);
  return o;
}

function freshen(){
  /* いまの ページと、読みこんでいる スクリプト・CSSを、ネットから 取りなおす */
  var jobs=[];
  try{
    if(window.caches&&caches.keys)jobs.push(caches.keys().then(function(ks){return Promise.all(ks.map(function(k){return caches.delete(k)}))}));
  }catch(e){}
  return Promise.all(jobs.map(function(j){return j.catch(function(){})})).then(function(){
    var urls=[location.href.split("#")[0]];
    var e=document.querySelectorAll("script[src],link[rel=stylesheet][href]");
    for(var i=0;i<e.length;i++){var u=e[i].src||e[i].href;if(u&&u.indexOf(location.origin)===0)urls.push(u)}
    return Promise.all(urls.map(function(u){return fetch(u,{cache:"reload"}).catch(function(){})}));
  });
}

function update(n){
  if(busy)return;busy=true;
  try{if(sessionStorage.getItem(RK)===String(n)){remember(n);busy=false;return}sessionStorage.setItem(RK,String(n))}catch(e){}
  var show=function(){
    overlay();
    var t0=Date.now();
    freshen().then(function(){
      remember(n);
      var w=Math.max(0,2200-(Date.now()-t0));
      setTimeout(function(){location.reload()},w);
    }).catch(function(){remember(n);location.reload()});
  };
  if(document.body)show();else document.addEventListener("DOMContentLoaded",show);
}

function check(){
  if(busy)return;
  fetch("version.txt?t="+Date.now(),{cache:"no-store"}).then(function(r){return r.ok?r.text():""}).then(function(t){
    var n=num(t);if(!n)return;
    var cur=mine();
    if(!cur){remember(n);return}              /* はじめて来た: 記録だけ */
    if(n>cur)update(n);else remember(Math.max(n,cur));
  }).catch(function(){});
}

check();
document.addEventListener("visibilitychange",function(){
  if(document.hidden){hiddenAt=Date.now();return}
  if(hiddenAt&&Date.now()-hiddenAt>=30*60*1000)check();
  hiddenAt=0;
});
})();
