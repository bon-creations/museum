/* bonbaby_all.js: ひょえボン(ほやほや)の ときは、みんなの おへや・おうち・ゲストでも 赤ちゃんの すがたに。ほかの ボンに かわいがられる ようすも出す */
(function(){
"use strict";
function baby(){try{return window.BonBaby&&BonBaby.saved()}catch(e){return false}}
var BABY_IMG="hyoe_baby_01_basic.png",NORM_IMG="oh_sit_hyoe.webp";
function swap(){
  var on=baby();
  document.querySelectorAll("#hmb-hyoe img,.bh-avatar-face img").forEach(function(im){
    var h=im.closest&&im.closest("#hmb-hyoe,[data-bon=hyoe]");if(!h)return;
    var want=on?BABY_IMG:NORM_IMG,cur=(im.getAttribute("src")||"").split("?")[0];if(/^hyoe_(baby|normal)_\d\d_/.test(cur)&&cur.indexOf(on?"hyoe_baby_":"hyoe_normal_")===0)return;if(im.getAttribute("src")!==want){im.setAttribute("src",want)}
  });
  var g=document.getElementById("ohGuest");
  if(g&&!g.hidden&&/oh_sit_hyoe|hyoe_baby_01/.test(g.getAttribute("src")||"")&&g.getAttribute("src")!==(on?BABY_IMG:NORM_IMG))g.setAttribute("src",on?BABY_IMG:NORM_IMG);
  document.querySelectorAll("#hmb-hyoe .nm").forEach(function(n){n.textContent=on?"ひょえ🍼":"ひょえ"});
}
/* かわいがられる ようす */
var DOTE={
 oko:["おこボンが「ちょっと だけ よ」と いいながら、ひょえボン(ほやほや)の ほっぺを そっと つついた。","おこボンが ひょえボン(ほやほや)の ずれた ぼうしを、ぶつぶつ いいながら なおしてあげた。"],
 niko:["にこボンが ひょえボン(ほやほや)を ぎゅっと だっこして、くるくる ゆらした。","にこボンが「かわいい〜！」と ひょえボン(ほやほや)の ほっぺに すりすりした。"],
 mogu:["もぐボンが ひょえボン(ほやほや)の おくちに、ふうふうした おかゆを ちょこんと はこんであげた。","もぐボンが おにぎりを ちいさく にぎって、ひょえボン(ほやほや)に みせてあげた。"],
 nemu:["ねむボンが ひょえボン(ほやほや)と いっしょに ごろんと よこに なって、うとうと している。","ねむボンが ひょえボン(ほやほや)の おなかを ぽんぽん して、ねんねの リズムを とっている。"],
 tere:["てれボンが ひょえボン(ほやほや)に えほんを そっと よんであげている。","てれボンが ひょえボン(ほやほや)の てを にぎって「だいじょうぶ です」と ささやいた。"],
 niji:["にじボンが ひょえボン(ほやほや)を だっこで ちょっと たかく もちあげて「どうだ、たかいぞ」と ほこらしげ。","にじボンが ひょえボン(ほやほや)の ために、ちいさな にじいろの ふうせんを あげた。"]
};
var last=0;
function pk(a){return a[Math.floor(Math.random()*a.length)]}
function dote(){
  if(!baby()||Date.now()-last<45000)return;
  var st=document.getElementById("hmSt");if(!st||!st.offsetParent)return;
  var hy=document.getElementById("hmb-hyoe");if(!hy)return;
  var ids=Object.keys(DOTE).filter(function(i){var b=document.getElementById("hmb-"+i);return b&&b.style.display!=="none"});
  if(!ids.length)return;last=Date.now();
  var id=pk(ids),b=document.getElementById("hmb-"+id),x=parseFloat(hy.style.left)||50,y=parseFloat(hy.style.top)||80;
  var ox=b.style.left,oy=b.style.top,bd=b.querySelector(".bd"),ob=bd?bd.textContent:"";
  b.style.transition="left 1.4s ease-in-out, top 1.4s ease-in-out";
  b.style.left=Math.max(10,Math.min(90,x+(Math.random()<.5?-12:12)))+"%";b.style.top=y+"%";
  if(bd){bd.textContent="💗";bd.style.display=""}
  var log=document.getElementById("hmLog");
  if(log){var d=document.createElement("div");d.textContent="🍼 "+pk(DOTE[id]);log.appendChild(d);while(log.children.length>3)log.removeChild(log.firstChild)}
  setTimeout(function(){b.style.left=ox;b.style.top=oy;if(bd){bd.textContent=ob;if(!ob)bd.style.display="none"}setTimeout(function(){b.style.transition=""},1500)},7000);
}
setInterval(function(){swap();dote()},1500);
window.BonBabyAll={swap:swap};
document.addEventListener("DOMContentLoaded",swap);
})();
