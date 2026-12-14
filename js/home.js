document.addEventListener('DOMContentLoaded', function () {
  // Карусели "Популярные направления" и "Вдохновись идеями для поездок"
  // (функция initCarousel находится в carousel.js)
  initCarousel('.destinations__list', '.destinations__arrow--prev', '.destinations__arrow--next');
  initCarousel('.trips__list', '.trips__arrow--prev', '.trips__arrow--next');

  // Фильтр "Вдохновись идеями для поездок": клик по вкладке "Приключения"
  // подменяет карточки на карточки-пустышки (без реальных фото — вставьте
  // свои картинки позже), остальные вкладки возвращают исходные карточки.
  var filterTabs = document.querySelectorAll('.trips__filters .btn');
  var tripsList = document.querySelector('.trips__list');

  if (filterTabs.length && tripsList) {
    var defaultListHTML = tripsList.innerHTML;
    var placeholderCard =
      '<li>' +
        '<div class="media-card media-card--lg">' +
          '<img src="img/icons/placeholder-card.svg" alt="Пустая карточка" class="media-card__image">' +
          '<span class="media-card__overlay"></span>' +
          '<span class="media-card__like" role="button" aria-label="В избранное" aria-pressed="false">' +
            '<img src="img/icons/icon-heart-card.svg" alt="" class="media-card__like-icon">' +
          '</span>' +
          '<span class="media-card__body">' +
            '<span class="media-card__title">Название</span>' +
            '<span class="media-card__subtitle">Инфо</span>' +
          '</span>' +
        '</div>' +
      '</li>';

    filterTabs.forEach(function (tab) {
      tab.addEventListener('click', function (event) {
        event.preventDefault();

        filterTabs.forEach(function (btn) {
          btn.classList.remove('btn--primary');
          btn.classList.add('btn--outline');
        });
        tab.classList.remove('btn--outline');
        tab.classList.add('btn--primary');

        if (tab.dataset.filter === 'adventures') {
          tripsList.innerHTML = placeholderCard + placeholderCard + placeholderCard;
        } else {
          tripsList.innerHTML = defaultListHTML;
        }
      });
    });
  }
});
