(function(){
if(window.__foldtop)return;window.__foldtop=1;
var P={
"koushin.html":[["#ura","inner","にじボンの うら話を よむ"],[".ka-panel","self","さがす・しぼりこむ"]],
"bonpedia.html":[[".bp-guide","self","この ページの つかいかた"],["#bmNijiCard","self","ボンの テーマ曲を ながす"],["#toc","self","もくじ(章の 一覧)"]],
"novels.html":[[".bm-plaque","self","この 展示に ついて"],["#bmNijiCard","self","ボンの テーマ曲を ながす"]],
"search.html":[[".bm-plaque","self","この 展示に ついて"]]
};
var f=(location.pathname.split("/").pop()||"index.html");
var L=P[f]||[[".bm-plaque","self","この 展示に ついて"],["#bmNijiCard","self","ボンの テーマ曲を ながす"]];
if(!document.getElementById("vis-css")){var v=document.createElement("style");v.id="vis-css";v.textContent="html body #topTabs a{font-size:12px!important;line-height:1.25}.ka-tags span,.ka-stat small{font-size:12.5px!important}.ka-ver{font-size:13px!important}h4[style*=\"#B07A3C\"],h4[style*=\"#b07a3c\"]{color:#8A5A1F!important}[style*=\"color:#A06B2A\"],[style*=\"color: #A06B2A\"]{color:#86591F!important}h4[style*=\"#D4527F\"]{color:#B8416F!important}.st:not(.here){color:#6B5A44!important}.proleg,.zp-note,.tdnote{font-size:14px!important;line-height:1.8}.kgo a,.wrel a,.ktoc a,.mtoc a,.toc a,.sk-link a,nav[aria-label='\u3082\u304f\u3058'] a,.hubtabs a{position:relative}.kgo a::after,.wrel a::after,.ktoc a::after,.mtoc a::after,.toc a::after,.sk-link a::after,nav[aria-label='\u3082\u304f\u3058'] a::after{content:'';position:absolute;left:-6px;right:-6px;top:-13px;bottom:-13px}";document.head.appendChild(v)}
if(!document.getElementById("foldtop-css")){var st=document.createElement("style");st.id="foldtop-css";st.textContent=".fold-top{margin:12px 0;border:2px solid var(--khaki,#55602A);border-radius:8px;background:var(--card,#FFF8EA)}.fold-top>summary{cursor:pointer;min-height:44px;display:flex;align-items:center;padding:0 12px;font-weight:700;color:var(--ink,#2E241C)}.fold-top[open]>summary{border-bottom:1px dashed var(--khaki,#55602A)}.fold-top>.fold-in{padding:6px 4px}";document.head.appendChild(st)}
function mk(label){var d=document.createElement("details");d.className="fold-top";var s=document.createElement("summary");s.textContent=label;d.appendChild(s);return d}
function run(){
L.forEach(function(it){var el=document.querySelector(it[0]);if(!el||el.dataset.folded)return;el.dataset.folded="1";
if(it[1]==="self"){var d=mk(it[2]);var w=document.createElement("div");w.className="fold-in";el.parentNode.insertBefore(d,el);w.appendChild(el);d.appendChild(w)}
else{var h=el.querySelector("h2");var d=mk(it[2]);var w=document.createElement("div");w.className="fold-in";var kids=[].slice.call(el.childNodes).filter(function(n){return n!==h});kids.forEach(function(n){w.appendChild(n)});d.appendChild(w);el.appendChild(d)}});
limitKoushin();tabsHide();fixContrast();openHash()}

/* 更新履歴: 新しい順に最初だけ見せる */
function limitKoushin(){if(f!=="koushin.html")return;var box=document.getElementById("kr8");if(!box||box.dataset.limited)return;var items=[].slice.call(box.querySelectorAll("ul.sub>li"));if(items.length<=14)return;box.dataset.limited="1";
if(!document.getElementById("ft-more-css")){var st=document.createElement("style");st.id="ft-more-css";st.textContent=".ft-hide{display:none!important}";document.head.appendChild(st)}
var N=8;function apply(n){items.forEach(function(li,i){li.classList.toggle("ft-hide",i>=n)});[].slice.call(box.querySelectorAll("ul>li")).forEach(function(g){var sub=g.querySelector("ul.sub");if(sub&&sub.parentNode===g){var vis=[].slice.call(sub.children).some(function(c){return!c.classList.contains("ft-hide")});g.classList.toggle("ft-hide",!vis)}})}
apply(N);var btn=document.createElement("button");btn.type="button";btn.className="go";btn.style.cssText="margin:8px 0;min-height:44px";function lbl(){btn.textContent="もっと 見る(あと "+Math.max(0,items.length-N)+"件)"}lbl();
function all(){N=items.length;apply(N);btn.remove()}
btn.addEventListener("click",function(){N+=30;if(N>=items.length)all();else{apply(N);lbl()}});box.appendChild(btn);
var pn=document.querySelector(".ka-panel");if(pn){["input","change","click"].forEach(function(ev){pn.addEventListener(ev,function(){if(btn.isConnected)all()})})}
window.addEventListener("hashchange",function(){if(btn.isConnected&&location.hash.indexOf("#kr")!==0)all()})}
/* 上のメニュー: 下へスクロールで隠し、上へスクロールで出す */
function tabsHide(){var t=document.getElementById("topTabs");if(!t||t.dataset.fh)return;t.dataset.fh="1";t.style.transition="transform .25s";var y=window.pageYOffset;window.addEventListener("scroll",function(){var c=window.pageYOffset;if(c>y+6&&c>160)t.style.transform="translateY(-110%)";else if(c<y-6||c<80)t.style.transform="";y=c},{passive:true})}

/* 薄い見出しの色を自動で濃く(暗いモードでは明るく) */
function fixContrast(){var dark=document.documentElement.getAttribute("data-bm-theme")==="dark";
function P(c){var m=(c||"").match(/[\d.]+/g);if(!m||m.length<3)return null;return{r:+m[0],g:+m[1],b:+m[2],a:m.length>3?+m[3]:1}}
function Lm(c){var f=function(v){v/=255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)};return .2126*f(c.r)+.7152*f(c.g)+.0722*f(c.b)}
function CR(a,b){var x=Lm(a),y=Lm(b);return(Math.max(x,y)+.05)/(Math.min(x,y)+.05)}
function bg(e){while(e){var c=P(getComputedStyle(e).backgroundColor);if(c&&c.a>.9)return c;e=e.parentElement}return null}
if(dark){var bs=document.querySelectorAll(".go,button.on,.tag.on,.chip.on");for(var j=0;j<bs.length;j++){var q=bs[j];if(q.dataset.cf2||q.offsetParent===null)continue;q.dataset.cf2="1";if(getComputedStyle(q).backgroundColor==="rgb(207, 95, 119)"){q.style.setProperty("background-color","#B0405F","important");q.style.setProperty("color","#fff","important")}}}
var els=document.querySelectorAll("h2 .t,h3,h4,.wcat,.kicker");
for(var i=0;i<els.length;i++){var e=els[i];if(e.offsetParent===null||e.dataset.cf)continue;e.dataset.cf="1";var fg=P(getComputedStyle(e).color),b=bg(e)||(dark?null:{r:247,g:239,b:220});if(!fg||!b)continue;var r=CR(fg,b);if(r>=4.5||r<1.8)continue;
var t=dark?255:0,k=0,c=fg;while(CR(c,b)<4.5&&k<20){k++;var a=k*.05;c={r:Math.round(fg.r+(t-fg.r)*a),g:Math.round(fg.g+(t-fg.g)*a),b:Math.round(fg.b+(t-fg.b)*a)}}
e.style.setProperty("color","rgb("+c.r+","+c.g+","+c.b+")","important")}}
function openHash(){var id=decodeURIComponent((location.hash||"").slice(1));if(!id)return;var e=document.getElementById(id);if(!e)return;for(var p=e.parentElement;p;p=p.parentElement){if(p.tagName==="DETAILS"&&p.classList.contains("fold-top"))p.open=true}}
window.addEventListener("hashchange",openHash);document.addEventListener("click",function(){setTimeout(fixContrast,350)});
[0,400,1500].forEach(function(t){setTimeout(run,t)});
})();
