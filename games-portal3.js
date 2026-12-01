/* games-portal3.js — ゲーム展示室 第3段階：実績帳・お気に入り・ゲーム診断。記録は この ブラウザだけ(bm-gp-favg / bm-gp-plays + 既存の 来館スタンプ) */
(function(){try{
function ls(k){try{return localStorage.getItem(k)}catch(e){return null}}
function ss(k,v){try{localStorage.setItem(k,v)}catch(e){}}
function $(s,r){return (r||document).querySelector(s)}
var arts=[].slice.call(document.querySelectorAll("article.sheet")).filter(function(a){return a.querySelector("h3[id]")&&a.querySelector(".tags")});
var anchor=$(".gp-series")||$(".gp");if(!anchor||!arts.length)return;
function nm(a){var c=a.querySelector("h3").cloneNode(true);[].forEach.call(c.querySelectorAll("rt,rp"),function(x){x.remove()});return c.textContent.replace(/\s+/g," ").trim()}
var G=arts.map(function(a,i){var tg=[].map.call(a.querySelectorAll(".tags .tag"),function(t){return t.textContent.replace(/\s+/g," ").trim()});var go=a.querySelector("a.go[href]");var href=go?go.getAttribute("href"):"";var m=/bon-creations\.github\.io\/([^\/]+)\//.exec(href);
 var st=tg.join(" ");return {a:a,i:i,id:a.querySelector("h3").id,name:nm(a),tg:tg,href:href,stamp:m?"p-"+m[1]:null,play:!!go&&!/制作中/.test(st),short:/すぐ遊べる/.test(st),long:/じっくり/.test(st),sp:/スマホ/.test(st),pc:/PC/.test(st),intro:(a.querySelector("p")||{}).textContent||""}});
var FK="bm-gp-favg",fav=[];try{fav=JSON.parse(ls(FK))||[]}catch(e){}
G.forEach(function(g){var b=document.createElement("button");b.type="button";b.className="gp-fv gp-fvg";b.setAttribute("aria-label",g.name+"を おきにいりに する");a2(g,b);g.fb=b;g.a.style.position="relative";g.a.appendChild(b);
 b.addEventListener("click",function(){var i=fav.indexOf(g.id);if(i>=0)fav.splice(i,1);else fav.push(g.id);ss(FK,JSON.stringify(fav));paint();draw()})});
function a2(g,b){b.textContent=fav.indexOf(g.id)>=0?"♥":"♡"}
function paint(){G.forEach(function(g){a2(g,g.fb);g.fb.setAttribute("aria-pressed",fav.indexOf(g.id)>=0?"true":"false")})}
paint();
/* 実績帳 */
var box=document.createElement("section");box.className="gp-rec gp-ach";var det=document.createElement("details");det.innerHTML='<summary>ゲーム実績帳</summary><div id="gp-ach"></div>';box.appendChild(det);anchor.parentNode.insertBefore(box,anchor.nextSibling);
function fmt(t){var d=new Date(t);return (d.getMonth()+1)+"/"+d.getDate()}
function draw(){var st={};try{st=window.bmStamp?bmStamp.all():{}}catch(e){}
 var pl=G.filter(function(g){return g.stamp&&st[g.stamp]}).sort(function(a,b){return st[b.stamp]-st[a.stamp]});
 var mp={};try{mp=JSON.parse(ls("bm-gp-plays"))||{}}catch(e){}var mk=Object.keys(mp).length;
 var playable=G.filter(function(g){return g.play&&g.stamp}).length;
 var fv=G.filter(function(g){return fav.indexOf(g.id)>=0});
 var ach=[["はじめてのゲーム","ゲームを はじめて あそんだ",pl.length>=1],["ゲーム探検家","3つ いじょうの ゲームを あそんだ",pl.length>=3],["ミニゲームマスター","3しゅるい いじょうの ミニゲームを あそんだ",mk>=3]];
 var h='<p class="gp-note">「あそぶ」ボタンを おした ことを、この ブラウザの 中だけに きろくして いるよ。クリアの きろくは、まだ とっていないぞ。</p>'
 +'<div class="gp-rc"><b>あそんだ ゲーム '+pl.length+' / '+playable+'</b><div class="gp-rl">'+(pl.length?pl.map(function(g){return '<a href="#'+g.id+'">'+g.name+'('+fmt(st[g.stamp])+')</a>'}).join(""):'<small>まだ ないよ</small>')+'</div></div>'
 +'<div class="gp-rc"><b>さいきん あそんだ</b><div class="gp-rl">'+(pl.length?'<a href="#'+pl[0].id+'">'+pl[0].name+'</a>':'<small>まだ ないよ</small>')+'</div></div>'
 +'<div class="gp-rc"><b>おきにいりの ゲーム '+fv.length+'</b><div class="gp-rl">'+(fv.length?fv.map(function(g){return '<a href="#'+g.id+'">'+g.name+'</a>'}).join(""):'<small>♡を おすと ここに あつまるよ</small>')+'</div></div>'
 +'<div class="gp-rc"><b>じっせき</b><div class="gp-rl">'+ach.map(function(x){return '<span class="gp-ac'+(x[2]?' on':'')+'" title="'+x[1]+'">'+(x[2]?'★ ':'☆ ')+x[0]+'<small>'+x[1]+'</small></span>'}).join("")+'</div></div>';
 document.getElementById("gp-ach").innerHTML=h}
draw();document.addEventListener("click",function(e){if(e.target.closest&&e.target.closest("a[href]")){var a=e.target.closest("a.pc");if(a){var k=a.getAttribute("href"),m={};try{m=JSON.parse(ls("bm-gp-plays"))||{}}catch(x){}m[k]=Date.now();ss("bm-gp-plays",JSON.stringify(m))}setTimeout(draw,150)}},true);
/* ゲーム診断 */
var dg=document.createElement("section");dg.className="gp-rec gp-dg";
var Q=[["どんな ゲームが すき？",[["tm","タイミング・はんしゃしん",/アクション|タイミング|弾幕/],["br","あたまを つかう",/パズル|チェス|シミュレーションRPG|ビンゴ/],["fu","ボンと ふれあう",/育成|恋愛/],["lk","どきどき・うん",/パチンコ|ビンゴ/],["any","なんでも",null]]],
["みじかい？ ながい？",[["short","みじかく あそびたい"],["long","じっくり あそびたい"],["any","どちらでも"]]],
["あたまを つかう ゲームは？",[["yes","すき"],["no","にがて"],["any","どちらでも"]]],
["なんで あそぶ？",[["sp","スマホ"],["pc","PC"],["any","どちらも"]]]];
var ans={};var qh='<details><summary>ゲーム診断</summary><p class="gp-note">4つの しつもんに こたえると、いまの 作品から えらぶよ(ランダムでは ないぞ)。</p>';
Q.forEach(function(q,qi){qh+='<fieldset class="gp-q"><legend>'+q[0]+'</legend>'+q[1].map(function(o){return '<label><input type="radio" name="gpq'+qi+'" value="'+o[0]+'"> '+o[1]+'</label>'}).join("")+'</fieldset>'});
qh+='<button type="button" class="gp-btn" id="gp-go">しんだんする</button><div id="gp-res" role="status"></div></details>';dg.innerHTML=qh;box.parentNode.insertBefore(dg,box.nextSibling);
dg.querySelector("#gp-go").addEventListener("click",function(){var v=Q.map(function(q,qi){var c=dg.querySelector('input[name="gpq'+qi+'"]:checked');return c?c.value:null});var out=document.getElementById("gp-res");
 if(v.some(function(x){return x==null})){out.innerHTML='<p class="gp-note">ぜんぶの しつもんに こたえてね。</p>';return}
 var gre=Q[0][1].filter(function(o){return o[0]===v[0]})[0][2],brain=Q[0][1][1][2];
 var sc=G.filter(function(g){return g.play}).map(function(g){var s=0,why=[];var gs=g.tg.join(" ");
  if(gre&&gre.test(gs)){s+=3;why.push("すきな タイプに あう")}
  if(v[1]==="short"&&g.short){s+=2;why.push("みじかく あそべる")}if(v[1]==="long"&&g.long){s+=2;why.push("じっくり あそべる")}
  if(v[2]==="yes"&&brain.test(gs)){s+=2;why.push("あたまを つかう")}if(v[2]==="no"&&brain.test(gs)){s-=2}
  if(v[3]==="sp"&&g.sp){s+=2;why.push("スマホで あそべる")}if(v[3]==="pc"&&g.pc){s+=2;why.push("PCで あそべる")}
  return {g:g,s:s,why:why}}).sort(function(a,b){return b.s-a.s||a.g.i-b.g.i});
 var top=sc.slice(0,3);out.innerHTML=top.map(function(o,i){return '<div class="gp-rc"><b>'+(i?'つぎの こうほ：':'おすすめ：')+o.g.name+'</b><small>'+(o.why.length?o.why.join("・"):"ぜんぶ あてはまる わけでは ないけれど")+'</small><p style="margin:4px 0;font-size:14px">'+o.g.intro+'</p><div class="gp-rl"><a href="'+o.g.href+'" target="_blank" rel="noopener">あそぶ</a><a href="#'+o.g.id+'">くわしく みる</a></div></div>'}).join("")});
}catch(e){}})();
