/* ohreform.js — おへや 第4段階：きせつの かざり・もようがえ(かべ・ゆか・おきもの)。保存キー bm-oh-reform(ボンごと)。もとに もどせる */
(function(){try{
var BS=window.BonShare;if(!BS||!window.OhTabs)return;
function $(i){return document.getElementById(i)}
function ls(k){try{return localStorage.getItem(k)}catch(e){return null}}
function ss(k,v){try{localStorage.setItem(k,v)}catch(e){}}
var tabs=document.querySelector(".ohtabs"),panel=document.querySelector(".ohpanel"),stage=$("ohStage");if(!tabs||!panel||!stage)return;
var K="bm-oh-reform",D={};try{D=JSON.parse(ls(K))||{}}catch(e){}
var WALL=[["たまご","#FFF3D6","#FFE2A8"],["ミント","#E4F5EA","#C3E6D1"],["そらいろ","#E3F0FB","#C2DDF3"],["さくら","#FFE9F0","#FFCFDD"],["ラベンダー","#EFE8FA","#D9CCF0"],["ゆうやけ","#FFE8D2","#FFC9A3"]];
var FLOOR=[["き","#D9B27C"],["しろ","#EDE3D0"],["たたみ","#B9C98A"],["ピンク","#E9B3C4"]];
var EXTRA=[["🕯️","ろうそく",8,16],["🎈","ふうせん",86,62],["🌷","おはな",60,12],["🧺","かご",40,10],["🐟","すいそう",90,28],["🏮","ちょうちん",50,70]];
var SEAS=[[[1,1],[1,7],"お正月","🎍","🎌"],[[2,3],[2,3],"節分","👹","🫘"],[[3,1],[3,3],"ひなまつり","🎎","🌸"],[[3,25],[4,10],"お花見","🌸","🌸"],[[5,1],[5,5],"こどもの日","🎏","🎏"],[[7,1],[7,7],"七夕","🎋","⭐"],[[7,20],[8,20],"夏まつり","🎐","🍉"],[[9,10],[9,30],"お月見","🎑","🌕"],[[10,20],[10,31],"ハロウィン","🎃","🦇"],[[11,1],[11,30],"紅葉の きせつ","🍁","🍂"],[[12,1],[12,14],"ふゆの はじまり","⛄","❄️"],[[12,15],[12,25],"クリスマス","🎄","⭐"],[[12,26],[12,31],"年末","🔔","✨"]];
function season(){var n=new Date(),v=(n.getMonth()+1)*100+n.getDate();for(var i=0;i<SEAS.length;i++){var s=SEAS[i],a=s[0][0]*100+s[0][1],b=s[1][0]*100+s[1][1];if(v>=a&&v<=b)return s}return null}
function cid(){var n=($("ohName")||{}).textContent||"",m={"おこ":"oko","にこ":"niko","ひょえ":"hyoe","もぐ":"mogu","ねむ":"nemu","てれ":"tere","にじ":"niji"};for(var k in m)if(n.indexOf(k)===0)return m[k];return null}
function me(id){return D[id]=D[id]||{}}
function save(){ss(K,JSON.stringify(D))}
/* タブ */
var t=document.createElement("button");t.type="button";t.className="ohtab ohroom";t.setAttribute("role","tab");t.setAttribute("data-t","reform");t.setAttribute("aria-selected","false");t.textContent="もようがえ";t.addEventListener("click",function(){OhTabs.sel("reform",true)});tabs.appendChild(t);
var p=document.createElement("div");p.className="ohpn ohroom";p.setAttribute("data-t","reform");p.setAttribute("role","tabpanel");p.hidden=true;
p.innerHTML='<div class="ohrf"><p class="ohrf-s" id="rfS"></p><h4>かべがみ</h4><div class="ohrf-g" id="rfW"></div><h4>ゆか</h4><div class="ohrf-g" id="rfF"></div><h4>おきもの(3つまで)</h4><div class="ohrf-g" id="rfX"></div><h4>きせつの かざり</h4><div class="ohrf-g"><button type="button" class="ohrf-b" id="rfSe"></button></div><div class="ohrf-g"><button type="button" class="ohrf-b ohrf-r" id="rfR">もとの おへやに もどす</button></div></div>';
var note=panel.querySelector(".ohpnote");panel.insertBefore(p,note||null);
/* きせつ オーバーレイ・おきもの */
var ov=document.createElement("div");ov.className="ohseas";ov.setAttribute("aria-hidden","true");stage.appendChild(ov);
function sw(txt,col,on,fn){var b=document.createElement("button");b.type="button";b.className="ohrf-b"+(on?" on":"");if(col)b.style.setProperty("--sw",col);b.textContent=txt;b.setAttribute("aria-pressed",on?"true":"false");b.addEventListener("click",fn);return b}
var armed=false,armT=null;
function draw(){var id=cid(),s=season();if(!id)return;var d=me(id);
 var S=$("rfS");S.textContent=s?"いまは「"+s[2]+"」の きせつ "+s[3]:"いまは とくべつな きせつの かざりは ないよ";
 var W=$("rfW");W.innerHTML="";W.appendChild(sw("もとの まま",null,d.w==null,function(){delete me(id).w;save();draw();apply()}));WALL.forEach(function(w,i){W.appendChild(sw(w[0],w[1],d.w===i,function(){me(id).w=i;save();draw();apply()}))});
 var F=$("rfF");F.innerHTML="";F.appendChild(sw("もとの まま",null,d.f==null,function(){delete me(id).f;save();draw();apply()}));FLOOR.forEach(function(w,i){F.appendChild(sw(w[0],w[1],d.f===i,function(){me(id).f=i;save();draw();apply()}))});
 var X=$("rfX");X.innerHTML="";var xs=d.x||[];EXTRA.forEach(function(e,i){var on=xs.indexOf(i)>=0;X.appendChild(sw(e[0]+" "+e[1],null,on,function(){var a=(me(id).x||[]).slice(),k=a.indexOf(i);if(k>=0)a.splice(k,1);else{if(a.length>=3)a.shift();a.push(i)}me(id).x=a;save();draw();apply()}))});
 var se=$("rfSe");se.textContent=d.s===0?"きせつの かざり：なし(おすと つける)":"きせつの かざり：あり(おすと はずす)";se.onclick=function(){me(id).s=d.s===0?1:0;save();draw();apply()};
 var R=$("rfR");R.textContent=armed?"もういちど おすと もどすよ":"もとの おへやに もどす";R.onclick=function(){if(!armed){armed=true;draw();clearTimeout(armT);armT=setTimeout(function(){armed=false;draw()},4000);return}armed=false;delete D[id];save();draw();apply()}}
var lastId=null;
function apply(){var id=cid();if(!id){ov.innerHTML="";return}var d=D[id]||{},st=stage.style;
 ["--w1","--w2","--fl"].forEach(function(v){if(stage.getAttribute("data-rf-"+v)&&(d.w==null&&v!=="--fl"||d.f==null&&v==="--fl")){}});
 if(d.w!=null){st.setProperty("--w1",WALL[d.w][1]);st.setProperty("--w2",WALL[d.w][2]);stage.setAttribute("data-rfw","1")}else if(stage.getAttribute("data-rfw")){stage.removeAttribute("data-rfw");try{var r=BS.byId(id);if(r){st.setProperty("--w1",r.w1);st.setProperty("--w2",r.w2)}}catch(e){}}
 if(d.f!=null){st.setProperty("--fl",FLOOR[d.f][1]);stage.setAttribute("data-rff","1")}else if(stage.getAttribute("data-rff")){stage.removeAttribute("data-rff");try{var r2=BS.byId(id);if(r2&&r2.fl)st.setProperty("--fl",r2.fl);else st.removeProperty("--fl")}catch(e){}}
 var h="",s=season();if(s&&d.s!==0)h+='<span class="ohs-s a" title="'+s[2]+'">'+s[3]+'</span><span class="ohs-s b">'+s[4]+'</span><span class="ohs-s c">'+s[3]+'</span>';
 (d.x||[]).forEach(function(i){var e=EXTRA[i];if(e)h+='<span class="ohs-x" style="left:'+e[2]+'%;bottom:'+e[3]+'%" title="'+e[1]+'">'+e[0]+'</span>'});
 if(ov.getAttribute("data-k")!==h){ov.innerHTML=h;ov.setAttribute("data-k",h)}if(lastId!==id){lastId=id;draw()}}
setInterval(apply,1500);document.addEventListener("click",function(e){if(e.target.closest&&e.target.closest(".ohpk,#ohSel button"))setTimeout(apply,400);if(e.target.closest&&e.target.closest('.ohtab[data-t="reform"]'))setTimeout(function(){draw();apply()},50)});
}catch(e){}})();
