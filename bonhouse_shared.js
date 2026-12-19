/* BON HOUSE: 共用スペースでの暮らしと交流をひろげる */
(function(){
"use strict";
var IDS=["oko","niko","hyoe","mogu","nemu","tere","niji"];
var N={oko:"おこボン",niko:"にこボン",hyoe:"ひょえボン",mogu:"もぐボン",nemu:"ねむボン",tere:"てれボン",niji:"にじボン"};
var LINES={
 oko:["べ、別に いっしょに やりたいわけじゃないけど！","ちゃんと できてるじゃない。","ほら、アタシが 手伝ってあげるわよ。"],
 niko:["わあ、みんなで やると たのしいね〜！","いっしょに できて うれしいな♪","すてきな時間に なりそう！"],
 hyoe:["…いっしょなら、だいじょうぶ。","これ、ボンも やってみたい…","えへへ…たのしいね…"],
 mogu:["おいしそうな におい〜！","できたら いっしょに たべようね〜","おなか すいてきた〜！"],
 nemu:["ふあ…のんびり できるね…","ここ、あったかくて すき…","もうちょっと ここに いよう…"],
 tere:["あの…いっしょに できて、うれしいです…","ふふ…いい時間ですね…","お手伝い、させてください…"],
 niji:["うむ、共同作業は よいものであるな。","ふむ、記録しておく価値があるぞ。","皆で過ごす時間も、暮らしの宝である。"]
};
var SCENES={
 "みんなの居間":[
  ["みんなで お茶会","お茶を いれて、みんなで ひとやすみした","お茶会","🍵",2],
  ["おやつを わけっこ","おやつを ならべて、なかよく わけあった","おやつ","🍪",2],
  ["ゆっくり おしゃべり","ソファの まわりに あつまって おしゃべりした","おしゃべり","♡",2],
  ["おへやを おそうじ","みんなで ほうきと ぞうきんを つかって おそうじした","おそうじ","✦",2]
 ],
 "台所":[
  ["いっしょに お料理","ふたりで 料理の したくを すすめた","お料理","♨",2],
  ["できたてを 味見","できたての お料理を すこしだけ 味見した","味見","♪",2],
  ["おさらを ならべる","食卓に おさらと はしを ならべた","食事の準備","✦",2],
  ["おやつを つくる","おやつを こねこね、まるまる つくった","おやつ作り","♡",2]
 ],
 "おふろ・洗面所":[
  ["おふろの じゅんび","タオルと おふろ道具を そろえた","おふろの準備","♨",2],
  ["タオルを たたむ","ふかふかの タオルを きれいに たたんだ","お手伝い","✦",2],
  ["はみがきタイム","ならんで はみがきを した","はみがき","☺",2],
  ["おふろあがりの 休憩","おふろあがりに のんびり すごした","湯あがり","♡",2]
 ],
 "げんかん":[
  ["おかえりなさい","かえってきた ボンを みんなで むかえた","おむかえ","♥",2],
  ["おでかけの したく","おでかけ道具を そろえて したくした","おでかけ準備","♪",2],
  ["くつを そろえる","げんかんの くつを きれいに ならべた","おかたづけ","✦",2],
  ["おみやげを 見せあう","おでかけの おみやげを 見せあった","おみやげ","♡",2]
 ],
 "にわ・縁側":[
  ["いっしょに 水やり","花だんの お花に みずを あげた","水やり","✿",2],
  ["縁側で ひなたぼっこ","縁側に ならんで ひなたぼっこした","ひなたぼっこ","☀",2],
  ["お花を かんさつ","花だんの お花を じっくり ながめた","花の観察","✿",2],
  ["夕やけを ながめる","そらの いろが かわるのを いっしょに ながめた","夕やけ","♡",2]
 ],
 "書斎・本だな":[
  ["いっしょに 読書","お気に入りの 本を もちよって 読書した","読書会","📖",2],
  ["本だなの 整理","本を 大きさや 題名ごとに ならべなおした","本の整理","✦",2],
  ["ものがたり会議","それぞれ ものがたりの アイデアを 出しあった","創作会議","✎",2],
  ["きょうの記録を つける","きょうの 出来事を ノートに まとめた","記録","✎",2]
 ]
};
var panel=null,roomName="",observer=null,badgeTimers={};
function $(id){return document.getElementById(id)}
function el(tag,cls,txt){var n=document.createElement(tag);if(cls)n.className=cls;if(txt!=null)n.textContent=txt;return n}
function currentRoom(){
 var active=document.querySelector("#bhRooms .bh-room.on");
 if(active){var id=active.dataset.room;var names={living:"みんなの居間",kitchen:"台所",dining:"ダイニング",bath:"おふろ・洗面所",genkan:"げんかん",niwa:"にわ・縁側",shosai:"書斎・本だな"};return names[id]||""}
 var t=$("bhRoomName");return t?t.textContent.trim():"";
}
function present(){
 return IDS.filter(function(id){var b=$("hmb-"+id);return b&&b.style.display!=="none"&&getComputedStyle(b).display!=="none"});
}
function pick(a){return a[Math.floor(Math.random()*a.length)]}
function say(id){return pick(LINES[id]||["いっしょに すごせて うれしいね。"])}
function log(text){
 var n=$("hmLog");if(n){n.appendChild(el("div","",text));while(n.children.length>4)n.removeChild(n.firstChild)}
}
function mark(id,mark){
 var b=$("hmb-"+id),bd=b&&b.querySelector(".bd");if(!bd)return;
 if(badgeTimers[id])clearTimeout(badgeTimers[id]);
 var old=bd.textContent;bd.textContent=mark;bd.style.display="";
 badgeTimers[id]=setTimeout(function(){if(bd.isConnected)bd.textContent=old;delete badgeTimers[id]},6500);
}
function act(scene){
 var people=present();
 if(!people.length){var note=$("bhRoomNote");if(note)note.textContent="まずは「ボンを よぶ」から、いっしょに過ごすボンを よんでみよう。";return}
 var first=pick(people),second=people.length>1?pick(people.filter(function(x){return x!==first})):null;
 var who=second?[first,second]:[first];
 var message=who.map(function(id){return N[id]+"「"+say(id)+"」"}).join("　");
 var line=who.map(function(id){return N[id]}).join("と");
 var text=line+"が "+scene[1]+"。";
 var roomIds={"みんなの居間":"living","台所":"kitchen","おふろ・洗面所":"bath","げんかん":"genkan","にわ・縁側":"niwa","書斎・本だな":"shosai"};
 var central=window.BonHouseAutonomy&&BonHouseAutonomy.socialize&&BonHouseAutonomy.socialize(who,scene[1],roomIds[currentRoom()]||"living");
 var note=$("bhRoomNote");if(note)note.textContent=text+"\n"+message;
 log(text+" "+message);
 who.forEach(function(id,i){
  mark(id,i===0?scene[3]:"♡");
  if(!central){try{if(window.BonDiary)BonDiary.add(id,scene[1],currentRoom())}catch(e){}}
 });
 if(second&&!central){try{if(window.BonExtra&&BonExtra.rel)BonExtra.rel(first,second,"共用スペースで "+scene[2]+"を いっしょにした")}catch(e){}}
}
function render(){
 var name=currentRoom();if(!name||!SCENES[name]){if(panel)panel.hidden=true;return}
 if(!panel)build();
 panel.hidden=false;
 if(name===roomName&&panel.dataset.ready==="1")return;
 roomName=name;panel.dataset.ready="1";
 var heading=panel.querySelector(".bhs-title");heading.textContent="みんなで すごす";
 var desc=panel.querySelector(".bhs-desc");desc.textContent=name+"で できること。ボンたちを よんで、いっしょに やってみよう。";
 var actions=panel.querySelector(".bhs-actions");actions.textContent="";
 SCENES[name].forEach(function(scene){
  var b=el("button","bhs-action");b.type="button";b.textContent=scene[0];b.addEventListener("click",function(){act(scene)});actions.appendChild(b)
 });
}
function build(){
 var calls=$("bhCalls");if(!calls||$("bhSharedLife"))return;
 panel=el("section","bhs-panel");panel.id="bhSharedLife";
 var title=el("h4","bhs-title","みんなで すごす");
 var desc=el("p","bhs-desc","共用スペースでの 生活行動。");
 var actions=el("div","bhs-actions");actions.setAttribute("aria-label","みんなでできること");
 panel.appendChild(title);panel.appendChild(desc);panel.appendChild(actions);
 calls.parentNode.insertBefore(panel,calls.nextSibling);
 var style=el("style");style.textContent=
 ".bhs-panel{margin:10px 0 4px;padding:11px;border:1.8px dashed var(--ochre,#B07A3C);border-radius:12px;background:var(--bg,#F1E4CC)}.bhs-panel[hidden]{display:none!important}.bhs-title{margin:0 0 2px;font-size:15px;color:var(--khaki,#55602A)}.bhs-desc{margin:0 0 8px;font-size:12px;line-height:1.5;color:var(--mute,#5B4C3E)}.bhs-actions{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px}.bhs-action{min-height:44px;padding:6px 8px;border:1.7px solid var(--khaki,#55602A);border-radius:9px;background:var(--card,#FFF8EA);color:var(--ink,#2E241C);font:inherit;font-size:13px;line-height:1.35;cursor:pointer}.bhs-action:active{transform:translateY(1px)}.bhs-action:focus-visible{outline:3px solid var(--vermilion,#7A2434);outline-offset:2px}@media(prefers-reduced-motion:reduce){.bhs-action:active{transform:none}}";
 document.head.appendChild(style);
}
function sync(){if(!$("bhRooms"))return;render()}
function start(){
 if(observer)return;
 var root=$("bhRooms");if(!root)return;
 build();sync();
 observer=new MutationObserver(function(){sync()});
 observer.observe(root,{subtree:true,childList:true,attributes:true,attributeFilter:["class"]});
 var title=$("bhRoomName");if(title)observer.observe(title,{childList:true,characterData:true,subtree:true});
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",start);else start();
var wait=setInterval(function(){if($("bhRooms")){clearInterval(wait);start()}},500);
})();
