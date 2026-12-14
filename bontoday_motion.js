/* bontoday_motion.js: 今日のボンが、セリフに合わせて ちいさく うごく(ふわふわ + ひとことごとの はんのう) */
(function(){
"use strict";
var RM=false;try{RM=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches}catch(e){}
if(RM)return;
var css=document.createElement("style");css.id="tdm-style";
css.textContent=
"#tdImg{transform-origin:50% 100%;animation:tdm-idle 4.6s ease-in-out infinite;will-change:transform}"+
"#tdImg.tdm-hop{animation:tdm-hop .9s cubic-bezier(.3,.7,.4,1) 1}"+
"#tdImg.tdm-nod{animation:tdm-nod 1s ease-in-out 1}"+
"#tdImg.tdm-tilt{animation:tdm-tilt 1.3s ease-in-out 1}"+
"#tdImg.tdm-sway{animation:tdm-sway 1.8s ease-in-out 1}"+
"#tdImg.tdm-droop{animation:tdm-droop 2s ease-in-out 1}"+
"#tdImg.tdm-shake{animation:tdm-shake .8s ease-in-out 1}"+
"@keyframes tdm-idle{0%,100%{transform:scale(1,1)}50%{transform:scale(1.012,.985)}}"+
"@keyframes tdm-hop{0%{transform:translateY(0) scale(1,1)}20%{transform:translateY(0) scale(1.05,.93)}48%{transform:translateY(-14px) scale(.97,1.05)}75%{transform:translateY(0) scale(1.04,.95)}100%{transform:translateY(0) scale(1,1)}}"+
"@keyframes tdm-nod{0%,100%{transform:rotate(0) translateY(0)}30%{transform:rotate(3deg) translateY(3px) scaleY(.97)}60%{transform:rotate(-1deg) translateY(0)}}"+
"@keyframes tdm-tilt{0%,100%{transform:rotate(0)}35%,70%{transform:rotate(-6deg)}}"+
"@keyframes tdm-sway{0%,100%{transform:translateX(0) rotate(0)}30%{transform:translateX(-4px) rotate(-1.6deg)}70%{transform:translateX(4px) rotate(1.6deg)}}"+
"@keyframes tdm-droop{0%,100%{transform:translateY(0) scaleY(1) rotate(0)}40%,75%{transform:translateY(5px) scaleY(.95) rotate(-3deg)}}"+
"@keyframes tdm-shake{0%,100%{transform:rotate(0)}18%{transform:rotate(-5deg)}38%{transform:rotate(5deg)}58%{transform:rotate(-3deg)}78%{transform:rotate(2deg)}}";
document.head.appendChild(css);
function kind(t){
  if(/ふあ|ねむ|眠|zzz|すや|うとう|おやすみ|ぐう/i.test(t))return"droop";
  if(/べ、別に|べつに|ふんっ|もうっ|ばか|バカ|うるさ|しかたない|仕方ない/.test(t))return"shake";
  if(/ありがとう|よろしく|ごめん|おつかれ|お疲れ|おかえり|いらっしゃい|ようこそ|おはよう|こんにちは|こんばんは/.test(t))return"nod";
  if(/！|!|♪|わーい|やった|えへ|ふふ|たのし|楽し|うれし|嬉し|すき|好き|最高/.test(t))return"hop";
  if(/？|\?/.test(t))return"tilt";
  return"sway";
}
var timer=null,lastTxt="";
function react(){
  var img=document.getElementById("tdImg"),say=document.getElementById("tdSay");if(!img||!say)return;
  var t=say.textContent||"";if(!t||t===lastTxt)return;lastTxt=t;
  var k=kind(t);
  img.classList.remove("tdm-hop","tdm-nod","tdm-tilt","tdm-sway","tdm-droop","tdm-shake");
  void img.offsetWidth;img.classList.add("tdm-"+k);
  clearTimeout(timer);timer=setTimeout(function(){img.classList.remove("tdm-"+k)},2200);
}
function init(){
  var say=document.getElementById("tdSay");if(!say)return;
  new MutationObserver(react).observe(say,{childList:true,characterData:true,subtree:true});
  setTimeout(react,600);
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
window.BonTodayMotion={kind:kind};
})();
