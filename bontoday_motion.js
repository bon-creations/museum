/* bontoday_motion.js: 今日のボンの性格に合わせた、やさしい待機モーションと台詞リアクション */
(function(){
"use strict";
var RM=false;
try{RM=!!(window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches)}catch(e){}
if(RM)return;

var css=document.getElementById("tdm-style");
if(!css){css=document.createElement("style");css.id="tdm-style";document.head.appendChild(css)}
css.textContent=[
"#today #tdImg{display:block;transform-origin:50% 92%;animation:tdm-idle 5.8s ease-in-out infinite;will-change:transform}",
"#today #tdImg.tdm-bon-oko{animation-name:tdm-idle-oko}",
"#today #tdImg.tdm-bon-niko{animation-name:tdm-idle-niko}",
"#today #tdImg.tdm-bon-hyoe{animation-name:tdm-idle-hyoe}",
"#today #tdImg.tdm-bon-hyoe-baby{animation-name:tdm-idle-hyoe-baby}",
"#today #tdImg.tdm-bon-mogu{animation-name:tdm-idle-mogu}",
"#today #tdImg.tdm-bon-nemu{animation-name:tdm-idle-nemu}",
"#today #tdImg.tdm-bon-tere{animation-name:tdm-idle-tere}",
"#today #tdImg.tdm-bon-niji{animation-name:tdm-idle-niji}",
"#today #tdImg.tdm-hop{animation:tdm-hop .88s cubic-bezier(.25,.72,.3,1) 1}",
"#today #tdImg.tdm-nod{animation:tdm-nod 1.05s ease-in-out 1}",
"#today #tdImg.tdm-tilt{animation:tdm-tilt 1.25s ease-in-out 1}",
"#today #tdImg.tdm-sway{animation:tdm-sway 1.7s ease-in-out 1}",
"#today #tdImg.tdm-droop{animation:tdm-droop 2.1s ease-in-out 1}",
"#today #tdImg.tdm-shake{animation:tdm-shake .78s ease-in-out 1}",
"#today #tdImg.tdm-shy{animation:tdm-shy 1.35s ease-in-out 1}",
"#today #tdImg.tdm-bon-hyoe.tdm-hop{animation-name:tdm-hop-tiny}",
"#today #tdImg.tdm-bon-hyoe-baby.tdm-hop{animation-name:tdm-hop-baby}",
"#today #tdImg.tdm-bon-hyoe-baby.tdm-nod{animation-name:tdm-nod-baby}",
"#today #tdImg.tdm-bon-hyoe-baby.tdm-tilt{animation-name:tdm-tilt-baby}",
"#today #tdImg.tdm-bon-hyoe-baby.tdm-sway{animation-name:tdm-sway-baby}",
"#today #tdImg.tdm-bon-hyoe-baby.tdm-droop{animation-name:tdm-droop-baby}",
"#today #tdImg.tdm-bon-mogu.tdm-hop{animation-name:tdm-hop-soft}",
"#today #tdImg.tdm-bon-niji.tdm-hop{animation-name:tdm-niji-affirm}",
"#today #tdImg.tdm-bon-tere.tdm-hop{animation-name:tdm-tere-shy}",
"#today .tdportraits{isolation:isolate}",
"#today .tdportraits.tdm-sparkle:after{content:'✧';position:absolute;z-index:3;top:18px;right:20px;color:#B18A40;font-size:24px;line-height:1;text-shadow:0 1px 4px rgba(255,255,255,.8);pointer-events:none;animation:tdm-sparkle 1.05s ease-out 1}",
"#today #tdSay.tdm-bubble-pop{animation:tdm-bubble .32s ease-out 1}",
"@keyframes tdm-idle{0%,100%{transform:translateY(0) rotate(0)}50%{transform:translateY(-2px) rotate(.45deg)}}",
"@keyframes tdm-idle-oko{0%,100%{transform:translateY(0) rotate(-.3deg)}50%{transform:translateY(-1px) rotate(.9deg)}}",
"@keyframes tdm-idle-niko{0%,100%{transform:translateY(0) scale(1)}25%{transform:translateY(-1px) scale(1.006,1)}50%{transform:translateY(-3px) scale(.998,1.008)}75%{transform:translateY(-1px) scale(1.004,.998)}}",
"@keyframes tdm-idle-hyoe{0%,100%{transform:translateY(0) rotate(0)}35%{transform:translateY(-1px) rotate(-.8deg)}70%{transform:translateY(0) rotate(.6deg)}}",
"@keyframes tdm-idle-hyoe-baby{0%,100%{transform:translateY(0) rotate(0) scale(1)}32%{transform:translateY(-1px) rotate(-.6deg) scale(1.006,1)}68%{transform:translateY(0) rotate(.6deg) scale(1,1.006)}}",
"@keyframes tdm-hop-baby{0%,100%{transform:translateY(0) scale(1)}28%{transform:translateY(0) scale(1.025,.985)}54%{transform:translateY(-5px) scale(.995,1.018)}78%{transform:translateY(0) scale(1.012,.992)}}",
"@keyframes tdm-nod-baby{0%,100%{transform:rotate(0) translateY(0)}34%{transform:rotate(1.8deg) translateY(1px)}68%{transform:rotate(-.5deg) translateY(0)}}",
"@keyframes tdm-tilt-baby{0%,100%{transform:rotate(0)}38%{transform:rotate(-3deg)}72%{transform:rotate(1.5deg)}}",
"@keyframes tdm-sway-baby{0%,100%{transform:translateX(0) rotate(0)}32%{transform:translateX(-1.5px) rotate(-.6deg)}68%{transform:translateX(1.5px) rotate(.6deg)}}",
"@keyframes tdm-droop-baby{0%,100%{transform:translateY(0) scale(1)}45%,78%{transform:translateY(2px) scale(.99,.985) rotate(-1deg)}}",
"@keyframes tdm-idle-mogu{0%,100%{transform:translateY(0) rotate(0)}35%{transform:translateY(-1px) rotate(-.55deg)}70%{transform:translateY(-1px) rotate(.55deg)}}",
"@keyframes tdm-idle-nemu{0%,100%{transform:translateY(1px) scaleY(.998)}50%{transform:translateY(-2px) scaleY(1.004)}}",
"@keyframes tdm-idle-tere{0%,100%{transform:translateY(0) rotate(.2deg)}40%{transform:translateY(-1px) rotate(-.7deg)}75%{transform:translateY(0) rotate(.4deg)}}",
"@keyframes tdm-idle-niji{0%,100%{transform:translateY(0) rotate(0)}50%{transform:translateY(-2px) rotate(.25deg)}}",
"@keyframes tdm-hop{0%{transform:translateY(0) scale(1)}22%{transform:translateY(0) scale(1.045,.94)}52%{transform:translateY(-12px) scale(.98,1.045)}78%{transform:translateY(0) scale(1.025,.97)}100%{transform:translateY(0) scale(1)}}",
"@keyframes tdm-hop-tiny{0%,100%{transform:translateY(0) rotate(0)}35%{transform:translateY(-5px) rotate(-1deg)}70%{transform:translateY(0) rotate(1deg)}}",
"@keyframes tdm-hop-soft{0%,100%{transform:translateY(0) scale(1)}35%{transform:translateY(-5px) scale(1.015,.99)}70%{transform:translateY(0) scale(.995,1.008)}}",
"@keyframes tdm-niji-affirm{0%,100%{transform:translateY(0) rotate(0)}35%{transform:translateY(-3px) rotate(-.5deg)}70%{transform:translateY(0) rotate(.3deg)}}",
"@keyframes tdm-tere-shy{0%,100%{transform:rotate(0) translateY(0)}35%{transform:rotate(-2deg) translateY(-2px)}70%{transform:rotate(1deg) translateY(0)}}",
"@keyframes tdm-nod{0%,100%{transform:rotate(0) translateY(0)}30%{transform:rotate(2.6deg) translateY(2px) scaleY(.99)}62%{transform:rotate(-.8deg) translateY(0)}}",
"@keyframes tdm-tilt{0%,100%{transform:rotate(0)}34%{transform:rotate(-5deg)}68%{transform:rotate(2deg)}}",
"@keyframes tdm-sway{0%,100%{transform:translateX(0) rotate(0)}30%{transform:translateX(-3px) rotate(-1deg)}70%{transform:translateX(3px) rotate(1deg)}}",
"@keyframes tdm-droop{0%,100%{transform:translateY(0) scaleY(1) rotate(0)}42%,76%{transform:translateY(4px) scaleY(.975) rotate(-2deg)}}",
"@keyframes tdm-shake{0%,100%{transform:rotate(0)}18%{transform:rotate(-3.8deg)}38%{transform:rotate(3.8deg)}58%{transform:rotate(-2.5deg)}78%{transform:rotate(1.6deg)}}",
"@keyframes tdm-shy{0%,100%{transform:rotate(0) translateY(0)}28%{transform:rotate(-2.5deg) translateY(-1px)}55%{transform:rotate(1.5deg) translateY(0)}78%{transform:rotate(-.8deg)}}",
"@keyframes tdm-sparkle{0%{opacity:0;transform:scale(.4) rotate(-25deg)}32%{opacity:1;transform:scale(1.15) rotate(10deg)}100%{opacity:0;transform:scale(.8) rotate(35deg)}}",
"@keyframes tdm-bubble{0%{transform:translateY(3px);opacity:.75}100%{transform:translateY(0);opacity:1}}",
"@media(prefers-reduced-motion:reduce){#today #tdImg,#today #tdImg[class*='tdm-'],#today .tdportraits.tdm-sparkle:after,#today #tdSay.tdm-bubble-pop{animation:none!important;transition:none!important}}"
].join("");

var NAMES={"おこボン":"oko","にこボン":"niko","ひょえボン":"hyoe","もぐボン":"mogu","ねむボン":"nemu","てれボン":"tere","にじボン":"niji"};
var REACTIONS=["tdm-hop","tdm-nod","tdm-tilt","tdm-sway","tdm-droop","tdm-shake","tdm-shy"];
var timer=null,sparkTimer=null,bubbleTimer=null,lastText="",lastName="";

function characterKey(){
 var el=document.getElementById("tdName");
 return el?NAMES[(el.textContent||"").trim()]||"niji":"niji";
}
function classify(text,key){
 if(/ふあ|ねむ|眠|zzz|すや|うとう|おやすみ|ぐう|まぶた/.test(text))return"droop";
 if(/べ、別に|べつに|ふんっ|もうっ|ばか|バカ|うるさ|しかたない|仕方ない|許せない|怒って/.test(text))return"shake";
 if(key==="tere"&&/恥ずか|はずか|照れ|緊張|見ないで|みないで|顔があつ/.test(text))return"shy";
 if(/ありがとう|よろしく|ごめん|おつかれ|お疲れ|おかえり|いらっしゃい|ようこそ|おはよう|こんにちは|こんばんは/.test(text))return"nod";
 if(/？|\?|どんな|なにかな|なんだろう|どうして/.test(text))return"tilt";
 if(/！|!|♪|わーい|やった|えへ|ふふ|たのし|楽し|うれし|嬉し|すき|好き|最高|わっは/.test(text))return"hop";
 if(key==="hyoe"&&/あわわ|どきどき/.test(text))return"tilt";
 return"sway";
}
function syncCharacter(img,key){
 var cls="tdm-bon-"+key;
 img.classList.remove("tdm-bon-hyoe-baby");
 if(key==="hyoe"){try{if(localStorage.getItem("bm-hbaby")==="1")img.classList.add("tdm-bon-hyoe-baby")}catch(e){}}
 Object.keys(NAMES).forEach(function(name){
  var k=NAMES[name],c="tdm-bon-"+k;
  if(c!==cls)img.classList.remove(c);
 });
 img.classList.add(cls);
}
function clearReaction(img,bubble,portrait){
 REACTIONS.forEach(function(c){img.classList.remove(c)});
 if(bubble)bubble.classList.remove("tdm-bubble-pop");
 if(portrait)portrait.classList.remove("tdm-sparkle");
 clearTimeout(timer);clearTimeout(sparkTimer);clearTimeout(bubbleTimer);
}
function react(){
 var img=document.getElementById("tdImg");
 var say=document.getElementById("tdSay");
 var name=document.getElementById("tdName");
 if(!img||!say)return;
 var text=(say.textContent||"").trim();
 var key=characterKey(),nm=name?(name.textContent||"").trim():"";
 if(key!==lastName){syncCharacter(img,key);lastName=key}
 if(!text||text===lastText)return;
 lastText=text;
 var bubble=say,portrait=img.parentNode;
 clearReaction(img,bubble,portrait);
 var reaction=classify(text,key);
 void img.offsetWidth;
 img.classList.add("tdm-"+reaction);
 if(reaction==="hop"||reaction==="shy"){
  if(portrait){portrait.classList.add("tdm-sparkle");sparkTimer=setTimeout(function(){portrait.classList.remove("tdm-sparkle")},1250)}
 }
 bubble.classList.add("tdm-bubble-pop");
 timer=setTimeout(function(){img.classList.remove("tdm-"+reaction)},2300);
 bubbleTimer=setTimeout(function(){bubble.classList.remove("tdm-bubble-pop")},450);
}
function refreshStage(){
 var img=document.getElementById("tdImg");if(!img)return;
 var key=characterKey();syncCharacter(img,key);lastName=key;lastText="";react();
}
window.addEventListener("td:hyoe-mode-change",refreshStage);
function init(){
 var say=document.getElementById("tdSay"),name=document.getElementById("tdName");
 if(!say)return;
 var observer=new MutationObserver(react);
 observer.observe(say,{childList:true,characterData:true,subtree:true});
 if(name)observer.observe(name,{childList:true,characterData:true,subtree:true});
 react();
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);
else init();
window.BonTodayMotion={kind:classify,refresh:refreshStage};
})();