/* v1132: 小説の一覧を 投稿サイトふうに(続きから読む・読了・進みぐあい)。きろくは この端末だけ */
(function(){try{
var o={};try{o=JSON.parse(localStorage.getItem("bm-nread")||"{}")||{}}catch(e){}
var cards=[].slice.call(document.querySelectorAll(".ncard")),tot=0,done=0,last=null;
cards.forEach(function(c){var a=c.querySelector('a[href^="novel"]');if(!a)return;var f=a.getAttribute("href").split("#")[0].split("?")[0];tot++;
 var r=o[f];if(!r)return;var h=c.querySelector("h3");
 var b=document.createElement("span");b.className="nr-b";
 if(r.p>=0.9){done++;b.textContent="✓ 読了";b.className+=" nr-done"}else{b.textContent="読書中 "+Math.round(r.p*100)+"%"}
 if(h)h.appendChild(b);
 var sh=null;try{sh=localStorage.getItem("bm-shiori:"+f)}catch(e){}
 if(sh!==null&&sh!==""&&r.p<0.9&&h){var sb=document.createElement("span");sb.className="nr-b";sb.textContent="しおり "+(parseInt(sh,10)+1)+"番めの章";h.appendChild(sb)}
 if(r.p<0.9&&(!last||r.t>last.t))last={f:f,t:r.t,p:r.p,n:h?h.childNodes[0].textContent:f,s:sh!==null&&sh!==""}});
var host=document.querySelector(".njg");if(!host||!tot)return;
var w=document.createElement("div");w.className="nr-box";
var pct=Math.round(done/tot*100);
w.innerHTML='<div class="nr-h"><b>あなたの 読書記録</b><span>'+done+' / '+tot+' 話 読了</span></div><div class="nr-bar"><i style="width:'+pct+'%"></i></div>'+(last?'<a class="nr-go" href="'+last.f+(last.s?'#shiori':'')+'">▶ 続きから読む<small>'+last.n.replace(/</g,"&lt;")+'（'+Math.round(last.p*100)+'%）</small></a>':'<p class="nr-s">記録は この端末の ブラウザだけに 保存されるぞ。</p>')+(done?'<img class="nr-st" src="st_niko2.webp" alt="いいね〜♪と言うにこボン" width="72" height="72">':'');
host.parentNode.insertBefore(w,host.nextSibling);
/* 読書記録のリセット(この端末のきろくだけ) */
if(done||last){var rs=document.createElement("button");rs.type="button";rs.textContent="読書記録を リセット";
rs.style.cssText="font:inherit;font-size:13px;min-height:44px;margin:8px 0 8px 8px;padding:4px 14px;border-radius:999px;border:2px solid #999;background:#fff;color:#666;cursor:pointer";
rs.onclick=function(){if(!confirm("この端末の 読書記録と しおりを ぜんぶ消すよ。いい？"))return;try{var ks=[];for(var i=0;i<localStorage.length;i++){var k=localStorage.key(i);if(k==="bm-nread"||k.indexOf("bm-shiori:")===0)ks.push(k)}ks.forEach(function(k){localStorage.removeItem(k)})}catch(e){}location.reload()};
w.appendChild(rs)}
/* 「読み終わった話をかくす」(この端末のきろくだけ) */
if(done){var lb=document.createElement("label");lb.style.cssText="display:inline-flex;align-items:center;gap:6px;min-height:44px;margin:8px 0 8px 8px;font-size:14px;font-weight:700;color:#5E7A1E;cursor:pointer";
var cb=document.createElement("input");cb.type="checkbox";cb.style.cssText="width:20px;height:20px";lb.appendChild(cb);lb.appendChild(document.createTextNode("読み終わった話を かくす"));
cb.onchange=function(){cards.forEach(function(c){var a=c.querySelector('a[href^="novel"]');if(!a)return;var k=a.getAttribute("href").split("#")[0].split("?")[0];var r=o[k];if(r&&r.p>=0.9)c.style.display=cb.checked?"none":""})};
w.appendChild(lb)}
/* おまかせで1話: まだ読み終わってない話から、ランダムに1つ */
var pool=[];cards.forEach(function(c){var a=c.querySelector('a[href^="novel"]');if(!a)return;var f=a.getAttribute("href");var k=f.split("#")[0].split("?")[0];var r=o[k];if(!r||r.p<0.9)pool.push(f)});
if(pool.length){var rb=document.createElement("button");rb.type="button";rb.textContent="🎲 おまかせで 1話 よむ";
rb.style.cssText="font:inherit;font-weight:700;min-height:44px;margin:8px 0;padding:6px 18px;border-radius:999px;border:2px solid #5E7A1E;background:#fff;color:#5E7A1E;cursor:pointer";
rb.onclick=function(){location.href=pool[Math.floor(Math.random()*pool.length)]};
w.appendChild(rb)}
}catch(e){}})();
