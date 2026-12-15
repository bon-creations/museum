/* bonpet.js — ボンの 小動物みたいな かわいい 反応(びっくり・首かしげ・すりすり・まるまる・カーソルを 目で 追う) */
(function(){try{
if(window.bonPet)return;
var RM=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
/* ボンごとの ちがい: hop=びっくりの ジャンプ / tilt=首かしげ / sp=はやさ(大きいほど はやい) / nz=すりすりの 大きさ / curl=まるまる しやすさ */
var P={oko:{hop:15,tilt:5,sp:1.15,nz:.7,curl:.5},niko:{hop:12,tilt:6,sp:1,nz:1.5,curl:.3},hyoe:{hop:22,tilt:9,sp:1.25,nz:.9,curl:.9},mogu:{hop:9,tilt:8,sp:.95,nz:1.2,curl:.4},nemu:{hop:6,tilt:11,sp:.65,nz:1.1,curl:.8},tere:{hop:14,tilt:6,sp:1.1,nz:.8,curl:1},niji:{hop:8,tilt:4,sp:.9,nz:.6,curl:.3}};
function pp(id){return P[id]||P.niji}
function an(el,kf,dur){if(RM||!el||!el.animate)return null;try{return el.animate(kf,{duration:dur,easing:"ease-in-out"})}catch(e){return null}}
var fx={
 /* びっくり: ぴょんと はねて、そのまま ぴたっと かたまる(ちいさく ふるえる) */
 startle:function(el,id){var p=pp(id),d=1500/p.sp;return an(el,[{translate:"0 0",scale:"1 1",offset:0},{translate:"0 -"+p.hop+"px",scale:"1.05 .95",offset:.14},{translate:"0 0",scale:".96 1.04",offset:.3},{translate:"0 0",scale:"1 1",offset:.38},{translate:"-.7px 0",offset:.5},{translate:".7px 0",offset:.6},{translate:"-.7px 0",offset:.7},{translate:".7px 0",offset:.8},{translate:"0 0",offset:1}],d)},
 /* くびを かしげる(みみ・髪が ぴくっ) */
 tilt:function(el,id){var p=pp(id),s=Math.random()<.5?-1:1,d=1400/p.sp;return an(el,[{rotate:"0deg",offset:0},{rotate:(s*p.tilt)+"deg",translate:(s*2)+"px 0",offset:.3},{rotate:(s*p.tilt)+"deg",translate:(s*2)+"px 0",offset:.7},{rotate:"0deg",translate:"0 0",offset:1}],d)},
 /* すりすり: ゆらゆら よりそう */
 nuzzle:function(el,id){var p=pp(id),a=3*p.nz,d=1800;return an(el,[{rotate:"0deg",translate:"0 0",offset:0},{rotate:(-a)+"deg",translate:(-2*p.nz)+"px 1px",offset:.17},{rotate:a+"deg",translate:(2*p.nz)+"px 1px",offset:.34},{rotate:(-a)+"deg",translate:(-2*p.nz)+"px 1px",offset:.51},{rotate:a+"deg",translate:(2*p.nz)+"px 1px",offset:.68},{rotate:"0deg",translate:"0 0",offset:1}],d)},
 /* まるまる: ちいさく なって、じっと する */
 curl:function(el,id){var p=pp(id),k=.9-.06*p.curl;return an(el,[{scale:"1",translate:"0 0",rotate:"0deg",offset:0},{scale:String(k),translate:"0 "+(5+4*p.curl)+"px",rotate:"3deg",offset:.25},{scale:String(k),translate:"0 "+(5+4*p.curl)+"px",rotate:"3deg",offset:.8},{scale:"1",translate:"0 0",rotate:"0deg",offset:1}],2800)}
};
window.bonPet={play:function(el,type,id){var f=fx[type];if(f)return f(el,id)},types:Object.keys(fx),personality:P};

/* ===== おうち ===== */
function house(){
 var el=document.getElementById("ohBon"),O=window.OHX;if(!el||!O)return false;
 var taps=[],hold=0,quiet=Date.now();
 function id(){var c=O.cur&&O.cur();return c&&c.id}
 function ok(){var s=O.st&&O.st();return s&&!s.busy&&!s.asleep}
 el.addEventListener("pointerdown",function(){
  var n=Date.now();quiet=n;taps=taps.filter(function(t){return n-t<1300});taps.push(n);
  if(taps.length>=4){taps=[];fx.startle(el,id());setTimeout(function(){if(ok())fx.curl(el,id())},1700);return}
  clearTimeout(hold);hold=setTimeout(function(){if(ok())fx.nuzzle(el,id())},650);
 });
 ["pointerup","pointercancel","pointerleave"].forEach(function(e){el.addEventListener(e,function(){clearTimeout(hold)})});
 el.addEventListener("click",function(){quiet=Date.now();if(taps.length===1&&Math.random()<.5)setTimeout(function(){if(ok())fx.tilt(el,id())},250)});
 /* ひとりのとき: ときどき ぴくっ・くびかしげ・すりすり・まるまる */
 var L={oko:["（ぴくっ。あほ毛が ぴこぴこ）……な、なによ。みてないで","（すみっこで ちいさく まるまって）……べ、別に さびしくないし"],
  niko:["（くびを こてん。ぴこぴこ）ん〜？ なになに〜♪","（すりすり〜）えへへ、あったかいね♪"],
  hyoe:["（ぴくっ！ ぴょんが ふるえた）ひょえっ……！ ……あ、なんでもないよ……","（すみっこで ちいさく まるまって）……ここ、おちつく……"],
  mogu:["（くびを こてん）ん〜？ おにぎりの においが したかも〜","（すりすり）えへへ〜、ほっぺが ふわふわ〜"],
  nemu:["（くびを ゆっくり こてん）……ふわぁ……なぁに……","（すみっこで まるまって うとうと）……ここが いちばん……"],
  tere:["（ぴくっ。そでで かおを かくして）み、みないで ください……","（すみっこで ちいさく まるまって）……すこしだけ、こうして います……"],
  niji:["（ぴくっ。ひとみが うごいた）……うむ、気配がしたのだ","（ちいさく まるまって）……我輩にも、こういう ときが あるのだ"]};
 function pk(a){return a[Math.floor(Math.random()*a.length)]}
 setInterval(function(){try{if(document.hidden||!ok())return;var s=O.st(),b=Date.now(),i=id();if(!i)return;
  if(b-quiet<20000||b-O.ls()<12000)return;
  var r=Math.random();
  if(b-quiet>120000&&!s.baby&&r<.35){fx.curl(el,i);if(L[i])O.say(L[i][1]);quiet=b;return}
  if(r<.5)fx.tilt(el,i);else if(r<.72)fx.nuzzle(el,i);else if(r<.82){fx.startle(el,i)}
  if(!s.baby&&L[i]&&Math.random()<.18)O.say(L[i][0]);
 }catch(e){}},26000);
 pointerFollow(el,function(){return id()});
 return true}

/* ===== カーソルを 目で 追う(PC): 近づくと ちょっと そちらを むく。すごい いきおいで 近づくと びっくり ===== */
function pointerFollow(el,idf){
 if(RM||!window.matchMedia||!matchMedia("(hover:hover) and (pointer:fine)").matches)return;
 var lx=0,ly=0,lt=0,cool=0,cur=0;
 document.addEventListener("pointermove",function(e){
  var r=el.getBoundingClientRect();if(!r.width)return;
  var cx=r.left+r.width/2,cy=r.top+r.height/2,dx=e.clientX-cx,dy=e.clientY-cy,dist=Math.hypot(dx,dy),n=performance.now();
  var sp=lt?Math.hypot(e.clientX-lx,e.clientY-ly)/Math.max(1,n-lt)*1000:0;lx=e.clientX;ly=e.clientY;lt=n;
  if(dist<150&&sp>2200&&n>cool){cool=n+5000;fx.startle(el,idf());return}
  if(dist<340){var t=Math.max(-4,Math.min(4,dx/340*5));if(Math.abs(t-cur)>.25){cur=t;el.style.rotate=t.toFixed(1)+"deg"}}
  else if(cur){cur=0;el.style.rotate=""}
 },{passive:true})}

/* ===== トップの「今日のボン」 ===== */
function top(){
 var img=document.getElementById("tdImg"),nm=document.getElementById("tdName");if(!img||!nm)return false;
 var M={"おこボン":"oko","にこボン":"niko","ひょえボン":"hyoe","もぐボン":"mogu","ねむボン":"nemu","てれボン":"tere","にじボン":"niji"};
 function id(){return M[(nm.textContent||"").trim()]||"niji"}
 var taps=[];
 img.style.cursor="pointer";img.addEventListener("click",function(){var n=Date.now();taps=taps.filter(function(t){return n-t<1300});taps.push(n);
  if(taps.length>=4){taps=[];fx.startle(img,id());setTimeout(function(){fx.curl(img,id())},1700);return}
  fx[["tilt","nuzzle","tilt","startle"][Math.floor(Math.random()*4)]](img,id())});
 setInterval(function(){if(!document.hidden&&Math.random()<.5)fx.tilt(img,id())},30000);
 pointerFollow(img,id);
 return true}

function boot(){var f=(location.pathname.split("/").pop()||"index.html");
 if(/^house\.html$/.test(f)){var n=0;(function w(){if(house()||n++>40)return;setTimeout(w,250)})()}
 else if(/^(index\.html)?$/.test(f)){top()}}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",boot);else boot();
}catch(e){}})();
