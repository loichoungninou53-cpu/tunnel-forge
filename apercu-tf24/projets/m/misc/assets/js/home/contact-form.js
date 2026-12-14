// Contact form -> email via EmailJS (https://www.emailjs.com).
// Fill in the values below from the EmailJS dashboard. The public key is
// meant to be public; restrict it to this domain under Account -> Security.
//
// The template sends the notification to me; the confirmation to the visitor
// is its linked Auto-Reply in the EmailJS dashboard, so the code sends only
// the one. The template receives: first_name, last_name, name, company, email,
// message, services (e.g. "UX Design, Web Development") and project_size
// (e.g. "Small project (from €1,500)").
const EMAILJS_PUBLIC_KEY = 'f7G-WWInszKCe-eFH';
const EMAILJS_SERVICE_ID = 'service_2pu3q87';
const EMAILJS_TEMPLATE_ID = 'template_h2dzhbh';

(() => {
  const form = document.getElementById('contact-form');
  if (!form) return;

  // blockHeadless refuses automated browsers (rejects with status 451);
  // limitRate allows one enquiry per 10s per browser (rejects with status 429)
  if (window.emailjs) {
    emailjs.init({
      publicKey: EMAILJS_PUBLIC_KEY,
      blockHeadless: true,
      limitRate: { id: 'contact-form', throttle: 10000 },
    });
  }

  const button = form.querySelector('.cform__submit');
  const label = form.querySelector('.cform__submit-label');
  const status = form.querySelector('.cform__status');
  const idleLabel = label.textContent;

  // The button animates through its states with classes (site.css, "Send
  // button"): .is-sending while EmailJS works, .is-sent for a moment after,
  // .is-error for a short shake. It stays disabled until it has settled.
  const SENT_HOLD = 3200;
  const flashSent = () => {
    button.classList.remove('is-sending');
    button.classList.add('is-sent');
    setTimeout(() => {
      button.classList.remove('is-sent');
      button.disabled = false;
    }, SENT_HOLD);
  };

  const setStatus = (text, kind) => {
    status.textContent = text;
    status.classList.toggle('is-success', kind === 'success');
    status.classList.toggle('is-error', kind === 'error');
  };

  // MARK: Validation — the form is novalidate, so these messages replace the
  // browser's own bubbles. Each rule returns an error message, or '' if fine.
  const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  const MESSAGE_MIN = 10;
  const rules = {
    first_name: (v) => (v ? '' : 'Indiquez votre prénom.'),
    email: (v) => {
      if (!v) return 'Indiquez votre adresse e-mail.';
      if (!EMAIL_RE.test(v)) return 'Cette adresse e-mail semble incorrecte. Vérifiez le @ ou une faute de frappe.';
      return '';
    },
    message: (v) => {
      if (!v) return 'Parlez-nous un peu de votre projet.';
      if (v.length < MESSAGE_MIN) return `Un peu plus de détails aideraient : au moins ${MESSAGE_MIN} caractères.`;
      return '';
    },
  };

  // Shows or clears one field's error; returns true when the field is valid.
  const validateField = (input) => {
    const message = rules[input.name](input.value.trim());
    const error = document.getElementById(input.getAttribute('aria-describedby'));
    input.closest('.cfield').classList.toggle('is-invalid', !!message);
    input.setAttribute('aria-invalid', message ? 'true' : 'false');
    error.textContent = message;
    return !message;
  };

  const fields = Object.keys(rules).map((name) => form.elements[name]);
  fields.forEach((input) => {
    // check when the visitor leaves a field they typed in, not while they
    // are still typing it the first time
    input.addEventListener('blur', () => {
      if (input.value.trim()) validateField(input);
    });
    // once a field shows an error, clear it as soon as the input is fixed
    input.addEventListener('input', () => {
      if (input.getAttribute('aria-invalid') !== 'true') return;
      validateField(input);
      // drop the "Corrigez…" line once nothing is highlighted any more
      if (!form.querySelector('.cfield.is-invalid')) setStatus('', null);
    });
  });

  // the pricing buttons pre-select their size in the dropdown on the way down
  const sizeSelect = form.elements.project_size;
  document.querySelectorAll('[data-project-size]').forEach((btn) => {
    btn.addEventListener('click', () => { sizeSelect.value = btn.dataset.projectSize; });
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const invalid = fields.filter((input) => !validateField(input));
    if (invalid.length) {
      setStatus(invalid.length === 1 ? 'Corrigez le champ signalé.' : 'Corrigez les champs signalés.', 'error');
      invalid[0].focus();
      return;
    }

    // the CDN script was blocked or failed to load
    if (!window.emailjs) {
      setStatus('Le formulaire n’a pas pu se charger. Actualisez la page et réessayez.', 'error');
      return;
    }

    const data = new FormData(form);
    // send the visible card names rather than the checkbox values
    const services = Array.from(form.querySelectorAll('input[name="service"]:checked'))
      .map((cb) => cb.closest('.cservice__card').querySelector('.cservice__name').textContent.trim());
    // send the visible option text rather than the value
    const size = form.elements.project_size;
    const projectSize = size.value ? size.selectedOptions[0].textContent.trim() : 'Non précisé';
    const first = data.get('first_name').trim();
    const last = data.get('last_name').trim();

    button.disabled = true;
    button.classList.remove('is-error');
    button.classList.add('is-sending');
    setStatus('', null);

    const params = {
      first_name: first,
      last_name: last,
      name: [first, last].filter(Boolean).join(' '),
      company: data.get('company').trim() || '-',
      email: data.get('email').trim(),
      message: data.get('message').trim(),
      services: services.length ? services.join(', ') : 'Non précisé',
      project_size: projectSize,
    };

    try {
      await new Promise((r) => setTimeout(r, 900)); void params;
      form.reset();
      fields.forEach((input) => input.removeAttribute('aria-invalid'));
      // reset() unticks "Not sure yet" but leaves the other cards locked
      form.querySelectorAll('input[name="service"]').forEach((cb) => { cb.disabled = false; });
      setStatus('Merci ! Page de démonstration : aucun message n’a réellement été envoyé.', 'success');
      flashSent();
    } catch (err) {
      console.error('EmailJS send failed', err);
      setStatus(err?.status === 429
        ? 'Message déjà envoyé. Patientez quelques secondes avant d’en envoyer un autre.'
        : 'Une erreur est survenue. Réessayez dans un instant.', 'error');
      // on success flashSent() restores these once "Sent" has shown
      button.classList.remove('is-sending');
      button.classList.add('is-error');
      setTimeout(() => button.classList.remove('is-error'), 600);
      button.disabled = false;
    }
  });
})();
