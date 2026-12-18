/* bonroom_personal.js (v2091): 個室（#ohStage）の絵を写実っぽくする。いまは ひょえボンの へやだけ。
   せなか(かべ・ゆか・ラグ)と、まど まわり(カーテン・まどだい)を SVG で 重ねる。 */
(function(){
var P={
 hyoe:{w1:"#dfeafb",w2:"#c6daf4",stripe:"#ffffff",rail:"#f3f7fd",rail2:"#d3e0f3",fl1:"#cfa073",fl2:"#b5835a",rug:"#f7f2e6",rugb:"#7f9fd6",cur:"#9db9e8",cur2:"#7d9ddb",glow:"#ffe9a8"},
 oko:{w1:"#ffe6e0",w2:"#ffcdc4",stripe:"#ffffff",rail:"#fff6f3",rail2:"#f0cfc9",fl1:"#c99870",fl2:"#a9744e",rug:"#fff4ee",rugb:"#e0463c",cur:"#ee7d70",cur2:"#d9483c",glow:"#ffe0a0"},
 niko:{w1:"#fff6d2",w2:"#ffe8a6",stripe:"#ffffff",rail:"#fffbe9",rail2:"#ecd9a0",fl1:"#d3a574",fl2:"#b98852",rug:"#fffaea",rugb:"#f2b92c",cur:"#f8d062",cur2:"#eab21e",glow:"#fff0b0"},
 nemu:{w1:"#efe6fb",w2:"#d9caf1",stripe:"#ffffff",rail:"#f8f3fd",rail2:"#d9ccec",fl1:"#b99a82",fl2:"#98765c",rug:"#f7f1fc",rugb:"#8b5cc4",cur:"#a98ad8",cur2:"#8b5cc4",glow:"#ffe4a8"},
 mogu:{w1:"#e3f5e8",w2:"#c8e7d1",stripe:"#ffffff",rail:"#f5fbf6",rail2:"#c9e0d0",fl1:"#cfa56f",fl2:"#b08650",rug:"#f6fbf2",rugb:"#3fa764",cur:"#74c58e",cur2:"#3fa764",glow:"#fff0b0"},
 tere:{w1:"#ffe6f0",w2:"#ffcfe1",stripe:"#ffffff",rail:"#fff6fa",rail2:"#f0cddb",fl1:"#cc9c78",fl2:"#ad7a58",rug:"#fff5f9",rugb:"#ee7fa8",cur:"#f6a4c4",cur2:"#ee7fa8",glow:"#ffe6b0"},
 niji:{w1:"#f4ecff",w2:"#e3dcfa",stripe:"#ffffff",rail:"#fbf8ff",rail2:"#dcd3f0",fl1:"#c9a88a",fl2:"#a98768",rug:"#fdf9ff",rugb:"#8e6bd8",cur:"#b79cea",cur2:"#8e6bd8",glow:"#ffeab0"}
};
function wall(c){
 var o='<defs><linearGradient id="pw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="'+c.w1+'"/><stop offset="1" stop-color="'+c.w2+'"/></linearGradient>'
 +'<linearGradient id="pf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="'+c.fl1+'"/><stop offset="1" stop-color="'+c.fl2+'"/></linearGradient>'
 +'<radialGradient id="pg" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="'+c.glow+'" stop-opacity=".95"/><stop offset="1" stop-color="'+c.glow+'" stop-opacity="0"/></radialGradient>'
 +'<linearGradient id="pb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>'
 +'<radialGradient id="pv" cx=".5" cy=".5" r=".75"><stop offset=".6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#1c2a4a" stop-opacity=".22"/></radialGradient></defs>';
 o+='<rect width="100" height="100" fill="url(#pw)"/>';
 for(var i=0;i<17;i++)o+='<rect x="'+(i*6.2)+'" y="0" width="3.1" height="68" fill="'+c.stripe+'" opacity=".28"/>';
 for(var j=0;j<9;j++)for(var k=0;k<7;k++)o+='<circle cx="'+(3+j*12.5+(k%2?6:0))+'" cy="'+(6+k*9)+'" r=".5" fill="'+c.stripe+'" opacity=".55"/>';
 /* かべ下の ぱねる */
 o+='<rect x="0" y="56.4" width="100" height="13" fill="'+c.rail+'"/>';
 for(var p=0;p<5;p++)o+='<rect x="'+(2+p*19.6)+'" y="59" width="16.4" height="8" rx=".6" fill="none" stroke="'+c.rail2+'" stroke-width=".5"/><rect x="'+(2.6+p*19.6)+'" y="59.6" width="15.2" height="6.8" rx=".4" fill="#fff" opacity=".25"/>';
 o+='<rect x="0" y="55.4" width="100" height="1.6" fill="#fff"/><rect x="0" y="57" width="100" height=".9" fill="#1c2a4a" opacity=".12"/>';
 o+='<rect x="0" y="67.4" width="100" height="2.6" fill="#fff"/><rect x="0" y="69.2" width="100" height=".8" fill="#1c2a4a" opacity=".18"/>';
 /* ゆか */
 o+='<rect x="0" y="70" width="100" height="30" fill="url(#pf)"/>';
 for(var x=-50;x<=150;x+=10){var xb=50+(x-50)*3;o+='<line x1="'+x+'" y1="70" x2="'+xb+'" y2="100" stroke="#6a4326" stroke-width=".28" opacity=".35"/>'}
 [[78,0],[86,1],[94,0]].forEach(function(r){for(var q=0;q<7;q++){var xx=q*17+(r[1]?8:0);o+='<line x1="'+xx+'" y1="'+r[0]+'" x2="'+(xx+9)+'" y2="'+r[0]+'" stroke="#6a4326" stroke-width=".22" opacity=".28"/>'}});
 o+='<rect x="0" y="70" width="100" height="6" fill="#1c2a4a" opacity=".13"/><rect width="100" height="100" fill="url(#pb)" opacity=".0"/>';
 /* ひかりの おび(ひるだけ) */
 o+='<polygon class="pbeam" points="38,31 62,31 80,100 40,100" fill="#fff6d8" opacity="0"/>';
 /* ラグ */
 o+='<ellipse cx="50" cy="89.5" rx="31" ry="7.6" fill="#000" opacity=".12"/><ellipse cx="50" cy="88.5" rx="30" ry="7.1" fill="'+c.rug+'"/><ellipse cx="50" cy="88.5" rx="30" ry="7.1" fill="none" stroke="'+c.rugb+'" stroke-width="1.1"/><ellipse cx="50" cy="88.5" rx="26" ry="5.7" fill="none" stroke="'+c.rugb+'" stroke-width=".4" stroke-dasharray="1.2 1"/>';
 /* かげ */
 o+='<ellipse cx="8" cy="93.5" rx="7" ry="1.5" fill="#000" opacity=".16"/><ellipse cx="22" cy="95" rx="6" ry="1.4" fill="#000" opacity=".16"/><ellipse cx="82" cy="96.5" rx="12" ry="1.6" fill="#000" opacity=".16"/>';
 /* ガーランド */
 o+='<path d="M2 3 Q26 11 50 4 T98 3" fill="none" stroke="#6b5a48" stroke-width=".35" opacity=".7"/>';
 [[10,6.6],[20,8.5],[31,8.2],[42,6.4],[54,5.4],[66,6.6],[77,7.6],[88,5.6]].forEach(function(b,i){var col=["#ffd36a","#ff9a9a","#9ad0ff","#b9e8a0"][i%4];o+='<g class="pbulb"><circle cx="'+b[0]+'" cy="'+(b[1]+1)+'" r="2.4" fill="url(#pg)" class="pbg"/><circle cx="'+b[0]+'" cy="'+(b[1]+.9)+'" r=".9" fill="'+col+'"/></g>'});
 o+='<rect class="pd-e" width="100" height="100" fill="#f08c3c"/><rect class="pd-n" width="100" height="100" fill="#121850"/><rect width="100" height="100" fill="url(#pv)"/>';
 return o}
function front(c){
 /* まどの かーてん・まどだい(まど: left38% top9% 24%x22%) */
 var o='<defs><linearGradient id="pc" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="'+c.cur+'"/><stop offset=".5" stop-color="'+c.cur2+'"/><stop offset="1" stop-color="'+c.cur+'"/></linearGradient></defs>';
 o+='<rect x="32" y="5.6" width="36" height="1.1" rx=".5" fill="#8a6a48"/><circle cx="31.6" cy="6.2" r="1.1" fill="#8a6a48"/><circle cx="68.4" cy="6.2" r="1.1" fill="#8a6a48"/>';
 o+='<g class="pcur"><path d="M33 7 L40.4 7 Q38.4 19 40.6 34 L33.6 34 Q35.2 20 33 7Z" fill="url(#pc)"/><path d="M67 7 L59.6 7 Q61.6 19 59.4 34 L66.4 34 Q64.8 20 67 7Z" fill="url(#pc)"/>';
 o+='<path d="M35 8 Q36 20 35.4 33M37.2 8 Q38 20 37.8 33" stroke="#fff" stroke-width=".3" opacity=".5" fill="none"/><path d="M65 8 Q64 20 64.6 33M62.8 8 Q62 20 62.2 33" stroke="#fff" stroke-width=".3" opacity=".5" fill="none"/></g>';
 o+='<rect x="36.4" y="30.6" width="27.2" height="2.2" rx=".4" fill="#fff"/><rect x="36.4" y="32.5" width="27.2" height=".8" fill="#1c2a4a" opacity=".2"/>';
 /* ほし(まどの よる) */
 o+='<g class="pstars"><circle cx="43" cy="14" r=".5" fill="#fff"/><circle cx="55" cy="12" r=".4" fill="#fff"/><circle cx="58" cy="19" r=".5" fill="#fff"/><circle cx="45" cy="23" r=".35" fill="#fff"/></g>';
 return o}
var CSS="#ohStage #ohSeasonIco{width:11%!important;height:auto!important;aspect-ratio:1/1;top:3%!important;right:3%!important}#ohStage #ohSeasonIco svg{width:100%;height:100%}.ohstage .bhp,.ohstage .bhpf{display:block;position:absolute;inset:0;width:100%;height:100%;pointer-events:none}"
+".ohstage .bhp{z-index:0}.ohstage .bhpf{z-index:1}.ohstage .ohfloor{display:none}.ohprop.p-orgel,.ohprop.p-candy{left:65%!important}"
+".bhp .pd-e,.bhp .pd-n,.bhp .pbeam,.bhpf .pstars{opacity:0;transition:opacity 1s}.ohstage.t-evening .bhp .pd-e{opacity:.12}.ohstage.t-night .bhp .pd-n{opacity:.34}.ohstage.asleep .bhp .pd-n{opacity:.4}"
+".ohstage.t-morning .bhp .pbeam,.ohstage.t-day .bhp .pbeam{opacity:.2}.ohstage.t-night .bhpf .pstars{opacity:.95}"
+".bhp .pbg{opacity:0;transition:opacity 1s}.ohstage.t-evening .bhp .pbg{opacity:.5}.ohstage.t-night .bhp .pbg{opacity:1}"
+"@media(prefers-reduced-motion:no-preference){.bhpf .pcur{transform-origin:50% 0;animation:pcs 9s ease-in-out infinite}@keyframes pcs{0%,100%{transform:skewX(0)}50%{transform:skewX(.5deg)}}}";
function mk(cls,inner){var s=document.createElementNS("http://www.w3.org/2000/svg","svg");s.setAttribute("class",cls);s.setAttribute("viewBox","0 0 100 100");s.setAttribute("preserveAspectRatio","none");s.setAttribute("aria-hidden","true");s.innerHTML=inner;return s}
var cur="";
function rid(st){var m=(st.className||"").match(/rm-([a-z]+)/);return m?m[1]:""}
function build(){var st=document.getElementById("ohStage");if(!st)return false;var win=st.querySelector(".ohwin");if(!win)return false;
 var id=rid(st);if(!id||!P[id])return false;if(id===cur&&st.querySelector(".bhp"))return true;
 if(!document.getElementById("bhpCss")){var s=document.createElement("style");s.id="bhpCss";s.textContent=CSS;document.head.appendChild(s)}
 st.querySelectorAll(".bhp,.bhpf").forEach(function(e){e.remove()});
 var c=P[id];st.insertBefore(mk("bhp",wall(c)),win);win.parentNode.insertBefore(mk("bhpf",front(c)),win.nextSibling);cur=id;
 try{window.dispatchEvent(new CustomEvent("bhproom",{detail:id}))}catch(e){}return true}
var st=document.getElementById("ohStage");if(st){try{new MutationObserver(function(){build()}).observe(st,{attributes:true,attributeFilter:["class"]})}catch(e){}build()}else{var n=0,t=setInterval(function(){st=document.getElementById("ohStage");if(st){clearInterval(t);try{new MutationObserver(function(){build()}).observe(st,{attributes:true,attributeFilter:["class"]})}catch(e){}build()}else if(++n>80)clearInterval(t)},150)}})();
