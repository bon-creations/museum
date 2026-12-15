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
var CRY_H=["（おなかを ぽんぽん。なみだが ぽろぽろ）　ふにゃぁ……ミルク……","（ぐすん、ぐすん。ミルクを さがして きょろきょろ）　ふにゃ、ふにゃぁ……","（おなかが すいて、べそを かいた）　ふにゃぁぁ……ボン……","（おなかが すいて ぷるぷる ふるえて）　ふにゃぁ……ミルク……"];
var CRY_R=["（ひくっ、ひくっ。……ふにゃ……と わらった）　ボン……♡","（めを ぱちぱち。ほっと して、ちからが ぬけた）　ふにゃ……","（なきやんで、すりすり……）　ふにゃ〜♡"];
var MILK=["（ほにゅうびんを りょうてで かかえて）　ちゅぱちゅぱ……ふにゃ〜♡","（ミルクを ごくごく。ほっぺが ふくらんだ）　ふにゃ……ボン♡","（ミルクの あとに ちいさな げっぷ）　けぷっ。……ふにゃ♡","（のみおわって、うとうと）　ふにゃ……ありがと……"];
B.crying=false;B.tCry=0;B.tF=0;B.lastFood="";
var step0=B.step;
B.step=function(env){var now=Date.now();
 if(now-env.lastSay()<5500)return step0.call(B,env);
 var lone=now-B.t>60000,hungry=now-B.hungryAt>270000;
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

/* ひょえの 14ひょうじょうを ひろげる: おひるねから おきた・おきゃくさん・ごはん/ミルクの あと・ねんねの まえ */
var WAKE=["（ぼーっと めを あけて）　ふにゃ……？","（びくっ！ と めが さめた）　ふにゃ！？","（ふあぁ〜、と おおきな あくび）　ふにゃ……","（ぼんやり きょろきょろ）　ふにゃ……？"];
var GUESTR=["（うれしくて ぱたぱた）　ふにゃ！　ふにゃ、ふにゃ！","（えへへ、と もじもじ）　ふにゃ……","（こちらを みて ウインク）　ふにゃ♪","（にこにこ。てを ぶんぶん）　ふにゃ〜♡"];
var AFTER={milk:["（のみおわって、けぷっ と びくっ）　ふにゃ！？","（ほっと して、ほっぺが ぽかぽか）　ふにゃぁ……","（のみおわって にこにこ）　ふにゃ〜♡"],food:["（たべおわって、ほっと した）　ふにゃぁ……","（ほっぺに ごはんつぶ。にこにこ）　ふにゃ♡","（おなかを ぽんぽん。えへへ と もじもじ）　ふにゃ"]};
var SLEEPY=["（ふあぁ……めを こすって うとうと）　ふにゃ……","（もうふを ぎゅっと だいて、うとうと）　ふにゃ……","（すやすや……）　ふにゃ……すぴー"];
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
var NORM=[["panicked","（おなかが すいて、ぷるぷる ふるえている）　ボン……"],["panicked","（おなかが すいて ぷるぷる……ふるえが とまらない）　ひょえぇ"],["basic","（ぼーっと まどの そとを みている）　……ボン"],["basic","（ぽーっと ひかりを みつめて）　ボン……"],["happy","（にこにこ）　ボン♪"],["happy","（ぷにを ぎゅっと だいて にこにこ）　ぷにゅ〜♪"],["excited","（ぴょん ぴょん はねて）　ひょえっ！　ボン！"],["relaxed","（ほっと して すりすり）　ふぅ……ボン"],["sleepy","（うとうと……あくびを ひとつ）　ふぁ……ボン"],["puzzled","（きょとん。くびを かしげた）　ボン？"],["shy","（えへへ、と もじもじ）　ボン……"],["wink","（こちらを みて ウインク）　ボン♪"],["surprised","（とつぜん くしゃみ。びくっと した）　くしゅん！　ひょえっ"],["dizzy","（くるくる まわって、ふらふら）　ボン〜……めが まわった"],["panicked","（あわあわ じたばた。てを ぱたぱた）　ひょえ〜っ！"],["hyoe_face","（おしりから ころんだ。ぽかん……）　ひょえ……？"],["munching","（おなかを ぽんぽん。ごはんの ほうを ちらちら）　ボン……"]];
var NCRY=["（ぐすん……）　ボン……ひとり……","（めに なみだが たまって）　ボン……ボン……","（ひざを かかえて、べそを かいた）　ひょえ……さびしい……"];
var NCRY_R=["（ひくっ、ひくっ。……ほっと して、ちからが ぬけた）　ボン……","（ほっと した。すりすり）　ボン♪"];
var NWAKE=["（ぼーっと めを あけて）　ボン……？","（びくっ！ と めが さめた）　ひょえっ！？","（ふあぁ〜、と おおきな あくび）　ボン……","（ぼんやり きょろきょろ）　ボン？"];
var NAFTER=["（たべおわって、ほっと した）　ふぅ……ボン","（ほっぺに ごはんつぶ。にこにこ）　ボン♡","（おなかを ぽんぽん。えへへ と もじもじ）　ボン……","（のみおわって、けぷっ と びくっ）　ひょえっ！？"];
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
