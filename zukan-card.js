/* zukan-card.js — ずかんの 各ボンに「図鑑カード」(No.・かんたんデータ)を 足す。あたらしい せっていは 足さず、いまの プロフィールから 取りだす */
(function(){
function ready(f){if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",f);else f()}
ready(function(){try{
var st=document.createElement("style");st.textContent=
".zdx{margin:8px 0 10px;border:2px solid var(--c,#999);border-radius:10px;background:#FFFDF6;overflow:hidden}"+
".zdx-h{display:flex;align-items:center;gap:10px;padding:6px 12px;background:var(--c,#999);color:#fff;font-weight:700;letter-spacing:.06em}"+
".zdx-no{font-size:14px;padding:0 8px;border:1.5px solid rgba(255,255,255,.85);border-radius:999px;white-space:nowrap}"+
".zdx-n{font-size:17px}"+
".zdx-d{padding:8px 12px 10px;display:flex;flex-wrap:wrap;gap:6px;font-size:14px;line-height:1.6}"+
".zdx-c{padding:1px 10px;border:1.5px solid var(--c,#999);border-radius:999px;background:#FFF8EA}.zdx-c b{color:#55602A;margin-right:.3em}";
document.head.appendChild(st);
var no=0;
[].forEach.call(document.querySelectorAll("article.zk"),function(a){
 var b=a.querySelector(".zbody");if(!b||a.querySelector(".zdx"))return;
 var h3=b.querySelector("h3");if(!h3)return;
 var chip=h3.querySelector(".chip"),name=h3.firstChild?h3.firstChild.textContent.trim():"";
 var data={};[].forEach.call(b.querySelectorAll("dl>div"),function(d){var t=d.querySelector("dt"),v=d.querySelector("dd");if(t&&v){var k=t.textContent.trim();if(!(k in data))data[k]=v.textContent.trim()}});
 var keys=["身長","誕生日","せいちょう"],rows="";
 keys.forEach(function(k){if(data[k])rows+='<span class="zdx-c"><b>'+k+"</b> "+data[k].replace(/&/g,"&amp;").replace(/</g,"&lt;")+"</span>"});
 var ORD=["おこボン","ひょえボン","にこボン","もぐボン","ねむボン","てれボン","にじボン"];var isSeven=ORD.indexOf(name)>=0;if(isSeven)no=ORD.indexOf(name)+1;
 var c=document.createElement("div");c.className="zdx";
 c.innerHTML='<div class="zdx-h">'+(isSeven?'<span class="zdx-no">No.'+(no<10?"0":"")+no+'</span>':'<span class="zdx-no">さくしゃ</span>')+'<span class="zdx-n">'+name.replace(/&/g,"&amp;").replace(/</g,"&lt;")+'</span>'+(chip?'<span class="zdx-no">'+chip.textContent+'</span>':"")+'</div>'+(rows?'<div class="zdx-d">'+rows+'</div>':"");
 var after=b.querySelector(".zdesc")||h3;after.parentNode.insertBefore(c,after.nextSibling);
});
}catch(e){}})
})();
