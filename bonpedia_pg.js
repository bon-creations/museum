/* もくじ(目次)は ここ 1か所で 管理するよ。目次を 直すときは MASTER だけ 直せば、ぜんぶの ページに 反映される */
(function(){try{var nav=document.getElementById("toc");if(!nav||!/mtoc/.test(nav.className))return;var ol=nav.querySelector("ol");if(!ol)return;
var MASTER="<li style=\"margin:6px 0 2px\"><b style=\"color:#7A2434\">1. ボン界とは</b><div style=\"padding-left:12px\"><a href=\"bp_w1.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">ボン界ってなあに?</a><a href=\"bp_w8.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">7人のボン</a><a href=\"bp_g3-bon.html\" style=\"display:block;padding:3px 0 3px 12px;min-height:24px;color:#2E241C\">└ ボン(種族)</a><a href=\"bp_g7-niji.html\" style=\"display:block;padding:3px 0 3px 12px;min-height:24px;color:#2E241C\">└ にじボンのプロフィール(詳しく)</a><a href=\"bp_g7-oko.html\" style=\"display:block;padding:3px 0 3px 12px;min-height:24px;color:#2E241C\">└ おこボンのプロフィール(詳しく)</a><a href=\"bp_g7-hyoe.html\" style=\"display:block;padding:3px 0 3px 12px;min-height:24px;color:#2E241C\">└ ひょえボンのプロフィール(詳しく)</a><a href=\"bp_w20.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">まわりのボンたち</a></div></li><li style=\"margin:6px 0 2px\"><b style=\"color:#7A2434\">2. ボンの一生</b><div style=\"padding-left:12px\"><a href=\"bp_g2-life.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">一生のじゅんばん</a><a href=\"bp_w2.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">ボンの生まれ方</a><a href=\"bp_w13.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">ほやほやボン</a><a href=\"bp_w14.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">ボンの成長</a><a href=\"bp_g5-seichou.html\" style=\"display:block;padding:3px 0 3px 12px;min-height:24px;color:#2E241C\">└ ボンの成長(まとめ)</a><a href=\"bp_w14b.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">お赤飯の日</a></div></li><li style=\"margin:6px 0 2px\"><b style=\"color:#7A2434\">3. からだ・本能・言葉</b><div style=\"padding-left:12px\"><a href=\"bp_w15.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">ボンの本能</a><a href=\"bp_g5-honnou.html\" style=\"display:block;padding:3px 0 3px 12px;min-height:24px;color:#2E241C\">└ ボンの本能(まとめ)</a><a href=\"bp_w15.html#g-hoya\" style=\"display:block;padding:3px 0 3px 12px;min-height:24px;color:#2E241C\">└ ほやほや返り(詳しく)</a><a href=\"bp_g5-honnou4.html\" style=\"display:block;padding:3px 0 3px 12px;min-height:24px;color:#2E241C\">└ 4つの本能(詳しく)</a><a href=\"bp_g5-koe.html\" style=\"display:block;padding:3px 0 3px 12px;min-height:24px;color:#2E241C\">└ ボンの声(詳しく)</a><a href=\"bp_w3.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">体と命</a><a href=\"bp_g5-karada.html\" style=\"display:block;padding:3px 0 3px 12px;min-height:24px;color:#2E241C\">└ ボンのからだ(まとめ)</a><a href=\"bp_g7-teire.html\" style=\"display:block;padding:3px 0 3px 12px;min-height:24px;color:#2E241C\">└ 体のお手入れと寝る前の過ごし方</a><a href=\"bp_g4-kando.html\" style=\"display:block;padding:3px 0 3px 12px;min-height:24px;color:#2E241C\">└ 耳・鼻・さわった感じ(かんかく)</a><a href=\"bp_g4-karada.html\" style=\"display:block;padding:3px 0 3px 12px;min-height:24px;color:#2E241C\">└ 体の感じとごはん・怖いとき</a><a href=\"bp_g4-kokoro.html\" style=\"display:block;padding:3px 0 3px 12px;min-height:24px;color:#2E241C\">└ 名前・姿・気持ちの分かり方</a><a href=\"bp_g4-himitsu.html\" style=\"display:block;padding:3px 0 3px 12px;min-height:24px;color:#2E241C\">└ うそ・秘密・やきもち</a><a href=\"bp_g4-hanno.html\" style=\"display:block;padding:3px 0 3px 12px;min-height:24px;color:#2E241C\">└ 失敗・ほめられた・叱られた・ごめんね</a><a href=\"bp_g4-yume.html\" style=\"display:block;padding:3px 0 3px 12px;min-height:24px;color:#2E241C\">└ 夢・寝言・癖・夢中・幸せ</a><a href=\"bp_w4.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">名前と言葉</a><a href=\"bp_g3-moji.html\" style=\"display:block;padding:3px 0 3px 12px;min-height:24px;color:#2E241C\">└ 言葉・文字・記録の残し方</a></div></li><li style=\"margin:6px 0 2px\"><b style=\"color:#7A2434\">4. 暮らしと社会</b><div style=\"padding-left:12px\"><a href=\"bp_w5.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">暮らしと仕組み</a><a href=\"bp_g5-kurashi.html\" style=\"display:block;padding:3px 0 3px 12px;min-height:24px;color:#2E241C\">└ ボン界の暮らしと行事(まとめ)</a><a href=\"bp_g2-okane.html\" style=\"display:block;padding:3px 0 3px 12px;min-height:24px;color:#2E241C\">└ ボン玉(お金の種類)</a><a href=\"bp_g2-shigoto.html\" style=\"display:block;padding:3px 0 3px 12px;min-height:24px;color:#2E241C\">└ ボンの仕事(選び方・やりがい・誇り)</a><a href=\"bp_w10.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">7人の暮らし</a><a href=\"bp_g5-nananin.html\" style=\"display:block;padding:3px 0 3px 12px;min-height:24px;color:#2E241C\">└ 7人の家(まとめ)</a><a href=\"bp_w16.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">ボン界の社会資料</a><a href=\"bp_g7-salon.html\" style=\"display:block;padding:3px 0 3px 12px;min-height:24px;color:#2E241C\">└ リラクゼーションサロン(ボン界)</a><a href=\"bp_g3-bunka.html\" style=\"display:block;padding:3px 0 3px 12px;min-height:24px;color:#2E241C\">└ 物語・音楽・芸術・文化の施設</a><a href=\"bp_g3-kankyo.html\" style=\"display:block;padding:3px 0 3px 12px;min-height:24px;color:#2E241C\">└ 教育・住まい・町のインフラ・産業</a><a href=\"bp_g3-gyudon.html\" style=\"display:block;padding:3px 0 3px 12px;min-height:24px;color:#2E241C\">└ 牛丼（ボン界）</a><a href=\"bp_g3-gyosei.html\" style=\"display:block;padding:3px 0 3px 12px;min-height:24px;color:#2E241C\">└ 行政・お金・医療・交通・災害</a><a href=\"bp_g3-kagaku.html\" style=\"display:block;padding:3px 0 3px 12px;min-height:24px;color:#2E241C\">└ 科学・環境・年齢と時間</a><a href=\"bp_w16.html#g16-index\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">しりょうの 10のわけかた</a><a href=\"bp_w6.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">恋と家族</a><a href=\"bp_g7-shinai.html\" style=\"display:block;padding:3px 0 3px 12px;min-height:24px;color:#2E241C\">└ 親愛の表し方(キス・ほおずり・ふれあい)</a><a href=\"bp_g7-koibito.html\" style=\"display:block;padding:3px 0 3px 12px;min-height:24px;color:#2E241C\">└ 恋人と夫婦の過ごし方</a><a href=\"bp_g7-uwaki.html\" style=\"display:block;padding:3px 0 3px 12px;min-height:24px;color:#2E241C\">└ 浮気と信頼・別れ</a><a href=\"bp_g7-konomi.html\" style=\"display:block;padding:3px 0 3px 12px;min-height:24px;color:#2E241C\">└ ボンの好きなふれあい(個性)</a><a href=\"bp_g7-tegami.html\" style=\"display:block;padding:3px 0 3px 12px;min-height:24px;color:#2E241C\">└ 手紙と記録の文化</a><a href=\"bp_g2-kazoku.html\" style=\"display:block;padding:3px 0 3px 12px;min-height:24px;color:#2E241C\">└ 家族ときょうだいの形</a><a href=\"bp_w23.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">ボン界のマナー</a></div></li><li style=\"margin:6px 0 2px\"><b style=\"color:#7A2434\">5. かがくとぎじゅつ</b><div style=\"padding-left:12px\"><a href=\"bp_w17.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">ボン界の科学と技術</a></div></li><li style=\"margin:6px 0 2px\"><b style=\"color:#7A2434\">6. 地理と交通</b><div style=\"padding-left:12px\"><a href=\"bp_w9.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">梵本の国</a><a href=\"bp_g9-bondail.html\" style=\"display:block;padding:3px 0 3px 12px;min-height:24px;color:#2E241C\">└ ボンダイル島</a><a href=\"bp_m1.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">えちず</a><a href=\"bp_m2.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">電車の路線</a><a href=\"bp_m3.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">場所の一覧</a><a href=\"bp_a1.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">世界の地図</a></div></li><li style=\"margin:6px 0 2px\"><b style=\"color:#7A2434\">7. 歴史</b><div style=\"padding-left:12px\"><a href=\"bp_w12.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">梵本の歴史</a><a href=\"bp_g1-rekishi.html\" style=\"display:block;padding:3px 0 3px 12px;min-height:24px;color:#2E241C\">└ ボン界の歴史(始まりから今まで)</a><a href=\"bp_g1-sengoku.html\" style=\"display:block;padding:3px 0 3px 12px;min-height:24px;color:#2E241C\">└ 戦国時代(ボン界)</a></div></li><li style=\"margin:6px 0 2px\"><b style=\"color:#7A2434\">8. 国際関係とあいさつ</b><div style=\"padding-left:12px\"><a href=\"bp_w18.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">ボン界の国際関係</a><a href=\"bp_w22.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">ほかの国の詳しいページ</a><a href=\"bp_g22-gyoji.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">国ごとの行事</a><a href=\"bp_a0.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">ひょえボンの世界のノート</a><a href=\"bp_a2.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">国ごとのあいさつ</a></div></li><li style=\"margin:6px 0 2px\"><b style=\"color:#7A2434\">9. しぜん・ふしぎ</b><div style=\"padding-left:12px\"><a href=\"bp_w19.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">ボン界の自然</a><a href=\"bp_w7.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">不思議な力</a></div></li><li style=\"margin:6px 0 2px\"><b style=\"color:#7A2434\">10. 娯楽</b><div style=\"padding-left:12px\"><a href=\"bp_g10-omiai.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">ボンボンのお見合い大作戦</a><a href=\"bp_g10-nonfiction.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">ザ・ボンフィクション</a><a href=\"bp_g10-bonbon.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">ボンボン</a></div></li>";
ol.innerHTML=MASTER;
var cur=(location.pathname.split("/").pop()||"bonpedia.html");
[].forEach.call(ol.querySelectorAll("a"),function(a){var h=(a.getAttribute("href")||"").split("#")[0];if(h&&h===cur){a.setAttribute("aria-current","page");a.className="cur"}})}catch(e){}})();
/* bonpedia_pg.js — Bonpedia の 個別ページ(bp_*.html)の はたらき: もくじの ひらきとじ・さがす・おまかせ */
(function(){try{
var wrap=document.querySelector(".bpw"),btn=document.querySelector(".bpw-bar .menu");
if(wrap&&btn){btn.addEventListener("click",function(){var o=wrap.classList.toggle("open");btn.setAttribute("aria-expanded",o?"true":"false")});
 var side=document.querySelector(".bpw-side");if(side)side.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest("a");if(a&&innerWidth<900){wrap.classList.remove("open");btn.setAttribute("aria-expanded","false")}})}
/* 見出しを 折りたたみに(本家ふう。せまい画面では とじて おく) */
(function(){var art=document.querySelector(".wp-article");if(!art||document.body.getAttribute("data-bp-portal"))return;var wide=innerWidth>=720;
var hs=[].slice.call(art.querySelectorAll("h3,h4")).filter(function(h){return !h.closest("summary")});
hs.forEach(function(h){if(!h.parentNode)return;var L=+h.tagName.charAt(1),d=document.createElement("details"),s=document.createElement("summary");d.className="wp-fold";if(wide)d.open=true;
 h.parentNode.insertBefore(d,h);s.appendChild(h);d.appendChild(s);var n=d.nextSibling;
 while(n){var nx=n.nextSibling;if(n.nodeType===1&&/^H[1-6]$/.test(n.tagName)&&+n.tagName.charAt(1)<=L)break;d.appendChild(n);n=nx}});
var ctl=document.createElement("p");ctl.className="wp-foldctl";ctl.innerHTML='<button type="button" data-f="open">見出しを ぜんぶ ひらく</button><button type="button" data-f="close">ぜんぶ とじる</button>';
if(art.querySelector("details.wp-fold"))art.insertBefore(ctl,art.firstChild);
document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("button[data-f]");if(!b)return;var o=b.getAttribute("data-f")==="open";[].forEach.call(art.querySelectorAll("details.wp-fold"),function(d){d.open=o})})})();
/* ノート・修正案 タブ(項目ごとの せつめい) */
(function(){var art=document.querySelector(".wp-article"),tabs=document.querySelector(".wp-tabs");if(!art||!tabs)return;
var h1=document.querySelector("header#top h1"),title=h1?h1.textContent.trim():document.title,url=location.href.split("#")[0].split("?")[0];
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function xl(txt){return "https://x.com/intent/post?text="+encodeURIComponent(txt)}
var refs=[].map.call(document.querySelectorAll(".wp-refs li a"),function(a){return '<li><a href="'+esc(a.getAttribute("href"))+'">'+esc(a.textContent)+'</a></li>'}).join("");
var rel={},relh="";[].forEach.call(art.querySelectorAll("a.wp-ai"),function(a){var k=a.getAttribute("href");if(!rel[k]){rel[k]=1;relh+='<li><a href="'+esc(k)+'">'+esc(a.textContent)+'</a></li>'}});
var heads=[].map.call(art.querySelectorAll("details.wp-fold>summary h3, details.wp-fold>summary h4"),function(h){return '<li>'+esc(h.textContent.trim())+'</li>'}).join("");
function pane(id,html){var d=document.createElement("section");d.className="wp-pane";d.id=id;d.hidden=true;d.innerHTML=html;art.parentNode.insertBefore(d,art);return d}
var note=pane("wp-note",'<h2 class="wp-ph">ノート:'+esc(title)+'</h2><p class="wp-pl">この項目を 読んで 気づいたこと、感想、「こうだったら うれしい」を 書きとめる ところだぞ。ひとこと 送ってくれると、館長の 励みに なる。</p>'
 +'<p class="wp-pbtn"><a class="wp-xb" target="_blank" rel="noopener" href="'+xl("【Bonpedia ノート】"+title+"\n"+url+"\n#BONCREATIONS")+'">Xで この項目の ノートを 送る</a> <a class="wp-xb" target="_blank" rel="noopener" href="https://www.instagram.com/bon__creations/">Instagram</a></p>'
 +(refs?'<h3 class="wp-ph3">出典(小説)</h3><ul>'+refs+'</ul>':'')+(relh?'<h3 class="wp-ph3">この項目から つながる 項目</h3><ul class="wp-ul2">'+relh+'</ul>':'')+(heads?'<h3 class="wp-ph3">この項目の 見出し</h3><ul>'+heads+'</ul>':'')
 +'<p class="wp-pl small">※ ここに 送った ひとことは、公開の ノートには ならないぞ。X(旧Twitter)で 館長に 届くだけだ。</p>');
var fix=pane("wp-fix",'<h2 class="wp-ph">修正案:'+esc(title)+'</h2><p class="wp-pl">まちがい、ぬけ、わかりにくい 所を 見つけたら 教えてくれ。「ここが こうなってた」と ひとこと 書いてくれるだけで よいぞ。</p>'
 +'<p class="wp-pbtn"><a class="wp-xb" target="_blank" rel="noopener" href="'+xl("【Bonpedia 修正案】"+title+"\n"+url+"\n直してほしい所：")+'">Xで 修正案を 送る</a></p>'
 +'<h3 class="wp-ph3">この項目の 更新の 履歴</h3><div id="wp-fixlog" class="wp-fixlog">しらべて いるぞ…</div><p class="wp-pl small"><a href="koushin.html">すべての 更新の 履歴を 見る</a></p>');
var loaded=false;
function loadlog(){if(loaded)return;loaded=true;var box=document.getElementById("wp-fixlog");
 try{fetch("koushin.html").then(function(r){return r.text()}).then(function(t){var d=new DOMParser().parseFromString(t,"text/html"),key=title.replace(/[(（].*$/,"").trim(),hit=[];
  [].forEach.call(d.querySelectorAll("ul.sub > li"),function(li){var tx=li.textContent;if(key.length>=3&&tx.indexOf(key)>=0&&hit.length<6)hit.push(li.textContent.trim().replace(/\s+/g," ").slice(0,110))});
  box.innerHTML=hit.length?'<ul>'+hit.map(function(x){return '<li>'+esc(x)+(x.length>=110?"…":"")+'</li>'}).join("")+'</ul>':'この項目だけの 更新の 記録は まだ ないぞ。'}).catch(function(){box.textContent="いまは 読みこめなかったぞ。"})}catch(e){box.textContent="いまは 読みこめなかったぞ。"}}
function show(k){var rd=k==="read";art.hidden=!rd;note.hidden=k!=="note";fix.hidden=k!=="fix";
 [].forEach.call(tabs.querySelectorAll("[data-tab]"),function(e){var on=e.getAttribute("data-tab")===k||(k==="read"&&e.getAttribute("data-tab")==="read");e.classList.toggle("on",on)});
 if(k==="fix")loadlog()}
tabs.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest("[data-tab]");if(!a)return;e.preventDefault();show(a.getAttribute("data-tab"));try{history.replaceState(null,"",a.getAttribute("data-tab")==="read"?url:"#"+a.getAttribute("data-tab"))}catch(x){}});
if(location.hash==="#note")show("note");else if(location.hash==="#fix")show("fix")})();
/* 上の タブを 目次みたいに たたんで しまう */
(function(){var tabs=document.querySelector(".wp-tabs"),art=document.querySelector(".wp-article");if(!tabs)return;
var d=document.createElement("details"),s=document.createElement("summary");d.className="wp-menu";s.textContent="目次・ノート・修正案";
tabs.parentNode.insertBefore(d,tabs);d.appendChild(s);d.appendChild(tabs);
var hs=art?[].slice.call(art.querySelectorAll("details.wp-fold>summary h3, details.wp-fold>summary h4")):[];
if(hs.length){var ol=document.createElement("ol");ol.className="wp-toc";
 hs.forEach(function(h,i){h.id=h.id||"wp-h"+i;var li=document.createElement("li"),a=document.createElement("a");a.href="#"+h.id;a.textContent=h.textContent.trim();if(h.tagName==="H4")li.className="l2";
  a.addEventListener("click",function(e){e.preventDefault();for(var p=h.parentElement;p;p=p.parentElement){if(p.tagName==="DETAILS")p.open=true}h.scrollIntoView();d.open=false});li.appendChild(a);ol.appendChild(li)});
 var b=document.createElement("p");b.className="wp-tocl";b.textContent="この ページの 見出し";d.appendChild(b);d.appendChild(ol)}
tabs.addEventListener("click",function(e){if(e.target.closest&&e.target.closest("[data-tab]"))d.open=false});
/* サイト共通の ボタン(リンクをコピー・走る！・設定・メインメニュー・更新…)も この中へ */
var site=document.createElement("div");site.className="wp-site";var sl=document.createElement("p");sl.className="wp-tocl";sl.textContent="サイトの メニュー";site.appendChild(sl);d.appendChild(site);
var tries=0;(function adopt(){var cl=document.getElementById("bmcopylink"),tt=document.getElementById("topTabs"),got=0;
 if(cl&&cl.parentNode!==site){var sp=cl.nextElementSibling;if(sp&&!sp.id&&sp.getAttribute("aria-hidden")==="true"&&sp.tagName==="DIV")sp.style.display="none";site.appendChild(cl);cl.classList.add("wp-moved")}if(cl)got++;
 if(tt&&tt.parentNode!==site){site.appendChild(tt);tt.classList.add("wp-moved")}if(tt)got++;
 if(got<2&&tries++<50)setTimeout(adopt,150);else{document.documentElement.classList.add("wp-site-moved");try{document.body.style.paddingTop=""}catch(e){}}})();
})();
/* 全部ひらく / 全部閉じる */
document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("button[data-w]");if(!b)return;var open=b.getAttribute("data-w")==="open";var root=b.closest(".wp-article")||document;[].forEach.call(root.querySelectorAll("details.wd"),function(d){d.open=open})});
/* ハッシュで とぶとき、親の details を ひらく */
function go(){var id=decodeURIComponent((location.hash||"").slice(1));if(!id)return;var t=document.getElementById(id);if(!t)return;for(var p=t.parentElement;p;p=p.parentElement){if(p.tagName==="DETAILS")p.open=true}setTimeout(function(){t.scrollIntoView()},50)}
addEventListener("hashchange",go);addEventListener("load",function(){setTimeout(go,200)});
/* ページを さがす(題名・ひとことから) */
var idx=(window.BP_INDEX||[]).slice(),q=document.getElementById("bp-pgq"),ul=document.getElementById("bp-pgl");idx.push(["bonpedia.html#about","Bonpediaについて","Bonpediaについて","設立の経緯・沿革・編集方針・記事の種類・設定検討マーク"]);
function norm(s){return String(s).toLowerCase().replace(/\s+/g,"")}
if(q&&ul){q.addEventListener("input",function(){var v=norm(q.value);ul.innerHTML="";if(!v){ul.className="";return}
 var hits=[];for(var i=0;i<idx.length&&hits.length<12;i++){var r=idx[i];if(norm(r[1]).indexOf(v)>=0)hits.push(r)}
 for(var c=0;c<idx.length&&hits.length<12;c++){var rc=idx[c];if(hits.indexOf(rc)<0&&norm(rc[2]).indexOf(v)>=0)hits.push(rc)}
 for(var j=0;j<idx.length&&hits.length<12;j++){var r2=idx[j];if(hits.indexOf(r2)<0&&norm(r2[3]).indexOf(v)>=0)hits.push(r2)}
 var tx=window.BP_TEXT;
 if(tx){var th=[];for(var k=0;k<idx.length;k++){var r3=idx[k];if(hits.indexOf(r3)<0&&tx[k]){var nt=norm(tx[k]).split(v).length-1;if(nt>0)th.push([nt/(1+tx[k].length/4000),r3])}}
  th.sort(function(a,b){return b[0]-a[0]});var seen={};hits.forEach(function(h){seen[h[1]]=1});
  for(var m=0;m<th.length&&hits.length<20;m++){if(!seen[th[m][1][1]]){seen[th[m][1][1]]=1;hits.push(th[m][1])}}}
 else if(!window.__bpTL){window.__bpTL=1;var sc=document.createElement("script");sc.src="bp_text.js";sc.onload=function(){q.dispatchEvent(new Event("input"))};document.head.appendChild(sc)}
 ul.className="on";
 if(!hits.length){ul.innerHTML='<li class="none">みつからないよ。<a href="bonpedia.html">Bonpedia 全体から さがす</a></li>';return}
 ul.innerHTML=hits.map(function(r){return '<li><a href="'+r[0]+'"><b>'+r[1].replace(/</g,"&lt;")+'</b><small>'+String(r[2]).replace(/</g,"&lt;")+'</small></a></li>'}).join("")});
 document.addEventListener("click",function(e){if(!e.target.closest||!e.target.closest("#bp-pgsearch")){ul.className="";}})}
/* おまかせ表示 */
var rb=document.getElementById("bp-rand");
if(rb&&idx.length)rb.addEventListener("click",function(){var r=idx[Math.floor(Math.random()*idx.length)];location.href=r[0]});
}catch(e){}})();

/* v1158: ページ上部の整理 — 帯とテーマ曲を たたんで、題名の かぶりを けす */
(function(){try{
var main=document.querySelector(".bpw-main");if(!main)return;
function norm(s){return String(s||"").replace(/\s+/g,"")}
/* 題名と おなじ 見出しを 本文の さいしょで かくす */
var h1=main.querySelector("header#top h1");
function dup(){if(!h1)return;var art=main.querySelector(".wp-article");if(!art)return;
 var d=art.querySelector(":scope > article > details.wd, :scope > details.wd");if(!d||d.dataset.wpdup)return;
 var sm=d.querySelector(":scope > summary");var hh=sm&&sm.querySelector("h3,h2");
 if(hh&&norm(hh.textContent)===norm(h1.textContent)){d.dataset.wpdup="1";d.open=true;d.classList.add("wp-dup")}}
dup();
/* 書きかけ・出典の帯 → ひとつに たたむ / テーマ曲カード → メニューの なかへ */
var tries=0;
function tidy(){tries++;
 var bw=main.querySelector(".bpa-wrap");
 if(bw&&!bw.dataset.wpn){bw.dataset.wpn="1";var dt=document.createElement("details");dt.className="wp-notes";var sm=document.createElement("summary");sm.textContent="ⓘ この ページに ついて（書きかけ・出典）";dt.appendChild(sm);bw.parentNode.insertBefore(dt,bw);dt.appendChild(bw)}
 var ft=main.querySelector("details.fold-top");var menu=main.querySelector("details.wp-menu");
 if(ft&&menu&&!ft.dataset.wpm){var host=menu.querySelector(".wp-menu-body")||menu;ft.dataset.wpm="1";ft.classList.add("wp-theme");host.appendChild(ft)}
 if(tries<30)setTimeout(tidy,200)}
tidy();
}catch(e){}})();

/* v1161: Bonpedia を アプリとして ホーム画面に 入れられる ように(PWA) */
(function(){try{
var m=document.querySelector('link[rel="manifest"]');if(!m){m=document.createElement("link");m.rel="manifest";document.head.appendChild(m)}
m.href="manifest-bonpedia.webmanifest";
var a=document.querySelector('link[rel="apple-touch-icon"]');if(!a){a=document.createElement("link");a.rel="apple-touch-icon";document.head.appendChild(a)}
a.href="bp_apple-touch-icon.png";
function meta(n,c){var e=document.querySelector('meta[name="'+n+'"]');if(!e){e=document.createElement("meta");e.name=n;document.head.appendChild(e)}e.content=c}
meta("apple-mobile-web-app-title","Bonpedia");meta("apple-mobile-web-app-capable","yes");meta("mobile-web-app-capable","yes");
}catch(e){}})();

/* v1163: アプリで ひらいた ときは ボンペディアの なかに とどめる */
(function(){try{var sc=document.createElement("script");sc.src="bp_app.js";document.head.appendChild(sc)}catch(e){}})();

/* もどる・すすむ ボタン(ホーム画面アプリには ブラウザの もどるが ないので、いつも 画面の したに 出す) */
(function(){try{if(window.__bpHist||!document.body)return;window.__bpHist=1;
var st=document.createElement("style");st.textContent="#bp-hist{position:fixed;left:50%;transform:translateX(-50%);bottom:calc(10px + env(safe-area-inset-bottom,0px));z-index:60;display:flex;gap:8px;padding:6px;background:#FFF8EA;border:2px solid #B07A3C;border-radius:999px;box-shadow:0 2px 8px rgba(0,0,0,.25)}#bp-hist button{min-width:56px;min-height:44px;padding:0 14px;border:0;border-radius:999px;background:#EAD9B2;color:#2E241C;font:700 20px/1 inherit;font-family:inherit;cursor:pointer}#bp-hist button:active{background:#B07A3C;color:#fff}body{padding-bottom:70px}";document.head.appendChild(st);
var d=document.createElement("div");d.id="bp-hist";d.setAttribute("role","group");d.setAttribute("aria-label","もどる・すすむ");
var b=document.createElement("button");b.type="button";b.innerHTML='<svg viewBox="0 0 24 24" width="22" height="22" fill="rgba(46,36,28,.12)" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M16.9 5.5C13.2 8 9.9 10 6.3 12C9.9 14.2 13.2 16.3 17 18.6C17.2 14.3 17 9.8 16.9 5.5Z"/></svg>';b.setAttribute("aria-label","ひとつ まえの ページへ もどる");b.title="ひとつ まえの ページへ もどる";b.onclick=function(){history.back()};
var f=document.createElement("button");f.type="button";f.innerHTML='<svg viewBox="0 0 24 24" width="22" height="22" fill="rgba(46,36,28,.12)" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M7.1 5.5C10.8 8 14.1 10 17.7 12C14.1 14.2 10.8 16.3 7 18.6C6.8 14.3 7 9.8 7.1 5.5Z"/></svg>';f.setAttribute("aria-label","ひとつ さきの ページへ すすむ");f.title="ひとつ さきの ページへ すすむ";f.onclick=function(){history.forward()};
d.appendChild(b);d.appendChild(f);document.body.appendChild(d)}catch(e){}})();
/* 関連項目: bp_rel.js(tools/build_related.py で作る)を読んで、ページの下に 並べる */
(function(){try{var ft=document.querySelector("footer.bpw-foot");if(!ft)return;var me=location.pathname.split("/").pop()||"";
function go(){var R=window.BP_REL&&window.BP_REL[me],I=window.BP_INDEX;if(!R||!I)return;var T={};for(var i=0;i<I.length;i++)T[I[i][0]]=I[i][1];
var s=document.createElement("section");s.className="bpw-rel";s.setAttribute("aria-label","関連項目");var h=document.createElement("b");h.textContent="関連項目";s.appendChild(h);var ul=document.createElement("ul");
for(var j=0;j<R.length;j++){if(!T[R[j]])continue;var li=document.createElement("li"),a=document.createElement("a");a.href=R[j];a.textContent=T[R[j]];li.appendChild(a);ul.appendChild(li)}
if(!ul.firstChild)return;s.appendChild(ul);ft.parentNode.insertBefore(s,ft)}
if(window.BP_REL){go();return}var sc=document.createElement("script");sc.src="bp_rel.js";sc.onload=go;document.head.appendChild(sc)}catch(e){}})();
/* 本文の自動リンク: 項目名と まったく 同じ 言葉だけ、1ページに つき 1回だけ リンクにする(国名・7人の名前・用語集) */
(function(){try{var art=document.querySelector(".wp-article");var I=window.BP_INDEX;if(!art||!I)return;var me=location.pathname.split("/").pop()||"";
var map={},i,t,f,m,k;
function add(k,f){if(!k||k.length<2||k==="殿"||/[「」…]/.test(k)||f===me)return;if(!map[k]||/^bp_g22-/.test(f))map[k]=f}
for(i=0;i<I.length;i++){f=I[i][0];t=I[i][1];
if(/^bp_g22-/.test(f)){if(!/gyoji/.test(f))add(t.replace(/（.+?がモデル）$/,""),f)}
else if(/^bp_g7-(oko|hyoe|niji)\.html$/.test(f)){m=t.match(/^(.+?ボン)のプロフィール/);if(m)add(m[1],f)}
else if(/^bp_gl/.test(f)){k=t.replace(/\((ボン界|戦国の呼び名|[^)]*期)\)$/,"").replace(/\(([^)]*)\)$/,"");if(/期$/.test(t.replace(/\([^)]*\)$/,""))||k.length>1)add(k,f);var b=t.replace(/\([^)]*\)$/,"");if(b!==k)add(b,f)}}
var base=Object.keys(map),blk={};for(i=0;i<I.length;i++){t=I[i][1].replace(/\([^)]*\)$/,"");if(map[t]||I[i][0]===me)continue;for(var q=0;q<base.length;q++)if(t.indexOf(base[q])>=0){blk[t]=1;break}}
var keys=base.concat(Object.keys(blk)).sort(function(a,b){return b.length-a.length});if(!keys.length)return;
var re=new RegExp(keys.map(function(s){return s.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}).join("|"));
var done={},w=document.createTreeWalker(art,NodeFilter.SHOW_TEXT,{acceptNode:function(n){var p=n.parentNode;while(p&&p!==art){if(/^(A|H1|H2|H3|H4|H5|H6|SUMMARY|ASIDE|NAV|SCRIPT|STYLE|BUTTON|FIGCAPTION)$/.test(p.nodeName)||/wp-lead|wp-pn/.test(p.className||""))return NodeFilter.FILTER_REJECT;p=p.parentNode}return NodeFilter.FILTER_ACCEPT}});
var nodes=[],n;while(n=w.nextNode())nodes.push(n);
for(i=0;i<nodes.length;i++){var node=nodes[i];while(node&&node.nodeValue){m=re.exec(node.nodeValue);if(!m)break;var key=m[0],file=map[key];
if(!file||done[file]){if(m.index+key.length>=node.nodeValue.length)break;node=node.splitText(m.index+key.length);continue}
done[file]=1;var after=node.splitText(m.index);var tail=after.splitText(key.length);var a=document.createElement("a");a.className="wp-ai";a.href=file;a.textContent=key;after.parentNode.replaceChild(a,after);node=tail}}
}catch(e){}})();

/* v1246: Bonpedia の記事目次・更新記録・記事種別・設定マーク */
(function(){try{
var ol=document.querySelector("#toc.mtoc ol");
if(document.getElementById("about")&&ol&&!ol.querySelector('a[href="#about"]')){var li=document.createElement("li");li.style.cssText="margin:6px 0 2px";var b=document.createElement("b");b.style.color="#7A2434";b.textContent="10. Bonpediaについて";var a=document.createElement("a");a.href="#about";a.textContent="Bonpediaの概要・設立経緯・編集方針";a.style.cssText="display:block;padding:3px 0 3px 12px;min-height:24px;color:#2E241C";li.appendChild(b);li.appendChild(a);ol.appendChild(li)}
var art=document.querySelector(".bpw-main .wp-article"),main=document.querySelector(".bpw-main"),file=location.pathname.split("/").pop()||"";
if(art&&main&&file!=="bonpedia.html"){
 var title=(main.querySelector("header#top h1")||{}).textContent||document.title;title=title.replace(/\s+/g," ").trim();
 var type=document.body.getAttribute("data-bp-type");
 if(type==="disambiguation")type="曖昧さ回避ページ";else if(type==="portal")type="ポータルページ";else if(/^bp_gl\d+\.html$/.test(file))type="用語項目";else if(/一覧|用語集|地図/.test(title))type="一覧記事";else type="通常記事";
 var header=main.querySelector("header#top");if(header&&!header.querySelector(".bp-article-type")){var chip=document.createElement("p");chip.className="bp-article-type";chip.textContent="記事の種類："+type;header.appendChild(chip)}
 var headings=[].slice.call(art.querySelectorAll("h2,h3,h4")).filter(function(h){if(h.closest(".wp-article-toc")||h.closest("summary"))return false;if(!h.textContent.trim())return false;if(h.tagName==="H3"&&h.closest(".wp-box"))return false;return h.textContent.trim().replace(/\s+/g," ")!==title});
 if(headings.length>=2&&!art.querySelector(".wp-article-toc")){var toc=document.createElement("details");toc.className="wp-article-toc";toc.open=true;var sum=document.createElement("summary");sum.textContent="目次";toc.appendChild(sum);var list=document.createElement("ol");toc.appendChild(list);headings.forEach(function(h,i){if(!h.id)h.id="bp-auto-section-"+(i+1);var li=document.createElement("li");li.className="level-"+h.tagName.toLowerCase();var a=document.createElement("a");a.href="#"+h.id;a.textContent=h.textContent.replace(/\s+/g," ").trim();li.appendChild(a);list.appendChild(li)});var lead=art.querySelector(".wp-leadp,.wp-lead");if(lead)lead.insertAdjacentElement("afterend",toc);else art.insertBefore(toc,art.firstChild)}
 var foot=main.querySelector(".bpw-foot");
 if(foot&&!foot.querySelector(".cats")){var entry=(window.BP_INDEX||[]).filter(function(x){return x[0]===file})[0];var cats=document.createElement("div");cats.className="cats";var cb=document.createElement("b");cb.textContent="カテゴリ:";cats.appendChild(cb);cats.appendChild(document.createTextNode(" "+(entry?entry[2]:"分類未設定")));foot.insertBefore(cats,foot.firstChild)}
 if(foot&&!foot.querySelector(".wp-refs")){var refs=[],seen={};[].forEach.call(art.querySelectorAll('a[href^="novel"]'),function(a){var href=(a.getAttribute("href")||"").split("#")[0],label=(a.textContent||"").trim();if(href&&!seen[href]){seen[href]=1;refs.push([href,label||href])}});if(refs.length){var box=document.createElement("div");box.className="wp-refs bp-generated-refs";var b=document.createElement("b");b.textContent="参考資料（関連する小説）";box.appendChild(b);var list=document.createElement("ol");refs.forEach(function(r){var li=document.createElement("li"),a=document.createElement("a");a.href=r[0];a.textContent=r[1];li.appendChild(a);list.appendChild(li)});box.appendChild(list);foot.insertBefore(box,foot.firstChild)}}
 function addMarkedGroup(selector,label){var found=[].slice.call(art.querySelectorAll(selector));if(!found.length||!foot)return;var box=document.createElement("div");box.className="wp-refs bp-generated-refs";var b=document.createElement("b");b.textContent=label;box.appendChild(b);var list=document.createElement("ol");found.forEach(function(a){var li=document.createElement("li");li.appendChild(a.cloneNode(true));list.appendChild(li)});box.appendChild(list);foot.insertBefore(box,foot.firstChild)}
 addMarkedGroup("a.bp-source, a[data-bp-source]","出典");addMarkedGroup("a.bp-reference, a[data-bp-reference]","参考資料");
 fetch("bp_koushin.html",{cache:"no-store"}).then(function(r){if(!r.ok)throw new Error("history unavailable");return r.text()}).then(function(html){
  var doc=new DOMParser().parseFromString(html,"text/html"),entries=[].slice.call(doc.querySelectorAll(".bp-history .entry"));
  var matches=entries.filter(function(e){return [].some.call(e.querySelectorAll("a[href]"),function(a){var href=(a.getAttribute("href")||"").split("#")[0].split("?")[0];return href===file})});
  if(!matches.length)return;
  var latest=matches[0],tm=latest.querySelector("time"),ps=[].slice.call(latest.querySelectorAll("p")),meta=document.createElement("div");meta.className="bp-article-meta";
  var p=document.createElement("p"),strong=document.createElement("b");strong.textContent="最終更新日：";p.appendChild(strong);var time=document.createElement("time");if(tm&&tm.getAttribute("datetime"))time.dateTime=tm.getAttribute("datetime");time.textContent=tm?tm.textContent.trim():"更新記録あり";p.appendChild(time);meta.appendChild(p);
  if(ps.length){var d=document.createElement("p");d.textContent=ps[0].textContent.trim();meta.appendChild(d)}
  var link=document.createElement("a");link.href="bp_koushin.html";link.textContent="この記事の更新履歴";meta.appendChild(link);
  var lead=art.querySelector(".wp-leadp,.wp-lead");if(lead)lead.insertAdjacentElement("afterend",meta);else art.insertBefore(meta,art.firstChild);
  if(foot&&!foot.querySelector(".bp-article-history")){var details=document.createElement("details");details.className="bp-article-history";var sm=document.createElement("summary");sm.textContent="この記事の更新記録";details.appendChild(sm);var ul=document.createElement("ul");matches.forEach(function(e){var li=document.createElement("li"),t=e.querySelector("time");if(t){var st=document.createElement("b");st.textContent=t.textContent.trim()+"：";li.appendChild(st)}var desc=e.querySelector("p");if(desc)li.appendChild(document.createTextNode(desc.textContent.trim()));ul.appendChild(li)});details.appendChild(ul);foot.insertBefore(details,foot.firstChild)}
 }).catch(function(){});
}
var pop=null,owner=null;function closeMark(){if(pop){pop.remove();pop=null}if(owner){owner.setAttribute("aria-expanded","false");owner=null}}
document.addEventListener("click",function(e){var mark=e.target.closest&&e.target.closest(".bp-mark");if(!mark){if(pop&&!e.target.closest(".bp-mark-popover"))closeMark();return}e.preventDefault();e.stopPropagation();if(owner===mark){closeMark();return}closeMark();owner=mark;pop=document.createElement("div");pop.className="bp-mark-popover";pop.setAttribute("role","tooltip");pop.textContent=mark.getAttribute("data-bp-tip")||"このマークの説明は、Bonpediaの「Bonpediaについて」で確認できる。";document.body.appendChild(pop);mark.setAttribute("aria-expanded","true");var r=mark.getBoundingClientRect(),w=pop.offsetWidth,h=pop.offsetHeight,left=Math.max(12,Math.min(r.left,innerWidth-w-12)),top=r.bottom+8;if(top+h>innerHeight-8)top=Math.max(8,r.top-h-8);pop.style.left=left+"px";pop.style.top=top+"px"});
document.addEventListener("keydown",function(e){if(e.key==="Escape")closeMark()});
}catch(e){}})();

/* Bonpedia共通ツール：トップ・個別記事の全ページにコピー／更新アイコンを表示 */
(function(){try{
var bar=document.querySelector(".bpw-bar"),logo=bar&&bar.querySelector("a.logo");if(!bar||!logo)return;
function makeButton(id,label,title,path){var b=document.createElement("button");b.type="button";b.id=id;b.setAttribute("aria-label",label);b.title=title;b.style.cssText="flex:none;display:inline-flex;align-items:center;justify-content:center;width:36px;height:36px;margin-left:-7px;padding:0;border:1.8px solid var(--bp-green,#2F5238);border-radius:50%;background:#FFF8EA;color:var(--bp-green,#2F5238);cursor:pointer";
if(path==="copy")b.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.1 0l3-3a5 5 0 0 0-7.1-7.1l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.1 0l-3 3A5 5 0 0 0 11 21.1l1.7-1.7"/></svg>';
else b.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 7v5h-5"/><path d="M4.9 9A8 8 0 0 1 19 6.5L20 12M4 17v-5h5"/><path d="M19.1 15A8 8 0 0 1 5 17.5L4 12"/></svg>';
return b}
var status=document.getElementById("bp-copy-status");if(!status){status=document.createElement("span");status.id="bp-copy-status";status.setAttribute("role","status");status.setAttribute("aria-live","polite");status.style.cssText="position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0";}
var copy=document.getElementById("bp-copy-link");if(!copy){copy=makeButton("bp-copy-link","Bonpediaのページリンクをコピー","リンクをコピー","copy");logo.insertAdjacentElement("afterend",copy);}
var refresh=document.getElementById("bp-refresh-page");if(!refresh){refresh=makeButton("bp-refresh-page","ページを更新","ページを更新","refresh");copy.insertAdjacentElement("afterend",refresh);}
if(!status.isConnected)refresh.insertAdjacentElement("afterend",status);
if(!copy.dataset.bpBound){copy.dataset.bpBound="1";copy.addEventListener("click",function(){var u=location.href;function done(t){status.textContent=t;setTimeout(function(){status.textContent=""},1800)}function fallback(){var t=document.createElement("textarea");t.value=u;t.setAttribute("readonly","");t.style.position="fixed";t.style.opacity="0";document.body.appendChild(t);t.select();var ok=false;try{ok=document.execCommand("copy")}catch(e){}t.remove();return ok}if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(u).then(function(){done("コピーしました")},function(){done(fallback()?"コピーしました":"コピーできませんでした")});else done(fallback()?"コピーしました":"コピーできませんでした")})}
if(!refresh.dataset.bpBound){refresh.dataset.bpBound="1";refresh.addEventListener("click",async function(){if(refresh.disabled)return;refresh.disabled=true;var toast=document.getElementById("bp-refresh-toast");if(!toast){toast=document.createElement("div");toast.id="bp-refresh-toast";toast.setAttribute("role","status");toast.setAttribute("aria-live","polite");toast.style.cssText="position:fixed;left:50%;top:calc(env(safe-area-inset-top,0px) + 12px);transform:translateX(-50%);z-index:2147483647;max-width:calc(100vw - 24px);padding:10px 16px;border:2px solid #55602A;border-radius:12px;background:#FFF8EA;color:#2E241C;font:700 14px/1.5 system-ui,sans-serif;box-shadow:0 3px 12px rgba(0,0,0,.22);text-align:center";document.body.appendChild(toast)}toast.textContent="最新のBonpediaを確認しています…";try{if("serviceWorker" in navigator){var reg=await navigator.serviceWorker.getRegistration();if(reg){await reg.update()}}}catch(e){}toast.textContent="最新のページを読み込みます";var current=new URL(location.href);var fallback=function(){current.searchParams.set("v",String(Date.now()));current.searchParams.set("refresh",String(Date.now()));location.replace(current.toString())};try{var reg=("serviceWorker" in navigator)?await navigator.serviceWorker.getRegistration():null;if(reg)await reg.update()}catch(e){}fetch("version.txt?refresh="+Date.now(),{cache:"no-store"}).then(function(r){if(!r.ok)throw new Error("version");return r.text()}).then(function(v){v=v.trim();if(!/^[0-9]+$/.test(v))throw new Error("version");current.searchParams.set("v",v);current.searchParams.set("refresh",String(Date.now()));location.replace(current.toString())}).catch(fallback)})}
}catch(e){}})();


// Bonpedia編集方針：独立した「にじボンの余談」を本文の流れへ溶け込ませる
(function(){try{
 function mergeInlineHumor(){
  var art=document.querySelector(".wp-article");
  if(!art)return;
  [].forEach.call(art.querySelectorAll("p.wp-humor"),function(p){
   var small=p.querySelector("small");
   if(!small)return;
   var m=(small.textContent||"").trim().match(/^にじボンの余談[：:]\\s*(.+)$/);
   if(!m)return;
   var target=null,n=p.nextElementSibling;
   while(n&&!target){
    if(/^H[1-6]$/.test(n.tagName))break;
    if(n.tagName==="P")target=n;
    else if(n.querySelector)target=n.querySelector("p");
    n=n.nextElementSibling;
   }
   if(!target){
    n=p.previousElementSibling;
    while(n&&!target){
     if(/^H[1-6]$/.test(n.tagName))break;
     if(n.tagName==="P")target=n;
     n=n.previousElementSibling;
    }
   }
   if(target){
    target.appendChild(document.createTextNode(" "+m[1]));
    p.remove();
   }else{
    p.textContent=m[1];
    p.classList.remove("wp-humor");
    p.removeAttribute("style");
   }
  });
 }
 if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",mergeInlineHumor);
 else mergeInlineHumor();
}catch(e){}})();
