/* games-portal2.js — ゲーム展示室 第2段階：おすすめ・ゲームじょうほう・シリーズ ナビ・ミニゲーム広場。既存の 文は 変えない */
(function(){try{
function $(s,r){return (r||document).querySelector(s)}
function ls(k){try{return localStorage.getItem(k)}catch(e){return null}}
function ss(k,v){try{localStorage.setItem(k,v)}catch(e){}}
var arts=[].slice.call(document.querySelectorAll("article.sheet")).filter(function(a){return a.querySelector("h3[id]")&&a.querySelector(".tags")});
var gp=$(".gp");if(!gp||!arts.length)return;
/* 1) ゲームじょうほう(タグから 整理。ないものは 出さない) */
var ST=/^(公開中|制作中|試作版|体験版|更新中|開発完了)$/,DV=/^(スマホ・PC|ブラウザ|スマホ優先|アプリ\(PWA\))$/,CA=/^(18歳以上|二次創作|番外編|続編)$/;
var info=arts.map(function(a){var tg=[].map.call(a.querySelectorAll(".tags .tag"),function(t){return t.textContent.replace(/\s+/g," ").trim()}).filter(Boolean);
 var o={a:a,tg:tg,h:a.querySelector("h3"),st:[],dv:[],tm:"",sv:false,ca:[],gn:[]};
 tg.forEach(function(t){if(ST.test(t))o.st.push(t);else if(DV.test(t))o.dv.push(t);else if(/^(すぐ|じっくり)/.test(t))o.tm=t;else if(t==="セーブあり")o.sv=true;else if(CA.test(t))o.ca.push(t);else if(/^(作者一推し|最終更新|アプリ化)/.test(t)){}else o.gn.push(t)});
 var rows=[["状態",o.st.join("・")],["ジャンル",o.gn.join("・")],["対応",o.dv.join("・")],["プレイ時間",o.tm],["セーブ",o.sv?"あり":""],["ちゅうい",o.ca.join("・")]].filter(function(r){return r[1]});
 if(rows.length){var dl=document.createElement("dl");dl.className="gp-info";rows.forEach(function(r){var d1=document.createElement("dt"),d2=document.createElement("dd");d1.textContent=r[0];d2.textContent=r[1];dl.appendChild(d1);dl.appendChild(d2)});
  var tgs=a.querySelector(".tags");tgs.parentNode.insertBefore(dl,tgs);
  if(a.querySelector("details.memo")){var n=document.createElement("p");n.className="gp-infon";n.textContent="ルール・そうさ・目的は「あそびかた メモ」に あるよ。";dl.parentNode.insertBefore(n,tgs)}}
 return o});
/* 2) おすすめ(いまの 作品じょうほうから 自動。人気ランキングでは ない) */
function play(o){return !!o.a.querySelector("a.go[href]")&&o.st.indexOf("制作中")<0}
var R=[["すぐ あそびたい 人むけ","10分ぐらいで あそべる",function(o){return /すぐ/.test(o.tm)&&play(o)}],
["じっくり あそびたい 人むけ","30分〜 あそべる",function(o){return /じっくり/.test(o.tm)&&play(o)}],
["頭を つかいたい 人むけ","ジャンルが パズル・チェス・シミュレーションRPG",function(o){return o.gn.some(function(g){return /パズル|チェス|シミュレーションRPG/.test(g)})&&play(o)}],
["かわいい ゲームが すきな 人むけ","ジャンルが 育成・恋愛(ボンと ふれあう あそび)",function(o){return o.gn.some(function(g){return /育成|恋愛/.test(g)})&&play(o)}],
["スマホで あそびたい 人むけ","スマホで あそべる",function(o){return o.dv.some(function(d){return /スマホ/.test(d)})&&play(o)}],
["はじめての 人に おすすめ","ボンたちの ゲームで、10分ぐらい・スマホでもPCでも あそべる",function(o){var s=o.a.closest("section");return s&&s.getAttribute("aria-labelledby")==="s1"&&/すぐ/.test(o.tm)&&o.dv.indexOf("スマホ・PC")>=0&&play(o)}]];
var rec=document.createElement("section");rec.className="gp-rec";rec.setAttribute("aria-label","おすすめゲーム");
var h='<details open><summary>おすすめゲーム</summary><p class="gp-note">いまの 作品じょうほうから 自動で えらんでいるよ。人気ランキングでは ないぞ。</p>';
R.forEach(function(r){var m=info.filter(r[2]);if(!m.length)return;h+='<div class="gp-rc"><b>'+r[0]+'</b><small>'+r[1]+'</small><div class="gp-rl">'+m.map(function(o){return '<a href="#'+o.h.id+'">'+o.h.textContent.replace(/\s+/g," ").trim()+'</a>'}).join("")+'</div></div>'});
rec.innerHTML=h+"</details>";gp.parentNode.insertBefore(rec,gp.nextSibling);
if(window.matchMedia&&!matchMedia("(min-width:700px)").matches)rec.querySelector("details").open=false;
/* 3) シリーズ ナビ */
var sn=document.createElement("nav");sn.className="gp-series";sn.setAttribute("aria-label","シリーズべつ");
sn.innerHTML='<a href="#s1"><b>ボンたちの ゲーム</b><small>BON CREATIONSの オリジナル作品</small></a><a href="#s2"><b>メガリスシリーズ</b><small>サガ フロンティア2の 二次創作</small></a><a href="#sp"><b>ミニゲーム広場</b><small>すぐ あそべる 小さな あそび</small></a>';
rec.parentNode.insertBefore(sn,rec.nextSibling);
/* 4) ミニゲーム広場：分類・お気に入り・最近 あそんだ */
var grid=$(".playgrid");if(!grid)return;
var lis=[].slice.call(grid.children).filter(function(l){return l.querySelector("a.pc")});
function cat(h){if(/talk\.html\?play=(nazonazo|shiritori|kazuate|umigame|renso)/.test(h))return "ことば・クイズ";if(/play=(janken|acchi)/.test(h))return "しょうぶ";if(/play=omikuji|shindan/.test(h))return "うらない・しんだん";if(/mine\.html|wallpaper/.test(h))return "あつめる";if(/oheya|punicare|letter|sleep|job/.test(h))return "ボンと すごす";return "そのほか"}
var CN=["すべて","おきにいり","ことば・クイズ","しょうぶ","うらない・しんだん","あつめる","ボンと すごす","そのほか"];
var FK="bm-gp-fav",RK="bm-gp-recent",fav=[],rc=[];try{fav=JSON.parse(ls(FK))||[]}catch(e){}try{rc=JSON.parse(ls(RK))||[]}catch(e){}
function key(l){return l.querySelector("a.pc").getAttribute("href")}
function ttl(l){return l.querySelector("strong").textContent}
lis.forEach(function(l){l.dataset.gc=cat(key(l));l.style.position="relative";var b=document.createElement("button");b.type="button";b.className="gp-fv";b.setAttribute("aria-label",ttl(l)+"を おきにいりに する");b.textContent="♡";
 b.addEventListener("click",function(e){e.preventDefault();e.stopPropagation();var k=key(l),i=fav.indexOf(k);if(i>=0)fav.splice(i,1);else fav.push(k);ss(FK,JSON.stringify(fav));mark();filt()});l.appendChild(b);
 l.querySelector("a.pc").addEventListener("click",function(){var k=key(l);rc=rc.filter(function(x){return x!==k});rc.unshift(k);rc=rc.slice(0,3);ss(RK,JSON.stringify(rc))})});
function mark(){lis.forEach(function(l){var on=fav.indexOf(key(l))>=0,b=l.querySelector(".gp-fv");b.textContent=on?"♥":"♡";b.setAttribute("aria-pressed",on?"true":"false")})}
var bar=document.createElement("div");bar.className="gp-chips";bar.setAttribute("role","group");bar.setAttribute("aria-label","ミニゲームの 分類");var cur="すべて";
CN.forEach(function(c){var b=document.createElement("button");b.type="button";b.className="gp-chip";b.textContent=c;b.setAttribute("aria-pressed",c===cur?"true":"false");b.addEventListener("click",function(){cur=c;[].forEach.call(bar.children,function(x){x.setAttribute("aria-pressed",x===b?"true":"false")});filt()});bar.appendChild(b)});
var rcBox=document.createElement("p");rcBox.className="gp-note";var em=document.createElement("p");em.className="gp-note";em.hidden=true;em.textContent="まだ おきにいりは ないよ。♡を おすと ここに あつまるぞ。";
grid.parentNode.insertBefore(bar,grid);grid.parentNode.insertBefore(rcBox,bar);grid.parentNode.insertBefore(em,grid);
function filt(){var n=0;lis.forEach(function(l){var ok=cur==="すべて"||(cur==="おきにいり"?fav.indexOf(key(l))>=0:l.dataset.gc===cur);l.style.display=ok?"":"none";if(ok)n++});em.hidden=!(cur==="おきにいり"&&!n);
 var t=rc.map(function(k){var l=lis.filter(function(x){return key(x)===k})[0];return l?ttl(l):null}).filter(Boolean);rcBox.textContent=t.length?"さいきん あそんだ："+t.join(" ・ "):""}
mark();filt();
}catch(e){}})();
