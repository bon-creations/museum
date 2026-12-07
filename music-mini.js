/* v1132: 音楽アプリふうの ミニプレーヤー(画面の 下に 固定) */
(function(){try{
var au=[].slice.call(document.querySelectorAll("audio[data-track]"));if(!au.length)return;
var cur=null,el=document.createElement("div");el.id="mmini";el.setAttribute("role","region");el.setAttribute("aria-label","ミニプレーヤー");
el.innerHTML='<button type="button" class="pv" aria-label="前の曲">⏮</button><button type="button" class="pp" aria-label="再生・一時停止">▶</button><button type="button" class="nx" aria-label="次の曲">⏭</button><div class="mt"><b></b><small>ボンちゃんミュージック</small></div><div class="pb"><i></i></div>';
document.body.appendChild(el);
function ttl(a){var t=a.closest(".track");var h=t&&t.querySelector("h3");return h?h.textContent:"再生中"}
function sync(){if(!cur)return;el.classList.add("on");document.body.classList.add("mm-pad");el.querySelector("b").textContent=ttl(cur);el.querySelector(".pp").textContent=cur.paused?"▶":"⏸"}
function go(d){var i=au.indexOf(cur)+d;if(i<0||i>=au.length)return;var n=au[i];if(cur)cur.pause();n.play&&n.play();n.closest(".track")&&n.closest(".track").scrollIntoView({block:"center",behavior:"smooth"})}
au.forEach(function(a){a.addEventListener("play",function(){cur=a;sync()});a.addEventListener("pause",sync);a.addEventListener("ended",function(){if(au.indexOf(a)<au.length-1)go(1);else sync()});
 a.addEventListener("timeupdate",function(){if(a===cur&&a.duration)el.querySelector(".pb i").style.width=(a.currentTime/a.duration*100)+"%"})});
el.querySelector(".pp").addEventListener("click",function(){if(!cur)return;cur.paused?cur.play():cur.pause()});
el.querySelector(".pv").addEventListener("click",function(){go(-1)});el.querySelector(".nx").addEventListener("click",function(){go(1)});
}catch(e){}})();
