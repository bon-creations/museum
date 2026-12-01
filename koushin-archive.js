/* koushin-archive.js — 更新のきろく：既存の記録は そのまま、まわりに 検索・分類・目次を 足す */
(function(){try{
var items=[].slice.call(document.querySelectorAll(".kr ul.sub>li"));
var krs=[].slice.call(document.querySelectorAll("details.kr"));
if(!items.length)return;
var anchor=document.querySelector(".ktoc");
function nf(s){return (s||"").normalize("NFKC").toLowerCase()}
var PG={"index":"トップ","games":"ゲーム","world":"世界観","zukan":"図鑑","oheya":"おへや","novels":"小説","music":"音楽","gallery":"ギャラリー","talk":"おしゃべり","koushin":"更新","creators":"つくった ひと","wallpaper":"壁紙","tenji":"展示","hajimete":"初めての人へ","tour":"ツアー","search":"検索","news":"お知らせ","mini":"ミニゲーム","shiritori":"しりとり","shindan":"しんだん","special":"スペシャル","punicare":"ぷに","letter":"てがみ","sleep":"ねむ","mine":"マイページ","job":"おしごと","nenpyou":"年表","events":"行事","instinct":"本能","faq":"FAQ"};
function pgName(h){var m=(h||"").split("#")[0].split("?")[0].replace(/^.*\//,"").replace(/\.html$/,"");if(!m)return null;if(/^novel/.test(m))return "小説";if(/^sukimono/.test(m))return "すきもの";return PG[m]||m}
var CATS=[
["新機能追加",/追加|新しく|新設|つくった|作った|ふやし|増や|できるように|解放|新たに|はじめた|始めた|登場|足して|足した|足す|つけた|付けた/],
["デザイン変更",/デザイン|見た目|色|わく|枠|背景|レイアウト|演出|飾り|かざり|ロゴ|並べ|整え|統一/],
["不具合修正",/直した|直し|なおした|不具合|バグ|ずれ|出ない|消え|修正|犯人|崩れ|おかしな|治した/],
["文章・設定変更",/口調|せりふ|セリフ|設定|名前|表記|文言|言い回し|誤字|書き換|改め|文章|テキスト|説明文/],
["ゲーム",/ゲーム|メガリス|パズル|しりとり|シューティング|あそび|遊び|ステージ|ボス/],
["音楽",/音楽|曲|BGM|ミュージック|テーマ曲|音源/],
["イラスト・ギャラリー",/イラスト|ギャラリー|壁紙|挿絵|アイコン|立ち絵|サムネ|ずかん|図鑑/]];
var HREFC={"games":"ゲーム","mini":"ゲーム","shiritori":"ゲーム","shindan":"ゲーム","special":"ゲーム","punicare":"ゲーム","music":"音楽","gallery":"イラスト・ギャラリー","wallpaper":"イラスト・ギャラリー"};
var data=items.map(function(li){
 var t=li.parentElement.previousElementSibling,dt=t&&t.getAttribute&&t.getAttribute("datetime")||"";
 var txt=li.textContent,b=li.querySelector("b"),ver=null;
 if(b){var m=b.textContent.trim().match(/^v(\d+)$/);if(m){ver=+m[1];b.classList.add("ka-ver")}}
 var pgs=[],hs={};[].forEach.call(li.querySelectorAll("a[href]"),function(a){var n=pgName(a.getAttribute("href"));if(n&&!hs[n]){hs[n]=1;pgs.push(n)}});
 var cs=[];CATS.forEach(function(c){if(c[1].test(txt))cs.push(c[0])});
 [].forEach.call(li.querySelectorAll("a[href]"),function(a){var h=a.getAttribute("href").replace(/\.html.*$/,"");if(HREFC[h]&&cs.indexOf(HREFC[h])<0)cs.push(HREFC[h])});
 if(!cs.length)cs=["その他"];
 var d=dt.split("-");var dtx=dt?(dt.replace(/-/g,"/")+" "+d[1]+"/"+d[2]+" "+(+d[1])+"月"+(+d[2])+"日"):"";
 return {li:li,dt:dt,ver:ver,pgs:pgs,cs:cs,key:nf(txt+" "+dtx+" "+pgs.join(" ")+" "+cs.join(" "))};
});
/* カード化：本文を ひとまとめに(文字は 変えない) */
data.forEach(function(o){var li=o.li,w=document.createElement("div");w.className="ka-body";while(li.firstChild)w.appendChild(li.firstChild);li.appendChild(w);
 var tg=document.createElement("div");tg.className="ka-tags";tg.setAttribute("aria-label","分類");o.cs.forEach(function(c){var s=document.createElement("span");s.textContent=c;tg.appendChild(s)});li.appendChild(tg);
 if(w.textContent.length>110){w.classList.add("ka-clamp");var bt=document.createElement("button");bt.type="button";bt.className="ka-more";bt.textContent="つづきを 読む";bt.setAttribute("aria-expanded","false");
  bt.addEventListener("click",function(){var c=w.classList.toggle("ka-clamp");bt.textContent=c?"つづきを 読む":"たたむ";bt.setAttribute("aria-expanded",c?"false":"true")});li.insertBefore(bt,tg);o.bt=bt;o.w=w}});
/* 最新情報 */
var vs=data.filter(function(o){return o.ver!=null}),mv=Math.max.apply(null,vs.map(function(o){return o.ver}));
var ds=data.map(function(o){return o.dt}).filter(Boolean).sort(),md=ds[ds.length-1];
var cnt=data.filter(function(o){return o.dt===md}).length;
var newest=data.filter(function(o){return o.ver===mv})[0]||data[0];
var P=document.createElement("section");P.className="ka-panel";P.setAttribute("aria-label","更新の 検索");
var dd=md?md.replace(/-/g,"/"):"-";
P.innerHTML='<div class="ka-stats"><div class="ka-stat"><small>いまの バージョン</small><b>v'+mv+'</b></div><div class="ka-stat"><small>最新の 更新日</small><b>'+dd+'</b></div><div class="ka-stat"><small>その日の 更新</small><b>'+cnt+'件</b></div><div class="ka-stat"><small>きろくの ぜんぶ</small><b>'+data.length+'件</b></div></div>'
+'<button type="button" class="ka-btn ka-jump">いちばん 新しい 更新へ とぶ</button>'
+'<div class="ka-form"><input type="search" id="ka-q" placeholder="さがす(例：v800 / 小説 / 直した)" aria-label="キーワード・バージョン番号" autocomplete="off">'
+'<div class="ka-row"><input type="date" id="ka-d" aria-label="更新日"><select id="ka-p" aria-label="更新した ページ"><option value="">ページ：ぜんぶ</option></select></div>'
+'<div class="ka-chips" id="ka-c" role="group" aria-label="分類"></div>'
+'<div class="ka-bar"><button type="button" class="ka-btn sub" id="ka-r">条件を 解除</button><span class="ka-count" id="ka-n" aria-live="polite"></span></div></div>';
var hd=document.querySelector("main>header");
(anchor&&anchor.parentNode?anchor.parentNode:document.querySelector("main")).insertBefore(P,anchor||null);
var q=P.querySelector("#ka-q"),dI=P.querySelector("#ka-d"),pS=P.querySelector("#ka-p"),cW=P.querySelector("#ka-c"),nEl=P.querySelector("#ka-n");
var pc={};data.forEach(function(o){o.pgs.forEach(function(n){pc[n]=(pc[n]||0)+1})});
Object.keys(pc).sort(function(a,b){return pc[b]-pc[a]}).forEach(function(n){var op=document.createElement("option");op.value=n;op.textContent=n+" ("+pc[n]+")";pS.appendChild(op)});
var CN=CATS.map(function(c){return c[0]}).concat(["その他"]),sel={};
CN.forEach(function(c){var b=document.createElement("button");b.type="button";b.className="ka-chip";b.textContent=c;b.setAttribute("aria-pressed","false");b.addEventListener("click",function(){sel[c]=!sel[c];b.setAttribute("aria-pressed",sel[c]?"true":"false");apply()});cW.appendChild(b)});
P.querySelector(".ka-jump").addEventListener("click",function(){reset();var li=newest.li,d=li.closest("details");if(d)d.open=true;li.scrollIntoView({behavior:"smooth",block:"center"});li.classList.add("ka-hit");setTimeout(function(){li.classList.remove("ka-hit")},2500)});
/* 絞りこみ */
var wasOpen=krs.map(function(d){return d.open}),active=false;
var emp=document.createElement("p");emp.className="ka-empty ka-hide";emp.textContent="見つからなかったぞ。条件を ゆるめて みるがよい。";krs[krs.length-1].parentNode.appendChild(emp);
function apply(){
 var terms=nf(q.value).split(/\s+/).filter(Boolean),d=dI.value,p=pS.value,cs=CN.filter(function(c){return sel[c]});
 var on=!!(terms.length||d||p||cs.length);
 if(on&&!active){wasOpen=krs.map(function(x){return x.open})}
 var shown=0;
 data.forEach(function(o){var ok=terms.every(function(t){return o.key.indexOf(t)>=0})&&(!d||o.dt===d)&&(!p||o.pgs.indexOf(p)>=0)&&(!cs.length||cs.some(function(c){return o.cs.indexOf(c)>=0}));
  o.li.classList.toggle("ka-hide",!ok);if(ok)shown++;
  if(o.w&&on&&ok){o.w.classList.remove("ka-clamp");o.bt.style.display="none"}else if(o.w){o.bt.style.display="";if(o.bt.getAttribute("aria-expanded")==="false")o.w.classList.add("ka-clamp")}});
 [].forEach.call(document.querySelectorAll(".kr ul.sub"),function(u){var any=[].some.call(u.children,function(l){return !l.classList.contains("ka-hide")});var t=u.previousElementSibling;if(t)t.classList.toggle("ka-hide",!any);u.classList.toggle("ka-hide",!any);var li=u.parentElement;if(li&&li.tagName==="LI")li.classList.toggle("ka-hide",!any)});
 krs.forEach(function(k,i){var any=k.querySelector("ul.sub>li:not(.ka-hide)");k.classList.toggle("ka-hide",!any&&on);if(on){k.open=!!any}else if(active){k.open=wasOpen[i]}});
 active=on;nEl.textContent=on?(shown+"件 見つかった"):"";emp.classList.toggle("ka-hide",!(on&&!shown))}
function reset(){q.value="";dI.value="";pS.value="";CN.forEach(function(c){sel[c]=false});[].forEach.call(cW.children,function(b){b.setAttribute("aria-pressed","false")});apply()}
q.addEventListener("input",apply);dI.addEventListener("input",apply);pS.addEventListener("change",apply);P.querySelector("#ka-r").addEventListener("click",reset);
/* 目次：折りたたみ・日付とび・いまの場所 */
if(anchor){var dt=document.createElement("details");dt.className="kt-toc";var sm=document.createElement("summary");sm.textContent="もくじ (バージョン・日付)";dt.appendChild(sm);anchor.parentNode.insertBefore(dt,anchor);dt.appendChild(anchor);
 var sl=document.createElement("select");sl.setAttribute("aria-label","日付へ とぶ");var o0=document.createElement("option");o0.value="";o0.textContent="日付へ とぶ…";sl.appendChild(o0);
 var tm=[].slice.call(document.querySelectorAll(".kr time[datetime]"));tm.forEach(function(t,i){t.id=t.id||"kt-"+i;var op=document.createElement("option");op.value=t.id;op.textContent=t.getAttribute("datetime").replace(/-/g,"/");sl.appendChild(op)});
 sl.addEventListener("change",function(){var t=document.getElementById(sl.value);if(!t)return;var d=t.closest("details");if(d)d.open=true;t.scrollIntoView({behavior:"smooth",block:"start"});sl.value=""});dt.insertBefore(sl,anchor);
 if(window.matchMedia&&matchMedia("(min-width:700px)").matches)dt.open=true;
 var links=[].slice.call(anchor.querySelectorAll("a[href^='#']"));
 function cur(){var best=null,y=window.innerHeight*0.35;krs.forEach(function(k){var r=k.getBoundingClientRect();if(r.top<=y&&r.bottom>y)best=k.id});links.forEach(function(a){a.classList.toggle("cur",!!best&&a.getAttribute("href")==="#"+best)});var r=dt.getBoundingClientRect();tb.hidden=r.bottom>0}
 var tb=document.createElement("button");tb.type="button";tb.className="ka-top";tb.hidden=true;tb.textContent="↑ もくじへ";tb.addEventListener("click",function(){dt.open=true;dt.scrollIntoView({behavior:"smooth",block:"start"})});document.body.appendChild(tb);
 window.addEventListener("scroll",cur,{passive:true});cur()}
}catch(e){}})();
