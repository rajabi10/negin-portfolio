import { showcaseLayout } from './showcase-layout.mjs';

export function paysrSections(lang) {
  const { t, section, figure } = showcaseLayout(lang, '/assets/project-media/paysr/');
  const paragraph = (en, fa) => '<p>' + t(en, fa) + '</p>';
  // Tall pages scroll inside their frame; short ones show whole. Both carry the "Open full image" link.
  const image = (file, en, fa, short) => figure(file, t(en, fa), short ? 'mh-full mh-short' : 'mh-full');
  const placeholder = '<p class="pc-data-note">' + t('Data shown is placeholder data.', 'داده‌های نمایش‌داده‌شده نمونه هستند.') + '</p>';
  return [
    section('challenge', t('The design challenge', 'چالش طراحی'),
      t('paySR is a payment orchestration platform. Merchants connect several payment providers (Stripe, Adyen, Checkout.com and others) and need to decide which provider handles each payment, what happens when one fails, and whether the money they expected actually arrived.',
        'paySR یک پلتفرم مدیریت و مسیریابی پرداخت است. پذیرنده‌ها چند ارائه‌دهنده پرداخت (Stripe، Adyen، Checkout.com و دیگران) را متصل می‌کنند و باید تصمیم بگیرند هر پرداخت را کدام ارائه‌دهنده انجام دهد، اگر یکی ناموفق بود چه اتفاقی بیفتد و آیا مبلغی که انتظارش را داشتند واقعاً رسیده است.') ,
      paragraph('The platform team needs the opposite view: is every provider healthy, which merchants are affected, and where do mismatches come from.',
        'تیم پلتفرم به نمای مقابل نیاز دارد: آیا همه ارائه‌دهنده‌ها سالم‌اند، کدام پذیرنده‌ها تحت تأثیرند و مغایرت‌ها از کجا می‌آیند.') +
      paragraph('I designed both products, the merchant panel and the admin panel, over 100 screens, working with product and engineering in regular syncs. I owned flows, states and edge cases, interaction specs and UI, on one shared design system based on shadcn/ui in Figma.',
        'طراحی هر دو محصول با من بود، پنل پذیرنده و پنل ادمین، با بیش از ۱۰۰ صفحه، و در جلسات منظم با تیم محصول و مهندسی کار می‌کردم. مسیرها، وضعیت‌ها و حالت‌های خاص، مشخصات تعامل و رابط کاربری بر عهده من بود، همه بر پایه یک دیزاین سیستم مشترک مبتنی بر shadcn/ui در فیگما.')),
    section('merchant-dashboard', t('Giving merchants a routing dashboard they can shape', 'داشبورد مسیریابی که پذیرنده خودش می‌چیند'),
      t('The merchant dashboard puts routing performance first: top and worst routing rules with success rate and volume, a fallback efficiency monitor per country, routing efficiency by rule type (mandatory, preferred, smart), the fallback outcome mix and the routing success trend. Merchants can add, remove and reorder widgets, and switch between sales and payouts.',
        'داشبورد پذیرنده عملکرد مسیریابی را در اولویت می‌گذارد: بهترین و ضعیف‌ترین قواعد مسیریابی با نرخ موفقیت و حجم، پایش کارایی مسیر جایگزین به تفکیک کشور، کارایی مسیریابی بر اساس نوع قاعده (اجباری، ترجیحی، هوشمند)، ترکیب نتایج مسیر جایگزین و روند موفقیت مسیریابی. پذیرنده می‌تواند ابزارک‌ها را اضافه، حذف و جابه‌جا کند و میان فروش و تسویه جابه‌جا شود.'),
      image('merchant-dashboard', 'Merchant dashboard · Routing rules, fallback monitor, routing efficiency and success trend', 'داشبورد پذیرنده · قواعد مسیریابی، پایش مسیر جایگزین، کارایی مسیریابی و روند موفقیت') + placeholder),
    section('routing', t('Making routing setup clear, region by region', 'تنظیم مسیریابی، روشن و منطقه به منطقه'),
      t('Routing is configured per country or region. Each row shows its checkout and rules status side by side, so a merchant sees at a glance what is complete and what still needs setup. The empty state leads straight into configuration, and deleting a region with active rules has its own guarded flow.',
        'مسیریابی برای هر کشور یا منطقه جداگانه تنظیم می‌شود. هر ردیف وضعیت صفحه پرداخت و قواعد را کنار هم نشان می‌دهد تا پذیرنده در یک نگاه ببیند چه چیزی کامل است و چه چیزی هنوز تنظیم نشده. حالت خالی مستقیم به تنظیمات می‌رسد و حذف منطقه‌ای که قاعده فعال دارد مسیر محافظت‌شده خودش را دارد.'),
      image('routing-empty', 'Payment routing configuration · Empty state with one unconfigured region', 'تنظیم مسیریابی پرداخت · حالت خالی با یک منطقه تنظیم‌نشده', true) +
      image('routing-configured', 'Payment routing configuration · One complete region and two that still need setup', 'تنظیم مسیریابی پرداخت · یک منطقه کامل و دو منطقه در انتظار تنظیم', true) + placeholder),
    section('checkout', t('Controlling checkout order and fallback', 'کنترل ترتیب صفحه پرداخت و مسیر جایگزین'),
      t('For each payment method (cards, digital wallets, bank transfer, open banking, BNPL) merchants drag providers into priority order and choose whether to turn on extended fallback, which lets the system try other contracted providers when the default path is exhausted.',
        'برای هر روش پرداخت (کارت، کیف پول دیجیتال، انتقال بانکی، بانکداری باز، BNPL) پذیرنده ارائه‌دهنده‌ها را با کشیدن به ترتیب اولویت می‌چیند و انتخاب می‌کند مسیر جایگزین گسترده فعال باشد یا نه؛ قابلیتی که به سیستم اجازه می‌دهد وقتی مسیر پیش‌فرض به نتیجه نرسید، سراغ دیگر ارائه‌دهنده‌های طرف قرارداد برود.'),
      image('checkout-cards', 'Checkout · Card payments and digital wallets with providers in priority order', 'صفحه پرداخت · کارت و کیف پول دیجیتال با ارائه‌دهنده‌ها به ترتیب اولویت', true) +
      image('checkout-wallets', 'Checkout · Extended fallback turned on for digital wallets', 'صفحه پرداخت · مسیر جایگزین گسترده برای کیف پول دیجیتال فعال است', true) + placeholder),
    section('admin-dashboard', t('Giving the platform team one operations view', 'یک نمای عملیاتی برای تیم پلتفرم'),
      t('The admin dashboard covers transaction summary, approval rate trend, provider health and providers at risk, PSP uptime and incidents, payment and card mix, top countries and 3DS performance, with tabs for provider, routing, merchants and admin operations.',
        'داشبورد ادمین خلاصه تراکنش‌ها، روند نرخ تأیید، سلامت ارائه‌دهنده‌ها و ارائه‌دهنده‌های در معرض خطر، دسترس‌پذیری و رخدادهای PSP، ترکیب روش‌های پرداخت و کارت، کشورهای برتر و عملکرد 3DS را پوشش می‌دهد و برای ارائه‌دهنده، مسیریابی، پذیرنده‌ها و عملیات ادمین زبانه‌های جدا دارد.'),
      image('admin-dashboard', 'Admin dashboard · Transaction summary, approval trend, provider health, uptime and payment mix', 'داشبورد ادمین · خلاصه تراکنش‌ها، روند تأیید، سلامت ارائه‌دهنده‌ها، دسترس‌پذیری و ترکیب پرداخت') + placeholder),
    section('reconciliation', t('Turning reconciliation into something you can act on', 'مغایرت‌گیری که بشود بر اساسش اقدام کرد'),
      t('A finance team opens this report with one question: did the money we expected arrive?',
        'تیم مالی این گزارش را با یک سؤال باز می‌کند: آیا مبلغی که انتظارش را داشتیم رسیده است؟'),
      paragraph('<strong>The answer comes first.</strong> Five figures sit at the top: match rate, mismatches, unreconciled amount, time to reconcile and open exceptions. Each has one plain sentence under it, so nobody has to guess what a number means.',
        '<strong>اول، جواب.</strong> پنج عدد بالای صفحه می‌آید: درصد تطبیق، تعداد مغایرت‌ها، مبلغ تطبیق‌نشده، زمان تطبیق و استثناهای باز. زیر هر عدد یک جمله ساده هست تا کسی مجبور نباشد معنی آن را حدس بزند.') +
      image('reconciliation-figures', 'Reconciliation report · Five figures, each explained in one sentence', 'گزارش مغایرت‌گیری · پنج عدد، هر کدام با یک جمله توضیح', true) +
      paragraph('<strong>Then the cause.</strong> Mismatches are split by type, such as amount, fees or a transaction missing on one side, so the team knows where to look.',
        '<strong>بعد، علت.</strong> مغایرت‌ها بر اساس نوع جدا می‌شوند، مثل مبلغ، کارمزد یا تراکنشی که در یکی از دو طرف نیست، تا تیم بداند کجا را بررسی کند.') +
      paragraph('<strong>Then the urgency.</strong> Open exceptions are grouped by age, so the oldest ones are not lost in a total.',
        '<strong>و بعد، فوریت.</strong> استثناهای باز بر اساس مدت باز ماندن گروه‌بندی می‌شوند تا قدیمی‌ترین‌ها در عدد کل گم نشوند.') +
      image('reconciliation-causes', 'Reconciliation report · Mismatches by type and open exceptions by age', 'گزارش مغایرت‌گیری · مغایرت‌ها بر اساس نوع و استثناهای باز بر اساس مدت', true) +
      image('reconciliation-report', 'Reconciliation report · The full page with figures, trends and breakdowns', 'گزارش مغایرت‌گیری · صفحه کامل با عددها، روندها و تفکیک‌ها') + placeholder),
    section('system', t('Design system and handoff', 'دیزاین سیستم و تحویل به توسعه'),
      t('Both panels share one component library: tables with search, filters and export, metric cards, charts and tooltips, status badges, dialogs and side navigation. Every flow was specified with empty, loading, error and permission states, and I reviewed builds with engineering before release.',
        'هر دو پنل از یک کتابخانه مؤلفه مشترک استفاده می‌کنند: جدول با جست‌وجو، فیلتر و خروجی، کارت شاخص، نمودار و راهنمای ابزار، نشان وضعیت، دیالوگ و ناوبری کناری. هر مسیر با حالت‌های خالی، بارگذاری، خطا و سطح دسترسی مشخص شد و پیش از انتشار، نسخه‌های ساخته‌شده را با تیم مهندسی مرور کردم.')),
    section('reflection', t('Project status and reflection', 'وضعیت پروژه و بازنگری'),
      t('Designed with the Ronexer team and built by Ronexer engineering. What I would evaluate next: how merchants actually use fallback settings, and whether reconciliation alerts reduce time to resolve mismatches.',
        'با تیم Ronexer طراحی و به دست تیم مهندسی Ronexer ساخته شد. در ارزیابی بعدی بررسی می‌کنم پذیرنده‌ها در عمل چطور از تنظیمات مسیر جایگزین استفاده می‌کنند و آیا هشدارهای مغایرت‌گیری زمان رفع مغایرت را کم می‌کند.'))
  ];
}
