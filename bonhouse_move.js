/* bonhouse_move.js: みんなの おへやで、ボンが ときどき 家具の ところへ あるいていく／ボン同士が だっこ・おんぶ。ひょえの おへやの ゲストも いっしょに うごく */
(function(){
"use strict";
var NM={oko:"おこ",niko:"にこ",hyoe:"ひょえ",mogu:"もぐ",nemu:"ねむ",tere:"てれ",niji:"にじ"};
function $(i){return document.getElementById(i)}
function pk(a){return a[Math.floor(Math.random()*a.length)]}
function vis(){return Object.keys(NM).filter(function(i){var b=$("hmb-"+i);return b&&b.style.display!=="none"&&!b.classList.contains("away")})}
function log(t){var l=$("hmLog");if(!l)return;var d=document.createElement("div");d.textContent=t;l.appendChild(d);while(l.children.length>3)l.removeChild(l.firstChild)}
function hop(b){try{var im=b.querySelector("img");im.animate([{transform:"translateY(0)"},{transform:"translateY(-10px)"},{transform:"translateY(0)"},{transform:"translateY(-6px)"},{transform:"translateY(0)"}],{duration:900})}catch(e){}}
function mark(b,m){var bd=b.querySelector(".bd");if(!bd)return function(){};var o=bd.textContent,od=bd.style.display;bd.textContent=m;bd.style.display="";return function(){bd.textContent=o;bd.style.display=od}}
var busy=false;
function glide(b,x,y,ms){b.style.transition="left "+ms+"ms ease-in-out, top "+ms+"ms ease-in-out"}
/* 1) 家具のところへ あるく */
var WALK={tub:"ゆぶねの そばへ",sink:"洗面台の ほうへ",kago:"かごの ほうへ",duck:"あひるさんの ところへ",shoes:"くつの ところへ",umbrella:"かさの ほうへ",rack:"コートかけの まえへ",bag:"リュックの ところへ",engawa:"縁側へ",flower:"花だんの ほうへ",laundry:"せんたくものの したへ",lantern:"とうろうの そばへ",wdesk:"つくえの まえへ",bshelf:"ほんだなの ほうへ",slamp:"ライトの そばへ",zabuton:"ざぶとんの ところへ",sofa:"ソファへ",table:"テーブルの ほうへ",rug:"ラグの うえへ",shelf:"本だなの ほうへ",counter:"ながし台の ほうへ",stove:"コンロの ほうへ",cupboard:"食器だなの ほうへ",basket:"かごの ほうへ"};
function walk(){
  var st=$("hmSt");if(!st||!st.offsetParent||busy)return;
  var ids=vis();if(!ids.length)return;
  var fs=[].slice.call(st.querySelectorAll(".bh-furniture"));if(!fs.length)return;
  var id=pk(ids),b=$("hmb-"+id),f=pk(fs),sr=st.getBoundingClientRect(),fr=f.getBoundingClientRect();
  if(!sr.width)return;
  var tx=Math.max(8,Math.min(92,(fr.left+fr.width/2-sr.left)/sr.width*100)),ty=Math.max(60,Math.min(94,(fr.bottom-sr.top)/sr.height*100+4));
  var ox=b.style.left,oy=b.style.top,back=mark(b,"♪");
  b.style.transition="left 2.6s ease-in-out, top 2.6s ease-in-out";b.style.left=tx+"%";b.style.top=ty+"%";
  var key=(f.className.match(/bh-(\w+)/g)||[]).map(function(x){return x.slice(3)}).filter(function(x){return WALK[x]})[0];
  log("🚶 "+NM[id]+"ボンが "+(WALK[key]||"家具の ほうへ")+" あるいていく");
  setTimeout(function(){hop(b)},2700);
  setTimeout(function(){b.style.left=ox;b.style.top=oy;back();setTimeout(function(){b.style.transition=""},2700)},9000);
}
/* 2) だっこ・おんぶ */
var PAIR={
 "oko|tere":["おこボンが てれボンを ひょいっと だっこ。「か、かるいわね。…しっかり つかまりなさいよ」","てれボンが おこボンの うでの なかで「あ、ありがとう…です」と ちいさく わらった"],
 "niko|hyoe":["にこボンが ひょえボンを ぎゅっと だっこ。「ひょえちゃん、ふわふわ〜！」","ひょえボンは にこボンの かたに ほっぺを のせて「ボン…♡」"],
 "nemu|mogu":["ねむボンが もぐボンに だっこされて、すやすや。「…おにぎりの におい…ふあ」","もぐボンは「おもく ないよ〜」と、ゆっくり あるいている"],
 "niji|oko":["にじボンが おこボンを かたぐるま。「どうだ、高いだろう！」","おこボンが「おろしなさい！ …もうすこし だけ よ」"]
};
function pairLine(a,b){var k=PAIR[a+"|"+b]||PAIR[b+"|"+a];if(k)return k;
 var t=pk(["だっこ","かたぐるま"]);return[NM[a]+"ボンが "+NM[b]+"ボンを "+t+"した。","「どう？ たかい？」「うん、たのしいよ」"]}
var ONBU={oko:"「落とさないから、安心しなさい」",niko:"「ひょえちゃん、いくよ〜！ ぴょんっ♪」",mogu:"「おもく ないよ〜」",nemu:"「……ゆらゆら……ふあ……」",tere:"「ゆっくり、歩きますね」",niji:"「我輩の腕は頼もしいのだぞ」"};
function babyOn(){try{return window.BonBaby&&BonBaby.saved()}catch(e){return false}}
function hug(){
  var st=$("hmSt");if(!st||!st.offsetParent||busy)return;
  var ids=vis();if(ids.length<2)return;
  var a=pk(ids),bb=pk(ids.filter(function(x){return x!==a})),A,B,onbu=null;
  /* だっこは 「ほかの ボン → ひょえボン(ほやほや)」だけ(おんぶは しない) */
  if(babyOn()&&ids.indexOf("hyoe")>=0&&Math.random()<.55){bb="hyoe";a=pk(ids.filter(function(x){return x!=="hyoe"}));onbu=[NM[a]+"ボンが ひょえボン(ほやほや)を だっこ。"+(ONBU[a]||""),"ひょえボン(ほやほや)は うでの なかで「ボン……♡」と ごきげん"]}
  else if(a==="hyoe"&&babyOn()){a=bb;bb="hyoe"}
  A=$("hmb-"+a);B=$("hmb-"+bb);
  var ax=A.style.left,ay=A.style.top,bx=parseFloat(B.style.left)||50,by=parseFloat(B.style.top)||80;
  var ba=mark(A,"💗"),bb2=mark(B,"💗"),L=onbu||pairLine(a,bb);
  busy=true;
  A.style.transition="left 1.6s ease-in-out, top 1.6s ease-in-out";A.style.left=Math.max(8,Math.min(92,bx+(Math.random()<.5?-9:9)))+"%";A.style.top=by+"%";
  log("🤗 "+L[0]);
  setTimeout(function(){hop(A);hop(B);log("🤗 "+L[1])},2200);
  setTimeout(function(){A.style.left=ax;A.style.top=ay;ba();bb2();setTimeout(function(){A.style.transition="";busy=false},1800)},7600);
}
/* 3) ひょえの おへやに ゲストが きたら、いっしょに うごく */
var G=$("ohGuest");
function guestAct(){
  var g=$("ohGuest");if(!g||g.hidden)return;
  var gs=g.getAttribute("src")||"",stage=$("ohStage");if(!stage)return;
  var me=($("ohName")||{}).textContent||"";
  try{g.animate([{transform:"translateX(60px) scale(.9)",opacity:0},{transform:"translateX(-34px) scale(1.04)",opacity:1,offset:.45},{transform:"translateX(-34px) translateY(-8px)",offset:.6},{transform:"translateX(-34px)",offset:.75},{transform:"translateX(-24px)"}],{duration:2600,easing:"ease-in-out",fill:"forwards"})}catch(e){}
  var h=document.createElement("span");h.textContent="💗";h.style.cssText="position:absolute;z-index:5;right:24%;bottom:46%;font-size:22px;pointer-events:none";stage.appendChild(h);
  try{h.animate([{opacity:0,transform:"translateY(0)"},{opacity:1,transform:"translateY(-16px)",offset:.4},{opacity:0,transform:"translateY(-34px)"}],{duration:1800})}catch(e){}
  setTimeout(function(){if(h.parentNode)h.parentNode.removeChild(h)},1900);
  var say=$("ohSay");if(say&&!/だっこ|おんぶ|かたぐるま/.test(say.textContent)&&Math.random()<.5)setTimeout(function(){say.textContent+="\n（"+pk(babyOn()?["そっと だっこして ゆらゆら している","むねに だきあげて あるいてみせている","となりに ぴったり くっついて すわった"]:["そっと てを つないで ゆらゆら している","となりに ぴったり くっついて すわった"])+"）"},1300);
}
if(G){new MutationObserver(function(){if(!G.hidden)guestAct()}).observe(G,{attributes:true,attributeFilter:["hidden","src"]})}
setInterval(function(){if(document.hidden||window.BonHouseAutonomy)return;if(Math.random()<.5)walk()},24000);
setInterval(function(){if(document.hidden||window.BonHouseAutonomy)return;if(Math.random()<.6)hug()},41000);
window.BonHouseMove={walk:walk,hug:hug};
})();
