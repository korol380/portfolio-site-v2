// мобильное меню
const btn = document.querySelector('.menu-btn');
const nav = document.querySelector('nav');
if (btn && nav) {
  btn.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    btn.setAttribute('aria-expanded', open);
  });
  nav.addEventListener('click', e => { if (e.target.closest('a')) nav.classList.remove('open'); });
}
// год в подвале
document.querySelectorAll('[data-year]').forEach(el => el.textContent = new Date().getFullYear());
