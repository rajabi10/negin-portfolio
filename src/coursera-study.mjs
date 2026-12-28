import { showcaseLayout } from './showcase-layout.mjs';

export function courseraSections(lang) {
  const { t, section, figure, evidence, list } = showcaseLayout(lang, '/assets/project-media/coursera/');
  const p = (en, fa) => '<p>' + t(en, fa) + '</p>';
  const screen = (file, en, fa) => figure(file, t(en, fa), 'pc-wide');
  const need = (en, fa) => '<div><h4>' + t('What would help', 'چه چیزی کمک می‌کند') + '</h4>' + p(en, fa) + '</div>';
  const tabLabels = {
    finding: t('The problem', 'مسئله'),
    mistakes: t('Mistakes', 'اشتباه‌ها'),
    levels: t('Levels', 'سطح‌ها'),
    reminders: t('Reminders', 'یادآوری‌ها'),
    sync: t('Calendar', 'تقویم'),
    status: t('Feedback', 'بازخورد')
  };
  return [
    section('finding', t('Learners did not all quit for the same reason', 'همه به یک دلیل دوره را رها نمی‌کردند'),
      t('The project began with our own unfinished Coursera courses. We interviewed nine Coursera users and turned the patterns into three personas.',
        'پروژه از دوره‌های نیمه‌کاره خودمان در کورسرا شروع شد. با ۹ کاربر کورسرا مصاحبه کردیم و الگوها را در سه پرسونا جمع کردیم.'),
      evidence([
        [t('Alex, the overwhelmed job seeker', 'الکس، جویای کارِ سردرگم'),
          t('Loses confidence after a few modules and has nobody to ask.', 'بعد از چند ماژول اعتمادبه‌نفسش را از دست می‌دهد و کسی را ندارد که از او بپرسد.'),
          need('Direct guidance when something goes wrong.', 'راهنمایی مستقیم، وقتی جایی گیر می‌کند.')],
        [t('Ross, the time-starved achiever', 'راس، پرتلاش اما کم‌وقت'),
          t('Has a hectic schedule, falls behind on long sessions and feels guilty.', 'برنامه شلوغی دارد، از جلسه‌های طولانی عقب می‌افتد و احساس گناه می‌کند.'),
          need('Study that fits into the time already available.', 'درس خواندنی که در وقت موجودش جا شود.')],
        [t('Jake, the directionless dreamer', 'جیک، رؤیاپرداز بی‌هدف'),
          t('Starts an advanced course without a clear goal and loses focus.', 'بدون هدف روشن سراغ دوره پیشرفته می‌رود و تمرکزش را از دست می‌دهد.'),
          need('A visible next step and a reason to continue.', 'یک قدم بعدیِ مشخص و دلیلی برای ادامه دادن.')]
      ])),
    section('mistakes', t('A failed quiz leads back to the right lesson', 'آزمون ردشده به درس درست برمی‌گردد'),
      t('A low grade can be the moment someone gives up. Below the grade, we list the questions the learner missed and link each one to the exact video or paragraph.',
        'نمره پایین می‌تواند همان لحظه‌ای باشد که کسی دوره را رها می‌کند. زیر نمره، سؤال‌های اشتباه را فهرست کردیم و هرکدام را به همان ویدیو یا پاراگراف مربوط وصل کردیم.'),
      p('A practice quiz built from those mistakes comes next, so the learner can prepare before trying again.',
        'بعد از آن یک آزمون تمرینی از همان اشتباه‌ها می‌آید تا یادگیرنده پیش از تلاش دوباره آماده شود.') +
      screen('mistakes', 'Quiz result · Missed questions and a practice quiz', 'نتیجه آزمون · سؤال‌های اشتباه و آزمون تمرینی')),
    section('levels', t('Progress that learners can see', 'پیشرفتی که دیده می‌شود'),
      t('Learners move through named levels. The page shows what is needed for the next one: quiz scores, weekly study time and courses finished on time.',
        'یادگیرنده از سطح‌هایی با نام مشخص بالا می‌رود. صفحه نشان می‌دهد برای سطح بعد چه لازم است: نمره آزمون، زمان مطالعه هفتگی و دوره‌هایی که به‌موقع تمام شده‌اند.'),
      screen('levels', 'Learner levels · What the next level needs', 'سطح‌های یادگیرنده · شرایط سطح بعد')),
    section('reminders', t('Reminders that match where the learner is', 'یادآوری‌هایی متناسب با وضعیت یادگیرنده'),
      t('Someone close to finishing and someone with an overdue assessment need different messages. The reminder changes with progress and appears inside the course page.',
        'کسی که نزدیک پایان است با کسی که مهلت آزمونش گذشته، پیام متفاوتی لازم دارد. یادآوری با میزان پیشرفت عوض می‌شود و داخل صفحه دوره می‌آید.'),
      screen('nudge', 'Close to finishing · My Learning page', 'نزدیک پایان · صفحه یادگیری من') +
      screen('overdue', 'Overdue assessment · Course page', 'مهلت گذشته · صفحه دوره')),
    section('sync', t('Deadlines in the calendar people already use', 'مهلت‌ها در همان تقویمی که استفاده می‌کنند'),
      t('Many learners struggled to manage their time. Course deadlines can sync to tools such as Google Calendar, Apple Calendar and Notion.',
        'خیلی از یادگیرندگان با مدیریت زمان مشکل داشتند. مهلت‌های دوره می‌توانند با ابزارهایی مثل Google Calendar، Apple Calendar و Notion همگام شوند.'),
      screen('sync', 'Settings · Sync with tools', 'تنظیمات · همگام‌سازی با ابزارها')),
    section('status', t('What people liked, and what we did not measure', 'آنچه پسندیدند و آنچه اندازه نگرفتیم'),
      t('We ran a five-second test and collected feedback on the design. People understood the new features quickly. They liked the levels, the rewards and the chance to learn from their mistakes.',
        'یک تست پنج‌ثانیه‌ای اجرا کردیم و درباره طرح بازخورد گرفتیم. کاربران قابلیت‌های جدید را سریع فهمیدند و از سطح‌ها، پاداش‌ها و یاد گرفتن از اشتباه‌ها خوششان آمد.'),
      p('Course completion was not measured, so these are early signals. Two ideas came out of the project:',
        'نرخ تکمیل دوره اندازه‌گیری نشد، پس این‌ها نشانه‌های اولیه‌اند. دو ایده از این پروژه بیرون آمد:') +
      list([
        t('Feeling progress may matter as much as progress itself, so small achievements should be visible.', 'حس پیشرفت شاید به اندازه خود پیشرفت مهم باشد، پس موفقیت‌های کوچک باید دیده شوند.'),
        t('Next, I would look at enrolment. Setting a weekly goal or study days at the start could help people stay.', 'قدم بعدی من ثبت‌نام است. تعیین هدف هفتگی یا روزهای مطالعه در شروع می‌تواند به ماندن کمک کند.')
      ]))
  ].map(item => ({ ...item, tabLabel: tabLabels[item.key] }));
}
