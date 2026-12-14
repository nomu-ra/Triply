document.addEventListener('click', function (event) {
  const like = event.target.closest('.bento-card__like, .media-card__like, .hotel-card__like');

  if (!like) {
    return;
  }

  event.preventDefault();

  const icon = like.querySelector('img');
  const isActive = like.classList.toggle('is-active');

  if (isActive) {
    icon.src = icon.src.replace('icon-heart-card.svg', 'icon-heart-card-active.svg');
  } else {
    icon.src = icon.src.replace('icon-heart-card-active.svg', 'icon-heart-card.svg');
  }

  like.setAttribute('aria-pressed', isActive);
});
