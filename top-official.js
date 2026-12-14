/* v1534: トップページを「公式サイトのトップ」ふうに。ピックアップ + ニュース + バナー。
   【足すとき】 下の PICK / NEWS の配列に 1行 足すだけ(新しいものを 上に)。 */
(function(){try{
var PICK=[
 {k:"資料",t:"Bonpedia",d:"ボン界の しくみや 暮らしを しらべる、ボン界の 百科事典だぞ",u:"bonpedia.html",i:"world_dinner.webp"},
 {k:"おへや",t:"ボンたちの おうち",d:"7人の くらしを のぞこう。居間・台所・ふれあい・おねがいごとも あるよ",u:"house.html",i:"promo_house.png"},
 {k:"配布",t:"BON HOME COLLECTION",d:"ボンたちの 刺繍ワッペン風アプリアイコン、全24種類を 配布中だぞ",u:"wallpaper.html#app-icons",i:"ogp_wallpaper.png"},
 {k:"ゲーム",t:"戦略の メガリス",d:"ボンたちと ジニーが たたかう、ターン制シミュレーションRPG。体験版を あそべるぞ",u:"https://bon-creations.github.io/tact/",i:"senryaku_title.webp"}
];
var NEWS=[
 ["12/07","おへや","おへやの 見た目を トモダチコレクションふうに したよ","oheya.html"],
 ["12/07","ずかん","ずかんに 図鑑カードの 見出しを 足したよ","zukan.html"],
 ["12/07","ゲーム","ゲームの ページを ストアふうに したよ","games.html"],
 ["12/07","小説","小説に「作品情報」を 足したよ","novels.html"],
 ["12/07","小説","「いいたい ことが ある ひょえボン」を 17章に したよ","novel_iitai.html"],
 ["12/07","ボンペディア","「おまかせ表示」と ページの いちばん下の 情報を 足したよ","bonpedia.html"]
];
var BN=[["ゲーム","games.html"],["小説","novels.html"],["ずかん","zukan.html"],["ボンの おへや","oheya.html"],["つくった ひと","creators.html"],["ボンペディア","bonpedia.html"]];
var at=document.getElementById("entrance");if(!at||document.getElementById("bmOff"))return;
var e=function(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;")};
var h='<style>#bmOff{margin:14px 0 18px}#bmOff h2.of{display:flex;align-items:baseline;gap:8px;margin:0 0 8px;font-size:15px;letter-spacing:.14em;color:#7A2434;border:0;padding:0}#bmOff h2.of small{font-size:12px;letter-spacing:.08em;color:#5B4C3E;font-weight:700}'
+'.of-pk{display:flex;gap:10px;overflow-x:auto;scroll-snap-type:x mandatory;padding:2px 2px 8px;margin:0 -2px;-webkit-overflow-scrolling:touch}.of-pk a{flex:0 0 86%;max-width:420px;scroll-snap-align:start;position:relative;display:block;border:3px solid #55602A;border-radius:14px;overflow:hidden;background:#2E241C;color:#fff;text-decoration:none;min-height:44px}'
+'.of-pk img{display:block;width:100%;aspect-ratio:16/9;object-fit:cover}.of-pk .cap{position:absolute;left:0;right:0;bottom:0;padding:22px 12px 10px;background:linear-gradient(transparent,rgba(30,22,14,.88))}.of-pk .k{display:inline-block;padding:0 10px;border-radius:999px;background:#7A2434;font-size:12px;font-weight:700}.of-pk b{display:block;margin:4px 0 2px;font-size:17px;line-height:1.35}.of-pk span.d{display:block;font-size:13px;line-height:1.5}'
+'.of-nw{list-style:none;margin:0;padding:0;border:2px solid #55602A;border-radius:12px;background:#FFF8EA}.of-nw li+li{border-top:1px dashed #BFB08A}.of-nw a{display:flex;gap:8px;align-items:baseline;flex-wrap:wrap;padding:9px 12px;min-height:44px;box-sizing:border-box;color:#2E241C;text-decoration:none;line-height:1.6}.of-nw .dt{font-size:13px;font-weight:700;color:#7A2434}.of-nw .c{font-size:12px;font-weight:700;padding:0 9px;border-radius:999px;background:#55602A;color:#fff}.of-nw .t{font-size:15px;flex:1 1 180px}.of-nw a:hover .t,.of-nw a:focus-visible .t{text-decoration:underline}'
+'.of-bn{display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:8px;margin:12px 0 0;padding:0;list-style:none}.of-bn a{display:flex;align-items:center;justify-content:center;min-height:48px;padding:6px 8px;border:2px solid #55602A;border-radius:10px;background:#fff;color:#2E241C;font-weight:700;font-size:15px;text-decoration:none;text-align:center}.of-bn a:hover,.of-bn a:focus-visible{background:#55602A;color:#fff}'
+'@media(min-width:760px){.of-pk a{flex-basis:calc(33.3% - 8px)}}</style>';
h+='<h2 class="of">PICK UP <small>ピックアップ</small></h2><div class="of-pk" role="list">';
PICK.forEach(function(p){h+='<a role="listitem" href="'+p.u+'"><img src="'+p.i+'" alt="" loading="lazy"><span class="cap"><span class="k">'+e(p.k)+'</span><b>'+e(p.t)+'</b><span class="d">'+e(p.d)+'</span></span></a>'});
h+='</div><h2 class="of" style="margin-top:14px">NEWS <small>ニュース</small></h2><ul class="of-nw" id="bmOffNews">';
NEWS.forEach(function(n){h+='<li><a href="'+n[3]+'"><span class="dt">'+e(n[0])+'</span><span class="c">'+e(n[1])+'</span><span class="t">'+e(n[2])+'</span></a></li>'});
h+='</ul><p style="margin:8px 0 0;text-align:right"><a href="koushin.html" style="font-weight:700">ぜんぶの 更新を 見る →</a></p><ul class="of-bn">';
BN.forEach(function(b){h+='<li><a href="'+b[1]+'">'+e(b[0])+'</a></li>'});
h+='</ul>';
var s=document.createElement("section");s.id="bmOff";s.setAttribute("aria-label","ピックアップとニュース");s.innerHTML=h;at.parentNode.insertBefore(s,at);
try{
 var feed=document.getElementById("bmOffNews");
 var version=(document.querySelector('meta[name="site-version"]')||{}).content||"";
 fetch("daily-news.json?v="+encodeURIComponent(version),{cache:"no-store"}).then(function(r){if(!r.ok)throw new Error("news feed unavailable");return r.json()}).then(function(data){
  if(!feed||!data||!Array.isArray(data.entries)||!data.entries.length)return;
  feed.textContent="";
  var date=String(data.date||"").slice(5).replace("-","/");
  function category(href){
   href=String(href||"");
   if(/oheya|bonhouse/i.test(href))return "おへや";
   if(/bonpedia|bp_/i.test(href))return "ボンペディア";
   if(/novel/i.test(href)||/novels/i.test(href))return "小説";
   if(/games|game/i.test(href))return "ゲーム";
   if(/zukan/i.test(href))return "ずかん";
   if(/wallpaper/i.test(href))return "配布";
   return "博物館";
  }
  data.entries.slice(0,6).forEach(function(n){
   var li=document.createElement("li"),a=document.createElement("a");
   a.href=n.href||"koushin.html";
   var dt=document.createElement("span");dt.className="dt";dt.textContent=date;
   var c=document.createElement("span");c.className="c";c.textContent=category(n.href);
   var t=document.createElement("span");t.className="t";t.textContent=n.text||"更新しました";
   a.appendChild(dt);a.appendChild(c);a.appendChild(t);li.appendChild(a);feed.appendChild(li);
  });
 }).catch(function(){});
}catch(e){}

}catch(x){}})();

/* v1135: 今日のボンの ひとことに、そのボンの スタンプを 1まい 添える */
(function(){try{
var M={"おこボン":"oko","にこボン":"niko","ひょえボン":"hyoe","もぐボン":"mogu","ねむボン":"nemu","てれボン":"tere","にじボン":"niji"};
function go(){var e0=document.getElementById("tdStk");if(e0)e0.style.display="none";return;var n=document.getElementById("tdName"),s=document.getElementById("tdSay");if(!n||!s)return;var k=M[(n.textContent||"").trim()],e=document.getElementById("tdStk");
 if(!k){if(e)e.style.display="none";return}
 if(!e){e=document.createElement("img");e.id="tdStk";e.alt="";e.width=96;e.height=96;e.style.cssText="width:96px;height:auto;border-radius:12px;background:#fff;margin:6px 0 0;box-shadow:0 1px 4px rgba(0,0,0,.2)";s.parentNode.insertBefore(e,s.nextSibling)}
 var src="st_"+k+(1+Math.floor(Math.random()*4))+".webp";if(e.getAttribute("data-k")!==k+s.textContent){e.setAttribute("data-k",k+s.textContent);e.src=src}e.style.display=""}
var n=document.getElementById("tdName"),s=document.getElementById("tdSay");if(!n||!s)return;
new MutationObserver(go).observe(s,{childList:true,characterData:true,subtree:true});new MutationObserver(go).observe(n,{childList:true,characterData:true,subtree:true});go();
}catch(e){}})();
