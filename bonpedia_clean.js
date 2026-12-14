(function(){function R(f){if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",f);else f()}
R(function(){setTimeout(function(){try{var vm=document.querySelector('meta[name="site-version"]'),vs=vm&&vm.content.match(/-(\d+)$/),vd=document.querySelector(".bp-home-version");if(vs&&vd)vd.textContent="v"+vs[1];
var k=document.querySelector(".bpw-kifu");if(k)k.remove();
var seen=false;try{seen=sessionStorage.getItem("bp-kifu-s-v1666")==="1"}catch(e){}/* アプリを開いた最初の一度だけ表示 */
if(!seen){var o=document.createElement("div");o.className="bpk-ov";o.setAttribute("role","dialog");o.setAttribute("aria-modal","true");o.setAttribute("aria-labelledby","bpk-t");
 o.innerHTML='<div class="bpk-card"><button type="button" class="bpk-x" aria-label="とじる">×</button><p class="bpk-k">BONPEDIA</p><h2 id="bpk-t">ひょえっ！ ボンペディアだ！</h2><p>ボンね、ここには、ボン界のことが、たくさん集まっているんだ。知らないことを見つけると、なんだか、わくわくするよ。いっしょに、のぞいてみよう……！</p><p>目次から、気になるところを選べるよ。ことばを探したいときは、上の検索も使えるんだって。ボンも、迷子にならないように、ゆっくり見ていくね。</p><p>ここは、無料で読める資料室なんだ。広告もないから、安心してね。……えっ、お金を払うの？ いらないんだよ。ひょえっ！</p><p>「ここ、ちがうかも」とか「これも知りたいな」って思ったら、教えてね。ボンだけじゃ直せないこともあるから、館長にちゃんと伝えるよ。</p><p>来てくれて、ありがとう。また、いっしょに読もうね。気になることが見つかったら、ボンにも教えて……！</p><p class="bpk-lk"><a href="https://x.com/BON_CREATIONS" target="_blank" rel="noopener">X(旧Twitter)で おくる</a><a href="https://www.instagram.com/bon__creations/" target="_blank" rel="noopener">Instagramで おくる</a><a href="https://lin.ee/yPpzqLO" target="_blank" rel="noopener">公式LINEで おくる</a></p><button type="button" class="bpk-c">あとで 読む(とじる)</button></div>';
 document.body.appendChild(o);try{sessionStorage.setItem("bp-kifu-s-v1666","1")}catch(e){}var pv=document.body.style.overflow;document.body.style.overflow="hidden";
 function cl(){try{sessionStorage.setItem("bp-kifu-s-v1666","1")}catch(e){}document.body.style.overflow=pv;o.remove();document.removeEventListener("keydown",kd)}
 function kd(e){if(e.key==="Escape")cl()}
 document.addEventListener("keydown",kd);o.querySelector(".bpk-x").addEventListener("click",cl);o.querySelector(".bpk-c").addEventListener("click",cl);
 o.addEventListener("click",function(e){if(e.target===o)cl()});o.querySelector(".bpk-x").focus()}
/* 推しボン選択: 保存した担当を全ページで使う */
var guide="niji";try{guide=localStorage.getItem("bp-favorite-bon")||"niji"}catch(e){}
if(!/^(oko|niko|hyoe|mogu|nemu|tere|niji)$/.test(guide))guide="niji";
var favNames={oko:"おこボン",hyoe:"ひょえボン",niko:"にこボン",mogu:"もぐボン",nemu:"ねむボン",tere:"てれボン",niji:"にじボン"};
function applyGuide(id){["oko","niko","hyoe","mogu","nemu","tere","niji"].forEach(function(x){document.body.classList.remove("bpk-font-"+x)});document.body.classList.add("bpk-font-"+id)}
function applyLogoGuide(id){var logo=document.querySelector(".bp-logo-display");if(!logo)return;var names={oko:"bonpedia_logo_oko.png",hyoe:"bonpedia_logo_hyoe.png",niko:"bonpedia_logo_niko.png",mogu:"bonpedia_logo_mogu.png",nemu:"bonpedia_logo_nemu.png",tere:"bonpedia_logo_tere.png",niji:"bonpedia_logo_niji.png"};var colors={oko:"#C8402F",hyoe:"#2F3B7C",niko:"#E0A21F",mogu:"#3F7B4C",nemu:"#7A4DB0",tere:"#D4527F"};var key=/^(oko|hyoe|niko|mogu|nemu|tere|niji)$/.test(id)?id:"niji";logo.src=encodeURI(names[key])+"?v=1714";logo.onerror=function(){logo.onerror=null;logo.src="bonpedia-default-logo.webp?v=1714"};logo.setAttribute("data-bon-color",key);var wrap=logo.closest(".bp-logo-top");if(wrap)wrap.setAttribute("data-bon-color",key);logo.style.setProperty("border-image","none","important");if(key==="niji"){logo.style.setProperty("border-color","transparent","important");logo.style.setProperty("border-image","linear-gradient(90deg,#E94B4B,#E99B36,#E6CF43,#55A86B,#428BCB,#8662B8) 1","important");logo.style.setProperty("box-shadow","inset 0 0 0 4px #F6EFD6,0 0 0 5px rgba(125,105,170,.38)","important")}else{var c=colors[key];logo.style.setProperty("border-color",c,"important");logo.style.setProperty("box-shadow","inset 0 0 0 4px #F6EFD6,0 0 0 5px "+c+"66","important")}}
applyGuide(guide);applyLogoGuide(guide);
var lead=document.querySelector(".wp-lead");
var guideLead={
  niji:"うむ、ボン界の記録庫へようこそ。暮らしや文化、歴史まで、我輩とともに資料をめぐるがよい。",
  hyoe:"ここには、ボン界のことが、いろいろ載っているよ。目次から見たいところを選んでもいいし、気になる言葉を探してもいいんだ。ボンも、いっしょに見ていくね。",
  oko:"ボン界の資料がそろっているわ。目次や検索を使って、気になるものから見ていきなさいよ。",
  niko:"わあ、ボン界のことがいっぱい集まってるよ！ 気になる記事を見つけたら、いっしょに読もうね！",
  mogu:"ボン界のことが、いろいろ載っているよ〜。おなかがすいたら、ひと休みしながら見ていこうね〜。",
  nemu:"ここに、ボン界のことがまとまっているよ……。急がなくていいから、気になるところから読んでみて……。",
  tere:"ボン界のことが、たくさんまとめられています。どうぞ、気になるところから、ご覧になってくださいね。"
 };
 if(lead)lead.textContent=guideLead[guide]||guideLead.niji;
/* はじめの手紙も、選ばれたボン本人の口調に切り替える */
var welcomeCopy={
  "niji": {
    "title": "うむ、Bonpediaへ ようこそ",
    "p": [
      "我輩は、にじボン。ここはボン界の暮らしや文化、歴史を集めた資料室である。館長どのが記した資料を、我輩も副館長として見守っておるぞ。なお、我輩の威厳まで資料化されているかは、今後の研究課題である。",
      "目次から気になる分野へ進むもよし、検索欄で言葉を探すもよし。順路に決まりはない。そなたの興味の赴くままに巡るがよい。迷子になった場合も、これは知的探検の一種である。たぶん。",
      "ここは無料で閲覧できる資料室である。閲覧料も広告もない。入口で財布を取り出す必要はないぞ。我輩が確認した。実に立派な資料室である。",
      "資料の誤りや、加えてほしい項目に気づいたら知らせてくれ。感想や修正案はX、InstagramのDM、または公式LINEから送るのだ。我輩から館長どのへ届けよう。資料の誤りを見つけるとは、そなたもなかなかの観察眼である。",
      "では、ゆるりと資料をめぐるがよい。思いがけぬ発見が待っておるかもしれぬ。気づけば長居していたとしても、資料室の魅力によるものであろう。うむ！"
    ]
  },
  "hyoe": {
    "title": "ひょえっ！ ボンペディアだ！",
    "p": [
      "ボンね、ここには、ボン界のことが、たくさん集まっているんだ。知らないことを見つけると、なんだか、わくわくするよ。いっしょに、のぞいてみよう……！",
      "目次から、気になるところを選べるよ。ことばを探したいときは、上の検索も使えるんだって。ボンも、迷子にならないように、ゆっくり見ていくね。",
      "ここは、無料で読める資料室なんだ。広告もないから、安心してね。……えっ、お金を払うの？ いらないんだよ。ひょえっ！",
      "「ここ、ちがうかも」とか「これも知りたいな」って思ったら、教えてね。ボンだけじゃ直せないこともあるから、館長にちゃんと伝えるよ。",
      "来てくれて、ありがとう。また、いっしょに読もうね。気になることが見つかったら、ボンにも教えて……！"
    ]
  },
  "oko": {
    "title": "ちょっと！ 来たなら見ていきなさいよ！",
    "p": [
      "アタシは、おこボンよ。ここにはボン界の資料がいろいろそろってるわ。せっかく来たんだから、気になるものくらい見ていきなさいよね。べ、別に案内したくて待ってたわけじゃないんだから！",
      "目次から選んでもいいし、検索欄で探してもいいわ。ここは無料で読めるし、広告も出ないから安心しなさい。財布を出しかけた？ しまいなさいよ、入館料なんてないわ！",
      "間違いや、載せてほしいことがあったら教えなさい。ちゃんと確かめるんだから。記事に書いてあるからって、何でも鵜呑みにするんじゃないわよ。資料だって確認は必要なんだからね。",
      "感想や修正案は、XやInstagramのDM、または公式LINEから送って。アタシからにじに伝えておくわ。……伝言くらい、ちゃんとできるわよ。",
      "べ、別に引き止めてるわけじゃないけど……ほかの記事も見ていきなさいよね！ ここまで来て一つだけ読んで帰るなんて、もったいないでしょ！"
    ]
  },
  "niko": {
    "title": "Bonpediaへ ようこそ！",
    "p": [
      "わたしは、にこボンだよ！ 来てくれてありがとう。ここには、ボン界のことがたくさん集まっているの。知らないことも、知っていることも、いっしょに見ていこう！",
      "目次から好きな分野を選んでもいいし、検索欄で気になる言葉を探してもいいよ。無料で読めるし、広告も出ないから安心してね！ つまり、気になる記事を見つけたら、遠慮なくどんどん読めるんだね！",
      "「これってどういうこと？」とか「これも載せてほしいな」と思ったら、教えてね。わたし、みんなのお話を聞くのが好きなんだ！ 質問が増えたら、Bonpediaもますますにぎやかになるね！",
      "感想や修正案は、XやInstagramのDM、または公式LINEから送ってね。わたしからにじちゃんと館長どのに届けるよ！ いいところも、直したいところも、どちらも大切なお便りだよ！",
      "読んでくれてありがとう！ まだまだ資料は増えていくよ。また、いっしょに読もうね！ 記事を読み終えたら、次の記事にもこんにちはって言ってみよう！"
    ]
  },
  "mogu": {
    "title": "Bonpediaへ ようこそ〜",
    "p": [
      "うちは、もぐボンだよ〜。来てくれてありがとう〜。ここには、ボン界のことがいろいろ載っているんだ〜。読む前におなかがすいても、資料室のせいじゃないよ〜。たぶんね〜。",
      "目次から気になるところを見てもいいし、検索欄で言葉を探してもいいよ〜。無料で読めるし、広告も出ないから安心してね〜。記事を探すのに夢中になって、時間を忘れちゃうこともあるかも〜。",
      "「ここ、ちがうかも〜」とか「これも載せてほしいな〜」って思ったら、教えてね〜。うちも、みんなといっしょに確かめるよ〜。資料を読むのも大事だけど、休憩も大事だよ〜。",
      "感想や修正案は、XやInstagramのDM、または公式LINEから送ってね〜。うちからにじさんと館長どのに伝えておくよ〜。おたよりが来たら、きっとみんなよろこぶよ〜。",
      "いっぱい読んだら、おなかもすいちゃうね〜。ひと休みして、また見に来てね〜。記事を読んでおなかがいっぱいになったら……それはそれですごいね〜。"
    ]
  },
  "nemu": {
    "title": "Bonpediaへ……ようこそ",
    "p": [
      "僕は、ねむボン……。ここには、ボン界のことが、いろいろ集まっているよ……。静かな資料室だね……。文字を追っていると、時間もゆっくり流れる気がする……。",
      "目次から見たいところを選んでもいいし、検索欄で言葉を探してもいい……。無料で読めるし、広告も出ないから、安心して……。探している記事が見つかるまで、ゆっくりでいいよ……。",
      "気づいたことや、載せてほしいことがあったら教えて……。僕、ちゃんと聞いているよ……。誤字を見つけたら知らせてね……文字も、たまには寝ぼけるのかもしれない……。",
      "感想や修正案は、XやInstagramのDM、または公式LINEから送ってね。僕からにじさんと館長どのに伝えておくよ……。返事を待つあいだも、焦らなくていいからね……。",
      "ゆっくり読んでいって……。眠くなったら、ひと休みしてね……。僕も少し目を閉じて……いや、案内の途中だったね……。"
    ]
  },
  "tere": {
    "title": "Bonpediaへ ようこそ",
    "p": [
      "来てくださって、ありがとうございます。私は、てれボンです。ここには、ボン界のことが、資料としてまとめられています……。少し緊張しますが、どうぞゆっくりご覧くださいね。",
      "目次から分野を選んだり、検索欄で言葉を探したりできます。無料でご覧いただけますし、広告もありません。安心してお読みくださいね。記事がたくさんあって迷ってしまったら、気になるものからで大丈夫です……。",
      "も、もし間違いや気になるところを見つけたら、教えていただけるとうれしいです。「これも載せてほしい」というご希望も、お聞かせください……。私も確認しますので、どうか遠慮なさらないでくださいね。",
      "感想や修正案は、XやInstagramのDM、または公式LINEから送ってください。私からにじさんと館長どのにお伝えしますね。お便りを送るのは少し勇気がいるかもしれませんが、きっと大切に読んでもらえます……。",
      "読んでくださって、ありがとうございます。……また来ていただけたら、うれしいです。もし次に来たとき、私が少しだけ前より緊張していなかったら……それは、きっと慣れてきたからです。"
    ]
  }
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
function setFavorite(id){if(!favNames[id])return;guide=id;try{localStorage.setItem("bp-favorite-bon",id)}catch(e){}applyGuide(id);applyLogoGuide(id);updateFav(fav,id);updateFav(modalFav,id)}
[fav,modalFav].forEach(function(root){if(root)root.querySelectorAll("[data-bp-fav]").forEach(function(b){b.addEventListener("click",function(){setFavorite(b.getAttribute("data-bp-fav"))})})});
var mn=document.querySelector(".bpw-main"),hd=mn&&mn.querySelector("header#top");if(mn&&!mn.querySelector(".bpa-box")){var w=document.createElement("div");w.className="bpa-wrap";w.innerHTML='<div class="bpa-box"><span class="bpa-i" aria-hidden="true">✎</span><div><b>この項目は、書きかけです。</b> ボン界の設定は、館長が少しずつ書き足しています。内容は今後、変わることがあります。</div></div><div class="bpa-box bpa-s"><span class="bpa-i" aria-hidden="true">☑</span><div><b>出典：</b> この項目の出典は、館長の公式設定です。</div></div>';if(hd&&hd.nextSibling)hd.parentNode.insertBefore(w,hd.nextSibling);else mn.insertBefore(w,mn.firstChild)}
var g=document.querySelector(".bp-guide");if(g&&!g.querySelector("details.bpf-g")){var t=g.querySelector("b.t"),ol=g.querySelector("ol");if(t&&ol){var d=document.createElement("details");d.className="bpf-g";var s=document.createElement("summary");s.textContent=t.textContent;var dv=document.createElement("div");dv.appendChild(ol);d.appendChild(s);d.appendChild(dv);t.remove();g.insertBefore(d,g.firstChild)}}
}catch(e){}},300)})})();
