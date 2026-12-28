import { showcaseLayout } from './showcase-layout.mjs';

export function hesabSections(lang) {
  const { t, section, figure, pair, quote, evidence, list, side } = showcaseLayout(lang, '/assets/project-media/hesabdari/');
  const p = (en, fa) => '<p>' + t(en, fa) + '</p>';
  const screen = (file, en, fa) => figure(file, t(en, fa));
  const user = t('Accounting app user', 'کاربر نرم‌افزار حسابداری');
  const tabLabels = {
    finding: t('The problem', 'مسئله'),
    bank: t('Bank link', 'اتصال بانک'),
    forecast: t('Forecast', 'پیش‌بینی'),
    habit: t('Daily habit', 'عادت روزانه'),
    choices: t('Choices', 'انتخاب‌ها')
  };
  return [
    section('finding', t('People start recording transactions, then stop', 'کاربران ثبت تراکنش را شروع می‌کنند و بعد رها می‌کنند'),
      t('We read online discussions and app reviews, then interviewed active users. The same four problems kept coming back.',
        'بحث‌های آنلاین و نظرهای کاربران را خواندیم و بعد با کاربران فعال مصاحبه کردیم. چهار مشکل مدام تکرار می‌شد.'),
      evidence([
        [t('No time to keep up', 'وقتی برای ثبت نیست'),
          t('Work comes first, and the records fall behind.', 'کار در اولویت است و ثبت سندها عقب می‌افتد.'),
          quote(t('I am busy at work and always fall behind on recording my transactions.', 'به دلیل مشغله کاری‌ام، همیشه از سندزنی تراکنش‌های مالی خودم عقب هستم.'), user)],
        [t('Motivation runs out', 'انگیزه تمام می‌شود'),
          t('The process is dry, so the habit does not last.', 'فرایند خشک و خسته‌کننده است و عادت دوام نمی‌آورد.'),
          quote(t('I always try to record my transactions, but after a while it becomes exhausting and I stop doing it.', 'همیشه سعی دارم سند تراکنش‌هام رو بزنم، اما بعد از یه مدتی خسته‌کننده میشه و دیگه ادامه نمیدم.'), user)],
        [t('Too much typing', 'کار دستی زیاد است'),
          t('Every transaction needs a name and details.', 'هر تراکنش اسم و جزئیات می‌خواهد.'),
          quote(t('Choosing a name and entering everything manually for every transaction is tiring. I wish this part were automated.', 'خسته میشم برای هر تراکنش یک اسم انتخاب کنم و این کار رو دستی انجام بدم، دلم میخواد این بخش خودکار باشه.'), user)],
        [t('Reminders stop working', 'یادآوری‌ها قطع می‌شوند'),
          t('Checks and instalments end up in other apps.', 'چک‌ها و قسط‌ها به اپلیکیشن‌های دیگر می‌روند.'),
          quote(t('I have to use different apps to remember checks and installment due dates.', 'برای یادآوری زمان پرداخت چک یا اقساطم باید از اپلیکیشن‌های مختلف استفاده کنم.'), user)]
      ])),
    section('bank', t('Transactions come from the bank, not the keyboard', 'تراکنش‌ها از بانک می‌آیند، نه از کیبورد'), '',
      side(
        p('With the user’s permission, the app connects to their bank accounts. They pay to refresh an account, and its transactions arrive ready to record.',
          'برنامه با اجازه کاربر به حساب‌های بانکی‌اش وصل می‌شود. کاربر برای به‌روزرسانی حساب مبلغی می‌پردازد و تراکنش‌ها آماده ثبت می‌رسند.') +
        p('Two other cases still had to work:', 'دو حالت دیگر هم باید جواب می‌داد:') +
        list([
          t('Manual entry: people can record a transaction without refreshing the account.', 'ثبت دستی: کاربر می‌تواند بدون به‌روزرسانی حساب هم تراکنش ثبت کند.'),
          t('Matching: when an entry looks like a bank transaction, the app shows the similar ones so the user can pick the original.', 'مغایرت‌گیری: اگر سند شبیه یک تراکنش بانکی باشد، برنامه موارد مشابه را نشان می‌دهد تا کاربر تراکنش اصلی را انتخاب کند.')
        ]),
        screen('home', 'Home · Quick actions and account refresh', 'خانه · عملیات سریع و به‌روزرسانی حساب'))),
    section('forecast', t('The home screen looks ahead', 'صفحه خانه آینده را هم نشان می‌دهد'), '',
      side(
        p('Records only explain the past. The app uses financial behaviour and account balances to forecast what comes next.',
          'سندها فقط گذشته را توضیح می‌دهند. برنامه از رفتار مالی و موجودی حساب‌ها، روزهای بعد را پیش‌بینی می‌کند.') +
        list([
          t('Cash flow and liquidity for the coming days, each with a short status label.', 'جریان نقدی و نقدینگی روزهای آینده، هرکدام با یک برچسب وضعیت کوتاه.'),
          t('Income, expenses, receivables and debts together at the top.', 'درآمد، هزینه، طلب و بدهی کنار هم در بالای صفحه.'),
          t('Commitments between people, saved with each contact and their bank cards.', 'تعهدهای بین افراد، همراه با کارت‌های بانکی هر شخص.')
        ]),
        screen('forecast', 'Home · Forecast and account report', 'خانه · پیش‌بینی و گزارش حساب‌ها'))),
    section('habit', t('A reason to come back every day', 'دلیلی برای برگشتن در هر روز'),
      t('Automation solves the typing, not the boredom. Each day with all transactions recorded adds to a streak, and longer streaks earn Poolink points for rewards and discounts.',
        'خودکارسازی مشکل تایپ را حل می‌کند، نه خستگی را. هر روزی که تراکنش‌ها ثبت شوند به رکورد کاربر اضافه می‌شود و رکورد بلندتر، امتیاز پولینک برای جایزه و تخفیف می‌آورد.'),
      '<div class="pc-wide pc-phones">' + pair(screen('streak', 'Streak · Days with every transaction recorded', 'روزهای آتشین · روزهایی که همه تراکنش‌ها ثبت شده‌اند'),
        screen('poolink', 'Poolink · Points to spend on offers', 'پولینک · امتیاز برای خرید پیشنهادها')) + '</div>'),
    section('choices', t('How we chose, and what we do not know yet', 'چطور انتخاب کردیم و چه چیزی را هنوز نمی‌دانیم'),
      t('We kept ideas that passed three checks: they solved a real user problem, the team could build them in the time available, and they made sense for the business.',
        'ایده‌هایی ماندند که از سه فیلتر رد شدند: مشکل واقعی کاربر را حل کنند، تیم در زمان موجود بتواند آن‌ها را بسازد و برای کسب‌وکار به‌صرفه باشند.'),
      p('We have no usage data to share, so I cannot say yet whether streaks keep people recording. That is the first thing I would measure.',
        'داده‌ای از میزان استفاده برای ارائه نداریم، پس هنوز نمی‌توانم بگویم رکورد روزانه کاربران را نگه می‌دارد یا نه. این اولین چیزی است که اندازه می‌گیرم.'))
  ].map(item => ({ ...item, tabLabel: tabLabels[item.key] }));
}
