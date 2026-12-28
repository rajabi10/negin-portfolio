import { showcaseLayout } from './showcase-layout.mjs';

export function bimehbazarSections(lang) {
  const { t, section, figure, pair, quote } = showcaseLayout(lang, '/assets/project-media/bimehbazar/');
  const p = (en, fa) => '<p>' + t(en, fa) + '</p>';
  const image = (file, en, fa, mode) => figure(file, t(en, fa), mode);
  // The numbers match the markers drawn on the before and after card images.
  const changes = '<ol>' + [
    t('Instalments: hidden behind an expandable row, now stated on the card with their number and amount.',
      'اقساط: پیش‌تر پشت یک ردیف بازشونده بود، حالا تعداد و مبلغ آن روی خود کارت آمده است.'),
    t('Label: a general “Bimeh Bazar special offer” tag, now one specific reason to consider this insurer.',
      'برچسب: پیش‌تر «پیشنهاد ویژه بیمه‌بازار» بود، حالا یک دلیل مشخص برای توجه به همان شرکت بیمه است.'),
    t('Action: separate cash and instalment buttons, now one order button with Compare beside it.',
      'دکمه: پیش‌تر خرید نقدی و قسطی جدا بودند، حالا یک دکمه ثبت سفارش هست و مقایسه کنار آن.')
  ].map(item => '<li>' + item + '</li>').join('') + '</ol>';
  const tabLabels = {
    finding: t('The finding', 'یافته'),
    card: t('Offer card', 'کارت پیشنهاد'),
    filters: t('Filters', 'فیلترها'),
    priorities: t('Priorities', 'اولویت‌ها'),
    status: t('Still untested', 'آزمون‌نشده')
  };
  return [
    section('finding', t('Buyers could not find what they needed on the card', 'خریدار اطلاعات لازم را روی کارت پیدا نمی‌کرد'),
      t('Bimeh Bazar set the challenge: many people filled in the first forms for car insurance, reached the list of offers and left. We were a team of five designers with eight hours.',
        'صورت مسئله را بیمه‌بازار داده بود: خیلی‌ها فرم‌های اولیه بیمه خودرو را پر می‌کردند، به فهرست پیشنهادها می‌رسیدند و می‌رفتند. ما یک تیم پنج‌نفره بودیم با هشت ساعت زمان.'),
      p('We interviewed four users, read online comments and reviewed three competitors. People described crowded cards where the important details were hard to find.',
        'با چهار کاربر مصاحبه کردیم، نظرهای آنلاین را خواندیم و سه رقیب را بررسی کردیم. کاربران از کارت‌های شلوغی گفتند که اطلاعات مهم در آن‌ها سخت پیدا می‌شد.') +
      quote(t('I couldn’t catch the installment details at first, and it was confusing.', 'اول متوجه جزئیات اقساط نشدم و گیج شدم.'),
        t('Bimeh Bazar user, interview', 'کاربر بیمه‌بازار، مصاحبه')) +
      p('I took part in the interviews, the competitor review, the ideas and the screen design.',
        'من در مصاحبه‌ها، بررسی رقبا، ایده‌پردازی و طراحی صفحه‌ها نقش داشتم.')),
    section('card', t('Payment terms belong on the card', 'جای شرایط پرداخت روی کارت است'),
      t('An instalment buyer had to open a hidden row to learn what each payment would be. We moved that answer onto the card and replaced the two purchase buttons with one.',
        'کسی که قسطی می‌خرید باید یک ردیف پنهان را باز می‌کرد تا مبلغ هر قسط را ببیند. این پاسخ را روی خود کارت آوردیم و به‌جای دو دکمه خرید، یک دکمه گذاشتیم.'),
      pair(image('card-before', 'Before · Original offer card', 'پیش از بازطراحی · کارت اصلی'),
        image('card-after', 'After · Proposed offer card', 'پس از بازطراحی · کارت پیشنهادی')) + changes),
    section('filters', t('One place for filters', 'همه فیلترها در یک جا'),
      t('Payment method, sorting and insurer now sit in a single panel that opens over the list. Buyers can narrow the offers without losing their place.',
        'نحوه پرداخت، مرتب‌سازی و شرکت بیمه در یک پنل جمع شده‌اند که روی فهرست باز می‌شود. خریدار می‌تواند پیشنهادها را محدود کند و جای خود را در فهرست گم نکند.'),
      pair(image('filter-payment', 'Filter panel · Instalments without a cheque', 'پنل فیلتر · پرداخت قسطی بدون چک'),
        image('filter-insurer', 'Filter panel · Search by insurer', 'پنل فیلتر · جست‌وجوی شرکت بیمه'))),
    section('priorities', t('What eight hours left out', 'آنچه در هشت ساعت نگنجید'),
      t('We placed eight ideas on an impact and effort matrix. Showing instalment amounts was high impact and low effort, so it came first. Full comparison between insurers needed more work, so the design only has its starting point: the Compare button.',
        'هشت ایده را در ماتریس اثر و تلاش گذاشتیم. نمایش مبلغ اقساط اثر زیاد و تلاش کم داشت و اول شد. مقایسه کامل شرکت‌های بیمه کار بیشتری می‌خواست، پس در طرح فقط نقطه شروعش هست: دکمه مقایسه.'),
      image('priorities', 'Impact and effort matrix · Eight ideas from the team', 'ماتریس اثر و تلاش · هشت ایده تیم', 'pc-wide') +
      image('sketches', 'Paper sketches and first wireframes', 'اتودهای کاغذی و اولین وایرفریم‌ها', 'pc-wide')),
    section('status', t('What is still untested', 'آنچه هنوز آزمون نشده'),
      t('Bimeh Bazar’s product team gave positive feedback on the concept. It was not built or tested with users, so there is no result to report for drop-off.',
        'تیم محصول بیمه‌بازار بازخورد مثبتی به طرح داد. این طرح ساخته یا با کاربران آزمون نشد، پس درباره ریزش کاربران نتیجه‌ای برای گزارش وجود ندارد.'),
      p('I would first ask buyers to do three things with the new card:', 'اولین آزمون من سه کار با کارت جدید است:') +
      '<ol>' + [
        t('Find the total price.', 'قیمت کل را پیدا کنند.'),
        t('Explain how many instalments there are and how much each one is.', 'بگویند چند قسط است و هر قسط چقدر.'),
        t('Compare two offers and say why they chose one.', 'دو پیشنهاد را مقایسه کنند و دلیل انتخابشان را بگویند.')
      ].map(item => '<li>' + item + '</li>').join('') + '</ol>' +
      p('I would also watch the labels and ratings. They add useful detail, but too many could bring the clutter back.',
        'حواسم به برچسب‌ها و امتیازها هم هست. اطلاعات مفیدی اضافه می‌کنند، اما زیاد شدنشان می‌تواند شلوغی را برگرداند.'))
  ].map(item => ({ ...item, tabLabel: tabLabels[item.key] }));
}
