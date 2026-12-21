/* bonhome_logo.js v1: おうちの いちばん上に ロゴ。おすと ホームへ。あわせて、ダーク設定+推しボン色でも 文字が うすく ならない ように 直す */
(function(){
"use strict";
var css=document.createElement("style");
css.textContent="#hmLogo{display:flex;align-items:center;justify-content:center;gap:10px;margin:8px auto 4px;padding:6px 14px;min-height:48px;max-width:420px;border:2px solid #55602A;border-radius:999px;background:#FFF8EA;color:#2E241C;text-decoration:none;font-weight:700;font-size:18px;line-height:1.2;-webkit-tap-highlight-color:transparent;cursor:pointer;box-shadow:0 3px 0 rgba(85,96,42,.25)}#hmLogo img{width:34px;height:34px;border-radius:50%;object-fit:cover;flex:none}#hmLogo small{display:block;font-size:10px;letter-spacing:.12em;opacity:.7;font-weight:400}#hmLogo.inbar{margin:0 !important;flex:1 1 auto;min-width:0;max-width:none;padding:2px 8px;min-height:44px;gap:6px;font-size:13px;box-shadow:none;border-width:2px}#hmLogo.inbar img{width:28px;height:28px}#hmLogo.inbar small{font-size:8px;letter-spacing:.06em}#hmLogo.inbar span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0}#hmLogo:active{transform:translateY(2px);box-shadow:none}"+
"html.oh-only.oh-only[data-bm-theme] body main :is(h1,h2,h3,h4,h5,p,li,dd,dt,summary,label,small,strong,em,b,figcaption,.sm,.rnaway):not(button *):not(#hmLogo *){color:#2E241C!important;text-shadow:none!important}";
document.head.appendChild(css);
function $(i){return document.getElementById(i)}
function home(e){
  if(e)e.preventDefault();
  var room=$("ohRoom"),back=$("ohBack");
  try{if(room&&!room.hidden&&back)back.click()}catch(x){}
  var n=0;(function t(){var b=$("hmN-home");if(b){b.click();window.scrollTo(0,0);return}if(n++<10)setTimeout(t,120);else{window.scrollTo(0,0)}})();
}
function build(){
  if($("hmLogo"))return;
  var main=document.querySelector("main");if(!main)return;
  var a=document.createElement("a");a.id="hmLogo";a.href="#";a.setAttribute("aria-label","居間へ もどる");
  a.innerHTML='<img src="bc_logo_s.webp" alt="" width="34" height="34"><span><small>BON CREATIONS</small>ボンたちのおうち</span>';
  a.addEventListener("click",home);
  main.insertBefore(a,main.firstChild);
  var n=0;(function mv(){var bk=document.querySelector('button[aria-label="もどる"]');var bar=bk&&bk.parentElement;
    if(bar&&bar.children.length>=2&&bar.contains(bk)){a.classList.add("inbar");bar.insertBefore(a,bar.lastElementChild);return}
    if(n++<30)setTimeout(mv,200)})();
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",build);else build();
})();
(function(){var st=document.createElement("style");st.textContent="#hmN-care{display:none!important}button[aria-label='せってい']{display:none!important}html.oh-only #hmN-oshi{display:none!important}";document.head.appendChild(st)})();
(function(){var NM={oko:"おこ",niko:"にこ",hyoe:"ひょえ",mogu:"もぐ",nemu:"ねむ",tere:"てれ",niji:"にじ"};
function cur(){var o="";try{var a=JSON.parse(localStorage.getItem("bm-oshis")||"[]");o=(a&&a[0])||localStorage.getItem("bm-oshi")||""}catch(e){}return NM[o]?o:""}
function upd(){var b=document.getElementById("hmN-oshi");if(!b)return false;var o=cur();var ic='\u2B50',lb="推しボン";if(o){ic='<img src="icon_bc2_'+o+'_s.png" alt="" width="24" height="24" style="border-radius:50%;display:block">';lb=NM[o]+"ボン"}
b.innerHTML='<span class="i2" aria-hidden="true">'+ic+'</span><span>'+lb+'</span>';return true}
var n=0;(function t(){if(!upd()&&n++<20)setTimeout(t,150)})();
window.addEventListener("bm:oshi-change",function(){setTimeout(upd,50)});window.addEventListener("storage",upd);
document.addEventListener("click",function(){setTimeout(upd,80)},true)})();
(function(){var st=document.createElement("style");st.textContent=".hmb{width:14.5%!important}.hmb .bd{display:none!important}";document.head.appendChild(st);
var M={"☀️":"あさ","✨":"きらきら","🌙":"ねむい","🌸":"ほっこり","🍙":"おなか","🍳":"りょうり","🍵":"おちゃ","🎤":"うた","🎵":"ふんふん","🎸":"ギター","🎹":"ピアノ","👀":"じー","👋":"やあ","💃":"ダンス","💢":"むっ","💤":"すやぁ","💪":"がんば","📓":"メモ","📖":"よみもの","📚":"ほん","📝":"かきもの","📺":"テレビ","🔭":"ほし","🖼️":"え","😊":"にこ","😋":"おいし","😌":"ほっ","😪":"うとうと","😳":"あわわ","🛋️":"ごろん","🤔":"うーん","🧸":"ぬいぐるみ","🧼":"きれい","🪴":"はちうえ","🍼":"ミルク","😭":"ふにゃ","😢":"しょぼん","🚶":"おでかけ","💬":"おしゃべり","♪":"ふんふん","♡":"すき","★":"やった","⭐":"やった","🏠":"おうち","💡":"ひらめき","❤️":"すき","💕":"すき","😴":"ぐぅ","🥱":"ふぁ〜","😡":"むっ","😠":"むっ","😆":"わーい","😄":"わーい","😁":"わーい","🥺":"うるうる","😅":"あはは","🤤":"じゅる","🍡":"おやつ","🍪":"おやつ","🧁":"おやつ","☕":"おちゃ","🎮":"ゲーム","🧹":"そうじ","🧺":"せんたく","🛁":"おふろ","🍚":"ごはん","🍱":"ごはん","🥣":"ごはん","💭":"……","❓":"？","❗":"！","❔":"？","❕":"！"};
function fix(bd){var t=bd.textContent;if(!t||bd.__fx===t)return;var k=t.trim().replace(/\ufe0f/g,"");var out=M[t.trim()]||M[k]||M[k+"\ufe0f"];
if(!out&&/^[^\u3040-\u30ff\u4e00-\u9fffA-Za-z0-9]+$/.test(t.trim())&&t.trim().length<=6&&/[^\u0000-\u00ff]/.test(t))out="…";
if(out){bd.__fx=out;bd.textContent=out}}
function scan(){document.querySelectorAll(".hmb .bd").forEach(fix)}
var mo=new MutationObserver(function(){scan()});
function start(){scan();mo.observe(document.body,{childList:true,subtree:true,characterData:true})}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",start);else start()})();
(function(){var RE=/[\u2600-\u27BF\u2B50\u{1F000}-\u{1FAFF}\uFE0F]+\s?/gu,busy=0;
function clean(){var l=document.getElementById("hmLog");if(!l||busy)return;busy=1;var w=document.createTreeWalker(l,NodeFilter.SHOW_TEXT),n;while(n=w.nextNode()){if(RE.test(n.nodeValue)){RE.lastIndex=0;n.nodeValue=n.nodeValue.replace(RE,"")}RE.lastIndex=0}busy=0}
function start(){clean();new MutationObserver(clean).observe(document.body,{childList:true,subtree:true,characterData:true})}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",start);else start()})();
(function(){var cv=document.createElement("canvas"),cx=cv.getContext("2d",{willReadFrequently:true}),redo=0;
function opaque(img,x,y){try{var r=img.getBoundingClientRect();if(!r.width||!img.naturalWidth)return true;var u=(x-r.left)/r.width,v=(y-r.top)/r.height;if(u<0||u>1||v<0||v>1)return false;
var fit=getComputedStyle(img).objectFit;cv.width=1;cv.height=1;cx.clearRect(0,0,1,1);var nw=img.naturalWidth,nh=img.naturalHeight,sx=Math.min(nw-1,Math.floor(u*nw)),sy=Math.min(nh-1,Math.floor(v*nh));
cx.drawImage(img,sx,sy,1,1,0,0,1,1);return cx.getImageData(0,0,1,1).data[3]>40}catch(e){return true}}
document.addEventListener("click",function(e){if(redo||!e.isTrusted)return;var hb=e.target&&e.target.closest&&e.target.closest(".hmb");if(!hb)return;
var els=document.elementsFromPoint(e.clientX,e.clientY),pick=null;
for(var i=0;i<els.length;i++){var h=els[i].closest&&els[i].closest(".hmb");if(!h||h.offsetParent===null)continue;var im=h.querySelector("img");if(!im||opaque(im,e.clientX,e.clientY)){pick=h;break}}
if(pick&&pick!==hb){e.stopPropagation();e.preventDefault();redo=1;try{pick.click()}finally{redo=0}}},true)})();
(function(){function bb(){try{return window.BonBaby&&BonBaby.saved()}catch(e){return false}}
function upd(){var r=document.getElementById("ohRoom");if(!r||r.hidden)return;var on=/^#hyoe/.test(location.hash)||(document.getElementById("ohName")&&/ひょえ/.test(document.getElementById("ohName").textContent));
var b=document.getElementById("hmBabyTgl");if(!on){if(b&&!b.hidden)b.hidden=true;return}
if(!b){b=document.createElement("button");b.type="button";b.id="hmBabyTgl";b.style.cssText="display:block;margin:8px auto;padding:10px 14px;min-height:44px;border:2px solid #55602A;border-radius:12px;background:#FFF8EA;color:#2E241C;font:inherit;font-weight:700;cursor:pointer";
b.addEventListener("click",function(){try{if(bb()){BonBaby.save(false)}else{BonBaby.save(true);if(BonBaby.start)BonBaby.start()}}catch(e){}location.reload()});
var a=document.getElementById("bhRoomLife")||document.getElementById("ohSay");if(a&&a.parentNode)a.parentNode.insertBefore(b,a.nextSibling);else r.appendChild(b)}
var tx=bb()?"ひょえボンを つうじょうに もどす":"ひょえボンを ほやほやに する";if(b.hidden)b.hidden=false;if(b.textContent!==tx)b.textContent=tx}
var mo=new MutationObserver(function(){upd()});
function start(){upd();mo.observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:["hidden"]});window.addEventListener("hashchange",upd)}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",start);else start()})();
(function(){var C={oko:["#E0463C","#FFEAE7"],niko:["#F2B92C","#FFF7D9"],hyoe:["#3F7BE0","#E4EEFF"],mogu:["#3FA764","#E5F6EA"],nemu:["#8B5CC4","#EEE6FA"],tere:["#EE7FA8","#FFE9F1"],niji:["#8E6BD8","#FFE9F2"]};
function paint(){var r=document.getElementById("ohRoom"),s=document.getElementById("ohSay");if(!s)return;var m=/^#(oko|niko|hyoe|mogu|nemu|tere|niji)/.exec(location.hash),c=m&&C[m[1]];
if(r&&!r.hidden&&c){s.style.setProperty("border-color",c[0],"important");s.style.setProperty("background",c[1],"important");s.style.setProperty("color","#2E241C","important")}else{s.style.removeProperty("border-color");s.style.removeProperty("background");s.style.removeProperty("color")}}
var mo=new MutationObserver(paint);function start(){paint();mo.observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:["hidden"]});window.addEventListener("hashchange",paint)}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",start);else start()})();






