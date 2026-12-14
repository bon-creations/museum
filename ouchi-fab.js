/* おうちへ ひとっとび ボタン(全ページ) */
(function(){try{
if(window.top!==window)return;
if(/(^|\/)house\.html$/.test(location.pathname))return;
if(document.getElementById("ouchiFab"))return;
var big=false;[].forEach.call(document.querySelectorAll("canvas"),function(c){var r=c.getBoundingClientRect();if(r.width*r.height>innerWidth*innerHeight*.5)big=true});
if(big)return;
var a=document.createElement("a");a.id="ouchiFab";a.href="house.html";a.setAttribute("aria-label","ボンたちのおうちへ");
a.innerHTML='<span aria-hidden="true">🏠</span><b>おうち</b>';
var s=document.createElement("style");
s.textContent="#ouchiFab{position:fixed;left:12px;bottom:calc(12px + env(safe-area-inset-bottom,0px));z-index:900;display:flex;align-items:center;gap:4px;padding:8px 13px;border-radius:999px;background:#fff7e6;color:#6a4a1a;border:2px solid #e0b070;box-shadow:0 2px 8px rgba(0,0,0,.22);font:700 14px/1 sans-serif;text-decoration:none;min-height:44px}#ouchiFab span{font-size:18px}#ouchiFab:active{transform:scale(.95)}@media print{#ouchiFab{display:none}}";
document.head.appendChild(s);document.body.appendChild(a);
}catch(e){}})();
