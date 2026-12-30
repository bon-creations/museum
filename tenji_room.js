/* 小説の展示室: 既定は展示室。「ふつうの一覧」にもどせる(この端末に保存) */
(function(){
var K="bm-novelview",H=document.documentElement,view="real";
try{var v=localStorage.getItem(K);if(v==="list"||v==="tenji"||v==="real")view=v}catch(e){}
var MAP={"novel_sakusha0.html": "stk_sakusha.webp", "novel_sakusha1.html": "th_novel_sakusha1_cover.webp", "novel_sakusha2.html": "th_novel_sakusha2_cover.webp", "novel_sakusha3.html": "stk_sakusha.webp", "novel_sakusha4.html": "stk_sakusha.webp", "novel_sakusha5.html": "stk_sakusha.webp", "novel_sakusha6.html": "stk_sakusha.webp", "novel_sakusha7.html": "stk_sakusha.webp", "novel5.html": "th_novel5_ofuro.webp", "novel6.html": "th_novel6_gyutto.webp", "novel9.html": "th_novel9_hashira.webp", "novel_zosui.html": "th_novel_zosui.webp", "novel7.html": "th_novel7_ohiza.webp", "novel2.html": "th_novel2_akameshi.webp", "novel4.html": "th_novel4_nigiri.webp", "novel_pi_yo.html": "stk_hyoe.webp", "novel11.html": "th_novel11_locker.webp", "novel12.html": "th_novel12_gohan.webp", "novel14.html": "th_novel14_zabuton.webp", "novel15.html": "th_novel15_cover.webp", "novel16.html": "th_novel16_cover.webp", "novel18.html": "th_novel18_cover.webp", "novel20.html": "th_novel20.webp", "novel21.html": "th_novel21.webp", "novel_niji.html": "stk_niji.webp", "novel_fukukanri.html": "stk_niji.webp", "novel_iitai.html": "th_novel_iitai.webp", "novel_song3.html": "charasong_hyoe.webp", "novel_song1.html": "stk_niko.webp", "novel_song2.html": "stk_niko.webp", "novel_song4.html": "stk_niko.webp", "novel_song5.html": "stk_niko.webp", "novel_song6.html": "stk_niko.webp", "novel_song7.html": "stk_niko.webp", "novel_song8.html": "stk_niko.webp", "novel_song9.html": "stk_niko.webp", "novel_farm.html": "stk_mogu.webp", "novel_onigiri.html": "stk_mogu.webp", "novel_nyanko.html": "th_novel_nyanko.webp", "novel_nechigai.html": "stk_nemu.webp", "novel_moshimo1.html": "th_novel_moshimo1.webp", "novel_moshimo8.html": ["bot_hyoe_s.jpg", "bot_oko_s.jpg", "bot_niko_s.jpg", "bot_mogu_s.jpg", "bot_nemu_s.jpg", "bot_tere_s.jpg", "bot_niji_s.jpg", "bot_hoya_s.jpg"], "novel.html": "nv_hy1_1.webp", "novel8.html": "nv_hy5_9.webp", "novel1b.html": "nv_hy8_1.webp", "novel_tekuteku.html": "nv_hy10_2.webp", "novel10.html": "nv_hy12_1.webp", "novel_aisatsu.html": "nv_hy15_4.webp", "novel13.html": "nv_hy16_1.webp", "novel17.html": "ill_x03.webp", "novel_hijoushoku.html": "nv_hy20_2.webp", "novel_funya.html": "hyoe_funyafunya_crying.webp", "novel_puni.html": "nv_puni.webp", "novel_nakayoshi.html": "nv_nakayoshi.webp", "novel19.html": "nv_kenka.webp"};
var ART={"novel_sakusha0.html":"tenji_art_01.webp?v=3","novel_sakusha1.html":"tenji_art_02.webp?v=2","novel_sakusha2.html":"tenji_art_03.webp","novel_sakusha3.html":"tenji_art_04.webp","novel_sakusha4.html":"tenji_art_05.webp","novel_sakusha5.html":"tenji_art_06.webp","novel_sakusha6.html":"tenji_art_07.webp","novel_sakusha7.html":"tenji_art_08.webp","novel.html":"tenji_art_09.webp","novel_funya.html":"tenji_art_10.webp","novel5.html":"tenji_art_11.webp","novel6.html":"tenji_art_12.webp","novel_punihoppe.html":"tenji_art_13.webp","novel9.html":"tenji_art_14.webp","novel_zosui.html":"tenji_art_15.webp","novel7.html":"tenji_art_16.webp","novel23.html":"tenji_art_17.webp","novel1b.html":"tenji_art_18.webp","novel2.html":"tenji_art_19.webp","novel_tekuteku.html":"tenji_art_20.webp","novel4.html":"tenji_art_21.webp","novel_pi_yo.html":"tenji_art_22.webp","novel11.html":"tenji_art_24.webp","novel12.html":"tenji_art_25.webp","novel_aisatsu.html":"tenji_art_26.webp","novel13.html":"tenji_art_27.webp?v=2","novel14.html":"tenji_art_28.webp","novel15.html":"tenji_art_29.webp?v=2","novel17.html":"tenji_art_31.webp","novel18.html":"tenji_art_32.webp","novel20.html":"tenji_art_33.webp","novel21.html":"tenji_art_34.webp","novel22.html":"tenji_art_35.webp","novel24.html":"tenji_art_36.webp","novel25.html":"tenji_art_37.webp","novel_riri_otomari.html":"tenji_art_38.webp","novel_niji.html":"tenji_art_39.webp","novel_hensyu.html":"tenji_art_40.webp","novel_fukukanri.html":"tenji_art_41.webp","novel_hijoushoku.html":"tenji_art_42.webp","novel_iitai.html":"tenji_art_43.webp"};/* 新しい画風の絵ができた小説だけ、ここに「小説.html:絵のファイル」を足す。ない小説は「準備中」 */
function set(v){view=v;try{localStorage.setItem(K,v)}catch(e){}
H.setAttribute("data-view",v==="tenji"?"tenji":"list");H.setAttribute("data-tjlist",v);
var b=document.querySelectorAll(".tj-switch button");for(var i=0;i<b.length;i++)b[i].setAttribute("aria-pressed",String(b[i].getAttribute("data-v")===v))}
H.setAttribute("data-view",view==="tenji"?"tenji":"list");
if(!document.getElementById("tjcss")){var l=document.createElement("link");l.id="tjcss";l.rel="stylesheet";l.href="tenji_room.css?v=7";document.head.appendChild(l)}
window.addEventListener("DOMContentLoaded",function(){
var panel=document.getElementById("hubp-novels");
if(!panel){return}
H.setAttribute("data-tjlist",view);
var sw=document.createElement("div");sw.className="tj-switch";sw.setAttribute("role","group");sw.setAttribute("aria-label","見た目のきりかえ");
sw.innerHTML='<button type="button" data-v="real">ブックストア風</button><button type="button" data-v="tenji">展示室</button><button type="button" data-v="list">ふつうの一覧</button>';
panel.insertBefore(sw,panel.firstChild);
sw.addEventListener("click",function(e){var b=e.target.closest("button");if(b)set(b.getAttribute("data-v"))});
var n=0,secs=panel.querySelectorAll("section[aria-labelledby]");
for(var s=0;s<secs.length;s++){var sec=secs[s],cards=sec.querySelectorAll(".ncard");if(!cards.length)continue;
var h=sec.querySelector("h2 .t"),room=document.createElement("section");room.className="tj-room";
var tt=document.createElement("div");tt.className="tj-title";tt.textContent=(h?h.textContent:"")+" 展示室";room.appendChild(tt);
var tr=document.createElement("div");tr.className="tj-track";
for(var c=0;c<cards.length;c++){var a=cards[c].querySelector("h3 a");if(!a)continue;n++;var href=a.getAttribute("href"),im=ART[href],img=Array.isArray(im)?im[0]:im;
var sl=document.createElement("div");sl.className="tj-slide";
sl.innerHTML='<a class="tj-frame" href="'+href+'" aria-label="'+a.textContent.replace(/"/g,"")+'">'+(img?'<img loading="lazy" decoding="async" src="'+img+'" alt="">':'<span class="tj-prep">準備中</span>')+'</a><a class="tj-plate" href="'+href+'"><div class="tj-no">展示 No.'+n+'</div><div class="tj-name"></div><div class="tj-go">よむ ▶</div></a>';
sl.querySelector(".tj-name").textContent=a.textContent;if(Array.isArray(im)&&im.length>1){(function(ie,L){var k=0;setInterval(function(){k=(k+1)%L.length;ie.src=L[k]},2200)})(sl.querySelector("img"),im)}tr.appendChild(sl)}
room.appendChild(tr);
var nv=document.createElement("div");nv.className="tj-nav";nv.innerHTML='<button type="button" aria-label="まえの おはなし">◀</button><span aria-live="polite">1 / '+tr.children.length+'</span><button type="button" aria-label="つぎの おはなし">▶</button>';
room.appendChild(nv);sec.parentNode.insertBefore(room,sec);
(function(tr,nv){var lab=nv.querySelector("span"),bs=nv.querySelectorAll("button");
function idx(){return Math.round(tr.scrollLeft/tr.clientWidth)}
function go(i){i=Math.max(0,Math.min(tr.children.length-1,i));tr.scrollTo({left:i*tr.clientWidth,behavior:"smooth"})}
tr.addEventListener("scroll",function(){lab.textContent=(idx()+1)+" / "+tr.children.length});
bs[0].addEventListener("click",function(){go(idx()-1)});bs[1].addEventListener("click",function(){go(idx()+1)})})(tr,nv)}

(function(){var box=document.createElement("section");box.className="eb";var shelves=[],first=null;
var secs2=panel.querySelectorAll("section[aria-labelledby]");
for(var s2=0;s2<secs2.length;s2++){var sec2=secs2[s2],cs=sec2.querySelectorAll(".ncard");if(!cs.length)continue;var h2=sec2.querySelector("h2 .t");var items=[];
 for(var c2=0;c2<cs.length;c2++){var a2=cs[c2].querySelector("h3 a");if(!a2)continue;var hr=a2.getAttribute("href"),im2=ART[hr],ig=Array.isArray(im2)?im2[0]:im2,tg=cs[c2].querySelector(".tags .tag.on");items.push({name:a2.textContent,href:hr,img:ig,tag:tg?tg.textContent:""});if(!first&&ig)first=items[items.length-1]}
 if(items.length)shelves.push({t:h2?h2.textContent:"",items:items})}
function E(x){return String(x).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
var html='<div class="eb-top"><b>ボンの ブックストア</b><span>BON STORY</span></div>';
if(first)html+='<a class="eb-hero" href="'+first.href+'"><img src="'+first.img+'" alt=""><span class="eb-hc"><small>はじめての 一冊に</small><b>'+E(first.name)+'</b><i>ためしに よむ</i></span></a>';
shelves.forEach(function(sh){html+='<h3 class="eb-sh">'+E(sh.t)+'<small>'+sh.items.length+'さつ</small></h3><div class="eb-row">';
 sh.items.forEach(function(it){html+='<a class="eb-bk" href="'+it.href+'"><span class="eb-cv">'+(it.img?'<img loading="lazy" src="'+it.img+'" alt="">':'<span class="eb-no">'+E(it.name)+'</span>')+'</span><span class="eb-nm">'+(it.tag?'<small>'+E(it.tag)+'</small>':'')+E(it.name)+'</span></a>'});
 html+='</div>'});
box.innerHTML=html;panel.insertBefore(box,panel.children[1]||null)})();
set(view)});
})();
