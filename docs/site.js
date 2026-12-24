const h=document.documentElement;
document.getElementById('lang').onclick=()=>{h.lang=h.lang==='fr'?'en':'fr';try{localStorage.lang=h.lang}catch(e){}};
document.querySelectorAll('.jn input').forEach(i=>{const f=()=>i.parentNode.style.setProperty('--x',i.value+'%');i.oninput=f;f()});
let a=new Audio(),on=null;
document.querySelectorAll('.mu button').forEach(b=>b.onclick=()=>{
  if(on===b){a.paused?a.play():a.pause()}else{if(on)on.parentNode.classList.remove('on');on=b;a.src=b.dataset.a;a.play()}
  b.parentNode.classList.toggle('on',!a.paused)});
a.ontimeupdate=()=>{if(on)on.parentNode.querySelector('u').style.width=a.currentTime/a.duration*100+'%'};
a.onended=()=>on&&on.parentNode.classList.remove('on');
document.querySelectorAll('.mu i').forEach(i=>i.onclick=e=>{if(on&&on.parentNode===i.parentNode)a.currentTime=e.offsetX/i.clientWidth*a.duration});
const q=document.getElementById('q'),t=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
if(q)q.oninput=()=>document.querySelectorAll('#liste li').forEach(l=>l.hidden=!t(l.textContent).includes(t(q.value)));
const d=document.querySelector('.wk details');if(d&&innerWidth>900)d.open=true;
if(d)d.onclick=e=>{if(e.target.closest('a')&&innerWidth<=900)d.open=false};
