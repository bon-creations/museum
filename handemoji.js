/* handemoji.js — 絵文字を 手書き風に する(ゆらゆらの せん + ふちどり) */
(function(){try{
if(window.__hwEmoji)return;window.__hwEmoji=1;
var RE=/(?:[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B50}\u{2764}\u{2705}\u{2728}])(?:️|‍[\u{1F300}-\u{1FAFF}♀♂❤]️?)*/gu;
var svg=document.createElementNS("http://www.w3.org/2000/svg","svg");svg.setAttribute("width","0");svg.setAttribute("height","0");svg.setAttribute("aria-hidden","true");svg.style.cssText="position:absolute;width:0;height:0";
svg.innerHTML='<filter id="hwWob" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency="0.06" numOctaves="2" seed="3" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="3.2" xChannelSelector="R" yChannelSelector="G"/></filter>';
var st=document.createElement("style");
st.textContent=".hw{display:inline-block;filter:url(#hwWob) drop-shadow(.7px .7px 0 #6b4a2b) drop-shadow(-.7px -.5px 0 #6b4a2b) saturate(.85);font-style:normal}";
document.head.appendChild(st);(document.body||document.documentElement).appendChild(svg);
var SKIP={SCRIPT:1,STYLE:1,TEXTAREA:1,INPUT:1,SVG:1,CODE:1,TITLE:1,OPTION:1};
function wrap(n){var t=n.nodeValue;if(!t||!RE.test(t)){RE.lastIndex=0;return}RE.lastIndex=0;
 var f=document.createDocumentFragment(),last=0,m;
 while((m=RE.exec(t))){if(m.index>last)f.appendChild(document.createTextNode(t.slice(last,m.index)));
  var s=document.createElement("span");s.className="hw";s.textContent=m[0];s.style.transform="rotate("+((Math.random()*10-5).toFixed(1))+"deg)";f.appendChild(s);last=m.index+m[0].length}
 if(last<t.length)f.appendChild(document.createTextNode(t.slice(last)));
 n.parentNode.replaceChild(f,n)}
function walk(r){if(!r)return;if(r.nodeType===3){var p=r.parentNode;if(p&&!SKIP[p.nodeName.toUpperCase()]&&!(p.classList&&p.classList.contains("hw"))&&!p.closest("[contenteditable],textarea,svg"))wrap(r);return}
 if(r.nodeType!==1||SKIP[r.nodeName.toUpperCase()]||(r.classList&&r.classList.contains("hw")))return;
 var w=document.createTreeWalker(r,4,null),a=[],x;while((x=w.nextNode()))a.push(x);a.forEach(function(n){var p=n.parentNode;if(p&&!SKIP[p.nodeName.toUpperCase()]&&!p.closest(".hw,textarea,svg,script,style,[contenteditable]"))wrap(n)})}
var q=0,pend=[];function flush(){q=0;var l=pend;pend=[];l.forEach(walk)}
var mo=new MutationObserver(function(ms){ms.forEach(function(m){if(m.type==="characterData")pend.push(m.target);else m.addedNodes.forEach(function(n){pend.push(n)})});if(!q)q=setTimeout(flush,60)});
function go(){walk(document.body);mo.observe(document.body,{childList:true,subtree:true,characterData:true})}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",go);else go();
}catch(e){}})();
