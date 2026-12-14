// Кнопка "Загрузить ещё": дублирует уже существующие карточки направлений
// и добавляет их в конец сетки — так страницу можно вертикально пролистывать.
document.addEventListener('DOMContentLoaded', function () {
  var grid = document.querySelector('.bento__grid');
  var loadMoreBtn = document.querySelector('.load-more__btn');

  if (grid && loadMoreBtn) {
    loadMoreBtn.addEventListener('click', function (event) {
      event.preventDefault();

      // Берём копию текущего набора карточек (без ссылок на уже добавленные клоны)
      var cards = grid.querySelectorAll('li');

      cards.forEach(function (card) {
        grid.appendChild(card.cloneNode(true));
      });
    });
  }

  // Кнопка "наверх": появляется после прокрутки страницы вниз, по клику
  // плавно возвращает наверх.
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
