import { bimehbazarSections } from './bimehbazar-study.mjs';
import { showcaseLayout } from './showcase-layout.mjs';
import { customerSections } from './fitters-customer.mjs';
import { fittersSections } from './fitters-study.mjs';
import { lingomasterSections } from './lingomaster-study.mjs';
import { paysrSections } from './paysr-study.mjs';
import { reeraSections } from './reera-study.mjs';
import { ariaCharkhSections } from './aria-charkh-showcase.mjs';
import { greenticketSections } from './greenticket-showcase.mjs';
import { nemadeshahrSections } from './nemadeshahr-showcase.mjs';
import { novinSections } from './novin-showcase.mjs';
import { hakanSections } from './hakan-showcase.mjs';
import { mahoorSections } from './mahoor-showcase.mjs';
import { icon } from './desk-icons.mjs';
import { readFileSync } from 'node:fs';
import { projects as published } from './content.mjs';

const featured = ['paysr', 'fitters-direct', 'porsanto', 'hesabdari', 'coursera'];
const filters = ['B2B', 'B2C', 'C2C', 'Fintech', 'Cloud', 'E-commerce'];
const colors = {
  'fitters-customer': ['#e1ede5', '#22573c'], paysr: ['#201d48', '#c9bcff'], 'fitters-direct': ['#dcebdc', '#174d36'],
  porsanto: ['#e7e3f7', '#494067'], hesabdari: ['#ddedee', '#18504e'],
  coursera: ['#e0ecfc', '#183d78'], bimehbazar: ['#efe7da', '#695332'],
  lingomaster: ['#e7f0fa', '#255282'], goldtravel: ['#e0eff7', '#26506c'], reera: ['#feecd2', '#72391b'],
  greenticket: ['#d1eab6', '#1d502d'], nemadeshahr: ['#e9e4d9', '#43372a'],
  mahoor: ['#ece2fb', '#4a3272'], parsia: ['#d8e4f0', '#284462'],
  'aria-charkh': ['#ffe0d6', '#7d3423'], 'novin-cloud': ['#d8edfa', '#214e71'],
  cloud: ['#e1e8ed', '#2c4353']
};
const categories = {
  bimehbazar: ['B2C', 'Fintech', 'E-commerce'], coursera: ['B2C'],
  porsanto: ['B2B', 'Fintech'], hesabdari: ['B2B', 'B2C', 'Fintech'], goldtravel: ['B2B']
};
const localMedia = '/assets/project-media/';
const art = '/assets/cases/';
const both = (en, fa) => ({en, fa});
const screen = (file, en, fa) => ({file, label: both(en, fa)});
// Designed hero images for the imported case studies.
const heroes = {
  porsanto:{file:both(localMedia+'porsanto/hero.webp',localMedia+'porsanto/hero-fa.webp'),alt:both('Every commission. Traceable. The Porsanto dashboard and the screen for releasing allocated commission credit.','هر پورسانت، قابل پیگیری. داشبورد پورسانتو و صفحه آزادسازی اعتبار تخصیص‌داده‌شده.')},
  hesabdari:{file:both(localMedia+'hesabdari/hero.webp',localMedia+'hesabdari/hero-fa.webp'),alt:both('Log it today. Keep the streak. The Hesab.Link home screen, rewards points and the daily logging streak.','امروز ثبت کن، رکوردت را حفظ کن. صفحه خانه حساب‌لینک، امتیازها و رکورد ثبت روزانه.')},
  coursera:{file:both(localMedia+'coursera/hero.webp',localMedia+'coursera/hero-fa.webp'),alt:both('Small nudges. Finished courses. The My Learning page with a progress nudge, and the learner level badges.','یادآوری‌های کوچک، دوره‌های تمام‌شده. صفحه یادگیری من با یادآوری پیشرفت و نشان‌های سطح یادگیرنده.')},
  bimehbazar:{file:both(localMedia+'bimehbazar/hero.webp',localMedia+'bimehbazar/hero-fa.webp'),alt:both('Clearer offers. Confident buyers. The insurance offer page before and after the redesign, and the new filters.','پیشنهاد روشن‌تر، خرید مطمئن‌تر. صفحه پیشنهادهای بیمه پیش و پس از بازطراحی و فیلترهای جدید.')},
  goldtravel:{file:both(localMedia+'goldtravel/hero.webp',localMedia+'goldtravel/hero-fa.webp'),alt:both('Hotels. Flights. One desk. The Gold Travel flight search and hotel results pages.','هتل و پرواز، یک میز رزرو. صفحه‌های جست‌وجوی پرواز و نتایج هتل در گلد تراول.')}
};
const projects = [
  {slug:'paysr',hero:{file:both(localMedia+'paysr/hero.webp',localMedia+'paysr/hero-fa.webp'),alt:both('Route payments. See what arrived. The paySR reconciliation overview and the checkout screen with provider order and fallback.','مسیر پرداخت را بچین، نتیجه را ببین. نمای کلی مغایرت‌گیری paySR و صفحه پرداخت با ترتیب ارائه‌دهنده‌ها و مسیر جایگزین.')}, name:'paySR', cats:['B2B','Fintech'], noun:both('Payment orchestration','مدیریت پرداخت'), summary:both('Merchant and admin tools for routing payments, monitoring transactions, and reviewing risk.','ابزارهای پذیرنده و ادمین برای مسیریابی پرداخت، پایش تراکنش‌ها و بررسی ریسک.'), format:both('Case study','مطالعه موردی'), nda:true, monogram:'paySR'},
  {slug:'fitters-direct',name:'Fitters Direct',cats:['B2B','B2C'],
    noun:both('Professional services marketplace · Fitter workspace','بازار خدمات تخصصی · پنل نصاب'),
    subtitle:both('Making scope, estimates and payment expectations explicit','شفاف کردن محدوده کار، برآورد هزینه و شرایط پرداخت'),
    summary:both('Fitters Direct connects customers with flooring professionals. In the fitter workspace, a customer’s request becomes a quote that defines the work, its price and when invoices can be issued.','فیترز دایرکت مشتریان را به نصاب‌های کف‌پوش وصل می‌کند. نصاب در پنل خود درخواست مشتری را به پیشنهاد قیمتی تبدیل می‌کند که محدوده کار، هزینه و زمان صدور صورت‌حساب را مشخص می‌کند.'),
    format:both('Case study','مطالعه موردی'),role:both('Product Designer','طراح محصول'),
    hero:{file:both(localMedia+'fitters-direct/hero.webp',localMedia+'fitters-direct/hero-fa.webp'),alt:both('Fixed or hourly. One quote. The quote builder’s pricing choice and staged invoice schedule.','ثابت یا ساعتی، یک پیشنهاد قیمت. انتخاب روش قیمت‌گذاری و زمان‌بندی مرحله‌ای صورت‌حساب در ابزار ساخت پیشنهاد.')},
    gallery:[screen(localMedia+'fitters-direct/opening.webp','Create quote · Project details and pricing method','تنظیم پیشنهاد قیمت · جزئیات پروژه و روش قیمت‌گذاری')]},
  {slug:'fitters-customer',name:'Fitters Direct · Customer experience',cats:['B2C'],
    noun:both('Customer experience · Responsive web','تجربه مشتری · وب واکنش‌گرا'),
    subtitle:both('Helping customers find a fitter and explain their project','یافتن نصاب و شرح پروژه از نگاه مشتری'),
    summary:both('I designed the customer experience across fitter discovery, profiles and a guided quote request. The aim was to give customers enough information to make an informed enquiry while collecting useful project context for the fitter.','مسیر پیدا کردن نصاب، بررسی پروفایل و درخواست گام‌به‌گام قیمت را طراحی کردم تا مشتری بتواند آگاهانه استعلام بگیرد و نصاب اطلاعات اولیه لازم برای بررسی پروژه را داشته باشد.'),
    role:both('Product Designer','طراح محصول'),format:both('Case study','مطالعه موردی'),
    hero:{file:both(localMedia+'fitters-customer/hero.webp',localMedia+'fitters-customer/hero-fa.webp'),alt:both('Compare fitters. Ask for a quote. A fitter profile, local search results and the first step of the quote request.','مقایسه نصاب‌ها، درخواست قیمت. پروفایل نصاب، نتایج جست‌وجوی محلی و اولین مرحله درخواست قیمت.')},
    gallery:[screen(localMedia+'fitters-customer/overview-detail.webp','Fitter profile overview','معرفی نصاب')]},
  ...['porsanto','hesabdari','coursera','bimehbazar','goldtravel'].map(slug => {
    const p = published.find(item=>item.slug===slug);
    return {slug, name:p.name, cats:categories[slug], noun:both(p.en.category,p.fa.category), summary:both(p.en.description,p.fa.description), cover:'/assets/'+p.image, original:p, hero:heroes[slug]};
  }),
  {slug:'parsia', name:'Parsia Engineering', cats:['B2B'], noun:both('Renewable energy & industrial solutions','انرژی‌های تجدیدپذیر و راهکارهای صنعتی'), summary:both('A corporate website helping prospective business clients explore renewable-energy solutions and industrial services, review project experience, and request a consultation.','وب‌سایتی شرکتی که به مشتریان سازمانی کمک می‌کند راهکارهای انرژی تجدیدپذیر و خدمات صنعتی را بشناسند، پروژه‌های پیشین را بررسی کنند و درخواست مشاوره بدهند.'),hero:{file:both(localMedia+'parsia/hero.webp',localMedia+'parsia/hero-fa.webp'),alt:both('See the work. Get a quote. The A.P.T.R. home page and the renewable energy project directory.','پروژه‌ها را ببینید، استعلام بگیرید. صفحه نخست A.P.T.R. و فهرست پروژه‌های انرژی تجدیدپذیر.')},gallery:[
    screen(localMedia+'parsia-landing.jpg','Parsia Engineering’s landing page and project directory','صفحه نخست پارسیا و فهرست پروژه‌های مهندسی'),
    screen(localMedia+'parsia-projects.jpg','Project and service pages across the engineering website','صفحات خدمات و پروژه‌های مهندسی پارسیا')]},
  {slug:'lingomaster', name:'Lingomaster', cats:['B2C'], noun:both('EdTech','فناوری آموزشی'),
    subtitle:both('From choosing a tutor to managing lessons','از انتخاب مدرس تا مدیریت جلسات'),
    summary:both('Lingomaster is an English-learning platform intended for a Chinese audience. It connects tutor discovery, lesson reservations, assessments, learning resources and student class management.','لینگومستر پلتفرمی برای یادگیری انگلیسی است که برای مخاطبان چینی طراحی شده است. زبان‌آموزان می‌توانند مدرس پیدا کنند، کلاس رزرو کنند و به آزمون‌ها، منابع آموزشی و سوابق جلسات خود دسترسی داشته باشند.'),
    format:both('Case study','مطالعه موردی'), role:both('UI/UX Designer · Shared project ownership','طراح رابط و تجربه کاربری · مسئولیت مشترک پروژه'),
    hero:{file:both(localMedia+'lingomaster/hero.webp',localMedia+'lingomaster/hero-fa.webp'),alt:both('Pick a tutor. Book the class. A tutor profile with an introduction video, and the mobile class calendar.','مدرس را انتخاب کن، کلاس را رزرو کن. پروفایل مدرس با ویدیوی معرفی و تقویم کلاس در موبایل.')},
    gallery:[screen(localMedia+'lingomaster/profile-overview.webp','Tutor introduction and booking choices','معرفی مدرس و گزینه‌های رزرو کلاس')]},
  {slug:'reera',hero:{file:both(localMedia+'reera/hero.webp',localMedia+'reera/hero-fa.webp'),alt:both('List a home. Get the enquiry. The Reera listing wizard and a property listing page.','آگهی ملک ثبت کن، درخواست بگیر. مراحل ثبت آگهی ریرا و صفحه آگهی ملک.')},name:'Reera',cats:['C2C'],noun:both('Classifieds marketplace','بازار آگهی‌های آنلاین'),subtitle:both('Designing the journey from creating a listing to making an enquiry','طراحی مسیر از ثبت آگهی تا درخواست اطلاعات'),summary:both('A desktop and mobile property-listing journey within a multi-category marketplace, from entering the details to evaluating a property and managing the listing.','مسیر ثبت و بررسی آگهی ملک در یک بازار چنددسته‌ای، از وارد کردن اطلاعات تا بررسی ملک و مدیریت آگهی در دسکتاپ و موبایل.'),format:both('Case study','مطالعه موردی'),role:both('UI/UX design','طراحی رابط و تجربه کاربری'),gallery:[screen(localMedia+'reera/overview.webp','Property photos, price and enquiry action','تصاویر ملک، قیمت و گزینه تماس')]},
  {slug:'greenticket',hero:{file:both(localMedia+'greenticket/hero.webp',localMedia+'greenticket/hero-fa.webp'),alt:both('Enter it once. Review it twice. The Greenticket landing page, the information review screen and the mobile registration form.','یک بار وارد کن، دو بار بازبینی کن. صفحه نخست گرین‌تیکت، صفحه بازبینی اطلاعات و فرم ثبت‌نام در موبایل.')},name:'Greenticket',cats:['B2C'],noun:both('Lottery-registration service','خدمات ثبت‌نام لاتاری'),subtitle:both('A required registration journey, with room to review','ثبت‌نام با اطلاعات الزامی و فرصت بازبینی'),summary:both('A registration experience for individual and family applicants, organizing personal information, required uploads, and confirmation across desktop and mobile.','تجربه ثبت‌نام فردی و خانوادگی که ورود اطلاعات شخصی، بارگذاری مدارک لازم و تأیید نهایی را در دسکتاپ و موبایل سامان می‌دهد.'),role:null,gallery:[screen(localMedia+'greenticket/opening.webp','Individual registration summary with edit action and fictional applicant details','خلاصه ثبت‌نام فردی با اطلاعات فرضی و گزینه ویرایش')]},
  {slug:'nemadeshahr',hero:{file:both(localMedia+'nemadeshahr/hero.webp',localMedia+'nemadeshahr/hero-fa.webp'),alt:both('See the landmark. Order your own. The Nemadeshahr home page and the project order form.','نمونه‌کار را ببین، سفارش خودت را بده. صفحه نخست نمادشهر و فرم سفارش پروژه.')},name:'Nemadeshahr',cats:['B2B'],noun:both('Urban design & fabrication','طراحی و ساخت المان‌های شهری'),subtitle:both('From inspiration to a project enquiry','از ایده تا درخواست اجرای پروژه'),summary:both('A portfolio-led website presenting urban sculptures, landmarks, and decorative installations, with a path from viewing completed work to requesting a similar project.','وب‌سایتی برای معرفی مجسمه‌ها، نشانه‌های شهری و آثار تزئینی که از دیدن نمونه‌کارها به درخواست اجرای پروژه‌ای مشابه می‌رسد.'),role:null,gallery:[screen(localMedia+'nemadeshahr/hero.webp','Urban sculptures on the Nemadeshahr homepage','المان‌های شهری در صفحه نخست نمادشهر')]},
  {slug:'mahoor',hero:{file:both(localMedia+'mahoor/hero.webp',localMedia+'mahoor/hero-fa.webp'),alt:both('Every spec. In two languages. The Mahoor Carpet home page, a product page with full specifications and mobile browsing.','همه مشخصات، به دو زبان. صفحه نخست فرش ماهور، صفحه محصول با مشخصات کامل و مرور محصولات در موبایل.')},name:'Mahoor Carpet',cats:['B2B','B2C'],noun:both('Bilingual website · Product catalogue','وب‌سایت دوزبانه · کاتالوگ محصولات'),summary:both('A bilingual website for a carpet manufacturer and exporter, combining brand storytelling with product exploration, detailed specifications, and customer and partnership enquiries.','وب‌سایتی دوزبانه برای یک تولیدکننده و صادرکننده فرش که روایت برند، مرور محصولات و مشخصات فنی را در کنار درخواست‌های مشتریان و شرکای تجاری قرار می‌دهد.'),role:both('Lead UI/UX Designer','طراح ارشد رابط و تجربه کاربری'),gallery:[screen(localMedia+'mahoor/hero.webp','Mahoor Carpet’s English homepage','صفحه نخست انگلیسی فرش ماهور')]},
  {slug:'aria-charkh',hero:{file:both(localMedia+'aria-charkh/hero.webp',localMedia+'aria-charkh/hero-fa.webp'),alt:both('Compare bikes. Check every spec. The Aria Charkh home page, a bicycle product page and the mobile product view.','گزینه‌ها را ببینید، جزئیات را بررسی کنید. صفحه نخست آریا چرخ، صفحه محصول دوچرخه و نمای محصول در موبایل.')},name:'Aria Charkh',cats:['B2C','E-commerce'],noun:both('Bicycle e-commerce','فروشگاه اینترنتی دوچرخه'),subtitle:both('Explore the options. Inspect the details.','گزینه‌ها را ببینید و جزئیات را بررسی کنید.'),summary:both('An online bicycle and accessories store combining product discovery, technical specifications, and purchase controls across desktop and mobile.','فروشگاه اینترنتی دوچرخه و لوازم جانبی که جست‌وجوی محصول، بررسی مشخصات فنی و انتخاب برای خرید را در دسکتاپ و موبایل کنار هم می‌آورد.'),role:null,gallery:[screen(localMedia+'aria-charkh/selection.webp','Black wide-tire bicycle with size and colour selection and purchase summary','دوچرخه مشکی با تایر پهن، انتخاب رنگ و سایز و خلاصه خرید')]},
  {slug:'novin-cloud',hero:{file:both(localMedia+'novin-cloud/hero.webp',localMedia+'novin-cloud/hero-fa.webp'),alt:both('Choose by need. Find the plan. The Novin Cloud private-cloud intro and the solutions grid.','از نیاز کسب‌وکار شروع کنید، به پلن مناسب برسید. معرفی ابر خصوصی نوین و فهرست راهکارها.')},name:'Novin Cloud',cats:['B2B','Cloud'],noun:both('Cloud solutions','راهکارهای ابری'),summary:both('A cloud-services website that organizes its offering around business contexts, solution details, and technical services, with paths to plan selection and consultation.','وب‌سایتی برای معرفی خدمات ابری بر اساس نیاز کسب‌وکار، جزئیات راهکارها و خدمات فنی، همراه با گزینه‌های انتخاب پلن و درخواست مشاوره.'),subtitle:both('From business needs to cloud solutions','از نیاز کسب‌وکار تا راهکار ابری'),role:null,gallery:[screen(localMedia+'novin-cloud/opening.webp','Solution overview and business-category tiles','معرفی راهکارها و دسته‌های کسب‌وکار')]},
  {slug:'cloud',hero:{file:both(localMedia+'hakan/hero.webp',localMedia+'hakan/hero-fa.webp'),alt:both('Size the server. See the price. The Hakan Server cloud-server page with its resource configurator, and the plan comparison table.','منابع را تنظیم کنید، قیمت را ببینید. صفحه سرور ابری هاکان سرور با پیکربندی منابع و جدول مقایسه پلن‌ها.')},name:'Hakan Server',cats:['B2B','Cloud'],noun:both('Cloud infrastructure & hosting','زیرساخت ابری و میزبانی وب'),summary:both('A cloud-server and hosting website that brings service discovery, resource configuration, and plan comparison into one experience for people choosing infrastructure for their websites and applications.','وب‌سایت خدمات ابری و میزبانی هاکان سرور به کاربران کمک می‌کند خدمات را بشناسند، منابع سرور را تنظیم کنند و پلن‌ها را برای وب‌سایت یا اپلیکیشن خود مقایسه کنند.'),role:both('Lead UI/UX Designer','طراح ارشد رابط و تجربه کاربری'),gallery:[screen(localMedia+'hakan/opening.webp','Hakan Server cloud-server page and resource configurator','صفحه سرور ابری هاکان سرور و پنل تنظیم منابع')]}
];
const liveSites={parsia:'parsia-eng.com',nemadeshahr:'nemadeshahr.com',mahoor:'mahoorcarpet.com',cloud:'hakanserver.com','novin-cloud':'novin.cloud'};
const openings={"paysr": {"title": ["One place to route, monitor and review payments.", "یک جا برای مسیریابی، پایش و بررسی پرداخت‌ها."], "summary": ["Merchant and admin tools for a payment orchestration platform, used to route payments, monitor transactions and review risk.", "ابزارهای پذیرنده و ادمین برای یک پلتفرم مدیریت پرداخت، برای مسیریابی پرداخت‌ها، پایش تراکنش‌ها و بررسی ریسک."], "role": ["Product Designer, in a product and engineering team at Ronexer", "طراح محصول در تیم محصول و مهندسی Ronexer"], "platform": ["Desktop web (merchant panel and admin panel)", "وب دسکتاپ (پنل پذیرنده و پنل ادمین)"]}, "fitters-direct": {"title": ["Quotes that make scope, price and payment clear.", "پیشنهاد قیمتی که کار، هزینه و پرداخت را روشن می‌کند."], "summary": ["Fitters Direct connects customers with flooring fitters. In the fitter workspace, a customer’s request becomes a quote that sets the work, the price and the invoice schedule.", "فیترز دایرکت مشتریان را به نصاب‌های کف‌پوش وصل می‌کند. در پنل نصاب، درخواست مشتری به پیشنهاد قیمتی تبدیل می‌شود که کار، هزینه و زمان صدور صورت‌حساب را مشخص می‌کند."], "status": ["In testing", "در حال آزمون"]}, "fitters-customer": {"title": ["From finding a fitter to a clear quote request.", "از یافتن نصاب تا درخواست قیمت روشن."], "summary": ["The customer side of Fitters Direct: finding a fitter, comparing profiles and requesting a quote. Customers enquire with confidence, and fitters get the details they need to price the job.", "بخش مشتری فیترز دایرکت: یافتن نصاب، مقایسه پروفایل‌ها و درخواست قیمت. مشتری با اطمینان استعلام می‌گیرد و نصاب جزئیات لازم برای قیمت‌گذاری را دریافت می‌کند."], "status": ["In testing", "در حال آزمون"], "platform": ["Responsive web", "وب واکنش‌گرا"]}, "porsanto": {"title": ["Clarity in every payout.", "شفافیت در هر پرداخت."], "summary": ["A commission platform that helps marketing supervisors manage marketer payouts with clarity and control.", "پلتفرم مدیریت پورسانت که به سرپرستان بازاریابی کمک می‌کند پرداخت به بازاریاب‌ها را شفاف و با کنترل کامل مدیریت کنند."], "role": ["Product Designer", "طراح محصول"], "status": ["Not launched", "منتشرنشده"]}, "hesabdari": {"title": ["Making room for simpler accounting.", "حسابداری، ساده‌تر از همیشه."], "summary": ["An accounting app for individuals and small businesses, designed to make everyday bookkeeping simpler.", "اپلیکیشن حسابداری برای افراد و کسب‌وکارهای کوچک، با هدف ساده‌تر کردن حسابداری روزمره."], "role": ["UI/UX Designer", "طراح رابط و تجربه کاربری"]}, "coursera": {"title": ["Helping learners keep going.", "همراه یادگیرنده، تا پایان مسیر."], "summary": ["Research and design exploring how personalised nudges and gamification could help Coursera learners finish their courses.", "پژوهش و طراحی برای بررسی اینکه یادآوری‌های شخصی‌سازی‌شده و بازی‌وارسازی چگونه می‌توانند به یادگیرندگان کورسرا در تکمیل دوره‌ها کمک کنند."], "role": ["UX Designer & Researcher", "طراح و پژوهشگر تجربه کاربر"]}, "bimehbazar": {"title": ["Instalment terms buyers can see before they choose.", "شرایط اقساط، پیش از انتخاب جلوی چشم خریدار."], "summary": ["A concept redesign of Bimeh Bazar’s car insurance offer page. It puts payment terms on each card and brings the filters together.", "طرح مفهومی برای صفحه پیشنهادهای بیمه خودرو در بیمه‌بازار. شرایط پرداخت روی هر کارت می‌آید و فیلترها یک‌جا جمع می‌شوند."], "role": ["UX Researcher & UI Designer", "پژوهشگر تجربه کاربر و طراح رابط"], "status": ["Concept", "طرح مفهومی"]}, "goldtravel": {"title": ["A clearer journey to the next booking.", "مسیری روشن‌تر تا رزرو بعدی."], "summary": ["A hotel and flight booking platform for travel businesses, designed to make each booking step clearer.", "پلتفرم رزرو هتل و پرواز برای کسب‌وکارهای گردشگری، با مراحل رزرو روشن‌تر."], "role": ["Product Designer", "طراح محصول"]}, "parsia": {"title": ["A clear path from services to consultation.", "مسیری روشن از معرفی خدمات تا درخواست مشاوره."], "summary": ["A corporate website for an engineering firm. Business clients explore renewable-energy and industrial services, review past projects and request a consultation.", "وب‌سایت شرکتی یک شرکت مهندسی. مشتریان سازمانی خدمات انرژی تجدیدپذیر و صنعتی را می‌شناسند، پروژه‌های پیشین را بررسی می‌کنند و درخواست مشاوره می‌دهند."], "role": ["UI/UX Designer", "طراح رابط و تجربه کاربری"]}, "lingomaster": {"title": ["Tutors, bookings and lessons in one place.", "مدرس، رزرو و کلاس‌ها در یک جا."], "summary": ["An English-learning platform for learners in China. Students find a tutor, book lessons, take assessments and manage their classes.", "پلتفرم یادگیری زبان انگلیسی برای زبان‌آموزان چینی. زبان‌آموزان مدرس پیدا می‌کنند، کلاس رزرو می‌کنند، در آزمون شرکت می‌کنند و کلاس‌هایشان را مدیریت می‌کنند."], "role": ["UI/UX Designer (shared ownership)", "طراح رابط و تجربه کاربری (مسئولیت مشترک)"], "status": ["Not launched", "منتشرنشده"]}, "reera": {"title": ["Listing a property, and finding the right one.", "ثبت آگهی ملک و یافتن ملک مناسب."], "summary": ["Property listings in a multi-category marketplace, on desktop and mobile. Owners post and manage a listing; buyers and renters compare properties and enquire.", "آگهی ملک در یک بازار چنددسته‌ای، در دسکتاپ و موبایل. مالک آگهی را ثبت و مدیریت می‌کند و خریدار یا مستأجر املاک را بررسی می‌کند و درخواست اطلاعات می‌دهد."], "role": ["UI/UX Designer", "طراح رابط و تجربه کاربری"], "status": ["Not launched", "منتشرنشده"]}, "greenticket": {"title": ["Registration that is easy to check before sending.", "ثبت‌نامی که پیش از ارسال به‌راحتی بازبینی می‌شود."], "summary": ["A lottery registration service for individuals and families. Applicants enter their details, upload the required documents and review everything before they confirm.", "سرویس ثبت‌نام لاتاری برای افراد و خانواده‌ها. متقاضی اطلاعاتش را وارد می‌کند، مدارک لازم را بارگذاری می‌کند و پیش از تأیید همه‌چیز را بازبینی می‌کند."]}, "nemadeshahr": {"title": ["Completed work that leads to the next project.", "نمونه‌کارهایی که به پروژه بعدی می‌رسند."], "summary": ["A portfolio website for an urban sculpture and fabrication studio. Visitors browse completed sculptures and landmarks, then request a similar project.", "وب‌سایت نمونه‌کار برای یک استودیوی طراحی و ساخت المان‌های شهری. بازدیدکننده آثار اجراشده را می‌بیند و برای پروژه‌ای مشابه درخواست می‌دهد."]}, "mahoor": {"title": ["Every carpet spec, in two languages.", "مشخصات هر فرش، به دو زبان."], "summary": ["A bilingual website for a carpet manufacturer and exporter. It pairs brand storytelling with detailed product specs and enquiry paths for customers and partners.", "وب‌سایت دوزبانه برای یک تولیدکننده و صادرکننده فرش که روایت برند را با مشخصات کامل محصول و مسیر درخواست برای مشتریان و شرکای تجاری همراه می‌کند."]}, "aria-charkh": {"title": ["Compare bikes and check every spec.", "دوچرخه‌ها را مقایسه کنید و همه مشخصات را ببینید."], "summary": ["An online store for bicycles and accessories. Shoppers browse products, compare technical specs and choose size and colour on desktop and mobile.", "فروشگاه اینترنتی دوچرخه و لوازم جانبی. خریدار محصولات را مرور می‌کند، مشخصات فنی را مقایسه می‌کند و رنگ و سایز را در دسکتاپ و موبایل انتخاب می‌کند."]}, "novin-cloud": {"title": ["Cloud solutions organised by business need.", "راهکارهای ابری بر اساس نیاز کسب‌وکار."], "summary": ["A website for a cloud-services provider. Businesses start from their sector, explore matching solutions, then choose a plan or book a consultation.", "وب‌سایت یک ارائه‌دهنده خدمات ابری. کسب‌وکارها از حوزه کاری خود شروع می‌کنند، راهکارهای مرتبط را می‌بینند و پلن را انتخاب می‌کنند یا درخواست مشاوره می‌دهند."]}, "cloud": {"title": ["Configure a server and see the price.", "سرور را تنظیم کنید و قیمت را ببینید."], "summary": ["A cloud-server and hosting website. People set CPU, RAM and storage, see the monthly price and compare plans for their site or app.", "وب‌سایت سرور ابری و میزبانی. کاربر پردازنده، حافظه و فضای ذخیره‌سازی را تنظیم می‌کند، قیمت ماهانه را می‌بیند و پلن‌ها را برای سایت یا اپلیکیشن خود مقایسه می‌کند."]}};
// One rule set for every project opening: a short title line, a one- or two-sentence summary, a job-title role and a shared status vocabulary.
for (const p of projects) {
  // Confirmed by Negin: she was the designer on these four.
  if(['greenticket','nemadeshahr','aria-charkh','novin-cloud'].includes(p.slug)) p.role=both('UI/UX Designer','طراح رابط و تجربه کاربری');
  // Confirmed by Negin: these sites are live. She designed them; other teams built them.
  if(liveSites[p.slug]) p.statusText=both('Live','منتشرشده');
  const o=openings[p.slug]; if(!o) continue;
  const pair=a=>both(a[0],a[1]);
  p.subtitle=pair(o.title); p.summary=pair(o.summary);
  if(o.role) p.role=pair(o.role);
  if(o.status) p.statusText=pair(o.status);
  if(o.format) p.format=pair(o.format);
  if(o.platform) p.platform=pair(o.platform);
}
const labels = {
  en:{all:'All',case:'Case study',show:'UI showcase',soon:'Case study coming soon',collection:'Projects',index:'Project categories',open:'View project',overview:'Overview',screens:'Key screens',next:'Next project',menu:'On this page',problem:'The challenge',research:'Research',design:'Design decisions',outcome:'Outcome',system:'Visual system',story:'Storyboard',archive:'Read the original study', gallery:'Gallery',prev:'Previous',forward:'Next',zoom:'Enlarge',close:'Close',pause:'Pause slideshow',play:'Play slideshow',title:'Negin Rajabi · Selected work',credit:'Design',role:'Role',collab:'Designed with Mahsa Motarjemi',creditrole:'UI/UX design', progress:'Reading progress',group:'Filter projects',conf:'Product screens are private under NDA.',pending:'Screens for this showcase are being prepared.',concept:'Concept',unlaunched:'Unlaunched',results:'projects', format:'Format'},
  fa:{all:'همه',case:'مطالعه موردی',show:'نمایش طراحی',soon:'مطالعه موردی به‌زودی',collection:'پروژه‌ها',index:'دسته‌بندی پروژه‌ها',open:'مشاهده پروژه',overview:'معرفی',screens:'صفحه‌های منتخب',next:'پروژه بعدی',menu:'در این صفحه',problem:'مسئله',research:'پژوهش',design:'تصمیم‌های طراحی',outcome:'نتیجه',system:'سیستم بصری',story:'استوری‌بورد',archive:'مشاهده نسخه اصلی مطالعه', gallery:'گالری',prev:'قبلی',forward:'بعدی',zoom:'بزرگ‌نمایی',close:'بستن',pause:'توقف نمایش خودکار',play:'شروع نمایش خودکار',title:'نگین رجبی · نمونه‌کارها',credit:'طراحی',role:'نقش',collab:'طراحی با همکاری مهسا مترجمی',creditrole:'طراحی رابط و تجربه کاربر',progress:'پیشرفت مطالعه',group:'فیلتر پروژه‌ها',conf:'تصاویر محصول تحت توافق محرمانگی هستند.',pending:'تصاویر این پروژه در دست آماده‌سازی هستند.',concept:'طرح مفهومی',unlaunched:'منتشرنشده',results:'پروژه', format:'قالب'}
};
const escape = s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const num = (n,lang)=>n.toLocaleString(lang==='fa'?'fa-IR':'en-US');
function category(c, lang) {
  return lang==='fa'?({'Fintech':'فین‌تک','Cloud':'ابر','E-commerce':'تجارت الکترونیک'}[c]??c):c;
}
const lockIcon='<svg class="lock-icon" viewBox="0 0 16 16" aria-hidden="true"><path d="M5 7V5.2a3 3 0 0 1 6 0V7" fill="none" stroke="currentColor" stroke-width="1.7"/><rect x="3" y="7" width="10" height="7.5" rx="1.8" fill="currentColor"/></svg>';
function statusTag(p,t) {
  const s=status(p,t);
  if(!s) return '';
  return p.nda?'<span class="pc-nda" dir="ltr">'+lockIcon+s+'</span>':'<span>'+s+'</span>';
}
function status(p,t) {
  if(p.nda) return 'NDA';
  if(p.statusText) return p.statusText[t===labels.fa?'fa':'en'];
  if(['fitters-direct','fitters-customer'].includes(p.slug)) return t===labels.fa?'در حال توسعه و آزمون':'In development · Testing underway';
  if(p.slug==='lingomaster') return t===labels.fa?'طراحی تکمیل شده · تا جایی که می‌دانیم منتشر نشده':'Design completed · Unlaunched to our knowledge';
  if(p.slug==='reera') return both('Design stage · Unlaunched','مرحله طراحی · منتشرنشده')[t===labels.fa?'fa':'en'];
  if(p.nda) return 'NDA';
  if(p.slug==='bimehbazar') return t.concept;
  if(p.slug==='porsanto') return t.unlaunched;
  return p.candidate?t.soon:'';
}
export function projectsFor(lang='en') {
  return projects.map(p=>({slug:p.slug,name:p.name,summary:p.summary[lang],categories:p.cats,cover:p.hero?.file[lang]??p.cover??p.gallery?.[0].file??'',status:status(p,labels[lang]),featured:featured.includes(p.slug),category:p.noun[lang]}));
}
function tone(p){const [bg,fg]=colors[p.slug];return 'style="--pc-bg:'+bg+';--pc-fg:'+fg+'"';}
function plate(p,lang){
  if (p.slug === 'fitters-customer' && !p.hero) {
    const screens = [['results','Search results','نتایج جست‌وجو'],['overview-detail','Fitter profile','پروفایل نصاب'],['service','Quote request','درخواست قیمت']];
    return '<div class="customer-journey">'+screens.map(([file,en,fa])=>'<img loading="lazy" src="'+localMedia+'fitters-customer/'+file+'.webp" alt="'+both(en,fa)[lang]+'">').join('')+'</div>';
  }
  // A designed hero image fills the plate edge to edge.
  if (p.hero) return '<div class="pc-plate is-hero" '+tone(p)+'><img loading="lazy" decoding="async" src="'+p.hero.file[lang]+'" alt="'+escape(p.hero.alt[lang])+'"></div>';
  const cover=p.cover??p.gallery?.[0].file;
  return '<div class="pc-plate" '+tone(p)+'>'+ (cover?'<img loading="lazy" decoding="async" src="'+cover+'" alt="'+escape(p.gallery?.[0].label[lang]??p.name)+'">':'<span class="pc-print" aria-hidden="true" dir="ltr">'+escape(p.monogram??p.name)+'</span>')+'</div>';
}
function folderTab(p,index,lang) {
  const number = num(index + 1,lang).padStart(2,lang === 'fa' ? '۰' : '0');
  const badge = p.nda ? '<small class="pc-tab-nda" dir="ltr">'+lockIcon+'NDA</small>' : '';
  return '<div class="pc-tab"><span>'+number+'</span><bdi>'+escape(p.name)+'</bdi>'+badge+'</div>';
}
export function renderCatalog(lang='en'){
  const t=labels[lang];
  const cards=projects.map((p,i)=>'<article class="pc-folder" data-project-cats="'+p.cats.join(' ')+'">'+folderTab(p,i,lang)+'<div class="pc-sheet"><div class="pc-copy"><p class="pc-kicker">'+escape(p.noun[lang])+'</p><h3>'+escape(p.name)+'</h3><p>'+escape(p.summary[lang])+'</p><div class="pc-tags">'+p.cats.map(c=>'<span data-category="'+escape(c)+'">'+category(c,lang)+'</span>').join('')+statusTag(p,t)+'</div><a class="pc-cta" href="#case-'+p.slug+'">'+(p.original?t.case:p.gallery?.length?(p.format?.[lang]??t.show):t.open)+''+icon('external')+'</a></div>'+plate(p,lang)+'</div></article>').join('');
  return '<div class="pc-catalog"><header class="pc-catalog-heading"><h2>'+t.collection+'</h2><span data-project-count aria-live="polite">'+num(projects.length,lang)+' '+t.results+'</span></header><div class="pc-filters" role="group" aria-label="'+t.group+'">'+['all',...filters].map(c=>'<button type="button" data-project-filter="'+c+'" aria-pressed="'+(c==='all')+'">'+(c==='all'?t.all:category(c,lang))+'<sup>'+num(c==='all'?projects.length:projects.filter(p=>p.cats.includes(c)).length,lang)+'</sup></button>').join('')+'</div><div class="pc-stack">'+cards+'</div></div>';
}

// Stable text IDs reference the bilingual transcripts of the original studies.
const transcripts = {
  porsanto: {
    research: ["fc6143510ad70882", "5bd1aa08e34e117d", "aae3064093439c86", "ad93b4e917a2d9bf"],
    problem: ["1eedf05ab9046399", "2f142f11585a834c", "21abc5c882ab1a92", "08c4d76c18efa9d1"],
    design: ["f07b007a281eb2ca", "28b460f04d77e3a9", "e57191b8ab2c513b", "5752f1d5caee5e39", "8b66a115a60bc686", "2a5180f4601db2a2"],
    outcome: ["4f5effad8b337933", "e370643014e0a418", "e347a2f37903a3f8", "e5c047991c30c1c0"],
  },
  hesabdari: {
    problem: ["245cac4b09c8a61c", "5d2c44c98f86044b", "0bee615500bf8fb0", "f96b954e4c72ff2c"],
    research: ["2840d976f63beafe", "fcc40397ceb1f0d6", "33ddee76b2b78076", "4ef7da56e2e72e1a", "4e0b8c4f6e18bb7d", "82ffdd1a20809af4"],
    design: ["931b731900e0c5b6", "5cd35769562b70fd", "259b66d6834b32fe", "af5a8ade56e6971b", "0d83b51a1813975b", "55937337c8c8daf5"],
  },
  coursera: {
    problem: ["f6b70ae008cc6191", "f9fa2ccacae86ba1", "ec9e2fb9e8bae5e6"],
    research: ["8e72626e6a60cac5", "ccd67e8489848ff1", "b085c9d2ad409eac", "9e7903cf4a695dbf", "852be9dcb53ef263"],
    design: ["b4f7b4b7c2d19b53", "e7b375eac0269f23", "d392b0ce64857bec", "80afb88b2ca061c8", "b5e76c13b62b5b13"],
    outcome: ["ce2d29bfe594cb8b", "23436fcdfe7f702f", "10648101fd9ee96c", "081fb83d155f3f4b"],
  },
  goldtravel: {
    overview: ["da479054f3674551"],
    design: ["cc75a73eca1fb9e3", "c5eed52d1eb144fc", "875b3e5b452f2173", "fc0bdfb4276c5b96", "820b084a427bcaa4"],
  },
};
const publishedGallery={
  porsanto:[
    screen(art+'porsanto-en/screen-dashboard.webp','Commission dashboard','داشبورد مدیریت پورسانت'),
    screen(art+'porsanto-en/screen-allocation.webp','Allocating commission credits','تخصیص اعتبار پورسانت'),
    screen(art+'porsanto-en/screen-release.webp','Releasing approved credit','آزادسازی اعتبار تأییدشده')],
  hesabdari:[
    screen(art+'hesabdari-en/phone-1.webp','Financial management and bank accounts','مدیریت مالی و حساب‌های بانکی'),
    screen(art+'hesabdari-en/phone-2.webp','Balances and financial overview','موجودی و نمای کلی مالی'),
    screen(art+'hesabdari-en/phone-3.webp','Recording transactions','ثبت تراکنش‌ها')],
  coursera:[
    screen(art+'7d75fcbdfc2966f649.png','Feedback on quiz mistakes','بازخورد درباره پاسخ‌های اشتباه'),
    screen(art+'1c2d9314b4cdd4a805.png','Redesigned learning experience','تجربه یادگیری پس از بازطراحی'),
    screen(art+'53b37f02b4718e5c75.png','Personalised learning prompts','یادآوری‌های شخصی‌سازی‌شده')],
  goldtravel:[
    screen(art+'12cc8a76dcf185aa6f.png','Hotel search and selection','جست‌وجو و انتخاب هتل'),
    screen(art+'19d73197b3b4f96ea5.png','Hotel and room details','جزئیات هتل و اتاق'),
    screen(art+'d6c993e891c040ba52.png','Flight search','جست‌وجوی پرواز'),
    screen(art+'dc070a7c7624581e6a.png','Booking vouchers and invoices','واچر رزرو و فاکتور')]
};
const storyboards=[1,2,3,4].map((n,i)=>screen(art+'porsanto-en/story-'+n+'.webp',['A beneficiary calls about a delayed payment','The manager traces the payment in a spreadsheet','Checking the records','Deciding how to follow up'][i],['تماس ذی‌نفع درباره تأخیر پرداخت','پیگیری پرداخت در فایل اکسل','بررسی سوابق پرداخت','تصمیم درباره پیگیری بعدی'][i]));
// Interview passages in the transcripts, shown as quotes with their speaker.
const quoted = {
  porsanto: {ids:["5bd1aa08e34e117d","aae3064093439c86","ad93b4e917a2d9bf"],source:both('Marketing manager, interview','مدیر بازاریابی، مصاحبه')},
  hesabdari: {ids:["245cac4b09c8a61c","5d2c44c98f86044b","0bee615500bf8fb0","f96b954e4c72ff2c"],source:both('Accounting app user','کاربر نرم‌افزار حسابداری')}
};
// Wording that replaces a passage here; the original studies keep their text.
const revised = {
  "4f5effad8b337933": both('We ran usability tests with two marketing companies, including Ofogh Darou. Marketing and finance managers used the prototype to work through allocation and release flows, then shared their experiences with us.','تست کاربردپذیری را با دو شرکت بازاریابی، از جمله افق دارو، اجرا کردیم. مدیران بازاریابی و مالی با پروتوتایپ، مسیرهای تخصیص و آزادسازی پورسانت را طی کردند و تجربه‌شان را با ما در میان گذاشتند.'),
  "931b731900e0c5b6": both('The app forecasts cash flow and liquidity, so users know what to expect from their finances in the coming days.','برنامه جریان نقدی و نقدینگی را پیش‌بینی می‌کند تا کاربر از وضعیت مالی روزهای آینده‌اش باخبر باشد.'),
  "2840d976f63beafe": both('To identify challenges with accounting software, we reviewed online discussions and user feedback. This research helped us uncover the main weaknesses and unmet needs.','برای شناخت چالش‌های نرم‌افزارهای حسابداری، گفت‌وگوهای آنلاین و بازخورد کاربران را بررسی کردیم. این پژوهش ضعف‌های اصلی و نیازهای برآورده‌نشده را نشان داد.'),
  "ce2d29bfe594cb8b": both('We reached these results after several rounds of user feedback and UI improvements.','پس از چند دور بازخورد کاربر و بهبود رابط کاربری به این نتایج رسیدیم.')
};
function passage(p,id,text,lang) {
  const copy=escape(revised[id]?.[lang]??text);
  const quotes=quoted[p.slug];
  if(!quotes?.ids.includes(id)) return '<p>'+copy+'</p>';
  return showcaseLayout(lang,'').quote(copy,quotes.source[lang]);
}
function readStudy(p,lang) {
  const srcLang=['bimehbazar','coursera'].includes(p.slug)?'en':'fa';
  const suffix=lang===srcLang?'text':lang;
  return JSON.parse(readFileSync(new URL('./case-studies/'+p.slug+'.'+suffix+'.json',import.meta.url),'utf8'));
}
function gallery(slides,lang){
  const t=labels[lang];
  return '<div class="pc-gallery" data-gallery><div class="pc-slide-track">'+slides.map((s,i)=>'<figure class="pc-slide" '+(i?'hidden':'')+'><button type="button" data-zoom="'+s.file+'" aria-label="'+t.zoom+' · '+escape(s.label[lang])+'"><img loading="lazy" decoding="async" src="'+s.file+'" alt="'+escape(s.label[lang])+'"></button><figcaption>'+escape(s.label[lang])+'</figcaption></figure>').join('')+'</div>'+(slides.length>1?'<div class="pc-gallery-nav"><button type="button" data-slide-step="-1" aria-label="'+t.prev+'">‹</button><span data-slide-count>'+num(1,lang)+' / '+num(slides.length,lang)+'</span><button type="button" data-slide-step="1" aria-label="'+t.forward+'">›</button><button type="button" data-slide-pause aria-pressed="false">'+t.pause+'</button></div>':'')+'</div>';
}
const parsiaChapters = [
  ['contribution', both('My contribution','نقش من'), both('UI/UX Designer. I designed most of the website’s UI in collaboration with another designer.','طراح رابط و تجربه کاربری بودم و بیشتر رابط کاربری وب‌سایت را با همکاری یک طراح دیگر طراحی کردم.')],
  ['offering', both('Exploring the offering','معرفی خدمات'), both('The homepage introduces two main areas: solar and wind solutions, and industrial equipment supply. Dedicated pages present each offering in more detail.','صفحه نخست دو حوزه اصلی را معرفی می‌کند؛ راهکارهای انرژی خورشیدی و بادی، و تأمین تجهیزات صنعتی. هر حوزه صفحه‌ای اختصاصی برای ارائه جزئیات بیشتر دارد.')],
  ['technical', both('Presenting technical content','ارائه محتوای فنی'), both('The renewable-energy page organizes solar, wind, and battery solutions into distinct sections, combining imagery, feature groups, and enquiry actions.','در صفحه انرژی‌های تجدیدپذیر، راهکارهای خورشیدی، بادی و ذخیره‌سازی با باتری در بخش‌های جداگانه آمده‌اند. هر بخش تصاویر، ویژگی‌ها و امکان ارسال درخواست را کنار هم قرار می‌دهد.')],
  ['projects', both('Bringing projects into focus','معرفی پروژه‌ها'), both('The project listing provides an overview of the company’s work. Individual project pages bring together descriptions, specifications, imagery, and related projects.','فهرست پروژه‌ها تصویری کلی از کارهای شرکت می‌دهد. صفحه هر پروژه شامل شرح کار، مشخصات فنی، تصاویر و پروژه‌های مرتبط است.')],
  ['enquiry', both('Connecting interest to an enquiry','درخواست مشاوره'), both('The contact form includes enquiry type, service selection, and a callback preference, giving visitors a way to explain what they need.','بازدیدکنندگان در فرم تماس، نوع درخواست و خدمت موردنظرشان را انتخاب می‌کنند و مشخص می‌کنند که آیا مایل به دریافت تماس هستند.')],
  ['gallery', both('Gallery','گالری'), both('More service pages and company information.','صفحه‌های دیگر خدمات و معرفی شرکت.')]
];
const parsiaScreens = {
  offering: [['home', 'Homepage', 'صفحه نخست']],
  technical: [['renewables', 'Solar, wind and battery solutions', 'راهکارهای خورشیدی، بادی و باتری']],
  projects: [['projects', 'Project listing', 'فهرست پروژه‌ها'], ['project-detail', 'Individual project', 'جزئیات پروژه']],
  enquiry: [['contact', 'Contact and consultation form', 'فرم تماس و مشاوره']],
  gallery: [['equipment', 'Equipment supply and trading', 'تأمین و تجارت تجهیزات'], ['services', 'Services', 'خدمات'], ['company', 'About the company', 'درباره شرکت']]
};
function parsiaFigures(key, lang) {
  return (parsiaScreens[key] ?? []).map(([file, en, fa]) => {
    const caption = lang === 'fa' ? fa : en;
    const url = localMedia+'parsia/'+file+'.webp';
    return '<figure class="parsia-screen"><figcaption>'+caption+'</figcaption><div tabindex="0" role="region" aria-label="'+caption+'"><img src="'+url+'" loading="lazy" decoding="async" alt="'+caption+'"></div><a href="'+url+'" target="_blank" rel="noopener">'+both('Open full screen','مشاهده تصویر کامل')[lang]+' '+icon('external')+'</a></figure>';
  }).join('');
}
function sectionsFor(p,lang) {
  const t=labels[lang];
  if (p.slug === 'bimehbazar') return bimehbazarSections(lang);
  if (p.slug === 'fitters-customer') return customerSections(lang);
  if (p.slug === 'fitters-direct') return fittersSections(lang);
  if (p.slug === 'lingomaster') return lingomasterSections(lang);
  if (p.slug === 'paysr') return paysrSections(lang);
  if (p.slug === 'reera') return reeraSections(lang);
  if (p.slug === 'aria-charkh') return ariaCharkhSections(lang);
  if (p.slug === 'greenticket') return greenticketSections(lang);
  if (p.slug === 'nemadeshahr') return nemadeshahrSections(lang);
  if (p.slug === 'novin-cloud') return novinSections(lang);
  if (p.slug === 'cloud') return hakanSections(lang);
  if (p.slug === 'mahoor') return mahoorSections(lang);
  if (p.slug === 'parsia') return parsiaChapters.map(([key, title, copy]) => ({
    key, title:title[lang], html:'<p>'+escape(copy[lang])+'</p>'+parsiaFigures(key,lang)
  }));
  const sections=[];
  const text=p.original?readStudy(p,lang):null;
  const views=p.gallery??publishedGallery[p.slug];
  const overview=p.original?.[lang].context??p.summary[lang];
  sections.push(['overview','<p>'+escape(overview)+'</p>']);
  for(const [key,ids] of Object.entries(transcripts[p.slug]??{})){
    if(key==='overview')continue;
    const passages=ids.filter(id=>text[id]);
    if(passages.length)sections.push([key,passages.map(id=>passage(p,id,text[id],lang)).join('')]);
    if(key==='problem'&&p.slug==='porsanto') sections.push(['story',gallery(storyboards,lang)]);
  }
  if(views)sections.push(['screens',gallery(views,lang)]);
  else sections.push(['screens','<p class="pc-note">'+(p.nda?t.conf:t.pending)+'</p>']);
  const outcome=sections.findIndex(([key])=>key==='outcome');
  if(outcome>=0)sections.push(...sections.splice(outcome,1));
  return sections.map(([key,html])=>({key,title:t[key],html}));
}
const details = {
  bimehbazar: [both('Five product designers','پنج طراح محصول'), both('Insurance Offer page · eight-hour challenge','صفحه پیشنهادهای بیمه · چالش هشت‌ساعته')],
  porsanto: [both('Negin Rajabi and Mahsa Motarjemi','نگین رجبی و مهسا مترجمی'), both('July — October 2024','ژوئیه تا اکتبر ۲۰۲۴')],
  hesabdari: [both('Negin Rajabi and Mahsa Motarjemi','نگین رجبی و مهسا مترجمی'), both('October — December 2024','اکتبر تا دسامبر ۲۰۲۴')],
  coursera: [both('Two designers · mentor Marzieh Nadali','دو طراح · با راهنمایی مرضیه نادعلی'), both('Five weeks','پنج هفته')],
  goldtravel: [both('Negin Rajabi and Mahsa Motarjemi','نگین رجبی و مهسا مترجمی'), both('June 2024','ژوئن ۲۰۲۴')]
};
function projectDetails(p,lang){
  const site=liveSites[p.slug];
  return projectFacts(p,lang)+(site?'<div><dt>'+both('Live site','وب‌سایت')[lang]+'</dt><dd><a href="https://'+site+'/" target="_blank" rel="noopener">'+site+' ↗</a></dd></div>':'');
}
function projectFacts(p,lang){
  if(p.slug==='paysr') return '<div><dt>'+both('Platform','پلتفرم')[lang]+'</dt><dd>'+escape(p.platform[lang])+'</dd></div><div><dt>'+both('Timeline','زمان')[lang]+'</dt><dd>'+both('2025 to 2026','۲۰۲۵ تا ۲۰۲۶')[lang]+'</dd></div><div><dt>'+both('Team','تیم')[lang]+'</dt><dd>'+both('Product, engineering (Ronexer), design','محصول، مهندسی (Ronexer)، طراحی')[lang]+'</dd></div>';
  if(p.platform) return '<div><dt>'+both('Platform','پلتفرم')[lang]+'</dt><dd>'+escape(p.platform[lang])+'</dd></div>';
  if(p.slug==='lingomaster') return '<div><dt>'+both('Platform','پلتفرم')[lang]+'</dt><dd>'+both('Desktop / Mobile','دسکتاپ / موبایل')[lang]+'</dd></div>';
  if(['mahoor','cloud','novin-cloud','nemadeshahr','greenticket','aria-charkh','reera'].includes(p.slug))return '<div><dt>'+both('Languages','زبان‌ها')[lang]+'</dt><dd>'+(p.slug!=='mahoor'?both('Persian / RTL','فارسی / راست‌به‌چپ'):both('English / Persian','انگلیسی / فارسی'))[lang]+'</dd></div><div><dt>'+both('Platform','پلتفرم')[lang]+'</dt><dd>'+(p.slug==='nemadeshahr'?both('Desktop','دسکتاپ'):both('Desktop / Mobile','دسکتاپ / موبایل'))[lang]+'</dd></div>';
  if(!details[p.slug])return '';
  const [team,spec]=details[p.slug];
  const label=p.slug==='bimehbazar'?both('Scope','محدوده طراحی'):both('Timeline','زمان');
  return '<div><dt>'+both('Team','تیم')[lang]+'</dt><dd>'+escape(team[lang])+'</dd></div><div><dt>'+label[lang]+'</dt><dd>'+escape(spec[lang])+'</dd></div>';
}
export function renderProject(lang,slug) {
  const p=projects.find(project=>project.slug===slug);
  if(!p)return '';
  const t=labels[lang], sections=sectionsFor(p,lang),index=projects.indexOf(p), next=projects[(index+1)%projects.length];
  const cardTitle=p.name;
  const id=key=>'study-'+p.slug+'-'+key;
  const toc=sections.map(s=>'<button type="button" data-study-jump="'+id(s.key)+'">'+escape(s.tabLabel ?? s.title)+'</button>').join('');
  return '<article class="pc-study" data-project-study><div class="pc-reading" role="progressbar" aria-label="'+t.progress+'" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><i></i></div><header class="pc-study-head">'+folderTab(p,index,lang)+'<h2>'+escape(cardTitle)+'</h2>'+(p.subtitle?'<h3>'+escape(p.subtitle[lang])+'</h3>':'')+'<p>'+escape(p.summary[lang])+'</p><div class="pc-tags">'+p.cats.map(c=>'<span data-category="'+escape(c)+'">'+category(c,lang)+'</span>').join('')+statusTag(p,t)+(p.nda&&p.candidate?'<span>'+t.soon+'</span>':'')+'</div><h3 class="pc-details-label">'+both('Project details','جزئیات پروژه')[lang]+'</h3><dl><div><dt>'+t.format+'</dt><dd>'+(p.original?t.case:(p.format?.[lang]??(p.gallery?.length?t.show:t.overview)))+'</dd></div>'+(p.role===null?'':'<div><dt>'+t.role+'</dt><dd>'+escape(p.role?.[lang]??p.original?.[lang].focus??(p.slug==='parsia'?both('UI/UX Designer','طراح رابط و تجربه کاربری')[lang]:t.creditrole))+'</dd></div>')+projectDetails(p,lang)+'</dl>'+plate(p,lang)+'</header><div class="pc-article-layout"><aside class="pc-toc" aria-label="'+t.menu+'"><strong>'+t.menu+'</strong>'+toc+'</aside><div class="pc-chapters">'+sections.map((s,i)=>'<section id="'+id(s.key)+'" data-study-section><div class="pc-section-head"><small>'+num(i+1,lang).padStart(2,lang==='fa'?'۰':'0')+'</small><h3>'+s.title+'</h3></div>'+s.html+'</section>').join('')+(p.original?'<a class="pc-archive" href="/'+lang+'/work/'+slug+'/original/">'+t.archive+' ↗</a>':'')+'</div></div><a class="pc-next" href="#case-'+next.slug+'"><small>'+t.next+'</small><bdi>'+escape(next.name)+'</bdi><span aria-hidden="true">↗</span></a></article>';
}
