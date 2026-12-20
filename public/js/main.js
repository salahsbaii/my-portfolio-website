// Frontend interactions. Add new features here (or split into more files later).

document.addEventListener('DOMContentLoaded', () => {
  initMobileNav();
  initProfileFallback();
  initContactForm();
});

function initContactForm() {
  const form = document.querySelector('[data-contact-form]');
  const status = document.querySelector('#contact-form-status');
  const submitButton = form?.querySelector('button[type="submit"]');

  if (!form || !status || !submitButton) return;

  form.addEventListener('submit', async (event) => {
    event.preventDefault();

    if (!form.reportValidity()) return;

    submitButton.disabled = true;
    form.setAttribute('aria-busy', 'true');
    setContactStatus(status, 'loading', 'Sending your message...');

    try {
      const response = await fetch(form.action, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });

      const result = await response.json().catch(() => null);

      if (!response.ok || !result?.saved) {
        throw new Error(
          result?.error || 'Unable to send your message. Please try again later.',
        );
      }

      form.reset();

      if (result.notificationSent) {
        setContactStatus(status, 'success', result.message);
      } else {
        setContactStatus(status, 'warning', result.message);
      }
    } catch (error) {
      setContactStatus(
        status,
        'error',
        error.message || 'Unable to send your message. Please try again later.',
      );
    } finally {
      submitButton.disabled = false;
      form.removeAttribute('aria-busy');
    }
  });
}

function setContactStatus(status, state, message) {
  status.dataset.state = state;
  status.textContent = message;
  status.hidden = false;
}

function initProfileFallback() {
  const portrait = document.querySelector('.hero__portrait');
  const image = portrait?.querySelector('img');

  if (!portrait || !image) return;

  const showFallback = () => {
    portrait.classList.add('has-fallback');
  };

  image.addEventListener('error', showFallback);

  if (image.complete && image.naturalWidth === 0) {
    showFallback();
  }
}

// Opens and closes the navigation menu on small screens.
function initMobileNav() {
  const navbar = document.querySelector('.navbar');
  const toggle = document.querySelector('.navbar__toggle');
  const links = document.querySelector('.navbar__links');

  if (!navbar || !toggle || !links) return;

  const isOpen = () => links.classList.contains('is-open');

  const setOpen = (open) => {
    links.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
  };

  toggle.addEventListener('click', () => setOpen(!isOpen()));

  // Close after choosing a link.
  links.addEventListener('click', (event) => {
    if (event.target.closest('a')) setOpen(false);
  });

  // Close with the Escape key and give focus back to the menu button.
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && isOpen()) {
      setOpen(false);
      toggle.focus();
    }
  });

  // Close when clicking anywhere outside the navbar.
  document.addEventListener('click', (event) => {
    if (isOpen() && !event.target.closest('.navbar')) setOpen(false);
  });

  // Reset when the layout switches to the inline desktop/tablet navbar.
  // 640px must match the tablet breakpoint in style.css.
  window.matchMedia('(min-width: 640px)').addEventListener('change', (event) => {
    if (event.matches) setOpen(false);
  });
}
