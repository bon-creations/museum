/* BON HOME care menu: keep long action lists tidy on small screens. */
(function(){
  function init(){
    var groups=[].slice.call(document.querySelectorAll("#ohRoom .ohg"));
    groups.forEach(function(group){
      var actions=[].slice.call(group.querySelectorAll(":scope > .ohbtn[data-a]"));
      if(actions.length<=8||group.querySelector(".ohmore"))return;
      group.classList.remove("oh-expanded");
      var more=document.createElement("button");
      more.type="button";
      more.className="ohbtn ohmore";
      more.setAttribute("aria-expanded","false");
      function update(){
        var expanded=group.classList.contains("oh-expanded");
        more.textContent=expanded?"とじる":"ほかの項目をみる（"+(actions.length-8)+"）";
        more.setAttribute("aria-expanded",expanded?"true":"false");
      }
      more.addEventListener("click",function(){
        group.classList.toggle("oh-expanded");
        update();
      });
      group.appendChild(more);
      update();
    });
    document.querySelectorAll("#ohRoom .ohcat").forEach(function(cat){
      cat.addEventListener("click",function(){
        groups.forEach(function(group){group.classList.remove("oh-expanded");});
        groups.forEach(function(group){
          var more=group.querySelector(".ohmore");
          if(more){more.setAttribute("aria-expanded","false");var actions=group.querySelectorAll(":scope > .ohbtn[data-a]");more.textContent="ほかの項目をみる（"+Math.max(0,actions.length-8)+"）";}
        });
      });
    });
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init,{once:true});else init();
})();