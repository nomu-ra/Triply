document.addEventListener('DOMContentLoaded', () => {
  const gallery = document.querySelector('.place-hero__gallery');
  if (!gallery) return;

  const track = gallery.querySelector('.place-hero__gallery-track');
  const slides = Array.from(gallery.querySelectorAll('.place-hero__slide'));
  if (!track || slides.length < 2) return;

  let currentSlide = 0;
  const mobileQuery = window.matchMedia('(max-width: 767px)');

  const controls = document.createElement('div');
  controls.className = 'place-hero__slider-controls';

  const prev = document.createElement('button');
  prev.type = 'button';
  prev.textContent = '‹';
  prev.setAttribute('aria-label', 'Предыдущее изображение');

  const next = document.createElement('button');
  next.type = 'button';
  next.textContent = '›';
  next.setAttribute('aria-label', 'Следующее изображение');

  const dots = document.createElement('div');
  dots.className = 'place-hero__slider-dots';

  slides.forEach((slide, index) => {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.setAttribute('aria-label', `Перейти к изображению ${index + 1}`);
    dot.addEventListener('click', () => showSlide(index));
    dots.appendChild(dot);
  });

  controls.append(prev, dots, next);
  gallery.appendChild(controls);

  function showSlide(index) {
    currentSlide = (index + slides.length) % slides.length;
    track.style.transform = mobileQuery.matches
      ? `translateX(-${currentSlide * 100}%)`
      : '';

    dots.querySelectorAll('button').forEach((dot, i) => {
      dot.classList.toggle('is-active', i === currentSlide);
      dot.setAttribute('aria-current', i === currentSlide ? 'true' : 'false');
    });
  }

  prev.addEventListener('click', () => showSlide(currentSlide - 1));
  next.addEventListener('click', () => showSlide(currentSlide + 1));

  let touchStartX = 0;
  gallery.addEventListener('touchstart', event => {
    touchStartX = event.changedTouches[0].clientX;
  }, { passive: true });

  gallery.addEventListener('touchend', event => {
    const deltaX = touchStartX - event.changedTouches[0].clientX;
    if (Math.abs(deltaX) > 45) showSlide(currentSlide + (deltaX > 0 ? 1 : -1));
  }, { passive: true });

  mobileQuery.addEventListener('change', () => showSlide(currentSlide));
  showSlide(0);
});
