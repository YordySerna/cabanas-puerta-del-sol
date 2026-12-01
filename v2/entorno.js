(() => {
  const gallery = document.querySelector('.album-sol');
  if (!gallery) return;
  const strip = gallery.querySelector('.album-strip');
  const photos = [...gallery.querySelectorAll('.album-photo')];
  const stepper = gallery.querySelector('[data-album-stepper]');
  const [back, forward] = stepper.querySelectorAll('button');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');

  function refreshArrows() {
    back.disabled = strip.scrollLeft < 2;
    forward.disabled = strip.scrollLeft >= strip.scrollWidth - strip.clientWidth - 2;
  }
  stepper.hidden = false;
  stepper.addEventListener('click', event => {
    const control = event.target.closest('[data-strip-step]');
    if (!control) return;
    const stride = photos[1].offsetLeft - photos[0].offsetLeft;
    strip.scrollBy({left: Number(control.dataset.stripStep) * stride, behavior: reduced.matches ? 'instant' : 'smooth'});
  });
  strip.addEventListener('scroll', refreshArrows, {passive: true});
  window.addEventListener('resize', refreshArrows);
  refreshArrows();

  const dialog = gallery.querySelector('.album-dialog');
  if (typeof dialog.showModal !== 'function') return;
  const full = dialog.querySelector('.album-full');
  const status = dialog.querySelector('.album-status');
  let current = 0;
  let origin;

  function showPhoto(index) {
    current = (index + photos.length) % photos.length;
    const entry = photos[current];
    full.alt = entry.querySelector('img').alt;
    full.src = entry.href;
    status.textContent = entry.querySelector('figcaption span').textContent + ' · ' + (current + 1) + ' de ' + photos.length;
  }
  photos.forEach((entry, i) => {
    entry.addEventListener('click', event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      origin = entry;
      showPhoto(i);
      dialog.showModal();
    });
  });
  dialog.addEventListener('click', event => {
    const step = event.target.closest('[data-photo-step]');
    if (step) showPhoto(current + Number(step.dataset.photoStep));
    else if (event.target === dialog || event.target.closest('[data-album-close]')) dialog.close();
  });
  dialog.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      showPhoto(current + (event.key === 'ArrowRight' ? 1 : -1));
    }
  });
  dialog.addEventListener('close', () => origin?.focus({preventScroll: true}));
})();
