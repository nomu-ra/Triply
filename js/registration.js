// Кнопка "Войти" становится активной, только когда заполнены оба поля —
// почта и пароль.
document.addEventListener('DOMContentLoaded', function () {
  var emailInput = document.getElementById('loginEmail');
  var passwordInput = document.getElementById('loginPassword');
  var submitBtn = document.getElementById('loginSubmit');

  if (emailInput && passwordInput && submitBtn) {
    var toggleSubmit = function () {
      var isFilled = emailInput.value.trim() !== '' && passwordInput.value.trim() !== '';
      submitBtn.disabled = !isFilled;
    };

    emailInput.addEventListener('input', toggleSubmit);
    passwordInput.addEventListener('input', toggleSubmit);
  }
});
