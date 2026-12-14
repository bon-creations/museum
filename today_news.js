/* 今日のボン：「きょうの あたらしいもの」ボタン。koushin.html から、きょう追加された記録を集めて、今日のボンの口調で知らせる */
(function(){
"use strict";
function ready(f){document.readyState==="loading"?document.addEventListener("DOMContentLoaded",f):f()}
ready(function(){
 var more=document.getElementById("tdOmi")||document.getElementById("tdMore");
 if(!more||document.getElementById("tdNewsBtn"))return;
 var V={
  "おこボン":["きょう ふえたものを おしえてあげるわ。","ちゃんと見なさいよね！"],
  "にこボン":["きょう ふえたものを おしえるね！","みてみてー！"],
  "ひょえボン":["きょう ふえたもの、おしえるね。","よかったら、みてね。"],
  "もぐボン":["きょう ふえたもの、おしえるね〜。","あとで ゆっくり みてね〜。"],
  "ねむボン":["ふあ…きょう ふえたもの、おしえるね。","あとで みてね…。"],
  "てれボン":["きょう ふえたものを、ごほうこく します。","よろしければ、ごらんください。"],
  "にじボン":["きょう ふえたものを、我輩が 知らせるぞ！","ぜひ 見ていくのだぞ！"]
 };
 var b=document.createElement("button");b.type="button";b.id="tdNewsBtn";b.className=more.className;
 b.style.cssText=more.style.cssText+";margin-top:8px";b.textContent="きょうの あたらしいもの";
 var box=document.createElement("p");box.id="tdNews";box.className="tdbubble";box.style.display="none";box.setAttribute("aria-live","polite");
 var host=more.parentNode;host.insertBefore(b,more.nextSibling);host.insertBefore(box,b.nextSibling);
 function ymd(d){return d.getFullYear()+"-"+(d.getMonth()+1)+"-"+d.getDate()}
 function clean(t){t=t.replace(/^v\d+\s*/,"").replace(/\s+/g," ").trim();var i=t.indexOf("。");if(i>0&&i<70)t=t.slice(0,i+1);else if(t.length>60)t=t.slice(0,58)+"…";return t}
 function show(lines){
  var nm=(document.getElementById("tdName")||{}).textContent||"",v=V[nm]||V["にじボン"];
  box.textContent="";
  var p=document.createElement("span");p.textContent=v[0];box.appendChild(p);
  if(!lines.length){box.appendChild(document.createElement("br"));box.appendChild(document.createTextNode("…きょうは まだ あたらしい ものは ないみたい。"))}
  else{var ul=document.createElement("ul");ul.style.cssText="margin:6px 0 4px;padding-left:1.2em";
   lines.slice(0,4).forEach(function(l){var li=document.createElement("li");li.textContent=l;ul.appendChild(li)});box.appendChild(ul);
   if(lines.length>4){var m=document.createElement("div");m.textContent="ほか "+(lines.length-4)+"こ";box.appendChild(m)}
   var a=document.createElement("a");a.href="koushin.html";a.textContent="ぜんぶ みる → 更新のきろく";box.appendChild(a);
   box.appendChild(document.createElement("br"));box.appendChild(document.createTextNode(v[1]))}
  box.style.display="block";
 }
 b.addEventListener("click",function(){
  var d=new Date(),key=ymd(d),jp=d.getFullYear()+"年"+(d.getMonth()+1)+"月"+d.getDate()+"日";
  b.disabled=true;
  fetch("koushin.html?news="+Date.now(),{cache:"no-store"}).then(function(r){if(!r.ok)throw 0;return r.text()}).then(function(h){
   var doc=new DOMParser().parseFromString(h,"text/html"),out=[];
   doc.querySelectorAll("li[data-d]").forEach(function(li){if(li.getAttribute("data-d")===key)out.push(clean(li.textContent))});
   doc.querySelectorAll("section").forEach(function(s){var h3=s.querySelector("h3"),p=s.querySelector("p");if(h3&&p&&h3.textContent.indexOf(jp)===0)out.push(clean(p.textContent))});
   show(out);
  }).catch(function(){box.textContent="いま 調べられなかったよ。あとで また ためしてね。";box.style.display="block"}).then(function(){b.disabled=false});
 });
});
})();
