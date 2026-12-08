(function(){
if(!/sukimono/.test(location.pathname))return;
var M={
"sukimono.html":["hh_09_4.webp","ボン♪　すきなもの、いっぱい。"],
"sukimono_sengoku.html":["hh_tanoshi.webp","ボン！　たのしかった！"],
"sukimono_ethnic.html":["hh_09_3.webp","ボン？　これ、なあに？"],
"sukimono_kenko.html":["hh_hokko.webp","ほっこり……"],
"sukimono_zatsu.html":["hh_09_1.webp","ボン！　じょうず！"]};
var f=location.pathname.split("/").pop()||"sukimono.html";var d=M[f];if(!d)return;
function add(){var m=document.querySelector("main")||document.body;if(document.getElementById("shh"))return;
var b=document.createElement("div");b.id="shh";b.style.cssText="text-align:center;margin:28px auto 8px;padding:12px;max-width:320px";
var i=document.createElement("img");i.src=d[0];i.alt="";i.style.cssText="width:120px;height:auto;border-radius:16px;background:#fff;padding:6px;box-shadow:0 2px 0 rgba(46,36,28,.2)";
var p=document.createElement("p");p.textContent=d[1];p.style.cssText="margin:8px 0 0;font-size:14px;color:#2E241C";
b.appendChild(i);b.appendChild(p);m.appendChild(b)}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",add);else add()})();
