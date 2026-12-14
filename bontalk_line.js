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
"#f{background:#f6f6f6;border-radius:14px;padding:8px 8px!important;gap:8px}"+
"#f #t{border-radius:999px!important;border:1.5px solid #d6d6d6!important;background:#fff!important;padding:9px 16px!important}"+
"#f .send{background:#06c755!important;border:none!important;color:#fff!important;border-radius:999px!important;font-weight:700;padding:9px 18px!important;box-shadow:none!important}";
document.head.appendChild(css);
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
function reads(){
  var rows=[].slice.call(log.querySelectorAll(".row"));
  rows.forEach(function(r){var i=r.querySelector(".lt i");if(i)i.textContent=""});
  for(var j=rows.length-1;j>=0;j--){
    var r=rows[j];if(!r.classList.contains("me"))continue;
    var next=rows.slice(j+1).filter(function(x){return x.classList.contains("bot")&&x.id!=="typing"})[0];
    var i=r.querySelector(".lt i");if(next&&i)i.textContent="既読";
    break;
  }
}
new MutationObserver(function(ms){
  var added=[];ms.forEach(function(m){for(var i=0;i<m.addedNodes.length;i++)added.push(m.addedNodes[i])});
  var batch=added.length>2;
  decorate(added,!batch);
  if(batch)added.forEach(function(r){if(r.dataset)r.dataset.lt="1"});
  reads();
}).observe(log,{childList:true});
})();
