import { showcaseLayout } from './showcase-layout.mjs';

export function porsantoSections(lang) {
  const { t, section, figure, quote } = showcaseLayout(lang, '/assets/');
  const p = (en, fa) => '<p>' + t(en, fa) + '</p>';
  const heading = (en, fa) => '<h4>' + t(en, fa) + '</h4>';
  const screen = (file, en, fa) => figure('project-media/porsanto/' + file, t(en, fa), 'pc-wide');
  const manager = t('Marketing manager, interview', 'مدیر بازاریابی، مصاحبه');
  // Each problem sits beside the interview quote that supports it.
  const problems = '<ol class="pc-evidence">' + [
    [heading('Payments got lost', 'پرداخت‌ها گم می‌شدند'),
      p('Approval was slow and added to the team’s workload. Some payments arrived late, and some could not be found.',
        'تأیید پورسانت کند بود و کار تیم را بیشتر می‌کرد. بعضی پرداخت‌ها دیر می‌رسید و بعضی پیدا نمی‌شد.'),
      quote(t('Sometimes money paid to a marketer never reaches the beneficiaries, and we cannot track it because there is no consolidated report!',
        'گاهی پول پرداخت‌شده به بازاریاب به دست ذی‌نفع‌ها نمی‌رسد و ما گزارش یک‌جایی نداریم که آن را رصد کنیم!'), manager)],
    [heading('Sales teams doubted the numbers', 'تیم فروش به عددها شک داشت'),
      p('Old tracking methods left people unsure about their commission, which caused tension with marketing and finance.',
        'با روش‌های قدیمی ردیابی، کسی از پورسانتش مطمئن نبود و این با تیم بازاریابی و مالی تنش می‌ساخت.'),
      quote(t('Our sales team expects to see their commissions in real time, but we still use manual methods.',
        'تیم فروش ما انتظار دارد پورسانت‌هایشان را لحظه‌ای ببینند، اما ما هنوز از روش‌های دستی استفاده می‌کنیم.'), manager)],
    [heading('Manual work caused mistakes', 'کار دستی خطا می‌ساخت'),
      p('Managers calculated and checked commissions by hand, so errors and delays were hard to avoid.',
        'مدیران پورسانت‌ها را دستی حساب و بررسی می‌کردند، پس جلوگیری از خطا و تأخیر سخت بود.'),
      quote(t('I have to check several Excel files and constantly worry that I will miscalculate a payment or miss one.',
        'مجبورم چندین فایل اکسل را بررسی کنم و همیشه نگرانم پرداختی را اشتباه حساب کنم یا از قلم بیندازم.'), manager)]
  ].map(([title, copy, said]) => '<li><div>' + title + copy + '</div>' + said + '</li>').join('') + '</ol>';
  const story = '<ol class="pc-story pc-wide">' + [
    t('A beneficiary calls about a delayed payment', 'تماس ذی‌نفع درباره تأخیر پرداخت'),
    t('The manager traces the payment in a spreadsheet', 'پیگیری پرداخت در فایل اکسل'),
    t('Checking the records', 'بررسی سوابق پرداخت'),
    t('Deciding how to follow up', 'تصمیم درباره پیگیری بعدی')
  ].map((label, i) => '<li><img loading="lazy" decoding="async" src="/assets/cases/porsanto-en/story-' + (i + 1) + '.webp" alt=""><span>' + label + '</span></li>').join('') + '</ol>';
  const methods = '<ol>' + [
    t('Equal: credit is divided equally among all beneficiaries.', 'مساوی: اعتبار به‌طور برابر بین همه ذی‌نفعان تقسیم می‌شود.'),
    t('Manual: the admin enters an amount for each beneficiary.', 'دستی: ادمین برای هر ذی‌نفع مبلغ وارد می‌کند.'),
    t('Weighted: credit follows a weight from 1 to 10, set earlier for each beneficiary.', 'بر اساس وزن: تقسیم بر پایه وزنی از ۱ تا ۱۰ است که قبلاً برای هر ذی‌نفع تعریف شده.')
  ].map(item => '<li>' + item + '</li>').join('') + '</ol>';
  const tabLabels = {
    finding: t('The problem', 'مسئله'),
    dashboard: t('Dashboard', 'داشبورد'),
    allocation: t('Allocation', 'تخصیص اعتبار'),
    testing: t('Testing', 'تست'),
    status: t('Feedback', 'بازخورد')
  };
  return [
    section('finding', t('Managers could not follow a payment to the end', 'مدیران نمی‌توانستند یک پرداخت را تا آخر دنبال کنند'),
      t('We spoke with marketing managers who work with commission systems and turned what we learned into one persona. Three problems stood out.',
        'با مدیران بازاریابی که با سیستم پورسانت کار می‌کنند حرف زدیم و یافته‌ها را در یک پرسونا جمع کردیم. سه مشکل پررنگ بود.'),
      problems + heading('One late payment, step by step', 'یک پرداخت دیرشده، قدم به قدم') + story),
    section('dashboard', t('One dashboard instead of several Excel files', 'یک داشبورد به‌جای چند فایل اکسل'),
      t('The first screen brings together groups, marketers, beneficiaries and products, with running promotions and campaigns below.',
        'صفحه اول گروه‌ها، بازاریاب‌ها، ذی‌نفعان و محصول‌ها را یک‌جا نشان می‌دهد و پروموشن‌ها و کمپین‌های در حال انجام زیر آن‌ها آمده‌اند.'),
      screen('dashboard', 'Commission dashboard', 'داشبورد مدیریت پورسانت')),
    section('allocation', t('Three ways to divide commission credit', 'سه راه برای تقسیم اعتبار پورسانت'),
      t('Admins see how much credit they can allocate, then choose how to divide it among beneficiaries.',
        'ادمین اعتبار قابل تخصیص را می‌بیند و انتخاب می‌کند چطور بین ذی‌نفعان تقسیم شود.'),
      methods +
      p('The finance manager approves each allocation with a one-time code. The credit is then recorded for the beneficiaries, but they cannot withdraw it yet.',
        'مدیر مالی هر تخصیص را با کد یک‌بار مصرف تأیید می‌کند. بعد از آن اعتبار برای ذی‌نفعان ثبت می‌شود، اما هنوز قابل برداشت نیست.') +
      screen('allocation', 'Allocating commission credit', 'تخصیص اعتبار پورسانت')),
    section('testing', t('Two parts of the design changed after testing', 'دو بخش طرح بعد از تست تغییر کرد'),
      t('We tested the prototype with two marketing companies. At Ofogh Darou, the marketing manager, the commission manager and the CEO took part in the sessions.',
        'پروتوتایپ را با دو شرکت بازاریابی تست کردیم. در افق دارو، مدیر مارکتینگ، مدیر پورسانت‌دهی و مدیرعامل در جلسه‌ها حضور داشتند.'),
      heading('Groups follow the company’s own structure', 'گروه‌ها با ساختار خود شرکت هماهنگ شدند') +
      p('Most of their comments were about groups, because the company already worked with groups and subgroups. That feedback led us to redesign this part. Each group holds its own subgroups, and marketers and beneficiaries are assigned to a subgroup.',
        'بیشتر نظرهایشان درباره گروه‌ها بود، چون خود شرکت گروه و زیرگروه داشت. این بازخورد باعث شد طراحی این بخش را عوض کنیم. هر گروه زیرگروه‌های خودش را دارد و بازاریاب و ذی‌نفع به زیرگروه منتسب می‌شوند.') +
      screen('groups', 'Groups', 'گروه‌ها') +
      screen('subgroups', 'Subgroups inside a group', 'زیرگروه‌های یک گروه') +
      heading('Releasing credit waits for a finance signature', 'آزادسازی اعتبار منتظر امضای مالی می‌ماند') +
      p('Release could not be fully automatic. The company needed a finance step where someone signs before the money is released, so we changed the flow to include that approval.',
        'آزادسازی نمی‌توانست کاملاً خودکار باشد. شرکت به یک مرحله مالی نیاز داشت که پیش از آزاد شدن پول امضا شود، پس مسیر را تغییر دادیم تا این تأیید را در خود داشته باشد.') +
      screen('release', 'Releasing allocated credit', 'آزادسازی اعتبار تخصیص‌داده‌شده')),
    section('status', t('What worked, and what is still open', 'آنچه جواب داد و آنچه باز مانده'),
      t('Marketing managers liked the simpler process and the clear view of payments. Finance teams pointed to more accurate, faster approval as a strength.',
        'مدیران بازاریابی از ساده‌تر شدن کار و شفافیت پرداخت‌ها راضی بودند. تیم‌های مالی تأیید دقیق‌تر و سریع‌تر را نقطه قوت دانستند.'),
      '<ol>' + [
        t('Roles: one finance manager needed more customizable roles and access levels to match their company’s financial structure.',
          'نقش‌ها: یکی از مدیران مالی نقش‌ها و سطوح دسترسی قابل تنظیم‌تری می‌خواست تا با ساختار مالی شرکتش هماهنگ شود.'),
        t('Calculation: a formula-based commission calculator could have had a high impact, but the technical team deferred it because it was complex and time was short.',
          'محاسبه: محاسبه پورسانت با فرمول می‌توانست اثر زیادی داشته باشد، اما تیم فنی به‌خاطر پیچیدگی و زمان کم آن را به بعد موکول کرد.')
      ].map(item => '<li>' + item + '</li>').join('') + '</ol>')
  ].map(item => ({ ...item, tabLabel: tabLabels[item.key] }));
}
