/* games-store.js — ゲーム展示室を ゲームストアの ページふうに: タグを「ゲーム情報」の 表に まとめる(元の タグは のこして、画面では かくす) */
(function(){
function ready(f){if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",f);else f()}
ready(function(){try{
var st=document.createElement("style");st.textContent=
".gs-info{margin:8px 0 4px;padding:8px 12px;border:2px solid #BFB08A;border-radius:8px;background:#FFFDF6;display:grid;grid-template-columns:max-content 1fr;gap:4px 12px;font-size:14px;line-height:1.7}"+
".gs-info dt{font-weight:700;color:#55602A;white-space:nowrap}.gs-info dd{margin:0;display:flex;flex-wrap:wrap;gap:4px 6px;align-items:center}"+
".gs-st{display:inline-block;padding:0 10px;border-radius:999px;background:#55602A;color:#FFF8EA;font-weight:700;font-size:13px}.gs-st.wip{background:#B07A3C}.gs-st.done{background:#3F6A8C}"+
".gs-chip{display:inline-block;padding:0 9px;border:1px solid #BFB08A;border-radius:999px;background:#FFF8EA;font-size:13px}"+
".gs-star{display:inline-block;padding:0 10px;border-radius:6px;background:#C8344E;color:#fff;font-weight:700;font-size:13px}"+
".gs-on>.tags{display:none!important}.gs-on a.go:first-of-type::before{content:'▶ '}";
document.head.appendChild(st);
[].forEach.call(document.querySelectorAll("article.sheet"),function(a){
 var tg=a.querySelector(".tags");if(!tg||a.classList.contains("gs-on"))return;
 var g={status:[],age:[],time:[],plat:[],save:[],upd:[],star:[],rest:[]};
 [].forEach.call(tg.querySelectorAll(".tag"),function(t){
  var x=t.textContent.replace(/\s+/g," ").trim(),c=t.className;
  if(!x)return;
  if(/\bst-done\b/.test(c))g.status.push([x,"done"]);else if(/\bwip\b/.test(c))g.status.push([x,"wip"]);else if(/\bst-upd\b/.test(c)||x==="公開中")g.status.push([x,""]);
  else if(/歳以上/.test(x))g.age.push(x);
  else if(/分/.test(x))g.time.push(x);
  else if(/スマホ|ブラウザ|アプリ/.test(x)||/\bapp\b/.test(c))g.plat.push(x);
  else if(/^セーブ/.test(x))g.save.push(x);
  else if(/^最終更新/.test(x))g.upd.push(x.replace(/^最終更新\s*/,""));
  else if(x==="作者一推し")g.star.push(x);
  else g.rest.push(x)});
 function esc(s){return s.replace(/&/g,"&amp;").replace(/</g,"&lt;")}
 var h="";
 function row(l,v){if(v)h+="<dt>"+l+"</dt><dd>"+v+"</dd>"}
 var sv=g.star.map(function(x){return '<span class="gs-star">★ '+esc(x)+'</span>'}).join("")+g.status.map(function(s){return '<span class="gs-st '+s[1]+'">'+esc(s[0])+'</span>'}).join("");
 row("ステータス",sv);
 row("ジャンル・タグ",g.rest.map(function(x){return '<span class="gs-chip">'+esc(x)+'</span>'}).join(""));
 row("あそぶ時間",g.time.map(esc).join(" / "));
 row("対応",g.plat.map(function(x){return '<span class="gs-chip">'+esc(x)+'</span>'}).join(""));
 row("セーブ",g.save.map(esc).join(""));
 row("年齢",g.age.map(esc).join(""));
 row("最終更新",g.upd.map(esc).join(""));
 if(!h)return;
 var dl=document.createElement("dl");dl.className="gs-info";dl.setAttribute("aria-label","ゲーム情報");dl.innerHTML=h;
 tg.parentNode.insertBefore(dl,tg);a.classList.add("gs-on")});
}catch(e){}})
})();
