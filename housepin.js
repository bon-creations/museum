/* おうちを スマホの ホームに おく ボタン + アイコンを 7にんから えらぶ */
(function(){try{
var URLH="https://bon-creations.github.io/museum/house.html?pin=1";
if(matchMedia("(display-mode: standalone)").matches||navigator.standalone){
var hs=document.getElementById("ohSel")||document.querySelector("main")||document.body;
var bx=document.createElement("div");bx.id="ohPinBox";
bx.innerHTML='<button type="button" id="ohPin">📱 おうちを ホームに おく</button><div id="ohPinSel" hidden><p>アプリの 中からは ついか できないんだ。<br>Safariか Chromeで この URLを ひらいてね。</p><p><button type="button" id="ohPinCopy" style="padding:8px 14px;min-height:44px;border-radius:999px;border:2px solid #e0b070;background:#fff;color:#6a4a1a;font:700 13px sans-serif">URLを コピー</button></p><p id="ohPinMsg">ひらくと 「ホームに おく」が すぐ ひらくよ。</p></div>';
var st=document.createElement("style");st.textContent="#ohPinBox{margin:14px auto 6px;text-align:center;max-width:460px}#ohPin{padding:10px 16px;min-height:44px;border-radius:999px;border:2px solid #e0b070;background:#fff7e6;color:#6a4a1a;font:700 14px sans-serif}#ohPinSel{margin-top:8px;padding:10px;border-radius:12px;background:#fff7e6;color:#6a4a1a;font:13px/1.6 sans-serif}#ohPinSel p{margin:4px 0}";
document.head.appendChild(st);
bx.querySelector("#ohPin").onclick=function(){var q=bx.querySelector("#ohPinSel");q.hidden=!q.hidden};
bx.querySelector("#ohPinCopy").onclick=function(){var m=bx.querySelector("#ohPinMsg");try{navigator.clipboard.writeText(URLH).then(function(){m.textContent="コピーしたよ！ ブラウザに はって ひらいてね。"},function(){m.textContent=URLH})}catch(e){m.textContent=URLH}};
hs.appendChild(bx);return}
var IDS=["oko","niko","hyoe","mogu","nemu","tere","niji"],NM={oko:"おこ",niko:"にこ",hyoe:"ひょえ",mogu:"もぐ",nemu:"ねむ",tere:"てれ",niji:"にじ"};
var cur="niko";try{var v=localStorage.getItem("ohPinIcon");if(IDS.indexOf(v)>=0)cur=v}catch(e){}
try{if(window.bmOshi&&bmOshi.chosen()){var o=bmOshi.first();if(IDS.indexOf(o)>=0)cur=o}}catch(e){}/* 推しボン=アイコン(推しが決まっていれば、いつも推しのアイコン) */
var host=document.getElementById("ohSel")||document.querySelector("main")||document.body,dp=null;
var box=document.createElement("div");box.id="ohPinBox";
box.innerHTML='<button type="button" id="ohPin">📱 ホームに おく</button><div id="ohPinSel" hidden><p>ホームの アイコンを えらんでね</p><div id="ohPinRow"></div><p id="ohPinMsg"></p></div>';
var s=document.createElement("style");s.textContent="#ohPinBox{margin:14px auto 6px;text-align:center;max-width:460px}#ohPin{padding:10px 16px;min-height:44px;border-radius:999px;border:2px solid #e0b070;background:#fff7e6;color:#6a4a1a;font:700 14px sans-serif}#ohPinSel{margin-top:8px;padding:10px;border-radius:12px;background:#fff7e6;color:#6a4a1a;font:13px/1.6 sans-serif}#ohPinSel p{margin:4px 0}#ohPinRow{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:8px 0}#ohPinRow button{width:52px;height:52px;padding:0;border:3px solid transparent;border-radius:14px;background:#fff center/cover no-repeat;cursor:pointer}#ohPinRow button[aria-pressed=true]{border-color:#e07a30;box-shadow:0 0 0 2px #ffd9a8}";
document.head.appendChild(s);
var row=box.querySelector("#ohPinRow"),msg=box.querySelector("#ohPinMsg");
function sync(){try{if(window.bmOshi&&bmOshi.chosen()){var o=bmOshi.first();if(IDS.indexOf(o)>=0)cur=o}}catch(e){}}
function apply(){sync();var m=document.querySelector('link[rel="manifest"]'),a=document.querySelector('link[rel="apple-touch-icon"]');
var bh=/\/bonhome\//.test(location.pathname),ic=document.querySelector('link[rel="icon"]');if(m)m.href=(bh?"bonhome/manifest-":"manifest-house-")+cur+".webmanifest";if(a)a.href="apple-touch-icon-house-"+cur+".png";if(bh&&ic)ic.href="icons/house-"+cur+"-192.png";
[].forEach.call(row.children,function(b){b.setAttribute("aria-pressed",b.dataset.i===cur?"true":"false")})}
IDS.forEach(function(i){var b=document.createElement("button");b.type="button";b.dataset.i=i;b.title=NM[i]+"ボン";b.setAttribute("aria-label",NM[i]+"ボンの アイコン");b.style.backgroundImage="url(icons/house-"+i+"-192.png)";
b.onclick=function(){cur=i;try{localStorage.setItem("ohPinIcon",i);localStorage.setItem("bm-oshi",i);localStorage.setItem("bm-oshis",JSON.stringify([i]))}catch(e){}try{dispatchEvent(new Event("bm:oshi-change"))}catch(e){}apply()};row.appendChild(b)});
apply();addEventListener("bm:oshi-change",apply);addEventListener("storage",apply);addEventListener("pageshow",apply);addEventListener("focus",apply);setTimeout(apply,1500);
addEventListener("beforeinstallprompt",function(e){e.preventDefault();dp=e});
box.querySelector("#ohPin").onclick=function(){var sel=box.querySelector("#ohPinSel");
var ios=/iphone|ipad|ipod/i.test(navigator.userAgent)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1);
if(sel.hidden){sel.hidden=false;msg.textContent=ios?"えらんだら 画面の「共有」ボタン → 「ホーム画面に追加」を おしてね。":(dp?"えらんだら もういちど「ホームに おく」を おしてね。":"えらんだら ブラウザの メニュー(︙) → 「ホーム画面に追加」を おしてね。");return}
if(dp){dp.prompt();dp=null}else sel.hidden=true};
host.appendChild(box);if(/[?&]pin=1/.test(location.search)){box.querySelector('#ohPin').click();setTimeout(function(){box.scrollIntoView({block:'center'})},600)}
}catch(e){}})();
