/* bonroom_real.js: ボンたちのおうちの「みんなの居間」と「台所」を、暮らしている感じの絵にする。
   個室(おこ個室など)は さわらない。家具の ボタンの ばしょと 反応は そのまま、絵と 小物だけ 足す。 */
(function(){
"use strict";
var NS="http://www.w3.org/2000/svg";
var CSS=[
".hmst.house-living,.hmst.house-kitchen{background:#d8bf98}",
".hmst.house-living>.win,.hmst.house-living>.dec,.hmst.house-kitchen>.win,.hmst.house-kitchen>.dec{display:none}",
".hmst .bhr{position:absolute;inset:0;width:100%;height:100%;z-index:0;pointer-events:none;display:block}",
".hmst.house-living .bh-furniture,.hmst.house-kitchen .bh-furniture{background:none!important;border:0!important;border-radius:10px!important;filter:none!important;opacity:1!important;box-shadow:none!important}",
".hmst.house-living .bh-furniture:before,.hmst.house-living .bh-furniture:after,.hmst.house-kitchen .bh-furniture:before,.hmst.house-kitchen .bh-furniture:after{display:none!important}",
".hmst.house-living .bh-furniture:active,.hmst.house-living .bh-furniture.used,.hmst.house-kitchen .bh-furniture:active,.hmst.house-kitchen .bh-furniture.used{background:rgba(255,240,190,.34)!important;transform:none!important}",
/* きょの ばしょ (%) */
".hmst.house-living .bh-sofa{left:3%;top:41%;width:32%;height:30%;bottom:auto;right:auto}",
".hmst.house-living .bh-table{left:57%;top:66%;width:28%;height:14%;bottom:auto;right:auto}",
".hmst.house-living .bh-shelf{left:77%;top:12%;width:20%;height:44%;bottom:auto;right:auto}",
".hmst.house-living .bh-rug{left:24%;top:77%;width:50%;height:18%;bottom:auto;right:auto}",
".hmst.house-kitchen .bh-cupboard{left:3%;top:5%;width:34%;height:30%;bottom:auto;right:auto}",
".hmst.house-kitchen .bh-counter{left:3%;top:42%;width:54%;height:23%;bottom:auto;right:auto}",
".hmst.house-kitchen .bh-stove{left:62%;top:38%;width:35%;height:27%;bottom:auto;right:auto}",
".hmst.house-kitchen .bh-basket{left:45%;top:36%;width:11%;height:11%;bottom:auto;right:auto}",
/* じかんたい */
".hmst .bhr .sk-m,.hmst .bhr .sk-e,.hmst .bhr .sk-n,.hmst .bhr .glow,.hmst .bhr .beam,.hmst .bhr .stars{opacity:0;transition:opacity 1s}",
".hmst.t-morning .bhr .sk-m,.hmst.t-day .bhr .sk-d{opacity:1}",
".hmst .bhr .sk-d{opacity:0}",
".hmst.t-evening .bhr .sk-e,.hmst.t-night .bhr .sk-n,.hmst.t-night .bhr .stars{opacity:1}",
".hmst .bhr .dm-e,.hmst .bhr .dm-n{opacity:0;transition:opacity 1s}.hmst.t-evening .bhr .dm-e{opacity:.13}.hmst.t-night .bhr .dm-n{opacity:.4}",
".hmst.t-morning .bhr .beam{opacity:.55}.hmst.t-day .bhr .beam{opacity:.35}.hmst.t-evening .bhr .beam{opacity:.3;}",
".hmst.t-evening .bhr .glow{opacity:.5}.hmst.t-night .bhr .glow{opacity:.95}",
/* うごき */
"@keyframes bhrSteam{0%{transform:translateY(0);opacity:0}25%{opacity:.7}100%{transform:translateY(-9px);opacity:0}}",
"@keyframes bhrSway{0%,100%{transform:skewX(0)}50%{transform:skewX(1.4deg)}}",
"@keyframes bhrMote{0%,100%{transform:translate(0,0);opacity:.15}50%{transform:translate(1.5px,-2px);opacity:.7}}",
".hmst .bhr .steam{animation:bhrSteam 3.4s ease-out infinite;transform-box:fill-box}.hmst .bhr .steam.s2{animation-delay:1.1s}.hmst .bhr .steam.s3{animation-delay:2.2s}",
".hmst .bhr .curt{transform-box:fill-box;transform-origin:50% 0;animation:bhrSway 9s ease-in-out infinite}",
".hmst .bhr .mote{animation:bhrMote 6s ease-in-out infinite}.hmst .bhr .mote.m2{animation-delay:2s}.hmst .bhr .mote.m3{animation-delay:4s}",
"@media (prefers-reduced-motion:reduce){.hmst .bhr .steam,.hmst .bhr .curt,.hmst .bhr .mote{animation:none!important}.hmst .bhr .steam{opacity:.4}}"
].join("\n");

function defs(){return '<defs>'+
'<linearGradient id="rwood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c79a62"/><stop offset="1" stop-color="#a87a47"/></linearGradient>'+
'<linearGradient id="rwall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f5e7c8"/><stop offset="1" stop-color="#ead5ad"/></linearGradient>'+
'<linearGradient id="rkwall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbeed2"/><stop offset="1" stop-color="#f0dcb4"/></linearGradient>'+
'<linearGradient id="rskd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9fd3f0"/><stop offset="1" stop-color="#e6f5ff"/></linearGradient>'+
'<linearGradient id="rskm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd9a8"/><stop offset="1" stop-color="#fff1d2"/></linearGradient>'+
'<linearGradient id="rske" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f08f6b"/><stop offset="1" stop-color="#fbc88f"/></linearGradient>'+
'<linearGradient id="rskn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#16204a"/><stop offset="1" stop-color="#3a4a86"/></linearGradient>'+
'<linearGradient id="rbeam" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff6cf" stop-opacity=".85"/><stop offset="1" stop-color="#fff6cf" stop-opacity="0"/></linearGradient>'+
'<radialGradient id="rglow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffe9a8" stop-opacity=".95"/><stop offset="1" stop-color="#ffe9a8" stop-opacity="0"/></radialGradient>'+
'<filter id="rblur" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation=".9"/></filter>'+
'<filter id="rblur2" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="2.2"/></filter>'+
'</defs>'}

function sky(x,y,w,h){ /* まどの そと。じかんたいで きりかわる */
 return '<g><rect class="sk-d" x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="url(#rskd)" style="opacity:1"/>'+
 '<rect class="sk-m" x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="url(#rskm)"/>'+
 '<rect class="sk-e" x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="url(#rske)"/>'+
 '<rect class="sk-n" x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="url(#rskn)"/>'+
 '<g class="stars" fill="#fff"><circle cx="'+(x+w*.2)+'" cy="'+(y+h*.2)+'" r=".5"/><circle cx="'+(x+w*.62)+'" cy="'+(y+h*.14)+'" r=".4"/><circle cx="'+(x+w*.8)+'" cy="'+(y+h*.38)+'" r=".55"/><circle cx="'+(x+w*.4)+'" cy="'+(y+h*.42)+'" r=".35"/></g>'+
 '<ellipse cx="'+(x+w*.3)+'" cy="'+(y+h*.3)+'" rx="'+(w*.2)+'" ry="'+(h*.1)+'" fill="#fff" opacity=".7" class="cl"/>'+
 '<path d="M'+x+' '+(y+h)+' Q'+(x+w*.3)+' '+(y+h*.74)+' '+(x+w*.55)+' '+(y+h*.86)+' T'+(x+w)+' '+(y+h*.8)+' V'+(y+h)+' Z" fill="#7fb07a" opacity=".85"/></g>'}

function windowFrame(x,y,w,h,curt){
 var s=sky(x+1,y+1,w-2,h-2);
 var o='<rect x="'+(x-1.2)+'" y="'+(y-1.2)+'" width="'+(w+2.4)+'" height="'+(h+2.4)+'" rx="1" fill="#f6efe2" stroke="#8a6a49" stroke-width=".5"/>'+s+
  '<rect x="'+(x+w/2-.5)+'" y="'+(y+1)+'" width="1" height="'+(h-2)+'" fill="#f6efe2" stroke="#8a6a49" stroke-width=".25"/>'+
  '<rect x="'+(x+1)+'" y="'+(y+h*.46)+'" width="'+(w-2)+'" height=".9" fill="#f6efe2" stroke="#8a6a49" stroke-width=".25"/>'+
  '<rect x="'+(x-2.2)+'" y="'+(y+h+1.2)+'" width="'+(w+4.4)+'" height="1.8" rx=".5" fill="#e6d3b1" stroke="#8a6a49" stroke-width=".4"/>';
 if(curt){ /* カーテン */
  o+='<g class="curt"><path d="M'+(x-3.5)+' '+(y-2.6)+' H'+(x+w*.28)+' Q'+(x+w*.2)+' '+(y+h*.5)+' '+(x+w*.3)+' '+(y+h+1)+' H'+(x-3.5)+' Z" fill="#e9a89a"/>'+
  '<path d="M'+(x+w*.06)+' '+(y-2)+' Q'+(x+w*.02)+' '+(y+h*.5)+' '+(x+w*.08)+' '+(y+h+1)+'" stroke="#c77f70" stroke-width=".5" fill="none"/>'+
  '<path d="M'+(x+w*.16)+' '+(y-2)+' Q'+(x+w*.12)+' '+(y+h*.5)+' '+(x+w*.18)+' '+(y+h+1)+'" stroke="#c77f70" stroke-width=".4" fill="none"/></g>'+
  '<g class="curt" style="animation-delay:1.6s"><path d="M'+(x+w+3.5)+' '+(y-2.6)+' H'+(x+w*.72)+' Q'+(x+w*.8)+' '+(y+h*.5)+' '+(x+w*.7)+' '+(y+h+1)+' H'+(x+w+3.5)+' Z" fill="#e9a89a"/>'+
  '<path d="M'+(x+w*.94)+' '+(y-2)+' Q'+(x+w*.98)+' '+(y+h*.5)+' '+(x+w*.92)+' '+(y+h+1)+'" stroke="#c77f70" stroke-width=".5" fill="none"/></g>'+
  '<rect x="'+(x-5)+'" y="'+(y-3.6)+'" width="'+(w+10)+'" height="1" rx=".5" fill="#8a6a49"/>';
 }
 return o}

function clock(cx,cy,r){
 var d=new Date(),m=d.getMinutes(),h=d.getHours()%12+m/60,ha=h*30,ma=m*6;
 function hand(a,len,wd,col){var rad=(a-90)*Math.PI/180;return '<line x1="'+cx+'" y1="'+cy+'" x2="'+(cx+Math.cos(rad)*len).toFixed(2)+'" y2="'+(cy+Math.sin(rad)*len).toFixed(2)+'" stroke="'+col+'" stroke-width="'+wd+'" stroke-linecap="round"/>'}
 var t='';for(var i=0;i<12;i++){var a=i*30*Math.PI/180;t+='<line x1="'+(cx+Math.sin(a)*(r-.9)).toFixed(2)+'" y1="'+(cy-Math.cos(a)*(r-.9)).toFixed(2)+'" x2="'+(cx+Math.sin(a)*(r-.2)).toFixed(2)+'" y2="'+(cy-Math.cos(a)*(r-.2)).toFixed(2)+'" stroke="#6b4a2f" stroke-width=".3"/>'}
 return '<g class="rclock"><circle cx="'+cx+'" cy="'+(cy+.5)+'" r="'+(r+.6)+'" fill="#000" opacity=".12" filter="url(#rblur)"/><circle cx="'+cx+'" cy="'+cy+'" r="'+(r+.7)+'" fill="#8a5a36"/><circle cx="'+cx+'" cy="'+cy+'" r="'+r+'" fill="#fffaf0"/>'+t+hand(ha,r*.5,.55,"#3b2a1c")+hand(ma,r*.78,.35,"#3b2a1c")+'<circle cx="'+cx+'" cy="'+cy+'" r=".5" fill="#a33"/></g>'}

function plant(x,y,s){ /* はちうえ。x,y は はちの ひだりうえ */
 return '<g transform="translate('+x+' '+y+') scale('+s+')"><ellipse cx="6" cy="14.6" rx="6.4" ry="1.3" fill="#000" opacity=".16"/>'+
 '<path d="M6 8 C0 5 -1 -1 2 -5 C4 -1 5 3 6 8Z" fill="#5f9a53"/><path d="M6 8 C6 1 8 -5 9 -9 C11 -4 9 3 6 8Z" fill="#74b063"/><path d="M6 8 C11 4 14 -1 15 -4 C16 1 12 6 6 8Z" fill="#4f8c49"/><path d="M6 8 C2 6 -3 5 -5 3 C-1 1 3 3 6 8Z" fill="#6aa85b"/>'+
 '<path d="M1 8 H11 L10 14.6 H2 Z" fill="#c9774f"/><rect x=".6" y="7.4" width="10.8" height="1.8" rx=".5" fill="#d98a60"/></g>'}

function mote(){return '<g fill="#fff8d8"><circle class="mote" cx="20" cy="30" r=".35"/><circle class="mote m2" cx="26" cy="38" r=".3"/><circle class="mote m3" cx="14" cy="42" r=".28"/><circle class="mote m2" cx="30" cy="26" r=".25"/></g>'}

/* ===== 居間 ===== */
function living(){
 var o=defs();
 /* かべ・はば木・ゆか */
 o+='<rect x="0" y="0" width="100" height="52" fill="url(#rwall)"/>';
 for(var i=0;i<20;i++)o+='<rect x="'+(i*5+1.8)+'" y="0" width=".5" height="38" fill="#e0c694" opacity=".35"/>'; /* しまの かべがみ */
 o+='<rect x="0" y="38" width="100" height="14" fill="#f2e3c4"/><rect x="0" y="37.4" width="100" height="1" fill="#d9bb86"/><rect x="0" y="51" width="100" height="1.6" fill="#c9a470"/>';
 o+='<rect x="0" y="52" width="100" height="38" fill="url(#rwood)"/>';
 for(var j=0;j<9;j++){var yy=52+j*4.3;o+='<line x1="0" y1="'+yy+'" x2="100" y2="'+yy+'" stroke="#8f6636" stroke-width=".25" opacity=".55"/>'}
 for(var k=0;k<22;k++){var xx=(k*13.7+(k%3)*4)%100,yy2=52+((k*7)%9)*4.3;o+='<line x1="'+xx+'" y1="'+yy2+'" x2="'+xx+'" y2="'+(yy2+4.3)+'" stroke="#8f6636" stroke-width=".2" opacity=".5"/>'}
 o+='<rect x="0" y="52" width="100" height="3" fill="#000" opacity=".1" filter="url(#rblur)"/>';
 /* まど */
 o+=windowFrame(8,7,24,27,true);
 o+='<polygon class="beam" points="9,10 31,10 70,74 38,74" fill="url(#rbeam)"/>'+mote();
 o+=plant(11,21.5,.55);
 /* えと かべかけ */
 o+='<rect x="38" y="9.6" width="14" height="11" rx=".6" fill="#000" opacity=".14" filter="url(#rblur)"/><rect x="37.5" y="8.5" width="14" height="11" fill="#9a6b43"/><rect x="38.5" y="9.5" width="12" height="9" fill="#bfe3f2"/><path d="M38.5 18.5 L42 13.5 L44.5 16 L47 12 L50.5 18.5 Z" fill="#6ea35c"/><circle cx="47.6" cy="11.8" r="1.3" fill="#ffd45e"/>';
 o+='<rect x="55" y="12.5" width="6" height="7.5" fill="#9a6b43"/><rect x="55.7" y="13.2" width="4.6" height="6.1" fill="#fff4dc"/><path d="M58 18.2 c-2-1.4-2.3-3 -.9-3.6 c.6-.2 1.1.1 1.3.6 c.2-.5.7-.8 1.3-.6 c1.4.6 1.1 2.2-1.7 3.6Z" fill="#e87a7a"/>';
 o+=clock(70,13,4.6);
 /* ほんだな */
 o+='<rect x="78" y="13" width="19" height="39" rx=".8" fill="#000" opacity=".16" filter="url(#rblur)" transform="translate(.8 .8)"/>';
 o+='<rect x="77" y="12" width="19" height="39" rx=".8" fill="#a8764a" stroke="#6e4a2b" stroke-width=".4"/><rect x="78.2" y="13.2" width="16.6" height="36.6" fill="#7e5636"/>';
 var shelfY=[24.6,36.2,49];var bk=['#d35b55','#4a86c8','#e6b94a','#5aa06a','#8e62b4','#e58a45','#3f6e91','#c9514a'];
 var rows=[[13.2,24.6],[25.8,36.2],[37.4,49]];
 rows.forEach(function(r,ri){var x=78.8,n=0;while(x<94){var w=1.3+((n*7+ri*3)%5)*.35,h=(r[1]-r[0])-1.8-((n*5+ri)%4)*.9;if(ri===1&&n===5){x+=3;n++;continue}
  o+='<rect x="'+x.toFixed(2)+'" y="'+(r[1]-h).toFixed(2)+'" width="'+w.toFixed(2)+'" height="'+h.toFixed(2)+'" fill="'+bk[(n+ri*2)%bk.length]+'"/><line x1="'+(x+w*.3).toFixed(2)+'" y1="'+(r[1]-h+1).toFixed(2)+'" x2="'+(x+w*.3).toFixed(2)+'" y2="'+(r[1]-1).toFixed(2)+'" stroke="#fff" stroke-width=".15" opacity=".5"/>';x+=w+.1;n++}
  o+='<rect x="77.6" y="'+r[1]+'" width="18" height="1" fill="#a8764a"/>'});
 o+='<g transform="translate(86 29.5)"><ellipse cx="0" cy="4" rx="3" ry=".6" fill="#000" opacity=".15"/><circle cx="0" cy="1" r="2.6" fill="#e7b07a"/><circle cx="-1.8" cy="-1" r="1" fill="#e7b07a"/><circle cx="1.8" cy="-1" r="1" fill="#e7b07a"/><circle cx="-.9" cy=".8" r=".3" fill="#4a3426"/><circle cx=".9" cy=".8" r=".3" fill="#4a3426"/><ellipse cx="0" cy="1.8" rx=".7" ry=".5" fill="#f6d7b8"/></g>'; /* くまの ぬいぐるみ */
 /* ソファ */
 o+='<ellipse cx="19" cy="66" rx="17.5" ry="2.4" fill="#000" opacity=".2" filter="url(#rblur)"/>';
 o+='<rect x="4" y="41" width="30" height="16" rx="4" fill="#b86f4e" stroke="#7a4631" stroke-width=".4"/><rect x="2.6" y="47" width="6" height="16" rx="3" fill="#c98260" stroke="#7a4631" stroke-width=".4"/><rect x="29.4" y="47" width="6" height="16" rx="3" fill="#c98260" stroke="#7a4631" stroke-width=".4"/>';
 o+='<rect x="8" y="51" width="22" height="11" rx="2.4" fill="#d89873" stroke="#7a4631" stroke-width=".3"/><line x1="19" y1="51.6" x2="19" y2="61.6" stroke="#a9694a" stroke-width=".3"/>';
 o+='<path d="M9 55 Q18 53 30 57 L30 62 H9Z" fill="#7aa0c8" opacity=".9"/><path d="M9 55 Q18 53 30 57" stroke="#e8f1fb" stroke-width=".4" fill="none"/>'; /* ブランケット */
 o+='<rect x="10.5" y="43.4" width="7.4" height="7.4" rx="1.6" fill="#f3c04e" transform="rotate(-8 14 47)"/><rect x="21" y="43.4" width="7.4" height="7.4" rx="1.6" fill="#7bbf8a" transform="rotate(7 25 47)"/>';
 o+='<rect x="5.4" y="62.6" width="2" height="2.4" fill="#5c3a28"/><rect x="31.4" y="62.6" width="2" height="2.4" fill="#5c3a28"/>';
 /* すこし しょうめい(フロアランプ) */
 o+='<g><ellipse cx="38.6" cy="61.2" rx="3" ry=".7" fill="#000" opacity=".16"/><rect x="38.2" y="42" width=".8" height="19" fill="#5c4630"/><path d="M34.5 42 L42.7 42 L41 36 H36.2 Z" fill="#f3dcae" stroke="#b28b55" stroke-width=".3"/></g>';
 o+='<ellipse class="glow" cx="38.6" cy="40" rx="10" ry="9" fill="url(#rglow)"/>';
 /* ラグ */
 o+='<ellipse cx="49" cy="80" rx="25" ry="8.6" fill="#000" opacity=".14" filter="url(#rblur)" transform="translate(0 1)"/>';
 o+='<ellipse cx="49" cy="79" rx="25" ry="8.3" fill="#d98f84" stroke="#a85f56" stroke-width=".4"/><ellipse cx="49" cy="79" rx="21" ry="6.6" fill="#f2d9a6"/><ellipse cx="49" cy="79" rx="17" ry="5" fill="#d98f84" opacity=".85"/><ellipse cx="49" cy="79" rx="12" ry="3.4" fill="#f2d9a6"/>';
 for(var f=0;f<26;f++){var a=f/26*Math.PI*2;o+='<line x1="'+(49+Math.cos(a)*25).toFixed(2)+'" y1="'+(79+Math.sin(a)*8.3).toFixed(2)+'" x2="'+(49+Math.cos(a)*26.6).toFixed(2)+'" y2="'+(79+Math.sin(a)*9).toFixed(2)+'" stroke="#a85f56" stroke-width=".3"/>'}
 /* ひくい テーブル */
 o+='<ellipse cx="71" cy="72.6" rx="13" ry="3" fill="#000" opacity=".2" filter="url(#rblur)"/>';
 o+='<rect x="59.5" y="68" width="1.6" height="5" fill="#6f4a2e"/><rect x="81" y="68" width="1.6" height="5" fill="#6f4a2e"/><rect x="62.4" y="69.4" width="1.4" height="4.6" fill="#7e5636"/><rect x="78" y="69.4" width="1.4" height="4.6" fill="#7e5636"/>';
 o+='<ellipse cx="71" cy="67.2" rx="13.2" ry="3.4" fill="#b87f4c" stroke="#6f4a2e" stroke-width=".4"/><ellipse cx="71" cy="66.8" rx="11.4" ry="2.7" fill="#cf9a64"/>';
 o+='<ellipse cx="66" cy="66.5" rx="2.6" ry=".9" fill="#fff"/><rect x="63.6" y="64.2" width="4.8" height="2.2" rx=".8" fill="#fff" stroke="#c5b79b" stroke-width=".2"/><path d="M68.4 64.8 q1.4 .2 .6 1.4" stroke="#c5b79b" stroke-width=".25" fill="none"/>';
 o+='<ellipse cx="75" cy="66.6" rx="1.9" ry=".7" fill="#fff"/><path d="M73.4 65.6 h3.2 l-.4 1.8 h-2.4z" fill="#fffaf0" stroke="#c5b79b" stroke-width=".2"/><ellipse cx="75" cy="65.6" rx="1.6" ry=".5" fill="#8a5a36"/>';
 o+='<ellipse cx="70.5" cy="67.4" rx="3" ry=".9" fill="#f6efe2" stroke="#c5b79b" stroke-width=".2"/><circle cx="69.6" cy="66.8" r="1" fill="#e8b25a"/><circle cx="71.4" cy="66.9" r=".9" fill="#d98a5a"/><circle cx="70.6" cy="66.4" r=".8" fill="#e8b25a"/>'; /* おやつ */
 o+='<path class="steam" d="M66 63.6 q-1 -1.2 0 -2.4 q1 -1.2 0 -2.4" stroke="#fff" stroke-width=".5" fill="none" opacity=".7"/>';
 /* ゆかの こもの */
 o+='<g transform="translate(90.5 80)"><ellipse cx="2.6" cy="3.2" rx="5" ry="1" fill="#000" opacity=".14"/><path d="M0 2 q0-3 3-3 h3 q1 0 1 1.5 q0 2.5-3 3.5 h-4z" fill="#7bbf8a" stroke="#4a8a5a" stroke-width=".3"/></g>';
 o+='<g transform="translate(14 74)"><rect x="0" y="0" width="7" height="1.5" fill="#e87a7a"/><rect x=".6" y="1.5" width="6.4" height="1.5" fill="#6aa0d8"/><rect x="0" y="3" width="7.4" height="1.4" fill="#f3c04e"/><ellipse cx="3.6" cy="4.8" rx="5" ry=".7" fill="#000" opacity=".13"/></g>'; /* つみほん */
 o+='<g transform="translate(40 85)"><rect x="0" y="0" width="3.4" height="3.4" fill="#e87a7a" stroke="#a24a4a" stroke-width=".25"/><rect x="3.8" y="1" width="3.4" height="3.4" fill="#6aa0d8" stroke="#3f6ea0" stroke-width=".25"/><rect x="1.6" y="-3" width="3.4" height="3.4" fill="#f3c04e" stroke="#b58a1f" stroke-width=".25"/></g>'; /* つみき */
 o+=plant(1.5,64,.62).replace('translate(1.5 64)','translate(86 61)');
 return o}

/* ===== 台所 ===== */
function kitchen(){
 var o=defs();
 o+='<rect x="0" y="0" width="100" height="52" fill="url(#rkwall)"/>';
 /* タイル(ながし台の うしろ) */
 o+='<rect x="0" y="24" width="100" height="28" fill="#f4f0e6"/>';
 for(var r=0;r<7;r++){var yy=24+r*4;o+='<line x1="0" y1="'+yy+'" x2="100" y2="'+yy+'" stroke="#d6cdb9" stroke-width=".3"/>';
  for(var c=0;c<26;c++){var xx=c*4+(r%2?2:0);o+='<line x1="'+xx+'" y1="'+yy+'" x2="'+xx+'" y2="'+(yy+4)+'" stroke="#d6cdb9" stroke-width=".3"/>'}}
 o+='<rect x="0" y="23.2" width="100" height="1" fill="#d9bb86"/>';
 /* ゆか(チェッカー) */
 o+='<rect x="0" y="52" width="100" height="38" fill="#e9dcc0"/>';
 for(var i=0;i<10;i++)for(var j=0;j<6;j++){if((i+j)%2===0)o+='<polygon points="'+(i*10)+','+(52+j*6.4)+' '+(i*10+10)+','+(52+j*6.4)+' '+(i*10+10)+','+(52+j*6.4+6.4)+' '+(i*10)+','+(52+j*6.4+6.4)+'" fill="#c9a070" opacity=".55"/>'}
 o+='<rect x="0" y="52" width="100" height="3" fill="#000" opacity=".1" filter="url(#rblur)"/>';
 /* まど(ながしの うえ、まんなか) */
 o+=windowFrame(41,8,25,24,false);
 o+='<path d="M40 7 H67 V14 Q64.5 12 62 14 Q59.5 12 57 14 Q54.5 12 52 14 Q49.5 12 47 14 Q44.5 12 42 14 Q41 13 40 14Z" fill="#fff3d9" stroke="#e0c58f" stroke-width=".3"/>'; /* カフェカーテン */
 o+='<polygon class="beam" points="42,12 65,12 88,76 52,76" fill="url(#rbeam)"/>'+mote();
 o+='<g transform="translate(47 30.4)"><rect x="0" y="0" width="5" height="3" fill="#c9774f"/><path d="M2.5 0 q-3-3 -2-5 q2 1 2 5 q0-4 3-5 q1 2 -3 5Z" fill="#5f9a53"/></g>'; /* ハーブ */
 o+='<g transform="translate(57 29.4)"><rect x="0" y="0" width="5.4" height="4" rx=".6" fill="#f6efe2" stroke="#c5b79b" stroke-width=".25"/><ellipse cx="2.7" cy=".2" rx="2.2" ry=".5" fill="#8a5a36"/></g>';
 /* うえの 食器だな(ひだり) */
 o+='<rect x="3.6" y="6.2" width="34" height="27" rx=".8" fill="#000" opacity=".16" filter="url(#rblur)" transform="translate(.8 1)"/>';
 o+='<rect x="3" y="5" width="34" height="27" rx=".8" fill="#b9814f" stroke="#6e4a2b" stroke-width=".4"/>';
 o+='<rect x="4.6" y="6.6" width="15.2" height="24" fill="#f5eede" opacity=".5"/><rect x="20.2" y="6.6" width="15.2" height="24" fill="#f5eede" opacity=".5"/><line x1="19.8" y1="5" x2="19.8" y2="32" stroke="#6e4a2b" stroke-width=".5"/>';
 [[12.6],[20.6],[28.4]].forEach(function(s){o+='<rect x="4.6" y="'+s[0]+'" width="30.8" height=".8" fill="#a8764a"/>'});
 for(var p=0;p<3;p++)o+='<ellipse cx="'+(8.6+p*3.4)+'" cy="11.6" rx="1.8" ry=".7" fill="#fff" stroke="#c5b79b" stroke-width=".2"/><ellipse cx="'+(8.6+p*3.4)+'" cy="10.6" rx="1.8" ry=".7" fill="#e9f1f7" stroke="#c5b79b" stroke-width=".2"/>';
 for(var q=0;q<4;q++)o+='<path d="M'+(24+q*2.8)+' 19.8 h2.2 l-.3 -3 h-1.6z" fill="'+['#f3c04e','#e87a7a','#7bbf8a','#6aa0d8'][q]+'" stroke="#fff" stroke-width=".2"/>';
 o+='<rect x="6" y="22.8" width="9" height="5.4" rx=".6" fill="#fff" stroke="#c5b79b" stroke-width=".25"/><rect x="24" y="23.4" width="9" height="4.8" rx=".6" fill="#7bbf8a" stroke="#4a8a5a" stroke-width=".25"/>';
 o+='<circle cx="19.2" cy="18" r=".7" fill="#e6d3b1"/><circle cx="20.4" cy="18" r=".7" fill="#e6d3b1"/>';
 /* ながし台(カウンター) */
 o+='<ellipse cx="30" cy="59.4" rx="29" ry="1.8" fill="#000" opacity=".2" filter="url(#rblur)"/>';
 o+='<rect x="3" y="41" width="55" height="17" fill="#c58f58" stroke="#6e4a2b" stroke-width=".4"/><rect x="2" y="39.6" width="57" height="2.6" rx=".6" fill="#efe6d4" stroke="#a89774" stroke-width=".3"/>';
 [[5,15],[22,15],[39,15]].forEach(function(d){o+='<rect x="'+(d[0]+1)+'" y="44.4" width="14" height="11.2" rx=".6" fill="#d7a36c" stroke="#8a5a36" stroke-width=".3"/><circle cx="'+(d[0]+7.6)+'" cy="46.2" r=".6" fill="#6e4a2b"/>'});
 o+='<rect x="2.6" y="57.4" width="56" height="1.4" fill="#8a5a36"/>';
 /* シンクと じゃぐち */
 o+='<rect x="9" y="38.8" width="14" height="1.4" rx=".4" fill="#aeb8c2"/><rect x="10" y="39.6" width="12" height=".7" fill="#8a96a2"/>';
 o+='<path d="M24.6 39.4 v-6 q0-2 2-2 h2.6" stroke="#aeb8c2" stroke-width="1.2" fill="none" stroke-linecap="round"/><rect x="23.6" y="38.6" width="2.4" height="1" fill="#8a96a2"/>';
 /* カッティングボード・やさい・かご */
 o+='<rect x="29" y="38.2" width="12" height="1.8" rx=".5" fill="#d9b27c" stroke="#a37845" stroke-width=".25"/><circle cx="32" cy="37.4" r="1.5" fill="#e87a4a"/><circle cx="35" cy="37.7" r="1.2" fill="#7bbf8a"/><rect x="37.4" y="36.6" width="2.6" height="1.4" rx=".5" fill="#f3a04a"/>';
 o+='<g><path d="M45.4 38 h10.6 l-1.2 -5.4 h-8.2z" fill="#d6a867" stroke="#986a40" stroke-width=".3"/><path d="M46 33.2 q1-3.4 3-1.4 q1.8-2.6 3.4 .2 q2-1 2.6 1.2z" fill="#e8b25a"/><circle cx="48.6" cy="32.4" r="1.7" fill="#d9573f"/><circle cx="52.4" cy="32" r="1.6" fill="#7bbf5a"/><path d="M46 35.4 h9.6 M46.6 37 h8.6" stroke="#986a40" stroke-width=".25"/></g>';
 o+='<rect x="6" y="35.4" width="6.4" height="3.8" rx=".7" fill="#f6efe2" stroke="#c5b79b" stroke-width=".25"/><rect x="6" y="35.4" width="6.4" height="1.2" fill="#e87a7a"/>'; /* ざいりょうの びん */
 o+='<path d="M13.4 39.2 L13.4 36.6 q0-1.8 1.8-1.8 h1.8 q1.8 0 1.8 1.8 v2.6z" fill="#f3dcae" stroke="#b28b55" stroke-width=".25"/>';
 /* ぬのきん */
 o+='<path d="M57 40 l-.5 13 q2.2 1.6 4.2 0 l.4-13z" fill="#7aa0c8"/><path d="M57.6 44 h3.6 M57.4 48 h3.6" stroke="#fff" stroke-width=".4" opacity=".8"/>';
 /* コンロ + フード */
 o+='<path d="M62 10 h29 l3 10 h-35z" fill="#c9c0b4" stroke="#8d8374" stroke-width=".4"/><rect x="63.6" y="19.6" width="27.8" height="1.6" fill="#a89e90"/>';
 o+='<rect x="64" y="8" width="26" height="2.4" fill="#aaa092"/>';
 [[66,'#aeb8c2'],[72,'#d9573f'],[78,'#6aa0d8'],[84,'#f3c04e']].forEach(function(u){o+='<line x1="'+u[0]+'" y1="21" x2="'+u[0]+'" y2="24" stroke="#6e6659" stroke-width=".3"/><rect x="'+(u[0]-1.8)+'" y="23.8" width="3.6" height="5.6" rx=".8" fill="'+u[1]+'"/>'});
 o+='<ellipse cx="78" cy="60.4" rx="17.5" ry="1.8" fill="#000" opacity=".2" filter="url(#rblur)"/>';
 o+='<rect x="62" y="40" width="33" height="19" rx="1.2" fill="#e8e4dc" stroke="#8d8374" stroke-width=".5"/><rect x="62" y="40" width="33" height="3.4" fill="#d8d3c8" stroke="#8d8374" stroke-width=".3"/>';
 o+='<rect x="66" y="46.6" width="25" height="9.4" rx="1" fill="#3b3a3a" stroke="#6e6659" stroke-width=".4"/><rect x="67.4" y="47.8" width="22.2" height="5.8" rx=".6" fill="#6c6a68" opacity=".7"/><rect x="69" y="44.4" width="19" height=".8" rx=".4" fill="#aeb8c2"/>';
 [[66.6],[72],[77.6],[83.2],[88.4]].forEach(function(x){o+='<circle cx="'+x[0]+'" cy="41.8" r=".85" fill="#4a4540"/>'});
 o+='<ellipse cx="68" cy="39.4" rx="5" ry="1.3" fill="#3b3a3a"/><ellipse cx="68" cy="39.4" rx="3.4" ry=".8" fill="none" stroke="#6e6659" stroke-width=".25"/><ellipse cx="86.6" cy="39.4" rx="5" ry="1.3" fill="#3b3a3a"/><ellipse cx="86.6" cy="39.4" rx="3.4" ry=".8" fill="none" stroke="#6e6659" stroke-width=".25"/>';
 /* おなべ+けむり */
 o+='<g><rect x="63.6" y="32.4" width="8.8" height="6.4" rx=".8" fill="#d9573f" stroke="#8a2f22" stroke-width=".35"/><rect x="62.4" y="32.2" width="11.2" height="1.4" rx=".6" fill="#e26a52" stroke="#8a2f22" stroke-width=".3"/><rect x="73.6" y="33.4" width="3.4" height=".9" fill="#5b4a3a"/><circle cx="68" cy="31.4" r=".7" fill="#5b4a3a"/></g>';
 o+='<path class="steam" d="M66 30.2 q-1.2 -1.6 0 -3.2 q1.2 -1.6 0 -3.2" stroke="#fff" stroke-width=".7" fill="none" opacity=".8"/><path class="steam s2" d="M69 30.2 q-1.2 -1.6 0 -3.2 q1.2 -1.6 0 -3.2" stroke="#fff" stroke-width=".7" fill="none" opacity=".8"/><path class="steam s3" d="M67.4 29.4 q-1 -1.4 0 -2.8 q1 -1.4 0 -2.8" stroke="#fff" stroke-width=".6" fill="none" opacity=".8"/>';
 /* やかん */
 o+='<g><ellipse cx="86.6" cy="38.6" rx="3.6" ry=".6" fill="#000" opacity=".15"/><path d="M83.2 38.4 q-.2-4.2 3.4-4.2 t3.4 4.2z" fill="#c9d3dc" stroke="#7c8896" stroke-width=".35"/><path d="M83.6 36 q-2.4-.4-2.8-2.2" stroke="#7c8896" stroke-width=".7" fill="none" stroke-linecap="round"/><path d="M84.4 34.6 q2.2-3.2 4.4 0" stroke="#5b4a3a" stroke-width=".6" fill="none"/><circle cx="86.6" cy="33.8" r=".6" fill="#5b4a3a"/></g>';
 /* ちゅうぼうどうぐ(ぶらさげ) */
 o+='<line x1="64" y1="31.6" x2="64" y2="32" stroke="#6e6659" stroke-width=".3"/>';
 o+='<line x1="92.4" y1="28" x2="92.4" y2="40" stroke="#6e6659" stroke-width=".5"/><path d="M92.4 29.6 l-2.2 5.6" stroke="#aeb8c2" stroke-width=".6"/><ellipse cx="89.6" cy="36.6" rx="1.7" ry="2" fill="#aeb8c2" stroke="#7c8896" stroke-width=".25"/><path d="M92.4 32 q2 1.6 0 5" stroke="#d9a36a" stroke-width=".9" fill="none"/>';
 /* ペンダントライト */
 o+='<line x1="52" y1="0" x2="52" y2="3.4" stroke="#5c4630" stroke-width=".4"/><path d="M48.2 7 q0-4 3.8-3.6 q3.8-.4 3.8 3.6z" fill="#f0c25a" stroke="#a37a2a" stroke-width=".3"/>';
 o+='<ellipse class="glow" cx="52" cy="10" rx="14" ry="12" fill="url(#rglow)"/>';
 /* ゆかの ようす: マット + かご */
 o+='<ellipse cx="25" cy="70" rx="13" ry="3.4" fill="#000" opacity=".12" filter="url(#rblur)"/><rect x="12.4" y="66.4" width="25" height="6.4" rx="1.4" fill="#e9a79a" stroke="#c77f70" stroke-width=".3"/><rect x="14" y="67.8" width="21.8" height="3.6" rx=".8" fill="#fff3d9"/><line x1="12.4" y1="69.6" x2="37.4" y2="69.6" stroke="#e9a79a" stroke-width=".35"/>';
 o+='<g transform="translate(60 61)"><ellipse cx="4" cy="6.8" rx="5.6" ry="1.1" fill="#000" opacity=".15"/><path d="M0 2 h8 l-.8 5 h-6.4z" fill="#c8a066" stroke="#8a6a3a" stroke-width=".3"/><path d="M.6 4 h6.8 M.8 5.6 h6.4" stroke="#8a6a3a" stroke-width=".25"/><circle cx="2.8" cy="1.4" r="1.6" fill="#e8b25a"/><circle cx="5.4" cy="1.2" r="1.5" fill="#d9573f"/></g>';
 o+='<g transform="translate(90 76)"><ellipse cx="2" cy="3.6" rx="3.4" ry=".7" fill="#000" opacity=".14"/><rect x="0" y="0" width="4" height="3.6" rx=".6" fill="#8a96a2"/><rect x=".4" y="-.6" width="3.2" height=".9" fill="#aeb8c2"/></g>'; /* ごみばこ */
 return o}

/* ===== 組み立て ===== */
function build(st){
 var kind=st.classList.contains("house-living")?"living":st.classList.contains("house-kitchen")?"kitchen":"";
 var old=st.querySelector(":scope>.bhr");
 if(!kind){if(old)old.remove();return}
 if(old&&old.getAttribute("data-room")===kind)return;
 if(old)old.remove();
 var svg=document.createElementNS(NS,"svg");
 svg.setAttribute("class","bhr");svg.setAttribute("viewBox","0 0 100 90");svg.setAttribute("preserveAspectRatio","none");svg.setAttribute("aria-hidden","true");svg.setAttribute("data-room",kind);
 var body=(kind==="living"?living():kitchen()),gl=body.match(/<ellipse class="glow"[^>]*\/>/g)||[];gl.forEach(function(x){body=body.replace(x,"")});
 svg.innerHTML=body+'<rect class="dm-e" x="0" y="0" width="100" height="90" fill="#f08c3c"/><rect class="dm-n" x="0" y="0" width="100" height="90" fill="#121850"/>'+gl.join("");
 st.insertBefore(svg,st.firstChild);
}
function tickClock(st){var c=st.querySelector(".rclock");if(!c||!st.classList.contains("house-living"))return;var old=st.querySelector(":scope>.bhr");if(!old)return;old.removeAttribute("data-room");build(st)}

function init(){
 var st=document.getElementById("hmSt");if(!st)return false;
 if(st.getAttribute("data-bhr"))return true;
 st.setAttribute("data-bhr","1");
 if(!document.getElementById("bhrCss")){var s=document.createElement("style");s.id="bhrCss";s.textContent=CSS;document.head.appendChild(s)}
 build(st);
 new MutationObserver(function(){build(st)}).observe(st,{attributes:true,attributeFilter:["class"]});
 setInterval(function(){tickClock(st)},60000);
 return true}
if(!init()){var n=0,t=setInterval(function(){if(init()||++n>60)clearInterval(t)},500)}
})();
