// Website forms: any <form data-email-form> is emailed to us through Web3Forms (web3forms.com).
// Field names become the labels in the email; data-key is the Web3Forms access key (it decides the recipient),
// data-subject the subject line and data-to the address shown if sending fails.
(() => {
  const ENDPOINT = 'https://api.web3forms.com/submit';

  document.querySelectorAll('form[data-email-form]').forEach((form) => {
    const button = form.querySelector('button[type="submit"]');
    const status = form.querySelector('.form-status');
    const buttonLabel = button.textContent;

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const fields = Object.fromEntries(new FormData(form));

      button.disabled = true;
      button.textContent = 'Sending\u2026';
      status.textContent = '';

      try {
        const response = await fetch(ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ ...fields, access_key: form.dataset.key, subject: form.dataset.subject }),
          signal: AbortSignal.timeout(20000),
        });
        const result = await response.json();
        if (!response.ok || !result.success) throw new Error(result.message);

        form.reset();
        status.textContent = 'Thanks! We\u2019ll be in touch soon';
      } catch {
        status.textContent = `Something went wrong. Please email us at ${form.dataset.to}`;
      } finally {
        button.disabled = false;
        button.textContent = buttonLabel;
      }
    });
  });
})();
