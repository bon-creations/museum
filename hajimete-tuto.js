(function(){var s=[].slice.call(document.querySelectorAll('main>section[id^="h"]'));if(!s.length||!('IntersectionObserver' in window))return;
var bar=document.createElement('div');bar.id='tutoBar';bar.setAttribute('aria-hidden','true');bar.innerHTML='<span></span><i><b></b></i>';document.body.appendChild(bar);
var lab=bar.firstChild,fill=bar.querySelector('b'),n=s.length;
function upd(){var y=innerHeight*0.35,cur=-1;s.forEach(function(e,i){if(e.getBoundingClientRect().top<y)cur=i});
 if(cur<0||scrollY<200){bar.classList.remove('on');return}
 bar.classList.add('on');lab.textContent='STEP '+(cur+1)+' / '+n;fill.style.width=((cur+1)/n*100)+'%'}
addEventListener('scroll',upd,{passive:true});upd()})();
