/* ボンのひみつ発見帳：ページ読み込みごとに最大1種類を抽選。発見記録と未出現回数は端末内に保存。 */
(function(){
"use strict";
if(window.bmRare)return;
var KEY="bm-rare-discoveries";
var STREAK_KEY="bm-rare-streaks";
var LIST=[
{id:"hyoe-writing",name:"ひょえのクレヨン文字",desc:"ページの見出しが、ひょえの青・水色・紫のクレヨン文字になる。",mark:"ぼ",chance:0.10,rate:"ちょいレア・10%"},
{id:"oko-peek",name:"おこのぷんぷん",desc:"おこボンが、画面の端で一瞬だけぷんっとする。",mark:"ぷん",chance:0.05,rate:"レア・5%"},
{id:"hyoe-peek",name:"ひょえのひょっこり",desc:"ひょえボンが、そっと顔を出してすぐ隠れる。",mark:"ひょ",chance:0.05,rate:"レア・5%"},
{id:"niko-flower",name:"にこのお花",desc:"にこボンの通ったあとに、小さなお花が咲く。",mark:"✿",chance:0.02,rate:"スーパーレア・2%"},
{id:"mogu-snack",name:"もぐのおやつ",desc:"もぐボンが、おやつを持ってきてくれる。",mark:"もぐ",chance:0.02,rate:"スーパーレア・2%"},
{id:"nemu-sleep",name:"ねむのおひるね",desc:"ねむボンが、画面の隅ですやすや眠る。",mark:"Z",chance:0.02,rate:"スーパーレア・2%"},
{id:"tere-shy",name:"てれのかくれんぼ",desc:"てれボンが、恥ずかしそうに隠れる。",mark:"///",chance:0.02,rate:"スーパーレア・2%"},
{id:"niji-rainbow",name:"にじの虹",desc:"にじボンの小さな虹が、画面を横切る。",mark:"虹",chance:0.008,rate:"ウルトラレア・0.8%"},
{id:"tiny-footprints",name:"なぞの足あと",desc:"小さな足あとが、画面の隅に残る。",mark:"••",chance:0.008,rate:"ウルトラレア・0.8%"},
{id:"secret-letter",name:"秘密のお手紙",desc:"ボンからの短い手書きメモが、そっと現れる。",mark:"手紙",chance:0.003,rate:"幻級・0.3%"}
];
function read(key){try{var v=JSON.parse(localStorage.getItem(key)||"{}");return v&&typeof v==="object"&&!Array.isArray(v)?v:{}}catch(e){return{}}}
function write(key,value){try{localStorage.setItem(key,JSON.stringify(value));return true}catch(e){return false}}
function load(){return read(KEY)}
function loadStreaks(){return read(STREAK_KEY)}
function multiplier(n){if(n>=80)return 4;if(n>=50)return 3;if(n>=30)return 2;if(n>=20)return 1.5;if(n>=10)return 1.25;return 1}
function found(id){return !!load()[id]}
function discover(id){var o=load();if(o[id])return false;o[id]=Date.now();write(KEY,o);return true}
function style(){
if(document.getElementById("bmRareStyle"))return;
var link=document.createElement("link");link.rel="stylesheet";link.href="https://fonts.googleapis.com/css2?family=Hachi+Maru+Pop&display=swap";link.id="bmRareFont";document.head.appendChild(link);
var s=document.createElement("style");s.id="bmRareStyle";
s.textContent=".bm-rare-pop{position:fixed;right:14px;bottom:max(18px,env(safe-area-inset-bottom));z-index:2147483000;max-width:min(86vw,290px);padding:10px 14px;border:2px solid #4774bd;border-radius:13px;background:#f5faff;color:#24375c;box-shadow:3px 4px 0 rgba(42,75,130,.2);font:700 15px/1.55 'Yomogi',sans-serif;animation:bmRareIn .35s ease-out}.bm-rare-pop small{display:block;font-size:12px;font-weight:400;color:#526a91}.bm-rare-pop .bm-rm{font-size:26px;line-height:1.1;color:#466bc0}.bm-rare-pop.rain{border-color:#7961ba;background:linear-gradient(135deg,#f5faff,#e8f7ff,#f0eaff)}.bm-rare-pop.note{background:repeating-linear-gradient(0deg,#fff 0 23px,#dbe7ff 24px,#fff 25px);border-style:dashed}.bm-rare-pop.sleep{transform:rotate(-3deg)}.bm-rare-title{font-family:'Hachi Maru Pop','Yomogi',sans-serif!important;font-size:clamp(30px,8vw,44px)!important;line-height:1.35!important;letter-spacing:.02em!important;font-weight:400!important;color:#2874c8!important;-webkit-text-stroke:.45px #5c65b8;text-shadow:1px 1px 0 #b8e8ff,2px 2px 0 #a9b7f1,3px 2px 0 rgba(94,116,190,.32);filter:url(#bmRareCrayon);}.bm-rare-char{display:inline-block;transform:rotate(var(--bm-rot)) translateY(var(--bm-y));}.bm-rare-char:nth-child(3n+1){color:#2874c8}.bm-rare-char:nth-child(3n+2){color:#48a9df}.bm-rare-char:nth-child(3n){color:#7663bd}.bm-rare-title:after{content:'（ひょえが かいたよ）';display:block;font:13px 'Hachi Maru Pop','Yomogi',sans-serif;color:#526fc0;letter-spacing:0;text-shadow:1px 1px 0 #c5eaff}.bm-rare-mark{display:inline-block;margin-right:7px;font-size:24px;color:#466bc0;transform:rotate(-8deg)}.bm-rare-doodle{display:block;width:100%;max-width:190px;height:auto;margin:8px auto 2px;border:2px solid #6d8ed0;border-radius:9px;background:#fff;box-shadow:2px 3px 0 rgba(55,90,160,.18)}@keyframes bmRareIn{from{opacity:0;transform:translateY(12px) rotate(-2deg)}to{opacity:1;transform:translateY(0) rotate(0)}}@media(prefers-reduced-motion:reduce){.bm-rare-pop{animation:none}}";
document.head.appendChild(s);
if(!document.getElementById("bmRareCrayon")){var svg=document.createElementNS("http://www.w3.org/2000/svg","svg");svg.id="bmRareCrayon";svg.setAttribute("aria-hidden","true");svg.setAttribute("width","0");svg.setAttribute("height","0");svg.style.position="absolute";svg.innerHTML='<filter id="bmRareCrayon"><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="2" seed="7" result="noise"/><feDisplacementMap in="SourceGraphic" in2="noise" scale="1.15"/></filter>';document.body.appendChild(svg)}
}
function titleTarget(){return document.querySelector("header .top h1,header h1,main h1,h1")}
function setHyoeCrayon(h,on){
var original=h.dataset.bmRareOriginal;
if(original===undefined){original=h.innerHTML;h.dataset.bmRareOriginal=original;h.dataset.bmRarePlain=h.textContent||"";h.dataset.bmRareAria=h.getAttribute("aria-label")||""}
if(on){
var plain=h.dataset.bmRarePlain||h.textContent||"";
h.textContent="";
Array.from(plain).forEach(function(ch){
var span=document.createElement("span");span.className="bm-rare-char";span.textContent=ch;
span.style.setProperty("--bm-rot",(Math.random()*7-3.5).toFixed(2)+"deg");
span.style.setProperty("--bm-y",(Math.random()*3-1.5).toFixed(1)+"px");
h.appendChild(span)
});
h.classList.add("bm-rare-title");
h.setAttribute("aria-label",plain)
}else{
h.innerHTML=original;
h.classList.remove("bm-rare-title");
if(h.dataset.bmRareAria)h.setAttribute("aria-label",h.dataset.bmRareAria);else h.removeAttribute("aria-label")
}
}
function ensureHyoeToggle(h){
if(!h||document.getElementById("bmHyoeCrayonToggle"))return;
style();
var wrap=document.createElement("div");wrap.id="bmHyoeCrayonControl";wrap.style.cssText="display:flex;justify-content:center;margin:8px auto 12px";
var b=document.createElement("button");b.type="button";b.id="bmHyoeCrayonToggle";b.textContent="ひょえのクレヨン文字にする";
b.setAttribute("aria-pressed","false");
b.style.cssText="min-height:44px;padding:8px 16px;border:2px dashed #557bc5;border-radius:999px;background:#f5faff;color:#315b9d;font:700 14px/1.4 'Yomogi',sans-serif;cursor:pointer";
b.addEventListener("click",function(){
var on=b.getAttribute("aria-pressed")!=="true";
setHyoeCrayon(h,on);try{localStorage.setItem("bm-hyoe-crayon-mode",on?"1":"0")}catch(e){}b.setAttribute("aria-pressed",on?"true":"false");
b.textContent=on?"ふつうの文字に戻す":"ひょえのクレヨン文字にする"
});
wrap.appendChild(b);h.parentNode.insertBefore(wrap,h.nextSibling)
}
function applyHyoeWriting(){
var h=titleTarget();if(!h)return;
style();setHyoeCrayon(h,true);ensureHyoeToggle(h);
try{localStorage.setItem("bm-hyoe-crayon-mode","1")}catch(e){}var b=document.getElementById("bmHyoeCrayonToggle");if(b){b.setAttribute("aria-pressed","true");b.textContent="ふつうの文字に戻す"}
}
function announce(item,isNew){
style();
var d=document.createElement("div");d.className="bm-rare-pop"+(item.id==="niji-rainbow"?" rain":item.id==="secret-letter"?" note":item.id==="nemu-sleep"?" sleep":"");
d.setAttribute("role","status");
var mark=document.createElement("span");mark.className="bm-rm";mark.textContent=item.mark;
var label=document.createElement("span");label.textContent=" "+item.name;
var small=document.createElement("small");
if(item.id==="hyoe-writing"){
small.textContent="ひょえだよ。にじさんのまねっこして、ぼんぺでぃあをかいてみたんだ。";
var portrait=document.createElement("img");portrait.className="bm-rare-doodle";portrait.src="49091B6C-B82E-43E5-86A7-145E4D827210.png?v=20261212-1553";portrait.decoding="async";portrait.loading="eager";portrait.alt="ひょえボンがクレヨンで描いた自画像";
d.appendChild(mark);d.appendChild(label);d.appendChild(portrait);d.appendChild(small);
}else{
small.textContent=isNew?"ひみつを発見！ 発見帳に記録したよ。":"また会えたね。";
d.appendChild(mark);d.appendChild(label);d.appendChild(small);
}
document.body.appendChild(d);
setTimeout(function(){d.style.transition="opacity .5s";d.style.opacity="0";setTimeout(function(){d.remove()},550)},8500)
}
function draw(pool){
var streaks=loadStreaks(),weights=pool.map(function(x){return {item:x,weight:Math.min(1,x.chance*multiplier(Number(streaks[x.id])||0))}});
var total=weights.reduce(function(n,x){return n+x.weight},0),ticket=Math.random(),selected=null;
if(total<1){if(ticket<total){var cursor=ticket;for(var i=0;i<weights.length;i++){cursor-=weights[i].weight;if(cursor<0){selected=weights[i].item;break}}}}
else{var cursor2=ticket*total;for(var j=0;j<weights.length;j++){cursor2-=weights[j].weight;if(cursor2<0){selected=weights[j].item;break}}}
pool.forEach(function(x){streaks[x.id]=selected&&selected.id===x.id?0:(Number(streaks[x.id])||0)+1});
write(STREAK_KEY,streaks);
return selected
}
function run(){
try{
if(localStorage.getItem("bm-nofx")==="1"||localStorage.getItem("bm-still")==="1")return;
var page=(location.pathname.split("/").pop()||"").toLowerCase();
if(page==="rare.html")return;
var item=draw(LIST);
if(item){
if(item.id==="hyoe-writing")applyHyoeWriting();
var isNew=discover(item.id);
announce(item,isNew)
}else if(found("hyoe-writing")){
var h=titleTarget();if(h)ensureHyoeToggle(h)
}
}catch(e){}
}
window.bmRare={list:LIST,all:load,streaks:loadStreaks,has:found,count:function(){var o=load(),n=0;LIST.forEach(function(x){if(o[x.id])n++});return n},render:function(root){
if(!root)return;
var o=load();root.textContent="";
LIST.forEach(function(x){
var on=!!o[x.id],card=document.createElement("article");card.className="bm-rare-card"+(on?" found":"");
var mark=document.createElement("div");mark.className="bm-rare-card-mark";mark.textContent=on?x.mark:"？";
var title=document.createElement("b");title.textContent=on?x.name:"？？？";
var desc=document.createElement("p");desc.textContent=on?x.desc:"まだ出会っていない秘密。博物館やBonpediaを歩いて探してみよう。";
var rate=document.createElement("small");rate.textContent=on?"発見済み":"未発見";
card.appendChild(mark);card.appendChild(title);card.appendChild(desc);card.appendChild(rate);root.appendChild(card)
});
}};
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",run,{once:true});else run();
})();
