document.querySelectorAll('[data-year]').forEach(el => {
  el.textContent = new Date().getFullYear();
});

const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', function (event) {
    event.preventDefault();
    const status = document.getElementById('formStatus');
    status.textContent = 'Terima kasih! Borang berjaya diisi sebagai demo. Untuk menerima mesej sebenar, borang perlu disambungkan kepada servis e-mel.';
    status.classList.add('success');
    contactForm.reset();
  });
}
