/**
 * contact.js — copy-to-clipboard for the email address.
 *
 * Uses the async Clipboard API where available and falls back to a hidden
 * textarea with execCommand for older or non-secure contexts. Feedback is
 * announced through a polite live region so screen-reader users hear the
 * result, and the button label reverts after a short delay.
 */

export function initCopyEmail() {
  const button = document.getElementById('copyEmail');
  const status = document.getElementById('copyStatus');
  if (!button) return;

  const email = button.dataset.email || 'akbaralillc02@gmail.com';
  const label = button.querySelector('.copy-btn__label');
  const originalLabel = label ? label.textContent : 'Copy address';
  let resetTimer = null;

  function announce(message, isError = false) {
    if (!status) return;
    status.textContent = message;
    status.style.color = isError ? 'var(--accent)' : 'var(--ok)';
  }

  function feedback(success) {
    if (label) label.textContent = success ? 'Copied' : 'Press Ctrl+C';
    button.classList.toggle('is-copied', success);

    announce(
      success
        ? `Email address copied to clipboard: ${email}`
        : `Could not copy automatically. The address is ${email}`,
      !success
    );

    window.clearTimeout(resetTimer);
    resetTimer = window.setTimeout(() => {
      if (label) label.textContent = originalLabel;
      button.classList.remove('is-copied');
      announce('');
    }, 2600);
  }

  /** Legacy fallback for browsers without the async clipboard API. */
  function legacyCopy(text) {
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.top = '-1000px';
    area.style.opacity = '0';
    document.body.appendChild(area);

    area.select();
    area.setSelectionRange(0, text.length);

    let ok = false;
    try {
      ok = document.execCommand('copy');
    } catch {
      ok = false;
    }

    document.body.removeChild(area);
    return ok;
  }

  button.addEventListener('click', async () => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(email);
        feedback(true);
        return;
      }
      feedback(legacyCopy(email));
    } catch {
      feedback(legacyCopy(email));
    }
  });
}
