(function(){function R(f){if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",f);else f()}
function en(el){if(!el||el.classList.contains("sw-el"))return;var w=document.createElement("div");w.className="sw-wrap";el.parentNode.insertBefore(w,el);w.appendChild(el);el.classList.add("sw-el");
 function b(c,t,l){var x=document.createElement("button");x.type="button";x.className="sw-btn "+c;x.textContent=t;x.setAttribute("aria-label",l);x.addEventListener("click",function(){var a=el.querySelector("a,li,article"),st=a?a.getBoundingClientRect().width+10:el.clientWidth*.8;el.scrollBy({left:(c==="p"?-1:1)*st,behavior:"smooth"})});w.appendChild(x)}
 b("p","‹","まえへ");b("n","›","つぎへ");
 function up(){var o=el.scrollWidth>el.clientWidth+4;w.classList.toggle("sw-ov",o);w.classList.toggle("sw-s",el.scrollLeft<4);w.classList.toggle("sw-e",el.scrollLeft+el.clientWidth>=el.scrollWidth-4)}
 el.addEventListener("scroll",up,{passive:true});addEventListener("resize",up);up();setTimeout(up,500);
 var d=false,sx=0,sl=0,mv=false;
 el.addEventListener("pointerdown",function(e){if(e.pointerType!=="mouse"||e.button!==0)return;d=true;mv=false;sx=e.clientX;sl=el.scrollLeft});
 addEventListener("pointermove",function(e){if(!d)return;var dx=e.clientX-sx;if(Math.abs(dx)>5){mv=true;el.classList.add("sw-drag")}if(mv)el.scrollLeft=sl-dx});
 addEventListener("pointerup",function(){if(!d)return;d=false;setTimeout(function(){el.classList.remove("sw-drag")},0)});
 el.addEventListener("click",function(e){if(mv){e.preventDefault();e.stopPropagation();mv=false}},true)}
R(function(){var p=location.pathname,q=".of-pk,#t-novel .tjs .tjl";
 if(/games\.html$/.test(p))q+=",main .grid";
 if(/novels\.html$/.test(p)){[].forEach.call(document.querySelectorAll("details.nfd, details.nfd>.nfb"),function(d){var c=[].filter.call(d.children,function(x){return x.classList.contains("ncard")});if(c.length<2||c[0].parentNode.querySelector(":scope>.nsl"))return;var w=document.createElement("div");w.className="nsl";d.insertBefore(w,c[0]);c.forEach(function(x){w.appendChild(x)})});q+=",.nsl"}
 [].forEach.call(document.querySelectorAll(".filters,.nflt,.kchips,.gfilter"),function(e){e.classList.add("sw-chips")});
 function go(){[].forEach.call(document.querySelectorAll(q),en)}go();setTimeout(go,600)})})();
