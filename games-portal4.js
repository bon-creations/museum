/* games-portal4.js — ゲーム展示室 第4段階：開発ノート(カードの表示から自動)・セーブデータ確認(見るだけ) */
(function(){try{
function ls(k){try{return localStorage.getItem(k)}catch(e){return null}}
var arts=[].slice.call(document.querySelectorAll("article.sheet")).filter(function(a){return a.querySelector("h3[id]")&&a.querySelector(".tags")});
var anchor=document.querySelector(".gp-dg")||document.querySelector(".gp-ach")||document.querySelector(".gp-series");if(!anchor||!arts.length)return;
function esc(t){return t.replace(/[&<>]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;"}[c]})}
function stOf(a){var t=[].map.call(a.querySelectorAll(".tags .tag"),function(x){return x.textContent.replace(/\s+/g," ").trim()});
 var s=["公開中","更新中","開発完了","制作中","試作版","体験版"].filter(function(k){return t.indexOf(k)>=0});return s}
var cnt={};var rows=arts.map(function(a){var c=a.querySelector("h3").cloneNode(true);[].forEach.call(c.querySelectorAll("rt,rp"),function(x){x.remove()});var n=c.textContent.replace(/\s+/g," ").trim();var s=stOf(a);s.forEach(function(k){cnt[k]=(cnt[k]||0)+1});
 return '<li><a href="#'+a.querySelector("h3").id+'">'+esc(n)+'</a>　<small>'+(s.length?s.join("・"):"")+'</small></li>'});
var sum=Object.keys(cnt).map(function(k){return k+" "+cnt[k]}).join("　/　");
var box=document.createElement("section");box.className="gp-rec gp-dev";
box.innerHTML='<details><summary>開発ノート</summary><p class="gp-note">いまの 作品の ようすを、カードの 表示から そのまま まとめたよ。くわしい 更新は「更新のきろく」で 見られるぞ。</p><p><b>'+sum+'</b></p><ul class="gp-dl">'+rows.join("")+'</ul><p><a href="koushin.html">→ 更新のきろくを 見る</a></p></details>';
anchor.parentNode.insertBefore(box,anchor.nextSibling);
/* セーブデータ確認(読むだけ・消さない) */
var sv=document.createElement("section");sv.className="gp-rec gp-sv";sv.innerHTML='<details><summary>セーブデータ確認</summary><div id="gp-svb"></div></details>';box.parentNode.insertBefore(sv,box.nextSibling);
function n(k){try{var v=JSON.parse(ls(k));if(Array.isArray(v))return v.length;if(v&&typeof v==="object")return Object.keys(v).length;return v==null?0:1}catch(e){return ls(k)==null?0:1}}
function draw(){var all=0,mine=0,other=0;try{all=localStorage.length;for(var i=0;i<all;i++){var k=localStorage.key(i);if(/^(bm-|bm:|bontalk_|bon-|bon_)/.test(k))mine++;else other++}}catch(e){}
 var L=[["来館スタンプ","bm-stamps"],["おきにいりゲーム(♡)","bm-gp-favg"],["ミニゲーム広場の ♡","bm-gp-fav"],["さいきん あそんだ ミニゲーム","bm-gp-recent"],["「あそぶ」を おした きろく","bm-gp-plays"]];
 document.getElementById("gp-svb").innerHTML='<p class="gp-note">この ブラウザに のこっている きろくを 見るだけの ページだよ。ここから 消したり 書きかえたり は しないぞ。</p><ul class="gp-dl">'+L.map(function(x){return '<li>'+x[0]+'：<b>'+n(x[1])+'</b> 件</li>'}).join("")+'</ul><p>博物館の きろく(全体)：<b>'+mine+'</b> 件　/　そのほかの きろく：<b>'+other+'</b> 件</p><p class="gp-note">「そのほか」には、同じ サイトの ゲームの セーブが 入っていることも あるけれど、どれが どのゲームかは ここでは 分からないよ。ゲームの 続きは、各ゲームの 中で たしかめてね。</p><p><a href="mine.html#kaeru">→ きろくの バックアップ(保存・復元)へ</a></p>'}
draw();sv.querySelector("summary").addEventListener("click",function(){setTimeout(draw,50)});
}catch(e){}})();
