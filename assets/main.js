// Mobil menü
const btn=document.querySelector('.menu-btn'),menu=document.querySelector('.nav ul');
if(btn){btn.addEventListener('click',()=>menu.classList.toggle('open'));
  menu.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>menu.classList.remove('open')));}
// Kaydırınca beliren bölümler
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('show');io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
// Aktif menü linki
const links=[...document.querySelectorAll('.nav ul a[href^="#"]')];
const so=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){links.forEach(l=>l.classList.toggle('active',l.getAttribute('href')==='#'+e.target.id))}}),{rootMargin:'-45% 0px -50% 0px'});
document.querySelectorAll('section[id]').forEach(s=>so.observe(s));
const y=document.getElementById('yil');if(y)y.textContent=new Date().getFullYear();
