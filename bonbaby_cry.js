/* bonbaby_cry.js: おうちの赤ちゃん反応。『ふにゃ』は空腹時だけ。 */
(function(){var B=window.BonBaby;if(!B||!B.step||B.cryOn)return;B.cryOn=1;
function pk(a){return a[Math.floor(Math.random()*a.length)]}
var BABY_TALK=[["basic","（ぼーっと そらを みて）　ボン……"],["happy","（こちらを みて にこっ）　ボン〜♡"],["excited","（きゃっきゃ と わらって）　ボン！"],["relaxed","（毛布を ぎゅっと だいて、ほっと した）　ボン……"],["sleepy","（うとうと……あくびを ひとつ）　……ボン……"],["puzzled","（きょとん。くびを かしげた）　ボン？"],["shy","（ほわっと もじもじ）　ボン……"],["surprised","（おおきな おとに はっと した）　ボン！？"],["surprised","（とつぜんの おとに びくっ！ と ふるえた）　ひょえ！？"],
["happy","（じぶんの てを じーっと みて、ひらひら させている）　ボン〜"],["happy","（あしを ばたばた。うれしくて とまらない）　ボン！ボン！"],["excited","（ころん、と ころがりそうに なって、ぷるぷる）　ボン〜！"],["basic","（こぶしを ぎゅっと にぎって、おくちを もぐもぐ）　ボン……"],["puzzled","（じぶんの あしを つかんで、ふしぎそうに みつめた）　ボン？"],["sleepy","（めを こしこし。ねむたそうに ぱちぱち）　ボン……"],["shy","（かおを りょうてで かくして、いない いない……）　ボン……"],["happy","（いない いない ばあっ！ と かおを だした）　ボン〜♡"],["relaxed","（ほっぺを ぷくーっと ふくらませて ごきげん）　ボン♪"],["excited","（ちいさな こぶしを ぶんぶん ふりまわした）　ボン！"],["basic","（あたまを ふらふら。くびが すわらなくて ゆらゆら）　ボン……"],["surprised","（しゃっくり ひくっ！ と なって びっくり）　ひょえ！？"],["happy","（ぽてん、と おしりで ころんだ。それでも にこにこ）　ボン〜"],["relaxed","（おくるみの はしを ぎゅっと にぎって うとうと）　ボン……"],["sleepy","（おおきな あくび。くちが まんまる）　ボン……"],["puzzled","（そとの こえに みみを すまして、きょろきょろ）　ボン？"],["shy","（すこし はなれた ところから ちらっと こっちを のぞいた）　ボン……"],["excited","（てを ぱちぱち！ じぶんで たたいて よろこんだ）　ボン〜♪"],["basic","（くうを つかもうと、てを にぎにぎ している）　ボン……"],["happy","（ほっぺを ちょんと さわられて、くすぐったそうに わらった ような かお）　ボン〜♡"],["happy","（ごろーん と うつぶせに なって、がんばって かおを あげた）　ボン〜！"],["happy","（おもちゃの がらがらを ふって、じぶんで びっくり）　ボン！？"],["excited","（ハイハイ しようと おしりを ふりふり）　ボン！ボン！"],["relaxed","（ちいさな てで ぬいぐるみの みみを にぎにぎ）　ボン♪"],["sleepy","（すう、すう……。ちいさな いきの おと）　……ボン……"],["sleepy","（ねぼけて ぱちっと めを あけ、また とじた）　……ボン……"],["happy","（ころころ、ごろん！ と ころがれて どやぁ）　ボン〜！"],["puzzled","（じぶんの かげを みて、くびを こてん）　ボン？"],["shy","（はじめての ひとに かたまって、じーっと みている）　ボン……"],["basic","（くちを もごもご。なにか しゃべりたそう）　ボン……"],["happy","（だっこされて、ほっぺを すりすり）　ボン♡"],["excited","（つかまり立ちに ちょうせん！ ぷるぷる ふるえながら）　ボン〜！"],["basic","（よだれが つー……。きづかず ぼんやり）　ボン……"],["surprised","（くしゃみ！ はくしゅん！ と して びっくり）　ひょえ！？"],["relaxed","（おひさまに あたって、ぽかぽか うっとり）　ボン〜"],["shy","（おくるみに かおを うずめて、ほわっと）　ボン……"],["happy","（だれかの こえに にこっ。てを ぱたぱた）　ボン〜♡"],["puzzled","（おとの なる おもちゃを つついて、ふしぎそう）　ボン？"],["excited","（あしを ぴーん！ と のばして のびのび）　ボン！"],["happy","（てを のばして、ゆびに ちょん と さわった）　ボン〜♡"],["shy","（めが あうと、ぱっと かおを そらした）　ボン……"],["excited","（おなかの うえの てを ぱたぱた させて）　ボンボン♪"],["relaxed","（ふうっ と ちいさな ためいき）　ボン……"],["puzzled","（じぶんの こえに びっくりして きょろきょろ）　ボン？"],["basic","（くちを ぱくぱく。あくびか ことばか わからない）　ボン……"],["happy","（あかるい ところに むけて ぱちぱち まばたき）　ボン〜"],["sleepy","（ゆらゆら…まぶたが ゆっくり とじていく）　……ボン……"],["surprised","（そっと さわられて ぴくっ！ となった）　ボン！？"],["happy","（ほっぺを ちょんと されて、ぱちくり）　ボン〜♡"],["basic","（まどの ひかりを じーっと みている）　ボン……"],["happy","（ひかりの なかで ほこりを おいかけて てを のばした）　ボン〜！"],["puzzled","（じぶんの おなかの おとに きょとん）　ボン？"],["sleepy","（まぶたが とろ〜ん。くびが こくんと おちた）　……ボン……"],["shy","（おくるみから めだけ だして きょろきょろ）　ボン……"],["happy","（にじさんの こえが すると、ぱっと ふりむいた）　ボン〜♡"],["excited","（てあしを ぜんぶ ぱたぱた！ ぜんしんで よろこんだ）　ボンボン！"],["relaxed","（ぬくぬくの ふとんで、ほっぺを すりすり）　ボン〜"],["basic","（ふしぎな おとに みみを ぴくっと させた）　ボン……？"],["surprised","（かぜで カーテンが ゆれて、はっと みあげた）　ボン！？"],["happy","（じぶんで ごろんと できて、ぱちぱち まばたき）　ボン〜♪"],["shy","（だれかの あしおとに、そっと おくるみへ かくれた）　ボン……"]];
B.fcnt={};B.FACE_RULES.unshift(["basic",/ぼーっと|ぽーっと/]);
var fc0=B.face;B.face=function(txt,kind){var f=fc0.call(B,txt,kind);
 if(f&&["happy","excited","relaxed","basic"].indexOf(f)>=0&&Math.random()<.4){var pool=["wink","shy","basic","relaxed","happy"],m=1e9,c=[];pool.forEach(function(p){var n=B.fcnt[p]||0;if(n<m){m=n;c=[p]}else if(n===m)c.push(p)});f=pk(c)}
 if(f)B.fcnt[f]=(B.fcnt[f]||0)+1;return f};
function pickBabyTalk(){var m=1e9,c=[];BABY_TALK.forEach(function(x){var n=B.fcnt[x[0]]||0;if(n<m){m=n;c=[x]}else if(n===m)c.push(x)});return pk(c)[1]}
var CRY_L=["（きょろきょろ。だれも いなくて、めに なみだが たまった）　しょボン……","（ぐすん……と はなを すすって）　しょボン……","（ぷるぷる ふるえて、なみだが ぽろっ）　しょボン……","（ちいさな てを のばして、べそを かいた）　しょボン……"];
var CRY_H=["（おなかを ぽんぽん。なみだが ぽろぽろ）　ふにゃぁ……ふにゃ……","（ぐすん、ぐすん。ミルクを さがして きょろきょろ）　ふにゃ、ふにゃぁ……","（おなかが すいて、べそを かいた）　ふにゃぁぁ……ボン……","（おなかが すいて ぷるぷる ふるえて）　ふにゃぁ……ふにゃ……","（おなかの おとが ぐぅ〜。じぶんで ふしぎそう）　ふにゃ……","（ちいさな こぶしを ぎゅっと にぎって）　ふにゃぁ！ ふにゃぁ！","（おくちを ぱくぱく。ミルクの においを さがして）　ふにゃ、ふにゃ……","（めに なみだを いっぱい ためて）　ふにゃぁぁん……","（あしを ばたばた。おなかが すいて がまん できない）　ふにゃ！ ふにゃ！","（おくちを ぱくっ。でも ミルクじゃ なくて）　ふにゃぁ……","（こちらを みあげて、うるうる）　ふにゃ……ふにゃぁ……","（はなを すんすん。ほにゅうびんを さがして）　ふにゃ、ふにゃ……"];
var CRY_R=["（ひくっ、ひくっ。……ほっと して、にこっ）　ボン……♡","（めを ぱちぱち。ほっと して、ちからが ぬけた）　ボン……","（なきやんで、すりすり……）　ボン〜♡"];
var MILK=["（ほにゅうびんを りょうてで かかえて）　ボーン♡","（ミルクを ごくごく。ほっぺが ふくらんだ）　ボーン！","（ミルクの あとに ちいさな げっぷ）　ボン！","（のみおわって、うとうと）　……ボン……"];
B.crying=false;B.tCry=0;B.tF=0;B.lastFood="";
var step0=B.step;
B.step=function(env){var now=Date.now();
 if(now-env.lastSay()<5500)return step0.call(B,env);
 var lone=now-B.t>30000,hungry=now-B.hungryAt>150000;
 /* 一度 泣き出したら、すぐには 泣き止まない。おなかが すいて いる ときは ミルクが ひつよう。さびしくて 泣いた ときは 3かい やさしく して あげる まで ぐずぐず */
 if(!B.crying&&(lone||hungry)){B.crying=true;B.calm=0;B.cause=hungry?"h":"l";B.tCry=0}
 if(B.crying){if(hungry)B.cause="h";
  if((B.cause==="l"&&B.calm>=3)||(B.cause==="h"&&!hungry)){B.crying=false;B.calm=0;env.say2(pk(CRY_R),"lean",1300);return""}
  if(now-B.tCry>28000){B.tCry=now;env.say2(pk(B.cause==="h"?CRY_H:CRY_L),"slow",1500);return""}
  return""}
 if(now-B.tF>12000&&Math.random()<.55){B.tF=now;env.say2(pickBabyTalk(),pk(["sway","squish","lean","hop"]),1200);return""}
 return step0.call(B,env)};
var lr=B.lineR,ln=B.line;
document.addEventListener("click",function(e){var b=e.target&&e.target.closest&&e.target.closest(".ohfd");if(b){B.lastFood=b.getAttribute("data-f")||"";setTimeout(function(){B.lastFood=""},2500)}},true);
B.lineR=function(a){if(a==="feed"&&B.lastFood==="milk"){B.lastFood="";return pk(MILK)}return lr.call(B,a)};
B.line=function(a,k){if(a==="feed"&&B.lastFood==="milk"){B.lastFood="";return pk(MILK)}return ln.call(B,a,k)};
/* ほかの 6にんの おへやでは、さびしいと ぐすん（ふにゃふにゃは ひょえだけ） */
var CR={oko:["しょボン…… だれも いないの……？（ぐすん）","べ、別に さびしくなんか……（なみだ）"],niko:["しょボン……ひとり、さびしいよぉ……（ぐすん）","だれか きてよぉ……"],mogu:["しょボン……さびしいよ〜（ぐすん）","ひとりだと、おなかも こころも ぺたんこだよ〜……"],nemu:["しょボン……ひとり……ねむれない……（ぐすん）","だれか……となりに……"],tere:["しょボン……あ、あの……だれか……（ぐすん）","ひとりは……さびしい、です……"],niji:["しょボン……む……我輩も、ひとりは さびしいのである……（ぐすん）","だれか おらぬか……"]};
var oT=Date.now(),oId="",oC=0;
document.addEventListener("click",function(){oT=Date.now()},true);document.addEventListener("touchstart",function(){oT=Date.now()},true);
setInterval(function(){var X=window.OHX;if(!X||document.hidden)return;var c=X.cur();if(!c){oId="";return}
 if(c.id!==oId){oId=c.id;oT=Date.now()}
 if(c.id==="hyoe")return;var s=X.st();if(s.busy||s.asleep||s.baby)return;try{if(window.BonReno&&BonReno.away(c.id))return}catch(e){}
 var now=Date.now();
 if(now-oT>80000&&now-oC>35000&&CR[c.id]){oC=now;X.say(pk(CR[c.id]));X.fx(["💧"],3,18);return}
},5000);

/* ひょえボン(ほやほや)の表情：起床・来客・食後・寝かしつけ */
var WAKE=["（ぼーっと めを あけて）　ボン……？","（びくっ！ と めが さめた）　ひょえ！？","（ふあぁ〜、と おおきな あくび）　……ボン……","（ぼんやり きょろきょろ）　ボン？"];
var GUESTR=["（うれしくて ぱたぱた）　ボン！","（ほわっと もじもじ）　ボン……","（こちらを みて ウインク）　ボン♪","（にこにこ。てを ぶんぶん）　ボン〜♡"];
var AFTER={milk:["（のみおわって、けぷっ と びくっ）　ボン！？","（ほっと して、ほっぺが ぽかぽか）　ボン……","（のみおわって にこにこ）　ボン〜♡"],food:["（たべおわって、ほっと した）　ボン……","（ほっぺに ごはんつぶ。にこにこ）　ボーン♡","（おなかを ぽんぽん。ほわっと と もじもじ）　ボン"]};
var SLEEPY=["（ふあぁ……めを こすって うとうと）　……ボン……","（もうふを ぎゅっと だいて、うとうと）　……ボン……","（すやすや……）　……ボン……"];
var CALM1=["（ひくっ、ひくっ……まだ ぐすぐす）　しょボン……","（しゃくりあげながら ぎゅっと しがみついた）　しょボン……"],CALM2=["（すこし おちついて きた。まだ めは うるうる）　ボン……","（ひっく……ひっく……と いきが ゆっくりに なって きた）　ボン"];
var tc0=B.touched;B.touched=function(a){var r=tc0.apply(B,arguments);
 try{if(B.crying&&B.cause==="l"&&a!=="solo"){var n=Date.now();if(n-(B.tCalm||0)>5000){B.tCalm=n;B.calm=(B.calm||0)+(a==="feed"?3:1);var X=window.OHX;if(X&&B.calm<3)setTimeout(function(){try{X.say2(pk(B.calm>=2?CALM2:CALM1),"lean",1300)}catch(e){}},1400)}}}catch(e){}return r};
var t0=B.touched;B.touched=function(a){var r=t0.apply(B,arguments);
 try{var X=window.OHX;if(X&&X.st().baby){if(a==="feed"){var k=B.lastFed==="milk"?"milk":"food";setTimeout(function(){if(X.st().baby&&!X.st().asleep)X.say2(pk(AFTER[k]),"relax",1300)},3200)}
  else if(a==="sleep"){[1400,4200].forEach(function(ms,i){setTimeout(function(){if(X.st().baby)X.say2(SLEEPY[i],"slow",1500)},ms)})}}}catch(e){}return r};
document.addEventListener("click",function(e){var b=e.target&&e.target.closest&&e.target.closest(".ohfd");if(b)B.lastFed=b.getAttribute("data-f")||""},true);
var step1=B.step;B.step=function(env){var e2=env;
 if(env&&!env.__g){e2=Object.create(env);e2.__g=1;e2.showGuest=function(i,ms){env.showGuest(i,ms);env.later(5400,function(){env.say2(pk(GUESTR),"hop",1200)})}}
 return step1.call(B,e2)};
var pa=false,pb=false;
setInterval(function(){var X=window.OHX;if(!X||document.hidden)return;var s=X.st(),c=X.cur();var hb=!!(c&&c.id==="hyoe"&&s.baby);
 if(hb&&pa&&!s.asleep)X.say2(pk(WAKE),"slow",1300);pa=!!(hb&&s.asleep);
 var st=document.getElementById("ohStage"),fp=document.getElementById("ohFood");
 if(fp){var m=fp.querySelector('[data-f="milk"]');if(m){var on=!!(st&&st.classList.contains("baby"));
  if(on&&!m.__top){m.__top=1;m.__nx=m.nextSibling;m.__sp=m.querySelector("span");fp.insertBefore(m,fp.firstChild);if(m.__sp)m.__sp.textContent="ミルク";m.style.outline="2px solid #ff8fb0"}
  else if(!on&&m.__top){m.__top=0;m.style.outline="";if(m.__sp)m.__sp.textContent="ホットミルク";if(m.__nx&&m.__nx.parentNode===fp)fp.insertBefore(m,m.__nx)}}}
},1000);

/* ふつうの ひょえ(ほやほやじゃない とき)の 14ひょうじょう */
var NORM=[["panicked","（おなかが すいて、ぷるぷる ふるえている）　ボーン……"],["panicked","（おなかが すいて ぷるぷる……ふるえが とまらない）　ひょえぇ"],["basic","（ぼーっと まどの そとを みている）　……ボン"],["basic","（ぽーっと ひかりを みつめて）　ボン……"],["happy","（にこにこ）　ボン♪"],["happy","（ぷにを ぎゅっと だいて にこにこ）　ぷにゅ〜♪"],["excited","（ぴょん ぴょん はねて）　ひょえっ！　ボン！"],["relaxed","（ほっと して すりすり）　ふぅ……ボン"],["sleepy","（うとうと……あくびを ひとつ）　ふぁ……ボン"],["puzzled","（きょとん。くびを かしげた）　ボン？"],["shy","（ほわっと もじもじ）　ボン……"],["wink","（こちらを みて ウインク）　ボン♪"],["surprised","（とつぜん くしゃみ。びくっと した）　くしゅん！　ボン！？"],["dizzy","（くるくる まわって、ふらふら）　ボン〜……めが まわった"],["panicked","（あわあわ じたばた。てを ぱたぱた）　ひょえ〜っ！"],["hyoe_face","（おしりから ころんだ。ぽかん……）　ひょえ……？"],["munching","（おなかを ぽんぽん。ごはんの ほうを ちらちら）　ボーン！"]];
var NCRY=["（ぐすん……）　しょボン……ひとり……","（めに なみだが たまって）　しょボン……","（ひざを かかえて、べそを かいた）　しょボン……ひょえ……さびしい……"];
var NCRY_R=["（ひくっ、ひくっ。……ほっと して、ちからが ぬけた）　ボン……","（ほっと した。すりすり）　ボン♪"];
var NWAKE=["（ぼーっと めを あけて）　ボン……？","（びくっ！ と めが さめた）　ボン！？","（ふあぁ〜、と おおきな あくび）　ボン……","（ぼんやり きょろきょろ）　ボン？"];
var NAFTER=["（たべおわって、ほっと した）　ふぅ……ボン","（ほっぺに ごはんつぶ。にこにこ）　ボン♡","（おなかを ぽんぽん。ほわっと と もじもじ）　ボン……","（のみおわって、けぷっ と びくっ）　ボン！？"];
var NSLEEP=["（ふあぁ……めを こすって うとうと）　ボン……","（すやすや……）　……ボン……"];
function pickBy(L){var m=1e9,c=[];L.forEach(function(x){var n=B.fcnt[x[0]]||0;if(n<m){m=n;c=[x]}else if(n===m)c.push(x)});return pk(c)[1]}
var nF=0,nC=0,nCry=false,pn=false;
function normHyoe(){var X=window.OHX;if(!X)return null;var c=X.cur();if(!c||c.id!=="hyoe")return null;var s=X.st();if(s.baby)return null;return{X:X,s:s}}
document.addEventListener("click",function(e){var n=normHyoe();if(!n)return;var b=e.target&&e.target.closest&&e.target.closest(".ohfd");
 if(b)setTimeout(function(){var m=normHyoe();if(m&&!m.s.asleep)m.X.say2(pk(NAFTER),"relax",1300)},3200);
 var sb=e.target&&e.target.closest&&e.target.closest('[data-a="sleep"]');
 if(sb)[1400,4200].forEach(function(ms,i){setTimeout(function(){var m=normHyoe();if(m)m.X.say2(NSLEEP[i],"slow",1500)},ms)})},true);
setInterval(function(){var n=normHyoe();if(!n||document.hidden){nCry=false;return}var X=n.X,s=n.s,now=Date.now();
 if(pn&&!s.asleep&&!s.busy)X.say2(pk(NWAKE),"slow",1300);pn=!!s.asleep;
 if(s.busy||s.asleep)return;
 if(now-oT>70000){if(now-nC>35000){nC=now;nCry=true;X.say2(pk(NCRY),"slow",1500);X.fx(["💧"],3,18)}return}
 if(nCry){nCry=false;X.say2(pk(NCRY_R),"lean",1300);return}
 if(now-nF>30000&&now-X.ls()>9000&&Math.random()<.5){nF=now;X.say2(pickBy(NORM),pk(["sway","squish","lean","hop"]),1200)}
},4000);
})();
