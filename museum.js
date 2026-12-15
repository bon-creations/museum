/* 博物館っぽさ: 展示ラベル / 順路 / 館内マップ / 入館券 / 館内アナウンス / 展示室スタンプ(記録はこの端末のブラウザだけ) */
(function(){
if(window.__bmMuseum)return;window.__bmMuseum=1;
var f=(location.pathname.split("/").pop()||"index.html").replace(/\.html$/,"")||"index";
var ROOMS=[
{id:"hall",s:"r-hall",n:"入口ホール",ico:"hall",d:"博物館の入口。展示ではなく、案内のみの場所である。はじめての人は、ここから。",p:["index"]},
{id:"r1",s:"r-1",n:"第1展示室　ボンたちの部屋",ico:"rainbow",d:"ボンたちに会える部屋。",p:["zukan","bon","talk","shindan"]},
{id:"r2",s:"r-2",n:"第2展示室　ものがたりの部屋",ico:"book",d:"ボンたちのおはなしと、ボン界のきまり。",p:["world","novels","novel","novel6","novel5","novel1b","novel2","novel4","novel7"]},
{id:"r3",s:"r-3",n:"第3展示室　あそびの部屋",ico:"game",d:"ゲームで あそべる部屋。",p:["games"]},
{id:"r4",s:"r-4",n:"第4展示室　絵と音の部屋",ico:"palette",d:"イラスト・音楽・壁紙・カレンダー。",p:["gallery","music","wallpaper","calendar"]},
{id:"r5",s:"r-5",n:"資料室　さくしゃボンのすきなもの",ico:"shelf",d:"戦国・エスニック・雑学など、さくしゃボンの「すき」の資料。",p:["creators","sukimono","sukimono_ethnic","sukimono_kenko","sukimono_sengoku","sukimono_zatsu"]}
];
/* 順路(主要な展示) */
var ROUTE=[
["creators","つくった ひと(BON CREATIONS・さくしゃボン)","展示案内","この博物館を つくっている BON CREATIONS と、さくしゃボンの紹介。"],
["zukan","ボンたちの ずかん","図鑑","7人のボンを、ひとりずつ紹介している展示。"],
["talk","ボンたちと おしゃべり","体験展示","ボンたちと、ことばでお話しできる体験コーナー。"],
["shindan","ボン診断","体験展示","あなたに近いボンを占う、ちいさな体験コーナー。"],
["world","ボン界の Bonpedia","資料","ボンたちの暮らす世界の、きまりと設定の資料。"],
["novels","ボンの しょうせつ","文学","ひょえボンの「はじめて」と、番外編の物語を所蔵。"],
["games","ボンちゃんの ゲーム","遊戯","ゲームと、診断・スタンプ帳・おみくじなどの あそびの展示。"],

["gallery","ボンちゃんギャラリー","絵画・写真","イラストや写真を、ならべたギャラリー。"],
["music","ボンちゃんミュージック","音楽","ボンたちの曲を、聴ける展示。"],
["wallpaper","壁紙・アイコン","図案","スマホやパソコンで使える、壁紙とアイコン。"],
["calendar","ボンカレンダー","暦","その月の絵つきカレンダー。"],
["sukimono","さくしゃボンの すきなもの","資料","戦国・エスニック・雑学など、すきなものの資料室。"]
];
var EXTRA={bon:["ボンの ページ","図鑑(個別)","ボンひとりを、くわしく紹介する展示。"],stamp:["スタンプ帳","受付","来館のしるしを集めた、スタンプ帳。"],search:["館内さくいん","案内所","博物館の中を探せる、さくいん。"],
novel:["はじめての おうち","文学(第1話)","星の夜に生まれたボンが、名前をもらうまで。"],novel6:["はじめての ころころ","文学(第3話)","名前をもらう前の、ほやほやのころ。"],novel5:["はじめての おふろ","文学(第2話)","ほやほやのボンが、はじめて おふろに入る。"],novel1b:["はじめての おはよう","文学(第6話)","ことばを覚えて、「にこちゃん」と呼ぶまで。"],novel2:["はじめての お赤飯","文学(第7話)","ちびボン期の、お祝いのおはなし。"],novel4:["はじめての ひとりでできた","文学(第8話)","ちびボンが、ひとりでごはんを作る。"],novel7:["ちいさな日々","文学(7人のボンたちの日常)","ほやほやのころの、ボンたちとの日常。"],
sukimono_ethnic:["エスニック","資料","世界のくらしと食の資料。"],sukimono_kenko:["マッサージ・鍼灸・民間療法","資料","からだとつきあう知恵の資料。"],sukimono_sengoku:["戦国時代","資料","戦国時代の食とくらしの資料。"],sukimono_zatsu:["ふだんの雑学","資料","身のまわりの雑学の資料。"]};
function I(n){return window.bmIco?bmIco(n):""}
function roomOf(p){for(var i=0;i<ROOMS.length;i++)if(ROOMS[i].p.indexOf(p)>=0)return ROOMS[i];return null}
function routeIdx(p){for(var i=0;i<ROUTE.length;i++)if(ROUTE[i][0]===p)return i;return -1}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function ls(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){return null}}
var S=window.bmStamp,room=roomOf(f);
/* 展示室のスタンプ */
if(room&&S&&S.add){try{S.add(room.s)}catch(e){}}
function visited(r){return !!(S&&S.has&&S.has(r.s))}
function nVisited(){var n=0;ROOMS.forEach(function(r){if(visited(r))n++});return n}
/* スタイル */
var st=document.createElement("style");
st.textContent=".bm-plaque .pl-ag{margin:8px 0 2px}.bm-plaque .agb{min-height:44px;padding:0 14px;border:2px solid #7A2434;border-radius:999px;background:#FFF8EA;color:#7A2434;font:700 14px/1 sans-serif;cursor:pointer}.bm-plaque .agt{display:block;margin-top:6px;font-size:14px;line-height:1.7}.bm-plaque{margin:10px 0 14px;padding:10px 14px 9px;border:2px solid #B07A3C;outline:1px solid #B07A3C;outline-offset:3px;border-radius:4px;background:linear-gradient(180deg,#F5E8C8,#E8D4A4);color:#2E241C;line-height:1.7;box-shadow:inset 0 0 0 2px rgba(255,248,234,.7)}"
+".bm-plaque .pl-top{display:flex;flex-wrap:wrap;gap:4px 12px;align-items:baseline;font-size:12px;letter-spacing:.08em;color:#5B4C3E}"
+".bm-plaque .pl-no{font-weight:700;color:#7A2434;font-size:13px}"
+".bm-plaque .pl-t{margin:2px 0 0;font-size:16px;font-weight:700}"
+".bm-plaque .pl-d{margin:2px 0 0;font-size:14px}"
+".bm-plaque details{margin-top:6px;font-size:14px}"
+".bm-plaque summary{cursor:pointer;min-height:32px;display:inline-flex;align-items:center;color:#7A2434;font-weight:700}"
+".bm-fp{margin:8px 0 2px;padding:10px;border:3px double #B07A3C;border-radius:8px;background:repeating-linear-gradient(0deg,rgba(176,122,60,.06) 0 1px,transparent 1px 22px),#FBF2DC;position:relative}"
+".bm-fp .fp-t{margin:0 0 8px;text-align:center;font-size:12px;letter-spacing:.2em;color:#5B4C3E;font-weight:700}"
+".bm-fp .fp-g{display:grid;gap:12px;position:relative}"
+".bm-fp .fp-g:before{content:'';position:absolute;left:50%;top:0;bottom:0;border-left:3px dashed rgba(122,36,52,.35);z-index:0}"
+".bm-fp .rm{position:relative;z-index:1;padding:8px 10px;border:2px solid #8A5A24;border-radius:6px;background:#FFF8EA;box-shadow:2px 2px 0 rgba(138,90,36,.25)}"
+".bm-fp .rm.now{border-color:#7A2434;background:#FFF0F0;box-shadow:0 0 0 3px rgba(122,36,52,.25)}"
+".bm-fp .rm h4{margin:0;font-size:15px;line-height:1.5;color:#2E241C}"
+".bm-fp .rm .st{display:inline-block;margin-left:6px;padding:0 8px;border-radius:999px;font-size:11px;font-weight:700;background:#E6EBC8;color:#55602A;vertical-align:1px}"
+".bm-fp .rm .st.no{background:#EEE6D8;color:#7a6a58}.bm-fp .rm .st.here{background:#7A2434;color:#fff}"
+".bm-fp .rm p{margin:2px 0 4px;font-size:13px;color:#5B4C3E}"
+".bm-fp .rm ul{list-style:none;margin:0;padding:0;display:grid;gap:3px}"
+".bm-fp .rm li{font-size:13px;line-height:1.55;padding:3px 0;border-top:1px dotted rgba(176,122,60,.6)}"
+".bm-fp .rm li b{font-size:11px;color:#7A2434;margin-right:4px}"
+".bm-fp .rm li a{color:#2E241C;font-weight:700}.bm-fp .rm li span{color:#5B4C3E}"
+".bm-fp .rm li.cur a{color:#7A2434;text-decoration:none}"
+".bm-fp .fp-z{margin:10px 0 0;font-size:12px;color:#5B4C3E;text-align:center}"
+"@media(min-width:620px){.bm-fp .fp-g{grid-template-columns:1fr 1fr}.bm-fp .fp-g .wide{grid-column:1/3}}"
+".bm-plaque{position:relative}.bm-plaque:before,.bm-plaque:after{content:'';position:absolute;top:50%;width:7px;height:7px;margin-top:-4px;border-radius:50%;background:radial-gradient(circle at 30% 30%,#fff3c8,#8A5A24)}.bm-plaque:before{left:-1px}.bm-plaque:after{right:-1px}"
+".bm-plaque .pl-h{margin:6px 0 0;font-size:12px;letter-spacing:.12em;color:#7A2434;font-weight:700}"
+".bm-plaque .pl-do{margin:2px 0 0;padding-left:1.2em;font-size:14px;line-height:1.7}"
+".bm-fr{border:5px solid #B07A3C;outline:1px solid #7A5A2C;outline-offset:2px;background:#FFF8EA;padding:3px;box-shadow:inset 0 0 0 1px rgba(122,90,44,.5),2px 3px 6px rgba(60,40,20,.25);box-sizing:border-box}"
+".bm-ex{margin:16px 0}.bm-ex .eh{display:block;margin:0 0 8px;font-weight:700;font-size:15px;letter-spacing:.2em;color:#5B4C3E;text-align:center;border-top:3px double #B07A3C;border-bottom:3px double #B07A3C;padding:6px 0}"
+".bm-ex .gr{display:grid;gap:8px;grid-template-columns:1fr}@media(min-width:620px){.bm-ex .gr{grid-template-columns:1fr 1fr}}"
+".bm-ex a.cd{display:block;padding:8px 10px;border:2px solid #8A5A24;border-radius:4px;background:linear-gradient(180deg,#FFF8EA,#F3E5C4);color:#2E241C;text-decoration:none;box-shadow:2px 2px 0 rgba(138,90,36,.25);line-height:1.6}"
+".bm-ex .cd .n{display:block;font-size:11px;letter-spacing:.1em;color:#7A2434;font-weight:700}.bm-ex .cd .t{display:block;font-size:16px;font-weight:700}.bm-ex .cd .d{display:block;font-size:13px;color:#5B4C3E}"
+".bm-toc{margin:0 0 14px;padding:10px 12px;border:2px solid #B07A3C;border-radius:8px;background:#FFF8EA;font-size:14px;line-height:1.8}.bm-toc b{display:block;font-size:12px;letter-spacing:.2em;color:#7A2434}.bm-toc ol{list-style:none;margin:2px 0 0;padding:0}.bm-toc a{display:block;padding:3px 0;min-height:24px;color:#2E241C;font-weight:700}"
+".bm-route{margin:18px 0 8px;padding:10px 12px;border-top:3px double #B07A3C;border-bottom:3px double #B07A3C;display:flex;flex-wrap:wrap;gap:8px 14px;justify-content:space-between;font-size:15px;line-height:1.6}"
+".bm-route b{display:block;font-size:12px;letter-spacing:.1em;color:#5B4C3E}"
+".bm-route a{color:#2E241C;font-weight:700}"
+".bm-ticket{margin:12px 0;padding:12px 14px;border:2px dashed #7A2434;border-radius:10px;background:#FFF8EA;position:relative}"
+".bm-ticket:before,.bm-ticket:after{content:'';position:absolute;top:50%;width:14px;height:14px;margin-top:-7px;border-radius:50%;background:var(--bg,#F1E4CC);border:2px dashed #7A2434}"
+".bm-ticket:before{left:-9px}.bm-ticket:after{right:-9px}"
+".bm-ticket .tk-h{display:flex;justify-content:space-between;gap:8px;align-items:baseline;font-size:12px;letter-spacing:.14em;color:#7A2434;font-weight:700}"
+".bm-ticket .tk-n{margin:2px 0;font-size:18px;font-weight:700}"
+".bm-ticket p{margin:2px 0;font-size:14px}"
+".bm-ticket .tk-s{font-size:13px;color:#5B4C3E}"
+".bm-ann-in{flex-wrap:wrap!important}.bm-ann.bm-ann-in .al{flex:1 0 100%!important}.bm-ann.bm-ann-in .at{flex:1 1 10em!important;min-width:0}"
+".bm-ann-in{margin:10px 0 0!important;padding:8px 0 0!important;border:0!important;border-top:2px dashed #55602A!important;border-radius:0!important;background:none!important}"
+".bm-al{margin:0 0 4px;font-size:12px;font-weight:700;letter-spacing:.08em;color:#55602A}.bm-al small{font-weight:400}.bm-next{margin-top:6px;font:inherit;font-size:13px;min-height:36px;padding:0 12px;border:2px solid #55602A;border-radius:999px;background:#fff;color:#2E241C;cursor:pointer}"
+".bm-ann{margin:10px 0;padding:8px 12px;border:2px solid #55602A;border-radius:8px;background:#FFF8EA;font-size:14px;line-height:1.7;display:flex;gap:8px;align-items:flex-start}"
+".bm-ann .al{flex:none;font-weight:700;color:#55602A;font-size:12px;letter-spacing:.08em;padding-top:2px}"
+".bm-ann .at{flex:1;min-height:3.4em}"
+".bm-ann button{flex:none;font:inherit;font-size:13px;min-height:36px;padding:0 10px;border:2px solid #55602A;border-radius:999px;background:#fff;color:#2E241C;cursor:pointer}";
document.head.appendChild(st);
/* マップ(details) */
function mapHtml(){
var h='<div class="bm-fp"><p class="fp-t">― 館 内 マ ッ プ ―</p><div class="fp-g">';
ROOMS.forEach(function(r){var top=r.p[0],href=(r.id==="hall")?"index.html":(top+".html"),here=(room&&room.id===r.id);
var st=here?'<span class="st here">いま ここ</span>':(visited(r)?'<span class="st">✓ 見学済</span>':'<span class="st no">未見学</span>');
var ex=[];ROUTE.forEach(function(x,i){if(r.p.indexOf(x[0])>=0)ex.push('<li'+(x[0]===f?' class="cur"':'')+'><b>No.'+("00"+(i+1)).slice(-3)+'</b><a href="'+x[0]+'.html">'+esc(x[1])+'</a><br><span>'+esc(x[3])+'</span></li>')});
h+='<section class="rm'+(here?' now':'')+((r.id==="hall"||r.id==="r5")?' wide':'')+'"><h4>'+r.ico+' <a href="'+href+'" style="color:inherit">'+esc(r.n)+'</a>'+st+'</h4><p>'+esc(r.d)+'</p><ul>'+ex.join('')+'</ul></section>'});
h+='<section class="rm wide"><h4>'+I('ticket')+' 受付・案内所</h4><ul><li><a href="mine.html#stamp">スタンプ帳</a><br><span>見学した展示室のしるしが集まるよ。</span></li><li><a href="search.html">館内さくいん</a><br><span>ことばで、見たい展示を探せるよ。</span></li></ul></section>';
h+='</div><p class="fp-z">点線は順路。上から順に歩くと、ぜんぶ見られるぞ。</p></div>';return h}
/* 展示ラベル */
var DO={creators:["BON CREATIONSが どんな名前かを知る","さくしゃボンと、「ボンちゃん」の名前の由来を読む"],index:["お知らせを見る","展示一覧から行きたい部屋を選ぶ"],
zukan:["7人のボンの性格や好きなものを知る","気になるボンを選んで、くわしいページへ行く"],
bon:["このボンの設定・好きなもの・口ぐせを読む","ほかのボンと見くらべる"],
talk:["ボンを選んで、ことばを送ると返事がもらえる","名前を入れると、そのボン流の呼び方で話しかけてくれる"],
shindan:["いくつかの質問に答える","いまのあなたに近いボンがわかる"],
novels:["ひょえボンのおはなしを順番に読む(第1話から)","「○.5」話の ミニ話も 読める"],
world:["ボンたちの世界のきまりを知る","ほやほやボンや、すんでいる場所の設定を読む"],
games:["ブラウザで ゲームをあそぶ","スマホでもパソコンでも あそべる"],

gallery:["ボンたちのイラストや写真を見る","気に入った絵を探す"],
music:["ボンたちの曲を聴く","曲ごとの紹介やひとこと解説を読む"],
wallpaper:["スマホ・パソコン用の壁紙をもらう","アイコン画像を選ぶ"],
calendar:["その月のボンの絵つきカレンダーを見る","月ごとの絵を見くらべる"],
sukimono:["さくしゃボンの「すき」を4つの資料から選ぶ","戦国・エスニック・療法・雑学の資料室へ"],
stamp:["見学した展示室のスタンプを見る","全部集めてみる"],
search:["ことばを入れて、見たい展示を探す","スペースで区切ると、ぜんぶ含むものだけ出る"]};
DO.novel=DO.novel6=DO.novel5=DO.novel1b=DO.novel2=DO.novel4=DO.novel7=["ひょえボンのおはなしを、章ごとに読む","前後の話へは、ページの下の順路から行ける"];
DO.sukimono_ethnic=DO.sukimono_kenko=DO.sukimono_sengoku=DO.sukimono_zatsu=["さくしゃボンの「すき」の資料を読む","にじボンの解説つき"];
var info=null,ri=routeIdx(f);
if(ri>=0)info=ROUTE[ri];else if(EXTRA[f])info=[f,EXTRA[f][0],EXTRA[f][1],EXTRA[f][2]];
function exNo(){
if(ri>=0)return "No."+("00"+(ri+1)).slice(-3);
var par={bon:"zukan",novel:"novels",novel6:"novels",novel5:"novels",novel1b:"novels",novel2:"novels",novel4:"novels",novel7:"novels",sukimono_ethnic:"sukimono",sukimono_kenko:"sukimono",sukimono_sengoku:"sukimono",sukimono_zatsu:"sukimono"}[f];
if(par){var pi=routeIdx(par);if(pi>=0){var order={novel:1,novel6:2,novel5:3,novel1b:4,novel2:5,novel4:6,novel7:7,sukimono_sengoku:1,sukimono_ethnic:2,sukimono_zatsu:3,sukimono_kenko:4,bon:1}[f];return "No."+("00"+(pi+1)).slice(-3)+"-"+order}}
return ""}
var AG={creators:"この博物館をつくった者たちの案内だ。まずは、ここから見てゆこうではないか！",
zukan:"七人のボンが、ひとりずつ並んでいる。気になる者から見てゆくといいぞ。我輩も、もちろん載っているからな！",
talk:"ボンたちと言葉を交わせる展示だ。遠慮はいらないぞ、話しかけてみるといい。",
shindan:"あなたに近いボンを占う展示だ。結果は、ぜひ誰かに話してみるといいぞ。",
novels:"ボンたちの物語を、順に所蔵している。最初から読むのも、気になる話から読むのも、自由だ。",
world:"ボンたちの暮らす世界の決まりを集めた資料である。じっくり読んでくれ。",
games:"遊びの展示室だ。手を動かして、存分に楽しんでくれ。",

gallery:"絵と写真を並べた展示だ。気に入った一枚を見つけたら、じっくり眺めてみるといいぞ。",
music:"ボンたちの曲を聴ける展示だぞ。ゆっくり耳を傾けてみてくれ。",
wallpaper:"壁紙とアイコンの展示だ。お気に入りは、持ち帰って使ってくれ。",
calendar:"月ごとの絵つき暦だ。今月の一枚を、ぜひ見ていってくれ。",
sukimono:"さくしゃボンの好きなものを集めた資料室だ。気の向くまま、ゆるりと見てゆけ。",
index:"ようこそ、ボンの博物館へ。我輩はにじボン、館内アナウンス担当である。ゆっくり見てゆくといいぞ。"};
function plaque(){
if(!info&&f!=="stamp"&&f!=="search")return null;
if(!info)info=[f,EXTRA[f][0],EXTRA[f][1],EXTRA[f][2]];
var a=document.createElement("aside");a.className="bm-plaque";a.setAttribute("aria-label","展示ラベル");
var no=exNo(),rn=room?room.n:"受付・案内所";
a.innerHTML='<div class="pl-top">'+(no?'<span class="pl-no">展示 '+no+'</span>':'')+'<span>'+esc(rn)+'</span><span>分類：'+esc(info[2])+'</span></div><p class="pl-t">'+esc(info[1])+'</p><p class="pl-d">'+esc(info[3])+'</p>'+(DO[f]?'<p class="pl-h">ここで できること</p><ul class="pl-do"><li>'+DO[f].map(esc).join('</li><li>')+'</li></ul>':'')+(AG[f]?'<p class="pl-ag"><button type="button" class="agb">'+I("phones")+' にじボンの 音声ガイド</button><span class="agt" role="status"></span></p>':'')+'<details><summary>'+I("map")+' 館内マップ・順路を見る</summary>'+mapHtml()+'</details>';
if(AG[f]){var ab=a.querySelector(".agb"),at=a.querySelector(".agt"),sy=window.speechSynthesis;
ab.addEventListener("click",function(){at.textContent="にじボン：「"+AG[f]+"」";if(sy&&window.SpeechSynthesisUtterance){try{if(sy.speaking){sy.cancel();return}var u=new SpeechSynthesisUtterance(AG[f]);u.lang="ja-JP";u.rate=.95;u.pitch=.8;sy.speak(u)}catch(e){}}})}
return a}
var hd=document.querySelector("main > header");
if(hd&&f!=="index"){var pq=plaque();if(pq)hd.parentNode.insertBefore(pq,hd.nextSibling)}
/* 順路 */
if(ri>=0){
var ft=document.querySelector("main > footer")||document.querySelector("footer");
if(ft){var nv=document.createElement("nav");nv.className="bm-route";nv.setAttribute("aria-label","順路");
var pv=ri>0?ROUTE[ri-1]:null,nx=ri<ROUTE.length-1?ROUTE[ri+1]:null;
nv.innerHTML='<div>'+(pv?'<b>← 前の展示</b><a href="'+pv[0]+'.html">'+esc(pv[1])+'</a>':'')+'</div><div style="text-align:right">'+(nx?'<b>次の展示 →</b><a href="'+nx[0]+'.html">'+esc(nx[1])+'</a>':'<b>順路のおわり</b><a href="mine.html#stamp">スタンプ帳を見る</a>')+'</div>';
ft.parentNode.insertBefore(nv,ft)}}
/* トップ: 入館券・館内アナウンス */
function pad(n){return (n<10?"0":"")+n}
if(f==="index"&&hd){
var now=new Date(),today=now.getFullYear()+"."+pad(now.getMonth()+1)+"."+pad(now.getDate());
var first=ls("bm-first");if(!first){first=today;ls("bm-first",first)}
var vc=+ls("bm-vc")||1;
var tk=document.createElement("section");tk.className="bm-ticket";tk.setAttribute("aria-label","入館券");
tk.innerHTML='<div class="tk-h"><span>ADMISSION TICKET</span><span>入館券</span></div><p class="tk-n">BON MUSEUM　ボンちゃんの小さな博物館</p><p>入館日：'+today+'　／　はじめての入館日：'+first+'</p><p>入館：'+vc+'日目　／　見学した展示室：<span id="bmTkN">'+nVisited()+'</span> / '+ROOMS.length+'</p><p class="tk-s">この入館券は、この端末のブラウザの中だけにある、記念のチケットだぞ。展示室を見てまわると、スタンプが押されるぞ。</p><details style="margin-top:6px"><summary style="cursor:pointer;min-height:44px;display:inline-flex;align-items:center;color:#7A2434;font-weight:700">'+I("map")+' 館内マップ・順路を見る</summary>'+mapHtml()+'</details>';
var tdn=document.getElementById("today");if(tdn)tdn.parentNode.insertBefore(tk,tdn.nextSibling);else hd.parentNode.insertBefore(tk,hd.nextSibling);
var M=[];var h=now.getHours();
M.push("館内アナウンスは、副館長の我輩、にじボンが務めよう。順路に従うも、心の向くままに歩くも、見学者の自由だぞ。");
M=M.concat(["展示室は、入口ホール、ボンたちの部屋、ものがたりの部屋、あそびの部屋、絵と音の部屋、そして資料室だ。迷ったときは、館内マップを開いてみてくれ。","受付の「スタンプ帳」には、見学の足跡が記されている。押したのは我輩ではないぞ。ひとりでに押されるのだ。","館内ではお静かに。ボンたちは驚くと「ボン！？」と鳴く。その声は、実に心臓に悪い。","食事の時刻には、「ボーン！」という声が聞こえることがある。案ずるな、それは幸福の音だ。","展示室の札には、展示番号と簡潔な解説が記されている。言葉は短くとも、そこには作者の想いがあるのだ。","おこボンの前では、順番を守ってくれ。待たされるのを、彼女は何より嫌うからな。","もぐボンの近くには、おにぎりの香りが漂う。つまみ食いは、ほどほどにしておくのが賢明だ。","落とし物は、受付の我輩まで届けてくれ。柿が落ちていた場合も、遠慮はいらないぞ。","順路の果てには、スタンプ帳が待っている。すべての展示室を巡った者には、我輩から一言、贈ってやろうではないか！"]);
M=M.concat(["ボンの生まれ方には、いろいろな説がある。どれが本当かは、まだ誰にも分からない。展示室の空気がやわらかいのは、きっとそのせいだ。","館内の温度は、ちょうどよく保たれている。ボンはあたたかい場所に、つい寄ってしまうからな。","小さな見学者が泣いていたら、そっと寄り添ってやってくれ。ボンの本能だぞ。","ボンは、うれしいと体がゆらゆら揺れる。館内で揺れている者がいたら、見なかったふりをしてやってくれ。","おいしいものを見つけると、人に分けたくなる。それもボンの本能である。博物館のお菓子は、まだ見つかっていないがな。","夜になると、ボンは丸くなって眠る。おだんごのようで、愛らしい。展示室で眠る者がいたら、そっと毛布をかけてやろうではないか。","ねむボンは、どこでも眠る。館内で見かけても、起こさないようにな。……もっとも、寝顔を拝むのが目的の者もいるようだが。","てれボンは、褒められると袖で顔を隠す。褒めるときは、そっと伝えるのが礼儀だな。","にこボンは、褒めるときに頭をなでたがる。なでられたら、素直に喜ぶのが、いちばんの返事である。","ひょえボンは、驚くと目が「○」、口が「△」になる。見かけたら、そっとしておいてやろうではないか。大きな声は出さないようにな。","ひょえボンの口ぐせ「ひょえ」は、びっくりしたときの声だ。ご存じない者は、Bonpediaで読んでみるといいぞ。","ボンの名前は、すべて「○○ボン」の形をしている。名字は、持たない。我輩の名も、にじボンだ。","ボンの性別は、ボンによってちがう。見た目も、それぞれ違うのだぞ。","ボンの見た目は、それぞれ違う。同じ二頭身でも、ひとりとして同じ顔はいないな。","ボンの世界の雨は、必ず虹で終わる。我輩の好きな丘も、そのおかげで、にぎわうのだぞ。","ごまは万能調味料である。……と、七人は信じている。博物館の食堂にも置いておこうか、検討中だぞ。","お赤飯は、成長の節目に、みなで食べる。誰かが育ったと気づいたとき、祝うのは周りの者の役目なのだ。","ボンは、食べないと元気がなくなる。見学の途中でお腹が鳴ったら、遠慮なく休憩してゆくといいぞ。","館内にて、おにぎりを見かけたら、それは展示ではない。もぐボンの弁当だぞ。触らないように。","「ボーン！」と聞こえたら、食事の合図だぞ。ボンの本能だから、止めようがない。","展示物にはお手を触れぬように。……ただし、ゲームの展示は、存分に触れてよい。","ボンちゃんミュージックは、音の部屋で聴けるぞ。我輩のテーマ曲もある。耳をすませば、虹のごとき彩りが聞こえるかもしれないな。","壁紙は、お持ち帰り自由である。ただし、つかうときは、ボンたちを大切にしてやってほしいぞ。","ギャラリーは、スワイプで写真を送れる。指をすべらせる感触は、ちょうど、ボンのほっぺのようだな。","にこボンは、歌とダンスとポテトが好きだ。ポテトのにおいがしたら、近くにいるぞ。","てれボンは、文学が好きで、詩を詠む。気に入った一編があれば、そっと胸にしまうといいぞ。","館内で迷ったときは、ひとりで悩まず、我輩に聞いてくれ。……聞こえる距離にいれば、の話だが。","我輩は、館内アナウンスも担当する、副館長兼・専属助手である。ボンの世界では、働かない選択もできるが、我輩は好んで務めているのだ。","新しいボンが生まれる気配がしたら、我輩にはわかる。そのときは、静かに耳をすませてみてくれ。","ボンは、いつでも生まれる。流れ星の夜だけ、という言い伝えは、半分は本当で、半分は詩である。","ボンの国の名は、梵本。首都は、梵京。小さな博物館は、梵京でもっとも有名な場所である。……と、ここでは、そういうことになっているのだ。","はじめて来館した者には、あたたかく挨拶をするのが、館内の礼儀だ。ようこそ、よく来たな。","何度も来館してくれた者には、我輩、いたく感じ入っている。常連殿、ありがとうなのだ！","ボン界の住人は、みな二頭身だ。もし、館内でボンを見かけたら、それは、あなたの心から生まれた者かもしれないぞ。","おやつの時間は決まっていない。おなかがすいたら、食べるのがボンだ。見学者もそうしてみてはどうだ？","忘れ物には、ご用心。昨日、ハンカチを忘れて行った者がいたぞ。持ち主を待って、受付で預かっている。","展示室を出るときは、「ありがとう」と、ひとこと。それだけで、我輩のアナウンスも報われるのである。"]);
M=M.concat(["「ボンたちのおうち」では、七人のボンが暮らしておる。部屋をのぞいて、なでたり、つついたり、してみるといいぞ。","おうちのひょえボンは、ほやほやの姿になることがある。ふにゃふにゃと鳴くのは、ひょえボンだけだ。さびしいと泣くから、構ってやってくれ。","ほやほやのひょえボンには、ミルクがいちばんだ。おうちでは、ごはんの一覧の先頭に出しておいたぞ。","ひょえボンの立ち絵は、十四種類もある。くしゃみ、ウインク、あわあわ……表情の移りかわりを、見逃さないようにな。","おこボンの立ち絵も、十四種類だ。怒った顔ばかりと思うなよ。ねむそうな顔や、ウインクも、ちゃんとあるのだ。","設定のテーマ色は、推しボンと同期するぞ。いちばん上の推しボンの色に、館内がそろうのだ。推しを変えれば、すぐに変わる。","ボンの小説の挿絵は、水彩ステッカー風の新しい画風へ、順に描きかえておる。どの話から変わったか、探してみるといいぞ。","更新の帳面には、新しくなった展示が、日づけつきで書いてある。見逃した者は、のぞいてみてくれ。"]);
if(h>=5&&h<11)M.push("おはよう。朝の博物館は、静かで、空気が澄んでいるな。ゆっくり見てゆくといいぞ。");
if(h>=11&&h<14)M.push("昼どきだぞ。「ボーン！」の声が聞こえる刻限だ。腹ごしらえも、見学のうちである。");
if(h>=14&&h<18)M.push("午後の光が、展示室をやさしく照らしている。いまが、いちばん見学に向く時間かもしれないな。");
if(h>=18&&h<23)M.push("夜の博物館は、ひっそりとして、いいものだな。ボンたちも、そろそろ丸くなる時刻であるな。");
if(h>=23||h<5)M.push("夜ふかしだな。ボンも夜はまるまって眠る。そなたも、そろそろ休んではどうだ？");
var g=document.getElementById("tdGreet");
if(g){var td=document.getElementById("today");
var box=document.createElement("div");box.className="bm-ann";box.setAttribute("role","region");box.setAttribute("aria-label","館内アナウンス");box.style.cssText="align-items:center;margin:14px 0";
var im=document.createElement("img");im.src="icon_round_niji.png";im.alt="にじボン";im.width=56;im.height=56;im.style.cssText="flex:none;width:56px;height:56px;border-radius:50%;border:2px solid #55602A;background:#fff";
var bd=document.createElement("div");bd.style.cssText="flex:1;min-width:0";
var lab=document.createElement("p");lab.className="bm-al";lab.innerHTML=I("mega")+" 館内アナウンス　<small>担当：にじボン</small>";
var tx=document.createElement("p");tx.id="bmAnTx";tx.style.cssText="margin:0 0 6px;line-height:1.7";
var bt=document.createElement("button");bt.type="button";bt.id="bmAn";bt.className="bm-next";bt.textContent="つぎのアナウンス";bt.setAttribute("aria-label","次のアナウンス");
bd.appendChild(lab);bd.appendChild(tx);bd.appendChild(bt);box.appendChild(im);box.appendChild(bd);
if(td&&td.parentNode){var ev0=document.getElementById("evt");td.parentNode.insertBefore(box,ev0&&ev0.parentNode===td.parentNode?ev0:td.nextSibling)}else g.parentNode.insertBefore(box,g);
g.style.display="none";
var ai=0,tm=0,first=(g.textContent||"").trim();if(first)M.unshift(first);
var WD=["日","月","火","水","木","金","土"],mo=now.getMonth()+1,dy=now.getDate();
var SEA={1:"新春の空気が残る時季だな。",2:"寒さの底だが、ボンは寄りそってあたたまるぞ。",3:"春のけはいが、すこしずつ近づいているな。",4:"桜の季節だ。ボンも花の下で、ゆらゆら揺れるぞ。",5:"若葉のかおる、気持ちのよい時季だ。",6:"雨の季節だ。傘の下で、ボンは小さくなって歩くぞ。",7:"暑い日がつづくな。水分を忘れずにな。",8:"夏の盛りだ。ボンは冷たいものに目がないぞ。",9:"実りの秋のはじまりだ。食べ物がおいしくなるな。",10:"秋が深まってきたな。柿もおいしい時季だ。",11:"木枯らしの季節だな。ボンは丸くなりがちだぞ。",12:"師走だな。ボンたちも、年の瀬のしたくで、そわそわしているぞ。"};
var dm="本日は"+now.getFullYear()+"年"+mo+"月"+dy+"日、"+WD[now.getDay()]+"曜日である。"+SEA[mo];
if(dy===1)dm+="　ついたちだ。新しい月の、はじまりの日だぞ。";
if(mo===12&&dy===31)dm="本日は大晦日、十二月三十一日である。よい年の瀬を過ごされよ。";
if(mo===1&&dy===1)dm="あけましておめでとう。本日は"+now.getFullYear()+"年一月一日である。今年も、博物館をよろしく頼むぞ。";
M.unshift(dm);
function show(){tx.textContent=(ai>0&&ai%7===0)?dm:M[ai%M.length];ai++}
function auto(){clearInterval(tm);if(window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches)return;tm=setInterval(function(){if(!document.hidden)show()},12000)}
show();auto();bt.addEventListener("click",function(){show();auto()})}
var el=document.createElement("section");el.className="bm-ex";el.setAttribute("aria-label","展示一覧");
var eh='<div class="gr">';ROUTE.forEach(function(x,i){eh+='<a class="cd" href="'+x[0]+'.html"><span class="n">No.'+("00"+(i+1)).slice(-3)+'　'+esc(x[2])+'</span><span class="t">'+esc(x[1])+'</span><span class="d">'+esc(x[3])+'</span></a>'});
el.innerHTML='<details class="bm-exd"><summary>展 示 一 覧 ・ 全'+ROUTE.length+'室(ひらく)</summary>'+eh+'</div></details>';tk.parentNode.insertBefore(el,tk.nextSibling);
}
/* 全展示室を見た: 一度だけ館長のひとこと */
function allDone(){if(!S||nVisited()<ROOMS.length||ls("bm-allrooms"))return;ls("bm-allrooms","1");
var d=document.createElement("div");d.setAttribute("role","status");d.textContent="にじボン：「すべての展示室を巡ったのか！ 見事だぞ。我輩、いたく感じ入った。よく来てくれたな」";d.style.cssText="position:fixed;left:50%;bottom:max(24px,env(safe-area-inset-bottom));transform:translateX(-50%);z-index:9998;max-width:88vw;padding:12px 18px;border:2px solid #2E241C;border-radius:16px;background:#FFF8EA;color:#2E241C;font:700 15px/1.6 sans-serif;box-shadow:0 3px 0 rgba(46,36,28,.35)";
document.body.appendChild(d);setTimeout(function(){d.remove()},6000)}
setTimeout(allDone,1500);


/* 目次(長いページだけ) */
if(/^(world|sukimono_ethnic|wallpaper)$/.test(f)){
var hs=[].slice.call(document.querySelectorAll("main h2[id]")).filter(function(h){var s=h.querySelector(".t");return s&&s.textContent.indexOf("あんない")<0});
if(hs.length>=3&&!document.querySelector("nav.mtoc")){var tc=document.createElement("nav");tc.className="bm-toc";tc.setAttribute("aria-label","このページの目次");
tc.innerHTML='<b>もくじ</b><ol>'+hs.map(function(h,i){return '<li><a href="#'+h.id+'">'+(i+1)+'. '+esc(h.querySelector(".t").textContent.trim())+'</a></li>'}).join('')+'</ol>';
var pqe=document.querySelector(".bm-plaque")||hd;if(pqe)pqe.parentNode.insertBefore(tc,pqe.nextSibling)}}
/* 額縁: 大きめの絵に額縁をつける */
function frame(){var im=document.querySelectorAll("main img");for(var i=0;i<im.length;i++){var m=im[i];if(m.closest("header,nav,button,a.cd,.bm-ticket,.bm-ann,.bm-fp")||m.classList.contains("bm-fr"))continue;if(m.complete&&m.naturalWidth>=240&&m.clientWidth>=160)m.classList.add("bm-fr")}}
window.addEventListener("load",function(){frame();setTimeout(frame,800)});
})();

/* ユーザー目線の調整: 長い章題のはみ出し防止・館内図のリンクを押しやすく */
(function(){try{var st=document.createElement("style");st.id="bmfix1";st.textContent="h2 .t{flex:0 1 auto!important;min-width:0;overflow-wrap:anywhere}h2{min-width:0}.fp-g .rm a{display:inline-block;padding:7px 0;min-height:32px}";document.head.appendChild(st)}catch(e){}})();

/* ユーザー目線の調整2: 一覧を上へ・シェア欄を下へ・つづきから読む */
(function(){try{
var b=document.body,sel=b.getAttribute("data-list-first");
if(sel){var first=document.querySelector(sel),hd=document.querySelector("main > header");
 if(first&&hd){var par=first.parentNode,mv=[],n=hd.nextElementSibling;
  while(n&&n!==first){mv.push(n);n=n.nextElementSibling}
  if(first.parentNode!==hd.parentNode){mv=[]}
  if(mv.length){var pos=b.getAttribute("data-list-pos"),ref;
   if(pos==="after"){ref=first.nextSibling;mv.forEach(function(e){par.insertBefore(e,ref)})}
   else{var ft=par.querySelector(":scope > footer");ref=ft?(ft.previousElementSibling&&ft.previousElementSibling.classList.contains("band")?ft.previousElementSibling:ft):null;mv.forEach(function(e){par.insertBefore(e,ref)})}}}}
var sb=document.querySelector(".sharebar");
if(sb&&/(^|\/)(index\.html)?$|games\.html$/.test(location.pathname)){var f2=document.querySelector("main > footer");if(f2){f2.parentNode.insertBefore(sb,f2)}}
var K="bmRead",p=location.pathname.split("/").pop();
if(/^novel\d*b?\.html$/.test(p)){var secs=[].slice.call(document.querySelectorAll('section[aria-labelledby^="n"]'));
 if(secs.length>1){var tm=null,sv=function(){var cur=null,h=innerHeight*.4;secs.forEach(function(s){if(s.getBoundingClientRect().top<h)cur=s});
  if(!cur)return;var id=cur.getAttribute("aria-labelledby"),t=cur.querySelector("h2 .t");
  try{localStorage.setItem(K,JSON.stringify({p:p,id:id,ct:t?t.textContent.trim():"",t:document.title.split("｜")[0]}))}catch(e){}};
  addEventListener("scroll",function(){clearTimeout(tm);tm=setTimeout(sv,400)},{passive:true})}}
if(p==="novels.html"){var r=null;try{r=JSON.parse(localStorage.getItem(K)||"null")}catch(e){}
 var lst=document.querySelector("section[aria-labelledby=\"k1\"]");
 if(r&&r.p&&r.id&&lst){var a=document.createElement("a");a.href=r.p+"#"+r.id;a.className="bm-resume";
  a.setAttribute("style","display:flex;align-items:center;gap:12px;text-decoration:none;color:var(--ink);background:var(--card);border:3px solid var(--khaki);border-radius:10px;padding:12px 16px;min-height:56px;margin:0 0 14px;line-height:1.5");
  a.innerHTML='<span style="flex:none;font-size:13px;background:var(--khaki);color:#fff;border-radius:6px;padding:1px 8px">つづきから</span><span><b>'+r.t.replace(/</g,"&lt;")+'</b><br><small>'+r.ct.replace(/</g,"&lt;")+' から よむ</small></span><span style="margin-left:auto;font-weight:700;font-size:20px">→</span>';
  lst.parentNode.insertBefore(a,lst)}}
}catch(e){}})();

/* ユーザー目線の調整3: 小さい文字・状態ラベルの読みやすさ */
(function(){try{var st=document.createElement("style");st.id="bmfix2";st.textContent=".bm-fp .rm .st{font-size:13px;color:#434D1F}.bm-fp .rm li b,.bm-ex .cd .n{font-size:13px}.tag{font-size:15px!important}.tag.app{background:#B8334F!important}.tag.st-upd{background:#9C5A08!important}.tag.st-done{background:#35607E!important}";document.head.appendChild(st)}catch(e){}})();

/* --- すきに かえる: visitor prefs (bm-fs = font size, bm-hidenew = hide 新着) --- */
(function(){try{localStorage.removeItem("bm-fs");
if(localStorage.getItem("bm-hidenew")==="1"){var n=document.getElementById("newband");if(n)n.style.display="none"}}catch(e){}})();

/* --- すきに かえる (visitor prefs) --- */
window.bmOshiKey=function(){var ok=["oko","niko","hyoe","mogu","nemu","tere","niji"];try{var a=JSON.parse(localStorage.getItem("bm-oshis")||"[]")||[];for(var i=0;i<a.length;i++)if(ok.indexOf(a[i])>=0)return a[i];var o=localStorage.getItem("bm-oshi");if(ok.indexOf(o)>=0)return o}catch(e){}return "oko"};

/* ページ共通の案内カード(.njg)を推しボンの口調・顔・色へ切り替える */
(function(){
"use strict";
var people={
oko:{name:"おこボン",color:"#C8402F",say:function(t){return "アタシが案内するわ！ "+t+" 気になるところから見ていきなさいよね！"}},
niko:{name:"にこボン",color:"#E0A21F",say:function(t){return t+" いっしょに見ていこうね！"}},
hyoe:{name:"ひょえボン",color:"#2F3B7C",say:function(t){return t+"。ボンも いっしょに見ていくね……"}},
mogu:{name:"もぐボン",color:"#3F7B4C",say:function(t){return "うちと一緒に見ていこうね。"+t+" のんびり楽しんでね〜。"}},
nemu:{name:"ねむボン",color:"#7A4DB0",say:function(t){return "僕と一緒に、ゆっくり見ていこう……。"+t+" あわてなくて大丈夫だよ……。"}},
tere:{name:"てれボン",color:"#D4527F",say:function(t){return "私がご案内しますね。"+t+" どうぞ、ごゆっくりご覧ください。"}}
};
var topics={
"index.html":"博物館の入口だよ。展示やゲーム、音楽など、好きなところから訪ねてみてね。",
"hajimete.html":"はじめて来た人への案内と、よくある質問をまとめているよ。分からないことがあったら、ここを見てみてね。",
"tenji.html":"展示の一覧だよ。気になる部屋を選んで、好きな順に見ていってね。",
"gallery.html":"写真とイラストの展示室だよ。お気に入りの作品を探してみてね。",
"music.html":"音楽のページだよ。気になる曲を選んで、ゆっくり聴いてみてね。",
"games.html":"ゲームのページだよ。遊んでみたい作品を選んでね。",
"zukan.html":"ボンたちの図鑑だよ。気になるボンのプロフィールを読んでみてね。",
"world.html":"ボン界の世界観を紹介するページだよ。歴史や暮らしをのぞいてみてね。",
"creators.html":"BON CREATIONSの紹介ページだよ。作品や制作のことを見ていってね。",
"oheya.html":"ボンたちのお部屋だよ。好きなボンを選んで、ゆっくり過ごしてね。",
"talk.html":"ボンたちとおしゃべりできるページだよ。話してみたいボンを選んでね。",
"events.html":"季節の行事を紹介するページだよ。行事や日付を確かめてみてね。",
"letter.html":"ボンへのお手紙を受け付けているよ。案内に沿って書いてみてね。",
"news.html":"新しい作品やページのお知らせだよ。気になる更新を見ていってね。",
"tour.html":"館内をめぐるための案内だよ。行きたい場所を見つけてね。",
"search.html":"館内のページを探せるよ。気になる言葉を入力してみてね。",
"novels.html":"ボンたちの物語を集めた書庫だよ。読みたいお話を選んでね。"
};
var ids=["oko","niko","hyoe","mogu","nemu","tere"];
function selected(){try{return window.bmOshiKey?window.bmOshiKey():"oko"}catch(e){return "oko"}}
function topicFor(){var file=(location.pathname.split("/").pop()||"index.html").toLowerCase();if(topics[file])return topics[file];var h=document.querySelector("main h1,header h1,h1");var title=h?(h.textContent||"").replace(/\s+/g," ").trim():"このページ";return "ここは「"+title+"」のページだよ。気になるところから、ゆっくり見ていってね。"}
function paint(){
var file=(location.pathname.split("/").pop()||"index.html").toLowerCase();
if(/^bp_|^bonpedia\.html$/.test(file))return;
var id=selected(),cards=document.querySelectorAll(".njg:not(.njg2)");
cards.forEach(function(card){
var img=card.querySelector("img"),p=card.querySelector("p");
if(!img||!p)return;
if(!card.hasAttribute("data-bm-guide-original-html")){
card.setAttribute("data-bm-guide-original-html",p.innerHTML);
card.setAttribute("data-bm-guide-original-src",img.getAttribute("src")||"");
card.setAttribute("data-bm-guide-original-alt",img.getAttribute("alt")||"");
card.setAttribute("data-bm-guide-original-border",card.style.borderColor||"");
}
if(id==="niji"||!people[id]){
p.innerHTML=card.getAttribute("data-bm-guide-original-html")||p.innerHTML;
img.src=card.getAttribute("data-bm-guide-original-src")||"icon_round_niji.png";
img.alt=card.getAttribute("data-bm-guide-original-alt")||"にじボン";
card.style.borderColor=card.getAttribute("data-bm-guide-original-border")||"";
return;
}
var b=people[id],strong=document.createElement("b");
strong.textContent=b.name;p.textContent="";
p.appendChild(strong);p.appendChild(document.createTextNode("「"+b.say(topicFor())+"」"));
img.src="icon_round_"+id+".png";img.alt=b.name;card.style.borderColor=b.color;
});
/* 案内文のうち、副館長の一人称で固定されたページ固有の導入文も切り替える */
var intros=document.querySelectorAll(".lead,.zintro");
intros.forEach(function(el){
if(el.closest(".njg")||el.closest(".njg2"))return;
if(!/(我輩|にじボン|副館長)/.test(el.textContent||""))return;
if(!el.hasAttribute("data-bm-intro-original"))el.setAttribute("data-bm-intro-original",el.innerHTML);
if(id==="niji"||!people[id]){el.innerHTML=el.getAttribute("data-bm-intro-original")||el.innerHTML;return;}
var b=people[id];el.textContent=b.say(topicFor());
});
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",paint);else paint();
window.addEventListener("bm:oshi-change",paint);
window.addEventListener("storage",function(e){if(!e||["bm-oshis","bm-oshi"].indexOf(e.key)>=0)paint()});
})();

(function(){try{var r=document.documentElement,g=function(k){return localStorage.getItem(k)};
var ACC={sakusha:"#66752F",wine:"#7A2434",oko:"#C8402F",niko:"#9A6A0C",hyoe:"#2F3B7C",mogu:"#3F7B4C",nemu:"#7A4DB0",tere:"#D4527F",niji:"#7D7D7D"};var acc=null;if(window.bmAccent)bmAccent.apply();
if(acc){r.style.setProperty("--vermilion",acc[0]);r.style.setProperty("--khaki",acc[1])}
var css="";if(g("bm-still")==="1"){r.setAttribute("data-bm-still","1");css+="html[data-bm-still] *{animation:none!important;transition:none!important}"}
if(g("bm-hidenews")==="1")css+=".news,.bm-ann{display:none!important}";
if(g("bm-hidenew")==="1")css+="#newband,.news,.bm-ann{display:none!important}";
if(css){var s=document.createElement("style");s.textContent=css;document.head.appendChild(s)}
}catch(e){}})();

/* このページのもくじ: 右端に固定の小さなタブ。押すと見出し一覧が開く */
(function(){
function go(){
try{
var m=document.querySelector("main");if(!m||document.getElementById("bmTocTab"))return;
var hs=[].filter.call(m.querySelectorAll("h2[id]"),function(h){return (h.textContent||"").trim()});
if(hs.length<3)return;
var st=document.createElement("style");
st.textContent="#bmTocTab{position:fixed;right:0;top:38%;z-index:9982;writing-mode:vertical-rl;background:var(--khaki,#66752F);color:#fff;border:0;border-radius:10px 0 0 10px;padding:12px 7px;min-width:44px;min-height:44px;font:700 13px/1.2 inherit;letter-spacing:.08em;cursor:pointer;box-shadow:-1px 1px 4px rgba(0,0,0,.25)}#bmTocBox{position:fixed;right:0;top:12%;bottom:12%;z-index:9981;width:min(78vw,300px);overflow:auto;background:#fffdf7;color:#333;border:2px solid var(--khaki,#66752F);border-right:0;border-radius:12px 0 0 12px;padding:10px 14px;box-shadow:-2px 2px 8px rgba(0,0,0,.3);display:none}#bmTocBox.on{display:block}#bmTocBox b{display:block;margin-bottom:4px}#bmTocBox ul{margin:0;padding-left:1.2em;line-height:2.1}#bmTocBox a{color:inherit}";
document.head.appendChild(st);
var b=document.createElement("button");b.id="bmTocTab";b.type="button";b.textContent="このページの もくじ";b.setAttribute("aria-expanded","false");b.setAttribute("aria-controls","bmTocBox");
var bx=document.createElement("nav");bx.id="bmTocBox";bx.setAttribute("aria-label","このページの もくじ");
var t=document.createElement("b");t.textContent="このページの もくじ";bx.appendChild(t);var cl=document.createElement("button");cl.type="button";cl.textContent="✕ とじる";cl.style.cssText="display:block;margin:0 0 6px auto;min-height:44px;padding:6px 14px;border:2px solid var(--khaki,#66752F);border-radius:999px;background:#fff;color:#333;font:700 14px/1 inherit;cursor:pointer";cl.addEventListener("click",function(){set(false)});bx.appendChild(cl);
var ul=document.createElement("ul");
hs.forEach(function(h){var s=h.querySelector(".t"),x=(s||h).textContent.trim();var li=document.createElement("li"),a=document.createElement("a");a.href="#"+h.id;a.textContent=x;li.appendChild(a);ul.appendChild(li)});
bx.appendChild(ul);
function set(o){bx.classList.toggle("on",o);b.setAttribute("aria-expanded",o?"true":"false")}
b.addEventListener("click",function(){set(!bx.classList.contains("on"))});
bx.addEventListener("click",function(e){if(e.target.tagName==="A")set(false)});
document.addEventListener("click",function(e){if(bx.classList.contains("on")&&!bx.contains(e.target)&&e.target!==b)set(false)});document.addEventListener("keydown",function(e){if(e.key==="Escape")set(false)});
document.body.appendChild(b);document.body.appendChild(bx);
}catch(e){}}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",go);else go();
})();

/* v491: つづきから・ガイドツアー・来館カード・バックアップ */
(function(){var s=document.createElement("script");s.src="bmplus.js?v=492";document.head.appendChild(s)})();

/* v639: 読んだ小説・あそんだゲームの記録(この端末のブラウザだけ) */
(function(){try{
function J(k,d){try{var v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}}
function add(k,v){try{var a=J(k,[]);if(!Array.isArray(a))a=[];if(a.indexOf(v)<0){a.push(v);localStorage.setItem(k,JSON.stringify(a))}}catch(e){}}
var p=(location.pathname.split("/").pop()||"");
if(/^novel(\d+|_sakusha\d+|_aisatsu)?\.html$/.test(p)&&p!=="novels.html"&&p!=="novel_order.html")add("bm-read",p);
document.addEventListener("click",function(e){var a=e.target&&e.target.closest&&e.target.closest("a[href]");if(!a)return;var h=a.getAttribute("href")||"";var m=h.match(/^https:\/\/bon-creations\.github\.io\/([^\/]+)\//);if(m&&m[1]!=="museum")add("bm-played",m[1])},true)
}catch(e){}})();

/* ホーム画面アプリ(単独ウィンドウ)のときだけ、画面の したに もどる・ホーム・さがす・すすむ を 出す */
(function(){try{
var app=window.__BPAPP||(window.matchMedia&&window.matchMedia("(display-mode: standalone)").matches)||window.navigator.standalone===true;
var p=location.pathname.split("/").pop()||"index.html";
if((!app&&p!=="koushin.html"&&p!=="bon-central.html")||window.__bpHist||window.__mnav||!document.body)return;
if(/^bp_|^bonpedia|^shinjitsu/.test(p))return;
window.__mnav=1;
var st=document.createElement("style");st.textContent="#m-nav{position:fixed;left:50%;transform:translateX(-50%);bottom:calc(10px + env(safe-area-inset-bottom,0px));z-index:60;display:flex;gap:6px;padding:6px;background:#FFF8EA;border:2px solid #B07A3C;border-radius:999px;box-shadow:0 2px 8px rgba(0,0,0,.25)}#m-nav button,#m-nav a{min-width:56px;min-height:44px;padding:0 12px;border:0;border-radius:999px;background:#EAD9B2;color:#2E241C;font:700 20px/1 inherit;font-family:inherit;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;text-decoration:none}#m-nav button:active,#m-nav a:active{background:#B07A3C;color:#fff}body{padding-bottom:70px}";document.head.appendChild(st);
var d=document.createElement("div");d.id="m-nav";d.setAttribute("role","group");d.setAttribute("aria-label","ページの いきき");
function btn(t,l,fn){var b=document.createElement("button");b.type="button";b.innerHTML=t;b.setAttribute("aria-label",l);b.title=l;b.onclick=fn;d.appendChild(b)}
function link(t,l,h){var a=document.createElement("a");a.href=h;a.innerHTML=t;a.setAttribute("aria-label",l);a.title=l;d.appendChild(a)}
btn('<svg viewBox="0 0 24 24" width="22" height="22" fill="rgba(46,36,28,.12)" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M16.9 5.5C13.2 8 9.9 10 6.3 12C9.9 14.2 13.2 16.3 17 18.6C17.2 14.3 17 9.8 16.9 5.5Z"/></svg>',"ひとつ まえの ページへ もどる",function(){history.back()});
if(p!=="index.html")link('<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M3.5 12.2L12 4.6L20.5 12.1"/><path d="M5.8 10.7L5.9 19.5L18.2 19.4L18.1 10.6"/><path d="M10 19.4L10.1 14L14 14.1L14 19.3"/></svg>',"トップページへ","index.html");
if(p!=="search.html")link('<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M10.4 4.8C13.6 4.6 16.1 7.2 16 10.4C15.9 13.6 13.3 16 10.2 15.9C7 15.8 4.6 13.2 4.8 10C4.9 7.2 7.3 4.9 10.4 4.8Z"/><path d="M14.6 14.8L19.7 19.8"/></svg>',"サイトを さがす","search.html");
btn('<svg viewBox="0 0 24 24" width="22" height="22" fill="rgba(46,36,28,.12)" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M7.1 5.5C10.8 8 14.1 10 17.7 12C14.1 14.2 10.8 16.3 7 18.6C6.8 14.3 7 9.8 7.1 5.5Z"/></svg>',"ひとつ さきの ページへ すすむ",function(){history.forward()});
document.body.appendChild(d)}catch(e){}})();
/* Bonpediaの ページでも、新しい版が あったら 自動で こうしんする(autoupdate.js)。更新中の 絵は Bonpedia用 */
(function(){try{if(/\/(bonpedia|bp_)[^\/]*?(\.html)?$/.test(location.pathname)&&!window.BM_AU){var s=document.createElement("script");s.src="autoupdate.js";document.head.appendChild(s)}}catch(e){}})();
/* Bonpediaの各記事でも、ホーム画面アプリ用の表示制御を読み込む */
(function(){try{if(/^(bonpedia|bp_).*\.html$/.test(location.pathname.split("/").pop()||"")&&!window.__BPAppLoader){window.__BPAppLoader=1;var s=document.createElement("script");s.src="bp_app.js";document.head.appendChild(s)}}catch(e){}})();

/* 共通レア演出は停止 */
