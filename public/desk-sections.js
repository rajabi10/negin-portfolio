(() => {
  const fa = document.documentElement.lang === 'fa';
  const say = (en, persian) => fa ? persian : en;
  const clockFormat = new Intl.DateTimeFormat(fa ? 'fa-IR' : 'en-GB', {
    timeZone: 'Asia/Tehran', hour: '2-digit', minute: '2-digit', hourCycle: 'h23'
  });
  const hourFormat = new Intl.DateTimeFormat('en-GB', {timeZone:'Asia/Tehran', hour:'2-digit',hourCycle:'h23'});
  function updateClock() {
    const now = new Date();
    const hour = Number(hourFormat.format(now));
    document.querySelectorAll('[data-tehran-clock]').forEach(el => { el.textContent = clockFormat.format(now); });
    document.querySelectorAll('[data-tehran-status]').forEach(el => {
      el.textContent = hour >= 9 && hour < 23 ? say('Likely online','احتمالاً آنلاین') : say('Outside usual hours','بیرون از ساعات معمول');
    });
  }
  updateClock();
  setInterval(updateClock, 30000);
  window.addEventListener('hashchange',updateClock);
  document.addEventListener('click', async event => {
    const draft = event.target.closest('[data-email-draft]');
    if (draft) {
      const fields = new FormData(draft.closest('form'));
      const contact = [fields.get('name'), fields.get('email'), fields.get('phone')].filter(Boolean).join(' · ');
      const body = [fields.get('message'), contact].filter(Boolean).join('\n\n');
      const query = 'subject=' + encodeURIComponent(fields.get('subject') || '') + '&body=' + encodeURIComponent(body);
      draft.href = draft.href.split('?')[0] + '?' + query;
      return;
    }
    const button = event.target.closest('[data-contact-copy]');
    if (!button) return;
    const status = button.closest('section').querySelector('[data-copy-status]');
    try {
      await navigator.clipboard.writeText(button.dataset.contactCopy);
      status.textContent = say('Copied to clipboard.','در کلیپ‌بورد کپی شد.');
    } catch {
      status.textContent = say('Select and copy this address: ','این نشانی را انتخاب و کپی کنید: ') + button.dataset.contactCopy;
    }
  });
  document.addEventListener('submit',async event => {
    if (!event.target.matches('.ds-form')) return;
    event.preventDefault();
    const form = event.target;
    const button = form.querySelector('[type=submit]');
    if (button.disabled) return;
    const status = form.querySelector('[data-form-status]');
    status.textContent = say('Sending…','در حال ارسال…');
    const fallback = form.querySelector('[data-email-draft]');
    fallback.hidden = true;
    button.disabled = true;
    try {
      const response = await fetch(form.action, {method:'POST',headers:{Accept:'application/json'},body:new FormData(form)});
      const result = await response.json();
      fallback.hidden = response.ok && result.sent === true;
      if (fallback.hidden) {
        status.textContent = say('Message sent. Thank you!','پیام ارسال شد. ممنونم!');
        form.reset();
      } else if (result.preview === true) {
        status.textContent = say('Local preview. To send your message, use your email app.','این نسخه پیش‌نمایش محلی است. برای ارسال پیام، از برنامه ایمیل استفاده کنید.');
      } else if (response.status === 429) {
        status.textContent = say('Too many messages. Please try again later.','تعداد پیام‌ها زیاد است. کمی بعد دوباره امتحان کنید.');
      } else {
        status.textContent = say('Your message could not be sent. You can use your email app.','پیام ارسال نشد. می‌توانید از برنامه ایمیل استفاده کنید.');
      }
    } catch {
      fallback.hidden = false;
      status.textContent = say('Unable to send. Your message is still here.','ارسال ممکن نشد. متن پیام شما همچنان اینجاست.');
    } finally { button.disabled = false; }
  });
})();
