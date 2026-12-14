/* bonprops_real.js (v1753): 個室の 家具を SVG で 写実っぽく かきなおす（いまは ひょえボンの へやだけ） */
(function(){
function g(id,a,b,v){return '<linearGradient id="'+id+'" x1="0" y1="0" x2="'+(v?0:1)+'" y2="'+(v?1:0)+'"><stop offset="0" stop-color="'+a+'"/><stop offset="1" stop-color="'+b+'"/></linearGradient>'}
var D={
clock:['0 0 140 123',function(){var o='<defs>'+g("rkw","#b98350","#6a4325",1)+g("rkb","#9a6a3c","#5b381d")+'<radialGradient id="rkf" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="#fffaf0"/><stop offset="1" stop-color="#eadcb8"/></radialGradient></defs>';
 o+='<ellipse cx="70" cy="116" rx="52" ry="5" fill="#000" opacity=".16"/><rect x="18" y="100" width="104" height="14" rx="3" fill="url(#rkw)"/><rect x="18" y="100" width="104" height="2.5" fill="#fff" opacity=".25"/>';
 o+='<path d="M26 102 V54 Q26 12 70 12 Q114 12 114 54 V102 Z" fill="url(#rkb)"/><path d="M26 102 V54 Q26 12 70 12" fill="none" stroke="#fff" stroke-width="1.4" opacity=".25"/>';
 o+='<circle cx="70" cy="56" r="35" fill="#4a2e18"/><circle cx="70" cy="56" r="32" fill="url(#rkf)"/>';
 for(var i=0;i<12;i++){var a=i*Math.PI/6,l=i%3?3:6;o+='<line x1="'+(70+Math.sin(a)*(30-l))+'" y1="'+(56-Math.cos(a)*(30-l))+'" x2="'+(70+Math.sin(a)*30)+'" y2="'+(56-Math.cos(a)*30)+'" stroke="#4a2e18" stroke-width="'+(i%3?1:2)+'"/>'}
 o+='<g id="rkh"><line x1="70" y1="56" x2="70" y2="38" stroke="#3a2412" stroke-width="3.2" stroke-linecap="round"/></g><g id="rkm"><line x1="70" y1="56" x2="70" y2="31" stroke="#3a2412" stroke-width="2.1" stroke-linecap="round"/></g><circle cx="70" cy="56" r="2.6" fill="#c0392b"/>';
 o+='<path d="M48 40 Q60 28 80 30" stroke="#fff" stroke-width="3" fill="none" opacity=".45" stroke-linecap="round"/>';
 o+='<rect x="52" y="92" width="36" height="8" rx="2" fill="#3b2412" opacity=".35"/>';return o}],
plant:['0 0 138 140',function(){var o='<defs>'+g("rpp","#d98a5a","#a8582f")+g("rpl","#6fbf5a","#2f7a38",1)+g("rpl2","#8fd070","#3d8c40",1)+'</defs>';
 o+='<ellipse cx="69" cy="134" rx="40" ry="5" fill="#000" opacity=".16"/>';
 var F=[[69,78,22,18],[69,78,12,6],[69,78,36,30],[69,78,50,44],[69,78,102,30],[69,78,118,44],[69,78,86,14],[69,78,60,8],[69,78,78,4]];
 [[-52,-62,'rpl'],[-34,-84,'rpl2'],[-14,-94,'rpl'],[8,-98,'rpl2'],[30,-90,'rpl'],[50,-70,'rpl2'],[-60,-34,'rpl2'],[60,-38,'rpl']].forEach(function(f,i){var x=69+f[0],y=78+f[1];o+='<path d="M69 80 Q'+(69+f[0]*.3)+' '+(80+f[1]*.9)+' '+x+' '+y+' Q'+(69+f[0]*.8)+' '+(80+f[1]*.4)+' 69 80Z" fill="url(#'+f[2]+')"/><path d="M69 80 Q'+(69+f[0]*.55)+' '+(80+f[1]*.65)+' '+x+' '+y+'" stroke="#fff" stroke-width=".7" fill="none" opacity=".4"/>'});
 o+='<path d="M32 86 L106 86 L96 130 Q69 136 42 130Z" fill="url(#rpp)"/><rect x="28" y="80" width="82" height="10" rx="4" fill="#e29a68"/><rect x="28" y="80" width="82" height="3" rx="1.5" fill="#fff" opacity=".3"/><ellipse cx="69" cy="82" rx="38" ry="3.4" fill="#4a3322"/>';
 o+='<path d="M48 96 Q52 112 52 126" stroke="#fff" stroke-width="3" opacity=".2" fill="none" stroke-linecap="round"/>';return o}],
teddy:['0 0 123 140',function(){var o='<defs><radialGradient id="rtb" cx=".4" cy=".3" r=".8"><stop offset="0" stop-color="#e0b074"/><stop offset="1" stop-color="#a8723c"/></radialGradient><radialGradient id="rtl" cx=".4" cy=".3" r=".8"><stop offset="0" stop-color="#f3dcb4"/><stop offset="1" stop-color="#d9b17c"/></radialGradient></defs>';
 o+='<ellipse cx="62" cy="133" rx="36" ry="5" fill="#000" opacity=".16"/>';
 o+='<ellipse cx="33" cy="118" rx="16" ry="11" fill="url(#rtb)"/><ellipse cx="91" cy="118" rx="16" ry="11" fill="url(#rtb)"/><ellipse cx="33" cy="119" rx="8" ry="5" fill="url(#rtl)"/><ellipse cx="91" cy="119" rx="8" ry="5" fill="url(#rtl)"/>';
 o+='<ellipse cx="62" cy="92" rx="34" ry="34" fill="url(#rtb)"/><ellipse cx="62" cy="98" rx="20" ry="22" fill="url(#rtl)"/>';
 o+='<ellipse cx="30" cy="84" rx="11" ry="15" fill="url(#rtb)" transform="rotate(24 30 84)"/><ellipse cx="94" cy="84" rx="11" ry="15" fill="url(#rtb)" transform="rotate(-24 94 84)"/>';
 o+='<circle cx="30" cy="28" r="15" fill="url(#rtb)"/><circle cx="94" cy="28" r="15" fill="url(#rtb)"/><circle cx="30" cy="29" r="8" fill="url(#rtl)"/><circle cx="94" cy="29" r="8" fill="url(#rtl)"/>';
 o+='<circle cx="62" cy="48" r="36" fill="url(#rtb)"/><ellipse cx="62" cy="58" rx="17" ry="13" fill="url(#rtl)"/><ellipse cx="62" cy="52" rx="6.5" ry="4.6" fill="#3a2412"/><ellipse cx="60.6" cy="50.4" rx="2" ry="1.2" fill="#fff" opacity=".6"/><path d="M62 56 V61 M62 61 Q56 66 52 62 M62 61 Q68 66 72 62" stroke="#3a2412" stroke-width="1.6" fill="none" stroke-linecap="round"/>';
 o+='<circle cx="47" cy="42" r="4" fill="#2a1a0e"/><circle cx="77" cy="42" r="4" fill="#2a1a0e"/><circle cx="46" cy="40.6" r="1.4" fill="#fff"/><circle cx="76" cy="40.6" r="1.4" fill="#fff"/><ellipse cx="38" cy="54" rx="5" ry="3" fill="#f08a8a" opacity=".5"/><ellipse cx="86" cy="54" rx="5" ry="3" fill="#f08a8a" opacity=".5"/>';
 o+='<path d="M62 82 L44 76 L44 90Z M62 82 L80 76 L80 90Z" fill="#f2c13c"/><path d="M62 82 L44 76 L44 90Z" fill="#fff" opacity=".12"/><circle cx="62" cy="82" r="4.6" fill="#e0a920"/>';
 o+='<path d="M30 70 Q62 76 94 70" stroke="#8a5a2c" stroke-width=".8" stroke-dasharray="2 2" fill="none" opacity=".5"/>';return o}],
piano:['0 0 199 200',function(){var o='<defs>'+g("rpk","#3b2a22","#1c1410",1)+g("rpw","#ffffff","#e9e6de",1)+'</defs>';
 o+='<ellipse cx="100" cy="190" rx="82" ry="7" fill="#000" opacity=".2"/><rect x="14" y="92" width="172" height="12" rx="3" fill="url(#rpk)"/><rect x="14" y="92" width="172" height="2.4" fill="#fff" opacity=".18"/>';
 o+='<rect x="22" y="104" width="156" height="14" fill="#2a1d17"/><text x="100" y="114.4" font-size="7" text-anchor="middle" fill="#d8c08a" font-family="serif" letter-spacing="2">B O N</text>';
 o+='<rect x="18" y="118" width="164" height="62" rx="4" fill="#ece8dd"/><rect x="18" y="118" width="164" height="6" fill="#000" opacity=".22"/>';
 for(var i=0;i<14;i++)o+='<rect x="'+(20+i*11.55)+'" y="124" width="10.6" height="54" rx="1.6" fill="url(#rpw)"/>';
 [0,1,3,4,5,7,8,10,11,12].forEach(function(k){o+='<rect x="'+(20+k*11.55+7.2)+'" y="124" width="7.2" height="33" rx="1.4" fill="#1b1512"/><rect x="'+(20+k*11.55+8.2)+'" y="125" width="2" height="26" fill="#fff" opacity=".18"/>'});
 o+='<rect x="14" y="178" width="172" height="8" rx="2" fill="url(#rpk)"/><rect x="26" y="186" width="10" height="6" fill="#241913"/><rect x="164" y="186" width="10" height="6" fill="#241913"/>';
 o+='<path d="M36 92 L44 52 H156 L164 92Z" fill="#2c211b"/><rect x="62" y="60" width="76" height="26" rx="2" fill="#f7efd8"/><path d="M68 70 H132 M68 76 H132 M68 82 H120" stroke="#9a8a6a" stroke-width=".7"/><circle cx="84" cy="73" r="1.7" fill="#3a2e22"/><circle cx="100" cy="77" r="1.7" fill="#3a2e22"/><circle cx="116" cy="71" r="1.7" fill="#3a2e22"/>';return o}],
sofa:['0 0 100 100',function(){var o='<defs>'+g("rs1","#d98a62","#a65a3a",1)+g("rs2","#e9a07a","#c3704a",1)+'</defs>';
 o+='<ellipse cx="50" cy="90" rx="42" ry="4" fill="#000" opacity=".15"/><rect x="14" y="30" width="72" height="38" rx="10" fill="url(#rs1)"/><rect x="14" y="30" width="72" height="5" rx="3" fill="#fff" opacity=".2"/>';
 o+='<rect x="6" y="46" width="18" height="34" rx="8" fill="url(#rs1)"/><rect x="76" y="46" width="18" height="34" rx="8" fill="url(#rs1)"/><rect x="20" y="56" width="60" height="22" rx="7" fill="url(#rs2)"/><path d="M50 56 V78" stroke="#a65a3a" stroke-width="1" opacity=".5"/>';
 o+='<rect x="12" y="80" width="5" height="9" rx="1.5" fill="#6a4325"/><rect x="83" y="80" width="5" height="9" rx="1.5" fill="#6a4325"/>';
 o+='<rect x="24" y="42" width="17" height="17" rx="4" fill="#f2d27a" transform="rotate(-8 32 50)"/><path d="M26 46 L38 44 M26 52 L38 50" stroke="#c99a2e" stroke-width=".8" transform="rotate(-8 32 50)"/>';return o}],
mirror:['0 0 100 100',function(){var o='<defs>'+g("rm1","#b98350","#6a4325",1)+'<linearGradient id="rm2" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#eaf6ff"/><stop offset=".5" stop-color="#bcd9ee"/><stop offset="1" stop-color="#d9ecf8"/></linearGradient></defs>';
 o+='<ellipse cx="50" cy="94" rx="22" ry="3" fill="#000" opacity=".16"/><path d="M34 94 L42 62 M66 94 L58 62" stroke="#6a4325" stroke-width="3.4" stroke-linecap="round"/>';
 o+='<ellipse cx="50" cy="40" rx="27" ry="35" fill="url(#rm1)"/><ellipse cx="50" cy="40" rx="22.5" ry="30.5" fill="url(#rm2)"/><path d="M36 22 Q42 14 54 14" stroke="#fff" stroke-width="4" fill="none" opacity=".7" stroke-linecap="round"/><path d="M62 58 L70 46" stroke="#fff" stroke-width="2" opacity=".5"/>';return o}],
frame:['0 0 100 100',function(){var o='<defs>'+g("rf1","#c59158","#7a4e2a",1)+g("rf2","#bfe3fb","#e9f6ff",1)+'</defs>';
 o+='<rect x="8" y="14" width="84" height="72" rx="3" fill="#000" opacity=".12" transform="translate(2 3)"/><rect x="8" y="14" width="84" height="72" rx="3" fill="url(#rf1)"/><rect x="15" y="21" width="70" height="58" fill="#fbf6ea"/><rect x="21" y="27" width="58" height="46" fill="url(#rf2)"/>';
 o+='<circle cx="62" cy="40" r="6" fill="#ffd96a"/><path d="M21 73 L40 48 L52 62 L62 52 L79 73Z" fill="#5f9a62"/><path d="M40 48 L47 56 L40 56 L35 56Z" fill="#fff" opacity=".7"/><path d="M21 73 L79 73" stroke="#3f7a4a" stroke-width="2"/><path d="M24 30 L40 28" stroke="#fff" stroke-width="2" opacity=".5" stroke-linecap="round"/>';return o}]
};
var CSS=".ohstage.rm-hyoe .ohprop>img,.ohstage.rm-hyoe .ohprop.emo>svg:not(.rp){display:none}.ohstage.rm-hyoe .ohprop .rp{display:block;width:100%;height:auto;pointer-events:none;overflow:visible;filter:drop-shadow(0 1.5px 1.5px rgba(40,28,20,.25))}.ohstage:not(.rm-hyoe) .ohprop .rp{display:none}";
function hands(){var d=new Date(),m=d.getMinutes(),h=(d.getHours()%12)+m/60;[["rkm",m*6],["rkh",h*30]].forEach(function(x){document.querySelectorAll("#"+x[0]).forEach(function(e){e.setAttribute("transform","rotate("+x[1]+" 70 56)")})})}
function build(){var st=document.getElementById("ohStage");if(!st)return false;var bs=st.querySelectorAll(".ohprop");if(!bs.length)return false;
 if(!document.getElementById("rpCss")){var s=document.createElement("style");s.id="rpCss";s.textContent=CSS;document.head.appendChild(s)}
 bs.forEach(function(b){var k=b.dataset.p,d=D[k];if(!d||b.querySelector(".rp"))return;var s=document.createElementNS("http://www.w3.org/2000/svg","svg");s.setAttribute("class","rp");s.setAttribute("viewBox",d[0]);s.setAttribute("aria-hidden","true");s.innerHTML=d[1]();b.insertBefore(s,b.firstChild)});
 hands();return true}
var n=0,t=setInterval(function(){if(build()||++n>80)clearInterval(t)},150);setInterval(hands,30000)})();
