/* bonhouse_sim.js v1: BON HOUSEの生活シミュレーション用ホームハブ。既存の記録・部屋・ふれあい機能を壊さず、入口を整理する。 */
(function(){
"use strict";
var IDS=["oko","niko","hyoe","mogu","nemu","tere","niji"];
var NAMES={oko:"おこボン",niko:"にこボン",hyoe:"ひょえボン",mogu:"もぐボン",nemu:"ねむボン",tere:"てれボン",niji:"にじボン"};
var FILES={oko:"IMG_6686.png",niko:"IMG_6687.png",hyoe:"hyoe_normal_01_basic.png",mogu:"IMG_6688.png",nemu:"IMG_6696.png",tere:"IMG_6695.png",niji:"IMG_6698.png"};
var COLORS={oko:"#C84036",niko:"#D9A51E",hyoe:"#4778C8",mogu:"#438B55",nemu:"#8960B8",tere:"#D85E8D",niji:"#85818F"};
var $=function(id){return document.getElementById(id)};
function el(tag,cls,txt){var n=document.createElement(tag);if(cls)n.className=cls;if(txt!=null)n.textContent=txt;return n}
function baby(){try{return !!(window.BonBaby&&BonBaby.saved())}catch(e){return false}}
function away(id){if(id==="hyoe"&&baby())return false;try{return !!(window.BonReno&&BonReno.away&&BonReno.away(id))}catch(e){return false}}
var ROOM_LABELS={living:"居間",kitchen:"台所",dining:"ダイニング",bath:"おふろ",genkan:"げんかん",laundry:"洗濯・洗面所",pantry:"食品庫",niwa:"縁側",shosai:"書斎",oko:"おこ個室",niko:"にこ個室",hyoe:"ひょえ個室",mogu:"もぐ個室",nemu:"ねむ個室",tere:"てれ個室",niji:"にじ個室"};
function residentState(id){try{var s=window.BonHouseAutonomy&&BonHouseAutonomy.getState();return s&&s.residents&&s.residents[id]||null}catch(e){return null}}
function activity(id){
 if(away(id))return "おでかけ中";
 var r=residentState(id);
 if(id==="hyoe"&&baby()){var BA={kitchen:"ミルクを まっている",dining:"だっこで ミルク",bath:"ぽかぽか おふろ",niwa:"おひさまで ごろん",shosai:"だっこで うとうと",genkan:"だっこで おさんぽ"};var h=new Date().getHours();return "🍼 "+((r&&BA[r.room])||(h>=21||h<6?"ざぶとんで ねんね":"ざぶとんで ごろごろ"))}
 if(r){var room=(r.room==="hyoe"&&baby())?"ほやほやひょえの おへや":(ROOM_LABELS[r.room]||"おうち");return room+"・"+(r.activity||"のんびり")}
 try{var m=BonMina.now(id,BonShare.tod4());if(m)return (m.ico?m.ico+" ":"")+m.text}catch(e){}
 return "おうちで のんびり";
}
function condition(id){var r=residentState(id);if(!r)return "";if(id==="hyoe"&&baby()){return Math.min(Number(r.hunger)||0,Number(r.energy)||0)<38?"ミルクの じかん":"ほやほや げんき"}var low=Math.min(Number(r.hunger)||0,Number(r.energy)||0,Number(r.mood)||0,Number(r.clean)||0);return low<25?"お手伝いが必要":low<50?"少しおつかれ":"元気に暮らし中"}
function latest(){
 var all=[];
 if(!window.BonDiary)return all;
 IDS.forEach(function(id){try{BonDiary.list(id,3).forEach(function(x){all.push({id:id,t:x.t,x:x.x})})}catch(e){}});
 all.sort(function(a,b){return b.t-a.t});
 return all.slice(0,5);
}
function openBon(id){
 try{if(window.BonHouseAutonomy&&BonHouseAutonomy.openBon){BonHouseAutonomy.openBon(id);var room=$("ohRoom");if(room)room.scrollIntoView({behavior:"smooth",block:"start"});return}}catch(e){}
 var b=document.querySelector('#bhFaces .bh-face[data-bon="'+id+'"]');
 if(b){b.click();var room=$("ohRoom");if(room)room.scrollIntoView({behavior:"smooth",block:"start"});return}
 var card=document.querySelector('#ohCards [data-id="'+id+'"],#ohCards [data-bon="'+id+'"]');
 if(card){card.click();return}
 var stage=$("hmb-"+id);if(stage)stage.click();
}
function openRoom(id){
 var ok=false;
 try{if(window.BonHouseAutonomy&&BonHouseAutonomy.openRoom)ok=BonHouseAutonomy.openRoom(id)}catch(e){}
 /* 自律生活の状態が読めなくても、部屋のタブを直接おして入れるようにする */
 try{var tab=document.querySelector('#bhRooms [data-room="'+id+'"]');if(tab&&!tab.classList.contains("on"))tab.click()}catch(e){}
 var go=function(){var st=$("hmSt");if(!st)return;var y=st.getBoundingClientRect().top+(window.pageYOffset||0)-90;window.scrollTo({top:Math.max(0,y),behavior:"smooth"})};
 go();setTimeout(go,350);
}
function build(){
 var sel=$("ohSel");
 if(!sel||$("bhLifeHub"))return;
 var hub=el("section","bh-lifehub");hub.id="bhLifeHub";
 var head=el("div","bhl-head");
 var intro=el("div","bhl-intro");
 intro.appendChild(el("p","bhl-kicker","BON HOUSE / DAILY LIFE"));
 intro.appendChild(el("h3","","いまの ボンたち"));
 intro.appendChild(el("p","bhl-desc","七人それぞれの時間が流れている。気になるボンや部屋をのぞいてみよう。"));
 head.appendChild(intro);
 var clock=el("div","bhl-clock");clock.id="bhlClock";head.appendChild(clock);hub.appendChild(head);
 var grid=el("div","bhl-residents");grid.id="bhlResidents";
 IDS.forEach(function(id){
  var b=el("button","bhl-resident");b.type="button";b.dataset.bhlifeBon=id;b.style.setProperty("--bhl-color",COLORS[id]);
  var im=document.createElement("img");im.src=(id==="hyoe"&&baby()?"hyoe_baby_01_basic.png":FILES[id])+"?v=2022";im.alt="";im.loading="lazy";im.width=90;im.height=120;
  var nm=el("b","",NAMES[id]);var st=el("span","bhl-status","おうち");var cond=el("span","bhl-condition","");
  b.appendChild(im);b.appendChild(nm);b.appendChild(st);b.appendChild(cond);
  b.addEventListener("click",function(){openBon(id)});
  grid.appendChild(b);
 });
 hub.appendChild(grid);
 var roomSec=el("div","bhl-rooms-wrap");roomSec.appendChild(el("h4","","おうちの中を歩く"));
 var rooms=el("div","bhl-rooms");
 [["living","居間"],["kitchen","台所"],["dining","ダイニング"],["bath","おふろ"],["laundry","洗濯・洗面所"],["genkan","げんかん"],["pantry","食品庫"],["niwa","にわ・縁側"],["shosai","書斎"]].forEach(function(x){
  var b=el("button","bhl-room",x[1]);b.type="button";b.dataset.bhlifeRoom=x[0];b.addEventListener("click",function(){openRoom(x[0])});rooms.appendChild(b);
 });
 roomSec.appendChild(rooms);hub.appendChild(roomSec);
 var day=el("section","bhl-day");day.appendChild(el("h4","","今日のおうちの出来事"));
 var dayText=el("p","", "きょうの出来事を たしかめているよ。");dayText.id="bhlDayText";day.appendChild(dayText);hub.appendChild(day);
 var diary=el("section","bhl-diary");diary.appendChild(el("h4","","最近の暮らしの記録"));
 var list=el("ul","bhl-diary-list");list.id="bhlDiaryList";diary.appendChild(list);hub.appendChild(diary);
 var tg=el("button","bhl-toggle");tg.type="button";intro.appendChild(tg);
 function setOpen(o){hub.classList.toggle("bh-closed",!o);tg.textContent=o?"▲ たたむ":"▼ ひらく";tg.setAttribute("aria-expanded",o?"true":"false");try{localStorage.setItem("bhLifeHubOpen",o?"1":"0")}catch(e){}}
 var was="0";try{was=localStorage.getItem("bhLifeHubOpen")||"0"}catch(e){}
 tg.addEventListener("click",function(){setOpen(hub.classList.contains("bh-closed"))});setOpen(was==="1");
 sel.parentNode.insertBefore(hub,sel.nextSibling);
 var style=el("style");style.id="bhLifeHubStyle";style.textContent=
 ".bh-lifehub{margin:14px 0 22px;padding:14px;background:var(--card,#FFF8EA);border:2px solid var(--khaki,#55602A);border-radius:18px;box-shadow:3px 3px 0 rgba(46,36,28,.12);color:var(--ink,#2E241C)}"+
 ".bhl-head{display:flex;justify-content:space-between;align-items:flex-start;gap:10px}.bhl-kicker{margin:0;font-size:10px;letter-spacing:.16em;color:var(--khaki);font-weight:700}.bhl-intro h3{margin:2px 0;font-size:22px}.bhl-desc{margin:0;font-size:13px;line-height:1.5}.bhl-clock{flex:none;padding:5px 9px;border:1px solid var(--ochre);border-radius:999px;background:var(--bg);font-size:13px;font-weight:700;font-variant-numeric:tabular-nums}"+
 ".bhl-residents{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:5px;margin:13px 0 16px}.bhl-resident{min-width:0;display:flex;flex-direction:column;align-items:center;gap:3px;padding:6px 2px;border:1.5px solid color-mix(in srgb,var(--bhl-color) 42%,transparent);border-radius:11px;background:color-mix(in srgb,var(--bhl-color) 8%,white);color:var(--ink);font:inherit;cursor:pointer}.bhl-resident img{display:block;width:100%;height:66px;object-fit:contain;object-position:center bottom}.bhl-resident b{font-size:10px;white-space:nowrap}.bhl-status{display:block;width:100%;font-size:9px;line-height:1.25;text-align:center;overflow-wrap:anywhere;color:var(--mute)}"+
 ".bhl-rooms-wrap h4,.bhl-day h4,.bhl-diary h4{margin:10px 0 6px;font-size:15px}.bhl-rooms{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px}.bhl-room{min-height:42px;border:1.5px solid var(--khaki);border-radius:10px;background:var(--ochre-soft);color:var(--ink);font:inherit;font-size:13px;font-weight:700;cursor:pointer}.bhl-room:active,.bhl-resident:active{transform:scale(.97)}"+
 ".bhl-day,.bhl-diary{margin-top:12px;padding:9px 11px;border:1px dashed var(--ochre);border-radius:11px;background:var(--bg)}.bhl-day p{margin:0;font-size:13px;line-height:1.6;white-space:pre-line}.bhl-diary-list{list-style:none;margin:0;padding:0}.bhl-diary-list li{padding:5px 0;border-top:1px dashed rgba(46,36,28,.2);font-size:12px;line-height:1.5}.bhl-diary-list time{display:inline-block;min-width:42px;color:var(--mute);font-variant-numeric:tabular-nums}.bhl-diary-list b{margin-right:5px}"+
 ".bhl-resident:focus-visible,.bhl-room:focus-visible{outline:3px solid var(--vermilion);outline-offset:2px}@media(max-width:420px){.bh-lifehub{padding:10px}.bhl-residents{gap:3px}.bhl-resident{padding:5px 1px}.bhl-resident img{height:54px}.bhl-resident b{font-size:10px}.bhl-status{font-size:10px;line-height:1.3}.bhl-desc{max-width:230px}}@media(prefers-reduced-motion:reduce){.bhl-resident:active,.bhl-room:active{transform:none}}";
 style.textContent+=".bhl-room{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px}.bhl-faces{display:flex;flex-wrap:wrap;gap:2px;min-height:22px;justify-content:center;max-width:100%}.bhl-faces img{width:20px;height:20px}.bhl-faces img{width:22px;height:22px;border-radius:50%;object-fit:cover;object-position:50% 12%;border:1.5px solid var(--bhl-color,#fff);background:#fff}";
 style.textContent+=".bhl-toggle{margin-top:8px;padding:6px 10px;min-height:36px;border:1.5px solid var(--khaki,#55602A);border-radius:999px;background:var(--card,#FFF8EA);color:inherit;font:700 12px sans-serif;cursor:pointer}.bh-lifehub.bh-closed>:not(.bhl-head):not(.bhl-rooms-wrap){display:none!important}.bh-lifehub.bh-closed{margin:10px 0 14px}body:has(.hmv:not([hidden])) #bhAutonomyPanel,.hmb{width:28%!important}#hmSt .hmb img{width:100%!important}body:has(.hmv:not([hidden])) main>.bm-ticket,body:has(.hmv:not([hidden])) main>.bm-ex{display:none!important}";
 document.head.appendChild(style);
 function lift(){var h=document.querySelector("main>header"),n=$("hmNav"),u=$("bhLifeHub");if(!h||!n||!u)return false;if(h.nextElementSibling!==n)h.parentNode.insertBefore(n,h.nextSibling);var ch=[$("ohRoom"),$("ohSel"),$("hmV-care"),$("hmV-today"),$("hmV-oshi")].filter(Boolean),at=n;ch.forEach(function(e){if(at.nextElementSibling!==e)at.parentNode.insertBefore(e,at.nextSibling);at=e});if(at.nextElementSibling!==u)at.parentNode.insertBefore(u,at.nextSibling);return true}
 var lt=0,li=window.setInterval(function(){lift();if(++lt>30)window.clearInterval(li)},300);lift();
 refresh();setTimeout(refresh,1500);setTimeout(refresh,4000);window.setInterval(refresh,15000);document.addEventListener("visibilitychange",function(){if(!document.hidden)refresh()});
}
function refresh(){
 if(!$("bhLifeHub"))return;
 var d=new Date();var clock=$("bhlClock");if(clock)clock.textContent=d.toLocaleTimeString("ja-JP",{hour:"2-digit",minute:"2-digit"});
 IDS.forEach(function(id){var b=document.querySelector('[data-bhlife-bon="'+id+'"]');if(!b)return;var s=b.querySelector(".bhl-status");if(s)s.textContent=activity(id);var q=b.querySelector(".bhl-condition");if(q)q.textContent=condition(id);b.classList.toggle("needs-help",condition(id)==="お手伝いが必要");var im=b.querySelector("img"),src=(id==="hyoe"&&baby()?"hyoe_baby_01_basic.png":FILES[id])+"?v=2022";if(im&&im.getAttribute("src")!==src)im.src=src;b.classList.toggle("is-away",away(id))});
 document.querySelectorAll("[data-bhlife-room]").forEach(function(rb){var k=rb.dataset.bhlifeRoom,fc=rb.querySelector(".bhl-faces");if(!fc){fc=el("span","bhl-faces");rb.appendChild(fc)}var want=IDS.filter(function(id){var r=residentState(id);return r&&r.room===k&&!away(id)});var sig=want.join(",");if(fc.getAttribute("data-sig")===sig)return;fc.setAttribute("data-sig",sig);fc.textContent="";want.forEach(function(id){var im=document.createElement("img");im.src=(id==="hyoe"&&baby()?"hyoe_baby_01_basic.png":FILES[id])+"?v=2022";im.alt=NAMES[id]+"がいる";im.style.setProperty("--bhl-color",COLORS[id]);fc.appendChild(im)})});
 var day=$("bhlDayText"),source=$("bhDay");if(day&&source)day.textContent=source.textContent.trim()||"きょうは いつもの くらし。";
 var ul=$("bhlDiaryList");if(ul){ul.textContent="";var a=latest();if(!a.length){ul.appendChild(el("li","","まだ記録はないよ。ボンたちと過ごすうちに、思い出が増えていくよ。"))}else a.forEach(function(x){var li=el("li");var t=new Date(x.t);var time=el("time","",("0"+t.getHours()).slice(-2)+":"+("0"+t.getMinutes()).slice(-2));var name=el("b","",NAMES[x.id]);li.appendChild(time);li.appendChild(name);li.appendChild(document.createTextNode(x.x));ul.appendChild(li)})}
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",build);else build();
})();