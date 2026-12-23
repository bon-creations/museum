/* wiki_page.js — 長い ページを Wikipedia ふうの 並び(左に もくじ・上に バー)に する。本文は そのまま */
/* v1110: Wikipedia ふうの 並びは Bonpedia(bonpedia.html)だけに する。ほかの ページでは はたらかない */
(function(){try{
return;
var main=document.querySelector("main");if(!main||document.querySelector(".bpw")||document.getElementById("bp-fts"))return;
var hs=[].slice.call(main.querySelectorAll("h2")).filter(function(h){return !h.closest("details:not([open]) .wd-body")&&h.textContent.trim()});
if(hs.length<3)return;
document.body.classList.add("bpw-on","bpw-gen");
var h1=main.querySelector("h1"),title=h1?h1.textContent.trim():document.title.split("｜")[0];
var path=location.pathname.split("/").pop()||"index.html";
var bar=document.createElement("div");bar.className="bpw-bar";
var btn=document.createElement("button");btn.type="button";btn.className="menu";btn.textContent="☰ もくじ";btn.setAttribute("aria-expanded","false");bar.appendChild(btn);
var logo=document.createElement("a");logo.className="logo";logo.href="#";logo.textContent=title;bar.appendChild(logo);
var q=document.createElement("input");q.type="search";q.className="bpw-q";q.placeholder="もくじを さがす";q.setAttribute("aria-label","もくじを さがす");q.autocomplete="off";bar.appendChild(q);
var back=document.createElement("a");back.className="back";back.href="index.html";back.textContent="← 博物館";bar.appendChild(back);
var side=document.createElement("aside");side.className="bpw-side";side.setAttribute("aria-label","もくじ");
var tb=document.createElement("b");tb.className="bpw-toct";tb.textContent="もくじ";side.appendChild(tb);
var nav=document.createElement("nav");nav.className="bpw-toc";side.appendChild(nav);
var links=[];
hs.forEach(function(h,i){if(!h.id)h.id="bpwh"+i;var a=document.createElement("a");a.href="#"+h.id;a.textContent=(i+1)+". "+h.textContent.replace(/\s+/g," ").trim();nav.appendChild(a);links.push({a:a,h:h})});
var wrap=document.createElement("div");wrap.className="bpw";var mn=document.createElement("div");mn.className="bpw-main";
while(main.firstChild)mn.appendChild(main.firstChild);
/* 既存の もくじ(重複)は かくす */
[].forEach.call(mn.querySelectorAll("#toc,#mokuji,.ktoc,nav.mtoc"),function(n){n.classList.add("bpw-dup")});
/* おねがい(寄付ふう): 一部の ページだけ */
if(/^(creators|sukimono|zukan|koushin)\.html$/.test(path)){
 var kb=document.createElement("aside");kb.className="bpw-kifu";kb.innerHTML='<button type="button" class="x" aria-label="とじる">×</button><b>ここからの おねがい</b><p>寄付…は募っていないが、<b>感想や修正案をくれると助かるぞ！</b></p><p class="lk"><a href="https://x.com/BON_CREATIONS" target="_blank" rel="noopener">X(旧Twitter)で おくる</a><a href="https://www.instagram.com/bon__creations/" target="_blank" rel="noopener">Instagramで おくる</a></p>';
 kb.querySelector(".x").addEventListener("click",function(){kb.remove()});mn.insertBefore(kb,mn.firstChild)}
/* つくった ひと: さくしゃボンの 情報ボックス(Bonpediaの 既存データ) */
if(path==="creators.html"){var sh=[].filter.call(hs,function(h){return h.textContent.trim()==="さくしゃボン"})[0];
 if(sh){var ib=document.createElement("aside");ib.className="bpw-info";ib.setAttribute("aria-label","さくしゃボン(情報ボックス)");
  ib.innerHTML='<div class="ib-h">さくしゃボン</div><div class="ib-img"><img src="icon_round_sakusha.png" alt="さくしゃボン" width="96" height="96" onerror="this.parentNode.style.display=\'none\'"></div><table><tbody><tr><th>種類</th><td>二頭身のボン(クリエイターをモデルにした)</td></tr><tr><th>誕生日</th><td>9月15日</td></tr><tr><th>はじまり</th><td>クリエイターのボンちゃんが、自分をモデルに、かわいく二頭身にした</td></tr><tr><th>やくわり</th><td>ボンたちを見守り、博物館の記録を管理する</td></tr></tbody></table><div class="ib-f"><a href="https://bon-creations.github.io/bonpedia/">Bonpediaで 見る</a></div>';
  sh.parentNode.insertBefore(ib,sh.nextSibling)}}
wrap.appendChild(side);wrap.appendChild(mn);main.appendChild(wrap);main.parentNode.insertBefore(bar,main);
var st=document.createElement("style");st.textContent="html{scroll-padding-top:70px}";document.head.appendChild(st);
btn.addEventListener("click",function(){var o=wrap.classList.toggle("open");btn.setAttribute("aria-expanded",o?"true":"false")});
nav.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest("a");if(a&&innerWidth<900){wrap.classList.remove("open");btn.setAttribute("aria-expanded","false")}});
q.addEventListener("input",function(){var v=q.value.trim().toLowerCase();links.forEach(function(o){o.a.hidden=!!v&&o.a.textContent.toLowerCase().indexOf(v)<0});if(v&&innerWidth<900)wrap.classList.add("open")});
if("IntersectionObserver" in window){var cur=null;var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var o=links.filter(function(x){return x.h===e.target})[0];if(o){if(cur)cur.classList.remove("cur");cur=o.a;cur.classList.add("cur")}}})},{rootMargin:"-70px 0px -70% 0px"});links.forEach(function(o){io.observe(o.h)})}
}catch(e){}})();
