/* bonpuru.js — ボンは おなかが すくと ぷるぷる する(おうちの 演出) */
(function(){try{
var T=0,RE=/おなかが ぐぅ|おなかの (むし|おと)|おなかが すいて|おなか すいた|おなかすいた|ぺこぺこ|はらぺこ|ひもじ|ぷるぷる|ミルクを さがして/;
if(!document.getElementById("bmPuruCss")){var st=document.createElement("style");st.id="bmPuruCss";
 st.textContent="@keyframes ohpuru{0%,100%{translate:0 0}20%{translate:-2px 1px}40%{translate:2px -1px}60%{translate:-1.5px -1px}80%{translate:1.5px 1px}}#ohBon.puru{animation:ohpuru .12s linear infinite}@media(prefers-reduced-motion:reduce){#ohBon.puru{animation:none}}";
 document.head.appendChild(st)}
function puru(ms){var b=document.getElementById("ohBon");if(!b)return;b.classList.add("puru");clearTimeout(T);T=setTimeout(function(){b.classList.remove("puru")},ms||2200)}
window.OHX=window.OHX||{};window.OHX.puru=puru;
function watch(){var s=document.getElementById("ohSay");if(!s||!window.MutationObserver)return false;
 new MutationObserver(function(){if(RE.test(s.textContent||""))puru(2400)}).observe(s,{childList:true,characterData:true,subtree:true});return true}
if(!watch())document.addEventListener("DOMContentLoaded",watch)

/* ふだんの ボンも、ときどき おなかが すいて ぷるぷる する(ごはんの ゲージは ないので、ひとりごとの 演出だけ) */
var H={oko:["（おなかが ぐぅ。ぷるぷる ふるえて）……べ、別に すいてないわよ！ ちがうんだから！","ぐぅ……っ。い、今のは なんでもないわ！ ぷるぷる なんて してないんだから！"],
niko:["（おなかが ぐぅ〜）わぁ、ぷるぷる してきちゃった♪ ポテト たべたいな〜","おなかが すくと ぷるぷる しちゃうんだ〜。ふふ、ボンだもん♪"],
hyoe:["ひょえ……おなかが すいて、ぷるぷる しちゃう……","（おなかが すいて ぷるぷる……）ひょえぇ……ごはん、まだかな……"],
mogu:["おなかが すくと ぷるぷる しちゃうんだよ〜。おにぎり、まだかなぁ〜","（おなかが ぐぅ〜）ぷるぷる ぷるぷる〜。おにぎり、にぎろっかな〜"],
nemu:["（おなかが すいて……ぷるぷる……）ふわぁ……なにか たべたい……","ぷるぷる してる……おなか、すいた……ねむいのに……"],
tere:["あ、あの……おなかが すいて、ぷるぷる してしまって……す、すみません……","（おなかが ぐぅ……ぷるぷる）み、みないで ください……"],
niji:["うむ、おなかが すくと ぷるぷる するのは、ボンの さがだ。我輩も……ぐぅ。","（ぐぅ。ぷるぷる）……いまの音は、聞かなかった ことに してくれ。"]};
function pk(a){return a[Math.floor(Math.random()*a.length)]}
setInterval(function(){try{var O=window.OHX;if(!O||!O.cur||document.hidden)return;var c=O.cur(),s=O.st();
 if(!c||!H[c.id]||s.busy||s.asleep||s.baby)return;
 if(Date.now()-O.ls()<60000||Math.random()>.3)return;
 O.say(pk(H[c.id]))}catch(e){}},120000);
}catch(e){}})();
