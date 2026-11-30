(function(){try{
var gs=[].slice.call(document.querySelectorAll(".cgrp[id]"));
[].forEach.call(document.querySelectorAll(".sheet,details.cfd,h2[id],section,.say2"),function(el){var g=null;for(var i=0;i<gs.length;i++){if(gs[i].compareDocumentPosition(el)&4)g=gs[i];else break}if(g)el.dataset.g=g.id.slice(1)});
[].forEach.call(document.querySelectorAll(".sheet.plain"),function(s){var p=s.firstElementChild;if(p&&/3つの\s*役割/.test(p.textContent)&&s.querySelector("ul")){s.classList.add("at-roles")}});
var toc=document.getElementById("toc");if(!toc)return;
var lis=[].slice.call(toc.querySelectorAll(":scope>ol>li"));var tk=0;
var map=lis.map(function(li){return [].map.call(li.querySelectorAll("a[href^='#']"),function(a){return {a:a,el:document.getElementById(a.getAttribute("href").slice(1))}}).filter(function(o){return o.el})});
function upd(){tk=0;var best=null,bt=-1e9,ba=null;
map.forEach(function(arr,i){arr.forEach(function(o){if(!o.el.offsetParent&&o.el.getClientRects().length===0)return;var t=o.el.getBoundingClientRect().top;if(t<150&&t>bt){bt=t;best=i;ba=o.a}})});
lis.forEach(function(l){l.classList.remove("cur")});[].forEach.call(toc.querySelectorAll("a.cur"),function(a){a.classList.remove("cur")});
if(best!==null&&toc.getBoundingClientRect().bottom<0||(best!==null&&toc.getBoundingClientRect().top>innerHeight)){lis[best].classList.add("cur");if(ba)ba.classList.add("cur")}}
addEventListener("scroll",function(){if(!tk)tk=requestAnimationFrame(upd)},{passive:true});upd();
}catch(e){}})();
