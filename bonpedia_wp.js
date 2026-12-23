/* bonpedia_wp.js — Bonpedia を Wikipedia に もっと 近づける(本文の 設定は 変えない)
   ・記事の見た目: 出典の ひとこと / タブ(記事・ノート・履歴) / 脚注の [1] ふう / 出典リスト
   ・ページの仕組み: ホバーで プレビュー
   ・トップページ(メインページふう): 紹介 / 今日の記事 / 今日は何の日 / 分野から探す / 最近の更新 */
(function(){try{
var tries=0;
function init(){
var mn=document.querySelector(".bpw-main");
if(!mn){if(++tries<40)setTimeout(init,100);return}
if(document.querySelector(".wp-tabs"))return;
function esc(t){return String(t).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}
function txt(el){return (el.textContent||"").replace(/\s+/g," ").trim()}
function openFor(el){for(var p=el&&el.parentElement;p;p=p.parentElement){if(p.tagName==="DETAILS")p.open=true}}
var head=mn.querySelector("header#top");

/* ---- 記事の見た目 1: 出典の ひとこと と タブ ---- */
var tabs=document.createElement("div");tabs.className="wp-tabs";
tabs.innerHTML='<div class="wp-tl" role="tablist" aria-label="ページの 種類"><span class="on" role="tab" aria-selected="true">記事</span><a role="tab" href="letter.html" title="気づいたことを 書いて おくる">ノート</a></div>'+
 '<div class="wp-tr"><span class="on">読む</span><a href="letter.html">修正案</a><a href="koushin.html">履歴</a></div>';
var tag=document.createElement("p");tag.className="wp-from";tag.textContent="ボン界の百科事典『Bonpedia(ボンペディア)』より";
if(head){head.appendChild(tabs);head.appendChild(tag)}else{mn.insertBefore(tag,mn.firstChild);mn.insertBefore(tabs,mn.firstChild)}

/* ---- 数を かぞえる ---- */
var arts=[].slice.call(mn.querySelectorAll("details.wd")).filter(function(d){return !d.classList.contains("gl-item")&&d.querySelector(":scope>summary h3")});
var glN=mn.querySelectorAll("details.gl-item").length;
var h2s=[].slice.call(mn.querySelectorAll("h2[id]")).filter(function(h){return h.querySelector(".t")});

/* ---- メインページふう ---- */
var mp=document.createElement("section");mp.className="wp-main";mp.setAttribute("aria-label","メインページ");
var intro='<p class="wp-lead"><b>Bonpedia(ボンペディア)</b>は、ボン界の暮らし・ボンたち・町・できごとを まとめた、読む 百科事典である。現在、<b>'+arts.length+'</b>件の記事と、<b>'+glN+'</b>件の用語が 収められている。</p>';
/* 今日の記事: 日づけで きまる */
var now=new Date(),dayN=Math.floor((new Date(now.getFullYear(),now.getMonth(),now.getDate())-new Date(2026,0,1))/86400000);
var cand=arts.filter(function(d){var p=d.querySelector(".wd-body p");return p&&txt(p).length>=30&&d.querySelector(":scope>summary h3").textContent.trim()});
var fa="";
if(cand.length){var d=cand[((dayN%cand.length)+cand.length)%cand.length];
 if(!d.id)d.id="wp-art"+arts.indexOf(d);
 var ps=[].slice.call(d.querySelectorAll(".wd-body p")),sn="";for(var i=0;i<ps.length&&sn.length<60;i++){var t=txt(ps[i]);if(t.length>=20)sn+=(sn?" ":"")+t}
 if(sn.length>130)sn=sn.slice(0,130)+"…";
 fa='<div class="wp-box wp-fa"><h3>今日の記事</h3><p><b><a href="#'+d.id+'">'+esc(txt(d.querySelector(":scope>summary h3")))+'</a></b></p><p>'+esc(sn)+' <a href="#'+d.id+'">(続きを読む)</a></p></div>'}
/* 今日は何の日: 誕生日 */
var BD=[["おこボン",10,29],["にこボン",10,29],["もぐボン",10,29],["ねむボン",10,29],["てれボン",10,29],["ひょえボン",3,10],["にじボン",9,15],["みのボン",3,1]];
var today=[],next=null,nd=999;
BD.forEach(function(b){if(b[1]===now.getMonth()+1&&b[2]===now.getDate())today.push(b);
 var t0=new Date(now.getFullYear(),now.getMonth(),now.getDate()),tt=new Date(now.getFullYear(),b[1]-1,b[2]);if(tt<t0)tt=new Date(now.getFullYear()+1,b[1]-1,b[2]);
 var df=Math.round((tt-t0)/86400000);if(df>0&&df<nd){nd=df;next=[b,df]}else if(df>0&&df===nd&&next)next.push(b)});
var wh='<div class="wp-box wp-dy"><h3>今日は何の日</h3>';
if(today.length)wh+='<p>'+(now.getMonth()+1)+'月'+now.getDate()+'日は、'+today.map(function(b){return b[0]}).join("・")+'の たんじょうびである。</p>';
else if(next){var ns=[next[0]];for(var k=2;k<next.length;k++)ns.push(next[k]);
 wh+='<p>つぎの たんじょうびは '+ns[0][1]+'月'+ns[0][2]+'日(あと'+next[1]+'日)の '+(ns.length>1?'おこ・にこ・もぐ・ねむ・てれの5人':ns[0][0])+'。</p>'}
wh+='<p class="wp-sm"><a href="https://bon-creations.github.io/bonpedia/">Bonpedia</a>に 7人の 誕生日が 載っている。</p></div>';
/* 分野から探す */
var cat='<div class="wp-box wp-ct"><h3>分野から探す</h3><p>'+h2s.map(function(h){return '<a href="#'+h.id+'">'+esc(txt(h.querySelector(".t")))+'</a>'}).join(" ・ ")+'</p></div>';
/* 最近の更新(koushin から) */
var rc='<div class="wp-box wp-rc"><h3>最近の更新</h3><p class="wp-rcb">…</p><p class="wp-sm"><a href="koushin.html">すべての 履歴を 見る</a></p></div>';
mp.innerHTML=intro+'<div class="wp-grid">'+fa+wh+cat+rc+'</div>';
if(head&&head.parentNode)head.parentNode.insertBefore(mp,head.nextSibling);else mn.insertBefore(mp,mn.firstChild);
if(window.fetch){fetch("koushin.html").then(function(r){return r.text()}).then(function(h){
 var doc=new DOMParser().parseFromString(h,"text/html"),lis=doc.querySelectorAll("ul.sub li"),out=[],n=0;
 for(var i=0;i<lis.length&&n<3;i++){var t=txt(lis[i]);if(/Bonpedia|ボンペディア|ボン界|世界観/.test(t)){out.push(t.length>70?t.slice(0,70)+"…":t);n++}}
 if(!out.length&&lis.length)out.push(txt(lis[0]).slice(0,70)+"…");
 var b=mp.querySelector(".wp-rcb");b.innerHTML=out.length?"<ul>"+out.map(function(t){return "<li>"+esc(t)+"</li>"}).join("")+"</ul>":"更新の 履歴は 更新ページで 見られる。"
 }).catch(function(){var b=mp.querySelector(".wp-rcb");if(b)b.textContent="更新の 履歴は 更新ページで 見られる。"})}
mp.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest("a[href^='#']");if(!a)return;var t=document.getElementById(a.getAttribute("href").slice(1));if(t){openFor(t);if(t.tagName==="DETAILS")t.open=true}});

/* ---- 個別ページへの 入り口(bp_map.js) ---- */
var BM=window.BP_MAP;
if(BM){
 function solo(host,url,label){if(!host||host.querySelector(".wp-solo"))return;var a=document.createElement("a");a.className="wp-solo";a.href=url;a.textContent=label||"単独ページ";a.title="この項目だけを ひとつの ページで ひらく";a.addEventListener("click",function(e){e.stopPropagation()});host.appendChild(a)}
 Object.keys(BM).forEach(function(k){if(k.indexOf("term:")===0)return;var el=document.getElementById(k);if(!el)return;
  var host=el.tagName==="H2"?(el.querySelector(".t")?el:el):(el.tagName==="H3"?el:(el.querySelector("summary h3")||el.querySelector("h3")||el.querySelector("summary")));if(host)solo(host,BM[k])});
 [].forEach.call(mn.querySelectorAll("details.gl-item>summary"),function(sm){var b=sm.querySelector("b");if(!b)return;var u=BM["term:"+b.textContent.trim()];if(u)solo(sm,u,"単独ページ")})}

/* ---- 記事の見た目 2: 脚注ふう [小説第12話] ---- */
var srcs=[],seen={};
[].forEach.call(mn.querySelectorAll(".wd-body a[href^='novel']"),function(a){
 var pv=a.previousSibling,nx=a.nextSibling;
 if(pv&&pv.nodeType===3&&/[(（]$/.test(pv.nodeValue)&&nx&&nx.nodeType===3&&/^[)）]/.test(nx.nodeValue)){
  pv.nodeValue=pv.nodeValue.replace(/[(（]$/,"");nx.nodeValue=nx.nodeValue.replace(/^[)）]/,"");
  var s=document.createElement("sup");s.className="wp-fn";a.parentNode.insertBefore(s,a);s.appendChild(document.createTextNode("["));s.appendChild(a);s.appendChild(document.createTextNode("]"));
  var key=a.getAttribute("href");if(!seen[key]){seen[key]=1;srcs.push([key,txt(a)])}}});
/* ---- ページの 下: 出典 ---- */
var foot=mn.querySelector(".bpw-foot");
if(srcs.length&&foot){var ref=document.createElement("div");ref.className="wp-refs";
 srcs.sort(function(a,b){var x=parseInt((a[0].match(/\d+/)||[0])[0],10),y=parseInt((b[0].match(/\d+/)||[0])[0],10);return x-y});
 ref.innerHTML='<b>出典・参考にした 小説</b><ol>'+srcs.map(function(s){return '<li><a href="'+esc(s[0])+'">'+esc(s[1])+'</a></li>'}).join("")+'</ol>';
 foot.insertBefore(ref,foot.firstChild)}

/* ---- ページの仕組み: ホバーで プレビュー(パソコン) ---- */
if(window.matchMedia&&matchMedia("(hover:hover)").matches){
 var card=document.createElement("div");card.className="wp-pv";card.setAttribute("role","tooltip");card.hidden=true;document.body.appendChild(card);
 var tm=0;
 function hide(){clearTimeout(tm);card.hidden=true}
 mn.addEventListener("mouseover",function(e){var a=e.target.closest&&e.target.closest("a[href^='#']");
  if(!a||a.closest(".toc-back,.wp-tabs,#toc,.wp-main .wp-ct"))return;var id=a.getAttribute("href").slice(1);if(!id||id==="top"||id==="toc")return;
  var t=document.getElementById(id);if(!t)return;var box=t.closest("details")||t.closest("section")||t;
  var h=(box.querySelector("summary h3")||(t.tagName==="DETAILS"?t.querySelector("summary"):null)||t.querySelector(".t")||t);var title=txt(h);
  var p=box.querySelector(".wd-body p")||box.querySelector("p");var sn=p?txt(p):"";if(sn.length>110)sn=sn.slice(0,110)+"…";
  clearTimeout(tm);tm=setTimeout(function(){card.innerHTML="<b>"+esc(title)+"</b>"+(sn?"<p>"+esc(sn)+"</p>":"");
   var r=a.getBoundingClientRect(),w=300;card.hidden=false;card.style.width=w+"px";
   var left=Math.min(Math.max(8,r.left),innerWidth-w-8),top=r.bottom+8;if(top+card.offsetHeight>innerHeight-8)top=Math.max(8,r.top-card.offsetHeight-8);
   card.style.left=left+"px";card.style.top=top+"px"},350)});
 mn.addEventListener("mouseout",function(e){var a=e.target.closest&&e.target.closest("a[href^='#']");if(a)hide()});
 window.addEventListener("scroll",hide,{passive:true})}
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",function(){setTimeout(init,150)});else setTimeout(init,150);
}catch(e){}})();
