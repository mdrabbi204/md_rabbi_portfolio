const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const RULES = {
  name: (v) => (v ? '' : 'Enter your name.'),
  email: (v) => (!v ? 'Enter your email address.' : EMAIL.test(v) ? '' : 'Enter a complete email address, like name@example.com.'),
  subject: (v) => (v ? '' : 'Enter a subject.'),
  message: (v) => (!v ? 'Write a message.' : v.length < 10 ? 'Add a little more detail (at least 10 characters).' : ''),
};

function initCopy() {
  const button = document.getElementById('copyEmail');
  const status = document.getElementById('copyStatus');
  let timer;
  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(button.dataset.email);
      button.classList.add('is-done');
      status.textContent = 'Copied';
    } catch {
      status.textContent = 'Copy failed. Select the address instead.';
    }
    clearTimeout(timer);
    timer = setTimeout(() => { button.classList.remove('is-done'); status.textContent = ''; }, 2500);
  });
}

function initForm() {
  const form = document.getElementById('contactForm');
  const status = document.getElementById('formStatus');
  const submit = form.querySelector('[type="submit"]');
  const label = submit.querySelector('span');
  const idleLabel = label.textContent;
  const { endpoint, email } = form.dataset;
  const fields = Object.keys(RULES).map((id) => document.getElementById(id));

  const validate = (field) => {
    const message = RULES[field.id](field.value.trim());
    const error = document.getElementById(`${field.id}-error`);
    error.textContent = message;
    error.hidden = !message;
    if (message) field.setAttribute('aria-invalid', 'true');
    else field.removeAttribute('aria-invalid');
    return !message;
  };

  const report = (message, isError = false) => {
    status.textContent = message;
    status.classList.toggle('is-error', isError);
    status.hidden = false;
  };

  fields.forEach((field) => {
    field.addEventListener('blur', () => { if (field.value.trim()) validate(field); });
    field.addEventListener('input', () => { if (field.hasAttribute('aria-invalid')) validate(field); });
  });

  const openEmailApp = (values) => {
    const body = `${values.message}\n\n${values.name}\n${values.email}`;
    location.href = `mailto:${email}?subject=${encodeURIComponent(values.subject)}&body=${encodeURIComponent(body)}`;
    report(`Your email app should open with the message filled in. Press send there to finish. If nothing opens, write to ${email}.`);
  };

  const send = async (values) => {
    submit.setAttribute('aria-disabled', 'true');
    label.textContent = 'Sending…';
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
        signal: AbortSignal.timeout(15000),
      });
      if (!response.ok) throw new Error(String(response.status));
      form.reset();
      report('Message sent. I will reply to the address you gave.');
    } catch {
      report(`Your message was not sent. Your text is still here, so try again or write to ${email}.`, true);
    } finally {
      submit.removeAttribute('aria-disabled');
      label.textContent = idleLabel;
    }
  };

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (submit.getAttribute('aria-disabled') === 'true') return;
    const invalid = fields.filter((field) => !validate(field));
    if (invalid.length) {
      invalid[0].focus();
      return;
    }
    const values = Object.fromEntries([...new FormData(form)].map(([key, value]) => [key, value.trim()]));
    if (endpoint) send(values);
    else openEmailApp(values);
  });
}

export function initContact() {
  initCopy();
  initForm();
}
