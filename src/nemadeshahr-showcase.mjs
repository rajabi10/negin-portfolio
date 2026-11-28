import { showcaseLayout } from './showcase-layout.mjs';

export function nemadeshahrSections(lang) {
  const { t, section, figure, pair } = showcaseLayout(lang, '/assets/project-media/nemadeshahr/');
  const screen = (file, en, fa, mode) => figure(file, t(en, fa), mode);
  return [
    section('identity', t('A visual introduction to the work','معرفی بصری آثار'), t('The homepage combines sculptural imagery, architectural forms, and purple accents to introduce the company’s field of work. Project photography and object-focused imagery remain central throughout the website.','در صفحه نخست، تصاویر مجسمه‌ها و فرم‌های معماری در کنار رنگ بنفش، حوزه فعالیت نمادشهر را معرفی می‌کنند. در سراسر سایت، عکس‌های پروژه‌ها و تصاویر خود آثار در مرکز توجه‌اند.'),
      screen('homepage','Complete homepage','صفحه نخست کامل','mh-full')),
    section('projects', t('Explore completed projects','مرور پروژه‌های اجراشده'), t('The work-sample listing presents projects in a consistent card grid. Individual pages provide larger imagery, supporting descriptions, and related work for further exploration.','در فهرست نمونه‌کارها، پروژه‌ها در شبکه‌ای از کارت‌های هم‌شکل نمایش داده می‌شوند. صفحه هر پروژه عکس بزرگ‌تر، توضیحات و نمونه‌کارهای مرتبط را در اختیار بازدیدکننده می‌گذارد.'),
      screen('project-grid','Park entrance sign in the project grid','کارت تابلوی ورودی پارک در فهرست نمونه‌کارها')+
      screen('project-action','Park entrance sign · Project detail and request action','تابلوی ورودی پارک · جزئیات پروژه و دکمه سفارش')),
    section('request', t('Request a project in context','ثبت سفارش از صفحه همان پروژه'), t('A product-request action opens an enquiry modal over the selected project page. The form provides space for contact information and a description of the request, while keeping the project visible in the background.','با انتخاب «سفارش این محصول»، فرم روی صفحه همان پروژه باز می‌شود. بازدیدکننده می‌تواند نام سازمان، اطلاعات تماس و شرح درخواست را وارد کند و همچنان تصویر پروژه را در پس‌زمینه ببیند.'),
      screen('request','Commission request for the selected park entrance sign','فرم سفارش با تصویر تابلوی ورودی پارک در پس‌زمینه')),
    section('system',t('A consistent interface around varied work','رابطی یکپارچه برای آثار متنوع'),t('Rounded project cards, repeated headings, illustrated details, and a shared colour palette connect the homepage, portfolio, project details, and contact pages.','گوشه‌های گرد کارت‌ها، سبک مشترک تیترها، جزئیات تصویرسازی و رنگ‌بندی یکسان، صفحه نخست، فهرست آثار، جزئیات پروژه و صفحه تماس را به هم پیوند می‌دهند.'),
      screen('project','Complete project page with related work','صفحه کامل پروژه و نمونه‌کارهای مرتبط','mh-full')),
    section('gallery',t('Gallery','گالری'),t('Explore additional project pages, company information, and interface details.','صفحات نمونه‌کار، اطلاعات شرکت و جزئیات رابط کاربری را ببینید.'),pair(
      screen('listing','Work-sample listing','فهرست نمونه‌کارها','mh-thumb'),screen('contact','Contact and consultation','تماس و مشاوره','mh-thumb'),
      screen('about','About Nemadeshahr','درباره نمادشهر','mh-thumb'),screen('article','Editorial layout','صفحه مقاله','mh-thumb')))
  ];
}
