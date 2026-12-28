import { showcaseLayout } from './showcase-layout.mjs';

export function porsantoTesting(lang) {
  const { t, section, figure, pair } = showcaseLayout(lang, '/assets/cases/porsanto-en/');
  const p = (en, fa) => '<p>' + t(en, fa) + '</p>';
  const heading = (en, fa) => '<h4>' + t(en, fa) + '</h4>';
  return {
    ...section('testing', t('Two parts of the design changed after testing', 'دو بخش طرح بعد از تست تغییر کرد'),
      t('We tested the prototype with two marketing companies. At Ofogh Darou, the marketing manager, the commission manager and the CEO took part in the sessions.',
        'پروتوتایپ را با دو شرکت بازاریابی تست کردیم. در افق دارو، مدیر مارکتینگ، مدیر پورسانت‌دهی و مدیرعامل در جلسه‌ها حضور داشتند.'),
      heading('Groups follow the company’s own structure', 'گروه‌ها با ساختار خود شرکت هماهنگ شدند') +
      p('Most of their comments were about groups, because the company already worked with groups and subgroups. That feedback led us to redesign this part. Each group holds its own subgroups, and marketers and beneficiaries are assigned to a subgroup.',
        'بیشتر نظرهایشان درباره گروه‌ها بود، چون خود شرکت گروه و زیرگروه داشت. این بازخورد باعث شد طراحی این بخش را عوض کنیم. هر گروه زیرگروه‌های خودش را دارد و بازاریاب و ذی‌نفع به زیرگروه منتسب می‌شوند.') +
      pair(figure('screen-groups-2', t('Groups', 'گروه‌ها')),
        figure('screen-groups-1', t('Subgroups inside a group', 'زیرگروه‌های یک گروه'))) +
      heading('Releasing credit waits for a finance signature', 'آزادسازی اعتبار منتظر امضای مالی می‌ماند') +
      p('Release could not be fully automatic. The company needed a finance step where someone signs before the money is released, so we changed the flow to include that approval.',
        'آزادسازی نمی‌توانست کاملاً خودکار باشد. شرکت به یک مرحله مالی نیاز داشت که پیش از آزاد شدن پول امضا شود، پس مسیر را تغییر دادیم تا این تأیید را در خود داشته باشد.') +
      figure('screen-release', t('Releasing allocated credit', 'آزادسازی اعتبار تخصیص‌داده‌شده'))),
    tabLabel: t('Testing', 'تست')
  };
}
