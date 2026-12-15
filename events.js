/* 季節の限定イベント: 日付に合わせて、トップに「いま」のイベントを出す。ごよみ(events.html)にも使う */
(function(){
var N={"oko": "おこボン", "niko": "にこボン", "hyoe": "ひょえボン", "mogu": "もぐボン", "nemu": "ねむボン", "tere": "てれボン", "niji": "にじボン"},EV=[[101, 107, "お正月", "niji", "新年あけまして おめでとう、であるな。今年も 我輩が 案内するぞ！ 見学者よ、よろしく頼む！"], [201, 203, "節分", "oko", "鬼は〜外！ ……アタシは 鬼じゃないわよ！ 豆、こっちに 投げないでよね！"], [210, 214, "バレンタイン", "niko", "バレンタイン♪ みんなに チョコ、くばっちゃうよ！ わたしからは、にっこり つきだよ♪"], [301, 303, "ひなまつり", "mogu", "ひなあられ、おいしいよ〜。ちらしずしも 作ったよ〜。もぐもぐ、はなやかな ごはんだよ〜。"], [325, 410, "お花見", "nemu", "さくらの 下で ひるね…。ひらひら、きもちいい。ふあ…。"], [501, 505, "こどもの日", "hyoe", "こいのぼり、おおきい。ひょえ〜。ボンも、おおきく なれるかな。"], [701, 707, "七夕", "tere", "短冊に、そっと、願いを 書きました。……ないしょ、です。"], [720, 815, "夏まつり", "niko", "おまつり 行こう！ わたし、りんごあめ たべたい♪ 花火も いっしょに 見ようね！"], [910, 930, "お月見", "mogu", "おだんご、作ったよ〜。おつきさま、まんまるだよ〜。もぐもぐ。"], [1025, 1031, "ハロウィン", "hyoe", "トリック・オア・トリート……ひょえっ！ おばけ、こわい。でも、おかし ほしい。"], [1029, 1029, "かいかん きねんび", "niji", "この博物館が 開いた 日だ。来てくれて ありがとう！ 我輩からも、礼を言うぞ！"], [1110, 1115, "七五三", "hyoe", "ちとせあめ、ながーい。ひょえ。おいしそう。ボンも、ほしいな。ふにゃ。"], [1220, 1225, "クリスマス", "nemu", "クリスマス…。お布団の中が、いちばん あったかい。プレゼントは、まくらが いいな。ふあ。"], [301, 301, "みのボンの たんじょうび", "niji", "3月1日は みのボンの たんじょうびである。うむ、見学者よ、いっしょに 祝ってやってくれ！"], [310, 310, "ひょえボンの たんじょうび", "hyoe", "きょうは ボンの たんじょうび。ありがとう。ケーキは、おにぎりの かたちが いいな。"], [915, 915, "にじボンの たんじょうび", "niji", "9月15日、我輩の たんじょうびである。うむ、祝ってくれても よいのだぞ！"], [1029, 1029, "おこ・にこ・もぐ・ねむ・てれの たんじょうび", "oko", "きょうは アタシたち 5人の たんじょうびよ！ みんな、ちゃんと 祝いなさいよね！"], [1226, 1231, "年末", "oko", "大そうじ、するわよ！ ほこりひとつ、のこさないんだから。年越しそばも、ちゃんと 食べるからね！"]];
function md(d){return (d.getMonth()+1)*100+d.getDate()}
function fmt(n){return Math.floor(n/100)+"月"+(n%100)+"日"}
function range(e){return e[0]===e[1]?fmt(e[0]):fmt(e[0])+"〜"+fmt(e[1])}
function now(){var m=/[?&]d=(\d{1,2})-(\d{1,2})/.exec(location.search);if(m){var d=new Date();d.setMonth(+m[1]-1,+m[2]);return d}return new Date()}
function active(d){var x=md(d);return EV.filter(function(e){return x>=e[0]&&x<=e[1]})}
function next(d){var x=md(d),y=d.getFullYear(),best=null,bd=1e9;EV.forEach(function(e){if(nocd(e))return;var s=new Date(y,Math.floor(e[0]/100)-1,e[0]%100);if(md(s)<=x)s=new Date(y+1,Math.floor(e[0]/100)-1,e[0]%100);var t=Math.round((s-new Date(y,d.getMonth(),d.getDate()))/864e5);if(t>0&&t<bd){bd=t;best=e}});return best?{e:best,days:bd}:null}
function nocd(e){return e[2]==="みのボンの たんじょうび"}
function until(e,d){var y=d.getFullYear(),t0=new Date(y,d.getMonth(),d.getDate()),s=new Date(y,Math.floor(e[0]/100)-1,e[0]%100);if(s<t0&&!(md(d)>=e[0]&&md(d)<=e[1]))s=new Date(y+1,s.getMonth(),s.getDate());return Math.round((s-t0)/864e5)}
function cdText(n){return n===1?"あした！":"あと "+n+"にち！"}
window.bmEvents={until:until,nocd:nocd,cd:cdText,list:EV,names:N,active:active,next:next,range:range,now:now};
function card(e,tag){var c=document.createElement("div");c.className="say";c.innerHTML='<img src="icon_round_'+e[3]+'.png" alt="" width="72" height="72" style="border-radius:50%;flex:none"><div class="say-body"><p><span class="tag on"></span> <b class="en"></b></p><p class="et" style="margin:4px 0 0;line-height:1.8"></p></div>';
c.querySelector(".tag").textContent=tag;c.querySelector(".en").textContent=e[2]+"（"+N[e[3]]+"）";c.querySelector(".et").textContent=e[4];return c}
function banner(){var t=document.getElementById("today");if(!t||document.getElementById("evt"))return;var d=now(),a=active(d),nx=next(d),s=document.createElement("section");s.id="evt";s.setAttribute("aria-labelledby","evh");
var inner=document.createElement("div");inner.className="sheet plain";
var shown=0;if(a.length){a.slice(0,2).forEach(function(e){inner.appendChild(card(e,"いま"));shown++})}
if(nx&&nx.days<=30&&shown<2){var e=nx.e,c=card(e,"もうすぐ");c.querySelector(".et").textContent=cdText(nx.days)+" "+range(e)+" だよ。";c.querySelector(".en").textContent=e[2]+"（"+N[e[3]]+"）";inner.appendChild(c);shown++}
if(!shown)return;
var h=document.createElement("h2");h.id="evh";h.innerHTML='<svg class="i fl" width="24" height="24" aria-hidden="true"><use href="#star"/></svg><span class="t">きせつの イベント</span>';
s.appendChild(h);s.appendChild(inner);var l=document.createElement("a");l.className="go";l.href="events.html";l.textContent="きせつ ごよみを 見る";l.style.marginTop="8px";inner.appendChild(l);t.parentNode.insertBefore(s,(function(){var an=document.querySelector(".bm-ann");return an&&an.parentNode===t.parentNode?an.nextSibling:t.nextSibling})())}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",banner);else banner();
})();
