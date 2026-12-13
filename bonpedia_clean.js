(function(){function R(f){if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",f);else f()}
R(function(){setTimeout(function(){try{
var k=document.querySelector(".bpw-kifu");if(k)k.remove();
var seen=false;try{seen=sessionStorage.getItem("bp-kifu-s-v1653")==="1"}catch(e){}/* アプリを開いた最初の一度だけ表示 */
if(!seen){var o=document.createElement("div");o.className="bpk-ov";o.setAttribute("role","dialog");o.setAttribute("aria-modal","true");o.setAttribute("aria-labelledby","bpk-t");
 o.innerHTML='<div class="bpk-card"><button type="button" class="bpk-x" aria-label="とじる">×</button><p class="bpk-k">BONPEDIA</p><h2 id="bpk-t">ぼんぺでぃあに きてくれて ありがとう！</h2><p>ひょえっ！ ボンペディアに きてくれたの？ ボンは ひょえボンだよ。ここには ボン界のことが いっぱい あるんだ。さいごまで 見てくれたら うれしいな。</p><p>ここは ボン界の ことを まとめた しりょうしつなんだって。お金を ちょうだいって いうところじゃないよ。こうこくも ないんだ。だから あんしんしてね……！</p><p>もし「ここ ちがうよ」とか「これも のせて！」って 思ったら、教えてほしいな。それから「この ボンが すき！」っていうのも 聞きたいよ。ボン、そういう おはなし だいすきなんだ。</p><p>かんそうや おねがいは、Xや Instagramの DM、または 公式LINEで おくってね。ボンだけじゃ なおせないことも あるから、にじボンに ちゃんと つたえるよ。</p><p>ここに きてくれて ありがとう！ また あそびに きてね。ひょえっ、さいごまで よんでくれたの？ えへへ……うれしいな。</p><p class="bpk-lk"><a href="https://x.com/BON_CREATIONS" target="_blank" rel="noopener">X(旧Twitter)で おくる</a><a href="https://www.instagram.com/bon__creations/" target="_blank" rel="noopener">Instagramで おくる</a><a href="https://lin.ee/yPpzqLO" target="_blank" rel="noopener">公式LINEで おくる</a></p><button type="button" class="bpk-c">あとで 読む(とじる)</button></div>';
 document.body.appendChild(o);try{sessionStorage.setItem("bp-kifu-s-v1653","1")}catch(e){}var pv=document.body.style.overflow;document.body.style.overflow="hidden";
 function cl(){try{sessionStorage.setItem("bp-kifu-s-v1653","1")}catch(e){}document.body.style.overflow=pv;o.remove();document.removeEventListener("keydown",kd)}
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
  niji:"うむ、ボン界の記録庫へようこそ。暮らしや文化、歴史まで、気になる資料をめぐってみるがよい。",
  hyoe:"ここには、ボン界のことが、いろいろ載っているよ。気になるところを、ゆっくり見てみてね。ボンも、いっしょに見るよ……。",
  oko:"ボン界のことなら、アタシに聞きなさいよ。目次や検索で気になるものを探して、見ていけばいいわ。",
  niko:"ボン界のことが、たくさん集まっているよ！ 気になるものを見つけたら、いっしょに読もうね！",
  mogu:"ボン界のことが、いろいろ載っているよ〜。気になるところから、のんびり見ていってね〜。",
  nemu:"ボン界のことが、ここにまとまっているよ……。急がなくていいから、気になるところを読んでみてね……。",
  tere:"ボン界のことが、いろいろとまとめられています。どうぞ、気になるところから、ご覧になってくださいね……。"
 };
 if(lead)lead.textContent=guideLead[guide]||guideLead.niji;
/* はじめの手紙も、選ばれたボン本人の口調に切り替える */
var welcomeCopy={
  niji:{title:"Bonpediaへ ようこそ",p:[
  "うむ、よく来たな。副館長のにじボンである。ここには、ボン界の暮らしや文化、歴史を記した資料が集まっておる。",
  "目次から分野を選ぶもよし、検索欄で気になる言葉を探すもよし。まずは興味のあるところから見ていくがよい。",
  "もし資料に誤りを見つけたり、「これも載せてほしい」と思ったりしたら、知らせてくれると助かる。読んだ感想も歓迎であるぞ。",
  "感想や修正案は、XやInstagramのDM、または公式LINEから送ってくれ。我輩から館長どのへ、きちんと届けるゆえな。",
  "では、ゆるりと資料をめぐるがよい。思いがけぬ発見があるかもしれぬぞ。うむ！"
  ]},
  hyoe:{title:"ぼんぺでぃあに きてくれて ありがとう！",p:[
  "ひょえっ！ ボンペディアに きてくれたの？ ボンは ひょえボンだよ。ここには ボン界のことが いっぱい あるんだ。さいごまで 見てくれたら うれしいな。",
  "ここは ボン界の ことを まとめた しりょうしつなんだって。お金を ちょうだいって いうところじゃないよ。こうこくも ないんだ。だから あんしんしてね……！",
  "もし「ここ ちがうよ」とか「これも のせて！」って 思ったら、教えてほしいな。それから「この ボンが すき！」っていうのも 聞きたいよ。ボン、そういう おはなし だいすきなんだ。",
  "かんそうや おねがいは、Xや Instagramの DM、または 公式LINEで おくってね。ボンだけじゃ なおせないことも あるから、にじボンに ちゃんと つたえるよ。",
  "ここに きてくれて ありがとう！ また あそびに きてね。ひょえっ、さいごまで よんでくれたの？ えへへ……うれしいな。"
  ]},
  oko:{title:"ちょっと！ Bonpediaに来たなら",p:[
  "アタシは、おこボンよ。来てくれたなら、ボン界のことを見ていきなさい。せっかく資料がそろっているんだからね！",
  "目次から気になる分野を選ぶか、検索欄で記事を探せばいいわ。迷ったら、まずは知りたい言葉を入れてみなさいよ。",
  "「ここが違う」「これも載せて」って意見があったら、遠慮せずに教えなさい。ちゃんと確認するんだから。",
  "感想や修正案は、XやInstagramのDM、または公式LINEから送って。アタシがにじボンに伝えておくわ。",
  "読んでくれてありがと。……最後まで見ていきなさいよね。べ、別に引き止めてるわけじゃないわ！"
  ]},
  niko:{title:"Bonpediaへ ようこそ！",p:[
  "来てくれてありがとう！ わたしは、にこボンだよ。ここには、ボン界のことがたくさん集まっているの。",
  "目次から好きな分野を見てもいいし、検索欄で気になる言葉を探してもいいよ。いろんな記事を見てみてね！",
  "「ここ、まちがってるよ」とか「これも載せてほしいな」とか、気づいたことがあったら教えてね。わたし、みんなの声を聞くのが好きなんだ！",
  "感想や修正案は、XやInstagramのDM、または公式LINEから送ってね。わたしからにじボンに届けるよ！",
  "読んでくれてありがとう！ まだまだ資料は増えていくよ。また、いっしょに見ようね！"
  ]},
  mogu:{title:"Bonpediaへ ようこそ〜",p:[
  "来てくれてありがとう〜。うちは、もぐボンだよ〜。ここには、ボン界のことが、たくさん載っているんだ〜。",
  "目次から気になるところを見てもいいし、検索欄で言葉を探してもいいよ〜。あわてず、のんびり見ていってね〜。",
  "「ここが違うよ〜」とか「これも載せてほしいな〜」ってことがあったら、教えてね〜。みんなの声が、資料室の力になるんだよ〜。",
  "感想や修正案は、XやInstagramのDM、または公式LINEから送ってね〜。うちからにじボンに伝えておくよ〜。",
  "読んでくれてありがとう〜。おなかがすいたら、ひと休みしてからまた見に来てね〜。"
  ]},
  nemu:{title:"Bonpediaへ……ようこそ",p:[
  "僕は、ねむボン……。来てくれて、ありがとう。ここには、ボン界のことが、いろいろまとまっているんだ。",
  "目次から見たい分野を選んでもいいし、検索欄で言葉を探してもいいよ……。急がなくて大丈夫。",
  "もし、気づいたことや載せてほしいことがあったら、教えてくれるとうれしいな……。感想も、ちゃんと届くよ。",
  "感想や修正案は、XやInstagramのDM、または公式LINEから送ってね。僕からにじボンに伝えておくよ……。",
  "読んでくれてありがとう……。また、ゆっくり見に来てね。"
  ]},
  tere:{title:"Bonpediaへ ようこそ",p:[
  "来てくださって、ありがとうございます。私は、てれボンです。ここには、ボン界のことが、たくさんまとめられています。",
  "目次から分野を選んだり、検索欄で言葉を探したりできます。どうぞ、ご自分のペースでご覧くださいね。",
  "もし、間違いや気になるところを見つけたら、教えていただけるとうれしいです。「これも載せてほしい」というご希望も、お待ちしています。",
  "感想や修正案は、XやInstagramのDM、または公式LINEから送ってください。私からにじボンにお伝えしますね。",
  "読んでくださって、ありがとうございます。また来ていただけたら、うれしいです……。"
  ]}
 };
 if(typeof o!=="undefined"&&o){
 var wc=welcomeCopy[guide]||welcomeCopy.niji,card=o.querySelector(".bpk-card");
 if(card){var wt=card.querySelector("#bpk-t");if(wt)wt.textContent=wc.title;
 var wp=card.querySelectorAll(":scope > p:not(.bpk-k):not(.bpk-lk)");
 wc.p.forEach(function(t,i){if(wp[i])wp[i].textContent=t})}
}
var fav=document.createElement("section");fav.className="bp-favorite";fav.setAttribute("aria-label","推しボン選択");
fav.innerHTML='<div class="bp-favorite-head"><b>推しボン</b><span>案内担当を選ぶ</span></div><div class="bp-favorite-options" role="group" aria-label="推しボンを選択">'+[["niji","にじ"],["oko","おこ"],["hyoe","ひょえ"],["niko","にこ"],["mogu","もぐ"],["nemu","ねむ"],["tere","てれ"]].map(function(x){return '<button type="button" data-bp-fav="'+x[0]+'" aria-pressed="'+(guide===x[0]?'true':'false')+'"><i aria-hidden="true"></i><span>'+x[1]+'</span></button>'}).join("")+'</div><p class="bp-favorite-note" aria-live="polite">現在の案内担当：'+favNames[guide]+'。にじボンは副館長。案内担当は、選んだボンに切り替わるのだ。</p>';
var favHeader=document.querySelector(".bpw-main header#top");if(favHeader)favHeader.insertAdjacentElement("afterend",fav);
var modalFav=null;if(typeof o!=="undefined"&&o){modalFav=fav.cloneNode(true);modalFav.classList.add("bp-favorite-modal");var modalCard=o.querySelector(".bpk-card");if(modalCard)modalCard.appendChild(modalFav)}
function updateFav(root,id){if(!root)return;root.querySelectorAll("[data-bp-fav]").forEach(function(b){b.setAttribute("aria-pressed",b.getAttribute("data-bp-fav")===id?"true":"false")});var note=root.querySelector(".bp-favorite-note");if(note)note.textContent="現在の案内担当："+favNames[id]+"。にじボンは副館長。案内担当は、選んだボンに切り替わるのだ。"}
function setFavorite(id){if(!favNames[id])return;guide=id;try{localStorage.setItem("bp-favorite-bon",id)}catch(e){}applyGuide(id);updateFav(fav,id);updateFav(modalFav,id)}
[fav,modalFav].forEach(function(root){if(root)root.querySelectorAll("[data-bp-fav]").forEach(function(b){b.addEventListener("click",function(){setFavorite(b.getAttribute("data-bp-fav"))})})});
var mn=document.querySelector(".bpw-main"),hd=mn&&mn.querySelector("header#top");if(mn&&!mn.querySelector(".bpa-box")){var w=document.createElement("div");w.className="bpa-wrap";w.innerHTML='<div class="bpa-box"><span class="bpa-i" aria-hidden="true">✎</span><div><b>この項目は、書きかけです。</b> ボン界の設定は、館長が少しずつ書き足しています。内容は今後、変わることがあります。</div></div><div class="bpa-box bpa-s"><span class="bpa-i" aria-hidden="true">☑</span><div><b>出典：</b> この項目の出典は、館長の公式設定です。</div></div>';if(hd&&hd.nextSibling)hd.parentNode.insertBefore(w,hd.nextSibling);else mn.insertBefore(w,mn.firstChild)}
var g=document.querySelector(".bp-guide");if(g&&!g.querySelector("details.bpf-g")){var t=g.querySelector("b.t"),ol=g.querySelector("ol");if(t&&ol){var d=document.createElement("details");d.className="bpf-g";var s=document.createElement("summary");s.textContent=t.textContent;var dv=document.createElement("div");dv.appendChild(ol);d.appendChild(s);d.appendChild(dv);t.remove();g.insertBefore(d,g.firstChild)}}
}catch(e){}},300)})})();
