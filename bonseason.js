/* bonseason.js: きせつの おへや(お正月・花見・お祭り・冬行事・記念日)と、ボンの 本能の ひとりごと。ほんとうの記録ではなく ふんいき */
(function(){var BL=window.BonLife;if(!BL)return;
var ID=["oko","niko","hyoe","mogu","nemu","tere","niji"];
function q(k){try{return new URLSearchParams(location.search).get(k)}catch(e){return null}}
function md(d){return (d.getMonth()+1)*100+d.getDate()}
/* きせつの ぎょうじ: [はじまり,おわり(mmdd),なまえ,えもじ,ひとこと] */
var EV={
 ny:{n:"お正月・初詣",i:"ny",b:"いまは お正月の きせつ。そらを みあげて ありがとうを つたえよう",
  a:"そらを みあげている",t:{oko:"…ことしも よろしく。べ、べつに あいさつしたかった わけじゃ ないわよ",niko:"あけまして おめでと〜！ ことしも いっぱい あそぼうね",hyoe:"あけましておめでとう。みんなと新しい一年を迎えられてうれしいな",mogu:"おもち やけたよ〜。ことしも よろしくね〜",nemu:"……あけまして。……ことしも、ねむる",tere:"あ、あけまして おめでとう ございます。ことしも よろしく おねがいします",niji:"うむ。新年の 空に、感謝を 伝えよう"}},
 han:{n:"花見",i:"han",b:"いまは はなみの きせつ。さくらを みながら おやつを わけよう",
  a:"まどの さくらを みている",t:{oko:"…きれいじゃない。ちょっとだけ ね",niko:"おはなみ したいな〜！ おやつ もっていこ！",hyoe:"桜がきれいだね。花びらを見ていると、気持ちが落ち着くよ",mogu:"おべんとう つくろうか〜。おにぎり いっぱい〜",nemu:"……はなびら。……ふとんに ふってきそう",tere:"さくらが、とても きれい、です…。詩に、したく なります",niji:"うむ。桜は 儚いからこそ、見ごたえが あるのだ"}},
 nat:{n:"お祭りと花火",i:"nat",b:"いまは なつまつりの きせつ。ゆかたを きて はなびを みよう",
  a:"うちわを ぱたぱた している",t:{oko:"ゆかた？ …き、きてあげても いいけど",niko:"はなび みにいこう！ わたあめも たべたい〜",hyoe:"お祭りだね。屋台も花火も楽しみだな。みんなと一緒に見たいよ",mogu:"やきそば つくろうか〜。にじのゆの ゆかたの日も あるよ〜",nemu:"……はなび。……ねながら みたい",tere:"ゆ、ゆかたを きても、いい でしょうか…",niji:"うむ。夏の 夜空に 咲く 花は、見ものである"}},
 win:{n:"冬のあかり・クリスマス",i:"win",b:"いまは 冬の きせつ。あかりを ともして、あたたかく すごそう",
  a:"あかりを ぼんやり みている",t:{oko:"…あったかい ものでも のみなさいよ。べつに しんぱいして ないけど",niko:"くりすますだ〜！ みんなで プレゼント こうかんしよう！",hyoe:"灯りがあたたかいね。こうしてみんなと過ごせると、ほっとするよ",mogu:"シチュー あたためておくね〜。ゆっくり しよ〜",nemu:"……いっしょに、まるまる、しよ",tere:"あ、あかりが、きれいです…。みなさんと すごせて、うれしい です",niji:"うむ。冬の 灯りは、人の ぬくもりを 思い出させる"}},
 ann:{n:"はくぶつかん きねん日",i:"ann",b:"きょうは 博物館の きねん日。みんなで おいわい しよう",
  a:"そわそわ している",t:{oko:"きょうは はくぶつかんの おいわい？ …アタシも のってあげる",niko:"おめでと〜！ ケーキ たべたい〜",hyoe:"お祝いの日だね。みんなで一緒に楽しもう。ボンも手伝うよ",mogu:"おいわいの ごはん つくるね〜",nemu:"……おめでとう。……ねむくなる",tere:"お、おめでとう ございます。みなさんに、感謝です",niji:"うむ。感慨深いな。我輩も 祝おう"}}
};
function today(){var f=q("ev");if(f&&EV[f])return f;var m=md(new Date());
 if(m>=1225&&m<=1231||m<=107)return "ny"; if(m>=325&&m<=410)return "han"; if(m>=715&&m<=820)return "nat"; if(m>=1201&&m<=1224)return "win"; if(m===1029)return "ann"; return ""}
/* 本能の ひとりごと(7つ) */
var IN=[
 {k:"pon",a:"ひざを とんとん たたいている",t:{oko:"…このリズム、なんか おちつくのよ",niko:"とんとん♪ いい リズム〜",hyoe:"このリズム、落ち着くね。ピアノでも弾いてみようかな",mogu:"ぽんぽん〜。おちつくね〜",nemu:"……とん、とん……ねむい",tere:"ぽんぽん、と…。ふしぎと、ほっと します",niji:"ふむ。一定の拍は、心を鎮めるのだな"}},
 {k:"akari",a:"あかりの そばへ よっていった",tod:["evening","night"],t:{oko:"…ひかりの ちかくが、なんか いいのよ",niko:"あかり、あったかいね〜",hyoe:"灯りのそばは、あたたかくて安心するね",mogu:"ぽかぽか〜",nemu:"……あかり、ぬくぬく",tere:"あかりの そばは、おちつきます…",niji:"うむ。灯りには、ふしぎと 惹かれるのだ"}},
 {k:"soroi",a:"おなじ いろの ものを みつけた",t:{oko:"…おそろい？ べつに うれしくなんて ないけど",niko:"おそろいだ！ うれしい〜！",hyoe:"同じ色を見つけたよ。なんだか、うれしくなるね",mogu:"おそろいだね〜",nemu:"……おそろい。……うれしい",tere:"お、おそろい…ですね。うれしい です",niji:"うむ。揃いとは、よいものだ"}},
 {k:"tadaima",a:"おへやに もどって ほっと した",t:{oko:"…ただいま。べ、べつに",niko:"ただいま〜！",hyoe:"ただいま。やっぱり、この部屋に戻ると安心するな",mogu:"ただいま〜。ほっとするね〜",nemu:"……ただいま、ふとん",tere:"ただいま、です。ほっと します",niji:"うむ。ただいま。我が 居場所は 落ち着く"}},
 {k:"maru",a:"まるい ものを てで つつんで かたちを ととのえている",t:{oko:"…まるく なった。うん、ちょうど いいわ",niko:"まんまるに なぁれ〜",hyoe:"まるく整えるのって、意外とむずかしいね。もう少しだけやってみよう",mogu:"おにぎり みたいに まぁるく〜",nemu:"……まるい。……すき",tere:"まるく、ととのいました…。たのしい です",niji:"ふむ。円は 完成の 形だな"}},
 {k:"koe",a:"ちいさく ボンボンと くちずさんだ",t:{oko:"…ボンボン。だれかと かさなると、わるくないわ",niko:"ボンボン♪ いっしょに うたお〜",hyoe:"ボンボン♪ みんなの声が重なると、楽しいね",mogu:"ボンボン〜。そろうと うれしいね〜",nemu:"……ボン……ボン……",tere:"こえが、かさなると…うれしい です",niji:"うむ。声が 重なるとは、心地よいものだ"}},
 {k:"ame",a:"あめの おとを ききながら ぼんやり している",rain:1,t:{oko:"…あめの おと、ねむく なるじゃない",niko:"あめの おと、きもちいいね〜",hyoe:"雨音を聞いていると、ゆっくりした気持ちになるね",mogu:"ざあざあ〜。ねむく なるね〜",nemu:"……あめ。……ぐっすり ねる",tere:"あめの おと、おちつきます…",niji:"うむ。雨音は 眠りを 誘うのだ"}}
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
function iconSvg(k){var I={"ny":"<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'><g stroke='#76513E' stroke-width='3.2' stroke-linecap='round' stroke-linejoin='round'><path d='M12 48 Q30 43 52 48 L50 59 Q31 63 14 58 Z' fill='#D88C70'/><path d='M23 46 L23 15 Q24 11 28 12 L32 47 Z' fill='#A7C58C'/><path d='M35 47 L37 8 Q38 4 42 7 L44 48 Z' fill='#B9D39B'/><path d='M18 40 Q8 30 4 27 M20 33 Q10 21 9 16 M45 39 Q55 28 59 23 M44 30 Q54 18 56 12 M28 25 L17 18 M38 20 L49 12' fill='none' stroke='#62865A'/><path d='M28 47 L28 26 M42 47 L41 20' fill='none' stroke='#F7E7BD'/></g></svg>","han":"<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'><g stroke='#76513E' stroke-width='2.8' stroke-linejoin='round'><path d='M32 31 Q20 25 22 15 Q25 7 32 18 Q39 7 43 15 Q46 25 34 31 Q49 28 52 38 Q53 47 39 44 Q43 57 33 59 Q24 57 27 44 Q14 48 11 39 Q10 30 27 31 Q15 22 21 16' fill='#F3B3C0'/><path d='M32 31 Q42 26 48 31 Q57 38 49 44 Q40 49 33 36 Q29 50 19 47 Q10 43 16 34 Q22 28 32 31' fill='#F7C7CE'/><circle cx='32' cy='33' r='6' fill='#E8C46E'/></g><path d='M29 30 Q32 27 35 30' fill='none' stroke='#FFF8EA' stroke-width='2' stroke-linecap='round'/></svg>","nat":"<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'><g fill='none' stroke-linecap='round' stroke-linejoin='round' stroke-width='3.2'><path d='M32 31 L32 7 M32 31 L10 15 M32 31 L54 12 M32 31 L55 48 M32 31 L9 51 M32 31 L32 58' stroke='#D98B63'/><path d='M32 7 L27 13 M32 7 L37 13 M10 15 L17 15 M10 15 L13 22 M54 12 L47 14 M54 12 L52 20 M55 48 L48 45 M55 48 L47 53 M9 51 L17 49 M9 51 L12 43 M32 58 L27 51 M32 58 L37 51' stroke='#E7BD68'/><circle cx='32' cy='31' r='7' fill='#F1D79A' stroke='#76513E'/><circle cx='32' cy='31' r='2.5' fill='#E98C83' stroke='none'/></g></svg>","win":"<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'><g stroke='#76513E' stroke-width='3' stroke-linejoin='round'><path d='M32 6 L37 18 L49 18 L40 27 L44 39 L32 32 L20 39 L24 27 L15 18 L27 18 Z' fill='#E9C46A'/><path d='M32 18 L13 42 L23 41 L10 54 L54 54 L41 41 L51 42 Z' fill='#8FAE7C'/><path d='M27 54 L27 61 L37 61 L37 54' fill='#B77B58'/></g><path d='M20 43 Q32 38 44 44 M24 50 Q33 46 40 50' fill='none' stroke='#F7E7BD' stroke-width='3' stroke-linecap='round'/><circle cx='32' cy='31' r='2.5' fill='#E9C46A'/></svg>","ann":"<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'><g stroke='#76513E' stroke-width='3' stroke-linejoin='round'><path d='M10 37 Q32 31 54 37 L51 57 Q32 62 13 57 Z' fill='#E9A1A4'/><path d='M10 37 Q30 29 54 37 L50 43 Q30 38 13 44 Z' fill='#FFF0D4'/><path d='M13 34 Q20 26 27 33 Q34 25 41 32 Q48 27 54 37' fill='#F4D5A0'/><path d='M31 29 L31 12 Q32 8 35 12 L35 30' fill='#E8C46C'/><path d='M32 9 Q28 5 33 3 Q38 6 35 10' fill='#E98B72'/></g><path d='M17 49 Q32 45 47 50' fill='none' stroke='#FFF8EA' stroke-width='2.5' stroke-linecap='round'/></svg>"};return I[k]||""}\nfunction paint(){var k=today(),e=k&&EV[k],svg=e?iconSvg(e.i):"";var b=document.getElementById("ohSeasonBan");if(b){b.innerHTML=e?"<span class=\\"oh-season-doodle\\" aria-hidden=\\"true\\">"+svg+"</span> "+e.b:"";b.hidden=!e}\n var s=document.getElementById("ohStage");if(s&&e&&!document.getElementById("ohSeasonIco")){var c=document.createElement("span");c.id="ohSeasonIco";c.setAttribute("aria-hidden","true");c.innerHTML=svg;c.style.cssText="position:absolute;top:8px;right:10px;width:42px;height:42px;pointer-events:none;z-index:3;filter:drop-shadow(0 1px 0 rgba(46,36,28,.12))";s.appendChild(c)}}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",paint);else paint();
})();
