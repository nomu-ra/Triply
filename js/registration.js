document.addEventListener('DOMContentLoaded', function () {
  const emailInput = document.getElementById('loginEmail');
  const passwordInput = document.getElementById('loginPassword');
  const submitBtn = document.getElementById('loginSubmit');

  if (emailInput && passwordInput && submitBtn) {
    const toggleSubmit = function () {
      const isFilled = emailInput.value.trim() !== '' && passwordInput.value.trim() !== '';
      submitBtn.disabled = !isFilled;
    };

    emailInput.addEventListener('input', toggleSubmit);
    passwordInput.addEventListener('input', toggleSubmit);
  }
});
