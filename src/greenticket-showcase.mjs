import { showcaseLayout } from './showcase-layout.mjs';

export function greenticketSections(lang) {
  const { t, figure, section, pair } = showcaseLayout(lang, '/assets/project-media/greenticket/');
  const screen = (file,en,fa,mode) => figure(file,t(en,fa),mode);
  return [
    section('contribution',t('My contribution','نقش من'),t('UI/UX design in collaboration with Mahsa Motarjemi.','طراحی رابط و تجربه کاربری با همکاری مهسا مترجمی.')),
    section('applicants',t('Keeping applicants distinct','تفکیک اطلاعات متقاضیان'),t('Family applications organize information into separate applicant sections, carrying that structure through to the review stage.','در ثبت‌نام خانوادگی، اطلاعات هر متقاضی بخش جداگانه‌ای دارد. همین تفکیک در مرحله بازبینی نیز حفظ می‌شود.'),
      pair(screen('child-one','First child · Entry section','بخش اطلاعات فرزند اول'),screen('child-two','Second child · Entry section','بخش اطلاعات فرزند دوم'))+
      screen('entry','Full family entry form','فرم کامل ورود اطلاعات فرزندان','mh-full')),
    section('uploads',t('Guidance where it is needed','راهنما کنار محل بارگذاری'),t('Photo and document examples sit beside their upload fields, keeping the instructions close to the action.','نمونه عکس و مدرک کنار فیلدهای بارگذاری قرار دارند تا راهنما هنگام انتخاب فایل در دسترس باشد.'),
      screen('guidance','Photo and passport upload guidance','راهنمای بارگذاری عکس چهره و گذرنامه')),
    section('review',t('Review before confirmation','بازبینی پیش از تأیید'),t('The review screen brings entered information and uploaded files together, with edit actions available before confirmation.','در صفحه بازبینی، اطلاعات واردشده و فایل‌های بارگذاری‌شده کنار هم دیده می‌شوند و پیش از تأیید قابل ویرایش هستند.'),
      screen('family-review','Family review · Separate summaries and edit actions for spouse and child','بازبینی خانوادگی · خلاصه اطلاعات و گزینه ویرایش جداگانه برای همسر و فرزند')),
    section('mobile',t('Adapting detailed forms for mobile','چیدمان فرم‌های مفصل در موبایل'),t('Mobile layouts arrange fields, guidance, uploads, and review content in a single-column sequence.','در موبایل، فیلدها، راهنما، بخش‌های بارگذاری و خلاصه اطلاعات در یک ستون پشت‌سرهم قرار می‌گیرند.'),
      pair(screen('desktop-review','Desktop · Individual review and confirmation','دسکتاپ · بازبینی و تأیید اطلاعات فردی'),screen('mobile-review','Mobile · Individual review and confirmation','موبایل · بازبینی و تأیید اطلاعات فردی'))+
      screen('mobile-entry','Mobile · Entering applicant details','موبایل · ورود اطلاعات متقاضی')),
    section('gallery',t('Gallery','گالری'),'',pair(...[
      ['landing','Landing page','صفحه نخست'],['profile','Profile','پروفایل'],['login','Login','ورود'],['notifications','Notifications','اعلان‌ها']
    ].map(([file,en,fa])=>screen(file,en,fa,'mh-thumb'))))
  ];
}
