const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');
toggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(open));
  toggle.textContent = open ? '×' : '☰';
});
document.querySelectorAll('.main-nav a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false'); toggle.textContent = '☰';
}));
let language = 'en';
document.querySelector('.lang-switch').addEventListener('click', () => {
  language = language === 'en' ? 'ka' : 'en';
  document.documentElement.lang = language;
  document.querySelectorAll('[data-en][data-ka]').forEach(el => {
    el.innerHTML = el.dataset[language];
  });
  document.querySelector('.lang-switch').innerHTML = language === 'en' ? 'ქარ <span>／</span> ENG' : 'ENG <span>／</span> ქარ';
});
document.getElementById('year').textContent = new Date().getFullYear();
