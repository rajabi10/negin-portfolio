import { showcaseLayout } from './showcase-layout.mjs';

export function ariaCharkhSections(lang) {
  const { t, figure, section, pair } = showcaseLayout(lang, '/assets/project-media/aria-charkh/');
  const screen = (file,en,fa,mode) => figure(file,t(en,fa),mode);
  return [
    section('catalogue',t('Narrow the selection','محدود کردن گزینه‌ها'),t('The catalogue organizes bicycles into a consistent product grid, with filters for category, size, colour, gear system, brake system, price, and availability.','دوچرخه‌ها در شبکه‌ای از کارت‌های یکدست نمایش داده می‌شوند. فیلترهای دسته‌بندی، سایز، رنگ، سیستم دنده، ترمز، قیمت و موجودی به خریدار کمک می‌کنند گزینه‌ها را محدود کند.'),
      screen('catalogue','Bicycle catalogue','فهرست دوچرخه‌ها','mh-full')+screen('filters','Technical filters and availability','فیلترهای فنی و موجودی','aria-filter')),
    section('details',t('Inspect before choosing','بررسی پیش از انتخاب'),t('Product pages bring together image galleries, technical specifications, ratings, reviews, and questions. Colour and size options sit alongside the main product information.','صفحه محصول گالری تصاویر، مشخصات فنی، امتیازها، دیدگاه‌ها و پرسش‌ها را کنار هم قرار می‌دهد. انتخاب رنگ و سایز در کنار اطلاعات اصلی دوچرخه انجام می‌شود.'),
      screen('specifications','Bicycle specifications','مشخصات دوچرخه')+screen('product','Complete desktop product page','صفحه کامل محصول در دسکتاپ','mh-full')),
    section('purchase',t('Keep purchase information accessible','دسترسی به اطلاعات خرید'),t('Purchase summaries group the selected product, price, service information, and add-to-cart action. Separate designs cover standard products and promotional offers.','خلاصه خرید، محصول انتخاب‌شده، قیمت، اطلاعات خدمات و دکمه افزودن به سبد خرید را کنار هم نشان می‌دهد. برای خرید عادی و پیشنهادهای ویژه، حالت‌های جداگانه طراحی شده است.'),
      pair(screen('compact','Standard purchase','خرید عادی'),screen('promotion','Promotional purchase','خرید با پیشنهاد ویژه'))),
    section('loading',t('Consider the loading experience','نمایش فهرست هنگام بارگذاری'),t('A skeleton-loading layout mirrors the catalogue’s product-card structure, showing how the interface is presented while content is loading.','هنگام بارگذاری، جای تصویر و متن هر کارت با کادرهای ساده مشخص است. پس از دریافت محتوا، تصویر و اطلاعات دوچرخه در همان چیدمان قرار می‌گیرند.'),
      pair(screen('loading','While loading','هنگام بارگذاری'),screen('loaded','Loaded catalogue','پس از بارگذاری'))),
    section('mobile',t('Adapt the shopping experience for mobile','خرید با موبایل'),t('Mobile designs reorganize product imagery, options, specifications, and purchase controls into a narrower layout, with additional compact product states.','در موبایل، تصاویر محصول، گزینه‌های انتخاب، مشخصات و کنترل‌های خرید برای عرض کمتر بازچینی شده‌اند و نماهای فشرده محصول نیز طراحی شده است.'),
      pair(screen('selection','Desktop · Product selection','دسکتاپ · انتخاب محصول'),screen('mobile-selection','Mobile · Product selection','موبایل · انتخاب محصول'))),
    section('gallery',t('Gallery','گالری'),t('Explore additional storefront sections, promotional variants, loading states, and mobile layouts.','بخش‌های دیگر فروشگاه، پیشنهاد ویژه، حالت بارگذاری و چیدمان‌های موبایل را ببینید.'),pair(
      '<figure class="mh-screen mh-thumb"><figcaption>'+t('Homepage · Categories and collections','صفحه نخست · دسته‌ها و مجموعه‌ها')+'</figcaption><a href="/assets/project-media/aria-charkh/homepage.webp" target="_blank" rel="noopener"><img loading="lazy" src="/assets/project-media/aria-charkh/home-preview.webp" alt="'+t('Open the complete storefront homepage','مشاهده صفحه نخست کامل فروشگاه')+'"></a></figure>',
      screen('promotion','Promotional offer','پیشنهاد ویژه','mh-thumb'),screen('mobile','Complete mobile product page','صفحه کامل محصول در موبایل','mh-thumb'),screen('mobile-search','Mobile search results','نتایج جست‌وجو در موبایل','mh-thumb'),screen('compact','Compact product view','نمای فشرده محصول','mh-thumb')))
  ];
}
