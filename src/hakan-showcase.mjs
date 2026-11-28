import { showcaseLayout } from './showcase-layout.mjs';

export function hakanSections(lang) {
  const { t, figure, section, pair } = showcaseLayout(lang, '/assets/project-media/hakan/');
  const desktop = t('Desktop · Resource configuration','دسکتاپ · تنظیم منابع');
  const mobile = t('Mobile · Resource configuration','موبایل · تنظیم منابع');
  return [
    section('role', t('My role','نقش من'), t('Lead UI/UX Designer. I owned the overall design direction and led the UX and visual design, working with another designer.','به‌عنوان طراح ارشد رابط و تجربه کاربری، مسئولیت جهت‌گیری کلی طراحی را بر عهده داشتم و با همکاری یک طراح دیگر، طراحی تجربه کاربری و طراحی بصری را هدایت کردم.')),
    section('configure', t('Making technical choices visible','نمایش گزینه‌های فنی سرور'), t('The cloud-server configurator groups CPU, RAM, and SSD controls with their selected values, a monthly price, and an order action. This brings the main configuration choices into one focused panel.','در پنل تنظیم سرور ابری، کاربر تعداد هسته‌های پردازنده، ظرفیت رم و فضای SSD را انتخاب می‌کند. مقدار هر گزینه، هزینه ماهانه و دکمه سفارش در همان پنل دیده می‌شوند.'),
      figure('resources',desktop) + figure('cloud-server',t('Complete cloud-server page','صفحه کامل سرور ابری'),'mh-full')),
    section('compare', t('Supporting plan selection','مقایسه و انتخاب پلن'), t('Service comparisons and pricing cards organize technical specifications into repeatable layouts. Visitors can review available options alongside service features and consultation actions.','جدول مقایسه خدمات و کارت‌های قیمت، مشخصات فنی را با ساختاری یکسان نشان می‌دهند. کاربران می‌توانند گزینه‌ها و ویژگی‌های هر سرویس را بررسی کنند و درخواست مشاوره بدهند.'),
      figure('comparison',t('Comparing server services','جدول مقایسه سرویس‌های سرور')) + figure('pricing',t('Hosting plans and pricing','پلن‌ها و قیمت میزبانی'))),
    section('identity', t('A consistent visual language','زبان بصری مشترک'), t('Green accents, isometric infrastructure illustrations, and spacious layouts connect the homepage with the hosting and server pages. Technical information is divided into distinct sections with consistent headings, icons, and actions.','رنگ سبز، تصویرسازی ایزومتریک تجهیزات و فاصله‌گذاری عناصر، صفحه نخست را به صفحات میزبانی و سرور پیوند می‌دهند. تیترها، آیکون‌ها و دکمه‌های هم‌سبک به بخش‌های مختلف اطلاعات فنی نظم می‌دهند.'),
      figure('home',t('Complete homepage','صفحه نخست کامل'),'mh-full')),
    section('mobile', t('Adapting the experience for mobile','طراحی برای موبایل'), t('Mobile layouts reorganize the configurator, comparison content, and pricing cards into a vertical sequence. The responsive designs preserve the same service information while adapting its presentation to a narrower screen.','در موبایل، پنل تنظیم منابع، مقایسه سرویس‌ها و کارت‌های قیمت به‌ترتیب زیر هم قرار می‌گیرند. اطلاعات هر سرویس حفظ شده و چیدمان آن با عرض کمتر صفحه هماهنگ است.'),
      pair(figure('resources',desktop),figure('mobile-resources',mobile))),
    section('gallery',t('Gallery','گالری'),t('Explore additional hosting pages, responsive layouts, and selected interface details.','صفحات دیگر میزبانی، طراحی موبایل و جزئیات رابط کاربری را ببینید.'),pair(...[
      ['hosting','Hosting','میزبانی وب'],['dedicated','Dedicated server','سرور اختصاصی'],['mobile','Full mobile cloud-server page','صفحه کامل سرور ابری در موبایل'],['about','About Hakan Server','درباره هاکان سرور'],['contact','Contact','تماس با ما']
    ].map(([file,en,fa])=>figure(file,t(en,fa),'mh-thumb'))))
  ];
}
