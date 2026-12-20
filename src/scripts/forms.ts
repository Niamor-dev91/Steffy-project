import { withBase } from '../lib/url';

// Gestion unifiée des formulaires.
// - Si data-endpoint est défini : envoi AJAX (Formspree, Web3Forms, Getform…) puis redirection /merci/.
// - Sinon : ouverture d'un e-mail pré-rempli vers l'adresse de contact (aucune donnée perdue).
const forms = document.querySelectorAll<HTMLFormElement>('form[data-form]');
// Messages traduits (injectés par la page dans <script id="ax-ui">)
const UI: Record<string, string> = JSON.parse(document.getElementById('ax-ui')?.textContent || '{}');
const fill = (s: string, v: Record<string, string | number>) => s.replace(/\{(\w+)\}/g, (_, k) => String(v[k] ?? ''));

// Pré-remplissage depuis l'URL (?sujet=…)
const params = new URLSearchParams(location.search);
forms.forEach((form) => {
  const sujet = params.get('sujet');
  const subj = form.querySelector<HTMLInputElement>('[name="sujet"]');
  if (sujet && subj && !subj.value) subj.value = sujet;
});

// --- Validation en ligne, messages traduits, accessible (aria-invalid + aria-describedby) ---
type Field = HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement;
let uid = 0;

function messageFor(el: Field): string {
  const v = el.validity;
  if (v.valueMissing) {
    if (el instanceof HTMLInputElement && el.type === 'radio') return UI.chooseOption;
    if (el instanceof HTMLInputElement && el.type === 'date') return UI.chooseDate;
    return UI.required;
  }
  if (v.typeMismatch && el instanceof HTMLInputElement && el.type === 'email') return UI.invalidEmail;
  if (v.tooShort) return fill(UI.tooShort, { n: (el as HTMLTextAreaElement).minLength });
  if (v.rangeUnderflow) return UI.futureDate;
  return el.validationMessage;
}

function errorHost(el: Field): HTMLElement {
  // Groupe de boutons radio : un seul message pour le groupe
  if (el instanceof HTMLInputElement && el.type === 'radio') return (el.closest('fieldset') ?? el.parentElement!) as HTMLElement;
  return (el.closest('.field') ?? el.parentElement!) as HTMLElement;
}

function showError(el: Field, show: boolean) {
  const host = errorHost(el);
  let msg = host.querySelector<HTMLElement>(':scope > .field-error');
  const group = el instanceof HTMLInputElement && el.type === 'radio'
    ? [...host.querySelectorAll<HTMLInputElement>(`input[name="${el.name}"]`)]
    : [el];
  if (show) {
    if (!msg) {
      msg = document.createElement('p');
      msg.className = 'field-error';
      msg.id = `err-${++uid}`;
      host.append(msg);
    }
    msg.textContent = messageFor(el);
    group.forEach((g) => {
      g.setAttribute('aria-invalid', 'true');
      const ids = new Set((g.getAttribute('aria-describedby') ?? '').split(' ').filter(Boolean));
      ids.add(msg!.id);
      g.setAttribute('aria-describedby', [...ids].join(' '));
    });
  } else {
    group.forEach((g) => g.removeAttribute('aria-invalid'));
    msg?.remove();
  }
}

function validate(form: HTMLFormElement): Field | null {
  let first: Field | null = null;
  form.querySelectorAll<Field>('input:not([type=hidden]):not(.hp), textarea, select').forEach((el) => {
    const ok = el.checkValidity();
    showError(el, !ok);
    if (!ok && !first) first = el;
  });
  return first;
}

forms.forEach((form) => {
  form.noValidate = true; // on remplace les bulles natives par nos messages
  form.addEventListener('focusout', (e) => {
    const el = e.target as Field;
    if (!el.matches?.('input, textarea, select') || (el as HTMLInputElement).type === 'radio') return;
    if (el.value || el.getAttribute('aria-invalid')) showError(el, !el.checkValidity());
  });
  form.addEventListener('input', (e) => {
    const el = e.target as Field;
    if (el.getAttribute?.('aria-invalid') && el.checkValidity()) showError(el, false);
  });
  form.addEventListener('change', (e) => {
    const el = e.target as Field;
    if ((el as HTMLInputElement).type === 'radio' && el.checkValidity()) showError(el, false);
  });
});

forms.forEach((form) => {
  const status = form.querySelector<HTMLElement>('[data-status]');
  const btn = form.querySelector<HTMLButtonElement>('button[type="submit"]');
  const setStatus = (state: 'ok' | 'error' | '', msg: string) => {
    if (!status) return;
    status.hidden = !msg;
    status.dataset.state = state;
    status.textContent = msg;
  };

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const invalid = validate(form);
    if (invalid) {
      invalid.focus();
      setStatus('error', UI.fixFields);
      return;
    }
    setStatus('', '');
    const data = new FormData(form);
    if (data.get('_gotcha')) return; // pot de miel anti-spam

    const endpoint = form.dataset.endpoint;
    const label = form.dataset.subject || 'Demande depuis le site';

    // Repli : e-mail pré-rempli dans la messagerie du visiteur (aucune demande perdue)
    const openMail = () => {
      const lines: string[] = [];
      form.querySelectorAll<HTMLElement>('[data-label]').forEach((el) => {
        const name = (el as HTMLInputElement).name;
        const vals = data.getAll(name).map(String).filter(Boolean);
        if (vals.length) lines.push(`${el.dataset.label} : ${vals.join(', ')}`);
      });
      const extra = form.dataset.summary ? `\n\n${document.querySelector(form.dataset.summary)?.textContent?.trim() ?? ''}` : '';
      const subject = `${label}${data.get('sujet') ? ' — ' + data.get('sujet') : ''}`;
      location.href = `mailto:${form.dataset.mailto}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\n') + extra)}`;
      setStatus('ok', UI.mailOpened);
    };

    if (!endpoint) {
      openMail();
      return;
    }

    btn?.setAttribute('disabled', '');
    btn?.setAttribute('aria-busy', 'true');
    setStatus('', '');
    try {
      data.append('subject', label);
      const res = await fetch(endpoint, { method: 'POST', body: data, headers: { Accept: 'application/json' } });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      location.href = form.dataset.thanks || withBase('/merci/');
    } catch {
      // Service d'envoi injoignable : on bascule sur la messagerie du visiteur
      openMail();
    } finally {
      btn?.removeAttribute('disabled');
      btn?.removeAttribute('aria-busy');
    }
  });
});
