/* bonhouse_nav.js v2257: 食品庫・洗濯洗面所も含む、おうちの移動メニュー */
(function(){
"use strict";
function $(i){return document.getElementById(i)}
var P=[["living","🛋 居間"],["kitchen","🍳 台所"],["dining","🍽 ダイニング"],["pantry","🥫 食品庫"],["laundry","🧺 洗濯・洗面所"],["bath","🛁 おふろ"],["genkan","🚪 げんかん"],["niwa","🌿 にわ・縁側"],["shosai","📚 書斎"]];
function build(){
  var room=$("ohRoom");if(!room||$("ohWhere"))return;
  var box=document.createElement("details");box.id="ohWhere";box.className="ohwhere";
  box.innerHTML='<summary>おうちの ほかの ばしょへ いく</summary><div class="ohwb"></div>';
  var wb=box.querySelector(".ohwb");
  P.forEach(function(p){var b=document.createElement("button");b.type="button";b.className="ohbtn ghost";b.textContent=p[1];b.dataset.room=p[0];
    b.addEventListener("click",function(){go(p[0])});wb.appendChild(b)});
  var pick=$("ohPick");if(pick&&pick.parentNode)pick.parentNode.insertBefore(box,pick);else room.appendChild(box);
}
function go(id){
  var back=$("ohBack");if(back)back.click();
  var n=0;(function t(){
    var tab=document.querySelector('#bhRooms button[data-room="'+id+'"]');var sel=$("ohSel");
    if(tab&&sel&&!sel.hidden){tab.click();var st=$("hmBox")||$("hmSt");if(st&&st.scrollIntoView)st.scrollIntoView({block:"start",behavior:"smooth"});return}
    if(n++<20)setTimeout(t,150)})();
}
var css=document.createElement("style");css.textContent=".ohwhere{margin:6px 0 8px;border:2px solid var(--khaki,#55602A);border-radius:12px;background:var(--card,#FFF8EA);padding:4px 10px}.ohwhere summary{cursor:pointer;font-weight:700;padding:6px 0}.ohwb{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;padding:4px 0 8px}.ohwb .ohbtn{min-height:44px;padding:6px 4px;font-size:13px}";document.head.appendChild(css);
css.textContent+="body:has(#ohRoom:not([hidden])) #ohRoom>#ohWhere{grid-row:7!important;grid-column:1/-1!important}body:has(#ohRoom:not([hidden])) #ohRoom>.ohtimel{grid-row:8!important}";
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",build);else build();
})();
