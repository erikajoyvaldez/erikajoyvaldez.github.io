const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.navigation');
menuButton?.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
});
nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuButton?.setAttribute('aria-expanded', 'false');
  menuButton?.setAttribute('aria-label', 'Open navigation');
}));
const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();
const sections = document.querySelectorAll('main section[id]');
const links = [...document.querySelectorAll('.nav-link[href^="#"]')];
if ('IntersectionObserver' in window) {
 const observer = new IntersectionObserver(entries => {
   const active = entries.filter(e => e.isIntersecting).sort((a,b)=>b.intersectionRatio-a.intersectionRatio)[0];
   if (!active) return;
   links.forEach(link => link.classList.toggle('active',link.getAttribute('href') === '#'+active.target.id));
 },{rootMargin:'-15% 0px -60% 0px', threshold:[0,.1,.25]});
 sections.forEach(section => observer.observe(section));
}
