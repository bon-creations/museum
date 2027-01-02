/* bonroom_real2.js: おふろ・げんかん・にわ(縁側)・書斎を 絵にして、7体の個室に それぞれの 小物を 足す。
   家具ボタンの 反応は そのまま。絵だけ 足す。 */
(function(){
"use strict";
var NS="http://www.w3.org/2000/svg";
function R(x,y,w,h,f,s,r){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+f+'"'+(s?' stroke="'+s+'" stroke-width=".35"':'')+(r?' rx="'+r+'"':'')+'/>'}
function C(x,y,r,f,s){return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+f+'"'+(s?' stroke="'+s+'" stroke-width=".3"':'')+'/>'}
function E(x,y,rx,ry,f,o){return '<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+f+'"'+(o?' opacity="'+o+'"':'')+'/>'}
function P(d,f,s,w){return '<path d="'+d+'" fill="'+(f||'none')+'"'+(s?' stroke="'+s+'" stroke-width="'+(w||.35)+'" stroke-linecap="round" stroke-linejoin="round"':'')+'/>'}
function L(x1,y1,x2,y2,s,w){return '<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="'+s+'" stroke-width="'+(w||.4)+'" stroke-linecap="round"/>'}
function sh(x,y,rx){return E(x,y,rx,1.1,'#000',.16)}
var CSS=[
".hmst .bhr2{position:absolute;inset:0;width:100%;height:100%;z-index:0;pointer-events:none;display:block}",
 "#ohStage.room-image-active{background-repeat:no-repeat!important;background-position:center!important;background-size:100% 100%!important}",
"#ohStage.room-image-active{background-repeat:no-repeat!important;background-position:center!important;background-size:100% 100%!important;box-shadow:0 5px 18px rgba(46,36,28,.20),inset 0 0 0 1px rgba(255,248,234,.7)!important}",
"#ohStage.room-image-active::before{content:'';position:absolute;inset:0;z-index:1;pointer-events:none;opacity:0;transition:opacity 1.35s ease,background 1.35s ease}",
"#ohStage.room-image-active.t-morning::before{opacity:.78;background:radial-gradient(ellipse at 42% 34%,rgba(255,226,177,.26),transparent 48%),linear-gradient(120deg,rgba(255,242,207,.10),transparent 58%)}",
"#ohStage.room-image-active.t-day::before{opacity:.48;background:radial-gradient(ellipse at 42% 32%,rgba(255,250,220,.20),transparent 48%),linear-gradient(180deg,rgba(255,255,255,.05),transparent 56%)}",
"#ohStage.room-image-active.t-evening::before{opacity:1;background:linear-gradient(180deg,rgba(238,139,91,.12),rgba(112,58,67,.18)),radial-gradient(ellipse at 42% 34%,rgba(255,188,116,.28),transparent 49%)}",
"#ohStage.room-image-active.t-night::before{opacity:1;background:linear-gradient(180deg,rgba(17,27,69,.34),rgba(18,27,67,.22) 48%,rgba(13,20,54,.40)),radial-gradient(ellipse at 50% 9%,rgba(255,211,137,.34),transparent 22%),radial-gradient(ellipse at 8% 65%,rgba(255,199,125,.24),transparent 20%),radial-gradient(ellipse at 62% 42%,rgba(255,206,132,.19),transparent 25%)}",
"@media(prefers-reduced-motion:reduce){#ohStage.room-image-active::before{transition:none!important}}","#ohStage.room-image-active .ohwin,#ohStage.room-image-active .ohfloor,#ohStage.room-image-active .ohprop,#ohStage.room-image-active>.bhd,#ohStage.room-image-active .bhp,#ohStage.room-image-active .bhpf{display:none!important}",
".hmst.house-bath,.hmst.house-genkan,.hmst.house-niwa,.hmst.house-shosai{background:#d8c9a8!important}",
".hmst.house-bath::before,.hmst.house-genkan::before,.hmst.house-niwa::before,.hmst.house-niwa::after,.hmst.house-shosai::before{display:none!important}",
".hmst.house-bath .bh-furniture,.hmst.house-genkan .bh-furniture,.hmst.house-niwa .bh-furniture,.hmst.house-shosai .bh-furniture{font-size:0!important;border-radius:10px!important}",
".hmst.house-bath .bh-furniture:before,.hmst.house-genkan .bh-furniture:before,.hmst.house-niwa .bh-furniture:before,.hmst.house-shosai .bh-furniture:before{content:none!important;display:none!important}",
".hmst.house-bath .bh-furniture.used,.hmst.house-genkan .bh-furniture.used,.hmst.house-niwa .bh-furniture.used,.hmst.house-shosai .bh-furniture.used{background:rgba(255,240,190,.34)!important;transform:none!important}",
".hmst.house-bath .bh-tub{left:3%;top:36%;width:44%;height:32%}.hmst.house-bath .bh-sink{left:60%;top:8%;width:37%;height:54%}.hmst.house-bath .bh-kago{left:80%;top:64%;width:16%;height:16%}.hmst.house-bath .bh-duck{left:22%;top:33%;width:11%;height:10%}",
".hmst.house-genkan .bh-shoes{left:3%;top:38%;width:32%;height:26%}.hmst.house-genkan .bh-umbrella{left:58%;top:32%;width:10%;height:28%}.hmst.house-genkan .bh-rack{left:38%;top:6%;width:20%;height:34%}.hmst.house-genkan .bh-bag{left:38%;top:44%;width:20%;height:16%}",
".hmst.house-niwa .bh-engawa{left:2%;top:38%;width:38%;height:26%}.hmst.house-niwa .bh-flower{left:44%;top:40%;width:28%;height:18%}.hmst.house-niwa .bh-laundry{left:28%;top:12%;width:34%;height:22%}.hmst.house-niwa .bh-lantern{left:80%;top:42%;width:14%;height:22%}",
".hmst.house-shosai .bh-wdesk{left:4%;top:38%;width:34%;height:26%}.hmst.house-shosai .bh-bshelf{left:66%;top:6%;width:32%;height:54%}.hmst.house-shosai .bh-slamp{left:44%;top:16%;width:10%;height:44%}.hmst.house-shosai .bh-zabuton{left:40%;top:64%;width:16%;height:10%}",
".hmst .bhr2 .sk-d,.hmst .bhr2 .sk-m,.hmst .bhr2 .sk-e,.hmst .bhr2 .sk-n,.hmst .bhr2 .stars,.hmst .bhr2 .dm-e,.hmst .bhr2 .dm-n,.hmst .bhr2 .glow{opacity:0;transition:opacity 1s}",
".hmst.t-day .bhr2 .sk-d,.hmst.t-morning .bhr2 .sk-m,.hmst.t-evening .bhr2 .sk-e,.hmst.t-night .bhr2 .sk-n,.hmst.t-night .bhr2 .stars{opacity:1}",
".hmst.t-evening .bhr2 .dm-e{opacity:.13}.hmst.t-night .bhr2 .dm-n{opacity:.4}.hmst.t-evening .bhr2 .glow{opacity:.5}.hmst.t-night .bhr2 .glow{opacity:.95}",
"@keyframes bhr2St{0%{transform:translateY(0);opacity:0}25%{opacity:.7}100%{transform:translateY(-9px);opacity:0}}",
"@keyframes bhr2Sw{0%,100%{transform:rotate(-2deg)}50%{transform:rotate(2deg)}}",
".hmst .bhr2 .steam{animation:bhr2St 3.6s ease-out infinite;transform-box:fill-box}.hmst .bhr2 .steam.s2{animation-delay:1.2s}.hmst .bhr2 .steam.s3{animation-delay:2.4s}",
".hmst .bhr2 .sway{transform-box:fill-box;transform-origin:50% 0;animation:bhr2Sw 6s ease-in-out infinite}",
"@media (prefers-reduced-motion:reduce){.hmst .bhr2 .steam,.hmst .bhr2 .sway,.bhd .twk,.bhd .sway{animation:none!important}}",
/* 個室の 小物 */
".ohstage .bhd{display:block;position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:0}",
"@keyframes bhdTw{0%,100%{opacity:1}50%{opacity:.35}}@keyframes bhdSw{0%,100%{transform:rotate(-3deg)}50%{transform:rotate(3deg)}}",
".bhd .twk{animation:bhdTw 2.4s ease-in-out infinite}.bhd .twk.t2{animation-delay:.8s}.bhd .twk.t3{animation-delay:1.6s}",
".bhd .sway{transform-box:fill-box;transform-origin:50% 0;animation:bhdSw 5s ease-in-out infinite}"
].join("\n");
function sky(){return '<defs><linearGradient id="r2d" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9fd3f0"/><stop offset="1" stop-color="#e6f5ff"/></linearGradient><linearGradient id="r2m" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd9a8"/><stop offset="1" stop-color="#fff1d2"/></linearGradient><linearGradient id="r2e" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f08f6b"/><stop offset="1" stop-color="#fbc88f"/></linearGradient><linearGradient id="r2n" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#16204a"/><stop offset="1" stop-color="#3a4a86"/></linearGradient><radialGradient id="r2g" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff0b0" stop-opacity=".9"/><stop offset="1" stop-color="#fff0b0" stop-opacity="0"/></radialGradient></defs>'}
function skyRects(x,y,w,h){return R(x,y,w,h,'url(#r2d)','','').replace('/>',' class="sk-d"/>')+R(x,y,w,h,'url(#r2m)').replace('/>',' class="sk-m"/>')+R(x,y,w,h,'url(#r2e)').replace('/>',' class="sk-e"/>')+R(x,y,w,h,'url(#r2n)').replace('/>',' class="sk-n"/>')}
function stars(x,y,w,h){var o='<g class="stars">';[[.1,.2],[.3,.5],[.5,.15],[.7,.4],[.9,.2],[.2,.8],[.6,.7],[.85,.75]].forEach(function(p){o+=C(x+w*p[0],y+h*p[1],.45,'#fff')});return o+'</g>'}

/* ===== おふろ・洗面所 ===== */
function bath(){var o=sky();
 o+=R(0,0,100,60,'#e6f5f6');
 for(var i=0;i<=100;i+=6.25)o+=L(i,0,i,60,'#b9dde0',.25);
 for(var j=0;j<=60;j+=6)o+=L(0,j,100,j,'#b9dde0',.25);
 o+=R(0,34,100,2.2,'#7fbfc6')+R(0,36,100,.8,'#5fa2aa');
 o+=R(0,60,100,30,'#cfe6ea');
 for(var k=0;k<=100;k+=10)o+=L(k,60,50+(k-50)*1.6,90,'#a8cdd3',.3);
 for(var m=67;m<90;m+=8)o+=L(0,m,100,m,'#a8cdd3',.3);
 /* まど(すりガラス) */
 o+=R(10,6,18,16,'#fff','#8fb8be',1)+R(11,7,16,14,'url(#r2d)','',0.6).replace('/>',' class="sk-d" opacity=".8"/>')+R(11,7,16,14,'#ffe2b8').replace('/>',' class="sk-m" opacity=".7"/>')+R(11,7,16,14,'#f6a27a').replace('/>',' class="sk-e" opacity=".7"/>')+R(11,7,16,14,'#2a3a70').replace('/>',' class="sk-n" opacity=".85"/>')+R(11,7,16,14,'#fff',null).replace('/>',' opacity=".35"/>')+L(19,7,19,21,'#8fb8be',.4)+L(11,14,27,14,'#8fb8be',.4);
 /* ゆぶね */
 o+=sh(24,66.5,24);
 o+=R(3,40,42,26,'#f4f1ea','#9a948a',1.8)+R(3,40,42,3.2,'#fffdf6','#b4ada0',1.2);
 o+=R(5.4,43.2,37.2,19,'#8fd6e8','#6bb7cb',1)+P('M7 49 q4-2 8 0 t8 0 t8 0 t8 0','','#d6f3fa',.5)+P('M9 55 q4-2 8 0 t8 0 t8 0','','#d6f3fa',.4);
 o+=R(4,62.2,40,3.6,'#e4dfd2');
 [[7,'#ff8fb0'],[11,'#ffd36a'],[15,'#9ad7ff']].forEach(function(b){o+=C(b[0]+2,46.4+(b[0]%3),1.6,b[1]).replace('/>',' opacity=".75"/>')});
 o+=R(36,31,2,10,'#aeb8c2')+P('M37 31 q-7-2-7 4','','#aeb8c2',1.4);
 /* あひる */
 o+=E(27,44.4,4.2,3,'#ffd84a','')+C(31.2,41.6,2.6,'#ffd84a')+P('M33.4 42 l2.4 .5 l-2.4 1z','#ff9a3c')+C(32,41.2,.45,'#222')+P('M22.8 43.4 q2.6-.4 4 .6','','#e8b81c',.5);
 o+='<path class="steam" d="M12 38 q-1.5-2 0-4 q1.5-2 0-4" stroke="#fff" stroke-width=".8" fill="none" opacity=".8"/><path class="steam s2" d="M18 38 q-1.5-2 0-4 q1.5-2 0-4" stroke="#fff" stroke-width=".8" fill="none" opacity=".8"/><path class="steam s3" d="M24 37 q-1.5-2 0-4 q1.5-2 0-4" stroke="#fff" stroke-width=".7" fill="none" opacity=".8"/>';
 /* せんめんだい + かがみ */
 o+=C(78,22,13,'#f6fbfc','#8d98a2').replace('/>',' stroke-width="1.6"/>')+C(78,22,11.4,'#dff1f6')+P('M70 15 q4-4 9-3','','#fff',1.2)+P('M72 31 q4 3 10 1','','#fff',.6);
 o+=R(63,44,32,18,'#c99a63','#7a5430',1)+R(62,42,34,3,'#f8f5ee','#a89f90',.8)+E(79,43.4,10,2,'#eaf1f4','');
 o+=P('M79 38 v-5 q0-2 2-2 h2','','#aeb8c2',1.3)+R(77.8,37.4,2.4,1.2,'#8a96a2');
 o+=R(64.6,47,13,12,'#d8ac76','#8a5a36',.6)+R(80,47,13,12,'#d8ac76','#8a5a36',.6)+C(71,49,.6,'#6e4a2b')+C(86,49,.6,'#6e4a2b');
 o+=R(88,35,3.6,5,'#fff','#b9b0a0',.6)+L(89,35,88.6,32,'#ff7a9a',.7)+L(90.2,35,90.8,32.4,'#6aa0d8',.7);
 o+=R(66,39.6,6,2.2,'#ffe9c8','#e0b87a',.4);
 o+=R(60,56,36,2.4,'#7a5430');
 /* タオルかけ */
 o+=L(48,22,56,22,'#aeb8c2',1.2)+P('M49 22.4 l-.6 14 h6.2 l-.4 -14z','#ffd1dc','#e8a0b4',.5)+L(49,28,54.4,28,'#fff',.5);
 /* せんたくかご */
 o+=sh(88,79,9)+P('M80 64 h16 l-2 14 h-12z','#d6b27e','#986a40',.7);
 for(var q=0;q<3;q++)o+=L(81,67+q*3.6,95,67+q*3.6,'#986a40',.35);
 o+=P('M82 64 q2-5 6-3 q4-3 7 3z','#fff','#d4cbbc',.4)+P('M84 63 q3-3 7-1','','#7aa0c8',1.4);
 o+=R(10,74,26,6,'#fff3b8','#e8d27a',1.2)+L(14,77,32,77,'#f3dd8a',.4);
 o+=E(50,3,13,6,'url(#r2g)').replace('/>',' class="glow"/>');
 return o+R(0,0,100,90,'#f08c3c').replace('/>',' class="dm-e"/>')+R(0,0,100,90,'#121850').replace('/>',' class="dm-n"/>')}

/* ===== げんかん ===== */
function genkan(){var o=sky();
 o+=R(0,0,100,52,'#efe0c2');
 for(var i=0;i<=100;i+=12.5)o+=L(i,28,i,52,'#d9c59c',.3);
 o+=R(0,26,100,1.4,'#c9ad7c')+R(0,26,100,.6,'#f8eed8');
 /* ドア */
 o+=R(68,4,28,50,'#8a5a36','#4a2e18',1.4)+R(70.4,6.4,23.2,45.2,'#a8764a')+R(73,9,18,17,'#bfe3f6','#4a2e18',.8)+R(73,9,18,17,'#ffe2b8').replace('/>',' class="sk-m" opacity=".8"/>')+R(73,9,18,17,'#f6a27a').replace('/>',' class="sk-e" opacity=".8"/>')+R(73,9,18,17,'#2a3a70').replace('/>',' class="sk-n" opacity=".9"/>')+L(82,9,82,26,'#4a2e18',.5)+L(73,17.5,91,17.5,'#4a2e18',.5);
 o+=R(73,30,18,18,'#9a6a40','#6a4325',.5)+C(71.4,40,1.2,'#e8c25a','#a37a2a');
 o+=R(60,52,38,3,'#6a4325');
 /* かさたて */
 o+=sh(63.4,56,5)+P('M60.4 37 h6 l-.8 19 h-4.4z','#5a7fa8','#34506f',.6)+L(61.4,44,65.6,44,'#6e92bc',.4);
 o+=P('M62 37 q0-8 1.4-9 q1.4 1 1.4 9','#e0645a','#8a2f22',.4)+P('M64.6 36 q.6-12 2.6-14','','#8a5a36',1)+P('M61.6 27 q1.4-7 3.2 0z','#f3c04e');
 /* コートかけ */
 o+=R(38,8,20,3.4,'#8a5a36','#4a2e18',.6)+[41,48,55].map(function(x){return C(x,13,.9,'#e8c25a','#a37a2a')}).join('');
 o+=P('M41 13 q-3 2-2.6 12 l2 14 q2 1.4 4 0l1-16q-.4-9-2.4-10z','#c0594a','#7a2a22',.5)+L(41,15,41,38,'#8a352c',.35);
 o+=P('M48 14 q-2 2-1 4 h2z','#6aa0d8')+P('M44.4 22 h9.2 q0-5-4.6-5z','#f3c04e','#b88a1a',.4)+R(52.4,22,3,1.6,'#c79a22');
 o+=P('M55 14 q3 2 3.4 10 l-.4 16 q-2 1-3.4 0z','#5aa07a','#2f6a4a',.5);
 /* ベンチ + リュック */
 o+=sh(48,59,11)+R(36,49,24,3.2,'#c99a63','#7a5430',.8)+R(38,52.2,2.4,6,'#7a5430')+R(56,52.2,2.4,6,'#7a5430');
 o+=P('M42 49 q-2-1-2-7 q0-4 4-4.4 h4 q4 .4 4 4.4 q0 6-2 7z','#e8844a','#a8481f',.6)+R(43,42,6,4,'#f3a778','#a8481f',.4)+L(42,40,50,40,'#a8481f',.4)+P('M44 38.6 q2-3 4 0','','#6a4325',.8)+C(46,44,.5,'#fff');
 o+=P('M52 45 q3 1 4 5','','#e8844a',1.5);
 /* ゆか: たたき + あがりかまち */
 o+=R(0,52,100,3.4,'#8a5a36')+R(0,55.4,100,1,'#5a3a1f');
 o+=R(0,56.4,100,33.6,'#a69a8a');
 for(var j=0;j<14;j++)for(var k=0;k<8;k++)o+=R(j*7.4-(k%2?3.6:0),57+k*4.2,7,4,(j+k)%3?'#b3a899':'#9e9282').replace('/>',' opacity=".55"/>');
 for(var m=0;m<=56;m+=7)o+=L(m,56.4,m,56.4,'#000',0);
 /* くつ */
 o+=sh(18,63.6,15)+R(3,48,30,2.4,'#8a5a36','#4a2e18',.6)+R(3,40,30,2.2,'#8a5a36')+R(3,34,30,2.2,'#8a5a36')+R(3,38,2,10,'#6a4325')+R(31,38,2,10,'#6a4325');
 o+=R(2.6,42,30.8,6,'#b88a58','#6a4325',.5)+R(2.6,36,30.8,4.4,'#b88a58','#6a4325',.5);
 [[6,'#e0645a'],[13,'#6aa0d8'],[20,'#f3c04e'],[27,'#7bbf8a']].forEach(function(s){o+=P('M'+s[0]+' 47.6 q0-3 3-3 h3 q2 0 2 3z',s[1],'#fff',.3)+P('M'+s[0]+' 41.4 q0-2.4 2.6-2.4 h2.6 q1.6 0 1.6 2.4z',s[1],'#fff',.3)});
 o+=P('M4 62 q0-4 5-4 q5 0 6 4z','#e0645a','#8a2f22',.4)+P('M16 62 q0-4 5-4 q5 0 6 4z','#6aa0d8','#34506f',.4)+R(3.6,62,12,1.4,'#fff')+R(15.6,62,12,1.4,'#fff');
 o+=P('M28 63.6 q-1-4 3-4 q2 0 3 4z','#7bbf8a','#2f6a4a',.4);
 /* ドアマット */
 o+=R(70,80,26,6,'#7a5b3a','#4a331f',.5);for(var q=0;q<6;q++)o+=L(71+q*4.4,81,71+q*4.4,85,'#a08258',.5);
 o+=E(40,4,13,6,'url(#r2g)').replace('/>',' class="glow"/>')+C(46,3,.8,'#fff3c0');
 return o+R(0,0,100,90,'#f08c3c').replace('/>',' class="dm-e"/>')+R(0,0,100,90,'#121850').replace('/>',' class="dm-n"/>')}

/* ===== にわ・縁側 ===== */
function niwa(){var o=sky();
 o+=skyRects(0,0,100,38)+stars(0,0,100,34);
 o+=C(12,10,5,'#ffe35a').replace('/>',' class="sk-d sk-m"/>')+C(12,10,5,'#ff9a5a').replace('/>',' class="sk-e"/>')+C(88,9,3.4,'#fffbe0').replace('/>',' class="sk-n"/>');
 o+=P('M22 12 q2-4 6-2 q3-3 6 1 q4 0 3 3z','#fff').replace('/>',' class="sk-d sk-m" opacity=".9"/>')+P('M58 9 q2-3 5-1.4 q3-2 5 1 q3 0 2 3z','#fff').replace('/>',' class="sk-d sk-m" opacity=".9"/>');
 /* とおくの 山と けしき */
 o+=P('M0 36 q10-12 22-3 q10-9 24 0 q12-8 26 1 q14-8 28 2 v4 h-100z','#9cc89a')+P('M0 38 q14-7 30-1 q16-6 34 0 q18-6 36 0 v6 h-100z','#7fb87a');
 o+=R(0,38,100,26,'#8fcb6a')+R(0,40,100,1,'#a8dc84');
 for(var i=0;i<30;i++){var gx=(i*37)%100,gy=42+(i*13)%20;o+=P('M'+gx+' '+gy+' l-.6-1.8 M'+gx+' '+gy+' l.6-1.8','','#5fa04a',.3)}
 o+=R(0,64,100,26,'#c9a26b')+R(0,64,100,1.4,'#a8844a');
 for(var j=0;j<24;j++)o+=C((j*29)%100,67+(j*7)%20,.5+(j%3)*.2,'#b08a58');
 for(var s=0;s<5;s++)o+=E(8+s*20,70+(s%2)*8,3.4,1,'#d8b47a',.7);
 /* 木 */
 o+=R(88,22,5,32,'#8a5a36','#5a3a1f',.8)+C(90,16,12,'#5fa04a').replace('/>',' opacity=".95"/>')+C(82,22,8,'#6fb85a')+C(98,22,7,'#6fb85a')+C(90,10,7,'#7ccb66');
 for(var f=0;f<6;f++)o+=C(80+f*4,12+((f*5)%14),1,'#f7a8c0');
 /* さく */
 o+=R(0,38,48,1.4,'#e8d4a8')+R(0,44,48,1.4,'#e8d4a8');
 for(var p=0;p<9;p++)o+=R(p*5.4+1,34,2.4,14,'#f3e4be','#c9ad7c',.3);
 /* 縁側 */
 o+=R(0,48,40,3,'#6a4325')+R(0,40,3,8,'#c99a63');
 o+=R(0,34,3,16,'#c9a56a')+P('M0 34 h4 v-4 h-4z','#d8b47a');
 o+=sh(20,64.4,21);
 o+=R(0,50,40,4,'#c99a63','#7a5430',.8)+R(0,54,40,10,'#b58550','#7a5430',.5);
 for(var w=0;w<8;w++)o+=L(w*5+1,50,w*5+1,54,'#7a5430',.3);
 o+=R(2,54,3,10,'#8a5a36')+R(34,54,3,10,'#8a5a36');
 o+=C(14,48.6,4.2,'#e8716a','#a8403a').replace('r="4.2"','r="4.2"')+E(14,48.8,5,1.6,'#f08f88');
 o+=R(24,47,9,3.4,'#8a5a36','#4a2e18',.5)+R(25.4,44.4,2.8,2.6,'#fff','#b9b0a0',.4)+R(29.6,44.8,2.6,2.2,'#fff','#b9b0a0',.4)+C(28.8,46.4,.7,'#7bbf5a');
 o+='<path class="steam" d="M26.8 44 q-1-1.6 0-3 q1-1.6 0-3" stroke="#fff" stroke-width=".7" fill="none" opacity=".8"/>';
 /* せんたく */
 o+=R(30,9,1.4,28,'#8a5a36')+R(62,9,1.4,28,'#8a5a36')+P('M30.7 11 q16 5 32 0','','#7a5430',.6);
 o+='<g class="sway">'+P('M36 13 l-2 11 h7 l-1-11z','#fff','#c5b79b',.4)+'</g>';
 o+='<g class="sway" style="animation-delay:1s">'+P('M44 14.4 l-3 4 l3 3 v6 h6 v-6 l3-3 l-3-4z','#7aa0e8','#4a6ab0',.4)+'</g>';
 o+='<g class="sway" style="animation-delay:2s">'+P('M55 15 l-1.6 10 h6.6 l-1.6-10z','#ffd1dc','#e8a0b4',.4)+'</g>';
 /* 花だん */
 o+=sh(58,58.6,14)+R(44,53,28,5,'#8a5a36','#5a3a1f',.6)+R(45,50,26,4,'#6e4a2b');
 [[48,'#f35d7a'],[53,'#ffd84a'],[58,'#fff'],[63,'#f3a0d8'],[68,'#9a7ae0']].forEach(function(t,k){o+=L(t[0],53,t[0],44+(k%2)*2,'#3f8a3a',.6)+C(t[0],43+(k%2)*2,2,t[1],'#a8504a').replace('/>',' opacity=".95"/>')+P('M'+t[0]+' 50 q-3-2-4 0','','#4f9a44',.6)});
 o+=C(76,56,1.2,'#fff')+P('M75 58 l1-2','','#4f9a44',.4);
 /* とうろう */
 o+=sh(86,64,6)+R(82,60,8,3.2,'#9a958c','#6a665e',.5)+R(84.2,52,3.6,8,'#aaa59c','#6a665e',.4)+R(82,47.4,8,5,'#b3aea4','#6a665e',.5)+R(83.6,48.6,4.8,2.4,'#ffe58a')+P('M80 47.4 l6-5 l6 5z','#9a958c','#6a665e',.5)+C(86,42.2,1,'#aaa59c');
 o+=E(86,50,8,6,'url(#r2g)').replace('/>',' class="glow"/>');
 return o+R(0,0,100,90,'#f08c3c').replace('/>',' class="dm-e"/>')+R(0,0,100,90,'#121850').replace('/>',' class="dm-n"/>')}

/* ===== 書斎・本だな ===== */
function shosai(){var o=sky();
 o+=R(0,0,100,60,'#d9c19a');
 for(var i=0;i<=100;i+=7)o+=L(i,0,i,60,'#c9ad82',.3);
 o+=R(0,50,100,2,'#7a5430')+R(0,52,100,.8,'#5a3a1f');
 o+=R(0,60,100,30,'#9a6f44');
 for(var j=60;j<=90;j+=6)o+=L(0,j,100,j,'#7a5430',.3);
 for(var k=0;k<=100;k+=12)o+=L(k,60,50+(k-50)*1.7,90,'#7a5430',.25);
 /* まど */
 o+=R(30,8,22,26,'#5a3a1f')+R(31.4,9.4,19.2,23.2,'url(#r2d)').replace('/>',' class="sk-d"/>')+R(31.4,9.4,19.2,23.2,'url(#r2m)').replace('/>',' class="sk-m"/>')+R(31.4,9.4,19.2,23.2,'url(#r2e)').replace('/>',' class="sk-e"/>')+R(31.4,9.4,19.2,23.2,'url(#r2n)').replace('/>',' class="sk-n"/>')+stars(31.4,9.4,19.2,23.2)+C(46,15,2,'#fffbe0').replace('/>',' class="sk-n"/>');
 o+=L(41,9.4,41,32.6,'#5a3a1f',.6)+L(31.4,21,50.6,21,'#5a3a1f',.6)+R(29,33.4,24,2,'#7a5430');
 o+=P('M30 9 q2 12 1 24 h-5 q1-12-1-24z','#a0453a').replace('/>',' opacity=".9"/>')+P('M52 9 q-2 12-1 24 h5 q-1-12 1-24z','#a0453a').replace('/>',' opacity=".9"/>');
 /* ほんだな(みぎ) */
 o+=sh(82,60.4,17)+R(66,6,32,54,'#7a5430','#4a2e18',1)+R(67.6,7.6,28.8,50.8,'#5a3a1f');
 var cols=['#c0594a','#e8c25a','#4a7aa8','#5aa07a','#8a5aa8','#e8844a','#f3e4be','#3f6a58','#d9573f','#6aa0d8'];
 for(var sh1=0;sh1<4;sh1++){var y=7.6+sh1*13;o+=R(67.6,y+11.2,28.8,1.8,'#8a5a36');var x=68.4;for(var b=0;b<12&&x<95;b++){var w=1.6+((b*3+sh1)%3)*.7,h=7.4+((b*5+sh1*2)%4);if(b===5&&sh1===1){o+=P('M'+x+' '+(y+11.2)+' l3.6-8 l1.8 .8 l-3.6 8z','#e0645a','#8a2f22',.3);x+=3.4;continue}o+=R(x,y+11.2-h,w,h,cols[(b+sh1*3)%cols.length],'#00000030');x+=w+.25}}
 o+=C(92,12.6,1.6,'#6aa0d8','#34506f')+R(90.4,12.4,3.2,2,'#e8c25a');
 /* つくえ */
 o+=sh(20,64,18)+R(3,46,34,3.2,'#c99a63','#7a5430',.8)+R(5,49,3,13,'#8a5a36')+R(32,49,3,13,'#8a5a36')+R(8,49,24,4,'#a8764a','#7a5430',.4);
 o+=R(7,42.4,16,3.8,'#fff','#b9b0a0',.4)+R(8,41,14,1.6,'#f3e4be','#b9b0a0',.3)+L(10,43.6,20,43.6,'#c5b79b',.3)+R(9,44.4,10,.8,'#c5b79b');
 o+=R(25,41,5,5,'#2a2a3a','#000',.3)+R(25.6,40,3.6,1.2,'#444')+P('M31 46 l5-8','','#e8c25a',.9)+P('M31 46 l-.6 1.4','','#444',.8);
 o+=R(10,48.6,4,.8,'#8a5a36')+C(34,44,1.2,'#e87a7a');
 /* スタンドライト */
 o+=sh(49,62.4,5)+R(46,60.6,6,2,'#3b3a3a')+L(49,60.6,49,24,'#3b3a3a',1)+P('M44 26 l10 0 l-2.6-8 h-4.8z','#f0c25a','#a37a2a',.5)+R(46,26,6,1,'#fff3c0');
 o+=E(49,30,10,10,'url(#r2g)').replace('/>',' class="glow"/>');
 /* ざぶとん・ラグ */
 o+=sh(48,74,8)+R(40,66,16,7,'#a0453a','#6a2a22',.8,3)+R(42,67.4,12,4,'#c0594a').replace('/>',' rx="1.6"/>')+C(48,69.4,.9,'#e8c25a');
 o+=E(24,82,16,3.6,'#7a3a3a',.9)+E(24,82,13,2.6,'#a8504a')+E(24,82,8,1.4,'#d9a36a',.7);
 return o+R(0,0,100,90,'#f08c3c').replace('/>',' class="dm-e"/>')+R(0,0,100,90,'#121850').replace('/>',' class="dm-n"/>')}

var SC={bath:bath,genkan:genkan,niwa:niwa,shosai:shosai};
function build(st){
 var kind=["bath","genkan","niwa","shosai"].filter(function(k){return st.classList.contains("house-"+k)})[0]||"";
 var old=st.querySelector(":scope>.bhr2");
 if(!kind){if(old)old.remove();return}
 if(old&&old.getAttribute("data-room")===kind)return;
 if(old)old.remove();
 var svg=document.createElementNS(NS,"svg");
 svg.setAttribute("class","bhr2");svg.setAttribute("viewBox","0 0 100 90");svg.setAttribute("preserveAspectRatio","none");svg.setAttribute("aria-hidden","true");svg.setAttribute("data-room",kind);
 svg.innerHTML=SC[kind]();
 st.insertBefore(svg,st.firstChild);
}
function init(){
 var st=document.getElementById("hmSt");if(!st)return false;
 if(st.getAttribute("data-bhr2"))return true;
 st.setAttribute("data-bhr2","1");
 if(!document.getElementById("bhr2Css")){var s=document.createElement("style");s.id="bhr2Css";s.textContent=CSS;document.head.appendChild(s)}
 build(st);
 new MutationObserver(function(){build(st)}).observe(st,{attributes:true,attributeFilter:["class"]});
 return true}
if(!init()){var n=0,t=setInterval(function(){if(init()||++n>60)clearInterval(t)},500)}

/* ===== 個室の 小物(7体ぶん) ===== */
var PR={
oko:function(){var o='';
 var _w=o;o='';
 /* トロフィー棚 */
 o+=R(77,22,21,1.8,'#8a5a36','#4a2e18',.4)+R(77,10,21,1.8,'#8a5a36','#4a2e18',.4)+R(78,23.8,2,2.4,'#6a4325')+R(95,23.8,2,2.4,'#6a4325');
 o+=P('M80 22 v-3 h4 v3z','#e8c25a','#a37a2a',.3)+P('M79.4 14.4 h5.2 q0 5-2.6 5 q-2.6 0-2.6-5z','#f3d36a','#a37a2a',.3)+R(81.2,19,1.6,1.4,'#c79a22')+P('M79.4 15 q-2 0-1.6 2 M84.6 15 q2 0 1.6 2','','#c79a22',.4);
 o+=P('M88 22 v-4 h5 v4z','#c0c8d0','#7c8896',.3)+P('M87.4 11.6 l3 -1 l3 1 v6 h-6z','#d6dde4','#7c8896',.3)+C(90.4,14,1.2,'#e0463c');
 o+=C(96,21,1.8,'#e8c25a','#a37a2a')+P('M94.6 19 l1.4-2 l1.4 2','','#a37a2a',.4);
 o+=R(79,10,3,-.0,'#000');
 
 o=_w+'<g transform="translate(-2 13)">'+o+'</g>';
 /* メダル */
 o+=L(21,10,29,10,'#8a5a36',.8);[[22.4,'#e0463c','#f3d36a'],[25,'#4a7aa8','#c0c8d0'],[27.6,'#5aa07a','#e8844a']].forEach(function(m){o+=P('M'+m[0]+' 10 l-.8 7 h1.6z',m[1])+C(m[0],18.4,1.6,m[2],'#7a5430')});
 o+=P('M20 28 l9 0 l0 8 l-4.5 -2 l-4.5 2z','#e0463c','#8a2f22',.4)+C(24.5,25,3,'#fff','#e0463c');o+=P('M23 25 l1.2 1.2 l2-2','','#e0463c',.7);
 /* シューズ・バット */
 o+=P('M80 66 q0-5 5-5 h6 q4 0 4 4 v2 h-15z','#e0463c','#8a2f22',.4)+R(80,67,15,1.6,'#fff')+L(83,62,84,64,'#fff',.6)+L(86,62,87,64,'#fff',.6)+P('M80 61 q3-2 5 0','','#8a2f22',.5);
 o+=R(77.6,28,3,40,'#d9b27c','#8a6a3a',.4).replace('width="3" height="40"','width="3.2" height="40" transform="rotate(4 79 48)"')+C(86,68,2.2,'#fff','#c0463c');o+=P('M84.6 67 q1.6 1.4 3 0','','#e0463c',.4);
 return o},
niko:function(){var o='';
 /* ちょうちん ライト */
 o+=P('M1 4 q12 6 24 1 q12 -5 24 0 q12 5 24 0 q12 -5 25 1','','#6a5a40',.5);
 var cs=['#ff7aa8','#ffd84a','#7ad8ff','#a8f08a','#d89aff','#ffb06a'];
 for(var i=0;i<14;i++){var x=3+i*7.2,y=5+Math.sin(i*1.2)*2.4+ (i%2?1.6:0);o+=C(x,y+1.4,1.4,cs[i%6]).replace('/>',' class="twk '+(i%3?(i%3==1?'t2':'t3'):'')+'"/>')+E(x,y+1.4,2.6,2.6,cs[i%6],.18)}
 /* 楽譜 */
 [[19,12,'-4'],[24.6,16,'3'],[20.6,28,'-2']].forEach(function(s){o+='<g transform="rotate('+s[2]+' '+(s[0]+4)+' '+(s[1]+5)+')">'+R(s[0],s[1],9,11,'#fffdf2','#c5b79b',.3)+[0,1,2,3].map(function(k){return L(s[0]+1,s[1]+2.4+k*1.6,s[0]+8,s[1]+2.4+k*1.6,'#8a7a5a',.2)}).join('')+C(s[0]+3,s[1]+3.4,.55,'#333')+C(s[0]+5.6,s[1]+5,.55,'#333')+L(s[0]+3.5,s[1]+3.4,s[0]+3.5,s[1]+.8,'#333',.2)+L(s[0]+6.1,s[1]+5,s[1]*0+s[0]+6.1,s[1]+2.4,'#333',.2)+C(s[0]+3,s[1]+8,.55,'#333')+'</g>'});
 o+=C(20,12,.9,'#e0463c')+C(25,16,.9,'#4a7aa8');
 /* マイクスタンド */
 o+=sh(88,69,6)+E(88,68,5,1.4,'#444')+L(88,68,88,42,'#555',.9)+L(88,42,90,36,'#555',.8)+R(88,32.6,4,6,'#333','#000',.4).replace('/>',' transform="rotate(25 90 36)" rx="1.8"/>')+C(91.2,33.6,2.2,'#888','#444');
 /* ノート */
 o+=R(78,60,10,7,'#ff9ac0','#c0608a',.4)+L(80,62,86,62,'#fff',.4)+L(80,64,85,64,'#fff',.4)+P('M83 59 q1 2 2 0','','#c0608a',.3);
 o+=P('M94 58 q2-3 3 0 q1-3 3 0 q-1 3-3 5 q-2-2-3-5z','#ff7aa8');
 return o},
hyoe:function(){var o='';
 /* つみ木 + おもちゃ箱 */
 o+=sh(14,86,12)+R(4,72,20,13,'#e8844a','#a8481f',.8)+R(3,70.4,22,3,'#f3a778','#a8481f',.6)+R(8,76,12,4,'#fff3d9','#a8481f',.4).replace('/>',' rx="1"/>');o+=P('M11 78 h6','','#a8481f',.6);
 o+=R(5,62,6,6,'#e0463c','#8a2f22',.4)+R(11.6,62,6,6,'#4a7aa8','#2a4a70',.4)+R(8.4,56,6,6,'#f3c04e','#a37a2a',.4)+P('M18 70 l3-6 l3 6z','#7bbf8a','#2f6a4a',.4);
 o+=C(9,64.6,1.3,'#fff')+C(14.6,64.4,1.1,'#fff');o+=R(8.8,58.6,1,2.4,'#fff')+R(10.8,58.6,1,2.4,'#fff');
 o+=P('M20 71 h2.4 M21 70 v1.4','','#fff',.5);
 /* こどもいすと つくえ */
 o+=sh(87,87,10)+R(76,76,20,2.6,'#e8c25a','#a37a2a',.6)+R(77.6,78.6,2,8,'#c79a22')+R(92.4,78.6,2,8,'#c79a22');
 o+=R(78,68,8,2,'#7bbf8a','#2f6a4a',.4)+R(78.2,70,1.6,6,'#5aa07a')+R(84,70,1.6,6,'#5aa07a')+R(78,63,1.8,6,'#5aa07a');
 o+=R(88,72,6,4,'#fff','#c5b79b',.4)+L(89,73.4,93,73.4,'#6aa0d8',.3)+L(89,74.8,92,74.8,'#6aa0d8',.3)+P('M92 72 l2-3','','#e0463c',.9);
 o+=C(82,73.6,1.8,'#ffe9a8')+P('M82 70 v-1','','#a37a2a',.4);
 /* 壁の 音符 */
 o+=R(20,16,8,10,'#fffdf2','#c5b79b',.3).replace('/>',' rx=".6"/>')+C(23,23,1,'#333')+L(24,23,24,18,'#333',.3)+P('M24 18 q2 0 2 2','','#333',.3);
 o+=P('M23 38 l2.4-3 l2.4 3 l-2.4 4.4z','#bfe0ff','#6a9ad8',.4)+C(24.6,45,1.4,'#fff3c0');
 return o},
mogu:function(){var o='';
 var _w=o;o='';
 /* 料理本棚 */
 o+=R(72,10,25,2,'#8a5a36','#4a2e18',.4)+R(72,26,25,2,'#8a5a36','#4a2e18',.4)+R(72,42,25,2,'#8a5a36','#4a2e18',.4)+R(72,10,1.8,34,'#8a5a36')+R(95.2,10,1.8,34,'#8a5a36');
 var cs=['#e8844a','#f3c04e','#7bbf8a','#d9573f','#fff3d9','#6aa0d8','#f3a0a0'];
 for(var r=0;r<3;r++){var x=74;for(var b=0;b<7;b++){var w=2+((b+r)%3)*.5,h=8+((b*3+r)%4);o+=R(x,10+r*16+2-h+(r?0:0)+4.5,w,h,cs[(b+r*2)%7],'#00000030');x+=w+.3}}
 o+=P('M82 38 l5 -7 l1.6 1 l-5 7z','#fff3d9','#c5b79b',.3);
 o+=R(88,31,6,11,'#f3dcae','#b28b55',.3)+L(89,34,93,34,'#b28b55',.3)+L(89,36.4,93,36.4,'#b28b55',.3);
 
 o=_w+'<g transform="translate(-8 6)">'+o+'</g>';
 /* レシピノート */
 o+=R(18,34,10,9,'#fff3d9','#d8b27c',.4)+R(18,34,2,9,'#e8844a')+L(21.4,37,26.6,37,'#d8b27c',.3)+L(21.4,39,26,39,'#d8b27c',.3)+C(26,41.4,1.2,'#e87a4a');
 /* プランター */
 o+=sh(16,75,14)+R(3,64,26,10,'#a8764a','#6a4325',.8)+R(2,62.6,28,2.6,'#c99a63','#6a4325',.5)+R(4,66,24,1,'#8a5a36');
 o+=R(4,63,24,2,'#5b4033');
 o+=L(8,63,8,56,'#4f9a44',.6)+P('M8 58 q-4-1-4-4 q4 0 4 4z','#6fbf5a')+P('M8 58 q4-1 4-4 q-4 0-4 4z','#7ccb66');
 o+=L(15,63,15,52,'#4f9a44',.6)+C(13.4,54,2,'#e0463c','#8a2f22')+C(16.8,52,1.8,'#e0463c','#8a2f22')+C(15,56.6,1.6,'#d9573f')+P('M14 50.6 q1-1.4 2 0','','#4f9a44',.6);
 o+=L(22,63,22,56,'#e87a4a',1.8)+P('M22 56 q-2-3 0-4 q2 1 0 4z','#4f9a44')+L(25.6,63,25.6,58,'#f3a04a',1.6)+P('M25.6 58 q-2-2 0-3 q2 1 0 3z','#4f9a44');
 o+=P('M31 70 q3 1 4 4','','#7bbf8a',1.2);
 return o},
nemu:function(){var o='';
 /* モビール */
 o+=L(80,0,80,6,'#9a8ac0',.4)+R(72,6,16,.9,'#c0b0e0');
 [[73,'#ffd84a',10],[80,'#bfe0ff',14],[87,'#ffb0d0',11]].forEach(function(m,k){o+='<g class="sway" style="animation-delay:'+(k*0.9)+'s">'+L(m[0],7,m[0],m[2],'#9a8ac0',.3)+(k===1?P('M'+(m[0]-2.6)+' '+(m[2]+0)+' q2.6 4 5.2 0 q-2.6 2-5.2 0z','#bfe0ff','#8ab0e0',.3)+C(m[0],m[2]+3.4,2.6,'#bfe0ff','#8ab0e0'):P('M'+m[0]+' '+(m[2])+' l1.2 2.6 l2.8 .3 l-2 1.9 l.6 2.8 l-2.6-1.4 l-2.6 1.4 l.6-2.8 l-2-1.9 l2.8-.3z',m[1],'#c79a22',.3))+'</g>'});
 /* 星の シール */
 [[22,14,'#ffd84a'],[27,22,'#fff'],[21,32,'#ffd84a'],[26,40,'#fff']].forEach(function(s){o+=P('M'+s[0]+' '+s[1]+' l.8 2 l2 .2 l-1.6 1.4 l.5 2 l-1.7-1.1 l-1.7 1.1 l.5-2 l-1.6-1.4 l2-.2z',s[2],'#c79a22',.2).replace('/>',' class="twk"/>')});
 /* ふとん */
 o+=sh(20,89,19)+R(2,76,36,12,'#f3d6e8','#c08aa8',.8,4).replace('rx="4"','rx="5"')+R(4,78.4,32,3,'#fff0f8').replace('/>',' rx="1.4"/>');
 o+=P('M3 84 q8-2 16 0 t16 0','','#d8a0c0',.4)+E(30,79,6,3.6,'#fff','').replace('/>',' stroke="#d8c0d0" stroke-width=".35"/>')+C(10,78,.9,'#ffd84a')+C(16,79,.9,'#9ad7ff')+C(23,78,.9,'#ffd84a');
 o+=P('M8 76 q2-4 5-3 q4-2 6 2z','#fff','#d8c0d0',.3);
 /* ぬいぐるみの 月 */
 o+=P('M20 62 q-5 3-3 8 q3 4 8 2 q-6 0-5-5 q0-3 5-5z','#ffe58a','#c79a22',.4);
 o+=R(75,50,20,2,'#a98ad8')+R(77,52,16,8,'#d9caf1','#8b5cc4',.4)+C(85,56,2,'#ffe4a8')+P('M82 58 h6','','#8b5cc4',.3);
 return o},
tere:function(){var o='';
 /* 本棚 */
 o+=R(18,10,14,44,'#c47a96','#7a4458',.8)+R(19.4,11.4,11.2,41.2,'#8a4a62');
 var cs=['#fff3d9','#f6a4c4','#ffd84a','#9ad7ff','#fff','#c9a0e0','#a8f08a'];
 for(var s=0;s<4;s++){var y=11.4+s*10.4;o+=R(19.4,y+9,11.2,1.4,'#c47a96');var x=20;for(var b=0;b<6&&x<29.6;b++){var w=1.3+((b+s)%3)*.4,h=6+((b*3+s)%3);o+=R(x,y+9-h,w,h,cs[(b+s*2)%7],'#00000028');if((b+s)%3===0)o+=L(x+w/2,y+9-h,x+w/2,y+11,'#e0463c',.35).replace('stroke-linecap="round"','');x+=w+.2}}
 var _w=o;o='';
 /* 手紙だな */
 o+=R(76,14,20,22,'#c47a96','#7a4458',.8)+[0,1].map(function(r){return [0,1].map(function(c){return R(77.6+c*9.2,15.6+r*10.2,8.4,9,'#8a4a62','','')+R(78.6+c*9.2,19+r*10.2,6.4,5.4,'#fff','#d8c0cc',.3)+P('M78.6 '+(19+r*10.2)+' l3.2 2.8 l3.2-2.8','','#d8c0cc',.3)}).join('')}).join('');
 o+=R(79,12,4,3,'#ee7fa8')+R(88,12,4,3,'#fff3d9');
 
 o=_w+'<g transform="translate(-4 8)">'+o+'</g>';
 /* 文房具 + ノート */
 o+=sh(86,70,10)+R(76,58,20,3.6,'#c99a63','#7a5430',.6)+R(77.6,61.6,2.4,8,'#8a5a36')+R(92,61.6,2.4,8,'#8a5a36');
 o+=R(78,52,8,6,'#fff','#d8c0cc',.3)+L(79,54,85,54,'#ee7fa8',.3)+L(79,56,84,56,'#ee7fa8',.3)+P('M86 57 l5-5','','#ee7fa8',1);
 o+=R(88,53,5,5,'#c9a0e0','#8a60b0',.4)+L(89,50,89.4,53,'#e0463c',.6)+L(90.6,49,90.8,53,'#4a7aa8',.6)+L(92,50.6,92,53,'#ffd84a',.6);
 o+=R(94,55,2.4,3,'#fff3d9','#b28b55',.3);
 /* 辞書 */
 o+=sh(24,62,7)+R(16,56,15,3.4,'#8a4a62','#4a2438',.4)+R(17,52.6,13,3.4,'#c47a96','#7a4458',.4)+R(18,49.4,11,3.2,'#e8c25a','#a37a2a',.4)+L(20,57.8,29,57.8,'#fff',.3);
 o+=P('M20 49.4 q0-2 2-2 h3 q1 0 1 2','','#a37a2a',.3);
 return o},
niji:function(){var o='';
 /* 床の間風の 掛け軸 */
 o+=R(18,8,16,46,'#5a3a1f','#2a1a0e',.8)+R(19.4,9.4,13.2,43.2,'#3a2514')+R(21,12,10,36,'#efe3c4','#a8844a',.5)+R(20,10,12,3,'#7a3a3a')+R(20,48,12,3.4,'#7a3a3a')+C(32.6,53.6,.6,'#e8c25a');
 o+=P('M24 20 l1.2 -3 l1.2 3 l.2 8 l-1.4 -.4z M28 24 l.8 -2 l.8 2 v6 h-1.6z','','#111',.9);o+=P('M22.6 36 q3-3 5 0 q3 3 2 6','','#111',.8)+C(26,44,1,'#c0392b');
 o+=R(17,54,18,1.8,'#8a5a36')+R(16,55.8,20,2.4,'#6a4325');
 o+=C(22,58.4,1.8,'#a8504a')+P('M22 56.6 l-.4-1.6','','#4f9a44',.6);
 var _w=o;o='';
 /* 世界地図 */
 o+=R(72,8,24,18,'#fff7de','#8a5a36',.8)+R(73.2,9.2,21.6,15.6,'#bfe3f6');
 o+=P('M75 12 q3-2 5 0 q2 2-1 5 q-3 1-4 -1z M82 11 q4-1 5 2 q0 3-3 4 q-2 3-3 7 q-1-3 0-6 q-1-4 1-7z M88 14 q3-1 5 1 q0 3-3 3 q-2-1-2-4z','#8fcb6a','#5fa04a',.3);
 o+=L(73.2,17,94.8,17,'#6a9ac0',.2)+L(84,9.2,84,24.8,'#6a9ac0',.2);
 
 o=_w+'<g transform="translate(-6 9)">'+o+'</g>';
 /* 年代記の 帳面と つくえ */
 o+=sh(86,72,12)+R(72,62,24,3.2,'#8a5a36','#4a2e18',.7)+R(74,65,2.6,7,'#6a4325')+R(91.6,65,2.6,7,'#6a4325');
 o+=P('M75 61.6 l8-2.6 l8 2.6 v-.2 l-8-2.6 l-8 2.6z','#fff7de');o+=R(75,57.6,9,4,'#fff7de','#a8844a',.3)+R(84,57.6,9,4,'#fff7de','#a8844a',.3)+L(76.6,59,82.6,59,'#8a7a5a',.25)+L(85.6,59,91.6,59,'#8a7a5a',.25)+L(76.6,60.4,81,60.4,'#8a7a5a',.25);
 o+=L(94,63,96,56,'#3a2514',.8)+P('M96 56 l.4-2','','#111',.7);
 /* 柿の かご */
 o+=sh(14,89,9)+P('M5 78 h18 l-2 10 h-14z','#d6b27e','#986a40',.7);[0,1,2].forEach(function(k){o+=L(5.6+k*.4,80.4+k*2.6,22.4-k*.4,80.4+k*2.6,'#986a40',.3)});
 o+=C(9,77.2,3,'#f3902a','#c0661a')+C(15,76.4,3.2,'#f3902a','#c0661a')+C(20,77.4,2.8,'#f08c3c','#c0661a')+P('M8 74.8 l2 .8 M14 73.6 l2 1 M19 75 l1.6 1','','#4f9a44',.7)+C(12,78.4,2.6,'#f3902a','#c0661a');
 /* ちきゅうぎ */
 o+=sh(46,89,7)+R(40,86,12,1.8,'#6a4325')+L(46,86,46,80,'#8a5a36',.8)+P('M41.4 80 a5.4 5.4 0 1 1 9.2 0','','#6a4325',.6)+C(46,73.6,6,'#6aa0d8','#34506f')+P('M43 71 q2-2 3-.4 q1 2-1 3.4z M46.6 74.4 q2-1 3 1 q0 2-2 2.4z','#8fcb6a');
 return o}
};
function sceneFor(st){var m=(st.className||"").match(/rm-([a-z]+)/);return m?m[1]:""}
function buildP(){
 var st=document.getElementById("ohStage");if(!st)return false;
 var id=sceneFor(st);if(!id||!PR[id])return false;
 var images={oko:"%E3%81%8A%E3%81%93%E3%83%9B%E3%82%99%E3%83%B3%E3%81%AE%E5%80%8B%E5%AE%A4.jpg",niko:"%E3%81%AB%E3%81%93%E3%83%9B%E3%82%99%E3%83%B3%E3%81%AE%E5%80%8B%E5%AE%A4.jpg",hyoe:"%E3%81%B2%E3%82%87%E3%81%88%E3%83%9B%E3%82%99%E3%83%B3%E3%81%AE%E5%80%8B%E5%AE%A4.jpg",mogu:"%E3%82%82%E3%81%8F%E3%82%99%E3%83%9B%E3%82%99%E3%83%B3%E3%81%AE%E5%80%8B%E5%AE%A4.jpg",nemu:"%E3%81%AD%E3%82%80%E3%83%9B%E3%82%99%E3%83%B3%E3%81%AE%E5%80%8B%E5%AE%A4.jpg",tere:"%E3%81%A6%E3%82%8C%E3%83%9B%E3%82%99%E3%83%B3%E3%81%AE%E5%80%8B%E5%AE%A4.jpg",niji:"%E3%81%AB%E3%81%97%E3%82%99%E3%83%9B%E3%82%99%E3%83%B3%E3%81%AE%E5%80%8B%E5%AE%A4.jpg"};
 var image=images[id]||"";try{if(id==="hyoe"&&window.BonBaby&&BonBaby.saved())image="%E3%81%BB%E3%82%84%E3%81%BB%E3%82%84%E3%81%B2%E3%82%87%E3%81%88%E3%83%9B%E3%82%99%E3%83%B3%E3%81%AE%E3%81%8A%E9%83%A8%E5%B1%8B.jpg"}catch(e){}
 var old=st.querySelector(".bhd"),currentImage=st.getAttribute("data-room-image")||"";
 if(image){
  if(currentImage===image)return true;
  if(old)old.remove();
  st.classList.add("room-image-active");st.style.backgroundImage='url("'+image+'?v=2143")';st.style.backgroundSize="cover";st.style.backgroundPosition="center center";st.style.backgroundRepeat="no-repeat";st.setAttribute("data-room-image",image);
  if(!document.getElementById("bhr2Css")){var cs=document.createElement("style");cs.id="bhr2Css";cs.textContent=CSS;document.head.appendChild(cs)}
  return true;
 }
 st.classList.remove("room-image-active");st.style.backgroundImage="";st.style.backgroundSize="";st.style.backgroundPosition="";st.style.backgroundRepeat="";st.removeAttribute("data-room-image");
 if(old&&old.getAttribute("data-room")===id)return true;
 if(old)old.remove();
 if(!document.getElementById("bhr2Css")){var s=document.createElement("style");s.id="bhr2Css";s.textContent=CSS;document.head.appendChild(s)}
 var svg=document.createElementNS(NS,"svg");
 svg.setAttribute("class","bhd");svg.setAttribute("viewBox","0 0 100 100");svg.setAttribute("preserveAspectRatio","none");svg.setAttribute("aria-hidden","true");svg.setAttribute("data-room",id);
 svg.innerHTML=PR[id]();
 var wall=st.querySelector(".bhp");
 if(wall&&wall.nextSibling)st.insertBefore(svg,wall.nextSibling);else st.insertBefore(svg,st.firstChild);
 return true}
var st=document.getElementById("ohStage");if(st){try{new MutationObserver(function(){buildP()}).observe(st,{attributes:true,attributeFilter:["class"]})}catch(e){}buildP();}else{var n2=0,t2=setInterval(function(){st=document.getElementById("ohStage");if(st){clearInterval(t2);try{new MutationObserver(function(){buildP()}).observe(st,{attributes:true,attributeFilter:["class"]})}catch(e){}buildP();}else if(++n2>80)clearInterval(t2)},200);}
})();
