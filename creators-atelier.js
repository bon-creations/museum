(function(){try{
var gs=[].slice.call(document.querySelectorAll(".cgrp[id]"));
[].forEach.call(document.querySelectorAll(".sheet,details.cfd,h2[id],section,.say2"),function(el){var g=null;for(var i=0;i<gs.length;i++){if(gs[i].compareDocumentPosition(el)&4)g=gs[i];else break}if(g)el.dataset.g=g.id.slice(1)});
[].forEach.call(document.querySelectorAll(".sheet.plain"),function(s){var p=s.firstElementChild;if(p&&/3つの\s*役割/.test(p.textContent)&&s.querySelector("ul")){s.classList.add("at-roles")}});
/* 第1段階：ページ冒頭に にじボンの あんない と 3つの 役割を 集める(順番だけ 入れ替え。文は 変えない) */
function mv(){var h=document.querySelector("main header, header"),r=document.querySelector(".at-roles"),n=document.querySelector(".njg");if(!h)return;var at=h;if(n){if(h.nextElementSibling!==n)at.insertAdjacentElement("afterend",n);at=n}if(r&&at.nextElementSibling!==r)at.insertAdjacentElement("afterend",r)}mv();setTimeout(mv,600);setTimeout(mv,1800);addEventListener("load",function(){setTimeout(mv,300)});
var toc=document.getElementById("toc");if(!toc)return;
var lis=[].slice.call(toc.querySelectorAll(":scope>ol>li"));var tk=0;
var map=lis.map(function(li){return [].map.call(li.querySelectorAll("a[href^='#']"),function(a){return {a:a,el:document.getElementById(a.getAttribute("href").slice(1))}}).filter(function(o){return o.el})});
function upd(){tk=0;var best=null,bt=-1e9,ba=null;
map.forEach(function(arr,i){arr.forEach(function(o){if(!o.el.offsetParent&&o.el.getClientRects().length===0)return;var t=o.el.getBoundingClientRect().top;if(t<150&&t>bt){bt=t;best=i;ba=o.a}})});
lis.forEach(function(l){l.classList.remove("cur")});[].forEach.call(toc.querySelectorAll("a.cur"),function(a){a.classList.remove("cur")});
if(best!==null&&toc.getBoundingClientRect().bottom<0||(best!==null&&toc.getBoundingClientRect().top>innerHeight)){lis[best].classList.add("cur");if(ba)ba.classList.add("cur")}}
addEventListener("scroll",function(){if(!tk)tk=requestAnimationFrame(upd)},{passive:true});upd();

/* 第3段階：年表の ふしめ・画像の 拡大 */
[].forEach.call(document.querySelectorAll("section:has(#cnen) .tl"),function(li){var t=li.querySelector(".tt");if(t&&/うまれる|公開する|創作活動を はじめる/.test(t.textContent))li.classList.add("ms")});
var lb=null;function closeLb(){if(lb){lb.remove();lb=null;document.removeEventListener("keydown",esc)}}
function esc(e){if(e.key==="Escape")closeLb()}
function openLb(img){closeLb();lb=document.createElement("div");lb.className="at-lb";lb.setAttribute("role","dialog");lb.setAttribute("aria-modal","true");lb.setAttribute("aria-label","画像の 拡大");
 var im=document.createElement("img");im.src=img.currentSrc||img.src;im.alt=img.alt||"";var c=document.createElement("button");c.type="button";c.textContent="✕ とじる";c.className="at-lbx";
 var fc=img.closest("figure"),cap=fc&&fc.querySelector("figcaption");var p=document.createElement("p");p.textContent=cap?cap.textContent:(img.alt||"");
 lb.appendChild(c);lb.appendChild(im);lb.appendChild(p);lb.addEventListener("click",function(e){if(e.target!==im)closeLb()});document.body.appendChild(lb);document.addEventListener("keydown",esc);c.focus()}
[].forEach.call(document.querySelectorAll("section:has(#cgal) img,section:has(#cura) img,section:has(#cnen) img,section:has(#c1) figure img,section:has(#c2) figure img"),function(im){if(im.closest("a,button"))return;im.classList.add("at-zoom");im.setAttribute("tabindex","0");im.setAttribute("role","button");im.setAttribute("aria-label",(im.alt||"画像")+"(おすと 大きく 見られるよ)");
 im.addEventListener("click",function(){openLb(im)});im.addEventListener("keydown",function(e){if(e.key==="Enter"||e.key===" "){e.preventDefault();openLb(im)}})});
}catch(e){}})();
