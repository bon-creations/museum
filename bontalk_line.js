/* bontalk_line.js: おしゃべりを LINEっぽく(右=じぶんの みどり ふきだし・左=あいて・じかん・既読・入力中…) */
(function(){
"use strict";
var log=document.getElementById("log");if(!log)return;
var css=document.createElement("style");css.id="tl-style";
css.textContent=
"#log{background:#8fa9cf!important;border:none!important;border-radius:14px!important;gap:6px!important;padding:12px 10px 14px!important}"+
"#log::before{content:'きょう';align-self:center;background:rgba(60,80,110,.38);color:#fff;font-size:12px;line-height:1;padding:5px 12px;border-radius:999px;margin:2px 0 6px}"+
"#log .row{gap:6px!important;align-items:flex-end}"+
"#log .av{border:none!important;width:40px!important;height:40px!important;background:#fff}"+
"#log .bot .bub{background:#fff!important;border:none!important;color:#222!important;border-radius:4px 18px 18px 18px!important;box-shadow:none}"+
"#log .me .bub{background:#8de055!important;border:none!important;color:#111!important;border-radius:18px 4px 18px 18px!important}"+
"#log .crisis .bub{background:#fff1ee!important;border:2px solid #c0392b!important}"+
"#log .bub{padding:8px 13px!important;font-size:16px}"+
"#log .row .lt{font-size:10.5px;line-height:1.25;color:rgba(255,255,255,.92);flex:none;white-space:nowrap;text-align:right;align-self:flex-end;margin-bottom:1px;text-shadow:0 0 2px rgba(40,60,90,.35)}"+
"#log .row.me .lt i{display:block;font-style:normal}"+
"#log #typing .bub{font-size:0!important;min-width:56px;height:36px;position:relative;padding:0!important}"+
"#log #typing .bub::after{content:'';position:absolute;left:16px;top:15px;width:6px;height:6px;border-radius:50%;background:#9aa;box-shadow:12px 0 #9aa,24px 0 #9aa;animation:tl-dot 1.1s ease-in-out infinite}"+
"@keyframes tl-dot{0%,100%{opacity:.35}50%{opacity:1}}"+
"#log{height:min(64dvh,580px)!important;background:linear-gradient(#8fa9cf,#8aa5cc)!important}"+
"#log .bub{position:relative;border-radius:18px!important;font-size:15.5px!important;max-width:min(72%,430px)!important}"+
"#log .bot .bub::before{content:'';position:absolute;left:-6px;top:9px;border:6px solid transparent;border-left:0;border-right-color:#fff}"+
"#log .me .bub::after{content:'';position:absolute;right:-6px;top:9px;border:6px solid transparent;border-right:0;border-left-color:#8de055}"+
"#log .row.cont .bub::before,#log .row.cont .bub::after{display:none}"+
"#log .row.cont .av{visibility:hidden}"+
"#log .row.cont{margin-top:-3px}"+
"#log #typing .bub::before{display:block}"+
"#tlHead{display:flex;align-items:center;gap:10px;background:#fff;border-radius:14px 14px 0 0;padding:8px 12px;margin:10px 0 -4px;border-bottom:1px solid #e6e6e6;position:relative;z-index:1}"+
"#tlHead .tlav{width:34px;height:34px;border-radius:50%;overflow:hidden;flex:none;background:#fff}"+
"#tlHead .tlav>*{width:100%;height:100%;display:block}"+
"#tlHead b{font-size:17px;color:#222;flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}"+
"#tlHead small{font-size:11px;color:#06c755;font-weight:700;white-space:nowrap}"+
"#log .stamp{width:min(46vw,176px)!important;max-height:210px!important;background:none!important;border:none!important;box-shadow:none!important;border-radius:0!important;filter:drop-shadow(0 2px 3px rgba(40,60,90,.25))}"+
"#log .stamp.react{border-radius:14px!important}"+
"#log #typing .bub{min-width:96px;display:flex;align-items:center;justify-content:flex-end;padding-right:12px!important}"+
"#log #typing .bub::before{display:block}"+
"#log #typing::after{content:'入力中…';font-size:10.5px;color:rgba(255,255,255,.92);align-self:flex-end;margin-bottom:1px}"+
"#f .send{font-size:0!important;width:44px;height:44px;padding:0!important;display:flex;align-items:center;justify-content:center;flex:none}"+
"#f .send::after{content:'➤';font-size:20px;line-height:1;color:#fff;transform:translateX(1px)}"+
"#chips{display:none!important}"+
"#f{background:#f6f6f6;border-radius:14px;padding:8px 8px!important;gap:8px}"+
"#f #t{border-radius:999px!important;border:1.5px solid #d6d6d6!important;background:#fff!important;padding:9px 16px!important}"+
"#f .send{background:#06c755!important;border:none!important;color:#fff!important;border-radius:999px!important;font-weight:700;padding:9px 18px!important;box-shadow:none!important}";
document.head.appendChild(css);(function(){var sb=document.getElementById("sb");if(sb)sb.setAttribute("aria-label","送る")})();
function hm(){var d=new Date();return ("0"+d.getHours()).slice(-2)+":"+("0"+d.getMinutes()).slice(-2)}
function decorate(rows,stamp){
  rows.forEach(function(r){
    if(!r.classList||!r.classList.contains("row")||r.id==="typing"||r.dataset.lt)return;
    r.dataset.lt="1";
    if(!stamp)return;
    var s=document.createElement("span");s.className="lt";
    s.innerHTML=(r.classList.contains("me")?"<i></i>":"")+hm();
    var b=r.querySelector(".bub,.stamp");
    if(!b)return;
    if(r.classList.contains("me"))r.insertBefore(s,b);else r.appendChild(s);
  });
}
function groups(){
  var rows=[].slice.call(log.querySelectorAll(".row"));
  rows.forEach(function(r,i){
    var pr=rows[i-1],same=pr&&r.id!=="typing"&&((r.classList.contains("me")&&pr.classList.contains("me"))||(r.classList.contains("bot")&&pr.classList.contains("bot")&&pr.id!=="typing"));
    r.classList.toggle("cont",!!same);
  });
}
function head(){
  var f=document.getElementById("f");if(!f)return;
  var h=document.getElementById("tlHead");
  if(!h){h=document.createElement("div");h.id="tlHead";h.innerHTML='<span class="tlav"></span><b></b><small>オンライン</small>';log.parentNode.insertBefore(h,log)}
  var nm=document.getElementById("nm"),big=document.getElementById("bigav");
  var b=h.querySelector("b"),av=h.querySelector(".tlav");
  var name=nm?nm.textContent.trim():"";if(name&&b.textContent!==name)b.textContent=name;
  if(big&&av.dataset.src!==big.innerHTML){av.innerHTML=big.innerHTML;av.dataset.src=big.innerHTML}
}
setInterval(head,700);head();
function reads(){
  var rows=[].slice.call(log.querySelectorAll(".row"));
  rows.forEach(function(r){var i=r.querySelector(".lt i");if(i)i.textContent=""});
  for(var j=rows.length-1;j>=0;j--){
    var r=rows[j];if(!r.classList.contains("me"))continue;
    var next=rows.slice(j+1).filter(function(x){return x.classList.contains("bot")&&x.id!=="typing"})[0];
    var i=r.querySelector(".lt i");if(next&&i&&r.dataset.rd==="1")i.textContent="既読";
    break;
  }
}
window.__tlReads=reads;
new MutationObserver(function(ms){
  var added=[];ms.forEach(function(m){for(var i=0;i<m.addedNodes.length;i++)added.push(m.addedNodes[i])});
  var batch=added.length>2;
  decorate(added,!batch);
  if(batch)added.forEach(function(r){if(r.dataset)r.dataset.lt="1"});
  groups();reads();
}).observe(log,{childList:true});
})();
