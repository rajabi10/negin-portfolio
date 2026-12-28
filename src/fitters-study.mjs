import { inlineIcon } from './desk-icons.mjs';
import { showcaseLayout } from './showcase-layout.mjs';

export function fittersSections(lang) {
  const { t, section, figure, pair } = showcaseLayout(lang, '/assets/project-media/fitters-direct/');
  const p = (en, fa) => '<p>' + t(en, fa) + '</p>';
  const image = (id, en, fa, mode) => figure(id, t(en, fa), mode);
  const components = [
    ['type', t('Heading scale','سلسله‌مراتب عنوان‌ها'), t('Four heading levels','چهار سطح عنوان')],
    ['cards', t('Card structure','ساختار کارت'), t('Default and compact layouts','چیدمان عادی و فشرده')],
    ['choices', t('Selection controls','گزینه‌های انتخاب'), t('Radio buttons for pricing and billing choices','دکمه‌های رادیویی برای انتخاب روش قیمت‌گذاری و پرداخت')],
    ['inputs', t('Input fields','فیلدهای ورود اطلاعات'), t('Focus, filled and validation states','حالت‌های تمرکز، تکمیل و اعتبارسنجی')],
    ['buttons', t('Buttons','دکمه‌ها'), t('Primary, destructive and neutral actions','اقدام‌های اصلی، حذف و خنثی')],
    ['tables', t('Tables and cells','جدول‌ها و سلول‌ها'), t('Column headers, rows and totals','عنوان ستون‌ها، ردیف‌ها و مجموع')]
  ];
  const componentGallery = '<div class="fitters-components">' + components.map(([file, title, detail]) => {
    const base = '/assets/project-media/fitters-direct/system/' + file;
    return `<a class="fitters-component" href="${base}.webp" target="_blank" rel="noopener" aria-label="${t('Open full sheet','مشاهده تصویر کامل')} · ${title}">
      <div class="fitters-sample" data-sheet="${file}"><img src="${base}-detail.webp" alt="" loading="lazy" decoding="async"></div>
      <div class="fitters-component-label"><strong>${title}</strong><small>${detail}</small><span aria-hidden="true">${inlineIcon('external')}</span></div></a>`;
  }).join('') + '</div>';
  const rows = [
    [t('Deposit','پیش‌پرداخت'), t('Quote accepted','پذیرش پیشنهاد'), t('Fixed amount set by the fitter','مبلغ ثابتی که نصاب تعیین می‌کند')],
    [t('Progress invoice','صورت‌حساب مرحله‌ای'), t('Milestone completed','پایان یک مرحله کار'), t('Unbilled hours and approved costs','ساعات صورت‌حساب‌نشده و هزینه‌های تأییدشده')],
    [t('Final invoice','صورت‌حساب نهایی'), t('Work completed','پایان کار'), t('Remaining unbilled hours and approved costs','ساعات و هزینه‌های تأییدشده‌ای که هنوز در صورت‌حساب نیامده‌اند')]
  ];
  const table = '<table class="fitters-stages"><caption>'+t('Hourly invoice schedule','برنامه صدور صورت‌حساب ساعتی')+'</caption><thead><tr>'+
    [t('Stage','مرحله'),t('Trigger','زمان صدور'),t('Invoice basis','مبنای محاسبه')].map(label=>'<th scope="col">'+label+'</th>').join('')+
    '</tr></thead><tbody>'+rows.map(([stage,trigger,basis])=>'<tr><th scope="row">'+stage+'</th><td>'+trigger+'</td><td>'+basis+'</td></tr>').join('')+'</tbody></table>';
  const tabLabels = {
    challenge: t('Challenge','چالش'),
    requirements: t('Requirements','نیازمندی‌ها'),
    project: t('Project brief','شرح پروژه'),
    pricing: t('Pricing','قیمت‌گذاری'),
    invoicing: t('Invoice schedule','زمان‌بندی صورتحساب'),
    review: t('Quote review','مرور پیشنهاد'),
    system: t('Design system','دیزاین سیستم'),
    testing: t('Testing','آزمون')
  };
  return [
    section('challenge',t('One job can have different pricing rules','یک پروژه با دو روش قیمت‌گذاری'),
      t('A flooring quote needs to establish what the work includes, when it is expected to happen, how the price is calculated and when invoices can be issued. A fixed price establishes an agreed total for a defined scope. With hourly work, the initial estimate and eventual invoice can differ.','پیشنهاد قیمت نصب کف‌پوش باید محدوده و زمان کار، روش محاسبه قیمت و زمان صدور صورت‌حساب را روشن کند. در کار با قیمت ثابت، طرفین برای محدوده‌ای مشخص روی مبلغ توافق می‌کنند. در کار ساعتی، برآورد اولیه ممکن است با صورت‌حساب نهایی متفاوت باشد.'),
      p('My challenge was to make those differences understandable while keeping the workflow familiar across jobs. My work covered stakeholder meetings, comparative UX research, interface design and the design system.','چالش من این بود که این تفاوت‌ها روشن باشند و در عین حال مسیر تنظیم پیشنهاد برای پروژه‌های مختلف آشنا بماند. مسئولیت من شامل جلسات با ذی‌نفعان، پژوهش تطبیقی تجربه کاربری، طراحی رابط و دیزاین سیستم بود.')),
    section('requirements',t('Understanding the requirements','شناخت نیازمندی‌ها'),
      t('I held stakeholder meetings to clarify requirements and reviewed comparable websites and their user journeys. That work informed how I grouped the information and presented choices.','برای روشن شدن نیازها با ذی‌نفعان جلسه داشتم و وب‌سایت‌های مشابه و مسیرهای کاربری آن‌ها را بررسی کردم. این بررسی به گروه‌بندی اطلاعات و نحوه نمایش انتخاب‌ها جهت داد.'),
      p('Five areas connect the two pricing branches. The fitter chooses a pricing method, defines scope and timing, enters labour and additional costs, sets an invoice schedule and reviews the quote. The first choice determines what the fitter can calculate now and what must wait until work is complete.','دو مسیر قیمت‌گذاری پنج بخش مشترک دارند: انتخاب روش، تعیین محدوده و زمان، ثبت دستمزد و هزینه‌های جانبی، تنظیم برنامه صورت‌حساب و مرور پیشنهاد. انتخاب اول مشخص می‌کند کدام مبالغ از ابتدا معلوم‌اند و کدام بعد از انجام کار محاسبه می‌شوند.')),
    section('project',t('Starting with the customer’s project','شروع از درخواست مشتری'),
      t('The customer has requested hardwood installation in a London apartment of 50–100 m². They already have the materials and want work to start within two weeks. Keeping this brief above the form gives the fitter a reference while defining the work they actually propose to do.','مشتری برای آپارتمانی در لندن با مساحت ۵۰ تا ۱۰۰ مترمربع نصب کف‌پوش چوبی می‌خواهد. مصالح را تهیه کرده و می‌خواهد کار ظرف دو هفته شروع شود. نصاب هنگام تعیین محدوده پیشنهادی کار می‌تواند به این خلاصه در بالای فرم رجوع کند.'),
      image('brief','The customer’s request at the top of the quote','خلاصه درخواست مشتری در بالای پیشنهاد قیمت')),
    section('pricing',t('Choosing how the work will be priced','انتخاب روش قیمت‌گذاری'),
      t('For a fixed-price job, the fitter defines the scope and adds priced line items. For hourly work, the fitter enters a rate, estimated hours and additional costs. Both branches ask for a proposed start date and duration.','برای قیمت ثابت، نصاب محدوده کار و مبلغ هر ردیف را وارد می‌کند. برای کار ساعتی، نرخ، ساعات تخمینی و هزینه‌های جانبی ثبت می‌شوند. هر دو مسیر تاریخ شروع و مدت پیشنهادی دارند.'),
      pair(image('fixed','Fixed-price quote · Full workflow','پیشنهاد با قیمت ثابت · مسیر کامل','mh-full'),image('hourly','Hourly quote · Full workflow','پیشنهاد ساعتی · مسیر کامل','mh-full'))+
      p('Estimated hours describe the effort the fitter expects. Maximum billable hours set the point beyond which the customer must approve more time. Materials and other costs have separate line items. That clarity asks more of the fitter during entry, so the summary needs to carry these distinctions through without becoming hard to scan.','ساعات تخمینی نشان می‌دهد نصاب چقدر کار پیش‌بینی می‌کند. سقف ساعات قابل محاسبه مشخص می‌کند از چه زمانی باید دوباره تأیید مشتری را گرفت. مصالح و هزینه‌های دیگر نیز ردیف جدا دارند. ثبت این جزئیات زمان می‌برد و خلاصه پیشنهاد باید تفاوت آن‌ها را خوانا نگه دارد.')+
      image('labour','Hourly labour, approval limit and additional costs','دستمزد ساعتی، سقف مجاز و هزینه‌های جانبی')),
    section('invoicing',t('Separating the price from the invoice schedule','تعیین زمان صدور صورت‌حساب'),
      t('After setting the price, the fitter chooses a single invoice at completion or staged billing. In the same section they set quote validity and can enter a discount, exclusions or payment terms.','پس از تعیین قیمت، نصاب بین صدور یک صورت‌حساب در پایان کار یا صدور مرحله‌ای انتخاب می‌کند. در همین بخش می‌تواند اعتبار پیشنهاد، تخفیف، موارد خارج از محدوده و شرایط پرداخت را مشخص کند.'),
      image(t('invoicing-hero','invoicing-hero-fa'),'Staged invoices · When each invoice is created','صورت‌حساب مرحله‌ای · زمان ایجاد هر صورت‌حساب')+table+
      p('Completing a milestone creates a draft from actual unbilled hours and approved costs. The fitter can review it before sending. This depends on accurate records of hours, approvals and previous invoices so the same work is billed only once.','با پایان یک مرحله، از ساعات واقعی صورت‌حساب‌نشده و هزینه‌های تأییدشده پیش‌نویسی ساخته می‌شود که نصاب پیش از ارسال بررسی می‌کند. برای اینکه کار دوباره محاسبه نشود، ثبت دقیق ساعات، تأییدها و صورت‌حساب‌های قبلی ضروری است.')+
      image('mobile','Mobile · Each invoice stage has its own card','موبایل · هر مرحله صورت‌حساب در یک کارت مستقل','mh-full')),
    section('review',t('Bringing the offer together before sending','مرور پیشنهاد پیش از ارسال'),
      t('The fixed-price example brings three line items to £3,120, with one invoice due on completion. The fitter can check the start date, duration, total and payment arrangement together, then save a draft or send the quote. A change to the agreed scope needs to be recorded with the customer before work continues.','در نمونه قیمت ثابت، مجموع سه ردیف ۳٬۱۲۰ پوند است و در پایان کار یک صورت‌حساب صادر می‌شود. نصاب تاریخ شروع، مدت، مبلغ و نحوه پرداخت را یک‌جا بررسی می‌کند و سپس پیش‌نویس را ذخیره یا پیشنهاد را ارسال می‌کند. تغییر محدوده توافق‌شده باید پیش از ادامه کار با مشتری ثبت شود.'),
      image('summary','Fixed-price summary · Three items, one invoice, £3,120 total','خلاصه قیمت ثابت · سه ردیف، یک صورت‌حساب و مجموع ۳٬۱۲۰ پوند')+
      image('actions','Final actions · Cancel, save as draft or send quote','اقدام‌های پایانی · لغو، ذخیره پیش‌نویس یا ارسال پیشنهاد')),
    section('system',t('Building the design system','ساخت دیزاین سیستم'),
      t('Alongside the product interfaces, I designed the design system. Selection controls present the pricing and billing choices in the same way. Labelled fields, repeatable line items, tables, summaries and action groups give both branches a consistent structure. On mobile, each invoice stage becomes a card that keeps its trigger, value and payment terms together.','هم‌زمان با طراحی رابط محصول، دیزاین سیستم را هم طراحی کردم. گزینه‌های قیمت‌گذاری و زمان صدور صورت‌حساب از یک الگوی انتخاب استفاده می‌کنند. فیلدهای دارای عنوان، ردیف‌های تکرارپذیر، جدول‌ها، خلاصه‌ها و گروه دکمه‌ها در هر دو مسیر ساختار مشترکی دارند. در موبایل، زمان صدور، مبلغ و شرایط پرداخت هر مرحله در یک کارت قرار می‌گیرند.'),
      componentGallery),
    section('testing',t('Development and testing','توسعه و آزمون'),
      t('Fitters Direct is in development and testing is underway. I want testing to answer five questions about the quotation workflow.','فیترز دایرکت در حال توسعه است و آزمون‌ها در جریان‌اند. برای ارزیابی مسیر پیشنهاد قیمت پنج پرسش دارم.'),
      '<ul>'+[
        t('Can fitters explain the difference between estimated hours and the limit that requires further approval?','آیا نصاب تفاوت ساعات تخمینی و سقف نیازمند تأیید مجدد را می‌داند؟'),
        t('Can they distinguish a single invoice from staged billing?','آیا تفاوت صورت‌حساب یک‌مرحله‌ای و مرحله‌ای روشن است؟'),
        t('Can they tell when a progress invoice becomes a draft and how its amount is calculated?','آیا زمان ایجاد پیش‌نویس صورت‌حساب مرحله‌ای و روش محاسبه آن مشخص است؟'),
        t('Can they explain the scope, costs and payment expectations from the summary?','آیا با خواندن خلاصه می‌توانند محدوده، هزینه و شرایط پرداخت را توضیح دهند؟'),
        t('Can they complete the same tasks on mobile?','آیا همین کارها را می‌توانند در موبایل هم انجام دهند؟')
      ].map(q=>'<li>'+q+'</li>').join('')+'</ul>'+
      p('As findings become available, I will document the issues observed, the changes made and any questions that remain open.','بعد از آماده شدن یافته‌ها، مشکلات مشاهده‌شده، تغییرات انجام‌شده و پرسش‌های باز را ثبت می‌کنم.')),
    section('reflection',t('Reflection','بازنگری'),
      t('The hardest part was keeping three decisions connected. Scope defines what the customer agrees to, pricing determines what can be calculated upfront, and the invoice schedule establishes when amounts can be requested. Testing will show where fitters need clearer language, stronger feedback or a different sequence.','دشوارترین بخش، حفظ ارتباط میان سه تصمیم بود. محدوده کار مشخص می‌کند مشتری با چه چیزی موافقت می‌کند، روش قیمت‌گذاری تعیین می‌کند چه مبلغی از ابتدا معلوم است و برنامه صورت‌حساب زمان درخواست پرداخت را روشن می‌کند. آزمون‌ها نشان می‌دهند کجا به متن روشن‌تر، بازخورد بهتر یا ترتیب دیگری نیاز داریم.'))
  ].map(item => ({ ...item, tabLabel: tabLabels[item.key] ?? item.title }));
}
