/* bonbaby_cry.js: おうち(house.html)の ふにゃふにゃ ふやし・さびしいと なく・ミルク。bonbaby.js の あとに よみこむ */
(function(){var B=window.BonBaby;if(!B||!B.step||B.cryOn)return;B.cryOn=1;
function pk(a){return a[Math.floor(Math.random()*a.length)]}
var FUNYA=[["basic","（ぼーっと そらを みて）　ふにゃ……"],["basic","（ぽーっと ひかりを みつめて）　ふにゃふにゃ"],["happy","（こちらを みて にこっ）　ふにゃ〜♡"],["happy","（ごろんと ころがって、にこにこ）　ふにゃふにゃ♪"],["excited","（きゃっきゃ ぴょん）　ふにゃ！　ふにゃ、ふにゃ！"],["excited","（ちいさな てを ぐーぱー ぐーぱー）　ふにゃ、ふにゃ"],["relaxed","（ほっと して すりすり）　ふにゃぁ……"],["relaxed","（もうふを ぎゅっと だいて、ほっと した）　ふにゃぁ……"],["sleepy","（うとうと……あくびを ひとつ）　ふにゃ〜……"],["munching","（ゆびを ちゅぱちゅぱ）　ふにゃ♡"],["puzzled","（きょとん。くびを かしげた）　ふにゃ？"],["puzzled","（てんじょうを きょろきょろ みあげて）　ふにゃ？　ふにゃふにゃ〜？"],["shy","（えへへ、と もじもじ）　ふにゃ……"],["shy","（ほっぺを じぶんの てで ぷにぷに）　ふにゃふにゃ……"],["wink","（こちらを みて ウインク）　ふにゃ♪"],["surprised","（とつぜん くしゃみ。びくっと した）　くしゅん！　ふにゃ？"],["surprised","（おおきな おとに はっと した）　ふにゃ！？"],["dizzy","（くるくる まわって、ふらふら）　ふにゃ〜……めが まわった"],["panicked","（あわあわ じたばた。てを ぱたぱた）　ふにゃふにゃ〜！"],["hyoe_face","（ごろんと ひっくり かえって、ぽかん）　ふにゃ……？"],["hyoe_face","（おしりから ころんだ。ぽかん……）　ふにゃ……"]];
B.fcnt={};B.FACE_RULES.unshift(["basic",/ぼーっと|ぽーっと/]);
var fc0=B.face;B.face=function(txt,kind){var f=fc0.call(B,txt,kind);
 if(f&&["happy","excited","relaxed","basic"].indexOf(f)>=0&&Math.random()<.4){var pool=["wink","shy","basic","relaxed","happy"],m=1e9,c=[];pool.forEach(function(p){var n=B.fcnt[p]||0;if(n<m){m=n;c=[p]}else if(n===m)c.push(p)});f=pk(c)}
 if(f)B.fcnt[f]=(B.fcnt[f]||0)+1;return f};
function pickFunya(){var m=1e9,c=[];FUNYA.forEach(function(x){var n=B.fcnt[x[0]]||0;if(n<m){m=n;c=[x]}else if(n===m)c.push(x)});return pk(c)[1]}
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
 if(now-B.tF>18000&&Math.random()<.45){B.tF=now;env.say2(pickFunya(),pk(["sway","squish","lean","hop"]),1200);return""}
 return step0.call(B,env)};
var lr=B.lineR,ln=B.line;
document.addEventListener("click",function(e){var b=e.target&&e.target.closest&&e.target.closest(".ohfd");if(b){B.lastFood=b.getAttribute("data-f")||"";setTimeout(function(){B.lastFood=""},2500)}},true);
B.lineR=function(a){if(a==="feed"&&B.lastFood==="milk"){B.lastFood="";return pk(MILK)}return lr.call(B,a)};
B.line=function(a,k){if(a==="feed"&&B.lastFood==="milk"){B.lastFood="";return pk(MILK)}return ln.call(B,a,k)};
/* ほかの 6にんの おへやでは、さびしいと ぐすん（ふにゃふにゃは ひょえだけ） */
var CR={oko:["……だれも いないの……？（ぐすん）","べ、別に さびしくなんか……（なみだ）"],niko:["ひとり、さびしいよぉ……（ぐすん）","だれか きてよぉ……"],mogu:["さびしいよ〜（ぐすん）","ひとりだと、おなかも こころも ぺたんこだよ〜……"],nemu:["ひとり……ねむれない……（ぐすん）","だれか……となりに……"],tere:["あ、あの……だれか……（ぐすん）","ひとりは……さびしい、です……"],niji:["む……我輩も、ひとりは さびしいのである……（ぐすん）","だれか おらぬか……"]};
var oT=Date.now(),oId="",oC=0;
document.addEventListener("click",function(){oT=Date.now()},true);document.addEventListener("touchstart",function(){oT=Date.now()},true);
setInterval(function(){var X=window.OHX;if(!X||document.hidden)return;var c=X.cur();if(!c){oId="";return}
 if(c.id!==oId){oId=c.id;oT=Date.now()}
 if(c.id==="hyoe")return;var s=X.st();if(s.busy||s.asleep||s.baby)return;try{if(window.BonReno&&BonReno.away(c.id))return}catch(e){}
 var now=Date.now();
 if(now-oT>80000&&now-oC>35000&&CR[c.id]){oC=now;X.say(pk(CR[c.id]));X.fx(["💧"],3,18);return}
},5000);
})();
