(() => {
  const form = document.getElementById('inquiry-form');
  const button = document.getElementById('inquiry-submit');
  const status = document.getElementById('inquiry-status');
  const endpoint = form.getAttribute('action');
  const isConfigured = /^https:\/\/formsubmit\.co\/[^/?#\s]+$/.test(endpoint || '');

  // Keep local previews on the local thank-you page after FormSubmit responds.
  if (['localhost', '127.0.0.1', '[::1]'].includes(window.location.hostname)) {
    document.getElementById('inquiry-next').value = new URL('thank-you/', window.location.href).href;
  }

  const interest = document.getElementById('inquiry-interest');
  const seatsField = document.getElementById('inquiry-seats-field');
  const seats = document.getElementById('inquiry-seats');
  const teamField = document.getElementById('inquiry-team-size-field');
  const teamSize = document.getElementById('inquiry-team-size');
  function updateBetaSeats() {
    const isBeta = interest.value === 'Beta seat request';
    seatsField.hidden = !isBeta;
    teamField.hidden = isBeta;
    teamSize.disabled = isBeta;
    seats.disabled = !isBeta;
    seats.required = isBeta;
    if (!isBeta) seats.value = '';
  }
  interest.addEventListener('change', updateBetaSeats);
  updateBetaSeats();

  button.disabled = !isConfigured;

  if (!isConfigured) {
    status.textContent = 'This form is not accepting requests yet. Please check back soon.';
    status.hidden = false;
  }

  form.addEventListener('submit', (event) => {
    if (!isConfigured) {
      event.preventDefault();
    }
  });
})();
