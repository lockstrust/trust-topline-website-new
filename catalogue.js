(() => {
  const form = document.getElementById('catalogueLeadForm');
  const status = document.getElementById('formStatus');
  const success = document.getElementById('downloadSuccess');
  const submit = document.getElementById('leadSubmit');
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
  if (!form) return;
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    status.textContent = '';
    if (!form.reportValidity()) return;
    const data = Object.fromEntries(new FormData(form).entries());
    data._subject = 'TRUST TOPLINE catalogue request';
    data._template = 'table';
    data._captcha = 'false';
    submit.disabled = true;
    submit.textContent = 'Submitting…';
    try {
      const response = await fetch('https://formsubmit.co/ajax/lockstrust@gmail.com', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(data)
      });
      const result = await response.json();
      if (!response.ok || result.success !== 'true') throw new Error(result.message || 'Submission could not be confirmed.');
      status.textContent = 'Your details have been submitted successfully.';
      success.hidden = false;
      success.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      form.querySelectorAll('input').forEach(input => input.disabled = true);
      submit.hidden = true;
    } catch (error) {
      status.textContent = 'We could not submit your details right now. Please try again, or contact us on WhatsApp at +91 98219 77565.';
      submit.disabled = false;
      submit.textContent = 'Try submitting again ↗';
    }
  });
})();