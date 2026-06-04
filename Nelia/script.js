document.addEventListener('DOMContentLoaded', function () {

  // ── Year in footer ──
  document.getElementById('footer-year').textContent = new Date().getFullYear();

  // ── Dark / Light toggle ──
  const toggleBtn   = document.getElementById('darkToggle');
  const footerMode  = document.querySelector('.footer-mode');

  function updateFooter(isLight) {
    footerMode.textContent = isLight
      ? '☀️ Currently in Light Mode'
      : '🌙 Currently in Dark Mode';
  }

  // Default state
  updateFooter(false);

  toggleBtn.addEventListener('click', function () {
    const isLight = document.body.classList.toggle('light-mode');

    toggleBtn.textContent = isLight ? '☀️ Light Mode' : '🌙 Dark Mode';
    updateFooter(isLight);
  });

});
