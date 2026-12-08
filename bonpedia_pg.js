/* bonpedia_pg.js — Bonpedia の 個別ページ(bp_*.html)の はたらき: もくじの ひらきとじ・さがす・おまかせ */
(function(){try{
var wrap=document.querySelector(".bpw"),btn=document.querySelector(".bpw-bar .menu");
if(wrap&&btn){btn.addEventListener("click",function(){var o=wrap.classList.toggle("open");btn.setAttribute("aria-expanded",o?"true":"false")});
 var side=document.querySelector(".bpw-side");if(side)side.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest("a");if(a&&innerWidth<900){wrap.classList.remove("open");btn.setAttribute("aria-expanded","false")}})}
/* 全部ひらく / 全部閉じる */
document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("button[data-w]");if(!b)return;var open=b.getAttribute("data-w")==="open";var root=b.closest(".wp-article")||document;[].forEach.call(root.querySelectorAll("details.wd"),function(d){d.open=open})});
/* ハッシュで とぶとき、親の details を ひらく */
function go(){var id=decodeURIComponent((location.hash||"").slice(1));if(!id)return;var t=document.getElementById(id);if(!t)return;for(var p=t.parentElement;p;p=p.parentElement){if(p.tagName==="DETAILS")p.open=true}setTimeout(function(){t.scrollIntoView()},50)}
addEventListener("hashchange",go);addEventListener("load",function(){setTimeout(go,200)});
/* ページを さがす(題名・ひとことから) */
var idx=window.BP_INDEX||[],q=document.getElementById("bp-pgq"),ul=document.getElementById("bp-pgl");
function norm(s){return String(s).toLowerCase().replace(/\s+/g,"")}
if(q&&ul){q.addEventListener("input",function(){var v=norm(q.value);ul.innerHTML="";if(!v){ul.className="";return}
 var hits=[];for(var i=0;i<idx.length&&hits.length<12;i++){var r=idx[i];if(norm(r[1]).indexOf(v)>=0)hits.push(r)}
 for(var j=0;j<idx.length&&hits.length<12;j++){var r2=idx[j];if(hits.indexOf(r2)<0&&norm(r2[3]).indexOf(v)>=0)hits.push(r2)}
 ul.className="on";
 if(!hits.length){ul.innerHTML='<li class="none">みつからないよ。<a href="bonpedia.html">Bonpedia 全体から さがす</a></li>';return}
 ul.innerHTML=hits.map(function(r){return '<li><a href="'+r[0]+'"><b>'+r[1].replace(/</g,"&lt;")+'</b><small>'+String(r[2]).replace(/</g,"&lt;")+'</small></a></li>'}).join("")});
 document.addEventListener("click",function(e){if(!e.target.closest||!e.target.closest("#bp-pgsearch")){ul.className="";}})}
/* おまかせ表示 */
var rb=document.getElementById("bp-rand");
if(rb&&idx.length)rb.addEventListener("click",function(){var r=idx[Math.floor(Math.random()*idx.length)];location.href=r[0]});
}catch(e){}})();
