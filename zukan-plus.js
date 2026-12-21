/* zukan-plus.js — ずかんページの 追加機能(既存の 文章・画像・リンクは 変えず、上に 重ねる)。
   きろくは この ブラウザ(localStorage: bm-zk-seen)だけ。 */
(function(){try{
var P=document.getElementById("hubp-zukan");if(!P)return;
var NAV=P.querySelector(".znav");if(!NAV)return;
function $(s,r){return (r||document).querySelector(s)}
function $$(s,r){return [].slice.call((r||document).querySelectorAll(s))}
function ls(k){try{return localStorage.getItem(k)}catch(e){return null}}
function ss(k,v){try{localStorage.setItem(k,v)}catch(e){}}
function esc(t){return String(t).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function hira(t){return String(t).toLowerCase().replace(/[ァ-ヶ]/g,function(c){return String.fromCharCode(c.charCodeAt(0)-96)}).replace(/\s+/g,"")}
var ICON={oko:"icon_round_oko.png",niko:"icon_round_niko.png",hyoe:"icon_round_hyoe.png",mogu:"icon_round_mogu.png",nemu:"icon_round_nemu.png",tere:"icon_round_tere.png",rain:"icon_round_niji.png",sakusha:"icon_round_sakusha.png"};
var NAME2ID={"おこ":"oko","にこ":"niko","ひょえ":"hyoe","もぐ":"mogu","ねむ":"nemu","てれ":"tere","にじ":"rain"};
/* ---- データ(いまの 図鑑の 文から 読みとる) ---- */
var B=$$("article.zk",P).map(function(a){
 var h=a.querySelector("h3"),chip=h&&h.querySelector(".chip");var nm=h?h.childNodes[0].textContent.trim():a.id;
 var rows={};$$("dl>div",a).forEach(function(d){var t=d.querySelector("dt"),v=d.querySelector("dd");if(t&&v&&!rows[t.textContent.trim()])rows[t.textContent.trim()]={dt:t,dd:v,row:d}});
 return {id:a.id,a:a,name:nm,color:chip?chip.textContent.trim():"",c:getComputedStyle(a).getPropertyValue("--c").trim()||"#47683A",rows:rows,icon:ICON[a.id]||null}});
var SEVEN=B.filter(function(b){return b.id!=="sakusha"&&b.rows["一人称"]});
function val(b,k){return b.rows[k]?b.rows[k].dd.textContent.replace(/\s+/g," ").trim():""}
/* ---- 0. ひょえの せいちょうは ここでは 触らない(HTMLで 直した) ---- */
/* ---- ひみつ: カードの 行を 隠して、タップで 開く ---- */
var SEC=localStorage?{}:{};
B.forEach(function(b){var r=b.rows["ひみつ"];if(!r)return;var d=r.row;d.classList.add("zp-sec","zp-sec-closed");
 var btn=document.createElement("button");btn.type="button";btn.className="zp-secbtn";btn.setAttribute("aria-expanded","false");btn.textContent="ひみつを みる";
 r.dd.parentNode.insertBefore(btn,r.dd);
 function tg(){var o=d.classList.toggle("zp-sec-closed");btn.setAttribute("aria-expanded",o?"false":"true");btn.textContent=o?"ひみつを みる":"ひみつを とじる"}
 btn.addEventListener("click",tg);b.secOpen=function(){if(d.classList.contains("zp-sec-closed"))tg()};b.secBtn=btn});
/* ---- パネル(まとめ) ---- */
var W=document.createElement("div");W.className="zp";NAV.parentNode.insertBefore(W,NAV.nextSibling);
function panel(id,title,sub,open){var d=document.createElement("details");d.className="zp-box";d.id=id;if(open)d.open=true;d.innerHTML='<summary><b>'+title+'</b><small>'+sub+'</small></summary><div class="zp-in"></div>';W.appendChild(d);return d.querySelector(".zp-in")}
/* ==== A. 見たボンの コレクション ==== */
var SK="bm-zk-seen";var seen={};try{seen=JSON.parse(ls(SK))||{}}catch(e){}
var colBox=panel("zp-col","ボンコレクション","ずかんを 見るたびに ふえるよ",true);
function pct(){var n=B.filter(function(b){return seen[b.id]}).length;return [n,B.length,Math.round(n*100/B.length)]}
function drawCol(){var p=pct();var h='<p class="zp-cnt"><b>'+p[0]+' / '+p[1]+'</b> ボン　<span>('+p[2]+'%)</span></p><div class="zp-bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="'+p[2]+'"><i style="width:'+p[2]+'%"></i></div><ul class="zp-slots">'
 +B.map(function(b){var s=!!seen[b.id];return '<li><a href="#'+b.id+'" class="zp-slot'+(s?' on':'')+'" style="--c:'+b.c+'" aria-label="'+esc(b.name)+(s?'(見たよ)':'(まだ)')+'"><img src="'+b.icon+'" alt="" width="52" height="52">'+'<span>'+esc(b.name.replace(/ボン$/,""))+'</span><em>'+(s?'★':'？')+'</em></a></li>'}).join("")+'</ul>';
 if(p[0]===p[1])h+='<p class="zp-done" role="status">ぜんいんの ずかんを 見たよ！ コンプリートだ！ ありがとう。</p>';
 else h+='<p class="zp-note">カードが 画面に しばらく うつると「見た」に なるよ。きろくは この ブラウザの 中だけ。</p>';
 h+='<button type="button" class="zp-btn zp-ghost" id="zp-reset">見たきろくを けす</button>';colBox.innerHTML=h;
 var rb=$("#zp-reset",colBox),t=0;rb.addEventListener("click",function(){if(!t){rb.textContent="ほんとうに けす?(もういちど おす)";t=setTimeout(function(){t=0;rb.textContent="見たきろくを けす"},4000);return}seen={};ss(SK,"{}");drawCol();B.forEach(mark)})}
function mark(b){var m=b.a.querySelector(".zp-seen");if(!m){m=document.createElement("span");m.className="zp-seen";b.a.insertBefore(m,b.a.firstChild)}m.textContent=seen[b.id]?"★ 見たよ":"";m.hidden=!seen[b.id]}
function see(b){if(seen[b.id])return;seen[b.id]=Date.now();ss(SK,JSON.stringify(seen));mark(b);drawCol()}
B.forEach(mark);drawCol();
if("IntersectionObserver" in window){B.forEach(function(b){var tm=0;var io=new IntersectionObserver(function(e){if(e[0].isIntersecting){if(!tm)tm=setTimeout(function(){see(b);io.disconnect()},1400)}else{clearTimeout(tm);tm=0}},{threshold:0,rootMargin:"-35% 0px -35% 0px"});io.observe(b.a)})}
else B.forEach(function(b){if(location.hash==="#"+b.id)see(b)});
/* ==== B. さがす・しぼりこむ ==== */
var fb=panel("zp-find","ボンを さがす","色・せいちょう・ことばで しぼれるよ",false);
var COL=SEVEN.map(function(b){return [b.color,b.id,b.c]});
var STG=[];SEVEN.forEach(function(b){var s=val(b,"せいちょう").replace(/\(.*\)/,"");if(s&&STG.indexOf(s)<0)STG.push(s)});
fb.innerHTML='<label class="zp-l">ことばで さがす<input type="search" id="zp-q" placeholder="例：おにぎり、歌、ひなたぼっこ" autocomplete="off"></label>'
+'<div class="zp-sel" role="group" aria-label="さがす ばしょ"><label><input type="radio" name="zp-w" value="all" checked> ぜんぶ</label><label><input type="radio" name="zp-w" value="like"> すきなもの・しゅみ</label><label><input type="radio" name="zp-w" value="char"> 性格・くせ</label></div>'
+'<p class="zp-l">イメージ色</p><div class="zp-chips" id="zp-col">'+COL.map(function(c){return '<button type="button" class="zp-chip" data-v="'+c[1]+'" style="--c:'+c[2]+'" aria-pressed="false">'+esc(c[0])+'</button>'}).join("")+'</div>'
+'<p class="zp-l">せいちょう</p><div class="zp-chips" id="zp-stg">'+STG.map(function(s){return '<button type="button" class="zp-chip" data-v="'+esc(s)+'" aria-pressed="false">'+esc(s)+'</button>'}).join("")+'</div>'
+'<p id="zp-rc" role="status" aria-live="polite"></p><button type="button" class="zp-btn zp-ghost" id="zp-clr">しぼりこみを はずす</button>';
var LIKE=["すきなもの","しゅみ・あそび","すきな場所","すきな音楽","すきな季節","たからもの","ゆめ"],CHAR=["口調","口ぐせ","くせ","にがて","とくい","おしゃれ"];
function hay(b,w){var ks=w==="like"?LIKE:w==="char"?CHAR:LIKE.concat(CHAR,["一人称","バイト","にているどうぶつ","リュックの中身","よびかた"]);return hira(ks.map(function(k){return val(b,k)}).join(" ")+" "+b.name)}
var selC=[],selS=[];
function filt(){var q=hira($("#zp-q",fb).value),w=$('input[name="zp-w"]:checked',fb).value,n=0;
 B.forEach(function(b){var ok=true;if(selC.length&&selC.indexOf(b.id)<0)ok=false;if(ok&&selS.length&&selS.indexOf(val(b,"せいちょう").replace(/\(.*\)/,""))<0)ok=false;if(ok&&q&&hay(b,w).indexOf(q)<0)ok=false;
  b.a.classList.toggle("zp-hide",!ok);var li=$('.znav a[href="#'+b.id+'"]',P);if(li&&li.parentNode)li.parentNode.classList.toggle("zp-hide",!ok);if(ok)n++});
 var any=q||selC.length||selS.length;$("#zp-rc",fb).innerHTML=any?(n?'<b>'+n+'人</b> が みつかったよ。':'あてはまる ボンは いないよ。ことばや 色を へらして みてね。'):'';$("#zp-clr",fb).hidden=!any}
fb.addEventListener("input",filt);fb.addEventListener("change",filt);
function chips(id,arr){$("#"+id,fb).addEventListener("click",function(e){var c=e.target.closest(".zp-chip");if(!c)return;var v=c.getAttribute("data-v"),i=arr.indexOf(v);if(i>=0)arr.splice(i,1);else arr.push(v);c.setAttribute("aria-pressed",i>=0?"false":"true");c.classList.toggle("on",i<0);filt()})}
chips("zp-col",selC);chips("zp-stg",selS);
$("#zp-clr",fb).addEventListener("click",function(){$("#zp-q",fb).value="";selC.length=0;selS.length=0;$$(".zp-chip",fb).forEach(function(c){c.classList.remove("on");c.setAttribute("aria-pressed","false")});$('input[name="zp-w"][value="all"]',fb).checked=true;filt()});filt();
/* ==== C. くらべる(プロフィール早見表) ==== */
var cb=panel("zp-cmp","7人を くらべる","項目を えらぶと、7人が ならぶよ",false);
var GR=[["基本",["一人称","よびかた","誕生日","身長","髪","せいちょう"]],["性格",["口ぐせ","くせ","にがて","とくい"]],["暮らし",["すきなもの","すきな季節","しゅみ・あそび","すきな場所","すきな音楽","おしゃれ","にているどうぶつ","バイト"]],["将来",["たからもの","ゆめ"]]];
cb.innerHTML=GR.map(function(g){return '<p class="zp-l">'+g[0]+'</p><div class="zp-chips">'+g[1].map(function(k){return '<button type="button" class="zp-chip zp-it" data-k="'+k+'" aria-pressed="false">'+k+'</button>'}).join("")+'</div>'}).join("")+'<div id="zp-cres" aria-live="polite"></div><p class="zp-note">「ひみつ」は、ここには ならべないよ。</p>';
cb.addEventListener("click",function(e){var c=e.target.closest(".zp-it");if(!c)return;$$(".zp-it",cb).forEach(function(x){x.classList.remove("on");x.setAttribute("aria-pressed","false")});c.classList.add("on");c.setAttribute("aria-pressed","true");var k=c.getAttribute("data-k");
 $("#zp-cres",cb).innerHTML='<ul class="zp-cl">'+SEVEN.map(function(b){var v=val(b,k);return '<li style="--c:'+b.c+'"><a href="#'+b.id+'"><img src="'+b.icon+'" alt="" width="40" height="40"><b>'+esc(b.name.replace(/ボン$/,""))+'</b><span class="zp-dot" aria-hidden="true"></span></a><p>'+(v?esc(v):'<small>まだ きまっていないよ</small>')+'</p></li>'}).join("")+'</ul>'});
/* ==== D. ひみつの プロフィール(コーナー) ==== */
var sb=panel("zp-sec","ひみつの プロフィール","タップすると ひらくよ。ないしょだぞ",false);
sb.innerHTML='<p class="zp-note">ボンたちの ひみつを、ひとりずつ ひらけるよ。カードの「ひみつを みる」とも つながっている。</p><ul class="zp-sl">'+B.map(function(b){return '<li><button type="button" class="zp-sb" data-id="'+b.id+'" style="--c:'+b.c+'" aria-expanded="false"><img src="'+b.icon+'" alt="" width="44" height="44"><span>'+esc(b.name)+'</span><em>？</em></button><p class="zp-sp" hidden></p></li>'}).join("")+'</ul>';
sb.addEventListener("click",function(e){var c=e.target.closest(".zp-sb");if(!c)return;var b=B.filter(function(x){return x.id===c.getAttribute("data-id")})[0],p=c.parentNode.querySelector(".zp-sp"),o=c.getAttribute("aria-expanded")==="true";
 if(o){p.hidden=true;c.setAttribute("aria-expanded","false");c.querySelector("em").textContent="？";return}
 p.textContent=b.rows["ひみつ"]?val(b,"ひみつ"):"まだ ひみつは きまっていないよ(設定が ないので、空けて あるよ)。";p.hidden=false;c.setAttribute("aria-expanded","true");c.querySelector("em").textContent="！"});
/* ==== E. そうかんず ==== */
var K=document.getElementById("kankei"),KS=K&&K.closest("section");
if(K){var pairs=[];$$("dl>div",K).forEach(function(d){var z=$$(".zn",d).map(function(x){return NAME2ID[x.textContent.trim()]});if(z.length===2&&z[0]&&z[1])pairs.push({a:z[0],b:z[1],t:d.querySelector("dd").textContent.replace(/\s+/g," ").trim()})});
 var NB=SEVEN.filter(function(b){return pairs.some(function(p){return p.a===b.id||p.b===b.id})});
 if(pairs.length){var det=document.createElement("details");det.className="zp-box zp-rel";det.open=true;det.innerHTML='<summary><b>そうかんず</b><small>線を タップすると、2人の ようすが 出るよ</small></summary><div class="zp-in"><div class="zp-svgw"></div><div id="zp-ri" class="zp-ri" role="status" aria-live="polite"><p class="zp-note">線か ボンを タップしてね。</p></div><p class="zp-note">ここに 線が あるのは、Bonpediaと 小説に 書かれている 関係だけ。線の ない 2人が 仲よしじゃない、という 意味では ないぞ。</p></div>';
 K.parentNode.insertBefore(det,K);
 var N=NB.length,R=118,CX=170,CY=150,pos={};NB.forEach(function(b,i){var t=-Math.PI/2+i*2*Math.PI/N;pos[b.id]=[CX+R*Math.cos(t),CY+R*Math.sin(t)]});
 var s='<svg viewBox="0 0 340 300" role="group" aria-label="ボンどうしの そうかんず" class="zp-svg">';
 pairs.forEach(function(p,i){var a=pos[p.a],b=pos[p.b];if(!a||!b)return;s+='<g class="zp-edge" tabindex="0" role="button" data-i="'+i+'" aria-label="'+esc(p.a)+'と'+esc(p.b)+'の かんけい"><line x1="'+a[0]+'" y1="'+a[1]+'" x2="'+b[0]+'" y2="'+b[1]+'" class="zp-hit"/><line x1="'+a[0]+'" y1="'+a[1]+'" x2="'+b[0]+'" y2="'+b[1]+'" class="zp-ln"/></g>'});
 NB.forEach(function(b){var p=pos[b.id];s+='<g class="zp-node" tabindex="0" role="button" data-id="'+b.id+'" aria-label="'+esc(b.name)+'"><circle cx="'+p[0]+'" cy="'+p[1]+'" r="24" fill="#fff" stroke="'+b.c+'" stroke-width="4"/><image href="'+b.icon+'" x="'+(p[0]-20)+'" y="'+(p[1]-20)+'" width="40" height="40" clip-path="circle(20px at 20px 20px)"/><text x="'+p[0]+'" y="'+(p[1]+40)+'" text-anchor="middle" class="zp-nm">'+esc(b.name.replace(/ボン$/,""))+'</text></g>'});
 s+='</svg>';det.querySelector(".zp-svgw").innerHTML=s;
 var info=det.querySelector("#zp-ri");function nameOf(id){var b=B.filter(function(x){return x.id===id})[0];return b?b.name.replace(/ボン$/,""):id}
 function show(list){$$(".zp-edge",det).forEach(function(g){g.classList.toggle("on",list.indexOf(+g.getAttribute("data-i"))>=0)});info.innerHTML=list.map(function(i){var p=pairs[i];return '<p><b>'+esc(nameOf(p.a))+' × '+esc(nameOf(p.b))+'</b>　'+esc(p.t)+'</p>'}).join("")}
 function act(t){var e=t.closest(".zp-edge"),n=t.closest(".zp-node");if(e)show([+e.getAttribute("data-i")]);else if(n){var id=n.getAttribute("data-id");var l=[];pairs.forEach(function(p,i){if(p.a===id||p.b===id)l.push(i)});show(l)}}
 det.addEventListener("click",function(e){act(e.target)});det.addEventListener("keydown",function(e){if(e.key==="Enter"||e.key===" "){var g=e.target.closest(".zp-edge,.zp-node");if(g){e.preventDefault();act(g)}}})}}
}catch(e){}})();
