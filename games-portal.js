/* games-portal.js — 既存の カード・タグ・フィルターは そのまま。検索・追加の しぼりこみ・ならびかえを 足す */
(function(){try{
var arts=[].slice.call(document.querySelectorAll("article.sheet")).filter(function(a){return a.querySelector("h3")&&a.querySelector(".tags")});
var anchor=document.querySelector(".gfilter");if(!anchor||!arts.length)return;
function nf(s){return (s||"").normalize("NFKC").toLowerCase()}
var D=arts.map(function(a,i){var h=a.querySelector("h3"),tg=a.querySelector(".tags").textContent;
 var nw=h.getAttribute("data-new")||"";
 var tm=/すぐ遊べる/.test(tg)?1:/じっくり/.test(tg)?2:9;
 return {a:a,i:i,key:nf(a.textContent),title:nf(h.textContent),nw:nw,tm:tm,
  f:{short:/すぐ遊べる/.test(tg),save:/セーブあり/.test(tg),sp:/スマホ/.test(tg),pc:/PC/.test(tg),play:!!a.querySelector("a.go[href]")&&!/制作中/.test(tg)}}});
var P=document.createElement("section");P.className="gp";P.setAttribute("aria-label","ゲームを さがす");
P.innerHTML='<input type="search" id="gp-q" placeholder="ゲームを さがす(名前・ジャンル・ことば)" aria-label="ゲームを さがす" autocomplete="off"><details id="gp-d"><summary>くわしく しぼりこむ・ならびかえ</summary><div class="gp-chips" id="gp-c" role="group" aria-label="しぼりこみ"></div><label style="font-size:14px;font-weight:700">ならびかえ：<select id="gp-s"><option value="rec">おすすめ順(いつもの 順)</option><option value="new">新着順</option><option value="title">タイトル順</option><option value="time">プレイ時間順(短い順)</option></select></label></details><div class="gp-bar"><button type="button" class="gp-btn" id="gp-r">条件を 解除</button><span class="gp-n" id="gp-n" aria-live="polite"></span><button type="button" class="gp-btn" id="gp-j" hidden>けっかへ とぶ ↓</button></div>';
anchor.parentNode.insertBefore(P,anchor.nextSibling);
var emp=document.createElement("p");emp.className="gp-empty";emp.hidden=true;emp.textContent="見つからなかったぞ。ことばや 条件を ゆるめて みてくれ。";P.parentNode.insertBefore(emp,P.nextSibling);
var q=P.querySelector("#gp-q"),cw=P.querySelector("#gp-c"),sS=P.querySelector("#gp-s"),nE=P.querySelector("#gp-n");
var CH=[["play","あそべる"],["short","短時間で あそべる"],["save","セーブあり"],["sp","スマホ対応"],["pc","PC対応"]],on={};
CH.forEach(function(c){var b=document.createElement("button");b.type="button";b.className="gp-chip";b.textContent=c[1];b.setAttribute("aria-pressed","false");b.addEventListener("click",function(){on[c[0]]=!on[c[0]];b.setAttribute("aria-pressed",on[c[0]]?"true":"false");apply()});cw.appendChild(b)});
if(window.matchMedia&&matchMedia("(min-width:700px)").matches)P.querySelector("#gp-d").open=true;
function apply(){var terms=nf(q.value).split(/\s+/).filter(Boolean),keys=CH.map(function(c){return c[0]}).filter(function(k){return on[k]}),shown=0;
 D.forEach(function(o){var ok=terms.every(function(t){return o.key.indexOf(t)>=0})&&keys.every(function(k){return o.f[k]});o.a.classList.toggle("gp-hide",!ok);if(ok&&o.a.style.display!=="none")shown++});
 var s=sS.value;D.forEach(function(o){var v="";if(s==="new"){v=o.nw?String(-(+o.nw.replace(/-/g,""))):"0"}else if(s==="title"){v=""}o.a.style.order=""});
 if(s!=="rec"){var by=s==="new"?function(a,b){return (b.nw||"").localeCompare(a.nw||"")||a.i-b.i}:s==="title"?function(a,b){return a.title.localeCompare(b.title,"ja")}:function(a,b){return a.tm-b.tm||a.i-b.i};
  var groups={};D.forEach(function(o){var p=o.a.parentNode;(groups[D.indexOf(o)]=null);o.p=p});
  var ps=[];D.forEach(function(o){if(ps.indexOf(o.p)<0)ps.push(o.p)});
  ps.forEach(function(p){D.filter(function(o){return o.p===p}).sort(by).forEach(function(o,k){o.a.style.order=String(k)})})}
 var act=!!(terms.length||keys.length||s!=="rec");nE.textContent=(terms.length||keys.length)?(shown+"作品 見つかった"):"";
 jb.hidden=!(terms.length||keys.length);emp.hidden=!((terms.length||keys.length)&&!D.some(function(o){return !o.a.classList.contains("gp-hide")&&o.a.style.display!=="none"}))}
var jb=P.querySelector("#gp-j");jb.addEventListener("click",function(){var f=D.filter(function(o){return !o.a.classList.contains("gp-hide")&&o.a.style.display!=="none"}).sort(function(a,b){return (a.a.style.order||0)-(b.a.style.order||0)})[0];if(f)f.a.scrollIntoView({behavior:"smooth",block:"start"})});
function reset(){q.value="";sS.value="rec";on={};[].forEach.call(cw.children,function(b){b.setAttribute("aria-pressed","false")});apply()}
q.addEventListener("input",apply);sS.addEventListener("change",apply);P.querySelector("#gp-r").addEventListener("click",reset);
document.addEventListener("click",function(e){if(e.target.closest&&e.target.closest(".gfilter [data-f]"))setTimeout(apply,30)});
}catch(e){}})();
