/* v1132: ギャラリー(プロフィール)・こうしん(リリースノート)・FAQ(ヘルプ)・ずかん(発見率)・ごよみ(カレンダー) */
(function(){try{
var f=location.pathname.split("/").pop()||"index.html";
function box(h){var d=document.createElement("section");d.className="r3-box";d.innerHTML=h;return d}
function LS(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){}return null}
if(f==="gallery.html"){
 var n=document.querySelectorAll("main img[loading=lazy]:not(.nbon)").length;
 var d=box('<div class="r3-prof"><img src="icon_round_sakusha.png" alt="" width="68" height="68"><div><h2>bon__creations</h2><p>ボンちゃんの 写真と デザイン</p></div></div><div class="r3-st"><div><b>'+n+'</b><span>てん</span></div><div><b>写真</b><span>花・景色</span></div><div><b>デザイン</b><span>イラスト</span></div></div><a class="r3-btn" href="https://www.instagram.com/bon__creations/" target="_blank" rel="noopener noreferrer">Instagramを フォロー</a>');
 var s=document.querySelector('section[aria-labelledby="g0"]');if(s)s.parentNode.insertBefore(d,s)
}
if(f==="koushin.html"){
 var lis=[];
 [].forEach.call(lis,function(b){if(!/^v\d+$/.test(b.textContent.trim())||b.nextSibling&&b.nextSibling.className==="r3-tag")return;var li=b.closest("li"),t=li?li.textContent:b.parentNode.textContent,k=/なおした|直した|直して|ふぐあい|不具合/.test(t)?["修正","r3-fix"]:/足した|足したぞ|追加|新しい|新作/.test(t)?["新機能","r3-new"]:["改善","r3-imp"];
  var s=document.createElement("span");s.className="r3-tag "+k[1];s.textContent=k[0];b.parentNode.insertBefore(s,b.nextSibling)});
 var v=(document.querySelector("li > b")||{}).textContent;var mv=document.querySelector('.kr summary small');
 var first=[].filter.call(document.querySelectorAll("li b"),function(b){return /^v\d+$/.test(b.textContent.trim())})[0];var ver=first?first.textContent:"";
 var d=box('<div class="r3-rel"><b>最新バージョン '+ver+'</b><small>各こうしんの ラベルで、新機能や 修正が わかるぞ</small></div>');
 var h=document.querySelector(".ktoc");if(h)h.parentNode.insertBefore(d,h)
}
if(f==="hajimete.html"){
 var P=document.getElementById("hubp-faq");if(P){var q=[].slice.call(P.querySelectorAll("details.fq"));
  var inp=document.createElement("input");inp.type="search";inp.className="r3-s";inp.placeholder="質問を さがす (例: 料金・スタンプ)";inp.setAttribute("aria-label","FAQを検索");
  var m=document.createElement("p");m.className="small";m.setAttribute("role","status");
  inp.addEventListener("input",function(){var v=inp.value.trim().toLowerCase(),c=0;q.forEach(function(x){var h=!v||x.textContent.toLowerCase().indexOf(v)>=0;x.style.display=h?"":"none";if(h)c++});m.textContent=v?(c?c+"件 見つかったぞ":"見つからないぞ。ことばを かえて みてくれ。"):""});
  q[0].parentNode.insertBefore(m,q[0]);q[0].parentNode.insertBefore(inp,m);
  q.forEach(function(x,i){var a=x.querySelector(".ans");if(!a)return;var h=document.createElement("div");h.className="r3-h";h.innerHTML='<span>この回答は 役に立った？</span><button type="button">👍 はい</button><button type="button">👎 いいえ</button>';
   h.addEventListener("click",function(e){if(e.target.tagName!=="BUTTON")return;h.innerHTML=e.target.textContent.indexOf("はい")>=0?'<img class="r3-st" src="st_niko1.webp" alt="" width="64" height="64"><span>ありがとう！ よかったぞ。</span>':'<img class="r3-st" src="st_hyoe1.webp" alt="" width="64" height="64"><span>ごめんな。まだ わからない ときは、X や Instagram の DM で きいてくれ。</span>'});a.appendChild(h)})}
}
if(f==="zukan.html"){
 var ids=[].map.call(document.querySelectorAll(".znav a"),function(a){return a.getAttribute("href").slice(1)}),seen={};try{seen=JSON.parse(LS("bm-zvis")||"{}")||{}}catch(e){}
 var SK={oko:"oko",niko:"niko",hyoe:"hyoe",mogu:"mogu",nemu:"nemu",tere:"tere",rain:"niji"};Object.keys(SK).forEach(function(k){var z=document.querySelector("#"+k+" .zdesc");if(!z||z.nextElementSibling&&z.nextElementSibling.className==="r3-stg")return;var g=document.createElement("div");g.className="r3-stg";for(var i=1;i<=4;i++){var m=document.createElement("img");m.src="st_"+SK[k]+i+".webp";m.alt="";m.loading="lazy";m.width=360;m.height=360;g.appendChild(m)}if(k==="rain"){["ni_1_1","ni_2_1","ni_6_1","ni_6_4"].forEach(function(n){var m2=document.createElement("img");m2.src=n+".webp";m2.alt="";m2.loading="lazy";m2.width=360;m2.height=360;g.appendChild(m2)})}z.parentNode.insertBefore(g,z.nextSibling)});
 var d=box('<b>ずかん 発見率</b> <span id="r3zn"></span><div class="r3-bar"><i id="r3zb"></i></div><p class="small" style="margin:6px 0 0">ボンの ページを 見ると 発見に なるぞ(この端末だけの きろく)。</p>');
 function upd(){var c=ids.filter(function(i){return seen[i]}).length;document.getElementById("r3zn").textContent=c+" / "+ids.length+" 人";document.getElementById("r3zb").style.width=(ids.length?c/ids.length*100:0)+"%"}
 var z=document.querySelector(".znav");if(z)z.parentNode.insertBefore(d,z);upd();
 if("IntersectionObserver" in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting&&!seen[e.target.id]){seen[e.target.id]=1;LS("bm-zvis",JSON.stringify(seen));upd()}})},{threshold:.4});ids.forEach(function(i){var e=document.getElementById(i);if(e)io.observe(e)})}
}
if(f==="events.html"&&window.bmEvents){
 var E=window.bmEvents.list,now=new Date(),y=now.getFullYear(),mo=now.getMonth(),first=new Date(y,mo,1).getDay(),dim=new Date(y,mo+1,0).getDate(),ev={};
 E.forEach(function(e){for(var m=e[0];m<=e[1];m++){var mm=Math.floor(m/100),dd=m%100;if(mm===mo+1&&dd>=1&&dd<=dim)ev[dd]=e[2]}});
 var h='<b>'+(mo+1)+'月の カレンダー</b><table class="r3-cal"><tr>'+"日月火水木金土".split("").map(function(x){return"<th>"+x+"</th>"}).join("")+"</tr><tr>",c=0;
 for(var i=0;i<first;i++){h+="<td></td>";c++}
 for(var dd=1;dd<=dim;dd++){if(c%7===0&&dd>1)h+="</tr><tr>";h+='<td class="'+(ev[dd]?"ev ":"")+(dd===now.getDate()?"today":"")+'">'+dd+(ev[dd]?"<small>"+ev[dd]+"</small>":"")+"</td>";c++}
 h+="</tr></table>";var d=box(h),l=document.getElementById("evL");if(l){var s=l.closest("section");s.parentNode.insertBefore(d,s)}
}
}catch(e){}})();
