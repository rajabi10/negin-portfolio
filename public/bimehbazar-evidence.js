(() => {
  const dialog = document.getElementById('bb-evidence-dialog');
  if (!dialog || typeof dialog.showModal !== 'function') return;
  const title = dialog.querySelector('#bb-dialog-title');
  const body = dialog.querySelector('.bb-dialog-body');
  const labels = document.documentElement.lang === 'fa'
    ? { fit: 'نمایش کامل تصویر', zoom: 'بزرگ‌نمایی تصویر' }
    : { fit: 'Fit image', zoom: 'Zoom image' };
  let opener;
  let previousOverflow;

  document.querySelectorAll('[data-evidence]').forEach(button => {
    const template = document.getElementById(`bb-evidence-${button.dataset.evidence}`);
    if (!(template instanceof HTMLTemplateElement)) return;
    button.disabled = false;
    button.setAttribute('aria-haspopup', 'dialog');
    button.setAttribute('aria-controls', dialog.id);
    button.addEventListener('click', () => {
      opener = button;
      title.textContent = template.dataset.title;
      const content = template.content.cloneNode(true);
      content.querySelectorAll('img').forEach(image => { image.loading = 'eager'; });
      body.replaceChildren(content);
      previousOverflow = document.body.style.overflow;
      dialog.showModal();
      document.body.style.overflow = 'hidden';
      body.scrollTop = 0;
    });
  });

  body.addEventListener('click', event => {
    const button = event.target.closest('[data-image-zoom]');
    if (!button) return;
    const viewport = button.closest('figure').querySelector('.bb-artifact-viewport');
    const zoomed = viewport.classList.toggle('is-zoomed');
    button.setAttribute('aria-pressed', String(zoomed));
    button.textContent = zoomed ? labels.fit : labels.zoom;
    viewport.scrollLeft = 0;
    viewport.scrollTop = 0;
  });

  dialog.querySelector('.bb-dialog-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('keydown', event => {
    if (event.key !== 'Tab') return;
    const controls = [...dialog.querySelectorAll('button:not(:disabled), a[href], [tabindex]:not([tabindex="-1"])')].filter(element => element.getClientRects().length);
    const first = controls[0];
    const last = controls[controls.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const bounds = dialog.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
  });
  dialog.addEventListener('close', () => {
    document.body.style.overflow = previousOverflow;
    body.replaceChildren();
    if (opener?.isConnected) opener.focus({ preventScroll: true });
  });
})();
