/* bonbaby_cry.js: おうち(house.html)の ふにゃふにゃ ふやし・さびしいと なく・ミルク。bonbaby.js の あとに よみこむ */
(function(){var B=window.BonBaby;if(!B||!B.step||B.cryOn)return;B.cryOn=1;
function pk(a){return a[Math.floor(Math.random()*a.length)]}
var FUNYA=["（ちいさな てを ぐーぱー）　ふにゃ、ふにゃ","（あくびの あとに）　ふにゃ〜……","（ごろんと ころがって）　ふにゃふにゃ♪","（じぶんの あしを つかまえた）　ふにゃ！　ふにゃ、ふにゃ","（もうふを ぎゅっと だいて）　ふにゃぁ……","（こちらを みて にこっ）　ふにゃ〜♡","（ほっぺを ぷにぷに させて）　ふにゃふにゃ……","（おくちを もにょもにょ）　ふにゃ、ふにゃ、ふにゃ","（てんじょうを みあげて）　ふにゃ？　ふにゃふにゃ〜","（ぷにを そっと さわって）　ふにゃ♪"];
var CRY_L=["（きょろきょろ。だれも いなくて、めに なみだが たまった）　ふにゃ……ふにゃぁ……","（ぐすん……と はなを すすって）　ふにゃ……ふにゃぁぁ……","（ぷるぷる ふるえて、なみだが ぽろっ）　ふにゃぁ……ボン……","（ちいさな てを のばして、べそを かいた）　ふにゃ……ふにゃ……"];
var CRY_H=["（おなかを ぽんぽん。なみだが ぽろぽろ）　ふにゃぁ……ミルク……","（ぐすん、ぐすん。ミルクを さがして きょろきょろ）　ふにゃ、ふにゃぁ……","（おなかが すいて、べそを かいた）　ふにゃぁぁ……ボン……"];
var CRY_R=["（ひくっ、ひくっ。……ふにゃ……と わらった）　ボン……♡","（めを ぱちぱち。ほっと して、ちからが ぬけた）　ふにゃ……","（なきやんで、すりすり……）　ふにゃ〜♡"];
var MILK=["（ほにゅうびんを りょうてで かかえて）　ちゅぱちゅぱ……ふにゃ〜♡","（ミルクを ごくごく。ほっぺが ふくらんだ）　ふにゃ……ボン♡","（ミルクの あとに ちいさな げっぷ）　けぷっ。……ふにゃ♡","（のみおわって、うとうと）　ふにゃ……ありがと……"];
B.crying=false;B.tCry=0;B.tF=0;B.lastFood="";
var step0=B.step;
B.step=function(env){var now=Date.now();
 if(now-env.lastSay()<5500)return step0.call(B,env);
 var lone=now-B.t>150000,hungry=now-B.hungryAt>270000;
 if(lone||hungry){if(now-B.tCry>28000){B.tCry=now;B.crying=true;env.say2(pk(hungry&&Math.random()<.6?CRY_H:CRY_L),"slow",1500);return""}}
 else if(B.crying){B.crying=false;env.say2(pk(CRY_R),"lean",1300);return""}
 if(now-B.tF>18000&&Math.random()<.45){B.tF=now;env.say2(pk(FUNYA),pk(["sway","squish","lean","hop"]),1200);return""}
 return step0.call(B,env)};
var lr=B.lineR,ln=B.line;
document.addEventListener("click",function(e){var b=e.target&&e.target.closest&&e.target.closest(".ohfd");if(b){B.lastFood=b.getAttribute("data-f")||"";setTimeout(function(){B.lastFood=""},2500)}},true);
B.lineR=function(a){if(a==="feed"&&B.lastFood==="milk"){B.lastFood="";return pk(MILK)}return lr.call(B,a)};
B.line=function(a,k){if(a==="feed"&&B.lastFood==="milk"){B.lastFood="";return pk(MILK)}return ln.call(B,a,k)};
/* ほかの 6にんの おへやでも ふにゃふにゃ、さびしいと なく */
var FU={oko:["ふにゃ……べ、別に ねむいわけじゃ ないわよ……","（ふにゃ、って へんな こえが でた）……聞かなかったことに しなさいよ！"],niko:["ふにゃふにゃ〜♪ なんか ほっぺが ゆるんじゃう！","ふにゃ〜……ひなたぼっこ、きもちいい〜！"],mogu:["ふにゃ〜……おなかが ふにゃふにゃ〜","ふにゃふにゃ〜♪ ごはん、まだかな〜"],nemu:["ふにゃ……ふあ……","ふにゃふにゃ……ふあ……ぽかぽか……"],tere:["ふ、ふにゃ……あ、あの、いまのは……","ふにゃ……ほっぺが、ゆるんで しまいました……"],niji:["ふにゃ……む？ 今のは 我輩ではないのだ！ ……たぶん","ふにゃふにゃ……我輩の ほっぺも たまには ゆるむのである"]};
var CR={oko:["……ふにゃ……だれも いないの……？（ぐすん）","べ、別に さびしくなんか……ふにゃぁ……（なみだ）"],niko:["ふにゃぁ……ひとり、さびしいよぉ……（ぐすん）","だれか きてよぉ……ふにゃぁぁ……"],mogu:["ふにゃぁ……さびしいよ〜（ぐすん）","ひとりだと、おなかも こころも ふにゃふにゃだよ〜……"],nemu:["ふにゃぁ……ひとり……ねむれない……（ぐすん）","だれか……となりに……ふにゃぁ……"],tere:["あ、あの……ふにゃ……だれか……（ぐすん）","ひとりは……さびしい、です……ふにゃぁ……"],niji:["む……ふにゃ……我輩も、ひとりは さびしいのである……（ぐすん）","だれか おらぬか……ふにゃぁ……"]};
var oT=Date.now(),oId="",oC=0,oF=0;
document.addEventListener("click",function(){oT=Date.now()},true);document.addEventListener("touchstart",function(){oT=Date.now()},true);
setInterval(function(){var X=window.OHX;if(!X||document.hidden)return;var c=X.cur();if(!c){oId="";return}
 if(c.id!==oId){oId=c.id;oT=Date.now()}
 if(c.id==="hyoe")return;var s=X.st();if(s.busy||s.asleep||s.baby)return;try{if(window.BonReno&&BonReno.away(c.id))return}catch(e){}
 var now=Date.now();
 if(now-oT>80000&&now-oC>35000&&CR[c.id]){oC=now;X.say(pk(CR[c.id]));X.fx(["💧"],3,18);return}
 if(now-oT<80000&&now-oF>25000&&FU[c.id]&&Math.random()<.35){oF=now;X.say(pk(FU[c.id]))}
},5000);
})();
