/* bonhouse_drag.js: みんなの おへやで、ボンを つまんで ほかの ばしょへ うごかせる。 */
(function(){
"use strict";
var NM={oko:"おこ",niko:"にこ",hyoe:"ひょえ",mogu:"もぐ",nemu:"ねむ",tere:"てれ",niji:"にじ"};
var saved={};
function roomKey(st){var m=(st.className||"").match(/house-[a-z]+/);return m?m[0]+"|"+(window.__bhCurRoom||""):"x"}
function curRoom(){var b=document.querySelector("#bhRooms button.on");return b?b.dataset.room:"living"}
function init(){
 var st=document.getElementById("hmSt");if(!st)return false;
 if(st.getAttribute("data-bhdrag"))return true;
 st.setAttribute("data-bhdrag","1");
 if(!document.getElementById("bhdragCss")){var s=document.createElement("style");s.id="bhdragCss";s.textContent=".hmst .hmb{touch-action:none;-webkit-user-select:none;user-select:none}.hmst .hmb.dragging{z-index:30!important;transition:none!important;cursor:grabbing;filter:drop-shadow(0 6px 4px rgba(46,36,28,.3));scale:1.08}";document.head.appendChild(s)}
 var d=null,block=false;
 st.addEventListener("pointerdown",function(e){
  var b=e.target.closest&&e.target.closest(".hmb");if(!b||!st.contains(b)||(e.button&&e.button!==0))return;
  var r=st.getBoundingClientRect(),ax=parseFloat(b.style.left)||50,ay=parseFloat(b.style.top)||80;
  d={b:b,id:b.id.replace("hmb-",""),sx:e.clientX,sy:e.clientY,ox:e.clientX-(r.left+r.width*ax/100),oy:e.clientY-(r.top+r.height*ay/100),on:false,pid:e.pointerId,old:b.style.transition};
 });
 window.addEventListener("pointermove",function(e){
  if(!d||e.pointerId!==d.pid)return;
  if(!d.on){if(Math.hypot(e.clientX-d.sx,e.clientY-d.sy)<8)return;d.on=true;d.b.classList.add("dragging");d.b.style.transition="none";try{d.b.setPointerCapture(d.pid)}catch(x){}var bd=d.b.querySelector(".bd");if(bd){d.bo=bd.textContent;d.bs=bd.style.display;bd.textContent="ひゃっ！";bd.style.display=""}}
  var r=st.getBoundingClientRect();
  var x=(e.clientX-d.ox-r.left)/r.width*100,y=(e.clientY-d.oy-r.top)/r.height*100;
  x=Math.max(8,Math.min(92,x));y=Math.max(40,Math.min(98,y));
  d.b.style.left=x+"%";d.b.style.top=y+"%";d.x=x;d.y=y;
  e.preventDefault();
 },{passive:false});
 function end(e){
  if(!d||(e&&e.pointerId!==d.pid))return;
  var q=d;d=null;
  if(!q.on)return;
  q.b.classList.remove("dragging");q.b.style.transition=q.old||"";
  var bd=q.b.querySelector(".bd");if(bd&&q.bo!==undefined){bd.textContent=q.bo;bd.style.display=q.bs||""}
  var rm=curRoom();(saved[rm]=saved[rm]||{})[q.id]=[q.x,q.y];
  try{var im=q.b.querySelector("img");im.animate([{transform:"translateY(0)"},{transform:"translateY(-8px)"},{transform:"translateY(0)"},{transform:"translateY(-4px)"},{transform:"translateY(0)"}],{duration:700})}catch(x){}
  var l=document.getElementById("hmLog");if(l){var dv=document.createElement("div");dv.textContent=(NM[q.id]||q.id)+"ボンを つまんで うごかした";l.appendChild(dv);while(l.children.length>3)l.removeChild(l.firstChild)}
  block=true;setTimeout(function(){block=false},350);
 }
 window.addEventListener("pointerup",end);window.addEventListener("pointercancel",end);
 st.addEventListener("click",function(e){if(block&&e.target.closest&&e.target.closest(".hmb")){e.stopPropagation();e.preventDefault()}},true);
 /* へやを かえたら、その へやで おいた ばしょに もどす */
 new MutationObserver(function(){setTimeout(function(){var rm=curRoom(),m=saved[rm];if(!m)return;Object.keys(m).forEach(function(id){var b=document.getElementById("hmb-"+id);if(b&&b.style.display!=="none"){b.style.left=m[id][0]+"%";b.style.top=m[id][1]+"%"}})},80)}).observe(st,{attributes:true,attributeFilter:["class"]});
 return true}
if(!init()){var n=0,t=setInterval(function(){if(init()||++n>60)clearInterval(t)},500)}
})();
