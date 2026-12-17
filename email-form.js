// Website forms: any <form data-email-form> is emailed to us through FormSubmit (formsubmit.co).
// Field names become the labels in the email; data-to is the recipient and data-subject the subject line.
(() => {
  const ENDPOINT = 'https://formsubmit.co/ajax/';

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
        const response = await fetch(ENDPOINT + form.dataset.to, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ ...fields, _subject: form.dataset.subject, _template: 'table' }),
        });
        const result = await response.json();
        // FormSubmit reports success as the string "true".
        if (!response.ok || String(result.success) !== 'true') throw new Error(result.message);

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
