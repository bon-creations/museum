/* bonhyoe.js: ひょえボンの ひとりの くらし(きぶん: さびしい/あんしん/あまえたい/ふつう)。一人称は「ボン」 */
(function(){
var A={
sab:[{a:"ぬいぐるみを ぎゅっと だきしめた",t:"…ボン、ひとりじゃ ないもん…",k:"squish",d:"ぬいぐるみを ぎゅっと だきしめていた",mv:"c"},
 {a:"きょろきょろ して、だれかを さがしている",t:"…ボン、ここに いるよ…",k:"turn",d:"だれかを さがして きょろきょろ していた"},
 {a:"こっちを ちらっと みた",t:"…あ、いた。…ボン、ちょっと ほっと した",k:"gaze",d:"こっちを ちらっと みて ほっとしていた"},
 {a:"ぬいぐるみの てを ぎゅっと にぎった",t:"…だいじょうぶ。…だいじょうぶ…",k:"slow",d:"ぬいぐるみと てを つないでいた"}],
ann:[{a:"ピアノの まえに すわった",t:"…ぽろん♪ …きょうは いい おとが でるかも",k:"relax",d:"ピアノの まえに すわっていた",mv:"piano"},
 {a:"ぬいぐるみを となりに ならべた",t:"…いっしょに ひなたぼっこ、しよ",k:"relax",d:"ぬいぐるみと ならんで くつろいでいた"},
 {a:"ほっと した かおで ゆれている",t:"…ボン、いま ちょっと しあわせ",k:"slow",d:"おだやかな かおで すごしていた"},
 {a:"ちいさく はなうたを うたった",t:"…ふんふん…♪",k:"hop",d:"ちいさく はなうたを うたっていた"}],
ama:[{a:"そーっと こっちへ ちかづいてきた",t:"…あの…ボン、そばに いても いい…？",k:"lean",d:"そっと そばに ちかづいてきた",mv:"c"},
 {a:"ぬいぐるみを おずおず みせてきた",t:"…これ、ボンの たからもの…みて…",k:"nod",d:"ぬいぐるみを みせてくれた"},
 {a:"りょうてを ちょっと ひろげた",t:"…ボン、だっこ…してほしいな…",k:"squish",d:"だっこを ほしがっていた"},
 {a:"そでを ちょん、と ひいた",t:"…ボン、もうちょっと…そばに いて…",k:"lean",d:"そばに いてほしそうにしていた"}],
neu:[{a:"ほんを ぱらぱら めくっている",t:"…えほん…やさしい おはなし…",k:"nod",d:"ほんを ながめていた",mv:"books"},
 {a:"はちうえを じーっと みている",t:"…ボン、はっぱ、すき…",k:"sniff",d:"はちうえを ながめていた",mv:"plant"},
 {a:"とけいを ちらっと みた",t:"…いま なんじかな…",k:"turn",d:"とけいを きにしていた",mv:"clock"},
 {a:"ぺたん、と すわりこんだ",t:"…ふう。…ちょっと やすむ",k:"slow",d:"ぺたんと すわりこんでいた"},
 {a:"ぼーっと そらを みている",t:"…ボン、ぼんやり…",k:"gaze",d:"ぼんやり すごしていた"},
 {a:"こっちを じーっと みつめている",t:"…あ、ボン、みつめちゃってた…",k:"gaze",d:"こっちを じーっと みつめていた"}]};
(function(){var K=window.BM_KW;if(!K||!K.lives||!K.lives.hyoe)return;Object.keys(K.lives.hyoe).forEach(function(m){if(A[m])A[m]=A[m].concat(K.lives.hyoe[m])})})();
var last=-1,lastK="";
function pk(a){return a[Math.floor(Math.random()*a.length)]}
window.BonHyoe={
 mood:function(gapMs,tod){var r=Math.random(),n=tod==="night"?.12:0;if(gapMs>20*60000)return r<.4+n?"sab":r<.75?"ama":"neu";return r<.45?"ann":r<.65?"ama":r<.75+n?"sab":"neu"},
 pick:function(gapMs,tod){var m=this.mood(gapMs,tod),l=A[m],i=Math.floor(Math.random()*l.length),key=m+i;if(key===lastK)i=(i+1)%l.length;lastK=m+i;var x=l[i];return{m:m,a:x.a,t:x.t,k:x.k,d:x.d,mv:x.mv||""}}};
})();
