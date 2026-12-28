import { showcaseLayout } from './showcase-layout.mjs';

export function customerSections(lang) {
  const { t, section, figure, pair } = showcaseLayout(lang, '/assets/project-media/fitters-customer/');
  const image = (file,en,fa,mode) => figure(file,t(en,fa),mode);
  const paragraph = (en,fa) => '<p>'+t(en,fa)+'</p>';
  const steps = [
    ['service','Service','نوع خدمت'],['size','Project size','مساحت پروژه'],['location','Location','موقعیت'],
    ['materials','Materials','مصالح'],['timeline','Timeline','زمان شروع'],['property','Property','نوع ملک'],
    ['extras','Extras','خدمات تکمیلی'],['photos','Photos','عکس‌ها'],['notes','Notes','توضیحات']
  ];
  const strip = (items) => '<div class="customer-strip">'+items.map(item=>image(...item)).join('')+'</div>';
  const gallery = '<details class="customer-gallery"><summary>'+t('Explore all nine request steps','مشاهده هر نه مرحله درخواست')+'</summary>'+
    strip(steps.map(([file,en,fa],i)=>[file,(i+1)+'. '+en,(i+1).toLocaleString('fa')+' · '+fa]))+'</details>';
  const tabLabels = {
    journey: t('Customer journey','مسیر مشتری'),
    comparison: t('Compare fitters','مقایسه نصاب‌ها'),
    profile: t('Fitter profile','پروفایل نصاب'),
    brief: t('Quote request','درخواست قیمت'),
    scope: t('Materials & extras','مصالح و خدمات جانبی'),
    system: t('Shared controls','کنترل‌های مشترک'),
    testing: t('Testing','آزمون')
  };
  return [
    section('role',t('My role','نقش من'),t('As the Product Designer, I held stakeholder meetings, researched comparable websites, designed the user flows and interfaces, and built the supporting Figma design system.','به‌عنوان طراح محصول، با ذی‌نفعان جلسه داشتم، وب‌سایت‌های مشابه را بررسی کردم، مسیرهای کاربری و رابط‌ها را طراحی کردم و دیزاین سیستم را در فیگما ساختم.'),
      paragraph('The product is in development and testing is underway. Findings and measured outcomes will be added as they become available.','محصول در حال توسعه و آزمون است. یافته‌ها و نتایج اندازه‌گیری‌شده پس از آماده شدن اضافه می‌شوند.')),
    section('journey',t('Connecting discovery to a useful enquiry','از پیدا کردن نصاب تا استعلام قیمت'),
      t('Customers need to choose whom to contact and explain a job they may not know how to describe technically. I connected local search results to fitter profiles, with a route to request a quote from either place. The challenge was balancing the effort of making a request with the detail a fitter needs to respond.','مشتری باید نصاب مناسبی انتخاب کند و کاری را توضیح دهد که شاید اصطلاحات فنی آن را نداند. نتایج جست‌وجوی محلی را به پروفایل نصاب وصل کردم و از هر دو مسیر امکان درخواست قیمت گذاشتم. چالش، برقراری تعادل میان زحمت ثبت درخواست و جزئیات لازم برای پاسخ نصاب بود.')),
    section('comparison',t('Giving customers a consistent basis for comparison','مقایسه نصاب‌ها با معیارهای مشترک'),
      t('The map shows where fitters work. Expand the list and each card puts ratings, review counts, experience, specialisms and availability in the same order. Customers can open a profile to investigate further or request a quote directly.','نقشه محل فعالیت نصاب‌ها را نشان می‌دهد. در فهرست بازشده، امتیاز، تعداد نظرها، سابقه، تخصص و زمان آزاد در کارت‌ها با ترتیب یکسان نمایش داده می‌شود. مشتری می‌تواند پروفایل را ببیند یا مستقیم درخواست قیمت بدهد.'),
      pair(image('map','Local search on the map','جست‌وجوی محلی روی نقشه'),image('results','Expanded results list','فهرست بازشده نتایج'))+
      image('results-detail','One result card with both enquiry routes','یک کارت نتیجه با دو مسیر اقدام')+
      paragraph('Several signals compete for space on a phone. Testing needs to establish which details customers actually use when shortlisting.','در موبایل این اطلاعات فضای محدودی دارند. در آزمون باید مشخص شود مشتریان برای انتخاب اولیه واقعاً از کدام جزئیات استفاده می‌کنند.')),
    section('profile',t('Making the profile useful before asking for contact','بررسی پروفایل پیش از تماس'),
      t('I organized the profile around an overview, portfolio, reviews and service packages. Customers can inspect previous work, check what a package includes, and choose between requesting a quote and adding the fitter to a project for later. Testing will show how these details influence their decision.','پروفایل را به معرفی، نمونه‌کار، نظر مشتریان و بسته‌های خدماتی تقسیم کردم. مشتری می‌تواند اجرای قبلی را ببیند، خدمات هر بسته را بررسی کند و بین درخواست قیمت یا افزودن نصاب به پروژه برای بعد انتخاب کند. اثر این جزئیات بر تصمیم مشتری در آزمون بررسی می‌شود.'),
      image('overview','Fitter profile and service area','پروفایل نصاب و محدوده خدمات','mh-full')+
      image('portfolio-detail','Portfolio · Completed flooring projects','نمونه‌کارها · پروژه‌های اجراشده')+
      image('packages-detail','Service packages · Inclusions and starting prices','بسته‌های خدماتی · جزئیات و قیمت پایه')+
      '<details class="customer-gallery"><summary>'+t('View the full profile screens','نمایش صفحه‌های کامل پروفایل')+'</summary>'+strip([['portfolio','Portfolio','نمونه‌کارها'],['reviews','Reviews','نظرها'],['packages','Packages','بسته‌ها']])+'</details>'),
    section('brief',t('Helping customers describe work without exact technical knowledge','شرح پروژه بدون نیاز به اطلاعات دقیق فنی'),
      t('Each screen asks about one topic. A customer can choose a size range, say they are unsure which service or materials they need, or explain that they are only looking for quotes. Back and Next keep navigation familiar, and the final Notes screen offers Send Request.','هر صفحه به یک موضوع اختصاص دارد. مشتری می‌تواند بازه مساحت را انتخاب کند، درباره نوع خدمت یا مصالح اعلام تردید کند یا بگوید فعلاً فقط قیمت می‌خواهد. کنترل‌های بازگشت و ادامه ثابت‌اند و در مرحله پایانی توضیحات، دکمه ارسال درخواست دیده می‌شود.'),
      strip([steps[0],steps[1],steps[3],steps[4]])+
      paragraph('Asking one question at a time limits the information on each screen but adds transitions. I would compare the nine-step flow with a shorter version that groups related questions.','پرسیدن یک سؤال در هر صفحه حجم اطلاعات را کم می‌کند اما تعداد جابه‌جایی‌ها را بالا می‌برد. این مسیر نه‌مرحله‌ای را با نسخه کوتاه‌تری که پرسش‌های مرتبط را کنار هم دارد مقایسه می‌کنم.')+gallery),
    section('scope',t('Making the less obvious parts of the job explicit','روشن کردن جزئیات اجرایی پروژه'),
      t('Material supply and additional work answer different questions. A customer might already own the flooring but still need help removing the old surface, levelling the floor, moving furniture or trimming doors. Photos and notes give them somewhere to show what the predefined choices miss. Whether this reduces follow-up messages is a question for testing.','تأمین مصالح و کارهای جانبی دو موضوع جدا هستند. مشتری شاید کف‌پوش را خریده باشد اما برای جمع‌کردن پوشش قبلی، ترازکردن کف، جابه‌جایی مبلمان یا کوتاه‌کردن درها کمک بخواهد. عکس و یادداشت برای جزئیاتی است که در گزینه‌ها نمی‌گنجند. کاهش پیام‌های پیگیری هنوز نیاز به آزمون دارد.'),
      pair(image(...steps[3]),image(...steps[6]))+image('photos','Photo upload · Selected files and their status','بارگذاری عکس · فایل‌های انتخاب‌شده و وضعیت آن‌ها','aria-filter')),
    section('system',t('Keeping the journey consistent','یکپارچگی مسیر مشتری'),
      t('I used the shared component library for fields, selection controls, buttons and interaction states. The radio control below lets customers give one answer about who will supply the materials.','برای فیلدها، انتخاب‌ها، دکمه‌ها و وضعیت‌های تعاملی از کتابخانه مشترک استفاده کردم. مشتری با کنترل تک‌انتخابی زیر مشخص می‌کند چه کسی مصالح را تأمین خواهد کرد.'),
      pair(image('../fitters-direct/system/choices-detail','Library · Radio control','کتابخانه · کنترل تک‌انتخابی'),image('materials-detail','Request form · Choosing the material supplier','فرم درخواست · انتخاب تأمین‌کننده مصالح'))+
      '<a href="#case-fitters-direct">'+t('Explore the design system in the fitter quotation case study','بررسی دیزاین سیستم در مطالعه موردی پیشنهاد قیمت نصاب')+'</a>'),
    section('testing',t('What testing needs to establish','آنچه باید در آزمون روشن شود'),
      t('I would follow customers from their first search to a submitted request, then ask fitters to review the resulting brief. Five questions would guide the evaluation.','مشتریان را از اولین جست‌وجو تا ارسال درخواست دنبال می‌کنم و سپس از نصاب‌ها می‌خواهم شرح پروژه را بررسی کنند. پنج پرسش راهنمای این ارزیابی است.'),
      '<ul>'+[
        t('Which card and profile details do customers use to shortlist fitters?','مشتریان برای انتخاب اولیه به چه اطلاعاتی در کارت و پروفایل رجوع می‌کنند؟'),
        t('Do customers understand the service names and additional-work options?','آیا نام خدمات و گزینه‌های کار جانبی برای مشتری روشن است؟'),
        t('Where do they hesitate, go back or abandon the request?','کجا مکث می‌کنند، برمی‌گردند یا درخواست را رها می‌کنند؟'),
        t('Do uncertainty options help them answer accurately?','آیا گزینه‌های «مطمئن نیستم» به پاسخ دقیق‌تر کمک می‌کنند؟'),
        t('Can fitters respond from the brief, and what do they still need to ask?','آیا اطلاعات برای پاسخ نصاب کافی است و چه پرسش‌هایی باقی می‌ماند؟')
      ].map(q=>'<li>'+q+'</li>').join('')+'</ul>')
  ].map(item => ({ ...item, tabLabel: tabLabels[item.key] ?? item.title }));
}
