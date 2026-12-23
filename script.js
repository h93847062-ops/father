const intro=document.getElementById('intro');
document.body.classList.add('lock');
document.getElementById('enterButton').addEventListener('click',()=>{intro.classList.add('hide');document.body.classList.remove('lock');setTimeout(()=>intro.remove(),1000)});
const lang=document.getElementById('langSwitch');
let current='fa';
lang.addEventListener('click',()=>{
  current=current==='fa'?'en':'fa';
  document.documentElement.lang=current;
  document.documentElement.dir=current==='fa'?'rtl':'ltr';
  document.querySelectorAll('[data-fa][data-en]').forEach(el=>{el.innerHTML=el.dataset[current]});
  lang.querySelectorAll('span').forEach(s=>s.classList.toggle('active',s.textContent.toLowerCase()===current));
});
const sections=[...document.querySelectorAll('main section[id]')];
const navLinks=[...document.querySelectorAll('.topbar nav a')];
if('IntersectionObserver'in window){
 const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
  if(entry.isIntersecting){navLinks.forEach(a=>a.classList.toggle('active',a.getAttribute('href')==='#'+entry.target.id))}
 }),{rootMargin:'-35% 0px -55% 0px'});
 sections.forEach(s=>observer.observe(s));
}
