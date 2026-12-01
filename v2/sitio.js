const menuButton = document.querySelector('.hamburger');
const nav = document.querySelector('#menu');

function showMenu(open) {
  nav.classList.toggle('open', open);
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
}

menuButton.addEventListener('click', () => showMenu(!nav.classList.contains('open')));
nav.addEventListener('click', () => showMenu(false));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    showMenu(false);
    menuButton.focus();
  }
});

const slides = [
  ['cabana-exterior', 'Cabaña de madera entre árboles y jardines en Puerta del Sol'],
  ['piscina-principal', 'Piscina rodeada de árboles y toldos del recinto'],
  ['laguna', 'Orilla arbolada de la laguna']
];
const frame = document.querySelector('.hero-photo');
const counter = document.querySelector('.slide-count');
let currentSlide = 0;
document.querySelectorAll('[data-slide]').forEach(button => {
  button.addEventListener('click', () => {
    currentSlide = (currentSlide + Number(button.dataset.slide) + slides.length) % slides.length;
    const [name, alt] = slides[currentSlide];
    const image = new Image();
    image.className = 'hero-img';
    image.alt = alt;
    image.src = 'img/' + name + '.webp';
    frame.replaceChildren(image);
    counter.firstChild.textContent = String(currentSlide + 1).padStart(2, '0') + ' ';
  });
});

const plans = { 'Cabañas': 'Cabaña', 'Piscina': 'Día de piscina', 'Camping': 'Camping' };
document.querySelectorAll('[data-plan]').forEach(link => {
  link.addEventListener('click', () => {
    const option = [...document.querySelectorAll('input[name="plan"]')].find(input => input.value === plans[link.dataset.plan]);
    if (option) option.click();
  });
});
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('shown');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: .08 });
  document.querySelectorAll('.reveal').forEach(section => observer.observe(section));
}
