document.addEventListener('DOMContentLoaded', function () {
  var grid = document.querySelector('.bento__grid');
  var loadMoreBtn = document.querySelector('.load-more__btn');

  if (grid && loadMoreBtn) {
    loadMoreBtn.addEventListener('click', function (event) {
      event.preventDefault();

      var cards = grid.querySelectorAll('li');

      cards.forEach(function (card) {
        grid.appendChild(card.cloneNode(true));
      });
    });
  }

  var backToTopBtn = document.querySelector('.back-to-top');

  if (backToTopBtn) {
    var toggleBackToTop = function () {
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
