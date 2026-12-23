/* サイト共通BGM(BON MEMORIA／ボンの テーマ曲を ⚙ から えらべる)。初期はオフ。再生状態と位置はlocalStorageで引き継ぐ */
(function(){
if(!window.bmStamp){var ss=document.createElement("script");ss.src="stamp.js";document.head.appendChild(ss)}
try{if(localStorage.getItem("bm-nobgm")==="1")return}catch(e){}
if(window.bmBgm)return;
window.bmSet=window.bmSet||{items:[],add:function(f,o){this.items.push({f:f,o:o||9});this.items.sort(function(a,b){return a.o-b.o});if(this.draw)this.draw()}};

var TR={memoria:{t:"BON MEMORIA",f:"bgm.mp3",n:"BON MEMORIA"},oko:{t:"紅彩烈火",f:"theme_oko.mp3",n:"おこ"},niko:{t:"陽彩爛漫",f:"theme_niko.mp3",n:"にこ"},hyoe:{t:"儚彩小夜",f:"theme_hyoe.mp3",n:"ひょえ"},okosong:{t:"アタシはアタシ",f:"vocal_oko_atashi_wa_atashi.mp3",n:"おこ キャラソン"},nikosong:{t:"きらきら☆ハーモニー",f:"vocal_niko_kirakira_harmony.mp3",n:"にこ キャラソン"},mogusong:{t:"おかわり いいよ〜",f:"song_mogu_okawari.mp3",n:"もぐ キャラソン"},nemusong:{t:"ゆめの なかで あおう",f:"song_nemu_yume.mp3",n:"ねむ キャラソン"},teresong:{t:"ことばの ページ",f:"song_tere_kotoba.mp3",n:"てれ キャラソン"},nijisong:{t:"刻め 年代記",f:"song_niji_kizame.mp3",n:"にじ キャラソン"},sakushasong:{t:"ふらりと 入ってください",f:"song_sakusha_furari.mp3",n:"さくしゃ キャラソン"},hyoemaigo:{t:"ちいさな迷子",f:"vocal_hyoe_chiisana_maigo.mp3",n:"ひょえ キャラソン(ほやほや)"},hyoesong:{t:"ボンは ひょえボン",f:"song_hyoe_bon_wa_hyoebon.mp3",n:"ひょえ キャラソン(ちび)"},mogu:{t:"豊彩饗宴",f:"theme_mogu.mp3",n:"もぐ"},nemu:{t:"夢彩揺籠",f:"theme_nemu.mp3",n:"ねむ"},tere:{t:"桃彩詩篇",f:"theme_tere.mp3",n:"てれ"},niji:{t:"虹彩漫談",f:"world_prism_v2.mp3",n:"にじ"},daily:{t:"ボンの日常",f:"bon_daily.mp3",n:"ボンハウス"},life:{t:"ボンボンライフ",f:"bgm_bonbonlife.mp3",n:"ボンボンライフ"}};
var PRO=(function(){try{var e=document.getElementById("pro-frame");if(!e)return null;var m=/border-color:#([0-9A-Fa-f]{6})/.exec(e.textContent||"");if(!m)return null;var c=m[1].toUpperCase(),M={"C8402F":"okosong","E0A82E":"nikosong","3F7B4C":"mogusong","7A4DB0":"nemusong","D4527F":"teresong","7A7D1F":"sakushasong"};if(c==="3A64A8"){var f=(location.pathname.split("/").pop()||"").replace(/\.html$/,"");return /^(novel|novel[1-9]|novel1b|novel_sakusha[2-6])$/.test(f)?"hyoemaigo":"hyoesong"}return M[c]||null}catch(e){return null}})();
var K="bm-bgm",a=new Audio();a.loop=true;a.preload="none";a.volume=(typeof ld().v==="number")?ld().v:.6;
function ld(){try{return JSON.parse(localStorage.getItem(K))||{}}catch(e){return{}}}
var st=ld();
function favs(){var x=[];try{x=JSON.parse(localStorage.getItem("bm-oshis")||"[]")||[]}catch(e){}return x.filter(function(k){return TR[k]&&k!=="memoria"})}
var syncPick=(function(){var f=favs();return f.length?f[Math.floor(Math.random()*f.length)]:"memoria"})();
var HOUSE=/\/(bonhome\/|house\.html)/.test(location.pathname);
function curKey(){if(HOUSE)return st.hs==="life"?"life":"daily";var k=st.src||"memoria";if(PRO&&TR[PRO]&&k==="memoria")return PRO;if(k==="sync")return syncPick;return TR[k]?k:"memoria"}
var cur=curKey();a.src=TR[cur].f;
function sv(){try{localStorage.setItem(K,JSON.stringify(st))}catch(e){}}
var css=document.createElement("style");
css.textContent=".bmbgm{position:fixed;left:max(12px,env(safe-area-inset-left,0px));bottom:max(12px,env(safe-area-inset-bottom,0px));z-index:9998;font:700 13px/1 -apple-system,'Zen Maru Gothic','Hiragino Sans',sans-serif;padding:10px 14px;border-radius:999px;border:2px solid rgba(255,255,255,.85);background:rgba(40,30,70,.82);color:#fff;cursor:pointer;box-shadow:0 2px 8px rgba(0,0,0,.3);-webkit-tap-highlight-color:transparent}.bmbgm.on{background:linear-gradient(90deg,#e0506a,#e8a23a,#4ea86a,#2f64c8,#8a4fc8)}.bmbg{position:fixed;left:max(12px,env(safe-area-inset-left,0px));bottom:calc(max(12px,env(safe-area-inset-bottom,0px)) + 46px);z-index:9998;font:700 11px/1 -apple-system,'Zen Maru Gothic',sans-serif;padding:6px 10px;border-radius:999px;border:1.5px solid rgba(255,255,255,.85);background:rgba(40,30,70,.82);color:#fff;cursor:pointer;display:none}.bmbg.show{display:block}.bmvol{position:fixed;left:max(12px,env(safe-area-inset-left,0px));bottom:calc(max(12px,env(safe-area-inset-bottom,0px)) + 82px);z-index:9998;display:none;align-items:center;gap:6px;padding:6px 10px;border-radius:999px;border:1.5px solid rgba(255,255,255,.85);background:rgba(40,30,70,.82);color:#fff;font:700 11px/1 -apple-system,sans-serif}.bmvol.show{display:flex}.bmvol input{width:90px;accent-color:#e8a23a;margin:0}.bmbgm .n{display:inline-block}.bmbgm.on .n{animation:bmn 1s ease-in-out infinite alternate}@keyframes bmn{to{transform:translateY(-3px) rotate(12deg)}}@media(prefers-reduced-motion:reduce){.bmbgm.on .n{animation:none}}";
document.head.appendChild(css);
var b=document.createElement("button");b.type="button";b.className="bmbgm";
function ui(){var on=!a.paused;b.className="sb";b.setAttribute("aria-pressed",on?"true":"false");b.innerHTML='<span class="n">♪</span> '+TR[cur].t+' '+(on?"停止":"を流す");b.setAttribute("aria-label",on?"BGMを止める":"BGM「"+TR[cur].t+"」を流す")}
function go(){yl=false;st.on=true;try{window.bmStamp&&bmStamp.add("bgm")}catch(e){}sv();var p=a.play();if(p&&p.then)p.then(ui,ui);ui()}
function stop(){yl=false;st.on=false;sv();a.pause();ui()}
b.addEventListener("click",function(){a.paused?go():stop()});
ui();
var g=document.createElement("button");g.type="button";g.className="sb";
var v=document.createElement("label");v.className="vol";v.innerHTML='音量<input type="range" min="0" max="100" step="1" aria-label="BGMの音量">';
var vi=v.querySelector("input");vi.value=Math.round((st.v==null?.6:st.v)*100);a.volume=vi.value/100;
vi.addEventListener("input",function(){a.volume=vi.value/100;st.v=a.volume;sv()});
var held=false;
function gu(){var o=st.bg!==false;g.textContent="裏でも流す: "+(o?"する":"しない");g.setAttribute("aria-label","アプリやタブを離れたときもBGMを流す設定。いまは"+(o?"流す":"止める"));g.setAttribute("aria-pressed",o?"true":"false")}
g.addEventListener("click",function(){st.bg=(st.bg===false);sv();gu()});
document.addEventListener("visibilitychange",function(){
if(document.hidden){if(st.bg===false&&!a.paused){held=true;a.pause()}}
else if(held){held=false;a.play().catch(function(){});}
gu()});
a.addEventListener("play",gu);a.addEventListener("pause",gu);gu();
var last=0;
a.addEventListener("timeupdate",function(){var n=Date.now();if(n-last>1500){last=n;st.t=a.currentTime;sv()}});
window.addEventListener("pagehide",function(){if(!a.paused){st.t=a.currentTime;sv()}});
a.addEventListener("play",ui);a.addEventListener("pause",ui);
/* 動画・音楽プレーヤーが鳴るときはBGMを止める */
var yl=false;
document.addEventListener("play",function(e){if(e.target!==a&&!a.paused){yl=true;st.on=false;sv();a.pause();ui()}},true);
/* 曲や動画が最後まで終わったら、BGMに戻る(自分で止めたときは戻らない) */
document.addEventListener("ended",function(e){if(e.target!==a&&yl){yl=false;go()}},true);
/* ページを開いたときは鳴らさない(流すのは「BON MEMORIAを流す」を押したときだけ) */
if(st.on){st.on=false;sv()}
function playTrack(k){if(!TR[k]){go();return}if(k!==cur){var w=!a.paused;a.pause();cur=k;a.src=TR[k].f;try{a.load()}catch(e){}}go()}

if(HOUSE){(function(){var box=document.createElement("div");box.style.cssText="position:fixed;left:max(12px,env(safe-area-inset-left,0px));bottom:max(12px,env(safe-area-inset-bottom,0px));z-index:9998;display:flex;flex-direction:column;gap:6px;align-items:flex-start;font:700 13px/1.2 -apple-system,'Zen Maru Gothic',sans-serif";
var pn=document.createElement("div");pn.style.cssText="display:none;flex-direction:column;gap:6px;padding:10px;border-radius:14px;background:rgba(40,30,70,.9);color:#fff";
var tg=document.createElement("button");tg.type="button";tg.textContent="♪ BGM";tg.setAttribute("aria-label","BGMのメニュー");tg.style.cssText="padding:10px 14px;border-radius:999px;border:2px solid rgba(255,255,255,.85);background:rgba(40,30,70,.85);color:#fff;font:inherit;cursor:pointer";
tg.addEventListener("click",function(){pn.style.display=pn.style.display==="none"?"flex":"none"});
var cs=[["daily","ボンの日常"],["life","ボンボンライフ"]].map(function(p){var c=document.createElement("button");c.type="button";c.textContent=p[1];c.style.cssText="padding:8px 12px;border-radius:999px;border:2px solid rgba(255,255,255,.6);color:#fff;font:inherit;cursor:pointer";
c.addEventListener("click",function(){st.hs=p[0];sv();pickSrc("x");mark()});pn.appendChild(c);return c});
function mark(){cs.forEach(function(c,i){var on=(st.hs==="life")===(i===1);c.style.background=on?"#e0506a":"transparent";c.setAttribute("aria-pressed",on?"true":"false")})}mark();
var pb=document.createElement("button");pb.type="button";function pu(){pb.textContent=a.paused?"▶ ながす":"■ とめる"}pu();pb.addEventListener("click",function(){a.paused?go():stop()});a.addEventListener("play",pu);a.addEventListener("pause",pu);
pb.style.cssText="position:static;padding:8px 12px;border-radius:999px;border:2px solid rgba(255,255,255,.6);background:transparent;color:#fff;font:inherit;cursor:pointer";
pn.appendChild(pb);box.appendChild(pn);box.appendChild(tg);document.body.appendChild(box)})()}
window.bmBgm={play:go,stop:stop,on:function(){return !a.paused},current:function(){return cur},playTrack:playTrack,setSrc:function(x){pickSrc(x)},src:function(){return st.src||"memoria"}};
function pickSrc(x){st.src=x;sv();var nk=curKey();if(nk===cur){ui();return}var was=!a.paused;a.pause();cur=nk;a.src=TR[cur].f;try{a.load()}catch(e){}ui();if(was)go()}
bmSet.add(function(d){var l=document.createElement("div");l.className="lb";l.textContent="BGM";d.appendChild(l);
var w=document.createElement("div");w.style.cssText="display:flex;flex-wrap:wrap;gap:6px;margin:4px 0";
[["memoria","BON MEMORIA"],["daily","ボンの日常"],["oko","おこ"],["niko","にこ"],["hyoe","ひょえ"],["mogu","もぐ"],["nemu","ねむ"],["tere","てれ"],["niji","にじ"]].forEach(function(p){var c=document.createElement("button");c.type="button";c.className="sb";c.textContent=p[1];var on=(st.src||"memoria")===p[0];c.setAttribute("aria-pressed",on?"true":"false");c.addEventListener("click",function(){pickSrc(p[0]);[].forEach.call(w.children,function(x,i){x.setAttribute("aria-pressed",x===c?"true":"false")})});w.appendChild(c)});
if(!HOUSE)d.appendChild(w);var h=document.createElement("div");h.style.cssText="font-size:12px;opacity:.8";h.textContent="推しボンの 曲を 流したい ときは、下の「見た目」の「推しボンと 同期」を オンに してね。";if(!HOUSE)d.appendChild(h);
d.appendChild(b);d.appendChild(v);d.appendChild(g)},1);
})();
