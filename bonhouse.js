/* bonhouse.js v1523: 共同住宅の部屋めぐり・いつでも呼び出し。個別の暮らし記録は既存 BonDiary/BonLives を利用 */
(function(){
"use strict";
var BS=window.BonShare;if(!BS||!BS.R||!window.BonHome)return;
var R=BS.R,ids=R.map(function(x){return x.id}),N={oko:"おこ",niko:"にこ",hyoe:"ひょえ",mogu:"もぐ",nemu:"ねむ",tere:"てれ",niji:"にじ"};
var rooms=[{id:"living",name:"みんなの居間",members:["oko","niko","hyoe","nemu","tere","niji"]},{id:"kitchen",name:"台所",members:["mogu"]},{id:"oko",name:"おこ個室",members:["oko"]},{id:"niko",name:"にこ個室",members:["niko"]},{id:"hyoe",name:"ひょえ個室",members:["hyoe"]},{id:"mogu",name:"もぐ個室",members:["mogu"]},{id:"nemu",name:"ねむ個室",members:["nemu"]},{id:"tere",name:"てれ個室",members:["tere"]},{id:"niji",name:"にじ個室",members:["niji"]}];
var current="living",called=[],members=[],timer=null;
function $(id){return document.getElementById(id)}
function el(tag,cls,txt){var n=document.createElement(tag);if(cls)n.className=cls;if(txt!=null)n.textContent=txt;return n}
function byId(id){return R.filter(function(x){return x.id===id})[0]}
function away(id){var day=BS.tod4()==="day";return (window.BonReno&&BonReno.away&&BonReno.away(id))||(day&&(id==="hyoe"||id==="niji"))}
function room(id){return rooms.filter(function(x){return x.id===id})[0]||rooms[0]}
function label(id){var r=byId(id);return r?r.nm:"ボン"}
function isPresent(id){return members.indexOf(id)>=0}
function drawCalls(){
 var box=$("bhCalls");if(!box)return;box.innerHTML="";
 box.appendChild(el("p","bh-call-cap","ボンを よぶ"));
 R.forEach(function(r){
  var b=el("button","bh-call"+(isPresent(r.id)?" here":""),isPresent(r.id)?"ここに いるよ":N[r.id]+"を よぶ");b.type="button";
  b.setAttribute("aria-label",label(r.id)+(isPresent(r.id)?"は この部屋に いる":"を この部屋に 呼び出す"));
  b.addEventListener("click",function(){
   if(isPresent(r.id))return;called.push(r.id);members.push(r.id);
   try{if(window.BonDiary)BonDiary.add(r.id,room(current).name+"に 呼ばれて やってきた",room(current).name)}catch(e){}
   var log=$("hmLog");if(log){var d=el("div","",label(r.id)+"を "+room(current).name+"に よんだ");log.appendChild(d);while(log.children.length>3)log.removeChild(log.firstChild)}
   layout();
  });box.appendChild(b);
 });
}
function layout(){
 var stage=$("hmSt");if(!stage)return;
 ids.forEach(function(id){var b=$("hmb-"+id);if(!b)return;b.style.display=isPresent(id)?"block":"none";b.classList.toggle("away",away(id)&&called.indexOf(id)<0)});
 var pos=[[22,64],[50,62],[78,64],[18,91],[39,91],[61,91],[82,91]];
 members.forEach(function(id,i){var p=pos[i]||[50,90],b=$("hmb-"+id);if(!b)return;b.style.width="18%";b.style.left=p[0]+"%";b.style.top=p[1]+"%"});
 stage.classList.remove("house-kitchen","house-bedroom","house-living");
 stage.classList.add(current==="kitchen"?"house-kitchen":current==="living"?"house-living":"house-bedroom");
 var t=$("bhRoomName");if(t)t.textContent=room(current).name;
 var note=$("bhRoomNote");if(note){
  if(!members.length)note.textContent="いまは だれも いないみたい。ボンを よんでみよう。";
  else if(current==="kitchen")note.textContent=members.indexOf("mogu")>=0?"もぐボンが 台所に 立っているよ。":"台所は ひとやすみ中。";
  else if(current==="living")note.textContent="居間では みんなが のんびり すごしているよ。";
  else note.textContent="この部屋の ボンは、いま 何をしているかな？";
 }
 drawCalls();
}
function choose(id){
 current=id;called=[];var base=room(id).members.slice();
 if(id==="living"){
  if(away("hyoe"))base=base.filter(function(x){return x!=="hyoe"});
  if(away("niji"))base=base.filter(function(x){return x!=="niji"});
  if(Math.random()<.35)base.push("mogu");
 }else if(id==="kitchen"){
  base=Math.random()<.88?["mogu"]:[];
  if(Math.random()<.28)base.push("niko");
 }else if(ids.indexOf(id)>=0)base=away(id)?[]:[id];
 members=base.filter(function(x,i,a){return a.indexOf(x)===i});
 try{localStorage.setItem("bm-house-room",current)}catch(e){}
 layout();
}
function enhance(){
 var box=$("hmBox"),stage=$("hmSt");if(!box||!stage||$("bhRooms"))return;
 var panel=el("section","bh-house"),head=el("div","bh-head");
 head.appendChild(el("h3","","ボンハウス"));head.appendChild(el("p","","ひとつ屋根の下で、7人が それぞれの時間を すごしているよ。"));panel.appendChild(head);
 var title=el("h4","bh-room-name","みんなの居間");title.id="bhRoomName";panel.appendChild(title);
 var tabs=el("div","bh-rooms");tabs.id="bhRooms";tabs.setAttribute("role","group");tabs.setAttribute("aria-label","部屋を えらぶ");
 rooms.forEach(function(r){var text=r.id==="living"?"居間":r.id==="kitchen"?"台所":N[r.id]+"の部屋",b=el("button","bh-room",text);b.type="button";b.dataset.room=r.id;
  b.addEventListener("click",function(){choose(r.id);tabs.querySelectorAll("button").forEach(function(x){var on=x===b;x.classList.toggle("on",on);x.setAttribute("aria-pressed",on?"true":"false")})});
  b.setAttribute("aria-pressed",r.id==="living"?"true":"false");if(r.id==="living")b.classList.add("on");tabs.appendChild(b)});
 panel.appendChild(tabs);
 var note=el("p","bh-room-note","");note.id="bhRoomNote";panel.appendChild(note);
 var calls=el("div","bh-calls");calls.id="bhCalls";panel.appendChild(calls);box.appendChild(panel);
 var style=el("style");style.textContent='.bh-house{margin:12px 0 4px;padding:12px;border:2.5px solid var(--ink,#2E241C);border-radius:15px;background:var(--card,#FFF8EA);box-shadow:3px 3px 0 rgba(46,36,28,.14)}.bh-head h3{margin:0;font-size:20px}.bh-head p,.bh-room-note{margin:3px 0 8px;font-size:13px;line-height:1.6}.bh-room-name{margin:8px 0 6px;font-size:18px}.bh-rooms{display:flex;gap:6px;overflow-x:auto;padding:3px 2px 9px;scrollbar-width:thin}.bh-room{flex:none;min-height:40px;padding:4px 12px;border:2px solid var(--ink);border-radius:999px;background:var(--ochre-soft);font:inherit;font-size:13px;color:var(--ink)}.bh-room.on{background:var(--khaki);color:#fff}.bh-calls{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px}.bh-call{min-height:40px;padding:4px;border:1.8px solid var(--ink);border-radius:9px;background:#fff;font:inherit;font-size:12px;color:var(--ink)}.bh-call.here{background:var(--ochre-soft);opacity:.75}.hmst.house-kitchen{background:linear-gradient(#FFF0D5 0 55%,#C99A5D 55%)}.hmst.house-bedroom{background:linear-gradient(#E8E1F2 0 55%,#B69C80 55%)}.hmst.house-living{background:linear-gradient(#FFF3D6 0 56%,#E4C493 56%)}@media(max-width:380px){.bh-calls{grid-template-columns:repeat(2,minmax(0,1fr))}}';
 document.head.appendChild(style);
 var saved="living";try{saved=localStorage.getItem("bm-house-room")||"living"}catch(e){}
 choose(rooms.some(function(x){return x.id===saved})?saved:"living");
 tabs.querySelectorAll("button").forEach(function(b){var on=b.dataset.room===current;b.classList.toggle("on",on);b.setAttribute("aria-pressed",on?"true":"false")});
}
var original=BonHome.init;
BonHome.init=function(o){var result=original.call(BonHome,o);enhance();if(timer)clearInterval(timer);timer=setInterval(function(){if(!document.hidden&&$("ohSel")&&!$("ohSel").hidden)layout()},12000);return result};
document.addEventListener("visibilitychange",function(){if(!document.hidden&&$("ohSel")&&!$("ohSel").hidden)layout()});
})();