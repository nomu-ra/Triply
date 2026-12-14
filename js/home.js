document.addEventListener('DOMContentLoaded', function () {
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

  const filterTabs = document.querySelectorAll('.trips__filters .btn');
  const tripsCards = document.querySelectorAll('.trips__list > li');

  if (filterTabs.length && tripsCards.length) {
    filterTabs.forEach(function (tab) {
      tab.addEventListener('click', function (event) {
        event.preventDefault();

        const selectedCategory = tab.dataset.filter;

        filterTabs.forEach(function (button) {
          button.classList.remove('btn--primary');
          button.classList.add('btn--outline');
        });

        tab.classList.remove('btn--outline');
        tab.classList.add('btn--primary');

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

  const searchForm = document.querySelector('.search-form');
  const searchInput = document.querySelector('.search-form__input');

  if (searchForm && searchInput) {
    searchForm.addEventListener('submit', function (event) {
      event.preventDefault();

      const query = searchInput.value
        .trim()
        .toLowerCase()
        .replace(/ё/g, 'е');

      if (
        query === 'рим' ||
        query === 'рим, италия' ||
        query === 'рим италия' ||
        query === 'rome'
      ) {
        window.location.href = 'pages/destination.html';
      } else if (query !== '') {
        alert('Такое направление пока не найдено.');
      }
    });
  }
});
