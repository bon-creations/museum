/* BON HOUSE: ボンたちの生活状態と日々の行動 */
(function(){
"use strict";
var KEY="bm-house-needs-v1";
var IDS=["oko","niko","hyoe","mogu","nemu","tere","niji"];
var N={oko:"おこボン",niko:"にこボン",hyoe:"ひょえボン",mogu:"もぐボン",nemu:"ねむボン",tere:"てれボン",niji:"にじボン"};
var FIELDS=[["hunger","おなか"],["energy","げんき"],["mood","ごきげん"],["clean","きれい"]];
var ACTIONS=[
 {id:"meal",name:"ごはん",desc:"おいしいものを食べて、おなかいっぱい。",delta:{hunger:28,energy:5,mood:5,clean:-2}},
 {id:"rest",name:"ひとやすみ",desc:"ゆっくり休んで、元気を回復。",delta:{hunger:-3,energy:30,mood:5,clean:0}},
 {id:"play",name:"いっしょに遊ぶ",desc:"遊んで、気分すっきり。",delta:{hunger:-5,energy:-9,mood:24,clean:-2}},
 {id:"bath",name:"おふろ",desc:"さっぱりして、気持ちよく。",delta:{hunger:0,energy:-3,mood:6,clean:35}}
];
var state={},panel=null,body=null,lastTick=Date.now();
function fresh(){var o={};FIELDS.forEach(function(f){o[f[0]]=75});return o}
function load(){
 try{var raw=JSON.parse(localStorage.getItem(KEY));if(raw&&typeof raw==="object")state=raw}catch(e){}
 IDS.forEach(function(id){if(!state[id]||typeof state[id]!=="object")state[id]=fresh();FIELDS.forEach(function(f){var v=Number(state[id][f[0]]);state[id][f[0]]=isFinite(v)?Math.max(0,Math.min(100,v)):75})});
 var now=Date.now(),then=Number(state.updated)||now,hrs=Math.min(72,Math.max(0,(now-then)/3600000));
 if(hrs>0)IDS.forEach(function(id){state[id].hunger=Math.max(0,state[id].hunger-Math.floor(hrs*2));state[id].energy=Math.max(0,state[id].energy-Math.floor(hrs*.8));state[id].mood=Math.max(0,state[id].mood-Math.floor(hrs*.7));state[id].clean=Math.max(0,state[id].clean-Math.floor(hrs*.5))});
 state.updated=now;save();
}
function save(){try{localStorage.setItem(KEY,JSON.stringify(state))}catch(e){}}
function el(tag,cls,txt){var n=document.createElement(tag);if(cls)n.className=cls;if(txt!=null)n.textContent=txt;return n}
function clamp(v){return Math.max(0,Math.min(100,v))}
function label(v){return v>=75?"いい調子":v>=45?"ふつう":v>=20?"ちょっと不足":"お手伝いしてね"}
function renderCard(id){
 var card=el("article","bhn-card");card.dataset.bon=id;
 var head=el("div","bhn-card-head");head.appendChild(el("b","bhn-name",N[id]));head.appendChild(el("span","bhn-condition", "いい調子"));card.appendChild(head);
 var meters=el("div","bhn-meters");
 FIELDS.forEach(function(f){
  var line=el("div","bhn-meter"),lab=el("span","bhn-meter-label",f[1]),bar=el("progress","bhn-progress");bar.max=100;bar.value=state[id][f[0]];bar.setAttribute("aria-label",N[id]+"の"+f[1]);var num=el("span","bhn-meter-value",String(state[id][f[0]]));line.appendChild(lab);line.appendChild(bar);line.appendChild(num);meters.appendChild(line)
 });
 card.appendChild(meters);
 var actions=el("div","bhn-actions");
 ACTIONS.forEach(function(a){var b=el("button","bhn-action",a.name);b.type="button";b.title=a.desc;b.addEventListener("click",function(){act(id,a)});actions.appendChild(b)});
 card.appendChild(actions);return card;
}
function updateCard(id){
 if(!body)return;var card=body.querySelector('[data-bon="'+id+'"]');if(!card)return;
 var vals=FIELDS.map(function(f){return state[id][f[0]]}),low=Math.min.apply(Math,vals);
 card.querySelector(".bhn-condition").textContent=label(low);
 card.querySelectorAll(".bhn-meter").forEach(function(line,i){var v=state[id][FIELDS[i][0]];line.querySelector("progress").value=v;line.querySelector(".bhn-meter-value").textContent=String(v)});
}
function act(id,a){
 FIELDS.forEach(function(f){var k=f[0];state[id][k]=clamp(state[id][k]+(a.delta[k]||0))});
 state.updated=Date.now();save();updateCard(id);
 var msg=N[id]+"は "+a.name+"をした。"+a.desc;
 var note=document.getElementById("bhNeedsNote");if(note)note.textContent=msg;
 var log=document.getElementById("hmLog");if(log){var row=el("div","",msg);log.appendChild(row);while(log.children.length>4)log.removeChild(log.firstChild)}
 try{if(window.BonDiary)BonDiary.add(id,a.name+"をした", "ボンたちのおうち")}catch(e){}
 try{if(window.BonExtra&&window.BonExtra.rel&&a.id==="play"){var others=IDS.filter(function(x){return x!==id})[0];if(others)BonExtra.rel(id,others,"いっしょに遊んだ")}}catch(e){}
}
function build(){
 var day=document.getElementById("bhDay");if(!day||document.getElementById("bhNeedsPanel"))return false;
 panel=el("section","bhn-panel");panel.id="bhNeedsPanel";
 var h=el("div","bhn-head");h.appendChild(el("b","bhn-title","ボンたちの生活状態"));h.appendChild(el("span","bhn-caption","行動で 変化するよ"));panel.appendChild(h);
 var intro=el("p","bhn-intro","ごはん・休息・遊び・おふろで、毎日の調子を整えよう。時間がたつと少しずつ変化するよ。");panel.appendChild(intro);
 body=el("div","bhn-grid");IDS.forEach(function(id){body.appendChild(renderCard(id))});panel.appendChild(body);
 var note=el("p","bhn-note","行動の記録は、この端末に保存されるよ。");note.id="bhNeedsNote";panel.appendChild(note);
 day.parentNode.insertBefore(panel,document.getElementById("bhTimeSeason")||day.nextSibling);
 var style=el("style");style.id="bhNeedsStyle";style.textContent=
 ".bhn-panel{margin:8px 0 12px;padding:10px;border:1.7px solid var(--ochre,#B07A3C);border-radius:12px;background:var(--card,#FFF8EA);color:var(--ink,#2E241C)}"+
 ".bhn-head{display:flex;justify-content:space-between;align-items:center;gap:8px}.bhn-title{font-size:14px;color:var(--khaki,#55602A)}.bhn-caption,.bhn-intro,.bhn-note{font-size:11px;color:var(--mute,#5B4C3E)}.bhn-intro{margin:4px 0 8px;line-height:1.5}.bhn-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px}.bhn-card{min-width:0;padding:8px;border:1px solid var(--ochre,#B07A3C);border-radius:10px;background:var(--bg,#F1E4CC)}.bhn-card-head{display:flex;justify-content:space-between;align-items:center;gap:4px;margin-bottom:5px}.bhn-name{font-size:12px}.bhn-condition{font-size:10px;color:var(--mute,#5B4C3E)}.bhn-meter{display:grid;grid-template-columns:44px minmax(0,1fr) 23px;gap:4px;align-items:center;margin:3px 0}.bhn-meter-label,.bhn-meter-value{font-size:10px}.bhn-meter-value{text-align:right;font-variant-numeric:tabular-nums}.bhn-progress{width:100%;height:8px;accent-color:var(--khaki,#55602A)}.bhn-actions{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:4px;margin-top:7px}.bhn-action{min-width:0;min-height:34px;padding:4px 2px;border:1px solid var(--khaki,#55602A);border-radius:7px;background:var(--card,#FFF8EA);color:var(--ink,#2E241C);font:inherit;font-size:10px;line-height:1.2}.bhn-action:active{background:var(--ochre-soft,#EAD9B2)}.bhn-action:focus-visible{outline:3px solid var(--vermilion,#7A2434);outline-offset:2px}.bhn-note{margin:7px 0 0;line-height:1.5;min-height:1.5em}@media(max-width:340px){.bhn-grid{grid-template-columns:1fr}.bhn-action{font-size:12px;min-height:38px}}";
 document.head.appendChild(style);return true;
}
function start(){if(!build())return;load();IDS.forEach(updateCard);window.setInterval(function(){var now=Date.now(),hrs=(now-lastTick)/3600000;lastTick=now;if(hrs<.01)return;IDS.forEach(function(id){state[id].hunger=clamp(state[id].hunger-Math.floor(hrs*2));state[id].energy=clamp(state[id].energy-Math.floor(hrs*.8));state[id].mood=clamp(state[id].mood-Math.floor(hrs*.7));state[id].clean=clamp(state[id].clean-Math.floor(hrs*.5));updateCard(id)});state.updated=now;save()},60000)}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",function(){var n=0,t=setInterval(function(){if(start()||++n>40)clearInterval(t)},500)});else{var n=0,t=setInterval(function(){if(start()||++n>40)clearInterval(t)},500)}
document.addEventListener("visibilitychange",function(){if(!document.hidden){var now=Date.now(),hrs=Math.min(72,(now-lastTick)/3600000);lastTick=now;if(hrs>.01){IDS.forEach(function(id){state[id].hunger=clamp(state[id].hunger-Math.floor(hrs*2));state[id].energy=clamp(state[id].energy-Math.floor(hrs*.8));state[id].mood=clamp(state[id].mood-Math.floor(hrs*.7));state[id].clean=clamp(state[id].clean-Math.floor(hrs*.5));updateCard(id)});state.updated=now;save()}}});
})();