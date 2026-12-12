(function(){function R(f){if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",f);else f()}
R(function(){setTimeout(function(){try{
var k=document.querySelector(".bpw-kifu");if(k)k.remove();
var seen=false;try{seen=sessionStorage.getItem("bp-kifu-s")==="1"}catch(e){}/* アプリを開いた最初の一度だけ表示 */
if(!seen){var o=document.createElement("div");o.className="bpk-ov";o.setAttribute("role","dialog");o.setAttribute("aria-modal","true");o.setAttribute("aria-labelledby","bpk-t");
 o.innerHTML='<div class="bpk-card"><button type="button" class="bpk-x" aria-label="とじる">×</button><p class="bpk-k">BONPEDIA</p><h2 id="bpk-t">ボンペディアを ごらんの 諸君へ</h2><p>よく来た！ 我輩は、副館長の にじボンである。いま この ページを ひらいてくれた お主に、ひとつ 頼みが あるのだ。ひらいた 瞬間に 頼むのは 少々 せっかちだが、我輩は 待つのが 苦手なのである。</p><p>ボンペディアは、ボン界の しくみを まとめた 資料室だ。寄付は 募っておらん。広告も 置いておらん。このバナーは 寄付を 募っていそうな 見た目を しているが、見た目だけである。ふふん、安心してよい。頼みは あるが、寄付では ない。頼みと 寄付は 別の 棚に 置いてある。</p><p>だが、<b>「ここ まちがってるよ」「これも のせて」「この ボン、すき！」</b>……そういう ひとことが、この 資料室にとって なによりの 栄養なのだ。栄養は 大切である。ごはんと 同じくらい 大切である。ごはんの ほうが 少し 上である。</p><p>ひとこと 送るのに かかる 時間は、おにぎりを ひとくち 食べる くらいである。(くわしく 測ったことは ない。測る前に、だいたい 食べ終わる。)感想や 修正案が うかんだら、Xや Instagramの DM、または 公式LINEで 教えてくれ。我輩が 責任をもって……いや、館長に 伝えるゆえな。</p><p>この 資料室は、これからも すこしずつ 増えて ゆく。読んでくれて、感謝するぞ。ここまで 読んだ お主は、もう 立派な 読者である。この 文章を 最後まで 読む ボンは、全体の 3割くらい……と 我輩は 思っておる。(根拠は ない。) 諸君と 呼びかけては いるが、いま 画面の 前に いる 諸君は、たいてい 一人である。一人でも 諸君は 諸君である。</p><p class="bpk-lk"><a href="https://x.com/BON_CREATIONS" target="_blank" rel="noopener">X(旧Twitter)で おくる</a><a href="https://www.instagram.com/bon__creations/" target="_blank" rel="noopener">Instagramで おくる</a><a href="https://lin.ee/yPpzqLO" target="_blank" rel="noopener">公式LINEで おくる</a></p><button type="button" class="bpk-c">あとで 読む(とじる)</button></div>';
 document.body.appendChild(o);try{sessionStorage.setItem("bp-kifu-s","1")}catch(e){}var pv=document.body.style.overflow;document.body.style.overflow="hidden";
 function cl(){try{sessionStorage.setItem("bp-kifu-s","1")}catch(e){}document.body.style.overflow=pv;o.remove();document.removeEventListener("keydown",kd)}
 function kd(e){if(e.key==="Escape")cl()}
 document.addEventListener("keydown",kd);o.querySelector(".bpk-x").addEventListener("click",cl);o.querySelector(".bpk-c").addEventListener("click",cl);
 o.addEventListener("click",function(e){if(e.target===o)cl()});o.querySelector(".bpk-x").focus()}
/* 推しボン選択: 保存した担当を全ページで使う */
var guide="niji";try{guide=localStorage.getItem("bp-favorite-bon")||"niji"}catch(e){}
if(!/^(oko|niko|hyoe|mogu|nemu|tere|niji)$/.test(guide))guide="niji";
var favNames={oko:"おこボン",hyoe:"ひょえボン",niko:"にこボン",mogu:"もぐボン",nemu:"ねむボン",tere:"てれボン",niji:"にじボン"};
function applyGuide(id){["oko","niko","hyoe","mogu","nemu","tere","niji"].forEach(function(x){document.body.classList.remove("bpk-font-"+x)});document.body.classList.add("bpk-font-"+id)}
applyGuide(guide);
var lead=document.querySelector(".wp-lead");
var guideLead={
 niji:"ボン界のことなら我輩に任せるがよい。基本から文化・社会・歴史まで、資料を順に案内してやろう。気になる記事は上の検索欄から探すのだ。",
 hyoe:"ひょえっ、ここにボン界のことがいっぱいあるよ。気になる記事をさがしてみてね。わからないことがあったら、そっと教えてね……！",
 oko:"アタシが案内してあげる！ ボン界の基本から文化や歴史まで、知りたい記事は上の検索欄で探しなさいよね！",
 niko:"わたしが案内するね！ ボン界のこと、文化や歴史のことも、気になる記事を上の検索欄から探してみてね♪",
 mogu:"うちが案内するね。ボン界のことがいろいろ載っているよ。気になる記事を上の検索欄から探してみてね。",
 nemu:"僕が案内するよ……。ボン界のことが、いろいろまとまっているんだ。気になる記事を、上の検索欄から探してみてね……。",
 tere:"私がご案内しますね。ボン界の基本から文化や歴史まで、気になる記事を上の検索欄から探してみてください……！"
};
if(lead)lead.textContent=guideLead[guide]||guideLead.niji;
/* はじめの手紙も、選ばれたボン本人の口調に切り替える */
var welcomeCopy={
 niji:{title:"ボンペディアを ごらんの 諸君へ",p:[
 "よく来た！ 我輩は、副館長の にじボンである。いま この ページを ひらいてくれた お主に、ひとつ 頼みが あるのだ。ひらいた 瞬間に 頼むのは 少々 せっかちだが、我輩は 待つのが 苦手なのである。",
 "ボンペディアは、ボン界の しくみを まとめた 資料室だ。寄付は 募っておらん。広告も 置いておらん。このバナーは 寄付を 募っていそうな 見た目を しているが、見た目だけである。ふふん、安心してよい。頼みは あるが、寄付では ない。頼みと 寄付は 別の 棚に 置いてある。",
 "だが、「ここ まちがってるよ」「これも のせて」「この ボン、すき！」……そういう ひとことが、この 資料室にとって なによりの 栄養なのだ。栄養は 大切である。ごはんと 同じくらい 大切である。ごはんの ほうが 少し 上である。",
 "ひとこと 送るのに かかる 時間は、おにぎりを ひとくち 食べる くらいである。感想や 修正案が うかんだら、Xや Instagramの DM、または 公式LINEで 教えてくれ。我輩が 責任をもって……いや、館長に 伝えるゆえな。",
 "この 資料室は、これからも すこしずつ 増えて ゆく。読んでくれて、感謝するぞ。ここまで 読んだ お主は、もう 立派な 読者である。"
 ]},
 hyoe:{title:"ぼんぺでぃあに きてくれて ありがとう！",p:[
 "ひょえっ！ ボンペディアに きてくれたの？ ボンは ひょえボンだよ。ここには ボン界のことが いっぱい あるんだ。さいごまで 見てくれたら うれしいな。",
 "ここは ボン界の ことを まとめた しりょうしつなんだって。お金を ちょうだいって いうところじゃないよ。こうこくも ないんだ。だから あんしんしてね……！",
 "もし「ここ ちがうよ」とか「これも のせて！」って 思ったら、教えてほしいな。それから「この ボンが すき！」っていうのも 聞きたいよ。ボン、そういう おはなし だいすきなんだ。",
 "かんそうや おねがいは、Xや Instagramの DM、または 公式LINEで おくってね。ボンだけじゃ なおせないことも あるから、館長に ちゃんと つたえるよ。",
 "ここに きてくれて ありがとう！ また あそびに きてね。ひょえっ、さいごまで よんでくれたの？ えへへ……うれしいな。"
 ]},
 oko:{title:"ちょっと！ ボンペディアに来たなら",p:[
 "アタシは おこボン！ よく来たわね。せっかく来たんだから、ボン界のことを ちゃんと見ていきなさいよ。べ、別に待ってたわけじゃないけど！",
 "ここは ボン界のことをまとめた資料室よ。寄付を集めたり、広告を出したりはしてないわ。変な心配はしなくていいから、安心して読みなさい。",
 "「ここが間違ってる」「これも載せて」「このボンが好き！」っていう意見があったら、遠慮せずに教えなさいよね。そういう声が、この資料室には必要なんだから。",
 "感想や修正案は、XやInstagramのDM、または公式LINEで送って。アタシが館長に伝えておくわ。ちゃんと伝えるんだから、任せなさい！",
 "これからも資料は少しずつ増えていくわ。読んでくれてありがと。……最後まで読んだの？ ふ、ふーん。なかなかやるじゃない。"
 ]},
 niko:{title:"ボンペディアへ ようこそ！",p:[
 "来てくれてありがとう！ わたしは にこボンだよ。ここでは ボン界のことを、いろいろ紹介しているの。ゆっくり見ていってね！",
 "ボンペディアは、ボン界のしくみをまとめた資料室だよ。寄付をお願いしたり、広告を置いたりはしていないから、安心してね。",
 "「ここ、まちがってるよ」「これも載せてほしいな」「このボンが好き！」そんな声を聞かせてもらえたら、とってもうれしいな。みんなの言葉が、この資料室を育ててくれるんだよ。",
 "感想や修正案は、XやInstagramのDM、または公式LINEで送ってね。わたしから館長に届けるよ！",
 "これからも資料は少しずつ増えていくよ。読んでくれてありがとう！ また遊びに来てね。"
 ]},
 mogu:{title:"ボンペディアへ ようこそ",p:[
 "来てくれてありがとう。うちは もぐボンだよ。ここには ボン界のことが たくさん載っているから、のんびり見ていってね。",
 "ボンペディアは、ボン界のしくみをまとめた資料室だよ。寄付を集めたり、広告を置いたりはしていないから、安心してね。",
 "「ここが違うよ」「これも載せてほしいな」「このボンが好き！」っていう声があったら、ぜひ聞かせてね。みんなの声が、この資料室の力になるんだ。",
 "感想や修正案は、XやInstagramのDM、または公式LINEで送ってね。うちから館長に伝えておくよ。",
 "これからも少しずつ資料が増えていくよ。読んでくれてありがとう。また来てね。"
 ]},
 nemu:{title:"ボンペディアへ……ようこそ",p:[
 "僕は ねむボン……。ここまで来てくれて、ありがとう。ボン界のことが、ここに いろいろ まとまっているんだ。",
 "ここは ボン界のしくみをまとめた資料室だよ。寄付を集めたり、広告を置いたりはしていないから……安心してね。",
 "もし「ここが違うよ」とか「これも載せてほしいな」と思ったら、教えてくれるとうれしいな。「このボンが好き」っていう声も、ちゃんと届くよ……。",
 "感想や修正案は、XやInstagramのDM、または公式LINEで送ってね。僕から館長に伝えておくよ……。",
 "資料はこれからも少しずつ増えていくよ。読んでくれてありがとう……。また、ゆっくり見に来てね。"
 ]},
 tere:{title:"ボンペディアへ ようこそ",p:[
 "来てくださって、ありがとうございます。私は てれボンです。ここには、ボン界のことが たくさん まとめられています。",
 "ボンペディアは、ボン界のしくみを紹介する資料室です。寄付をお願いしたり、広告を置いたりはしていませんので、安心してご覧くださいね。",
 "「ここが違っています」「これも載せてほしいです」「このボンが好きです」など、気づいたことや好きなところを教えていただけたら、とてもうれしいです。",
 "感想や修正案は、XやInstagramのDM、または公式LINEで送ってください。私から館長にお伝えしますね。",
 "これからも資料は少しずつ増えていきます。読んでくださって、ありがとうございます。また来てくださいね。"
 ]}
};
if(typeof o!=="undefined"&&o){
 var wc=welcomeCopy[guide]||welcomeCopy.niji,card=o.querySelector(".bpk-card");
 if(card){var wt=card.querySelector("#bpk-t");if(wt)wt.textContent=wc.title;
 var wp=card.querySelectorAll(":scope > p:not(.bpk-k):not(.bpk-lk)");
 wc.p.forEach(function(t,i){if(wp[i])wp[i].textContent=t})}
}
var fav=document.createElement("section");fav.className="bp-favorite";fav.setAttribute("aria-label","推しボン選択");
fav.innerHTML='<div class="bp-favorite-head"><b>推しボン</b><span>案内担当を選ぶ</span></div><div class="bp-favorite-options" role="group" aria-label="推しボンを選択">'+[["niji","にじ"],["oko","おこ"],["hyoe","ひょえ"],["niko","にこ"],["mogu","もぐ"],["nemu","ねむ"],["tere","てれ"]].map(function(x){return '<button type="button" data-bp-fav="'+x[0]+'" aria-pressed="'+(guide===x[0]?'true':'false')+'"><i aria-hidden="true"></i><span>'+x[1]+'</span></button>'}).join("")+'</div><p class="bp-favorite-note" aria-live="polite">現在の案内担当：'+favNames[guide]+'。にじボンは副館長、ほかの6人はおためしバイトなのだ。</p>';
var favHeader=document.querySelector(".bpw-main header#top");if(favHeader)favHeader.insertAdjacentElement("afterend",fav);
var modalFav=null;if(typeof o!=="undefined"&&o){modalFav=fav.cloneNode(true);modalFav.classList.add("bp-favorite-modal");var modalCard=o.querySelector(".bpk-card");if(modalCard)modalCard.appendChild(modalFav)}
function updateFav(root,id){if(!root)return;root.querySelectorAll("[data-bp-fav]").forEach(function(b){b.setAttribute("aria-pressed",b.getAttribute("data-bp-fav")===id?"true":"false")});var note=root.querySelector(".bp-favorite-note");if(note)note.textContent="現在の案内担当："+favNames[id]+"。にじボンは副館長、ほかの6人はおためしバイトなのだ。"}
function setFavorite(id){if(!favNames[id])return;guide=id;try{localStorage.setItem("bp-favorite-bon",id)}catch(e){}applyGuide(id);updateFav(fav,id);updateFav(modalFav,id)}
[fav,modalFav].forEach(function(root){if(root)root.querySelectorAll("[data-bp-fav]").forEach(function(b){b.addEventListener("click",function(){setFavorite(b.getAttribute("data-bp-fav"))})})});
var mn=document.querySelector(".bpw-main"),hd=mn&&mn.querySelector("header#top");if(mn&&!mn.querySelector(".bpa-box")){var w=document.createElement("div");w.className="bpa-wrap";w.innerHTML='<div class="bpa-box"><span class="bpa-i" aria-hidden="true">✎</span><div><b>この項目は、書きかけです。</b> ボン界の設定は、館長が少しずつ書き足しています。内容は今後、変わることがあります。</div></div><div class="bpa-box bpa-s"><span class="bpa-i" aria-hidden="true">☑</span><div><b>出典：</b> この項目の出典は、館長の公式設定です。</div></div>';if(hd&&hd.nextSibling)hd.parentNode.insertBefore(w,hd.nextSibling);else mn.insertBefore(w,mn.firstChild)}
var g=document.querySelector(".bp-guide");if(g&&!g.querySelector("details.bpf-g")){var t=g.querySelector("b.t"),ol=g.querySelector("ol");if(t&&ol){var d=document.createElement("details");d.className="bpf-g";var s=document.createElement("summary");s.textContent=t.textContent;var dv=document.createElement("div");dv.appendChild(ol);d.appendChild(s);d.appendChild(dv);t.remove();g.insertBefore(d,g.firstChild)}}
}catch(e){}},300)})})();
