function initCarousel(listSelector, prevSelector, nextSelector) {
  const list = document.querySelector(listSelector);
  const prevBtn = document.querySelector(prevSelector);
  const nextBtn = document.querySelector(nextSelector);

  if (!list || !prevBtn || !nextBtn) {
    return;
  }

  function getStep() {
    const card = list.firstElementChild;
    const gap = parseInt(getComputedStyle(list).columnGap, 10) || 0;

    return card ? card.offsetWidth + gap : 0;
  }

  prevBtn.addEventListener('click', () => {
    list.scrollBy({ left: -getStep(), behavior: 'smooth' });
  });

  nextBtn.addEventListener('click', () => {
    list.scrollBy({ left: getStep(), behavior: 'smooth' });
  });
}