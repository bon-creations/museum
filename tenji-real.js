(function(){function R(f){if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",f);else f()}
R(function(){try{
var W=window.BON_WORKS||[];function nm(s){return String(s||"").replace(/[\s　♥♡！!・]/g,"")}
var g=document.querySelectorAll("#t-game .tjs a[href^='games.html#g-']");
[].forEach.call(g,function(a){var t=nm(a.textContent),w=null;W.forEach(function(x){var n=nm(x.n);if(!w&&n&&(n===t||n.indexOf(t)>-1||t.indexOf(n)>-1))w=x});
 if(!w||!w.th)return;var label=a.textContent.trim();
 var tg=(w.tg||[]).slice(0,2).map(function(x){return"<i>"+x.replace(/</g,"&lt;")+"</i>"}).join("");
 var st=w.st?'<i class="on">'+w.st.split("・")[0].replace(/</g,"&lt;")+"</i>":"";
 a.className="gcard";a.innerHTML='<img src="'+w.th+'" alt="" loading="lazy"><span class="gb"><span class="gt">'+label.replace(/</g,"&lt;")+'</span><span class="gs">'+st+tg+'</span><span class="gp">あそぶ ▶</span></span>'});
var m=document.querySelector("#t-mine .tjb"),S=window.bmStamp;
if(m&&S){var L=S.list,o=S.all(),n=0,got=[];L.forEach(function(x){if(o[x[0]]){n++;got.push(x[1])}});
 var d=document.createElement("div");d.id="tAch";var p=Math.round(n/L.length*100);
 d.innerHTML='<b>ACHIEVEMENTS</b><div class="n">'+n+' <small>/ '+L.length+' 達成('+p+'%)</small></div><div class="bar"><i style="width:'+p+'%"></i></div>'+(got.length?"<ul>"+got.slice(0,12).map(function(x){return"<li>"+x+"</li>"}).join("")+"</ul>":"<p>まだ スタンプが ありません。博物館を 見てまわると ふえるぞ。</p>");
 var f=m.querySelector(".njg2");if(f&&f.nextSibling)m.insertBefore(d,f.nextSibling);else m.insertBefore(d,m.firstChild)}
var ic={oko:"oko",niko:"niko",hyoe:"hyoe",mogu:"mogu",nemu:"nemu",tere:"tere",niji:"niji"};
[].forEach.call(document.querySelectorAll("#t-bon .tjs a[href*='bp_g7-']"),function(a){var k=(a.getAttribute("href").match(/bp_g7-([a-z]+)\.html/)||[])[1];if(!ic[k])return;var i=document.createElement("img");i.src="icon_round_"+ic[k]+".png";i.alt="";i.width=40;i.height=40;a.insertBefore(i,a.firstChild)})
}catch(e){}})})();
