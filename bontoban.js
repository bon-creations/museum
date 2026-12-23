/* bontoban.js: きょうの当番ボン。日付で1人が当番になり、季節と時間帯で ひとことが かわる。記録は この端末にだけ のこる */
(function(){
var O=["oko","niko","hyoe","mogu","nemu","tere","niji"],N={oko:"おこボン",niko:"にこボン",hyoe:"ひょえボン",mogu:"もぐボン",nemu:"ねむボン",tere:"てれボン",niji:"にじボン"},KEY="bm-toban";
/* 季節×(朝昼/夕夜)。各ボンの一人称: おこ=アタシ にこ=わたし ひょえ=ボン もぐ=うち ねむ=僕 てれ=私 にじ=我輩 */
var L={
oko:{win:["さっむい！ でも アタシは ぷんぷん あったかいよ！","おふとん から でたくない…… ボンッ！"],spr:["ぽかぽか してきた！ アタシ、やる気 まんまんだよ！","はなびら ひらひら！ ボン、ぷんぷん しないで みてる！"],sum:["あっつい！ アタシの ほっぺ、まっかっか だよ！","せみが うるさい！ ……でも ちょっと きらいじゃない。"],aut:["すずしくて 気もちいい！ アタシ、ぷんぷん ひかえめ！","おいもの におい！ アタシも たべたい！"],xmas:"クリスマスだ！ アタシに ケーキ ちょうだい、ぷんぷん！",ny:"あけまして！ アタシ、今年も ぷんぷん いくよ！"},
niko:{win:["さむいね〜。わたし、おうた うたって あったまろっと。","ふゆの 空って きれいだね。わたし、すき。"],spr:["はるの かぜ、きもちいいね。わたし、おさんぽ したいな。","おはなが さいてるよ！ みんなで みに いこ？"],sum:["なつの おひさま、まぶしいね。わたし、げんき いっぱい！","かき氷、たべたいな。わたしは いちごが いい！"],aut:["おちば さくさく。わたし、この音 すきなんだ。","ゆうやけ きれい。わたし、ずっと みてたいな。"],xmas:"クリスマスだね！ わたし、みんなに うたを おくるよ。",ny:"あけましておめでとう！ わたし、今年も にこにこ だよ！"},
hyoe:{win:["さむいの、ぷにと ぎゅっ。ボン、あったかい。","ゆきって なあに？ ボン、みて みたいな。"],spr:["おはな、きれい。ボン、さわって いい？","ぽかぽか、ねむく なっちゃう。ボン、うとうと。"],sum:["あついの、ふうりん ちりん。ボン、すき。","みず、ぱしゃぱしゃ。ボン、たのしい！"],aut:["おちば、かさかさ。ボン、ひろったよ。","すずしいね。ボン、ぷにと おさんぽ。"],xmas:"きょうは なんの ひ？ みんな、うれしそう。ボンも うれしい。",ny:"おめでとう、って みんな いってる。ボンも おめでとう！"},
mogu:{win:["さむいから あったかい おじやが たべたいな。うち、つくろっか。","おもちを やこう。うち、ぷくーって ふくらむのが すき。"],spr:["たけのこ ごはん、いい においだね。うち、おかわり したい。","おはなみ おにぎり、にぎっちゃおう。うち、はりきるよ。"],sum:["あついから ひやしそうめん。うち、つるつる すき。","すいかを きって、みんなで たべよ。うち、たねも すき。"],aut:["くりごはんの きせつ！ うち、もう おなか ぐぅ。","さんまの いい におい。うち、ごはん ふたはい いける。"],xmas:"ケーキ、おおきく きって！ うち、いちばん おおきいの たべたい。",ny:"おせち、おもち、ぜんぶ たべたい！ うち、今年も もぐもぐ いくよ。"},
nemu:{win:["ふとんが いちばん。僕は もう すこし ねてる。","さむい朝は、まるまって あったまるのが いい。僕は まるまる。"],spr:["はるは ねむい。僕は まぶた が おもい…… ふわぁ。","ひなたぼっこ、さいこう。僕は ここで ねる。"],sum:["あついと ねむれない。……でも 僕は ねる。","ひんやり ゆかが きもちいい。僕は ごろん。"],aut:["あきは ねるのに ちょうどいい。僕は ぐっすり。","おちばの おと、ねむくなる。僕は うとうと。"],xmas:"サンタさん、くるかな。僕は おきてたい…… けど ねむい。",ny:"ことしも、いっぱい ねるぞ。僕の もくひょう。"},
tere:{win:["さむいですね。私、手が つめたくて、ちょっと はずかしい。","ゆげの たつ お茶が すきです。私は ほっと します。"],spr:["はるの かぜ、すこし くすぐったい。私、うれしいです。","さくらを みていたら、顔が ほんのり あつく なりました。"],sum:["あついと 顔が あかく なります。……私のせいじゃ ないです。","ふうりんの 音、すてき。私、そっと きいています。"],aut:["おちばを 一まい、しおりに しました。私の ひみつです。","よるが ながくて、本が はかどります。私は しあわせ。"],xmas:"みなさんの うれしそうな 顔を みると、私も うれしいです。",ny:"あけまして…… おめでとうございます。私、今年も よろしく おねがいします。"},
niji:{win:["ふゆの 空は 澄んでおる。我輩、星を かぞえたくなるぞ。","こたつ、というものは 危険だ。我輩、出られなく なるのだ。"],spr:["はるは 事務が はかどる。我輩、気分が よいぞ。","さくらの 季節か。我輩、花見の 席を 用意しよう。"],sum:["暑いのだ。我輩、扇子を 手放せぬ。","夏の夜は 風鈴が 心地よい。我輩、虹を 想う。"],aut:["秋の 夜長は 読書に 限る。我輩、一冊 読み終えたぞ。","月が きれいだ。我輩、しばし ながめておる。"],xmas:"聖夜というものか。我輩、みなの 笑顔を 記録に 残すのだ。",ny:"新年だ。我輩、今年も 館内を 案内するぞ。"}
};
/* お願い: ボンごとに ひとつ。かなえると、ふれあいの きろくに 1回ぶん たされる */
var W={oko:{a:"hand",t:"アタシと てを つないで！ ぷんぷん だけど…… さみしくは ないよ！"},niko:{a:"play",t:"わたしと いっしょに あそんで！ 今日は ふたりで 遊びたい気分だよ。"},hyoe:{a:"hug",t:"ボン、だっこ して ほしいな。ぎゅって。"},mogu:{a:"feed",t:"うちに ごはん ちょうだい！ おなか ぐぅって いってる。"},nemu:{a:"sleep",t:"僕、ねる…… ひざまくら、お願い。"},tere:{a:"hand",t:"あの…… 私と、てを つないで くれますか。"},niji:{a:"nade",t:"我輩の あたまを なでて くれても よいぞ。……たまには な。"}};
var DONE={oko:"ぷんぷん ありがと！ …… うれしい。",niko:"わーい！ ありがとう！ たのしかったよ！",hyoe:"ぎゅー。ボン、うれしい。ありがと。",mogu:"もぐもぐ。うち、まんぞく！ ありがと！",nemu:"すぅ…… ありがと、おやすみ。",tere:"……ありがとう ございます。私、うれしいです。",niji:"うむ。苦しゅう ない。感謝するぞ。"};
function ls(k){try{return localStorage.getItem(k)}catch(e){return null}}
function ss(k,v){try{localStorage.setItem(k,v)}catch(e){}}
function dkey(d){return d.getFullYear()+"-"+(d.getMonth()+1)+"-"+d.getDate()}
function dayNo(d){return Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000)}
function who(d){return O[(dayNo(d)+3)%7]}
function season(d){var m=d.getMonth()+1;return m<=2||m===12?"win":m<=5?"spr":m<=8?"sum":"aut"}
function special(d){var m=d.getMonth()+1,x=d.getDate();if(m===12&&(x===24||x===25))return "xmas";if((m===12&&x>=30)||(m===1&&x<=3))return "ny";return null}
function line(k,d){var s=special(d);if(s)return L[k][s];var a=L[k][season(d)],h=d.getHours();return a[h>=6&&h<16?0:1]}
function load(){var j;try{j=JSON.parse(ls(KEY)||"{}")}catch(e){j={}}if(!j||typeof j!=="object")j={};if(!Array.isArray(j.days))j.days=[];return j}
function render(){var box=document.getElementById("tobanBox");if(!box)return;var d=new Date(),k=who(d),st=load(),done=st.days.indexOf(dkey(d))>=0,w=W[k];
box.innerHTML="";
var h=document.createElement("div");h.style.cssText="display:flex;gap:10px;align-items:center";
var im=document.createElement("img");im.src="icon_round_"+k+".png";im.alt="";im.width=56;im.height=56;im.style.cssText="border-radius:50%;flex:none";
var p=document.createElement("p");p.style.margin="0";var b=document.createElement("b");b.textContent=N[k]+"が きょうの 当番";p.appendChild(b);p.appendChild(document.createElement("br"));p.appendChild(document.createTextNode(line(k,d)));
h.appendChild(im);h.appendChild(p);box.appendChild(h);
var q=document.createElement("p");q.style.cssText="margin:10px 0 6px";q.textContent="おねがい：「"+w.t+"」";
if(done)q.textContent="かなえたよ：「"+DONE[k]+"」";box.appendChild(q);
if(!done){var bt=document.createElement("button");bt.type="button";bt.className="go";bt.textContent="おねがいを かなえる";bt.addEventListener("click",function(){try{if(window.BonShare)BonShare.touch(k,w.a,"toban")}catch(e){}var s=load();if(s.days.indexOf(dkey(d))<0)s.days.push(dkey(d));if(s.days.length>400)s.days=s.days.slice(-400);ss(KEY,JSON.stringify(s));render()});box.appendChild(bt)}
var c=document.createElement("p");c.style.cssText="margin:8px 0 0;font-size:13px";c.textContent="これまでに かなえた 日: "+st.days.length+"日(この端末だけの きろく)";box.appendChild(c)}
window.BonToban={who:who,line:line,render:render};
render();document.addEventListener("visibilitychange",function(){if(!document.hidden)render()});
})();
