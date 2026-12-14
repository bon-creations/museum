/* ohalbum.js — おへや 第3段階(思い出)：にっきの ひづけ・★、おもいでアルバム、なかよし。読むだけ。新しい保存は bm-oh-lv のみ */
(function(){try{
var BS=window.BonShare,BD=window.BonDiary;if(!BS||!BD)return;
function $(i){return document.getElementById(i)}
function ls(k){try{return localStorage.getItem(k)}catch(e){return null}}
function ss(k,v){try{localStorage.setItem(k,v)}catch(e){}}
var wrap=document.querySelector(".ohkiroku");if(!wrap)return;
var LV=["はじめまして","ちょっと なかよし","なかよし","とっても なかよし","しんゆう","ずっと いっしょ"];
var SP=/おいわい|たんじょうび|誕生日|プレゼント|おねがい|かなえ|あそびに|とびこんで|まざった|ながめて|はじめて|おでかけ|にじ|なかよし|ひさしぶり/;
function fmt(t){var d=new Date(t);return (d.getMonth()+1)+"/"+d.getDate()}
function name(id){var r=BS.byId(id);return r?r.nm:id}
function mk(tag,cls,txt){var e=document.createElement(tag);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;return e}
var K="bm-oh-lv",S={lv:{},up:[]};try{S=JSON.parse(ls(K))||S}catch(e){}if(!S.lv)S.lv={};if(!S.up)S.up=[];
/* なかよし */
var sec1=mk("section","oha oha-n");sec1.appendChild(mk("h3",null,"ボンたちと なかよし"));
var lvBox=mk("div","oha-lv");sec1.appendChild(lvBox);var upBox=mk("p","oha-up");sec1.appendChild(upBox);
/* アルバム */
var sec2=mk("section","oha oha-a");sec2.appendChild(mk("h3",null,"おもいでアルバム"));
var alb=mk("div","oha-alb");sec2.appendChild(alb);
var kl=wrap.querySelector(".ohkl");wrap.insertBefore(sec1,kl.nextSibling);wrap.insertBefore(sec2,sec1.nextSibling);
function drawLv(){lvBox.innerHTML="";var changed=false;
 BS.R.forEach(function(r){var l=0;try{l=BS.lv(BS.total(r.id))}catch(e){}
  if(S.lv[r.id]==null)S.lv[r.id]=l;else if(l>S.lv[r.id]){S.up.unshift({id:r.id,l:l,t:Date.now()});S.lv[r.id]=l;changed=true}else if(l<S.lv[r.id]){S.lv[r.id]=l;changed=true}
  var c=mk("div","oha-c");c.style.setProperty("--c",r.c);var im=mk("img");im.src="icon_round_"+r.id+".png";im.alt="";im.width=36;im.height=36;c.appendChild(im);
  var t=mk("div");t.appendChild(mk("b",null,r.nm));t.appendChild(mk("span",null,(LV[Math.min(l,5)]||"")+(l>5?"＋"+(l-5):"")));var h=mk("em",null,"♥".repeat(Math.min(l,5))+"♡".repeat(Math.max(0,5-l))+(l>5?"＋"+(l-5):""));h.setAttribute("aria-label","なかよし "+l+" / 5");t.appendChild(h);c.appendChild(t);lvBox.appendChild(c)});
 if(S.up.length>5)S.up.length=5;if(changed)ss(K,JSON.stringify(S));
 var u=S.up[0];upBox.textContent=u?"さいきん："+name(u.id)+"と「"+(LV[Math.min(u.l,5)]+(u.l>5?"＋"+(u.l-5):""))+"」に なったよ（"+fmt(u.t)+"）":"のんびり すごすほど、なかよしが ふえていくよ"}
function drawAlb(){alb.innerHTML="";var all=[];BS.R.forEach(function(r){BD.list(r.id,150).forEach(function(e){if(e.w||SP.test(e.x))all.push({id:r.id,e:e})})});
 all.sort(function(a,b){return b.e.t-a.e.t});all=all.slice(0,24);
 if(!all.length){alb.appendChild(mk("p","oha-e","まだ アルバムは からっぽ。とくべつな できごとが あると、ここに ならぶよ"));return}
 all.forEach(function(o){var c=mk("div","oha-card");var r=BS.byId(o.id);if(r)c.style.setProperty("--c",r.c);c.appendChild(mk("small",null,"★ "+fmt(o.e.t)+"　"+name(o.id)));c.appendChild(mk("p",null,o.e.x));alb.appendChild(c)})}
/* にっき：ひづけの みだし・★ (中身は 変えない) */
var L=$("ohDiaryL"),busy=false;
function mark(){if(!L||busy)return;busy=true;try{[].slice.call(L.querySelectorAll("li.ohd-h")).forEach(function(e){e.remove()});var last="";[].slice.call(L.children).forEach(function(li){var sm=li.querySelector("small");if(!sm)return;var d=sm.textContent;if(SP.test(li.textContent))li.classList.add("ohd-sp");if(d!==last){last=d;var h=document.createElement("li");h.className="ohd-h";h.textContent="— "+d+" —";L.insertBefore(h,li)}})}finally{setTimeout(function(){busy=false},0)}}
if(L)new MutationObserver(function(){if(!busy)mark()}).observe(L,{childList:true});
function all(){drawLv();drawAlb();mark()}
document.addEventListener("click",function(e){if(e.target.closest&&e.target.closest('.ohtab[data-t="kiroku"]'))setTimeout(all,50)});
setInterval(function(){var p=document.querySelector('.ohpn[data-t="kiroku"]');if(p&&!p.hidden)all()},6000);all();
}catch(e){}})();
/* 第5段階：安定性(ほぞん) — データ版・ほぞんエラーのお知らせ・バックアップへの みちしるべ */
(function(){try{
var w=document.querySelector(".ohkiroku");if(!w)return;
var VER=1;try{var cur=localStorage.getItem("bm-oh-ver");if(cur==null)localStorage.setItem("bm-oh-ver",String(VER))}catch(e){}
var box=document.createElement("section");box.className="oha oha-b";
box.innerHTML='<h3>きろくの ほぞん</h3><p class="oha-e" id="ohSv">きろくは この ブラウザの中に ほぞんされているよ。</p><p class="oha-e"><a class="ohrf-b" style="display:inline-flex;align-items:center;text-decoration:none" href="mine.html#kaeru">バックアップ・ふくげんの ページへ</a></p><p class="oha-e">ふくげんする ときは、かならず 確認の 画面が 出るよ。(おへやの きろくも ふくまれるよ)</p>';
w.appendChild(box);
var warned=false;function warn(){if(warned)return;warned=true;var m=document.getElementById("ohSv");if(m){m.textContent="⚠ きろくを ほぞん できなかったよ。端末の 空きや、プライベートモードを 確認してね。バックアップも おすすめだよ。";m.style.color="#b03030";m.style.fontWeight="700"}
 var n=document.createElement("div");n.setAttribute("role","alert");n.style.cssText="max-width:440px;margin:8px auto;padding:8px 12px;border:3px solid #b03030;border-radius:12px;background:#fff3f0;font-size:14px;font-weight:700";n.textContent="⚠ いま、きろくが ほぞん できていないよ。(きろく タブで くわしく 見られるよ)";var st=document.getElementById("ohStage");if(st&&st.parentNode)st.parentNode.insertBefore(n,st)}
try{localStorage.setItem("bm-oh-t","1");localStorage.removeItem("bm-oh-t")}catch(e){warn()}
var o=Storage.prototype.setItem;Storage.prototype.setItem=function(k,v){try{return o.call(this,k,v)}catch(e){if(/^bm-|^bon/.test(String(k)))warn();throw e}};
}catch(e){}})();
