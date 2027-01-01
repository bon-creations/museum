/* トップの バナー枠。ふやしたい ときは BANNERS に 1行 たすだけ。
   読みこむたびに、出せる バナーの なかから 1まいを ランダムで 出す。
   from/to は 表示する 期間(YYYY-MM-DD、どちらも 省略できる)。 */
(function(){"use strict";
var BANNERS=[
 {id:"tsumi",img:"bn_tsumi.webp",w:1800,h:600,alt:"つみつみ九梵城。夜の九梵城に提灯が灯り、積み上がった建物の絵と、ゲームの題字が並ぶバナー。ゲームへ",href:"https://bon-creations.github.io/kowbon/"},
 {id:"hyoe-hoppe",img:"hyoe-hoppe-banner.webp",w:1200,h:675,alt:"ひょえボンが鏡の前で自分のほっぺをむにっと伸ばしているイラスト。ボンのほっぺの記事へ",href:"https://bon-creations.github.io/bonpedia/bp_g3-hoppe.html"},
 {id:"nanabon",img:"nanabon-logo.webp",w:1200,h:675,alt:"架空アニメ企画『ななぼん！～ボンたちのいろどりライフ～』のロゴ。実際のアニメ化予定はありません。特設サイトへ",href:"nanabon.html"},
 {id:"charasong",img:"bn_charasong.webp",w:1200,h:675,alt:"ボンたちの キャラソン。8体のボンが それぞれの うたを うたっているバナー",href:"music.html#allsongs"},
 {id:"song3",img:"bon_wa_hyoebon_koukai_banner.webp?v=3534",w:1200,h:675,alt:"小説『ボンは ひょえボン』公開中。のびのびひょえとほやほやひょえが抱き合う告知バナー。小説へ",href:"novel_song3.html"},
 {id:"funya",img:"bn_funya.webp?v=1848",w:1200,h:675,alt:"ふにゃ ふにゃ の いちにち。ほやほやひょえの「ふにゃ」に、6体のボンがびっくりしているバナー",href:"novel_funya.html"},
 {id:"stamp",img:"bn_stamp.webp",w:1200,h:675,alt:"ボンちゃん LINEスタンプ。LINE STOREで発売中。スマホのトーク画面とカメラロール風のスタンプ一覧のバナー",href:"tenji.html#t-line"},
 {id:"house",img:"bn_house.webp",w:1200,h:675,alt:"ボンたちのおうち。2階建ての家の中で、7体のボンがくつろいでいるバナー",href:"house.html?m=r"},
 {id:"bonpedia",img:"bn_bonpedia.webp",w:1200,h:675,alt:"Bonpedia。ボン界の記録庫。書庫で、にじボンが開いた百科事典を案内しているバナー",href:"bonpedia.html"},
 {id:"wallpaper",img:"bn_wallpaper.webp",w:1200,h:676,alt:"壁紙・アイコン。ボンたちの壁紙とアイコンを飾る、ギャラリー風のバナー",href:"wallpaper.html"},
 {id:"bonchannel",img:"bn_bonchannel.webp",w:1200,h:675,alt:"かんづめちゃんねる。ボンたちの声、あつまってます。みんなのおしゃべりを、こっそり読もう。7体のボンが缶詰を持っているバナー。掲示板へ",href:"https://bon-creations.github.io/bon-bbs/"},
 {id:"bon-plush",img:"33717026-8F2F-47D3-8C3A-1855988F843C.png",w:1536,h:864,alt:"七体のボンぬいぐるみが虹色の「I hope it will come true.」の文字を囲むイメージ",href:"creators.html#cgoal"}
];
var box=document.getElementById("bmBanners");if(!box)return;
var d=new Date(),t=d.getFullYear()+"-"+("0"+(d.getMonth()+1)).slice(-2)+"-"+("0"+d.getDate()).slice(-2);
var ok=BANNERS.filter(function(b){return !((b.from&&t<b.from)||(b.to&&t>b.to))});
if(ok.length)(function(b){
 var a=document.createElement("a");a.href=b.href;a.className="bmbn";a.setAttribute("data-bn",b.id);
 var i=document.createElement("img");i.src=b.img;i.alt=b.alt;i.width=b.w;i.height=b.h;i.loading="lazy";
 a.appendChild(i);if(b.id==="nanabon"){var n=document.createElement("span");n.textContent="架空アニメ企画です。実際のアニメ化予定はありません。";n.style.cssText="display:block;padding:9px 12px;background:#fff0f7;color:#87345f;text-align:center;font-size:14px;font-weight:800;line-height:1.5;border:1px solid #edb5d0;border-radius:0 0 12px 12px";a.appendChild(n);a.setAttribute("aria-label","架空アニメ企画『ななぼん！』。実際のアニメ化予定はありません。特設サイトを見る")}box.appendChild(a)})(ok[Math.floor(Math.random()*ok.length)]);
if(!box.children.length)box.hidden=true;
})();
