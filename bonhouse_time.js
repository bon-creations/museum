/* BON HOUSE: 時間・季節・お天気のうつろい */
(function(){
"use strict";
var $=function(id){return document.getElementById(id)};
var KEY="bm-house-weather";
var WEATHER=[
 {id:"sun",name:"晴れ",icon:"☀",line:"おひさまが ぽかぽか。窓辺や縁側が きもちよさそう。"},
 {id:"cloud",name:"くもり",icon:"☁",line:"空に雲が ひろがっているよ。おうちで ゆっくり過ごそう。"},
 {id:"rain",name:"雨",icon:"☂",line:"雨音が しとしと。おうちの中で のんびりする日。"},
 {id:"snow",name:"雪",icon:"❄",line:"外は しんしん雪景色。あたたかい飲みものが ほしくなるね。"}
];
var state={weather:"sun",panel:null,clock:null,detail:null,buttons:null,stage:null,lastDay:"",started:false};
function season(d){var m=d.getMonth()+1;return m>=3&&m<=5?"春":m>=6&&m<=8?"夏":m>=9&&m<=11?"秋":"冬"}
function seasonClass(s){return {春:"spring",夏:"summer",秋:"autumn",冬:"winter"}[s]}
function timeBand(h){return h<5?"深夜":h<7?"早朝":h<10?"朝":h<12?"午前":h<14?"昼":h<17?"午後":h<19?"夕方":h<22?"夜":"夜ふけ"}
function phrase(s,t,w){
 var a={春:"花のつぼみが ふくらむ季節。",夏:"日差しの強い季節。水分をとって ひとやすみ。",秋:"風がすずしく、実りが たのしい季節。",冬:"あたたかい部屋が うれしい季節。"};
 var b={深夜:"みんな すやすや。しずかな時間。",早朝:"まだ町が ねむっているころ。",朝:"一日の はじまり。",午前:"そろそろ おうちの仕事の時間。",昼:"おひるごはんの時間。",午後:"午後の のんびりタイム。",夕方:"夕ごはんの したくを はじめよう。",夜:"一日のおわり。みんなで ゆっくり。",夜ふけ:"そろそろ おやすみの時間。"};
 return a[s]+" "+b[t]+" "+w.line;
}
function loadWeather(){try{var x=localStorage.getItem(KEY);if(WEATHER.some(function(w){return w.id===x}))state.weather=x}catch(e){}}
function saveWeather(){try{localStorage.setItem(KEY,state.weather)}catch(e){}}
function el(tag,cls,txt){var n=document.createElement(tag);if(cls)n.className=cls;if(txt!=null)n.textContent=txt;return n}
function build(){
 var day=$("bhDay");if(!day||$("bhTimeSeason"))return;
 var p=el("section","bht-panel");p.id="bhTimeSeason";
 var head=el("div","bht-head");
 var title=el("b","bht-title","きょうの空と時間");
 var clock=el("span","bht-clock","--:--");
 head.appendChild(title);head.appendChild(clock);p.appendChild(head);
 var info=el("p","bht-info","季節と時間を たしかめているよ。");p.appendChild(info);
 var lab=el("p","bht-weather-label","お天気ごっこ");p.appendChild(lab);
 var buttons=el("div","bht-weather");buttons.setAttribute("role","group");buttons.setAttribute("aria-label","お天気を選ぶ");
 WEATHER.forEach(function(w){
  var b=el("button","bht-weather-btn",w.icon+" "+w.name);b.type="button";b.dataset.weather=w.id;b.setAttribute("aria-pressed",w.id===state.weather?"true":"false");
  b.addEventListener("click",function(){state.weather=w.id;saveWeather();update()});buttons.appendChild(b)
 });
 p.appendChild(buttons);
 var small=el("p","bht-note","お天気はここで選べるよ。選んだ設定は この端末に保存されるよ。");p.appendChild(small);
 day.parentNode.insertBefore(p,day.nextSibling);
 state.panel=p;state.clock=clock;state.detail=info;state.buttons=buttons;
 var style=el("style");style.id="bhTimeSeasonStyle";style.textContent=
 ".bht-panel{margin:8px 0 12px;padding:10px 11px;border:1.7px solid var(--ochre,#B07A3C);border-radius:12px;background:var(--card,#FFF8EA);color:var(--ink,#2E241C)}"+
 ".bht-head{display:flex;align-items:center;justify-content:space-between;gap:8px}.bht-title{font-size:14px;color:var(--khaki,#55602A)}.bht-clock{font-size:19px;font-weight:700;font-variant-numeric:tabular-nums;letter-spacing:.04em}.bht-info{margin:4px 0 7px;font-size:12px;line-height:1.6;white-space:pre-line}.bht-weather-label{margin:0 0 5px;font-size:11px;color:var(--mute,#5B4C3E)}.bht-weather{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:5px}.bht-weather-btn{min-height:38px;padding:4px 2px;border:1.4px solid var(--ochre,#B07A3C);border-radius:8px;background:var(--bg,#F1E4CC);color:var(--ink,#2E241C);font:inherit;font-size:12px}.bht-weather-btn[aria-pressed=true]{background:var(--khaki,#55602A);color:white;border-color:var(--khaki,#55602A);font-weight:700}.bht-weather-btn:focus-visible{outline:3px solid var(--vermilion,#7A2434);outline-offset:2px}.bht-note{margin:5px 0 0;font-size:10px;line-height:1.4;color:var(--mute,#5B4C3E)}"+
 "#hmSt.bht-spring{outline-color:#8DAA67}#hmSt.bht-summer{outline-color:#D9B64C}#hmSt.bht-autumn{outline-color:#B97842}#hmSt.bht-winter{outline-color:#9CAFC2}"+
 "@media(max-width:380px){.bht-panel{padding:9px}.bht-weather{gap:3px}.bht-weather-btn{font-size:11px;min-height:40px}}@media(prefers-reduced-motion:reduce){.bht-weather-btn{transition:none}}";
 document.head.appendChild(style);
}
function update(){
 var now=new Date(),s=season(now),t=timeBand(now.getHours()),w=WEATHER.filter(function(x){return x.id===state.weather})[0]||WEATHER[0],stage=$("hmSt");
 if(!state.panel)build();
 if(state.clock)state.clock.textContent=now.toLocaleTimeString("ja-JP",{timeZone:"Asia/Tokyo",hour:"2-digit",minute:"2-digit"});
 if(state.detail)state.detail.textContent=s+"・"+t+"\n"+phrase(s,t,w);
 if(state.buttons)state.buttons.querySelectorAll("button").forEach(function(b){b.setAttribute("aria-pressed",b.dataset.weather===state.weather?"true":"false")});
 if(stage){
  stage.classList.remove("bht-spring","bht-summer","bht-autumn","bht-winter","bht-sun","bht-cloud","bht-rain","bht-snow","bht-morning","bht-day","bht-evening","bht-night");
  stage.classList.add("bht-"+seasonClass(s),"bht-"+state.weather);
  stage.classList.add(now.getHours()<6?"bht-night":now.getHours()<10?"bht-morning":now.getHours()<17?"bht-day":now.getHours()<19?"bht-evening":"bht-night");
  var sf={春:"saturate(1.06)",夏:"saturate(1.13) brightness(1.02)",秋:"saturate(.94) sepia(.08)",冬:"saturate(.82) brightness(1.03)"}[s];var wf={sun:"",cloud:"brightness(.96) saturate(.84)",rain:"brightness(.92) saturate(.78)",snow:"brightness(1.07) saturate(.8)"}[state.weather];var tf=now.getHours()<6?"brightness(.91)":now.getHours()>=19?"brightness(.94)":"";stage.style.filter=[sf,wf,tf].filter(Boolean).join(" ");
  stage.dataset.season=s;stage.dataset.weather=w.name;
 }
}
function start(){
 if(state.started||!$("bhDay"))return;state.started=true;
 loadWeather();build();update();
 window.setInterval(update,30000);
 document.addEventListener("visibilitychange",function(){if(!document.hidden)update()});
 var root=$("bhDay");
 if(root&&window.MutationObserver){var mo=new MutationObserver(function(){if(!$("bhTimeSeason")){build();update()}});mo.observe(root,{childList:true})}
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",start);else start();
var tries=0,wait=setInterval(function(){if($("bhDay")){clearInterval(wait);start()}else if(++tries>40)clearInterval(wait)},500);
})();