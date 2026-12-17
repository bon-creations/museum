/* bonroom_life.js v1: 個室ごとの生活モードを保存し、気分に合わせて部屋の雰囲気を整える。 */
(function(){
"use strict";
var S=document.getElementById("ohStage"),R=document.getElementById("ohRoom");
if(!S||!R)return;
var MODES=[
 {id:"usual",name:"いつも",desc:"いつもの自分の部屋。落ち着いた普段の時間。"},
 {id:"relax",name:"くつろぎ",desc:"ひと息ついて、ゆったり過ごす時間。"},
 {id:"play",name:"あそび",desc:"好きなおもちゃや小物で、元気に過ごす時間。"},
 {id:"sleep",name:"おやすみ",desc:"明かりを落として、静かに休む時間。"}
];
var current="",panel=null,desc=null,buttons=null;
function roomId(){var m=/(?:^|\s)rm-([a-z]+)/.exec(S.className||"");return m?m[1]:""}
function key(id){return "bonhouse-room-mode-"+id}
function get(id){try{var v=localStorage.getItem(key(id));return MODES.some(function(x){return x.id===v})?v:"usual"}catch(e){return "usual"}}
function set(id,mode){try{localStorage.setItem(key(id),mode)}catch(e){}apply(id,mode)}
function apply(id,mode){
 S.setAttribute("data-bh-mode",mode);
 S.classList.remove("bh-mode-usual","bh-mode-relax","bh-mode-play","bh-mode-sleep");
 S.classList.add("bh-mode-"+mode);
 if(desc){var m=MODES.filter(function(x){return x.id===mode})[0];desc.textContent=m?m.desc:""}
 if(buttons)buttons.forEach(function(b){var on=b.dataset.mode===mode;b.classList.toggle("on",on);b.setAttribute("aria-pressed",on?"true":"false")});
}
function build(){
 if(panel)return;
 panel=document.createElement("section");panel.className="bhr-life";panel.id="bhRoomLife";
 var h=document.createElement("h3");h.textContent="この部屋での過ごしかた";panel.appendChild(h);
 var p=document.createElement("p");p.className="bhr-life-desc";desc=p;panel.appendChild(p);
 var row=document.createElement("div");row.className="bhr-life-modes";buttons=[];
 MODES.forEach(function(m){var b=document.createElement("button");b.type="button";b.className="bhr-life-mode";b.textContent=m.name;b.dataset.mode=m.id;b.setAttribute("aria-pressed","false");b.addEventListener("click",function(){var id=roomId();if(id)set(id,m.id)});row.appendChild(b);buttons.push(b)});
 panel.appendChild(row);
 var reset=document.createElement("button");reset.type="button";reset.className="bhr-life-reset";reset.textContent="この部屋の設定を初期状態に戻す";reset.addEventListener("click",function(){var id=roomId();if(id){try{localStorage.removeItem(key(id))}catch(e){}apply(id,"usual")}});
 panel.appendChild(reset);
 var say=document.getElementById("ohSay"),parent=say&&say.parentNode;
 if(parent)parent.insertBefore(panel,say.nextSibling);else R.appendChild(panel);
}
function sync(){
 var id=roomId(),personal=/^(oko|niko|hyoe|mogu|nemu|tere|niji)$/.test(id);
 if(!panel)build();
 panel.hidden=!personal;
 if(!personal){current="";return}
 if(current!==id){current=id;apply(id,get(id))}
}
var style=document.createElement("style");style.textContent=
".bhr-life{margin:8px auto 12px;padding:12px;border:2px solid var(--khaki,#55602A);border-radius:14px;background:var(--card,#FFF8EA);color:var(--ink,#2E241C);max-width:760px}.bhr-life[hidden]{display:none!important}.bhr-life h3{font-size:16px;margin:0 0 4px}.bhr-life-desc{font-size:13px;line-height:1.55;margin:0 0 9px;min-height:1.5em}.bhr-life-modes{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px}.bhr-life-mode{min-height:42px;padding:5px 3px;border:1.7px solid var(--khaki,#55602A);border-radius:10px;background:var(--bg,#F1E4CC);color:var(--ink,#2E241C);font:inherit;font-size:13px;cursor:pointer}.bhr-life-mode.on{background:var(--khaki,#55602A);color:#fff;box-shadow:inset 0 0 0 2px rgba(255,255,255,.3)}.bhr-life-reset{display:block;margin:8px 0 0 auto;min-height:36px;padding:4px 10px;border:1px dashed var(--ochre,#B07A3C);border-radius:9px;background:transparent;color:var(--mute,#5B4C3E);font:inherit;font-size:12px;cursor:pointer}.bhr-life button:focus-visible{outline:3px solid var(--vermilion,#7A2434);outline-offset:2px}.ohstage.bh-mode-relax .bhp{filter:saturate(.78) brightness(1.08);transition:filter .5s}.ohstage.bh-mode-play .bhp{filter:saturate(1.2) brightness(1.03);transition:filter .5s}.ohstage.bh-mode-sleep .bhp{filter:saturate(.65) brightness(.72);transition:filter .5s}.ohstage.bh-mode-usual .bhp{filter:none;transition:filter .5s}@media(max-width:420px){.bhr-life{padding:10px}.bhr-life-modes{gap:4px}.bhr-life-mode{font-size:12px;min-height:40px}}@media(prefers-reduced-motion:reduce){.ohstage.bh-mode-relax .bhp,.ohstage.bh-mode-play .bhp,.ohstage.bh-mode-sleep .bhp,.ohstage.bh-mode-usual .bhp{transition:none}}";
document.head.appendChild(style);
var mo=new MutationObserver(sync);mo.observe(S,{attributes:true,attributeFilter:["class"]});
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",sync);else sync();
window.addEventListener("pageshow",sync);
})();