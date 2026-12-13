/* Bonpedia random fictional advertisements */
(function(){
  "use strict";
  function placeAd(){
    var grid=document.querySelector(".bp-home-categories");
    if(!grid || grid.querySelector(".bp-random-ad")) return;
    var images=[
      ["B47F8D18-47EA-456F-8413-DF172D6CD6B1.png","ボンのきもちアクセサリー"],
      ["F16C587E-955C-47CA-A56A-AB51DFD8EFFA.png","ミリタリーボン飯"],
      ["F916E545-F536-4FB4-AB98-50102718C3A9.png","いろどり町の名物広告"],
      ["13AA5308-DC20-4704-8B25-B911B220BF0D.png","ボン界のグルメ広告"],
      ["3496C99E-ED44-4405-AF5C-2872B189C8E4.png","ボメリコの巨大バーガー"],
      ["2588D3D3-824D-4FD9-AAB8-0503461D4742.png","世界グルメフェア"],
      ["8DDB38B6-961E-4434-B97A-5C89FB2C19A0.png","梵京のラーメン一梵"],
      ["95AEE982-F48F-4550-8B84-63F7D930364C.png","ボン界の架空商品広告"],
      ["2C74F8FE-A8D1-4D3E-AB69-F7137238075D.png","ボン界の架空商品広告"]
    ];
    var chosen=images[Math.floor(Math.random()*images.length)];
    var cards=Array.prototype.slice.call(grid.querySelectorAll(":scope > .bp-home-cat"));
    if(cards.length<4) return;
    var ad=document.createElement("aside");
    ad.className="bp-random-ad";
    ad.setAttribute("aria-label","広告");
    ad.innerHTML='<span class="bp-random-ad-label">広告</span><a target="_blank" rel="noopener"><img loading="lazy" decoding="async" alt=""></a>';
    var a=ad.querySelector("a"),img=ad.querySelector("img");
    a.href=chosen[0];img.src=chosen[0];img.alt=chosen[1];
    var cap=document.createElement("span");cap.className="bp-random-ad-caption";cap.textContent=chosen[1];ad.appendChild(cap);
    var slot=2+Math.floor(Math.random()*Math.max(1,cards.length-2));
    grid.insertBefore(ad,cards[Math.min(slot,cards.length-1)]);
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",placeAd);else placeAd();
})();
