/* v1132: 「つくった ひと」の 先頭に プロフィールカード(作品数は works_data から数える) */
(function(){try{
var h=document.querySelector("header#top");if(!h)return;var W=window.BON_WORKS||[],c={};W.forEach(function(w){c[w.g]=(c[w.g]||0)+1});
var nv=document.querySelectorAll?0:0;
var d=document.createElement("section");d.className="cpf";d.setAttribute("aria-label","プロフィール");
d.innerHTML='<div class="cpf-top"><img src="icon_round_sakusha.png" alt="" width="76" height="76"><div><h2>BON CREATIONS</h2><p>ボンちゃんの 小さな 博物館を つくっているよ</p></div></div>'+
'<div class="cpf-st"><div><b>'+(c.GAME||0)+'</b><span>ゲーム</span></div><div><b>'+(c.MUSIC||0)+'</b><span>音楽</span></div><div><b>'+W.length+'</b><span>作品</span></div></div>'+
'<div class="cpf-ac"><a class="p" href="https://x.com/BON_CREATIONS" target="_blank" rel="noopener noreferrer">Xを フォロー</a><a href="https://www.instagram.com/bon__creations" target="_blank" rel="noopener noreferrer">Instagram</a></div>';
h.parentNode.insertBefore(d,h.nextSibling);
}catch(e){}})();
