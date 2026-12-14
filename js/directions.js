document.addEventListener('DOMContentLoaded', function () {
  const grid = document.querySelector('.bento__grid');
  const loadMoreBtn = document.querySelector('.load-more__btn');

  if (grid && loadMoreBtn) {
    loadMoreBtn.addEventListener('click', function (event) {
      event.preventDefault();

      const cards = grid.querySelectorAll('li');

      cards.forEach(function (card) {
        grid.appendChild(card.cloneNode(true));
      });
    });
  }

  const backToTopBtn = document.querySelector('.back-to-top');

  if (backToTopBtn) {
    const toggleBackToTop = function () {
      if (window.scrollY > 400) {
        backToTopBtn.classList.add('is-visible');
      } else {
        backToTopBtn.classList.remove('is-visible');
      }
    };

    toggleBackToTop();
    window.addEventListener('scroll', toggleBackToTop);

    backToTopBtn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
});
