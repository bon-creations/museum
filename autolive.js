/* autolive.js — 開いたままでも、あたらしい 更新が 入ったら 自動で ふやす(更新のきろく・トップのニュース) */
(function(){try{
var f=(location.pathname.split("/").pop()||"index.html");
var isK=f==="koushin.html",isTop=false; /* トップは、版が あがると 自動で ひらき直す しくみが すでに ある */
if(!isK)return;
var base=null,busy=false;
function get(u){return fetch(u+(u.indexOf("?")<0?"?":"&")+"_="+Date.now(),{cache:"no-store"})}
function version(){return get("version.txt").then(function(r){if(!r.ok)throw 0;return r.text()}).then(function(t){return String(t).trim()})}
function mergeK(){
 return get("koushin.html").then(function(r){return r.text()}).then(function(t){
  var d=new DOMParser().parseFromString(t,"text/html");
  var src=[].slice.call(d.querySelectorAll("li[data-d]"));
  var dst=document.querySelector("li[data-d]");if(!dst)return;
  var ul=dst.parentNode,have={};
  [].forEach.call(document.querySelectorAll("li[data-d] > b"),function(b){have[b.textContent]=1});
  var add=src.filter(function(li){var b=li.querySelector("b");return b&&!have[b.textContent]});
  add.reverse().forEach(function(li){var n=document.importNode(li,true);n.style.background="rgba(255,236,160,.7)";ul.insertBefore(n,ul.firstChild);ul.insertBefore(document.createTextNode("\n"),n.nextSibling)});
 })}
function cat(h){h=String(h||"");if(/oheya|bonhouse|house/i.test(h))return "おへや";if(/bonpedia|bp_/i.test(h))return "ボンペディア";if(/novel/i.test(h))return "小説";if(/games|game/i.test(h))return "ゲーム";if(/zukan/i.test(h))return "ずかん";if(/wallpaper/i.test(h))return "配布";return "博物館"}
function newsTop(){
 var feed=document.getElementById("bmOffNews");if(!feed)return Promise.resolve();
 return get("daily-news.json").then(function(r){return r.json()}).then(function(data){
  if(!data||!Array.isArray(data.entries)||!data.entries.length)return;
  var date=String(data.date||"").slice(5).replace("-","/");feed.textContent="";
  data.entries.slice(0,6).forEach(function(n){var li=document.createElement("li"),a=document.createElement("a");a.href=n.href||"koushin.html";
   [["dt",date],["c",cat(n.href)],["t",n.text||"更新しました"]].forEach(function(x){var s=document.createElement("span");s.className=x[0];s.textContent=x[1];a.appendChild(s)});
   li.appendChild(a);feed.appendChild(li)})})}
function tick(){
 if(document.hidden||busy)return;busy=true;
 version().then(function(v){
  if(base===null){base=v;return}
  if(v===base)return;
  base=v;
  return (isK?mergeK():Promise.resolve()).then(function(){if(isTop)return newsTop()}).then(function(){
   /* 日づけが かわった あとの ニュースも 追いかける(自動作成は すこし おくれる) */
   if(isK)setTimeout(function(){mergeK().catch(function(){})},90000);
   if(isTop)setTimeout(function(){newsTop().catch(function(){})},90000)});
 }).catch(function(){}).then(function(){busy=false});
}
tick();setInterval(tick,60000);
document.addEventListener("visibilitychange",function(){if(!document.hidden)tick()});
}catch(e){}})();
