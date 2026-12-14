// Кнопка "В избранное" на карточках: клик закрашивает сердечко,
// повторный клик снова делает его пустым. Переход по ссылке карточки
// при этом не происходит.
// Обработчик висит на всём документе, поэтому работает и для карточек,
// которые добавляются позже (кнопка "Загрузить еще", фильтр идей).
document.addEventListener('click', function (event) {
  var like = event.target.closest('.bento-card__like, .media-card__like, .hotel-card__like');

  if (!like) {
    return;
  }

  event.preventDefault();

  var icon = like.querySelector('img');
  var isActive = like.classList.toggle('is-active');

  if (isActive) {
    icon.src = icon.src.replace('icon-heart-card.svg', 'icon-heart-card-active.svg');
  } else {
    icon.src = icon.src.replace('icon-heart-card-active.svg', 'icon-heart-card.svg');
  }

  like.setAttribute('aria-pressed', isActive);
});
