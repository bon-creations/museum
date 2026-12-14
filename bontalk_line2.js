/* bontalk_line2.js: おしゃべりを もっと LINEふうに(友だちリスト・スタンプ画面・返信のタイミング・長押しメニュー・ボンからの連絡・既読の出かた) */
(function(){
"use strict";
var log=document.getElementById("log");if(!log)return;
var ORDER=["oko","niko","hyoe","mogu","nemu","tere","rain"];
var NM={oko:"おこボン",niko:"にこボン",hyoe:"ひょえボン",mogu:"もぐボン",nemu:"ねむボン",tere:"てれボン",rain:"にじボン"};
var IC={oko:"talk_icon_oko.webp",niko:"talk_icon_niko.webp",hyoe:"talk_icon_hyoe.webp",mogu:"talk_icon_mogu.webp",nemu:"talk_icon_nemu.webp",tere:"talk_icon_tere.webp",rain:"talk_icon_niji.webp"};
function $(i){return document.getElementById(i)}
function cur(){try{return window.__bonCur()}catch(e){return"oko"}}
function jget(k,d){try{var v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}}
function jset(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
function pk(a){return a[Math.floor(Math.random()*a.length)]}
function hm(){var d=new Date();return ("0"+d.getHours()).slice(-2)+":"+("0"+d.getMinutes()).slice(-2)}

/* ---- 返信のタイミング(ボンの性格ごと) ---- */
var BASE={oko:700,niko:550,hyoe:1300,mogu:1500,nemu:2300,tere:1100,rain:500};
window.__tlDelay=function(k,txt){return (BASE[k]||800)+Math.min(String(txt||"").length*22,1300)};
/* 2通つづけて くる */
var FOLLOW={
 oko:{p:.18,l:["……って、ちゃんと聞いてるの？","べ、別に返事が早かったわけじゃないんだからね！"]},
 niko:{p:.32,l:["あとね〜！","ねえねえ、聞いてる〜？","えへへ、もっとお話ししたいなっ♪"]},
 hyoe:{p:.2,l:["えっと……ボン、ちゃんと伝わったかな……","……ボン、もうちょっと話してても いい？"]},
 mogu:{p:.2,l:["もぐもぐ……あ、まだ食べてた〜","うち、ごはんの話だと止まらんのよ〜"]},
 nemu:{p:.2,l:["……ふあ……いま、ちょっと寝てたかも……","……あ、返事、おそかった……？ ごめん……"]},
 tere:{p:.22,l:["あの、変なことを言っていたら、ごめんなさい……","つい、長く話してしまいました……"]},
 rain:{p:.2,l:["うむ、我輩としたことが、少々考え込んでいたのだぞ。","ふふ、もう少し付き合うのだ。"]}
};
window.__tlAfter=function(k,r){
  if(!r||r.crisis||r.meta||r.chips)return;
  var f=FOLLOW[k];if(!f||Math.random()>f.p||k!==cur())return;
  setTimeout(function(){if(cur()===k&&window.__bonPush)window.__bonPush(k,{t:pk(f.l)})},1500);
};
/* ---- 既読の出かた(ボンの性格ごと) ---- */
var RD={oko:500,niko:150,hyoe:900,mogu:1200,tere:700,rain:0};
function markRead(){
  var rows=[].slice.call(log.querySelectorAll(".row.me"));var last=rows[rows.length-1];
  if(last&&last.dataset.rd!=="1"){last.dataset.rd="1";if(window.__tlReads)window.__tlReads()}
}
new MutationObserver(function(ms){
  ms.forEach(function(m){[].forEach.call(m.addedNodes,function(n){
    if(!n.classList||!n.classList.contains("row"))return;
    if(n.id==="typing"){var k=cur();if(k==="nemu")return;setTimeout(markRead,RD[k]==null?600:RD[k])}
    else if(n.classList.contains("bot")&&!n.dataset.lt0){markRead()}
  })});
}).observe(log,{childList:true});

/* ---- みよみ: 最後の活動時刻(友だちリスト用) ---- */
var TT=jget("tl_t",{});
new MutationObserver(function(){var k=cur();TT[k]=hm();jset("tl_t",TT)}).observe(log,{childList:true});

/* ---- ボンからの連絡(未読) ---- */
var MSG={
 oko:[["おはよう。……べ、別に待ってたわけじゃないけど、ちゃんと起きてるの？"],["ねえ、ちょっと。いま暇？ ……アタシも、ちょっとだけ暇なのよ。"],["まだ起きてるの？ 夜更かしは、ほどほどにしなさいよ。"]],
 niko:[["おはよ〜！ 今日もいい天気になるといいね♪"],["ねえねえ、今なにしてる〜？ わたし、おやつ食べたいな〜！"],["今日もおつかれさま〜！ ゆっくり休んでね♪"]],
 hyoe:[["おはよう……ひょえ、じゃなくて、ボン、いまおきたよ。きょうも いっしょに あそぼうね。"],["ね、ボンね、ふしぎな くもを みつけたの。あとで はなしても いい？"],["きょうも いちにち、おつかれさま。ボン、そばに いるからね。"]],
 mogu:[["おはよ〜。うち、朝ごはんのいい匂いで目ぇ覚めたんよ〜"],["もぐもぐ……あ、返事まっとったんよ。おやつ、半分こしよ〜"],["今日の晩ごはん、なににするか決まった〜？ うち、気になるんよ〜"]],
 nemu:[["……ふあ……おはよ……僕、まだ半分ねてる……"],["……ひるね、しない……？ ……僕、そっちに行きたい……"],["……おやすみ……ふあ……また、あした……"]],
 tere:[["おはようございます。今日も、無理しないで過ごしましょうね。"],["こんにちは。少し、お話ししてもいいですか……？"],["こんばんは。今日は、どんな一日でしたか？"]],
 rain:[["おはよう、我輩だぞ。今日も虹のように、いい一日にするのだ。"],["我輩だ。ちょうど暇をしていたのだ、話し相手になるのだぞ。"],["今日も一日ご苦労だったぞ。ゆっくり休むのだ。"]]
};
function slot(){var h=new Date().getHours();return h>=5&&h<11?0:h>=11&&h<18?1:2}
function unread(){return jget("tl_unread",{})}
function initUnread(){
  var now=Date.now(),last=jget("tl_last",0),u=unread();
  jset("tl_last",now);
  if(last&&now-last<20*60000)return;
  var cands=ORDER.filter(function(k){return k!==cur()&&!u[k]});
  cands.sort(function(){return Math.random()-.5});
  cands.slice(0,2).forEach(function(k){u[k]={t:pk(MSG[k][slot()]),at:hm()}});
  jset("tl_unread",u);
}
function deliver(k){
  var u=unread();if(!u[k]||!window.__bonPush)return;
  var m=u[k];delete u[k];jset("tl_unread",u);
  setTimeout(function(){if(cur()===k){window.__bonPush(k,{t:m.t});refreshList()}},800);
}
var tabs=$("tabs");
if(tabs)tabs.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("[data-k]");if(b)deliver(b.getAttribute("data-k"))});

/* ---- 友だちリスト ---- */
var css=document.createElement("style");css.id="tl2-style";
css.textContent=
"#tlFriends{background:#fff;border-radius:14px;overflow:hidden;margin:10px 0}"+
"#tlFriends h3{margin:0;padding:12px 14px;font-size:17px;border-bottom:1px solid #eee;color:#222}"+
"#tlFriends .fr{display:flex;align-items:center;gap:12px;width:100%;text-align:left;background:#fff;border:none;border-bottom:1px solid #f0f0f0;padding:10px 14px;font:inherit;cursor:pointer;min-height:60px}"+
"#tlFriends .fr:active{background:#f3f3f3}"+
"#tlFriends .fr img{width:46px;height:46px;border-radius:50%;flex:none;background:#eee}"+
"#tlFriends .fr .tx{flex:1;min-width:0}"+
"#tlFriends .fr b{display:block;font-size:15.5px;color:#222}"+
"#tlFriends .fr span.lm{display:block;font-size:13px;color:#777;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}"+
"#tlFriends .fr .rt{display:flex;flex-direction:column;align-items:flex-end;gap:4px;flex:none}"+
"#tlFriends .fr .tm{font-size:11px;color:#999}"+
"#tlFriends .fr .bg{min-width:20px;height:20px;border-radius:10px;background:#06c755;color:#fff;font-size:12px;font-weight:700;display:flex;align-items:center;justify-content:center;padding:0 6px}"+
".sheet.chat.tl-list-on>*:not(#tlFriends){display:none!important}"+
"#tlBack{background:none;border:none;font-size:26px;line-height:1;color:#222;padding:0 6px 2px 0;cursor:pointer;min-width:30px;min-height:36px}"+
/* スタンプ画面 */
"#tlStampBtn{flex:none;width:40px;height:40px;border-radius:50%;border:none;background:#fff;font-size:22px;line-height:1;cursor:pointer;box-shadow:inset 0 0 0 1.5px #d6d6d6}"+
"#tlStamps{background:#fff;border-radius:14px;margin:8px 0;padding:8px}"+
"#tlStamps[hidden]{display:none}"+
"#tlStamps .tabs2{display:flex;gap:6px;overflow-x:auto;padding-bottom:6px}"+
"#tlStamps .tabs2 button{flex:none;width:38px;height:38px;border-radius:50%;border:2px solid transparent;padding:0;background:#eee;overflow:hidden;cursor:pointer}"+
"#tlStamps .tabs2 button.on{border-color:#06c755}"+
"#tlStamps .tabs2 img{width:100%;height:100%;display:block}"+
"#tlStamps .grid{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;max-height:220px;overflow-y:auto}"+
"#tlStamps .grid button{border:none;background:#faf6ee;border-radius:10px;padding:3px;cursor:pointer}"+
"#tlStamps .grid img{width:100%;aspect-ratio:1/1;object-fit:contain;display:block}"+
/* 長押しメニュー */
"#log .bub{-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}"+
"#tlMenu{position:fixed;z-index:2000;background:#2b2b2b;color:#fff;border-radius:999px;padding:6px 8px;display:flex;gap:2px;align-items:center;box-shadow:0 4px 14px rgba(0,0,0,.35)}"+
"#tlMenu button{background:none;border:none;color:#fff;font-size:22px;line-height:1;width:38px;height:38px;border-radius:50%;cursor:pointer}"+
"#tlMenu button.cp{font-size:13px;width:auto;padding:0 12px;border-left:1px solid #555;border-radius:0;margin-left:4px}"+
"#log .bub .rx{position:absolute;bottom:-12px;font-size:15px;line-height:1;background:#fff;border-radius:999px;padding:2px 5px;box-shadow:0 1px 3px rgba(0,0,0,.25)}"+
"#log .bot .bub .rx{right:8px}#log .me .bub .rx{left:8px}"+
"#log .row.hasrx{margin-bottom:10px}";
document.head.appendChild(css);

var chat=log.closest(".chat");
var fr=document.createElement("div");fr.id="tlFriends";fr.hidden=true;
if(chat)chat.insertBefore(fr,chat.firstChild);
function lastOf(k){
  var h=jget("bontalk_hist",{}),a=h&&h[k];
  if(Array.isArray(a)&&a.length){var m=a[a.length-1];return (m.me?"あなた: ":"")+String(m.t||"").replace(/\s+/g," ")}
  return "トークを はじめよう";
}
function refreshList(){
  var u=unread();
  fr.innerHTML="<h3>トーク</h3>";
  ORDER.forEach(function(k){
    var b=document.createElement("button");b.type="button";b.className="fr";b.dataset.k=k;
    var lm=u[k]?u[k].t:lastOf(k),tm=u[k]?u[k].at:(TT[k]||"");
    b.innerHTML='<img src="'+IC[k]+'" alt=""><span class="tx"><b>'+NM[k]+'</b><span class="lm"></span></span><span class="rt"><span class="tm">'+tm+'</span>'+(u[k]?'<span class="bg">1</span>':'')+'</span>';
    b.querySelector(".lm").textContent=lm;
    b.addEventListener("click",function(){
      var tb=tabs&&tabs.querySelector('[data-k="'+k+'"]');
      closeList();if(tb)tb.click();
    });
    fr.appendChild(b);
  });
}
function openList(){refreshList();fr.hidden=false;if(chat)chat.classList.add("tl-list-on");try{fr.scrollIntoView({block:"nearest"})}catch(e){}}
function closeList(){fr.hidden=true;if(chat)chat.classList.remove("tl-list-on")}
function addBack(){
  var h=$("tlHead");if(!h||$("tlBack"))return;
  var b=document.createElement("button");b.id="tlBack";b.type="button";b.setAttribute("aria-label","トーク一覧");b.textContent="‹";
  b.addEventListener("click",openList);h.insertBefore(b,h.firstChild);
}
setInterval(addBack,700);addBack();

/* ---- スタンプ画面 ---- */
var form=$("f"),input=$("t"),stampPanel=null,stampBon=null;
function stampsOf(k){return (window.BM_REACT||[]).filter(function(x){return x.bon===k})}
function buildStamps(){
  stampPanel.innerHTML="";
  var tb=document.createElement("div");tb.className="tabs2";
  ORDER.forEach(function(k){
    var b=document.createElement("button");b.type="button";b.className=k===stampBon?"on":"";b.setAttribute("aria-label",NM[k]);
    b.innerHTML='<img src="'+IC[k]+'" alt="">';
    b.addEventListener("click",function(){stampBon=k;buildStamps()});tb.appendChild(b);
  });
  stampPanel.appendChild(tb);
  var g=document.createElement("div");g.className="grid";
  stampsOf(stampBon).forEach(function(s){
    var b=document.createElement("button");b.type="button";b.setAttribute("aria-label","スタンプ");
    b.innerHTML='<img src="'+s.file+'" alt="" loading="lazy">';
    b.addEventListener("click",function(){sendStamp(s)});g.appendChild(b);
  });
  stampPanel.appendChild(g);
}
function sendStamp(s){
  var k=cur();stampPanel.hidden=true;
  if(!window.__bonPush)return;
  window.__bonPush(k,{me:true,st:s.file});
  var own=stampsOf(k),same=own.filter(function(x){return x.emo===s.emo}),pool=same.length?same:own;
  if(!pool.length)return;
  setTimeout(function(){if(cur()===k)window.__bonPush(k,{st:pk(pool).file})},(BASE[k]||800)+400);
}
if(form&&input){
  var sb=document.createElement("button");sb.type="button";sb.id="tlStampBtn";sb.setAttribute("aria-label","スタンプ");sb.textContent="😊";
  form.insertBefore(sb,input);
  stampPanel=document.createElement("div");stampPanel.id="tlStamps";stampPanel.hidden=true;
  form.parentNode.insertBefore(stampPanel,form);
  sb.addEventListener("click",function(){
    if(stampPanel.hidden){stampBon=cur();buildStamps();stampPanel.hidden=false}else stampPanel.hidden=true;
  });
  form.style.display="flex";
}

/* ---- 長押しメニュー ---- */
var menu=null,pressT=null,sx=0,sy=0;
function closeMenu(){if(menu){menu.remove();menu=null}}
function openMenu(bub,x,y){
  closeMenu();
  menu=document.createElement("div");menu.id="tlMenu";
  ["❤️","👍","😆","😮","😢"].forEach(function(e){
    var b=document.createElement("button");b.type="button";b.textContent=e;
    b.addEventListener("click",function(ev){ev.stopPropagation();var o=bub.querySelector(".rx");if(o)o.remove();var s=document.createElement("span");s.className="rx";s.textContent=e;bub.appendChild(s);bub.parentNode.classList.add("hasrx");closeMenu()});
    menu.appendChild(b);
  });
  var cp=document.createElement("button");cp.type="button";cp.className="cp";cp.textContent="コピー";
  cp.addEventListener("click",function(ev){
    ev.stopPropagation();
    var t=(bub.firstChild&&bub.firstChild.nodeType===3?bub.firstChild.textContent:bub.textContent)||"";
    try{navigator.clipboard.writeText(t)}catch(e){}
    closeMenu();
  });
  menu.appendChild(cp);
  document.body.appendChild(menu);
  var w=menu.offsetWidth,left=Math.max(8,Math.min(innerWidth-w-8,x-w/2));
  menu.style.left=left+"px";menu.style.top=Math.max(8,y-56)+"px";
}
log.addEventListener("pointerdown",function(e){
  var bub=e.target.closest&&e.target.closest(".bub");if(!bub||bub.closest("#typing"))return;
  sx=e.clientX;sy=e.clientY;clearTimeout(pressT);
  pressT=setTimeout(function(){var r=bub.getBoundingClientRect();openMenu(bub,r.left+r.width/2,r.top)},450);
});
["pointerup","pointercancel","pointerleave"].forEach(function(ev){log.addEventListener(ev,function(){clearTimeout(pressT)})});
log.addEventListener("pointermove",function(e){if(Math.abs(e.clientX-sx)>8||Math.abs(e.clientY-sy)>8)clearTimeout(pressT)});
log.addEventListener("contextmenu",function(e){if(e.target.closest&&e.target.closest(".bub"))e.preventDefault()});
document.addEventListener("pointerdown",function(e){if(menu&&!(e.target.closest&&e.target.closest("#tlMenu")))closeMenu()},true);

/* ---- はじまり ---- */
var started=false;
function boot(){
  var app=$("app");if(!app||app.hidden||started)return;started=true;
  initUnread();refreshList();
  var u=unread();
  /* いま開いている相手からの連絡が あれば すぐ とどける */
  if(u[cur()])deliver(cur());
}
var bt=setInterval(function(){boot();if(started)clearInterval(bt)},500);
window.BonTalkLine2={openList:openList,closeList:closeList};
})();
