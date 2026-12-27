/* ボンの テーマ曲: 小説・Bonpedia・さくしゃのページ用。ボンを えらんで 流す。初期はオフ。
   好きなボン(bm-oshis)の うち 曲がある子から ランダムに 最初の1曲を えらんでおく */
(function(){
if(window.bmNiji)return;
window.bmSet=window.bmSet||{items:[],add:function(f,o){this.items.push({f:f,o:o||9});this.items.sort(function(a,b){return a.o-b.o});if(this.draw)this.draw()}};
var S={
oko:{n:"おこボン",t:"紅彩烈火",g:"オーケストラ・ミリタリーマーチ",f:"theme_oko.mp3"},
niko:{n:"にこボン",t:"陽彩爛漫",g:"ヨーロッパ風ポルカ",f:"theme_niko.mp3"},
hyoe:{n:"ひょえボン",t:"儚彩小夜",g:"幻想的なオーケストラ・ファンタジー",f:"theme_hyoe.mp3"},
mogu:{n:"もぐボン",t:"豊彩饗宴",g:"ケルト・フォーク／フォークダンス",f:"theme_mogu.mp3"},
nemu:{n:"ねむボン",t:"夢彩揺籠",g:"ドリームアンビエント／オルゴール・ファンタジー",f:"theme_nemu.mp3"},
tere:{n:"てれボン",t:"桃彩詩篇",g:"フレンチ・ミュゼット／パリ風アコースティック",f:"theme_tere.mp3"},
niji:{n:"にじボン",t:"虹彩漫談",g:"文豪風の、語るような一曲",f:"world_prism_v2.mp3"}};
var ORD=["oko","niko","hyoe","mogu","nemu","tere","niji"];
/* ページ専用の曲(window.bmNijiExtra=[{k,n,t,g,f}])。あれば ボンの 並びの 最後に足し、最初の曲にする */
var EX=null;try{if(window.bmNijiExtra&&bmNijiExtra.length){EX=bmNijiExtra.filter(function(e){return !e.nd})[0]||null;bmNijiExtra.forEach(function(e){S[e.k]={n:e.n,t:e.t,g:e.g,f:e.f,c:e.c};ORD.push(e.k)})}}catch(e){}
var K="bm-niji";
function ld(){try{return JSON.parse(localStorage.getItem(K))||{}}catch(e){return{}}}
var st=ld();if(!st.ts)st.ts={};function sv(){try{localStorage.setItem(K,JSON.stringify(st))}catch(e){}}
function favs(){var a=[];try{a=JSON.parse(localStorage.getItem("bm-oshis")||"[]")||[]}catch(e){}return a.filter(function(k){return S[k]&&S[k].f})}
var cur=(function(){if(EX)return EX.k;var a=favs();return a.length?a[Math.floor(Math.random()*a.length)]:"niji"})();
var a=document.createElement("audio");a.src=S[cur].f;a.loop=true;a.preload="none";a.hidden=true;
a.volume=(typeof st.v==="number")?st.v:.6;
function add(){document.body&&document.body.appendChild(a)}
if(document.body)add();else document.addEventListener("DOMContentLoaded",add);
var subs=[];function fire(){subs.forEach(function(f){try{f()}catch(e){}})}
function other(){try{if(window.bmBgm&&bmBgm.on())bmBgm.stop()}catch(e){}}
function savePos(){if(a.currentTime>0){st.ts[cur]=a.currentTime;sv()}}
var held=false;function go(){if(document.hidden){held=true;return}other();/* 保存した位置からは再開しない(ページを開いて流すときは、曲のさいしょから) */var p=a.play();if(p&&p.then)p.then(fire,fire);fire()}
function stop(){a.pause();fire()}
function pick(k){if(!S[k]||!S[k].f||k===cur)return;var was=!a.paused;savePos();a.pause();cur=k;a.src=S[k].f;try{a.load()}catch(e){}if(was)go();else fire()}
/* ボンを えらぶボタン(カードと⚙で共通) */
function chips(box){var w=document.createElement("div");w.style.cssText="display:flex;flex-wrap:wrap;gap:6px;margin:4px 0";
ORD.forEach(function(k){var s=S[k],b=document.createElement("button");b.type="button";b.className="sb nj-chip";b.setAttribute("data-k",k);
b.textContent=(s.c&&s.f)?s.c:s.n.replace(/ボン(?=$|\()/,"")+(s.f?"":"(じゅんび中)");
if(!s.f){b.disabled=true;b.setAttribute("aria-disabled","true")}
b.addEventListener("click",function(){pick(k)});w.appendChild(b)});box.appendChild(w);
function r(){[].forEach.call(w.children,function(b){var k=b.getAttribute("data-k");var on=k===cur;b.setAttribute("aria-pressed",on?"true":"false");if(b.disabled){b.style.opacity=".5"}})}
subs.push(r);r()}
var v=document.createElement("label");v.className="vol";v.innerHTML='音量<input type="range" min="0" max="100" step="1" aria-label="テーマ曲の音量">';
var vi=v.querySelector("input");vi.value=Math.round(a.volume*100);
vi.addEventListener("input",function(){a.volume=vi.value/100;st.v=a.volume;sv()});
var last=0;a.addEventListener("timeupdate",function(){var n=Date.now();if(n-last>1500){last=n;savePos()}});
window.addEventListener("pagehide",function(){if(!a.paused)savePos()});
a.addEventListener("play",fire);a.addEventListener("pause",fire);
/* BON MEMORIAが鳴りはじめたら、こちらは止める */
setInterval(function(){try{if(!a.paused&&window.bmBgm&&bmBgm.on())stop()}catch(e){}},500);
/* ページの上にも、目立つカードを出す(トップページでは出さない) */
function card(){
if(window.bmNijiNoCard||document.getElementById("bmNijiCard"))return;
var h=document.querySelector("header");if(!h)return;
var st2=document.createElement("style");
st2.textContent="#bmNijiCard{max-width:880px;margin:12px auto;padding:10px 14px;border:3px solid transparent;border-radius:16px;background:linear-gradient(#FFF8EA,#FFF8EA) padding-box,linear-gradient(90deg,#e0506a,#e8a23a,#4ea86a,#2f64c8,#8a4fc8) border-box;color:#2E241C;font-family:inherit}#bmNijiCard .row{display:flex;align-items:center;gap:12px;flex-wrap:wrap}#bmNijiCard .tx{flex:1;min-width:180px;font-size:14px;line-height:1.5}#bmNijiCard .tx b{display:block;font-size:15px}#bmNijiCard button{min-height:44px;padding:0 16px;border-radius:999px;border:2px solid #2E241C;background:#fff;color:#2E241C;font:700 14px/1 sans-serif;cursor:pointer;box-shadow:0 2px 0 rgba(46,36,28,.25)}#bmNijiCard button.nj-chip{min-height:40px;padding:0 12px;font-size:13px}#bmNijiCard button[aria-pressed=true]{background:#2E241C;color:#fff}#bmNijiCard.on .play{background:linear-gradient(90deg,#f6b8c4,#f6dca8,#b8e0c4,#b4cdf0,#d4bcf0);color:#2E241C}#bmNijiCard button:disabled{cursor:default}#bmNijiCard .n{display:inline-block}";
document.head.appendChild(st2);
var c=document.createElement("div");c.id="bmNijiCard";c.setAttribute("role","group");c.setAttribute("aria-label","ボンの テーマ曲");
var row=document.createElement("div");row.className="row";
var t=document.createElement("div");t.className="tx";
var cb=document.createElement("button");cb.type="button";cb.className="play";
function cu(){var on=!a.paused,s=S[cur];c.className=on?"on":"";
t.innerHTML=on?"<b>♪ "+s.n+"の テーマ曲「"+s.t+"」が 流れているよ</b>"+s.g+"。とめるときは、右のボタンを おしてね。":"<b>♪ ボンの テーマ曲を 流せるよ</b>いまは「"+s.n+"」の「"+s.t+"」("+s.g+")。下で ほかの ボンも えらべるよ。(はじめは オフだよ)";
cb.innerHTML='<span class="n">♪</span> '+(on?"とめる":"流す");cb.setAttribute("aria-pressed",on?"true":"false")}
cb.addEventListener("click",function(){a.paused?go():stop()});
subs.push(cu);cu();
row.appendChild(t);row.appendChild(cb);c.appendChild(row);chips(c);
h.parentNode.insertBefore(c,h.nextSibling);scenes(c)}
/* 場面で 自動で 流す(window.bmNijiScenes=[{id:"見出しのid",k:"曲のキー"}])。「音楽つきで 読む？」に はいと こたえた人だけ。自分で とめたら その回は もう 流さない */
function scenes(c){var L=window.bmNijiScenes;if(!L||!L.length||!("IntersectionObserver" in window))return;
var AK="bm-niji-auto";function ga(){try{return localStorage.getItem(AK)}catch(e){return null}}function sa(v){try{localStorage.setItem(AK,v)}catch(e){}}
var box=document.createElement("div");box.id="bmNijiAuto";box.style.cssText="max-width:880px;margin:12px auto;padding:10px 14px;border:2px solid #2E241C;border-radius:16px;background:#FFF8EA;color:#2E241C;font-size:14px;line-height:1.7";c.parentNode.insertBefore(box,c);
var fired={},pend=null,muted=false,autoOn=false;
function draw(){var v=ga();box.innerHTML="";
if(v===null){var q=document.createElement("span");q.textContent="♪ 音楽つきで 読む？(おはなしの 場面で、テーマ曲が 流れるよ)";box.appendChild(q);
[["はい","1"],["いいえ","0"]].forEach(function(p){var b=document.createElement("button");b.type="button";b.textContent=p[0];b.style.cssText="margin-left:8px;min-height:40px;padding:0 14px;font-size:13px";b.addEventListener("click",function(){sa(p[1]);draw();if(p[1]==="1"){muted=false;fired={};check(true)}});box.appendChild(b)});return}
var b=document.createElement("button");b.type="button";b.setAttribute("aria-pressed",v==="1"?"true":"false");b.textContent="場面で 自動で 流す: "+(v==="1"?"する":"しない");b.style.cssText="min-height:40px;padding:0 14px;font-size:13px";
b.addEventListener("click",function(){sa(v==="1"?"0":"1");draw();if(ga()==="1"){muted=false;fired={};check(true)}else if(autoOn&&!a.paused){autoOn=false;fade(0,700,function(){stop();a.volume=tgt()})}});box.appendChild(b)}
/* 場面で 曲が かわる ときは、フェードアウト→フェードイン(ゆっくり 小さく→もとの 大きさへ) */
var ft=null;function tgt(){return(typeof st.v==="number")?st.v:.6}
function fade(to,ms,cb){clearInterval(ft);var from=a.volume,t0=Date.now();ft=setInterval(function(){var q=Math.min(1,(Date.now()-t0)/ms);a.volume=Math.max(0,Math.min(1,from+(to-from)*q));if(q>=1){clearInterval(ft);ft=null;if(cb)cb()}},40)}
function fire(sc){if(document.hidden||ga()!=="1"||muted||(fired[sc.id]&&cur===sc.k))return;fired[sc.id]=1;
if(sc.k!==cur&&!a.paused){fade(0,1000,function(){pick(sc.k);a.volume=0;fade(tgt(),1200)});fire_ui();return}
if(sc.k!==cur)pick(sc.k);
a.volume=0;var p=a.play();autoOn=true;other();fade(tgt(),1200);
if(p&&p.catch)p.catch(function(){a.volume=tgt();pend=sc;fired[sc.id]=0});fire_ui()}
function fire_ui(){try{fire_()}catch(e){}}
var fire_=function(){subs.forEach(function(f){try{f()}catch(e){}})};
function check(now){L.forEach(function(sc){var h2=document.getElementById(sc.id);if(!h2)return;var r=h2.getBoundingClientRect();if(r.top<window.innerHeight*.6&&(now||true)&&!fired[sc.id]&&sc.__seen)fire(sc)})}
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;L.forEach(function(sc){if(document.getElementById(sc.id)===e.target){sc.__seen=true;fire(sc)}})})},{rootMargin:"0px 0px -40% 0px"});
L.forEach(function(sc){var h2=document.getElementById(sc.id);if(h2)io.observe(h2)});
/* 自分で とめたら、その回は もう 自動で 流さない */
a.addEventListener("pause",function(){if(document.hidden)return;if(a.ended)return;muted=true;autoOn=false});
a.addEventListener("play",function(){muted=false});
/* ブラウザが 自動再生を ことわったら、つぎに 画面を さわったときに 流す */
["pointerdown","keydown","touchend"].forEach(function(t){document.addEventListener(t,function(){if(pend&&ga()==="1"&&!muted){var sc=pend;pend=null;fired[sc.id]=0;fire(sc)}},{passive:true})});
draw()}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",card);else card();
/* 他の 画面や タブを ひらいたら 止める(裏では 流さない)。もどってきたら つづきから */
document.addEventListener("visibilitychange",function(){if(document.hidden){if(!a.paused){held=true;savePos();a.pause()}}else if(held){held=false;var p=a.play();if(p&&p.catch)p.catch(function(){})}});
window.bmNiji={play:go,stop:stop,on:function(){return !a.paused},pick:pick};
if(!window.bmNijiNoPanel&&!document.querySelector('script[src^="bgm.js"]'))bmSet.add(function(d){var l=document.createElement("div");l.className="lb";l.textContent="ボンの テーマ曲";d.appendChild(l);
var pb=document.createElement("button");pb.type="button";pb.className="sb";
function pu(){var on=!a.paused;pb.setAttribute("aria-pressed",on?"true":"false");pb.innerHTML='<span class="n">♪</span> '+S[cur].t+" "+(on?"停止":"を流す")}
pb.addEventListener("click",function(){a.paused?go():stop()});subs.push(pu);pu();
chips(d);d.appendChild(pb);d.appendChild(v)},2);
})();
