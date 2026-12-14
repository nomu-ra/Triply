
document.addEventListener('DOMContentLoaded', function () {
  // Карусели
  initCarousel(
    '.destinations__list',
    '.destinations__arrow--prev',
    '.destinations__arrow--next'
  );

  initCarousel(
    '.trips__list',
    '.trips__arrow--prev',
    '.trips__arrow--next'
  );

  // Фильтрация карточек
  const filterTabs = document.querySelectorAll('.trips__filters .btn');
  const tripsCards = document.querySelectorAll('.trips__list > li');

  if (filterTabs.length && tripsCards.length) {
    filterTabs.forEach(function (tab) {
      tab.addEventListener('click', function (event) {
        event.preventDefault();

        const selectedCategory = tab.dataset.filter;

        // Обновление активной кнопки
        filterTabs.forEach(function (button) {
          button.classList.remove('btn--primary');
          button.classList.add('btn--outline');
        });

        tab.classList.remove('btn--outline');
        tab.classList.add('btn--primary');

        // Отображение подходящих карточек
        tripsCards.forEach(function (card) {
          const categories = card.dataset.category.split(' ');

          if (
            selectedCategory === 'all' ||
            categories.includes(selectedCategory)
          ) {
            card.style.display = '';
          } else {
            card.style.display = 'none';
          }
        });
      });
    });
  }
});
