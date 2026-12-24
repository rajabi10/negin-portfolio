(() => {
  const fa = document.documentElement.lang === 'fa';
  const say = (en, persian) => fa ? persian : en;
  // Everything here is shown in the visitor's own timezone, which the browser reports without asking.
  const clockFormat = new Intl.DateTimeFormat(fa ? 'fa-IR' : 'en-GB', {hour: '2-digit', minute: '2-digit', hourCycle: 'h23'});
  const zone = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
  const city = zone.includes('/') ? zone.split('/').pop().replace(/_/g, ' ') : '';
  // Usual working window in UTC minutes (05:30 to 16:30, which is 09:00 to 20:00 in Tehran), compared with a 9:00 to 18:00 day where the visitor is.
  const WORK = [330, 990], DAY = [540, 1080];
  function sharedHours(now) {
    const offset = -now.getTimezoneOffset();
    let best = 0;
    for (const shift of [-1440, 0, 1440]) {
      const start = WORK[0] + offset + shift, end = WORK[1] + offset + shift;
      best = Math.max(best, Math.min(end, DAY[1]) - Math.max(start, DAY[0]));
    }
    return Math.round(best / 30) / 2;
  }
  function overlapText(now) {
    const hours = sharedHours(now);
    const count = hours.toLocaleString(fa ? 'fa-IR' : 'en-US');
    if (hours >= 7) return say('Full workday overlap', 'هم‌پوشانی کامل روز کاری');
    if (hours >= 3) return say(count + 'h shared workday', count + ' ساعت کاری مشترک');
    return say('Flexible hours · async', 'ساعات منعطف · ناهم‌زمان');
  }
  function updateClock() {
    const now = new Date();
    document.querySelectorAll('[data-local-clock]').forEach(el => { el.textContent = clockFormat.format(now); });
    document.querySelectorAll('[data-local-city]').forEach(el => { if (city && !fa) el.textContent = city; });
    document.querySelectorAll('[data-overlap]').forEach(el => { el.textContent = overlapText(now); });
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
  // contact.php refuses posts without this time, which stops bots that never run the page's script.
  const openedAt = performance.now();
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
      const fields = new FormData(form);
      fields.set('elapsed', String(Math.round(performance.now() - openedAt)));
      const response = await fetch(form.action, {method:'POST',headers:{Accept:'application/json'},body:fields});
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
