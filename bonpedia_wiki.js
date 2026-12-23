/* bonpedia_wiki.js — Bonpedia の 配置を Wikipedia ふうに くみかえる(本文は そのまま) */
(function(){try{
var main=document.querySelector("main");if(!main||document.querySelector(".bpw"))return;
var toc=document.getElementById("toc"),fts=document.getElementById("bp-fts"),guide=document.querySelector(".bp-guide"),top=document.getElementById("top");
document.body.classList.add("bpw-on");
var bar=document.createElement("div");bar.className="bpw-bar";
var btn=document.createElement("button");btn.type="button";btn.className="menu";btn.textContent="☰ もくじ";btn.setAttribute("aria-expanded","false");bar.appendChild(btn);
var logo=document.createElement("a");logo.className="logo";logo.href="#top";logo.innerHTML='Bonpedia <small>ボン界の百科事典</small>';bar.appendChild(logo);
if(fts)bar.appendChild(fts);
var back=document.createElement("a");back.className="back";back.href="index.html";back.textContent="← 博物館";bar.appendChild(back);
var wrap=document.createElement("div");wrap.className="bpw";
var side=document.createElement("aside");side.className="bpw-side";side.setAttribute("aria-label","ナビゲーション");
var mn=document.createElement("div");mn.className="bpw-main";
if(guide)side.appendChild(guide);if(toc)side.appendChild(toc);
while(main.firstChild)mn.appendChild(main.firstChild);
/* 寄付バナーふう(寄付は募っていない。感想・修正案を もらう おねがい) */
var kb=document.createElement("aside");kb.className="bpw-kifu";kb.setAttribute("aria-label","おねがい");
kb.innerHTML='<button type="button" class="x" aria-label="とじる">×</button><b>ボンペディアより おねがい</b><p>寄付…は募っていないが、<b>感想や修正案をくれると助かるぞ！</b>「ここ まちがってるよ」「これも のせて」など、ひとことで うれしい。</p><p class="lk"><a href="https://x.com/BON_CREATIONS" target="_blank" rel="noopener">X(旧Twitter)で おくる</a><a href="https://www.instagram.com/bon__creations/" target="_blank" rel="noopener">Instagramで おくる</a></p>';
kb.querySelector(".x").addEventListener("click",function(){kb.remove()});
mn.insertBefore(kb,mn.firstChild);
wrap.appendChild(side);wrap.appendChild(mn);main.appendChild(wrap);
main.parentNode.insertBefore(bar,main);
btn.addEventListener("click",function(){var o=wrap.classList.toggle("open");btn.setAttribute("aria-expanded",o?"true":"false")});
side.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest("a[href^='#']");if(a&&innerWidth<900){wrap.classList.remove("open");btn.setAttribute("aria-expanded","false")}});
/* 固定バーの 分だけ アンカーを ずらす */
var st=document.createElement("style");st.textContent="html{scroll-padding-top:70px}";document.head.appendChild(st);
/* 7人の ボン: じょうほう ボックス */
var D={oko:["おこボン","アタシ","みんなの名前を呼び捨て","10月29日","おにぎり 5こぶん","赤い ボブカット"],niko:["にこボン","わたし","名前+ちゃん(「おこちゃん」)","10月29日","おにぎり 5こぶん","黄色い ボブカット"],hyoe:["ひょえボン","ボン","名前+さん(にこだけ「にこちゃん」)","3月10日","おにぎり 4こぶん","青い ボブカット"],mogu:["もぐボン","うち","名前+っち(ひょえだけ呼び捨て)","10月29日","おにぎり 5こぶん","緑の ボブカット"],nemu:["ねむボン","僕","みんなの名前を呼び捨て","10月29日","おにぎり 5こぶん","紫の ボブカット"],tere:["てれボン","私","名前+さん(ひょえとみのだけ「ちゃん」)","10月29日","おにぎり 5こぶん","ピンクの ボブカット"],niji:["にじボン","我輩","名前+ボン(「ひょえボン」)","9月15日","おにぎり 6こぶん","白い ボブカット"]};
var L=["一人称","呼び方","誕生日","身長","髪"];
var s8=document.getElementById("w8");
if(s8){var sec=s8.closest("section")||s8.parentNode;var h2=s8.closest("h2")||s8;
 var box=document.createElement("aside");box.className="bpw-info";box.setAttribute("aria-label","7人の ボン(情報ボックス)");
 var ids=["oko","niko","hyoe","mogu","nemu","tere","niji"];
 function draw(id){var d=D[id];box.querySelector(".ib-h").textContent=d[0];box.querySelector(".ib-img").innerHTML='<img src="icon_round_'+id+'.png" alt="'+d[0]+'" width="96" height="96">';
  var t="";for(var i=0;i<5;i++)t+="<tr><th>"+L[i]+"</th><td>"+d[i+1]+"</td></tr>";box.querySelector("tbody").innerHTML=t;
  [].forEach.call(box.querySelectorAll(".ib-tabs button"),function(b){b.setAttribute("aria-pressed",b.dataset.id===id?"true":"false")})}
 box.innerHTML='<div class="ib-h"></div><div class="ib-tabs"></div><div class="ib-img"></div><table><tbody></tbody></table><div class="ib-f"><a href="https://bon-creations.github.io/bonpedia/">Bonpediaで くわしく 見る</a></div>';
 ids.forEach(function(id){var b=document.createElement("button");b.type="button";b.dataset.id=id;b.textContent=D[id][0].replace("ボン","");b.addEventListener("click",function(){draw(id)});box.querySelector(".ib-tabs").appendChild(b)});
 draw("oko");h2.parentNode.insertBefore(box,h2.nextSibling);}
}catch(e){}})();
/* 折りたたみの 中の 場所へ とぶとき、親の details を 自動で ひらく */
(function(){try{
function openFor(el){for(var p=el&&el.parentElement;p;p=p.parentElement){if(p.tagName==="DETAILS"&&!p.open)p.open=true}}
function go(){var id=decodeURIComponent((location.hash||"").slice(1));if(!id)return;var t=document.getElementById(id);if(t){openFor(t);setTimeout(function(){t.scrollIntoView()},50)}}
window.addEventListener("hashchange",go);window.addEventListener("load",function(){setTimeout(go,200)});
var q=document.getElementById("gl-q"),f=document.getElementById("gl-fold");
if(q&&f){["focus","input"].forEach(function(ev){q.addEventListener(ev,function(){f.open=true})})}
document.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest("a[href^='#']");if(a){var t=document.getElementById(a.getAttribute("href").slice(1));if(t)openFor(t)}},true);
}catch(e){}})();
/* v1107: おまかせ表示 / ページ下の カテゴリ・最終更新(Wikipedia ふう) */
(function(){try{
function init(){
var mn=document.querySelector(".bpw-main"),side=document.querySelector(".bpw-side");if(!mn||!side||document.querySelector(".bpw-foot"))return;
/* おまかせ表示 */
var rb=document.createElement("button");rb.type="button";rb.className="bpw-rand";rb.textContent="🎲 おまかせ表示";
rb.addEventListener("click",function(){var ds=[].slice.call(mn.querySelectorAll("details.wd")).filter(function(d){return d.querySelector(":scope>summary h3")});if(!ds.length)return;
 var d=ds[Math.floor(Math.random()*ds.length)];if(!d.id)d.id="bpw-r"+ds.indexOf(d);
 for(var p=d.parentElement;p;p=p.parentElement){if(p.tagName==="DETAILS")p.open=true}d.open=true;
 var wrap=document.querySelector(".bpw");if(wrap)wrap.classList.remove("open");
 d.scrollIntoView({block:"start"});d.classList.add("bpw-hit");setTimeout(function(){d.classList.remove("bpw-hit")},2400);try{history.replaceState(null,"","#"+d.id)}catch(e){}});
side.insertBefore(rb,side.firstChild);
/* ページ下 */
var foot=document.createElement("footer");foot.className="bpw-foot";
var hs=[].slice.call(mn.querySelectorAll("h2[id]")).filter(function(h){return h.querySelector(".t")});
var seen={},cats=[];hs.forEach(function(h){var t=h.querySelector(".t").textContent.trim();if(!t||seen[t])return;seen[t]=1;cats.push('<a href="#'+h.id+'">'+t.replace(/&/g,"&amp;").replace(/</g,"&lt;")+'</a>')});
var v="",m=document.querySelector('meta[name="site-version"]');if(m){var c=m.content||"";var r=/^(\d{4})(\d{2})(\d{2})-(\d+)$/.exec(c);if(r)v=parseInt(r[1])+"年"+parseInt(r[2])+"月"+parseInt(r[3])+"日 (v"+parseInt(r[4])+")"}
foot.innerHTML='<div class="cats"><b>カテゴリ:</b> '+cats.join(" | ")+'</div>'+(v?'<p class="upd">このページの 最終更新は '+v+' だぞ。 <a href="koushin.html">更新の 履歴を 見る</a></p>':'<p class="upd"><a href="koushin.html">更新の 履歴を 見る</a></p>')+'<p class="upd">この 百科事典は、ボン界の ことを まとめた ものだぞ。まちがいや 足りない ところは、えんりょなく おしえてくれ。</p>';
mn.appendChild(foot);
if(!v&&window.fetch){fetch("version.txt",{cache:"no-store"}).then(function(r){var d=r.headers.get("Last-Modified");return r.text().then(function(t){return [t,d]})}).then(function(a){var n=parseInt(a[0],10);if(!n)return;var d=a[1]?new Date(a[1]):null;var u=foot.querySelector(".upd");var txt=(d&&!isNaN(d)?d.getFullYear()+"年"+(d.getMonth()+1)+"月"+d.getDate()+"日 ":"")+"(v"+n+")";u.innerHTML='このページの 最終更新は '+txt+' だぞ。 <a href="koushin.html">更新の 履歴を 見る</a>'}).catch(function(){})}}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",function(){setTimeout(init,0)});else setTimeout(init,0);
}catch(e){}})();
