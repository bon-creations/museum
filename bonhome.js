/* bonhome.js (v747): ボンのおへや ホーム(みんなの おへや)・きょう・おせわ・おもいで・ぷにごっこ
   ・既存の きろく(bm-diary / bm-rel / bm-relh / bm-mem / bm-puni など)を そのまま よむ。あたらしい データは bm-puni の tc(さわった かず)だけ。
   ・ふれあいは 独立(#id:f)。おへや(#id)は お世話・観察。ぷには ひょえボンの「ぷにごっこ」(ぷには うごかない・しゃべらない。声は ひょえボンが つける) */
(function(){
var BS=window.BonShare;if(!BS||!BS.R)return;
var R=BS.R,E={},V="home",pend=null,booted=false,NOFX=false;
try{NOFX=matchMedia("(prefers-reduced-motion: reduce)").matches}catch(e){}
function $(i){return document.getElementById(i)}
function pk(a){return a[Math.floor(Math.random()*a.length)]}
function byId(id){for(var i=0;i<R.length;i++)if(R[i].id===id)return R[i];return null}
function mk(t,c,h){var e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function fix(s){try{return BonReno.fix(s)}catch(e){return s}}
function z(n){return n<10?"0"+n:""+n}
function J(k,d){try{var v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}}
function isBaby(){try{return BonBaby.saved()}catch(e){return false}}
function standingSrc(id){var files={oko:"IMG_6686.png",niko:"IMG_6687.png",mogu:"IMG_6688.png",tere:"IMG_6695.png",nemu:"IMG_6696.png",niji:"IMG_6698.png"};if(id==="hyoe")return (isBaby()?"hyoe_baby_01_basic.png":"hyoe_normal_01_basic.png")+"?v=2019";return (files[id]||("oh_sit_"+id+".webp"))+"?v=2019"}
function motionSrc(id){var files={oko:"bon_oko_motion.svg",niko:"bon_niko_motion.svg",mogu:"bon_mogu_motion.svg",tere:"bon_tere_motion.svg",nemu:"bon_nemu_motion.svg",niji:"bon_niji_motion.svg"};var f=id==="hyoe"?(isBaby()?"bon_hyoe_baby_motion.svg":"bon_hyoe_motion.svg"):(files[id]||"");return f?f+"?v=3531":standingSrc(id)}
function awayOf(id){try{return BonReno.away(id)}catch(e){return false}}
function mina(id){try{return BonMina.now(id,BS.tod4())}catch(e){return null}}
function hour(){return new Date().getHours()}
var VIEWS=[["care","🍙","おせわ"],["home","🏠","居間"],["oshi","⭐","推しボン"],["today","📅","きょう"]];

/* ---------- CSS ---------- */
var CSS=[
".ohtabs{grid-template-columns:none!important;grid-auto-flow:column;grid-auto-columns:1fr}",
".ohtab[hidden],.ohpn[data-hmx]{display:none!important}",
"#hmNav{display:flex!important;position:relative;top:auto;bottom:auto;inset:auto;z-index:30;max-width:640px;margin:0 auto 12px;padding:0 10px;gap:6px;flex-wrap:wrap;justify-content:center;background:transparent}",
"#hmNav[hidden]{display:none!important}",
"#hmNav button{flex:1 1 64px;max-width:none;min-height:48px;font:inherit;font-size:13px;font-weight:700;border:2.5px solid var(--ink,#2E241C);border-radius:12px;background:var(--card,#FFF8EA);color:var(--ink,#2E241C);cursor:pointer;display:flex;flex-direction:column;align-items:center;justify-content:center;line-height:1.2;-webkit-tap-highlight-color:transparent}",
"#hmNav button .i2{font-size:19px}",
"#hmNav button[aria-selected=true]{background:var(--ochre-soft,#F6D98B);box-shadow:inset 0 -3px 0 rgba(46,36,28,.25)}",
"body:has(#ohRoom:not([hidden])) #hmNav{display:none}",
"body:has(#hmNav:not([hidden])){padding-bottom:0}",
".hmv{max-width:440px;margin:0 auto}.hmv h2{font-size:22px;margin:6px 0 8px}.hmv h3{font-size:17px;margin:14px 0 6px}",
".hmbox{max-width:440px;margin:0 auto 14px}.hmbox h3{margin:0 0 6px;font-size:18px}",
".hmst{position:relative;width:100%;aspect-ratio:10/9;border:2.5px solid var(--ink,#2E241C);border-radius:16px;overflow:hidden;background:linear-gradient(#FFF3D6 0 56%,#E4C493 56%);box-shadow:3px 3px 0 rgba(46,36,28,.18);touch-action:manipulation}",
".hmst .win{position:absolute;left:6%;top:6%;width:22%;aspect-ratio:1.1;border:3px solid #2E241C;border-radius:8px;background:linear-gradient(#BFE3F5,#E8F6FF);overflow:hidden}",
".hmst .win::after{content:'';position:absolute;left:50%;top:0;bottom:0;width:3px;background:#2E241C}",
".hmst.t-evening .win{background:linear-gradient(#F6B98A,#FBD9B5)}.hmst.t-night .win{background:linear-gradient(#1F2B55,#3A4A86)}",
".hmst .dec{position:absolute;font-size:clamp(20px,7vw,34px);line-height:1;pointer-events:none;filter:drop-shadow(1px 1px 0 rgba(46,36,28,.25))}",
".hmst .dim{position:absolute;inset:0;pointer-events:none;background:rgba(20,24,60,0);transition:background 1s}",
".hmst.t-evening .dim{background:rgba(240,140,60,.12)}.hmst.t-night .dim{background:rgba(18,24,70,.42)}",
".hmb{position:absolute;width:21%;transform:translate(-50%,-100%);transition:left 2.8s ease-in-out,top 2.8s ease-in-out;cursor:pointer;background:none;border:0;padding:0;font:inherit;color:var(--ink,#2E241C);-webkit-tap-highlight-color:transparent}",
".hmb img{display:block;width:100%;height:auto;transform-origin:50% 100%;animation:hmbob 3.6s ease-in-out infinite}",
".hmb .nm{display:table;max-width:125%;margin:-1px auto 0;padding:1px 5px;border:1px solid rgba(85,96,42,.48);border-radius:999px;background:rgba(255,248,234,.94);font-size:11px;font-weight:700;line-height:1.25;text-align:center;white-space:nowrap;text-shadow:none;box-shadow:0 1px 2px rgba(46,36,28,.12)}",
".hmb:has(.nm) .nm{padding:1px 5px;border-radius:999px}",
".hmb .nm{white-space:nowrap}",
".hmb .bd{position:absolute;left:50%;top:-6px;transform:translateX(-50%);font-size:16px;line-height:1.25;background:#fff;border:2px solid #2E241C;border-radius:999px;padding:0 5px;white-space:nowrap}",
".hmb.away{opacity:.3}.hmb.sleepy img{filter:brightness(.82)}",
"@keyframes hmbob{0%,100%{transform:translateY(0)}50%{transform:translateY(-3px)}}",
"@keyframes hmhop{0%,100%{transform:translateY(0)}40%{transform:translateY(-9px)}}",
"@keyframes hmslow{0%,100%{transform:rotate(0)}50%{transform:rotate(2deg)}}",
".hmb.hop img{animation:hmhop 1.4s ease-in-out infinite}.hmb.slow img{animation:hmslow 5.5s ease-in-out infinite}",
".hmb[data-id=oko]:not(.bh-hop):not(.bh-tilt):not(.bh-rub):not(.bh-roll):not(.bh-grip):not(.hop):not(.slow) img{animation-name:hmb-oko}",
".hmb[data-id=niko]:not(.bh-hop):not(.bh-tilt):not(.bh-rub):not(.bh-roll):not(.bh-grip):not(.hop):not(.slow) img{animation-name:hmb-niko}",
".hmb[data-id=mogu]:not(.bh-hop):not(.bh-tilt):not(.bh-rub):not(.bh-roll):not(.bh-grip):not(.hop):not(.slow) img{animation-name:hmb-mogu}",
".hmb[data-id=tere]:not(.bh-hop):not(.bh-tilt):not(.bh-rub):not(.bh-roll):not(.bh-grip):not(.hop):not(.slow) img{animation-name:hmb-tere}",
".hmb[data-id=nemu]:not(.bh-hop):not(.bh-tilt):not(.bh-rub):not(.bh-roll):not(.bh-grip):not(.hop):not(.slow) img{animation-name:hmb-nemu}",
".hmb[data-id=niji]:not(.bh-hop):not(.bh-tilt):not(.bh-rub):not(.bh-roll):not(.bh-grip):not(.hop):not(.slow) img{animation-name:hmb-niji}",
".hmb[data-id=hyoe]:not(.baby):not(.bh-hop):not(.bh-tilt):not(.bh-rub):not(.bh-roll):not(.bh-grip):not(.hop):not(.slow) img{animation-name:hmb-hyoe}",
".hmb[data-id=hyoe].baby:not(.bh-hop):not(.bh-tilt):not(.bh-rub):not(.bh-roll):not(.bh-grip):not(.hop):not(.slow) img{animation-name:hmb-hyoe-baby}",
"@keyframes hmb-oko{0%,100%{transform:translateY(0) rotate(0)}24%{transform:translateY(-2px) rotate(-.8deg)}52%{transform:translateY(-4px) rotate(.5deg)}78%{transform:translateY(-1px) rotate(.2deg)}}",
"@keyframes hmb-niko{0%,100%{transform:translateY(0) rotate(0) scale(1)}25%{transform:translateY(-2px) rotate(1deg) scale(1.01)}50%{transform:translateY(-4px) scale(1.015)}75%{transform:translateY(-1px) rotate(-1deg)}}",
"@keyframes hmb-mogu{0%,100%{transform:translateY(0) rotate(0)}32%{transform:translateY(-1px) rotate(-.6deg)}68%{transform:translateY(-2px) rotate(.6deg)}}",
"@keyframes hmb-tere{0%,100%{transform:translateY(0) rotate(0)}30%{transform:translateY(-1px) rotate(-1.1deg)}58%{transform:translateY(0) rotate(.5deg)}80%{transform:translateY(-1px) rotate(-.4deg)}}",
"@keyframes hmb-nemu{0%,100%{transform:translateY(0) rotate(0)}40%{transform:translateY(1px) rotate(-.8deg)}72%{transform:translateY(0) rotate(.5deg)}}",
"@keyframes hmb-niji{0%,100%{transform:translateY(0) rotate(0)}35%{transform:translateY(-1.5px) rotate(.2deg)}70%{transform:translateY(-.5px) rotate(-.2deg)}}",
"@keyframes hmb-hyoe{0%,100%{transform:translateY(0) rotate(0)}32%{transform:translateY(-1px) rotate(-.9deg)}66%{transform:translateY(0) rotate(.7deg)}}",
"@keyframes hmb-hyoe-baby{0%,100%{transform:translateY(0) rotate(0)}34%{transform:translateY(-.7px) rotate(-.4deg)}68%{transform:translateY(0) rotate(.4deg)}}",
"@media (prefers-reduced-motion:reduce){.hmb img{animation:none!important}.hmb{transition:none}}",
".hmlog{margin:9px 0 0;padding:9px 13px;border:2px solid var(--khaki,#55602A);border-left-width:5px;border-radius:13px;background:rgba(255,248,234,.97);font-size:14px;line-height:1.55;min-height:3.8em;max-height:8em;overflow:auto;box-shadow:0 2px 0 rgba(46,36,28,.12)}",
".hmlog div{opacity:.62;white-space:pre-line}.hmlog div:last-child{opacity:1}",
".hmhint{font-size:12px;color:var(--mute,#6b5a49);margin:6px 2px 0}",
".hmc{border:2.5px solid var(--c,#2E241C);border-radius:14px;background:var(--card,#FFF8EA);padding:10px 12px;margin:0 0 10px}",
".hmc .row{display:flex;gap:10px;align-items:center}.hmc img.th{width:64px;height:64px;border-radius:12px;object-fit:cover;flex:none;background:var(--bg,#F1E4CC)}",
".hmc b{font-size:17px}.hmc .sm{font-size:13px;color:var(--mute,#6b5a49)}",
".hmc .acts{display:flex;gap:6px;margin-top:8px;flex-wrap:wrap}.hmc .acts button,.hmgo{font:inherit;font-size:14px;font-weight:700;min-height:44px;padding:4px 12px;border:2px solid var(--ink,#2E241C);border-radius:10px;background:var(--ochre-soft,#F6D98B);color:var(--ink,#2E241C);cursor:pointer;flex:1;text-align:center;text-decoration:none;display:inline-flex;align-items:center;justify-content:center}",
".hmc .acts button.g{background:var(--card,#FFF8EA)}",
".hmcare-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;align-items:stretch}",
".hmcare-grid .hmc{min-width:0;margin:0;padding:8px;border-width:2px}",
".hmcare-grid .hmc .row{gap:7px;min-width:0}",
".hmcare-grid .hmc img.th{width:46px;height:46px;border-radius:10px}",
".hmcare-grid .hmc .row>div{min-width:0}",
".hmcare-grid .hmc b{font-size:15px}",
".hmcare-grid .hmc .sm{font-size:11px;line-height:1.35;overflow-wrap:anywhere}",
".hmcare-grid .hmc .acts{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:5px;margin-top:7px}",
".hmcare-grid .hmc .acts button{min-width:0;min-height:38px;padding:4px 5px;font-size:12px;line-height:1.25}",
".hmcare-grid .hmc .acts button:first-child{grid-column:1/-1}",
"@media(max-width:340px){.hmcare-grid{gap:6px}.hmcare-grid .hmc{padding:7px}.hmcare-grid .hmc img.th{width:40px;height:40px}}",
".hmcare-intro{margin:6px 0 10px;padding:9px 11px;border:2px solid var(--khaki,#55602A);border-radius:12px;background:var(--card,#FFF8EA);font-size:13px;line-height:1.65}",
".hmcare-group{margin:0 0 12px;padding:10px;border:2.5px solid var(--ochre,#B07A3C);border-radius:14px;background:var(--card,#FFF8EA)}",
".hmcare-group b{display:block;font-size:16px;margin-bottom:3px}",
".hmcare-group p{margin:0 0 8px;font-size:12px;color:var(--mute,#6b5a49);line-height:1.5}",
".hmcare-group button{width:100%;min-height:44px;border:2px solid var(--ink,#2E241C);border-radius:10px;background:var(--ochre-soft,#F6D98B);color:var(--ink,#2E241C);font:inherit;font-weight:700;cursor:pointer}",
".hmcare-baby{margin:10px 0;padding:10px;border:2.5px solid #8A79B8;border-radius:14px;background:var(--card,#FFF8EA)}",
".hmcare-baby .acts{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px;margin-top:8px}",
".hmcare-baby button{min-height:42px;padding:5px 8px;border:2px solid var(--ink,#2E241C);border-radius:10px;background:var(--ochre-soft,#F6D98B);color:var(--ink,#2E241C);font:inherit;font-size:13px;font-weight:700;cursor:pointer}",
".hmcare-status{margin:8px 0 0;padding:8px 10px;border-radius:10px;background:rgba(176,122,60,.12);font-size:13px;line-height:1.6;min-height:2.8em}",
".hmcare-head{display:flex;align-items:flex-start;justify-content:space-between;gap:10px;margin:2px 0 12px;padding:13px 14px;border-radius:16px;background:linear-gradient(135deg,#f7edda,#fff8ea);border:1px solid rgba(85,96,42,.25)}",
".hmcare-head .eyebrow{display:block;font-size:10px;letter-spacing:.16em;font-weight:800;color:#7b633e;margin-bottom:3px}",
".hmcare-head h2{margin:0 0 5px;font-size:23px;line-height:1.25}",
".hmcare-head p{margin:0;font-size:12px;line-height:1.6;color:var(--mute,#5b4c3e)}",
".hmcare-count{flex:none;padding:6px 9px;border-radius:999px;background:#55602A;color:#fff8ea;font-size:11px;font-weight:800;letter-spacing:.06em}",
".hmcare-section-title{display:flex;align-items:center;justify-content:space-between;gap:8px;margin:15px 2px 8px}",
".hmcare-section-title b{font-size:15px}",
".hmcare-section-title span{font-size:11px;color:var(--mute,#5b4c3e);background:#eee4d2;padding:3px 8px;border-radius:999px}",
".hmcare-grid{grid-template-columns:minmax(0,1fr);gap:8px}",
".hmcare-grid .hmc{display:block;min-width:0;margin:0;padding:10px 11px;border:1px solid rgba(46,36,28,.16);border-left:5px solid var(--c,#55602A);border-radius:13px;box-shadow:0 2px 0 rgba(46,36,28,.05)}",
".hmcare-grid .hmc .row{gap:10px;align-items:center}",
".hmcare-grid .hmc img.th{width:54px;height:54px;border-radius:13px;border:1px solid rgba(46,36,28,.12)}",
".hmcare-grid .hmc b{font-size:16px;line-height:1.3}",
".hmcare-grid .hmc .sm{display:inline-block;margin-top:3px;padding:3px 8px;border-radius:999px;background:#f2eadc;color:#5b4c3e;font-size:11px;line-height:1.35}",
".hmcare-grid .hmc .acts{grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;margin-top:9px}",
".hmcare-grid .hmc .acts button{min-height:43px;padding:5px 4px;border-radius:9px;font-size:12px;font-weight:700}",
".hmcare-grid .hmc .acts button:first-child{grid-column:auto}",
".hmcare-grid .hmc .acts button:focus-visible,.hmcare-group button:focus-visible,.hmcare-baby button:focus-visible{outline:3px solid #3f7be0;outline-offset:2px}",
".hmcare-group{margin:0 0 12px;padding:12px;border:1px solid rgba(85,96,42,.25);border-left:5px solid #8b9a4b;border-radius:14px;background:linear-gradient(135deg,#f7f0df,#fffaf0)}",
".hmcare-group b{font-size:16px}",
".hmcare-group p{font-size:12px;line-height:1.55}",
".hmcare-group button{background:#55602A;color:#fff8ea;border-color:#39421d;box-shadow:0 2px 0 rgba(46,36,28,.14)}",
".hmcare-baby{margin:12px 0;padding:12px;border:1px solid rgba(138,121,184,.35);border-left:5px solid #8a79b8;border-radius:14px;background:linear-gradient(135deg,#f3effa,#fffaf0)}",
".hmcare-baby>b{font-size:16px}",
".hmcare-baby .hmhint{font-size:12px;line-height:1.6}",
".hmcare-baby button{min-height:44px;border-radius:10px}",
".hmcare-status{margin:8px 0;padding:8px 10px;border:1px dashed rgba(85,96,42,.3);border-radius:10px;background:#f7f0df;font-size:12px;line-height:1.5;min-height:0}",
".hmcare-puni{border-left-color:#3F7BE0!important;background:linear-gradient(135deg,#edf3ff,#fff8ea)!important}",
"@media(min-width:620px){.hmcare-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.hmcare-grid .hmc{padding:10px}.hmcare-grid .hmc .acts{grid-template-columns:repeat(2,minmax(0,1fr))}.hmcare-grid .hmc .acts button:first-child{grid-column:1/-1}}",
"@media(min-width:980px){.hmcare-grid{grid-template-columns:repeat(3,minmax(0,1fr))}}",
"@media(max-width:360px){.hmcare-head{padding:10px}.hmcare-head h2{font-size:21px}.hmcare-grid .hmc{padding:8px}.hmcare-grid .hmc img.th{width:46px;height:46px}.hmcare-grid .hmc .acts{gap:4px}.hmcare-grid .hmc .acts button{font-size:11px}}",
".hmev{list-style:none;margin:0;padding:0}.hmev li{padding:8px 4px;border-bottom:1.5px dashed rgba(46,36,28,.25);font-size:14px;line-height:1.6}.hmev li time{font-size:12px;color:var(--mute,#6b5a49);margin-right:6px}",
".hmev li b{font-size:13px;margin-right:4px}",
".hmchips{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0 10px}.hmchips button{font:inherit;font-size:13px;font-weight:700;min-height:40px;padding:2px 10px;border:2px solid var(--ink,#2E241C);border-radius:999px;background:var(--card,#FFF8EA);color:var(--ink,#2E241C);cursor:pointer}.hmchips button[aria-pressed=true]{background:var(--ochre-soft,#F6D98B)}",
".hmoshi-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin:12px 0}.hmoshi-card{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:5px;min-width:0;min-height:132px;padding:10px 6px;border:2.5px solid var(--c,#2E241C);border-radius:14px;background:var(--card,#FFF8EA);color:var(--ink,#2E241C);font:inherit;font-weight:700;cursor:pointer}.hmoshi-card img{width:76px;height:76px;object-fit:contain}.hmoshi-card[aria-pressed=true]{background:var(--ochre-soft,#F6D98B);box-shadow:inset 0 0 0 2px var(--c,#2E241C)}.hmoshi-card[aria-pressed=true]::after{content:'★ いちばん好き！';font-size:11px;color:var(--vermilion,#96344A)}.hmoshi-clear{width:100%;min-height:44px;border:2px solid var(--ink,#2E241C);border-radius:10px;background:var(--card,#FFF8EA);color:var(--ink,#2E241C);font:inherit;font-weight:700;cursor:pointer}@media(max-width:350px){.hmoshi-card img{width:64px;height:64px}}",
".hmlk{display:flex;gap:8px;flex-wrap:wrap;margin:10px 0}",
/* ぷにごっこ */
".hpw{display:flex;flex-direction:column;align-items:center;gap:6px;padding:4px 0}.hpw svg{width:min(62%,190px);height:auto;display:block}",
".hpw .bars{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;width:100%}.hpw .bar{font-size:12px;text-align:center}.hpw .bar i{display:block;height:9px;border:2px solid #2E241C;border-radius:6px;background:#fff;overflow:hidden;margin-top:2px}.hpw .bar b{display:block;height:100%;background:#7FB8E8}",
".hpw .sy{margin:0;min-height:1.8em;font-size:16px;text-align:center}.hpw .st{margin:0;font-size:15px;font-weight:700}",
"@keyframes hpb{0%,100%{transform:translateY(0)}40%{transform:translateY(-8px)}}.hpw .bounce{animation:hpb .5s ease-out}"
].join("\n");

/* ---------- みんなの おへや(ホーム) ---------- */
var SP={oko:[13,63,.82],niko:[37.5,63,.82],hyoe:[62.5,63,.82],mogu:[87,63,.82],nemu:[20,91,.82],tere:[50,91,.82],niji:[80,91,.82]};
var WH={oko:"",niko:"hop",hyoe:"",mogu:"",nemu:"slow",tere:"",niji:""};
var pos={},logL=[],lastTalk=0,lastDiary=0,stT=null,tkT=null,wdT=null,lgT=null;
function clamp(v,a,b){return Math.max(a,Math.min(b,v))}
function setPos(id,x,y){pos[id]={x:x,y:y};var b=$("hmb-"+id);if(!b)return;b.style.left=x+"%";b.style.top=y+"%";b.style.zIndex=Math.round(y)}
function buildStage(){
 var sel=$("ohSel");if(!sel||$("hmBox"))return;
 var box=mk("div","hmbox");box.id="hmBox";
 box.innerHTML='<h3>みんなの おへや</h3><div class="hmst" id="hmSt" role="group" aria-label="7体の ボンが くらしている おへや"><div class="win" aria-hidden="true"></div><span class="dec" style="left:36%;top:6%" aria-hidden="true">🖼️</span><span class="dec" style="right:6%;top:5%" aria-hidden="true">🕰️</span><span class="dec" style="left:34%;top:60%" aria-hidden="true">🪴</span></div><div class="hmlog" id="hmLog" aria-live="polite"></div><p class="hmhint">ボンを タップすると、その ボンの おへやに いけるよ。みんな じぶんの ペースで すごしているよ。</p>';
 sel.insertBefore(box,sel.firstChild);
 var st=$("hmSt");
 R.forEach(function(r){
  var b=mk("button","hmb "+(WH[r.id]||""));b.type="button";b.id="hmb-"+r.id;b.setAttribute("data-id",r.id);
  var fav="";try{var fa=JSON.parse(localStorage.getItem("bm-oshis")||"[]");fav=(fa&&fa[0])||localStorage.getItem("bm-oshi")||""}catch(e){} b.innerHTML='<img src="'+standingSrc(r.id)+'" alt="" width="302" height="440" draggable="false" style="display:block;object-fit:contain;animation-duration:'+(3.2+Math.random()*1.6).toFixed(1)+'s;animation-delay:-'+(Math.random()*3).toFixed(1)+'s"><span class="nm">'+r.nm.replace("ボン","")+(fav===r.id?' ★':'')+'</span><span class="bd" aria-hidden="true"></span>';
  b.style.width=(21*SP[r.id][2])+"%";
  b.addEventListener("click",function(){if(r.id==="hyoe"&&isBaby()&&lonelyAtTouch){holdUntil=Date.now()+25000;lastTouch=Date.now();bhAnim("hyoe","bh-rub",1800);addLog("🍼 だっこすると、ひょえボンは ひっく、と しゃくりあげて なきやんだ");stageTick();return}b.style.transform="translate(-50%,-100%) scale(1.08)";setTimeout(function(){b.style.transform=""},180);if(E.go)E.go(r.id,"r")});
  st.appendChild(b);setPos(r.id,SP[r.id][0],SP[r.id][1]);
 });
 st.appendChild(mk("div","dim"));
 st.querySelector(".dim").setAttribute("aria-hidden","true");
 stageTick();
 setInterval(function(){if(!document.hidden)stageTick()},4000);
}
function todCls(){var t=BS.tod4();var s=$("hmSt");if(!s)return;["morning","day","evening","night"].forEach(function(x){s.classList.remove("t-"+x)});s.classList.add("t-"+t)}
function houseFace(id,m){
 var t=((m&&m.text)||"")+" "+(moodOf(id)||""),n=1;
 if(id==="niko"){
  if(/泣|かなしい|悲し|涙/.test(t))n=11;
  else if(/照|はずかし|恥ずかし|てれ/.test(t))n=8;
  else if(/おこ|怒|ぷんぷん|いや/.test(t))n=6;
  else if(/困|汗|不安|心配|こわ/.test(t))n=10;
  else if(/びっくり|おどろ|驚|発見/.test(t))n=9;
  else if(/好き|だいすき|ぎゅ|なで|ハート/.test(t))n=14;
  else if(/おでかけ|出発|走|あそび/.test(t))n=7;
  else if(/おしゃべり|おはなし|会話|お手伝い/.test(t))n=2;
  else if(/ごはん|おやつ|食べ|おいし/.test(t))n=3;
  else if(/うれし|にこにこ|ほめ/.test(t))n=4;
  else if(/あいさつ|こんにちは|おかえり/.test(t))n=13;
  else if(/考え|思い/.test(t))n=5;
  else if(/しずか|のんびり|休/.test(t))n=12;
  return ("にこボン_"+(n<10?"0"+n:n)+".png").normalize("NFD");
 }
 if(id==="mogu"){
  if(/ねむ|眠|おひるね|おやすみ/.test(t))n=10;
  else if(/料理|台所|コンロ|調理/.test(t))n=12;
  else if(/食べ|ごはん|もぐもぐ|おかわり/.test(t))n=6;
  else if(/おやつ|おいし|できあが|食卓/.test(t))n=13;
  else if(/考え|なに|どれ/.test(t))n=8;
  else if(/きらきら|ぴか|発見|宝/.test(t))n=9;
  else if(/好き|だいすき|ハート|うれし/.test(t))n=3;
  else if(/おしゃべり|あそび|おでかけ/.test(t))n=2;
  else if(/お手伝い|準備|ならべ/.test(t))n=14;
  else if(/びっくり|おどろ|驚/.test(t))n=5;
  else if(/休|くつろ/.test(t))n=4;
  else if(/おなか|空腹|ほしい/.test(t))n=11;
  else if(/あいさつ|こんにちは|おかえり/.test(t))n=7;
  return ("もぐボン_"+(n<10?"0"+n:n)+".png").normalize("NFD");
 }
 if(id==="nemu"){
  if(/おやすみ|就寝|ねる|寝る/.test(t))return "14_おやすみ.png".normalize("NFD");
  if(/あくび|欠伸|眠い|ねむい/.test(t))return "02_あくび.png".normalize("NFD");
  if(/うとうと|まどろ/.test(t))return "03_うとうと.png".normalize("NFD");
  if(/立ち寝|立ったまま/.test(t))return "04_立ち寝.png".normalize("NFD");
  if(/まくら|枕/.test(t))return "05_まくら抱き.png".normalize("NFD");
  if(/うつぶせ|ふせ寝/.test(t))return "06_うつぶせ寝.png".normalize("NFD");
  if(/毛布|ふとん|布団/.test(t))return "07_毛布でおやすみ.png".normalize("NFD");
  if(/目覚まし|起き|朝/.test(t))return "08_目覚まし.png".normalize("NFD");
  if(/寝ぐせ|ぼさぼさ/.test(t))return "09_寝ぐせ.png".normalize("NFD");
  if(/のび|伸び|ストレッチ/.test(t))return "10_のび.png".normalize("NFD");
  if(/ぼんやり|ぼーっ|ぼうっと/.test(t))return "11_ぼんやり.png".normalize("NFD");
  if(/にっこり|笑顔|うれし|ごきげん/.test(t))return "12_にっこり.png".normalize("NFD");
  if(/ひざ|膝|ちぢこま/.test(t))return "13_ひざを抱える.png".normalize("NFD");
  if(/星|クッション/.test(t))return "14_星クッション.png".normalize("NFD");
  return "01_通常.png".normalize("NFD");
 }
 if(id==="tere"){
  if(/照|はずかし|恥ずかし|てれ|もじもじ/.test(t))return "02_照れ笑い.png".normalize("NFD");
  if(/顔かくし|隠す|かくす/.test(t))return "06_顔かくし.png".normalize("NFD");
  if(/うつむ|しょんぼり|困/.test(t))return "05_うつむく.png".normalize("NFD");
  if(/手を振|ばいばい|こんにちは|あいさつ/.test(t))return "07_手を振る.png".normalize("NFD");
  if(/メモ|記録|書き留め/.test(t))return "08_メモを取る.png".normalize("NFD");
  if(/手紙|おてがみ|便せん/.test(t))return "09_お手紙を書く.png".normalize("NFD");
  if(/ありがと|感謝/.test(t))return "10_ありがとう.png".normalize("NFD");
  if(/びっくり|おどろ|驚/.test(t))return "11_びっくり.png".normalize("NFD");
  if(/好き|だいすき|ハート|ぎゅ/.test(t))return "12_ハートを贈る.png".normalize("NFD");
  if(/おじぎ|ぺこり|礼/.test(t))return "13_おじぎ.png".normalize("NFD");
  if(/おやすみ|眠|ねむ|寝る/.test(t))return "14_おやすみ.png".normalize("NFD");
  if(/もじもじ|ためら|緊張/.test(t))return "04_もじもじ.png".normalize("NFD");
  if(/笑|にこ|うれし/.test(t))return "03_恥ずかしい.png".normalize("NFD");
  return "04_もじもじ.png".normalize("NFD");
 }
 return "";
}
function hungryOf(id){var st=null;try{st=window.BonHouseAutonomy&&window.BonHouseAutonomy.getState&&window.BonHouseAutonomy.getState()}catch(e){}var r=st&&st.residents&&st.residents[id];return !!(r&&Number(r.hunger)<38)}
function bhAnim(id,cls,ms){var b=$("hmb-"+id);if(!b||NOFX)return;b.classList.remove("bh-hop","bh-tilt","bh-rub","bh-roll","bh-grip");void b.offsetWidth;b.classList.add(cls);setTimeout(function(){b.classList.remove(cls)},ms||1400)}
var HF={bag:[],cur:"",until:0},lastTouch=Date.now(),lonelyLog=0,holdUntil=0,lonelyAtTouch=false;
["pointerdown","keydown","touchstart"].forEach(function(e){document.addEventListener(e,function(){lonelyAtTouch=hyoeLonely();lastTouch=Date.now()},{passive:true,capture:true})});
function hyoeLonely(){var st=null;try{st=window.BonHouseAutonomy&&window.BonHouseAutonomy.getState&&window.BonHouseAutonomy.getState()}catch(e){}var r=st&&st.residents&&st.residents.hyoe;return Date.now()-lastTouch>2*60000||!!(r&&Number(r.loneliness)>=80)}
function hyoeFace(m){
 var pre=isBaby()?"hyoe_baby_":"hyoe_normal_",SF=isBaby()?["01_basic","02_happy","03_crying","04_hyoe_face","05_surprised","06_dizzy","07_sleepy","08_puzzled","09_munching","10_excited","11_panicked","12_shy","13_relaxed","14_wink"]:["01_basic","02_happy","03_crying","04_hyoe_face","05_surprised","06_dizzy","07_sleepy","08_puzzled","09_munching","10_excited"];
 var t=((m&&m.text)||"")+" "+(moodOf("hyoe")||""),K=[[/泣|かなしい|悲し|涙|しょんぼり/,"03_crying"],[/びっくり|おどろ|驚/,"05_surprised"],[/ねむ|眠|おひるね|おやすみ|うとうと|ねんね/,"07_sleepy"],[/ごはん|ミルク|食べ|もぐ|おやつ/,"09_munching"],[/はずかし|恥ずかし|照/,"12_shy"],[/首をかし|なんだろ|ふしぎ/,"08_puzzled"],[/うれし|にこにこ|ごきげん|あそ|楽し/,"02_happy"]];
 for(var i=0;i<K.length;i++){if(K[i][0].test(t)&&SF.indexOf(K[i][1])>=0)return pre+K[i][1]+".png"}
 if(Date.now()<holdUntil)return pre+"02_happy.png";
 if(hyoeLonely()){var _n=new Date().getHours(),_night=_n>=21||_n<7;
  if(_night){if(Date.now()-lonelyLog>5*60000){lonelyLog=Date.now();lastTouch=Date.now();var _c=pk(["oko","niko","mogu","nemu","tere","niji"]),_cn=byId(_c);try{addLog("🌙 "+(_cn?_cn.nm:"だれか")+"が よなかに そっと だっこして、ひょえボンを ねんね させた")}catch(e){}}return pre+"07_sleepy.png"}
  if(Date.now()-lonelyLog>5*60000){lonelyLog=Date.now();try{addLog("😢 ひょえボンは ひとりぼっちで さびしくて、ボン、ボン… ないている…")}catch(e){}}return pre+"03_crying.png"}
 var now=Date.now();
 if(HF.cur&&now<HF.until&&HF.cur.indexOf(pre)===0)return HF.cur;
 if(!HF.bag.length||HF.bag[0].indexOf(pre)!==0)HF.bag=SF.map(function(x){return pre+x+".png"}).sort(function(){return Math.random()-.5});
 HF.cur=HF.bag.pop();HF.until=now+40000;return HF.cur;
}
var wasCry=false;
function babyHungry(){var st=null;try{st=window.BonHouseAutonomy&&window.BonHouseAutonomy.getState&&window.BonHouseAutonomy.getState()}catch(e){}var r=st&&st.residents&&st.residents.hyoe;return !!(isBaby()&&r&&Number(r.hunger)<58)}
function bottleUi(){
 var st=$("hmSt");if(!st)return;var hungry=babyHungry(),bt=$("hmBottle");
 if(hungry&&!bt){bt=mk("button","hmbottle","🍼");bt.id="hmBottle";bt.type="button";bt.setAttribute("aria-label","ひょえボンに ミルクを あげる");bt.style.cssText="position:absolute;right:8px;bottom:8px;z-index:40;width:52px;height:52px;border-radius:50%;border:2px solid #2E241C;background:#FFF8EA;font-size:26px;box-shadow:0 3px 8px rgba(0,0,0,.3);animation:bhTrem .5s linear infinite";
  bt.addEventListener("click",function(e){e.stopPropagation();var ok=false;try{ok=window.BonHouseAutonomy.giveBabyMilk()}catch(x){}if(ok){holdUntil=Date.now()+20000;bhAnim("hyoe","bh-grip",1600);addLog("🍼 ひょえボンは ごくごく ミルクを のんで、にこにこ ごきげん");stageTick()}});st.appendChild(bt)}
 if(!hungry&&bt)bt.remove();
 if(hungry&&!wasCry){try{if(navigator.vibrate)navigator.vibrate([200,100,200])}catch(e){}try{if(navigator.setAppBadge)navigator.setAppBadge(1)}catch(e){}addLog("😭 ひょえボンが おなかが すいて ないている！ 🍼を タップして ミルクを あげてね")}
 if(!hungry&&wasCry){try{if(navigator.clearAppBadge)navigator.clearAppBadge()}catch(e){}}
 wasCry=hungry;
 var hb=$("hmb-hyoe");if(hb&&hungry){var bd=hb.querySelector(".bd");if(bd){bd.textContent="😭";bd.style.display=""}}
}
function stageTick(){
 todCls();var night=BS.tod4()==="night";
 R.forEach(function(r){
  var b=$("hmb-"+r.id);if(!b)return;var m=mina(r.id),a=awayOf(r.id),bd=b.querySelector(".bd"),ic=m?m.ico:"";
  if(r.id==="hyoe"){var him=b.querySelector("img"),hf=hyoeFace(m)+"?v=2011";if(him&&him.getAttribute("data-face")!==hf){him.src=hf;him.setAttribute("data-face",hf)}}
  if(r.id==="hyoe"&&isBaby())ic="🍼";
  if(a)ic="🚶";
  bd.textContent=ic;bd.style.display=ic?"":"none";
  b.classList.toggle("away",!!a);b.classList.toggle("baby",r.id==="hyoe"&&isBaby());
  b.classList.toggle("bh-hungry",!a&&hungryOf(r.id));
  b.classList.toggle("sleepy",night&&(r.id==="nemu"||hour()>=23||hour()<5));
  var ar=[];if(m)ar.push(m.text);b.setAttribute("aria-label",r.nm+"の おへやへ"+(a?"（おでかけ中）":m?"（"+m.text+"）":""));
 });
 bottleUi();
}
function noEmo(t){return String(t).replace(/[\u2600-\u27BF\u2B50\u{1F000}-\u{1FAFF}\uFE0F]+\s?/gu,"")}
function addLog(t){if(!t)return;t=noEmo(fix(t));if(!t)return;if(logL.length&&logL[logL.length-1]===t)return;logL.push(t);if(logL.length>3)logL.shift();var l=$("hmLog");if(!l)return;l.innerHTML=logL.map(function(x){return"<div>"+esc(x)+"</div>"}).join("")}
function ambient(){
 var ids=R.filter(function(r){return !awayOf(r.id)}).map(function(r){return r.id}),id=pk(ids),r=byId(id);if(!r)return;
 if(id==="hyoe"&&isBaby()){var _l=pk(["🍼 ひょえボンは あまえんぼうの ひ。だっこが ほしそうに こっちを みている","🍼 ひょえボンは ものおとに びっくり！ ぴょん、と はねて ぴたっと かたまった","🍼 ひょえボンは 首を こてん、と かしげて こっちを じーっと みている","🍼 ひょえボンは すりすり、と そばに よりそって きた","🍼 ひょえボンは おへやの すみっこで ちいさく まるくなっている","🍼 ひょえボンが ぷるぷる ふるえている。おなか すいたのかな？","🍼 ひょえボンが ころん、と ねがえりを うった。じぶんでも びっくり！","🍼 ひょえボンが ちいさな てで ゆびを きゅっと にぎっている"]);addLog(_l);if(/ぴょん/.test(_l))bhAnim("hyoe","bh-hop",1500);else if(/かしげ/.test(_l))bhAnim("hyoe","bh-tilt",1800);else if(/すりすり/.test(_l))bhAnim("hyoe","bh-rub",1800);else if(/ねがえり/.test(_l))bhAnim("hyoe","bh-roll",1800);else if(/にぎっ/.test(_l))bhAnim("hyoe","bh-grip",1600);return}
 var m=mina(id);if(m)addLog(m.ico+" "+r.nm+"は "+m.text);
}
function wander(){
 if(NOFX)return;
 R.forEach(function(r){var id=r.id;if(awayOf(id)||Math.random()>.35)return;if(id==="nemu"&&(hour()>=22||hour()<7)&&Math.random()<.7)return;var h=SP[id];setPos(id,clamp(h[0]+(Math.random()*5-2.5),10,90),clamp(h[1]+(Math.random()*2-1),46,91))})
}
function talk(){
 var vis=V==="home"&&!document.hidden&&$("ohSel")&&!$("ohSel").hidden;if(!vis)return;
 var ids=R.filter(function(r){return !awayOf(r.id)&&!(r.id==="hyoe"&&isBaby())}).map(function(r){return r.id});
 if(ids.length<2)return;
 var g=pk(ids),h=pk(ids.filter(function(i){return i!==g})),p=null;try{p=BonExtra.pair(g,h)}catch(e){}
 if(!p)return;
 var G=byId(g),H=byId(h);
 lastTalk=Date.now();
 
 var bg=$("hmb-"+g),bh=$("hmb-"+h);
 setTimeout(function(){addLog(G.nm+"が "+H.nm+"の ところへ あそびに いった");if(bg)bg.querySelector(".bd").textContent="💬";if(bh)bh.querySelector(".bd").textContent="💬"},NOFX?0:2500);
 var ch=null;try{if(window.BonChat&&Math.random()<.85)ch=BonChat.make(g,h)}catch(e){}
 if(ch){ch.lines.forEach(function(l,i){setTimeout(function(){var B=byId(l.id);addLog(B.nm+"「"+l.x+"」");var bb=$("hmb-"+l.id);if(bb)bb.querySelector(".bd").textContent="💬"},NOFX?100+i*100:3000+i*2200)});
  setTimeout(function(){try{BonChat.save(ch);BonExtra.rel(g,h,G.nm+"と "+H.nm+"が おしゃべりした");if(Date.now()-lastDiary>8*60000){lastDiary=Date.now();BonDiary.add(g,H.nm+"と おしゃべりした（"+ch.lines[0].x+"）",H.nm);BonDiary.add(h,G.nm+"と おしゃべりした（"+ch.lines[1].x+"）",G.nm)}}catch(e){}},NOFX?400:3000+ch.lines.length*2200);
  setTimeout(function(){stageTick()},NOFX?600:3000+ch.lines.length*2200+2500);return}
 setTimeout(function(){addLog(G.nm+"「"+p.g+"」")},NOFX?100:3000);
 setTimeout(function(){addLog(H.nm+"「"+p.h+"」");
  try{BonExtra.rel(g,h,G.nm+"と "+H.nm+"が おしゃべりした")}catch(e){}
  if(Date.now()-lastDiary>8*60000){lastDiary=Date.now();try{BonDiary.add(g,H.nm+"の ところへ あそびに いって、おしゃべりした",H.nm);BonDiary.add(h,G.nm+"が あそびに きて、おしゃべりした",G.nm)}catch(e){}}
 },NOFX?200:5400);
 setTimeout(function(){stageTick()},NOFX?400:10500);
}
function loop(){
 clearTimeout(tkT);tkT=setTimeout(function(){talk();loop()},14000+Math.random()*14000)
}
function startStage(){
 stopStage();stageTick();if(!logL.length){ambient();ambient()}
 stT=setInterval(function(){if(!document.hidden&&V==="home")stageTick()},6000);
 wdT=setInterval(function(){if(!document.hidden&&V==="home"&&Date.now()-lastTalk>12000)wander()},17000);
 lgT=setInterval(function(){if(!document.hidden&&V==="home"&&Date.now()-lastTalk>16000)ambient()},21000);
 loop();
}
function stopStage(){clearInterval(stT);clearInterval(wdT);clearInterval(lgT);clearTimeout(tkT)}

/* ---------- きょう ---------- */
var BORD=["niji","oko","niko","hyoe","mogu","nemu","tere"];
function todayBon(){
 var d=new Date(),osh=null;try{var oa=JSON.parse(localStorage.getItem("bm-oshis")||"[]");osh=(oa&&oa[0])||localStorage.getItem("bm-oshi")}catch(e){}if(osh&&byId(osh))return osh;
 var wk=Math.floor((Math.floor(new Date(d.getFullYear(),d.getMonth(),d.getDate()).getTime()/864e5)+3)/7),seed=wk*2654435761>>>0;
 function rnd(){seed=(seed*1664525+1013904223)>>>0;return seed/4294967296}
 var ord=[0,1,2,3,4,5,6];for(var q=6;q>0;q--){var w=Math.floor(rnd()*(q+1)),t=ord[q];ord[q]=ord[w];ord[w]=t}
 return BORD[ord[(d.getDay()+6)%7]]}
function moodOf(id){try{var d=new Date(),sl=BonDay.slot(d.getHours()),seed=Math.floor(new Date(d.getFullYear(),d.getMonth(),d.getDate()).getTime()/864e5);return BonDay.mood(id,sl,seed)}catch(e){return""}}
function dayStart(){var d=new Date();return new Date(d.getFullYear(),d.getMonth(),d.getDate()).getTime()}
function allDiary(n,since){var o=[];R.forEach(function(r){try{BonDiary.list(r.id,150).forEach(function(x){if(!since||x.t>=since)o.push({id:r.id,nm:r.nm,t:x.t,x:x.x})})}catch(e){}});o.sort(function(a,b){return b.t-a.t});return o.slice(0,n)}
function fmtT(t){var d=new Date(t);return(d.getMonth()+1)+"/"+d.getDate()+" "+z(d.getHours())+":"+z(d.getMinutes())}
function evHtml(l,withDate){if(!l.length)return'<p class="hmhint">まだ なにも きろくが ないよ。ボンたちの ようすが、すこしずつ ここに たまっていくよ。</p>';
 return'<ul class="hmev">'+l.map(function(e){var r=byId(e.id),t=new Date(e.t);return'<li style="border-left:4px solid '+(r?r.c:"#999")+';padding-left:8px"><time>'+(withDate?fmtT(e.t):z(t.getHours())+":"+z(t.getMinutes()))+'</time><b>'+esc(e.nm)+'</b>'+esc(fix(e.x))+'</li>'}).join("")+'</ul>'}
function renderToday(){
 var w=$("hmV-today");if(!w)return;var id=todayBon(),r=byId(id),m=mina(id),mo=moodOf(id),tg=null;try{tg=BS.todayGesture(id)}catch(e){}
 var h='<h2>きょうの ボン</h2><div class="hmc" style="--c:'+r.c+'"><div class="row"><img class="th" src="'+motionSrc(id)+'" alt="" width="96" height="116" style="width:96px;height:116px;object-fit:contain;object-position:center;background:transparent;border-radius:8px" loading="lazy"><div><b>'+r.nm+'</b><div class="sm">'+(mo?"いまの きぶん：「"+esc(mo)+"」":"")+'</div><div class="sm">'+(awayOf(id)?"🚶 ほかの ボンの おへやに おでかけ中":m?m.ico+" "+esc(m.text):"")+'</div></div></div>';
 if(tg)h+='<p style="margin:8px 0 0;font-size:14px;line-height:1.7">きょうの しぐさ'+(tg.rare?"（めずらしい！）":"")+'：'+esc(r.nm)+'が '+esc(tg.act)+'。「'+esc(fix(tg.text))+'」</p>';
 h+='<div class="acts"><button type="button" data-go="'+id+'">おへやに いく</button><button type="button" class="g" data-gof="'+id+'">ふれあう</button></div></div>';
 h+='<h3>きょうの できごと</h3>'+evHtml(allDiary(25,dayStart()),false);
 h+='<p class="hmhint">ボンたちの にっきから あつめているよ。もっと むかしの ことは「おもいで」で 見られるよ。</p>';
 w.innerHTML=h;bindGo(w)}

/* ---------- 推しボン ---------- */
function renderOshi(){
 var w=$("hmV-oshi");if(!w)return;
 var chosen="";try{var oa=JSON.parse(localStorage.getItem("bm-oshis")||"[]");chosen=(oa&&oa[0])||localStorage.getItem("bm-oshi")||""}catch(e){}
 var imgs={oko:"0BA44A76-77E2-4E38-927B-EAD0647F1BAD.png",hyoe:"49091B6C-B82E-43E5-86A7-145E4D827210.png",niko:"CA5367C3-1844-4446-B9F9-98CBF0776C62.png",mogu:"B24A2CB5-C01F-4191-B1AD-C548EED76162.png",nemu:"FF3A7520-120B-4322-A545-3B6AAFDCAB82.png",tere:"57828E1F-36CD-4815-BE35-F094416F5A73.png",niji:"D622927A-CB70-4BA6-B909-5CB731B76444.png"};
 var h='<h2>推しボン</h2><p class="hmhint">えらんだボンが、毎日の「今日の ボン」に なるぞ。</p><div class="hmoshi-grid" role="group" aria-label="推しボンを えらぶ">';
 R.forEach(function(r){h+='<button type="button" class="hmoshi-card" style="--c:'+r.c+'" data-oshi="'+r.id+'" aria-pressed="'+(chosen===r.id?'true':'false')+'"><img src="'+imgs[r.id]+'" alt="" width="76" height="76" loading="lazy"><span>'+r.nm+'</span></button>'});
 h+='</div><button type="button" class="hmoshi-clear">推しボンを 解除する</button><p class="hmhint" id="hmOshiStatus" role="status">'+(chosen&&byId(chosen)?'現在の推しボンは '+esc(byId(chosen).nm)+' である。':'まだ推しボンは選ばれておらぬぞ。')+'</p>';
 w.innerHTML=h;
 w.querySelectorAll("[data-oshi]").forEach(function(b){b.addEventListener("click",function(){var id=b.getAttribute("data-oshi");try{localStorage.setItem("bm-oshi",id);localStorage.setItem("bm-oshis",JSON.stringify([id]))}catch(e){}try{window.dispatchEvent(new Event("bm:oshi-change"))}catch(e){}w.querySelectorAll("[data-oshi]").forEach(function(x){x.setAttribute("aria-pressed",x===b?"true":"false")});$("hmOshiStatus").textContent="推しボンを "+(byId(id)||{}).nm+" に設定したぞ。毎日の「今日の ボン」に登場するのである。"})});
 var clear=w.querySelector(".hmoshi-clear");clear.addEventListener("click",function(){try{localStorage.removeItem("bm-oshi");localStorage.removeItem("bm-oshis")}catch(e){}try{window.dispatchEvent(new Event("bm:oshi-change"))}catch(e){}w.querySelectorAll("[data-oshi]").forEach(function(x){x.setAttribute("aria-pressed","false")});$("hmOshiStatus").textContent="推しボンを解除したぞ。これからは曜日ごとのボンが「今日の ボン」に登場するのである。"})}
 
/* ---------- おせわ ---------- */
function puniData(){var d=J("bm-puni",null);return d}
/* お世話モード確定仕様（2026-12-18）
   ・7体の個別ケアと、みんなで過ごす機能。ひょえボン(ほやほや)は専用ケア導線を設け、通常ひょえと切替可能。
   ・食事/飲み物、ふれあい、遊び、体調と気分のケア。好き嫌い・お気に入り・反応はボンごとに扱う。
   ・数値の好感度は設けず、表情/会話/仕草で親密さを表現。お世話履歴は実際に起きたことだけを記録し、会話や行動に反映。
   ・現実時刻と自律生活を継続し、お世話を閉じても生活は止めない。放置による取り返しのつかない悪化は起こさない。
   ・着替え機能、お風呂/清潔ケア機能は設けない。ひょえボン(ほやほや)に家事をさせず、常に誰かが見守る。
   ・お世話中の演出はアニメーション/表情/専用ポーズ/会話/効果音。終了はいつでも可能。
*/
function careNeedText(id){
 var st=null;try{st=window.BonHouseAutonomy&&window.BonHouseAutonomy.getState&&window.BonHouseAutonomy.getState()}catch(e){}
 var r=st&&st.residents&&st.residents[id],bits=[];
 if(r){
  if(Number(r.hunger)<38){var PR={oko:"おなかがすいて ぷるぷる（ぷいっと 平気なふり）",niko:"おなかがすいて ぷるぷる…すりすり よってくる",hyoe:"おなかがすいて ぷるぷる…すみっこで まるくなっている",mogu:"おなかがすいて ぷるぷる…くんくん においを さがしている",nemu:"おなかがすいて ぷるぷる…うとうと ふらふら",tere:"おなかがすいて ぷるぷる…そっと かくれている",niji:"おなかがすいて ぷるぷる（威厳は たもっている つもり）"};bits.push(PR[id]||"おなかがすいて ぷるぷる")}
  if(Number(r.energy)<32)bits.push("ねむそう");
  if(Number(r.mood)<36)bits.push("ちょっと しょんぼり");
  if(!bits.length)bits.push("げんきに すごしている");
 }
 return bits.join("・");
}
function renderCare(){
 var w=$("hmV-care");if(!w)return;
 var baby=isBaby();
 var h='<div class="hmcare-head"><div><span class="eyebrow">BON HOUSE / CARE TIME</span><h2>おせわモード</h2><p>ボンたちの毎日に、お主も参加しよう。お世話を閉じても、ボンたちの生活は続くぞ。</p></div><span class="hmcare-count">7 BONS</span></div>';
 h+='<div class="hmcare-group"><b>みんなで過ごす</b><p>7体で居間に集まり、いっしょにおしゃべりする。ひょえボン(ほやほや)も、見守り役のボンと一緒に参加するぞ。</p><button type="button" data-care-all="talk">7体でおしゃべりする</button></div>';
 h+='<div class="hmcare-section-title"><b>ひとりずつ おせわ</b><span>7体のようす</span></div><div class="hmcare-grid">';
 R.forEach(function(r){
  var m=mina(r.id),mo=moodOf(r.id),a=awayOf(r.id);
  var need=careNeedText(r.id);
  var status=a?"おでかけ中":noEmo(need|| (m?esc(m.text):mo?esc(mo):""));
  if(r.id==="hyoe"&&baby)status="🍼 ほやほや期・見守り中";
  h+='<div class="hmc" style="--c:'+r.c+'"><div class="row"><img class="th" src="oh_card_'+r.id+'.webp" alt="" width="46" height="46" loading="lazy"><div><b>'+r.nm+'</b><div class="sm">'+esc(status)+'</div></div></div><div class="acts"><button type="button" data-gop="gohan:'+r.id+'">'+(r.id==="hyoe"&&baby?"ミルク・離乳食":"ごはん・おやつ")+'</button><button type="button" class="g" data-go="'+r.id+'">おへや</button><button type="button" class="g" data-gof="'+r.id+'">ふれあい</button>';
  if(r.id==="hyoe")h+='<button type="button" class="g" data-baby-mode="'+(baby?"normal":"baby")+'">'+(baby?"通常ひょえに戻す":"ひょえボン(ほやほや)に切替")+'</button>';
  h+='</div></div>';
 });
 h+='</div>';
 if(baby){
  h+='<section class="hmcare-baby" aria-label="ひょえボン(ほやほや)専用のお世話"><b>🍼 ひょえボン(ほやほや)のお世話</b><p class="hmhint">ミルク・離乳食、抱っこやふれあい、寝かしつけは専用の生活に合わせて行うぞ。家事やお手伝いはさせず、いつも誰かがそばで見守る。</p><div class="acts"><button type="button" data-gop="gohan:hyoe">ミルク・離乳食</button><button type="button" data-gof="hyoe">抱っこ・ふれあい</button><button type="button" data-go="hyoe">ほやほやのおへや</button><button type="button" data-baby-mode="normal">通常ひょえに戻す</button></div></section>';
 }else{
  h+='<section class="hmcare-baby" aria-label="ひょえボン(ほやほや)のお世話"><b>🍼 ひょえボン(ほやほや)専用のお世話</b><p class="hmhint">通常ひょえとは別の赤ちゃんのお世話に切り替えられる。ミルク・離乳食や、抱っこ・寝かしつけなどの専用の反応があるぞ。</p><div class="acts"><button type="button" data-baby-mode="baby">ひょえボン(ほやほや)のお世話を開く</button></div></section>';
 }
 h+='<div class="hmcare-status" id="hmCareStatus" role="status">ボンを選ぶと個別のお世話へ進める。いつでも戻ってこられるぞ。</div>';
 h+='<div class="hmc hmcare-puni" style="--c:#3F7BE0;margin-top:8px"><div class="row"><img class="th" src="IMG_6705.png" alt="" width="46" height="46" style="object-fit:contain" loading="lazy"><div><b>ぷにごっこ</b><div class="sm">ひょえボンのおへや</div></div></div><div class="acts"><button type="button" data-gop="puni:hyoe">ぷにのおせわ</button><button type="button" class="g" data-gofp="hyoe">ぷにとふれあう</button></div></div>';
 w.innerHTML=h;bindGo(w);
 w.querySelectorAll("[data-care-all]").forEach(function(b){b.addEventListener("click",function(){
  var api=window.BonHouseAutonomy,ok=false;
  try{ok=!!(api&&typeof api.socialize==="function"&&api.socialize(R.map(function(x){return x.id}),"館長どのと七体でおしゃべりした","living"))}catch(e){}
  var n=$("hmCareStatus");if(n)n.textContent=ok?"7体が居間に集まって、おしゃべりを始めたぞ。ひょえボン(ほやほや)のそばには見守り役もいる。":"みんなの生活システムを読み込んでおる。少し待ってから試してほしい。";
 })});
 w.querySelectorAll("[data-baby-mode]").forEach(function(b){b.addEventListener("click",function(){
  var mode=b.getAttribute("data-baby-mode");
  try{if(window.BonBaby&&typeof BonBaby.save==="function")BonBaby.save(mode==="baby");if(mode==="baby"&&window.BonBaby&&typeof BonBaby.start==="function")BonBaby.start()}catch(e){}
  if(E.go)E.go("hyoe","r");
 })});
}

/* ---------- おもいで ---------- */
var memF="all";
function renderMemo(){
 var w=$("hmV-memo");if(!w)return;
 var chips='<button type="button" data-f="all" aria-pressed="'+(memF==="all")+'">みんな</button>'+R.map(function(r){return'<button type="button" data-f="'+r.id+'" aria-pressed="'+(memF===r.id)+'">'+r.nm.replace("ボン","")+'</button>'}).join("");
 var l=memF==="all"?allDiary(60,0):(function(){var r=byId(memF),o=[];try{BonDiary.list(memF,150).forEach(function(x){o.push({id:memF,nm:r.nm,t:x.t,x:x.x})})}catch(e){}return o})();
 w.innerHTML='<h2>おもいで</h2><div class="hmchips" role="group" aria-label="だれの にっき？">'+chips+'</div>'+evHtml(l.slice(0,60),true)+'<div class="hmlk"><a class="hmgo" href="mine.html#memory">ボンとの 思い出</a></div><p class="hmhint">アルバムは じゅんびちゅう。いまは にっきが「おもいで」に なるよ。きろくは この端末の ブラウザの中だけに 保存されるよ。</p><details class="bmfold" style="margin-top:12px"><summary>なでなでの きろくを けす</summary><p class="hmhint" style="margin:6px 0">ボンごとの なかよし度(なでなでの かいすう)を ぜんぶ 0に もどすよ。にっきや ぷには きえないよ。</p><button type="button" class="hmgo" id="hmNadeRs">きろくを けす</button><p class="hmhint" id="hmNadeMsg" role="status"></p></details>';
 var nr=$("hmNadeRs"),nt=0;if(nr)nr.addEventListener("click",function(){if(!nt){nr.textContent="ほんとうに けす？（もういちど おす）";nt=setTimeout(function(){nt=0;nr.textContent="きろくを けす"},4000);return}clearTimeout(nt);nt=0;try{localStorage.setItem("bm-nade","{}")}catch(e){}nr.textContent="きろくを けす";$("hmNadeMsg").textContent="なでなでの きろくを もどしたよ。"});
 w.querySelectorAll(".hmchips button").forEach(function(b){b.addEventListener("click",function(){memF=b.getAttribute("data-f");renderMemo()})})}

function bindGo(w){
 w.querySelectorAll("[data-go]").forEach(function(b){b.addEventListener("click",function(){E.go&&E.go(b.getAttribute("data-go"),"r")})});
 w.querySelectorAll("[data-gof]").forEach(function(b){b.addEventListener("click",function(){E.go&&E.go(b.getAttribute("data-gof"),"f")})});
 w.querySelectorAll("[data-gop]").forEach(function(b){b.addEventListener("click",function(){var a=b.getAttribute("data-gop").split(":");pend=a[0];E.go&&E.go(a[1],"r")})});
 w.querySelectorAll("[data-gofp]").forEach(function(b){b.addEventListener("click",function(){pend="puni";E.go&&E.go(b.getAttribute("data-gofp"),"f")})})}

/* ---------- 画面の きりかえ ---------- */
function showView(k,quiet){
 if(!$("hmNav"))return;if(k==="memo")k="care";V=k;
 var sel=$("ohSel");
 VIEWS.forEach(function(v){var s=$("hmV-"+v[0]);if(s)s.hidden=v[0]!==k||v[0]==="home";var b=$("hmN-"+v[0]);if(b)b.setAttribute("aria-selected",v[0]===k?"true":"false")});
 if(sel)sel.hidden=k!=="home";
 if(k==="oshi")renderOshi();else if(k==="today")renderToday();else if(k==="care")renderCare();else if(k==="memo")renderMemo();
 if(k==="home")startStage();else stopStage();
 if(!quiet){try{history.replaceState(null,"",k==="home"?location.pathname+location.search:"#v-"+k)}catch(e){}window.scrollTo(0,0)}}
function buildNav(){
 if($("hmNav"))return;
 var nav=mk("nav");nav.id="hmNav";nav.setAttribute("aria-label","おへやの メニュー");
 VIEWS.forEach(function(v){var b=mk("button","",'<span class="i2" aria-hidden="true">'+v[1]+'</span><span>'+v[2]+'</span>');b.type="button";b.id="hmN-"+v[0];b.setAttribute("aria-selected","false");b.addEventListener("click",function(){showView(v[0])});nav.appendChild(b)});
 var anchor=$("ohSel");
 if(anchor&&anchor.parentNode)anchor.parentNode.insertBefore(nav,anchor);else document.body.appendChild(nav);
 ["oshi","today","care"].forEach(function(k){var s=mk("section","hmv");s.id="hmV-"+k;s.hidden=true;anchor.parentNode.insertBefore(s,anchor.nextSibling)})}

/* ---------- ぷにごっこ(ひょえボンの おへや) ---------- */
var PST=[["ちびぷに",0,.78],["ぷに",15,.92],["おおきぷに",50,1.05],["ふわぷに",120,1.15]];
var RATE={h:100/(14*36e5),f:100/(18*36e5),s:100/(22*36e5)};
var pd=null,psleep=0,pmode="r",pSayT=0,rsT=0;
function cl(x){return Math.max(0,Math.min(100,x))}
function pload(){var d={h:70,f:70,s:70,g:0,t:Date.now(),zz:0};var v=J("bm-puni",null);if(v&&typeof v==="object")d=v;if(typeof d.tc!=="number")d.tc=0;var dt=Math.max(0,Date.now()-(d.t||Date.now()));d.h=cl(d.h-dt*RATE.h);d.f=cl(d.f-dt*RATE.f);d.s=cl(d.s-dt*RATE.s);pd=d}
function psv(){pd.t=Date.now();try{localStorage.setItem("bm-puni",JSON.stringify(pd))}catch(e){}}
function pst(){var s=0;PST.forEach(function(x,i){if(pd.g>=x[1])s=i});return s}
function pface(m){var mo='<path d="M-9 28L9 28L0 14Z" fill="#E07A8A" stroke="#2E241C" stroke-width="3" stroke-linejoin="round"/>',e;
 if(m==="sleep")e='<path d="M-30 0q8 7 16 0M14 0q8 7 16 0" fill="none" stroke="#2E241C" stroke-width="4" stroke-linecap="round"/>';
 else if(m==="sad")e='<circle cx="-22" cy="2" r="8" fill="none" stroke="#2E241C" stroke-width="4"/><circle cx="22" cy="2" r="8" fill="none" stroke="#2E241C" stroke-width="4"/><path d="M36 -14q4 8 0 12q-4-4 0-12z" fill="#8EC5E8"/>';
 else e='<circle cx="-22" cy="0" r="9" fill="none" stroke="#2E241C" stroke-width="4"/><circle cx="22" cy="0" r="9" fill="none" stroke="#2E241C" stroke-width="4"/>';
 return e+mo+'<circle cx="-40" cy="14" r="7" fill="#F5A3B0" opacity=".5"/><circle cx="40" cy="14" r="7" fill="#F5A3B0" opacity=".5"/>'}
function pacc(s){var a="";if(s>=2)a+='<path d="M-6-60l-18-14 6 20zM6-60l18-14-6 20z" fill="#E07A8A" stroke="#2E241C" stroke-width="3" stroke-linejoin="round"/><circle cx="0" cy="-60" r="5" fill="#E07A8A" stroke="#2E241C" stroke-width="3"/>';
 if(s>=3)a+='<g transform="translate(40 -44)"><circle r="4" fill="#E0A21F"/><g fill="#fff" stroke="#2E241C" stroke-width="2"><circle cx="0" cy="-8" r="5"/><circle cx="8" cy="-2" r="5"/><circle cx="5" cy="7" r="5"/><circle cx="-5" cy="7" r="5"/><circle cx="-8" cy="-2" r="5"/></g><circle r="4" fill="#E0A21F"/></g>';return a}
function pdraw(){
 var w=$("hpFig");if(!w)return;var s=pst(),low=Math.min(pd.h,pd.f,pd.s)<25;
 w.setAttribute("transform","translate(110 "+(150-20*PST[s][2])+") scale("+PST[s][2]+")");
 $("hpAcc").innerHTML="";$("hpFace").innerHTML="";
 if($("hpH")){$("hpH").style.width=pd.h+"%";$("hpF").style.width=pd.f+"%";$("hpS").style.width=pd.s+"%"}
 var nx=PST[s+1];$("hpStage").textContent=PST[s][0]+(pmode==="r"?(nx?"（あと"+(nx[1]-pd.g)+"かいで おおきくなるよ）":"（いちばん おおきいよ）"):"　さわった かず："+pd.tc);
 if(!psleep&&!$("hpSay").dataset.k)$("hpSay").textContent=low&&pmode==="r"?"ぷに…":"ぷに！"}
function pbounce(){var b=$("hpBody");if(!b)return;b.classList.remove("bounce");void b.getBoundingClientRect();b.classList.add("bounce")}
function psay(t){var s=$("hpSay");s.dataset.k="1";s.textContent=t;clearTimeout(pSayT);pSayT=setTimeout(function(){s.dataset.k="";pdraw()},4000)}
function hyoeSay(t){if(E.say&&E.cur&&E.cur()&&E.cur().id==="hyoe")E.say(t)}
function pgrow(was){if(was<80){var o=pst();pd.g++;if(pst()>o)$("hpMsg").textContent="ぷにが「"+PST[pst()][0]+"」に おおきくなったよ！"}}
var CARE={
 h:{p:["ぷにゅ！ もぐもぐ","ぷに〜♪ おいしい！","ぷにっ！"],y:["ぷにの ごはん、できたよ。ボンも、おままごと、すき","はい、ぷに。…もぐもぐ、って、して？"]},
 f:{p:["ぷにぷに！ たのしい！","ぷにゅ〜♪ もっと！","ぷに！ ぴょん！"],y:["ぷに、いっしょに あそぼ。ボンが ぴょんって する","ぷに、たのしい？ ボンも、たのしい"]},
 sl:{y:["ぷに、ねんね。ボンも、そばに いるね","おやすみ、ぷに…。そっと、して あげる"]}};
/* ふれあい: ぷには ねんどで、ひと晩で かわいて かたまっている(つぶれない)。うごくのも しゃべるのも ひょえボン。 */
var TCH=[
 {a:"nade",lb:"なでなで",p:["ぷにゅ〜♪","ぷに〜"],y:["つるつる…ぷに、きもちいい？","なでなで…ボンの て、あったかい？"]},
 {a:"tsun",lb:"つんつん",p:["ぷに！","ぷにっ"],y:["つんつん…ぷに、かたい。でも、かわいい","ぷに、つんつん。ボンの ゆびで、こんこん"]},
 {a:"hoppe",lb:"ほおずり",p:["ぷにゅ〜","ぷに…"],y:["ほっぺ、ぴと…ひんやり、してる","ぷにと ほっぺ、ぴと。ボン、うれしい"]},
 {a:"gyu",lb:"ぎゅっ",p:["ぷにゅ〜！","ぷに〜♪"],y:["ぎゅ…つぶれない。ぷに、じょうぶ だね","ぎゅー。ぷに、ボンの うで、ちょうどいい"]},
 {a:"nose",lb:"てに のせる",p:["ぷに！","ぷにゅ"],y:["てのひらに、ちょこん。ぷに、かるいね","のせるよ。ぷに、おちない？ …だいじょうぶ"]},
 {a:"taka",lb:"たかい たかい",p:["ぷにゅ〜！","ぷに〜〜！"],y:["たかい たかーい。ぷに、とんだ つもり？","ぷに、おそらだよ。ボン、おっきく なったみたい"]}];
var BHY={h:["ボン！（ぷにに あーん って してる）","ボン〜♡ ぷに、おいちい？"],f:["ボン！ボン！（ぷにを ぱたぱた）","ボン〜♡（ぷにと きゃっきゃっ）"],s:["ボン……（ぷにを ぽんぽん。うとうと…）","ボン〜……ぷに、ねんね…"]};
var TCHB=["ぷに…ボン、ぎゅってしたい…","ぷに、ボンと いっしょ…ね…","ぷに…ぷに…。ボン、さみしく ない…","ぷに…（すりすり）ボン、ここ…","ぷに！（ぴょん、って なって かたまった）…ボン、びっくり…"];
function ensurePuni(){
 var tabs=document.querySelector(".ohtabs"),panel=document.querySelector(".ohpanel");if(!tabs||!panel||$("hpTab"))return;
 var t=mk("button","ohtab","ぷにごっこ");t.type="button";t.id="hpTab";t.setAttribute("role","tab");t.setAttribute("data-t","puni");t.setAttribute("aria-selected","false");t.hidden=true;
 var koryu=tabs.querySelector('[data-t="koryu"]');tabs.insertBefore(t,koryu?koryu.nextSibling:null);
 t.addEventListener("click",function(){if(window.OhTabs)OhTabs.sel("puni",true)});
 var p=mk("div","ohpn");p.setAttribute("data-t","puni");p.setAttribute("role","tabpanel");p.setAttribute("aria-label","ぷにごっこ");p.hidden=true;p.id="hpPanel";
 p.innerHTML='<div class="hpw"><svg viewBox="0 0 220 220" role="img" aria-label="ぷに"><g id="hpBody"><g id="hpFig" transform="translate(110 130)"><ellipse cx="0" cy="62" rx="52" ry="8" fill="#000" opacity=".12"/><image href="IMG_6705.png" x="-62" y="-64" width="124" height="122" preserveAspectRatio="xMidYMid meet"/><g id="hpAcc"></g><g id="hpFace"></g></g></g></svg><p class="st" id="hpStage"></p><p class="sy" id="hpSay" aria-live="polite"></p><p class="small" style="margin:0;text-align:center">ぷには ねんどの ましゅこっと。ひょえボンの「ぷにごっこ」だよ。</p><p style="margin:0;text-align:center"><a href="novel_puni.html" style="font-weight:700">ぷにの いちにち（おはなし）を よむ →</a></p><div id="hpBox" style="width:100%"></div><p class="small" id="hpMsg" role="status" style="margin:0"></p></div>';
 var note=panel.querySelector(".ohpnote");panel.insertBefore(p,note);
}
function hpBuild(m){
 pmode=m;pload();var b=$("hpBox");if(!b)return;
 if(m==="r"){
  b.innerHTML='<div class="bars"><div class="bar">ごはん<i><b id="hpH"></b></i></div><div class="bar">あそぶ<i><b id="hpF"></b></i></div><div class="bar">ねんね<i><b id="hpS"></b></i></div></div><div class="ohbtns" style="margin-top:8px"><button type="button" class="ohbtn" id="hpAH">ごはん</button><button type="button" class="ohbtn" id="hpAF">あそぶ</button><button type="button" class="ohbtn" id="hpAS">ねんね</button></div><div style="margin-top:8px;text-align:center"><button type="button" class="ohbtn ghost" id="hpRs" style="font-size:13px;min-height:40px">さいしょから</button></div>';
  $("hpAH").onclick=function(){if(psleep)return;$("hpMsg").textContent="";var w=pd.h;pd.h=cl(pd.h+30);pgrow(w);psv();pbounce();psay(w>=95?"ぷに…もう おなか いっぱい":pk(CARE.h.p));hyoeSay(isBaby()?pk(BHY.h):pk(CARE.h.y));pdraw()};
  $("hpAF").onclick=function(){if(psleep)return;$("hpMsg").textContent="";var w=pd.f;pd.f=cl(pd.f+30);pd.h=cl(pd.h-5);pd.s=cl(pd.s-5);pgrow(w);psv();pbounce();psay(pk(CARE.f.p));hyoeSay(isBaby()?pk(BHY.f):pk(CARE.f.y));pdraw()};
  $("hpAS").onclick=function(){if(psleep)return;$("hpMsg").textContent="";var w=pd.s;psleep=1;$("hpBody").style.opacity=".85";$("hpSay").dataset.k="1";$("hpSay").textContent="ぷに…zzz";hyoeSay(isBaby()?pk(BHY.s):pk(CARE.sl.y));pdraw();
   setTimeout(function(){psleep=0;$("hpBody").style.opacity="";pd.s=cl(pd.s+40);pgrow(w);psv();$("hpSay").dataset.k="";psay("ぷにゅ〜…おはよう！");pdraw()},3000)};
  $("hpRs").onclick=function(){var bt=$("hpRs");if(!rsT){bt.textContent="ほんとうに さいしょから？（もういちど おす）";rsT=setTimeout(function(){rsT=0;if($("hpRs"))$("hpRs").textContent="さいしょから"},4000);return}
   clearTimeout(rsT);rsT=0;pd={h:70,f:70,s:70,g:0,t:Date.now(),zz:0,tc:0};psv();bt.textContent="さいしょから";$("hpMsg").textContent="ぷにが また うまれたよ！";pdraw()};
 }else{
  b.innerHTML='<div class="ohbtns ohg" style="margin-top:6px">'+TCH.map(function(x){return'<button type="button" class="ohbtn" data-a="'+x.a+'">'+x.lb+'</button>'}).join("")+'</div>';
  b.querySelectorAll("button").forEach(function(bt){bt.onclick=function(){var x=TCH.filter(function(q){return q.a===bt.getAttribute("data-a")})[0];if(!x)return;
   pd.tc=(pd.tc||0)+1;psv();pbounce();psay(pk(x.p));var y=isBaby()?pk(TCHB):pk(x.y);hyoeSay(y);if(E.fx)E.fx(["♡"],2,20);pdraw()}})
 }
 $("hpMsg").textContent="";pdraw()}

/* ---------- ふれあい/おへやの タブ ---------- */
function tabs(id,mode){
 ensurePuni();
 var T=window.OhTabs;if(!T)return;
 var hy=id==="hyoe",want=null;
 T.tabs().forEach(function(t){var n=t.getAttribute("data-t"),show;
  if(n==="puni")show=hy;else show=true;
  t.hidden=!show});
 var pt=$("hpTab");if(pt)pt.textContent=mode==="f"?"ぷにと":"ぷにごっこ";
 if(hy)hpBuild(mode);
 var d="fure";
 if(pend){var pp=pend;pend=null;if(pp==="gohan")d="gohan";else if(pp==="puni"&&hy)d="puni"}
 else if(!booted&&/[?&]tab=puni/.test(location.search)&&hy)d="puni";
 booted=true;T.sel(d,false)}

/* ---------- るすちゅうの くらし ---------- */
/* ページを開いていない時間を少しずつ積み立て、次の来館時に各ボンの留守中の出来事を日記へ反映する。
   既存の BonLives.absent / BonDiary を利用し、初回は基準時刻だけを保存する。 */
function simulateAwayLife(){
 var key="bm-oh-sim-v1",now=Date.now(),s={last:0,pending:0},out=[];
 try{s=JSON.parse(localStorage.getItem(key))||s}catch(e){}
 if(typeof s.last!=="number"||!s.last){
  s={last:now,pending:0};
  try{localStorage.setItem(key,JSON.stringify(s))}catch(e){}
  return out;
 }
 var gap=Math.max(0,Math.min(now-s.last,12*3600000));
 s.last=now;s.pending=Math.min(12*3600000,Math.max(0,Number(s.pending)||0)+gap);
 if(s.pending>=60*60000&&window.BonLives&&typeof BonLives.absent==="function"){
  R.forEach(function(r){
   try{var note=BonLives.absent(r.id,s.pending);if(note)out.push(r.nm+"は るすちゅうに "+note+" していた")}
   catch(e){}
  });
  s.pending=0;
 }
 try{localStorage.setItem(key,JSON.stringify(s))}catch(e){}
 return out;
}

/* ---------- 公開 ---------- */
function afterHome(){if(!$("hmNav"))return;var m=location.hash.match(/^#v-(oshi|today|care)$/),k=m?m[1]:(V!=="home"&&!location.hash?V:"home");if(location.hash&&!m)k="home";showView(k,true)}
window.BonHome={
 init:function(o){E=o||{};var st=mk("style");st.textContent=CSS;document.head.appendChild(st);var awayNotes=simulateAwayLife();buildNav();buildStage();awayNotes.forEach(addLog);
  var m=location.hash.match(/^#v-(oshi|today|care)$/);var sel=$("ohSel");if(sel&&!sel.hidden||m)showView(m?m[1]:"care",true);
  document.addEventListener("visibilitychange",function(){if(!document.hidden&&V==="home")stageTick()});
  window.addEventListener("hashchange",function(){var mm=location.hash.match(/^#v-(oshi|today|care)$/);if(mm&&$("ohRoom")&&$("ohRoom").hidden)showView(mm[1],true)})},
 onShow:function(id,mode){stopStage();var n=$("hmNav");if(n)n.hidden=true;VIEWS.forEach(function(v){var s=$("hmV-"+v[0]);if(s)s.hidden=true});var im=$("ohImg");if(im){im.hidden=false;im.style.display="";im.src=motionSrc(id);im.alt=(byId(id)||{}).nm||""}tabs(id,mode)},
 afterHome:function(){var n=$("hmNav");if(n)n.hidden=false;afterHome()}
};
})();

/* v2239: iPhoneで ボタンの click が とどかない ときの ほしょう + エラー表示 */
(function(){try{
var seen=0,pd=null;
document.addEventListener("click",function(){seen=Date.now()},true);
document.addEventListener("pointerdown",function(e){if(e.pointerType==="mouse")return;var b=e.target&&e.target.closest&&e.target.closest("button,[role=button],summary");pd=b?{b:b,x:e.clientX,y:e.clientY,t:Date.now(),sy:window.pageYOffset}:null},true);
document.addEventListener("pointerup",function(e){var p=pd;pd=null;if(!p||e.pointerType==="mouse")return;
 if(Math.hypot(e.clientX-p.x,e.clientY-p.y)>10||Math.abs((window.pageYOffset||0)-p.sy)>6||Date.now()-p.t>700)return;
 var b=p.b,t0=Date.now();
 setTimeout(function(){if(seen>=t0-50)return;if(!document.contains(b)||b.disabled)return;try{b.click()}catch(x){}},350)},true);
var box=null;function say(m){return;try{if(!box){box=document.createElement("div");box.style.cssText="position:fixed;left:8px;right:8px;bottom:8px;z-index:2147483000;background:#7A2434;color:#fff;font:12px/1.5 sans-serif;padding:8px 10px;border-radius:10px;max-height:30vh;overflow:auto";box.addEventListener("click",function(){box.remove();box=null});document.body.appendChild(box)}box.textContent="えらー(タップで けす): "+m}catch(x){}}
window.addEventListener("error",function(e){say((e.message||"error")+" "+String(e.filename||"").split("/").pop()+":"+(e.lineno||""))});
window.addEventListener("unhandledrejection",function(e){say("promise: "+(e.reason&&e.reason.message||e.reason))});
}catch(e){}})();

/* v2242: おせわ中(部屋の画面)は、ボンと セリフを 上に はりつけて、ずっと 見えるままにする */
(function(){try{
var st=document.createElement("style");st.id="ohStickyCss";
st.textContent="@media(max-width:859px){body:has(#ohRoom:not([hidden])) #ohRoom{--ohstk:118px;--ohsw:min(24dvh,160px)}"+
"body:has(#ohRoom:not([hidden])) #ohRoom>.ohstage{position:sticky!important;top:var(--ohstk)!important;z-index:40!important;width:var(--ohsw)!important;min-width:0!important}"+
"body:has(#ohRoom:not([hidden])) #ohRoom>.ohsay{position:sticky!important;top:calc(var(--ohstk) + var(--ohsw) + 10px)!important;z-index:41!important;min-height:0!important;max-height:17dvh;overflow:auto;box-shadow:0 4px 0 rgba(46,36,28,.18)}}";
document.head.appendChild(st);
function fit(){try{var r=document.getElementById("ohRoom");if(!r||r.hidden)return;var m=0;var cand=[].slice.call(document.body.children);[].slice.call(document.body.children).forEach(function(e){[].push.apply(cand,e.children)});cand.forEach(function(e){if(r.contains(e))return;var c=getComputedStyle(e);if((c.position==="fixed"||c.position==="sticky")&&c.display!=="none"){var q=e.getBoundingClientRect();if(q.top<=70&&q.height<200&&q.height>10&&q.bottom>m)m=q.bottom}});if(m>0)r.style.setProperty("--ohstk",Math.round(m+4)+"px");
 var narrow=window.innerWidth<860,S=document.getElementById("ohStage"),Y=document.getElementById("ohSay"),stk=(m>0?Math.round(m+4):118),sw=Math.round(Math.min(window.innerHeight*.24,160));
 /* ほかの CSS に まけないよう、インラインで !important を つける */
 function put(el,o){if(!el)return;Object.keys(o).forEach(function(k){if(narrow){el.style.setProperty(k,o[k],"important")}else{el.style.removeProperty(k)}})}
 put(S,{position:"sticky",top:stk+"px","z-index":"40",width:sw+"px","min-width":"0","max-width":"none",height:"auto","margin":"0 auto"});
 put(Y,{position:"sticky",top:(stk+sw+10)+"px","z-index":"41","min-height":"0","max-height":Math.round(window.innerHeight*.17)+"px",overflow:"auto"});
}catch(e){}}
setInterval(fit,700);window.addEventListener("resize",fit);window.addEventListener("scroll",fit,{passive:true});
}catch(e){}})();
