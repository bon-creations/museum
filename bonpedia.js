/* bonpedia.js — もくじの 色分け・いま どこか・もくじの しぼりこみ */
(function(){try{
var toc=document.getElementById("toc");if(!toc)return;
var tags={3:"博物学資料室",4:"民族誌・文化資料館",5:"研究室・実験ノート",6:"古地図・旅行案内書",7:"年代記・歴史資料館",8:"言語辞典",9:"自然史博物館"};
var lis=[].slice.call(toc.querySelectorAll(":scope>ol>li"));
var secs=[];
lis.forEach(function(li,i){var n=i+1;[].forEach.call(li.querySelectorAll("a[href^='#']"),function(a){var t=document.getElementById(a.getAttribute("href").slice(1));if(!t)return;var s=t.closest("section")||t;if(!s.dataset.cat){s.dataset.cat=n;secs.push(s)}})});
[].forEach.call(document.querySelectorAll(".wcat"),function(w){var best=null;secs.forEach(function(s){if(w.compareDocumentPosition(s)&4){if(!best||(best.compareDocumentPosition(s)&2))best=s}});if(best){w.dataset.cat=best.dataset.cat;var tg=tags[best.dataset.cat];if(tg)w.dataset.tag=tg}});
var tk=0;
function upd(){tk=0;var cur=null,curTop=-1e9;
secs.forEach(function(s){if(!s.offsetParent)return;var t=s.getBoundingClientRect().top;if(t<140&&t>curTop){curTop=t;cur=s}});
lis.forEach(function(l){l.classList.remove("cur")});
if(cur){var li=lis[cur.dataset.cat-1];if(li)li.classList.add("cur")}}
addEventListener("scroll",function(){if(!tk)tk=requestAnimationFrame(upd)},{passive:true});addEventListener("hashchange",function(){setTimeout(upd,300)});upd();
var gd=document.querySelector(".bp-guide"),hd=document.getElementById("top");function mv(){if(gd&&hd&&hd.tagName==="HEADER"&&hd.nextElementSibling!==gd){hd.insertAdjacentElement("afterend",gd)}}mv();addEventListener("load",function(){mv();setTimeout(mv,300)});
var inp=document.getElementById("bp-q"),cnt=document.getElementById("bp-n");
if(inp){inp.addEventListener("input",function(){var q=inp.value.trim().toLowerCase().replace(/\s+/g,""),n=0;
lis.forEach(function(li){var any=false;[].forEach.call(li.querySelectorAll("a"),function(a){var m=!q||a.textContent.toLowerCase().replace(/\s+/g,"").indexOf(q)>=0;a.style.display=m?"":"none";if(m){any=true;n++}});var b=li.querySelector("b");if(b&&b.textContent.toLowerCase().replace(/\s+/g,"").indexOf(q)>=0&&q){[].forEach.call(li.querySelectorAll("a"),function(a){a.style.display=""});any=true}li.style.display=any?"":"none"});
if(cnt)cnt.textContent=q?(n+"件"):""})}
}catch(e){}})();
