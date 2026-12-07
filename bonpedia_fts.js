/* bonpedia_fts.js — Bonpedia 専用の 全文けんさく(外部通信なし。ページ内の 文章だけを 使う) */
(function(){try{
var root=document.getElementById("bp-fts");if(!root)return;
var input=document.getElementById("bp-fts-q"),clr=document.getElementById("bp-fts-clear"),cnt=document.getElementById("bp-fts-n"),list=document.getElementById("bp-fts-list");
var LEAF="h2,h3,h4,p,li,td,th,summary,dt,dd,figcaption";
var SKIP="#toc,.bp-guide,#bp-fts,script,style,nav,.skcall,.hubtabs";
var idx=null,hlTimer=null,hlEl=null;
function norm(str){var n="",map=[];for(var i=0;i<str.length;i++){var c=str.charAt(i);if(/\s/.test(c)||c==="　")continue;var nx=str.charAt(i+1);if((nx==="\uFF9E"||nx==="\uFF9F")&&c>="\uFF66"&&c<="\uFF9D"){c+=nx;i++}var t=c.normalize("NFKC").toLowerCase();for(var j=0;j<t.length;j++){var k=t.charCodeAt(j);if(k>=0x30A1&&k<=0x30F6)k-=0x60;n+=String.fromCharCode(k);map.push(i)}}return{n:n,m:map}}
function nn(s){return norm(s).n}
function txt(el){return (el.textContent||"").replace(/\s+/g," ").trim()}
function build(){
 if(idx)return idx;idx=[];
 var secs=document.querySelectorAll("section[aria-labelledby]");
 [].forEach.call(secs,function(sec){
  if(sec.closest(SKIP))return;
  var h2=sec.querySelector("h2"),chap=h2?txt(h2.querySelector(".t")||h2):"";
  var groups=new Map();
  [].forEach.call(sec.querySelectorAll(LEAF),function(el){
   if(el.querySelector(LEAF)||el.closest(SKIP))return;
   var t=txt(el);if(!t)return;
   var d=el.closest("details");var key=d||sec;
   var g=groups.get(key);
   if(!g){var title=chap;if(d){var sm=d.querySelector(":scope>summary");title=sm?txt(sm):chap}g={chap:chap,sec:sec,det:d,title:title,leaves:[]};groups.set(key,g)}
   if(el.closest("summary")&&d&&el.closest("summary").parentNode===d)return;
   g.leaves.push({el:el,t:t});
  });
  groups.forEach(function(g){
   var body=g.leaves.map(function(l){return l.t}).join(" ");
   g.isHead=!g.det;
   g.nt=nn(g.title);g.nc=nn(g.chap);g.nb=nn(body);
   g.ln=g.leaves.map(function(l){return nn(l.t)});
   if(!g.title&&!body)return;
   idx.push(g);
  });
 });
 return idx}
function terms(q){return q.split(/[\s　]+/).map(nn).filter(Boolean)}
function count(h,t){var c=0,p=0;while((p=h.indexOf(t,p))>-1){c++;p+=t.length;if(c>4)break}return c}
function run(q){
 var T=terms(q);if(!T.length)return[];
 var out=[];
 build().forEach(function(g){
  var s=0;
  for(var i=0;i<T.length;i++){var t=T[i],a=g.nt.indexOf(t)>-1,b=g.nc.indexOf(t)>-1,c=g.nb.indexOf(t)>-1;
   if(!a&&!b&&!c)return;
   if(a)s+=100;if(b)s+=15;if(c)s+=5+Math.min(count(g.nb,t),5)}
  out.push({g:g,s:s});
 });
 out.sort(function(x,y){return y.s-x.s});
 return out}
function ranges(text,T){var o=norm(text),r=[];T.forEach(function(t){var p=0;while((p=o.n.indexOf(t,p))>-1){r.push([o.m[p],o.m[p+t.length-1]+1]);p+=t.length}});r.sort(function(a,b){return a[0]-b[0]});var m=[];r.forEach(function(x){var l=m[m.length-1];if(l&&x[0]<=l[1])l[1]=Math.max(l[1],x[1]);else m.push(x)});return m}
function marked(parent,text,T){var r=ranges(text,T),p=0;r.forEach(function(x){if(x[0]>p)parent.appendChild(document.createTextNode(text.slice(p,x[0])));var mk=document.createElement("mark");mk.textContent=text.slice(x[0],x[1]);parent.appendChild(mk);p=x[1]});if(p<text.length)parent.appendChild(document.createTextNode(text.slice(p)))}
function excerpt(g,T){
 var best=-1;for(var i=0;i<g.ln.length&&best<0;i++){for(var k=0;k<T.length;k++){if(g.ln[i].indexOf(T[k])>-1){best=i;break}}}
 if(best<0)best=0;var l=g.leaves[best];if(!l)return{t:"",el:null};
 var t=l.t,r=ranges(t,T),st=0,en=t.length,pre="",post="";
 if(r.length){st=Math.max(0,r[0][0]-30)}
 if(t.length-st>110){en=st+110;post="…"}
 if(st>0)pre="…";
 return{t:pre+t.slice(st,en)+post,el:l.el}}
function show(q){
 clearHl();list.textContent="";
 if(!terms(q).length){cnt.textContent="";clr.hidden=true;root.classList.remove("on");return}
 clr.hidden=false;root.classList.add("on");
 var T=terms(q),res=run(q),max=50;
 if(!res.length){cnt.textContent="0件";var li=document.createElement("li");li.className="none";li.textContent="見つからなかったよ。ことばを かえて、もういちど さがしてみてね。";list.appendChild(li);return}
 cnt.textContent=res.length+"件"+(res.length>max?"(上から "+max+"件を 表示)":"");
 res.slice(0,max).forEach(function(r){
  var g=r.g,ex=excerpt(g,T);
  var li=document.createElement("li"),b=document.createElement("button");b.type="button";
  var c=document.createElement("span");c.className="c";c.textContent=g.chap;
  var h=document.createElement("b");marked(h,g.title||g.chap,T);
  b.appendChild(c);b.appendChild(h);
  if(ex.t&&!(ex.el&&g.det&&ex.el.closest("summary"))){var p=document.createElement("span");p.className="x";marked(p,ex.t,T);b.appendChild(p)}
  b.addEventListener("click",function(){go(g,ex.el,T)});
  li.appendChild(b);list.appendChild(li)});
}
function clearHl(){if(hlTimer){clearTimeout(hlTimer);hlTimer=null}try{if(window.CSS&&CSS.highlights)CSS.highlights.delete("bp-hit")}catch(e){}if(hlEl){hlEl.classList.remove("bp-hit");hlEl=null}}
function go(g,leaf,T){
 var tgt=leaf||(g.det?g.det.querySelector(":scope>summary"):null)||g.sec.querySelector("h2")||g.sec;
 var tl=tgt.closest&&tgt.closest("summary")?tgt:tgt;
 var d=tgt.closest("details");while(d){d.open=true;d=d.parentElement&&d.parentElement.closest("details")}
 if(g.det)g.det.open=true;
 var hp=tgt.closest(".hubpanel");if(hp&&hp.hidden)hp.hidden=false;
 var rm=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
 setTimeout(function(){
  tl.scrollIntoView({block:"center",behavior:rm?"auto":"smooth"});
  clearHl();
  var done=false;
  try{if(window.CSS&&CSS.highlights&&window.Highlight){var rs=[],w=document.createTreeWalker(tl,NodeFilter.SHOW_TEXT,null);var n;while((n=w.nextNode())){var o=ranges(n.nodeValue,T);o.forEach(function(x){var r=document.createRange();r.setStart(n,x[0]);r.setEnd(n,x[1]);rs.push(r)})}if(rs.length){CSS.highlights.set("bp-hit",new Highlight(...rs));done=true}}}catch(e){}
  tl.classList.add("bp-hit");hlEl=tl;
  hlTimer=setTimeout(clearHl,4000);
 },60);
}
var tm=null;
input.addEventListener("input",function(){clearTimeout(tm);tm=setTimeout(function(){show(input.value)},140)});
input.addEventListener("focus",function(){build()},{once:true});
input.addEventListener("keydown",function(e){if(e.key==="Escape"){input.value="";show("")}});
clr.addEventListener("click",function(){input.value="";show("");input.focus()});
if("requestIdleCallback" in window)requestIdleCallback(function(){build()},{timeout:4000});else setTimeout(build,2500);
}catch(e){}})();
