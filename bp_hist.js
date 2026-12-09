/* もどる・すすむ ボタン(ホーム画面アプリには ブラウザの もどるが ないので、いつも 画面の したに 出す) */
(function(){try{if(window.__bpHist||!document.body)return;window.__bpHist=1;
var st=document.createElement("style");st.textContent="#bp-hist{position:fixed;left:50%;transform:translateX(-50%);bottom:calc(10px + env(safe-area-inset-bottom,0px));z-index:60;display:flex;gap:8px;padding:6px;background:#FFF8EA;border:2px solid #B07A3C;border-radius:999px;box-shadow:0 2px 8px rgba(0,0,0,.25)}#bp-hist button{min-width:56px;min-height:44px;padding:0 14px;border:0;border-radius:999px;background:#EAD9B2;color:#2E241C;font:700 20px/1 inherit;font-family:inherit;cursor:pointer}#bp-hist button:active{background:#B07A3C;color:#fff}body{padding-bottom:70px}";document.head.appendChild(st);
var d=document.createElement("div");d.id="bp-hist";d.setAttribute("role","group");d.setAttribute("aria-label","もどる・すすむ");
var b=document.createElement("button");b.type="button";b.textContent="◀";b.setAttribute("aria-label","ひとつ まえの ページへ もどる");b.title="ひとつ まえの ページへ もどる";b.onclick=function(){history.back()};
var f=document.createElement("button");f.type="button";f.textContent="▶";f.setAttribute("aria-label","ひとつ さきの ページへ すすむ");f.title="ひとつ さきの ページへ すすむ";f.onclick=function(){history.forward()};
d.appendChild(b);d.appendChild(f);document.body.appendChild(d)}catch(e){}})();
