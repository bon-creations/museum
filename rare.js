/* ボンのひみつ発見帳：低確率の演出と、この端末だけの発見記録 */
(function(){
if(window.bmRare)return;
var KEY="bm-rare-discoveries";
var LIST=[
{id:"hyoe-writing",name:"ひょえの手書き",desc:"Bonpediaの見出しが、ひょえの幼い手書き文字になる。",mark:"ぼ",chance:0.005,rate:"Bonpedia限定・0.5%"},
{id:"oko-peek",name:"おこのぷんぷん",desc:"おこボンが、画面の端で一瞬だけぷんっとする。",mark:"ぷん",chance:0.001,rate:"0.1%"},
{id:"hyoe-peek",name:"ひょえのひょっこり",desc:"ひょえボンが、そっと顔を出してすぐ隠れる。",mark:"ひょ",chance:0.001,rate:"0.1%"},
{id:"niko-flower",name:"にこのお花",desc:"にこボンの通ったあとに、小さなお花が咲く。",mark:"✿",chance:0.001,rate:"0.1%"},
{id:"mogu-snack",name:"もぐのおやつ",desc:"もぐボンが、おやつを持ってきてくれる。",mark:"もぐ",chance:0.001,rate:"0.1%"},
{id:"nemu-sleep",name:"ねむのおひるね",desc:"ねむボンが、画面の隅ですやすや眠る。",mark:"Z",chance:0.001,rate:"0.1%"},
{id:"tere-shy",name:"てれのかくれんぼ",desc:"てれボンが、恥ずかしそうに隠れる。",mark:"///",chance:0.001,rate:"0.1%"},
{id:"niji-rainbow",name:"にじの虹",desc:"にじボンの小さな虹が、画面を横切る。",mark:"虹",chance:0.001,rate:"0.1%"},
{id:"tiny-footprints",name:"なぞの足あと",desc:"小さな足あとが、画面の隅に残る。",mark:"••",chance:0.001,rate:"0.1%"},
{id:"secret-letter",name:"秘密のお手紙",desc:"ボンからの短い手書きメモが、そっと現れる。",mark:"手紙",chance:0.001,rate:"0.1%"}
];
function load(){try{var v=JSON.parse(localStorage.getItem(KEY)||"{}");return v&&typeof v==="object"?v:{}}catch(e){return{}}}
function save(o){try{localStorage.setItem(KEY,JSON.stringify(o));return true}catch(e){return false}}
function found(id){return !!load()[id]}
function discover(id){var o=load();if(o[id])return false;o[id]=Date.now();save(o);return true}
function isPedia(){var p=(location.pathname.split("/").pop()||"").toLowerCase();return /^(bonpedia|bp_)/.test(p)}
function style(){
if(document.getElementById("bmRareStyle"))return;
var s=document.createElement("style");s.id="bmRareStyle";
s.textContent=".bm-rare-pop{position:fixed;right:14px;bottom:max(18px,env(safe-area-inset-bottom));z-index:2147483000;max-width:min(86vw,270px);padding:10px 14px;border:2px solid #55602A;border-radius:13px;background:#FFF8EA;color:#2E241C;box-shadow:3px 4px 0 rgba(46,36,28,.22);font:700 15px/1.55 'Yomogi','Zen Kurenaido',sans-serif;animation:bmRareIn .35s ease-out}.bm-rare-pop small{display:block;font-size:12px;font-weight:400;color:#5B4C3E}.bm-rare-pop .bm-rm{font-size:26px;line-height:1.1;color:#7A2434}.bm-rare-pop.rain{border-color:#96344A;background:linear-gradient(135deg,#fff8ea,#f8e7e8,#e8edf8)}.bm-rare-pop.note{background:repeating-linear-gradient(0deg,#fff8ea 0 23px,#ead9b2 24px,#fff8ea 25px);border-style:dashed}.bm-rare-pop.sleep{transform:rotate(-3deg)}.bm-rare-title{font-family:'Yomogi','Zen Kurenaido',sans-serif!important;font-size:clamp(30px,8vw,44px)!important;letter-spacing:.04em!important;transform:rotate(-2deg);color:#8f6373!important;text-shadow:1px 1px 0 #f4d8df,2px 2px 0 #d8b6c1}.bm-rare-title:after{content:'（ひょえが かいたよ）';display:block;font:14px 'Yomogi','Zen Kurenaido',sans-serif;color:#8f6373;letter-spacing:0}.bm-rare-mark{display:inline-block;margin-right:7px;font-size:24px;color:#7A2434;transform:rotate(-8deg)}@keyframes bmRareIn{from{opacity:0;transform:translateY(12px) rotate(-2deg)}to{opacity:1;transform:translateY(0) rotate(0)}}@media(prefers-reduced-motion:reduce){.bm-rare-pop{animation:none}}";
document.head.appendChild(s)
}
function announce(item,isNew){
style();
var d=document.createElement("div");d.className="bm-rare-pop"+(item.id==="niji-rainbow"?" rain":item.id==="secret-letter"?" note":item.id==="nemu-sleep"?" sleep":"");
d.setAttribute("role","status");
d.innerHTML='<span class="bm-rm">'+item.mark+'</span> '+item.name+(isNew?'<small>ひみつを発見！ 発見帳に記録したよ。</small>':'<small>また会えたね。</small>');
document.body.appendChild(d);
setTimeout(function(){d.style.transition="opacity .5s";d.style.opacity="0";setTimeout(function(){d.remove()},550)},3800)
}
function run(){
try{
if(localStorage.getItem("bm-nofx")==="1"||localStorage.getItem("bm-still")==="1")return;
var page=(location.pathname.split("/").pop()||"").toLowerCase();
if(page==="rare.html")return;
var pool=LIST.filter(function(x){return x.id!=="hyoe-writing"||isPedia()});
var hits=pool.filter(function(x){return Math.random()<x.chance});
if(!hits.length)return;
var item=hits[Math.floor(Math.random()*hits.length)];
if(item.id==="hyoe-writing"){
var h=document.querySelector("h1");
if(!h||!/ボンペディア|bonpedia/i.test(h.textContent))return;
h.dataset.bmRareOriginal=h.innerHTML;
h.textContent="ぼんぺでぃあ";
h.classList.add("bm-rare-title");
setTimeout(function(){if(h.dataset.bmRareOriginal){h.innerHTML=h.dataset.bmRareOriginal;h.classList.remove("bm-rare-title");delete h.dataset.bmRareOriginal}},5200)
}
var isNew=discover(item.id);
announce(item,isNew)
}catch(e){}
}
window.bmRare={list:LIST,all:load,has:found,count:function(){var o=load(),n=0;LIST.forEach(function(x){if(o[x.id])n++});return n},render:function(root){
if(!root)return;
var o=load();root.textContent="";
LIST.forEach(function(x){
var on=!!o[x.id],card=document.createElement("article");card.className="bm-rare-card"+(on?" found":"");
var mark=document.createElement("div");mark.className="bm-rare-card-mark";mark.textContent=on?x.mark:"？";
var title=document.createElement("b");title.textContent=on?x.name:"？？？";
var desc=document.createElement("p");desc.textContent=on?x.desc:"まだ出会っていない秘密。博物館を歩いて探してみよう。";
var rate=document.createElement("small");rate.textContent=on?"発見済み": "未発見";
card.appendChild(mark);card.appendChild(title);card.appendChild(desc);card.appendChild(rate);root.appendChild(card)
});
}};
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",run,{once:true});else run();
})();