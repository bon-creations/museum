/* bonseason.js: きせつの おへや(お正月・花見・お祭り・冬行事・記念日)と、ボンの 本能の ひとりごと。ほんとうの記録ではなく ふんいき */
(function(){var BL=window.BonLife;if(!BL)return;
var ID=["oko","niko","hyoe","mogu","nemu","tere","niji"];
function q(k){try{return new URLSearchParams(location.search).get(k)}catch(e){return null}}
function md(d){return (d.getMonth()+1)*100+d.getDate()}
/* きせつの ぎょうじ: [はじまり,おわり(mmdd),なまえ,えもじ,ひとこと] */
var EV={
 ny:{n:"お正月・初詣",i:"🎍",b:"いまは お正月の きせつ。そらを みあげて ありがとうを つたえよう",
  a:"そらを みあげている",t:{oko:"…ことしも よろしく。べ、べつに あいさつしたかった わけじゃ ないわよ",niko:"あけまして おめでと〜！ ことしも いっぱい あそぼうね",hyoe:"ボン！ ボンボン！",mogu:"おもち やけたよ〜。ことしも よろしくね〜",nemu:"……あけまして。……ことしも、ねむる",tere:"あ、あけまして おめでとう ございます。ことしも よろしく おねがいします",niji:"うむ。新年の 空に、感謝を 伝えよう"}},
 han:{n:"花見",i:"🌸",b:"いまは はなみの きせつ。さくらを みながら おやつを わけよう",
  a:"まどの さくらを みている",t:{oko:"…きれいじゃない。ちょっとだけ ね",niko:"おはなみ したいな〜！ おやつ もっていこ！",hyoe:"ボン〜",mogu:"おべんとう つくろうか〜。おにぎり いっぱい〜",nemu:"……はなびら。……ふとんに ふってきそう",tere:"さくらが、とても きれい、です…。詩に、したく なります",niji:"うむ。桜は 儚いからこそ、見ごたえが あるのだ"}},
 nat:{n:"お祭りと花火",i:"🎆",b:"いまは なつまつりの きせつ。ゆかたを きて はなびを みよう",
  a:"うちわを ぱたぱた している",t:{oko:"ゆかた？ …き、きてあげても いいけど",niko:"はなび みにいこう！ わたあめも たべたい〜",hyoe:"ボン！ ボーン！",mogu:"やきそば つくろうか〜。にじのゆの ゆかたの日も あるよ〜",nemu:"……はなび。……ねながら みたい",tere:"ゆ、ゆかたを きても、いい でしょうか…",niji:"うむ。夏の 夜空に 咲く 花は、見ものである"}},
 win:{n:"冬のあかり・クリスマス",i:"🎄",b:"いまは 冬の きせつ。あかりを ともして、あたたかく すごそう",
  a:"あかりを ぼんやり みている",t:{oko:"…あったかい ものでも のみなさいよ。べつに しんぱいして ないけど",niko:"くりすますだ〜！ みんなで プレゼント こうかんしよう！",hyoe:"ボン…ボン！",mogu:"シチュー あたためておくね〜。ゆっくり しよ〜",nemu:"……いっしょに、まるまる、しよ",tere:"あ、あかりが、きれいです…。みなさんと すごせて、うれしい です",niji:"うむ。冬の 灯りは、人の ぬくもりを 思い出させる"}},
 ann:{n:"はくぶつかん きねん日",i:"🎂",b:"きょうは 博物館の きねん日。みんなで おいわい しよう",
  a:"そわそわ している",t:{oko:"きょうは はくぶつかんの おいわい？ …アタシも のってあげる",niko:"おめでと〜！ ケーキ たべたい〜",hyoe:"ボン！ ボンボン！",mogu:"おいわいの ごはん つくるね〜",nemu:"……おめでとう。……ねむくなる",tere:"お、おめでとう ございます。みなさんに、感謝です",niji:"うむ。感慨深いな。我輩も 祝おう"}}
};
function today(){var f=q("ev");if(f&&EV[f])return f;var m=md(new Date());
 if(m>=1225&&m<=1231||m<=107)return "ny"; if(m>=325&&m<=410)return "han"; if(m>=715&&m<=820)return "nat"; if(m>=1201&&m<=1224)return "win"; if(m===1029)return "ann"; return ""}
/* 本能の ひとりごと(7つ) */
var IN=[
 {k:"pon",a:"ひざを とんとん たたいている",t:{oko:"…このリズム、なんか おちつくのよ",niko:"とんとん♪ いい リズム〜",hyoe:"ボン、ボン、ボン",mogu:"ぽんぽん〜。おちつくね〜",nemu:"……とん、とん……ねむい",tere:"ぽんぽん、と…。ふしぎと、ほっと します",niji:"ふむ。一定の拍は、心を鎮めるのだな"}},
 {k:"akari",a:"あかりの そばへ よっていった",tod:["evening","night"],t:{oko:"…ひかりの ちかくが、なんか いいのよ",niko:"あかり、あったかいね〜",hyoe:"ボン…",mogu:"ぽかぽか〜",nemu:"……あかり、ぬくぬく",tere:"あかりの そばは、おちつきます…",niji:"うむ。灯りには、ふしぎと 惹かれるのだ"}},
 {k:"soroi",a:"おなじ いろの ものを みつけた",t:{oko:"…おそろい？ べつに うれしくなんて ないけど",niko:"おそろいだ！ うれしい〜！",hyoe:"ボン！",mogu:"おそろいだね〜",nemu:"……おそろい。……うれしい",tere:"お、おそろい…ですね。うれしい です",niji:"うむ。揃いとは、よいものだ"}},
 {k:"tadaima",a:"おへやに もどって ほっと した",t:{oko:"…ただいま。べ、べつに",niko:"ただいま〜！",hyoe:"ボン…ボン",mogu:"ただいま〜。ほっとするね〜",nemu:"……ただいま、ふとん",tere:"ただいま、です。ほっと します",niji:"うむ。ただいま。我が 居場所は 落ち着く"}},
 {k:"maru",a:"まるい ものを てで つつんで かたちを ととのえている",t:{oko:"…まるく なった。うん、ちょうど いいわ",niko:"まんまるに なぁれ〜",hyoe:"ボン〜",mogu:"おにぎり みたいに まぁるく〜",nemu:"……まるい。……すき",tere:"まるく、ととのいました…。たのしい です",niji:"ふむ。円は 完成の 形だな"}},
 {k:"koe",a:"ちいさく ボンボンと くちずさんだ",t:{oko:"…ボンボン。だれかと かさなると、わるくないわ",niko:"ボンボン♪ いっしょに うたお〜",hyoe:"ボンボン！",mogu:"ボンボン〜。そろうと うれしいね〜",nemu:"……ボン……ボン……",tere:"こえが、かさなると…うれしい です",niji:"うむ。声が 重なるとは、心地よいものだ"}},
 {k:"ame",a:"あめの おとを ききながら ぼんやり している",rain:1,t:{oko:"…あめの おと、ねむく なるじゃない",niko:"あめの おと、きもちいいね〜",hyoe:"ボン…",mogu:"ざあざあ〜。ねむく なるね〜",nemu:"……あめ。……ぐっすり ねる",tere:"あめの おと、おちつきます…",niji:"うむ。雨音は 眠りを 誘うのだ"}}
];
function rain(){var s=document.getElementById("ohStage");var k=s&&s.getAttribute("data-wx");return k==="rain"||k==="storm"||k==="snow"}
function pick(a){return a[Math.floor(Math.random()*a.length)]}
function mine(id,tod){var ev=today(),r=Math.random(),e;
 if(ev&&r<.4&&EV[ev].t[id])return{a:EV[ev].a,t:EV[ev].t[id]};
 var L=IN.filter(function(x){if(x.tod&&x.tod.indexOf(tod)<0)return false;if(x.rain&&!rain())return false;return !!x.t[id]});
 if(!L.length)return null;e=pick(L);return{a:e.a,t:e.t[id]}}
var o=BL.mutter;
BL.mutter=function(id,tod){if(Date.now()-BL.lastM>=50000&&Math.random()<.22){var e=mine(id,tod);if(e){BL.lastM=Date.now();return e}}return o.call(BL,id,tod)};
BL.season=today;BL.seasonInfo=function(){var k=today();return k?EV[k]:null};
/* バナーと かざり */
function paint(){var k=today(),e=k&&EV[k];var b=document.getElementById("ohSeasonBan");if(b){b.textContent=e?e.i+" "+e.b:"";b.hidden=!e}
 var s=document.getElementById("ohStage");if(s&&e&&!document.getElementById("ohSeasonIco")){var c=document.createElement("span");c.id="ohSeasonIco";c.setAttribute("aria-hidden","true");c.textContent=e.i;c.style.cssText="position:absolute;top:8px;right:10px;font-size:24px;pointer-events:none;z-index:3";s.appendChild(c)}}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",paint);else paint();
})();
