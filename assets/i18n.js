/* =====================================================================
   الترجمة: العربية (الافتراضية) والإنجليزية
   - اللغة تُحدد من ?lang=en في الرابط أو من آخر اختيار للزائر.
   - العناصر التي تحمل data-i18n="key" يُستبدل نصها، وdata-i18n-html يسمح بـ <em> من القاموس فقط.
   - بيانات الوحدات: الحقل field_en هو النسخة الإنجليزية (الدالة tr).
   ===================================================================== */
const LANG = (() => {
  const q = new URLSearchParams(location.search).get("lang");
  if (q === "en" || q === "ar") { try { localStorage.setItem("one_lang", q); } catch (e) {} return q; }
  try { return localStorage.getItem("one_lang") === "en" ? "en" : "ar"; } catch (e) { return "ar"; }
})();
const IS_EN = LANG === "en";

const I18N = {
  ar: {
    "nav.home": "الرئيسية", "nav.projects": "المشاريع", "nav.all": "جميع المشاريع", "nav.about": "عن الشركة", "nav.contact": "تواصل معنا",
    "nav.book": "احجز معاينة", "nav.menu": "القائمة", "nav.lang": "English", "nav.langAria": "Switch to English",
    "nav.inOctober": "{n} في مدينة السادس من أكتوبر",
    "foot.projects": "المشاريع", "foot.company": "الشركة", "foot.contact": "تواصل", "foot.delivered": "وحدات مُسلّمة", "foot.calc": "حاسبة الأقساط",
    "foot.whatsapp": "واتساب", "foot.rights": "جميع الحقوق محفوظة.", "foot.loc": "مدينة السادس من أكتوبر، الجيزة، مصر",
    "aria.wa": "تواصل معنا عبر واتساب", "aria.call": "اتصل بنا", "aria.home": "ONE Development – الصفحة الرئيسية",
    "status.current": "قيد الإنشاء", "status.done": "تم التسليم",
    "card.from": "يبدأ من", "card.details": "التفاصيل", "card.progress": "نسبة الإنجاز {x}%",
    "cta.explore": "اكتشف المشاريع", "cta.calc": "احسب قسطك", "cta.call": "اطلب اتصالًا", "cta.details": "تفاصيل الوحدة", "cta.plan": "عرض المخطط",
    "calc.project": "الوحدة", "calc.unit": "الشقة", "calc.price": "سعر الشقة", "calc.down": "قيمة المقدم", "calc.duration": "مدة التقسيط",
    "calc.addAnnual": "إضافة دفعة سنوية", "calc.annualAria": "قيمة الدفعة السنوية", "calc.monthly": "القسط الشهري", "calc.downOut": "المقدم",
    "calc.annualOut": "الدفعة السنوية", "calc.remaining": "المتبقي على الأقساط الشهرية", "calc.count": "عدد الأقساط", "calc.cta": "اطلب عرض سعر رسميًا",
    "calc.note": "الحساب استرشادي وبدون فوائد، ويُؤكَّد العرض النهائي مع فريق المبيعات.",
    "calc.minDown": "مقدم من <b>{x}%</b>", "calc.upTo": "تقسيط حتى <b>{y}</b>", "calc.annualUpTo": "دفعات سنوية حتى <b>{x}%</b>", "calc.noAnnual": "بدون دفعات سنوية",
    "calc.errMinDown": "الحد الأدنى للمقدم في هذه الوحدة {x}% = <b>{v}</b>", "calc.errDownGt": "قيمة المقدم أكبر من سعر الشقة.",
    "calc.downPct": "نسبة المقدم: <b>{x}%</b>", "calc.minIs": "الحد الأدنى {v}", "calc.maxIs": "الحد الأقصى {v}",
    "calc.errAnnual": "الحد الأقصى للدفعة السنوية مع {y} = <b>{v}</b> ({x}% من السعر إجمالًا)", "calc.annualTimes": "تُسدَّد <b>{t}</b> (مرة كل عام)",
    "calc.termsAria": "شروط التقسيط في الوحدة", "calc.quickAria": "نسب مقدم سريعة", "calc.durAria": "مدة التقسيط",
    "form.name": "الاسم", "form.phone": "رقم الهاتف المحمول", "form.project": "الوحدة التي تهمك", "form.message": "رسالة (اختياري)",
    "form.notSure": "غير متأكد / أحتاج إلى استشارة", "form.err": "يُرجى إدخال الاسم ورقم هاتف صحيح.", "form.thanks": "شكرًا لك يا {name}، سيتواصل معك فريق المبيعات قريبًا.",
    "consent.text": "نستخدم ملفات تعريف الارتباط الخاصة بـ Google Analytics لفهم كيفية استخدام الزوار للموقع وتحسينه.", "consent.more": "اعرف المزيد",
    "consent.ok": "موافق", "consent.no": "لا، شكرًا", "consent.aria": "الموافقة على ملفات تعريف الارتباط", "loading": "جارٍ التحميل",
    "bc.home": "الرئيسية", "bc.projects": "المشاريع", "bc.about": "عن الشركة", "bc.contact": "تواصل معنا", "bc.aria": "مسار الصفحة",
    /* الرئيسية */
    "home.stat1": "عمارة قيد الإنشاء", "home.stat2": "عمارة مُسلّمة", "home.stat3": "مشاريع في أكتوبر",
    "home.introK": "من نحن", "home.introLink": "تعرّف على الشركة",
    "home.areasK": "مشاريعنا", "home.areasT": "اختر <em>المشروع</em> المناسب لك", "home.allBtn": "جميع المشاريع",
    "home.latestK": "قيد الإنشاء", "home.latestT": "أحدث <em>وحداتنا</em>", "home.viewAll": "عرض الكل",
    "home.whyK": "لماذا ONE Development", "home.whyT": "حلمك العقاري <em>أقرب مما تتخيل</em>",
    "home.calcK": "حاسبة الأقساط", "home.calcT": "احسب <em>قسطك الشهري</em>", "home.calcS": "اختر الوحدة والشقة، وأدخل قيمة المقدم والدفعة السنوية إن رغبت، وسنحسب لك القسط الشهري وفق شروط الوحدة.",
    "home.newsK": "من موقع العمل", "home.newsT": "آخر <em>الأخبار</em>", "home.fb": "تابعنا على فيسبوك",
    "home.contactK": "تواصل معنا", "home.contactT": "هل تريد <em>معرفة المزيد؟</em>", "home.contactS": "اترك بياناتك وسيتواصل معك فريق المبيعات، أو زرنا في B2 – أبراج سيتي ستارز، مدينة السادس من أكتوبر.",
    "home.mapTitle": "خريطة مقر ONE Development", "home.heroAria": "عمارات سكنية من ONE Development",
    "home.fFrom": "يبدأ من", "home.fDelivery": "الاستلام", "home.fPlan": "التقسيط", "home.months": "{n}",
    /* الوحدات */
    "projects.title": "مشاريعنا في <em>6 أكتوبر</em>", "projects.areaTitle": "وحدات <em>{a}</em>", "projects.allAreas": "جميع المشاريع",
    "projects.allStatus": "جميع الحالات", "projects.statusAria": "حالة الوحدة", "projects.areaAria": "اختيار المشروع",
    "projects.empty": "لا توجد وحدات بهذا الاختيار حاليًا.", "projects.group": "وحدات {a}", "projects.underway": "قيد الإنشاء", "projects.lowest": "مليون ج.م – أقل سعر",
    "projects.ctaT": "لم تجد <em>ما تبحث عنه؟</em>", "projects.ctaS": "يستطيع فريق المبيعات ترشيح الشقة المناسبة لميزانيتك.", "projects.areaDesc": "عمارات سكنية من ONE Development في {a}.",
    /* صفحة الوحدة */
    "p.from": "يبدأ من", "p.sizes": "المساحات", "p.down": "المقدم", "p.plan": "التقسيط", "p.delivery": "الاستلام", "p.fromPct": "من {x}%", "p.upTo": "حتى {y}",
    "p.nav": "أقسام الوحدة", "p.sOverview": "نظرة عامة", "p.sUnits": "الشقق والأسعار", "p.sPlan": "المخطط", "p.sGallery": "الصور", "p.sLocation": "الموقع", "p.sCalc": "حاسبة الأقساط", "p.sContact": "تواصل",
    "p.pdfBtn": "المخطط (PDF)", "p.wa": "واتساب", "p.waText": "أرغب في الاستفسار عن {n} – {a}",
    "p.aboutT": "عن <em>{n}</em>", "p.stage": "مرحلة التنفيذ:", "p.features": "المميزات", "p.sideT": "احجز معاينة", "p.sideS": "سنتواصل معك لتحديد موعد يناسبك.",
    "p.unitsT": "اختر <em>شقتك</em>", "p.thType": "النوع", "p.thArea": "المساحة", "p.thRooms": "الغرف", "p.thPrice": "السعر", "p.thDown": "أقل مقدم ({x}%)", "p.calcBtn": "احسب القسط",
    "p.unitsCap": "شقق {n} وأسعارها", "p.priceNote": "الأسعار استرشادية وقابلة للتغيير، ويتحدد السعر النهائي حسب الدور والإطلالة.",
    "p.planT": "مخطط <em>الشقق</em>", "p.planS": "توزيع الشقق والمساحات في الدور المتكرر والدور الأرضي.", "p.planBar": "{n} – المخطط (PDF)",
    "p.openNew": "فتح في صفحة جديدة", "p.download": "تحميل PDF", "p.noPdf": "لا يدعم هذا المتصفح عرض ملفات PDF داخل الصفحة.", "p.openPdf": "افتح المخطط",
    "p.galT": "صور <em>الوحدة</em>", "p.galBtn": "عرض الصورة {i}", "p.galAlt": "{n} – صورة {i}", "p.dir": "الاتجاهات على خرائط جوجل", "p.mapTitle": "موقع {n} على الخريطة",
    "p.calcT": "احسب قسطك في <em>{n}</em>", "p.calcS": "أدخل قيمة المقدم واختر مدة التقسيط.", "p.calcSA": "أدخل قيمة المقدم، واختر مدة التقسيط، وأضف دفعة سنوية إن رغبت.",
    "p.contactT": "مهتم بـ <em>{n}؟</em>", "p.contactS": "اترك بياناتك وسيتواصل معك فريق المبيعات بكل التفاصيل وأنظمة السداد المتاحة.",
    "p.relK": "وحدات أخرى", "p.relT": "في <em>{a}</em>", "p.nfT": "الوحدة <em>غير موجودة</em>", "p.nfS": "ربما تغيّر الرابط.",
    "lb.aria": "صور الوحدة", "lb.prev": "الصورة السابقة", "lb.next": "الصورة التالية", "lb.close": "إغلاق",
    /* عن الشركة */
    "about.title": "عن <em>ONE Development</em>", "about.whoK": "من نحن", "about.whoT": "شركة تطوير عقاري <em>من قلب أكتوبر</em>",
    "about.n1": "وحدات معلنة", "about.n2": "قيد الإنشاء", "about.n3": "سُلّمت لجهاز المدينة", "about.n4": "مشاريع في 6 أكتوبر",
    "about.valK": "قيمنا", "about.valT": "المبادئ <em>التي نعمل بها</em>",
    "about.v1t": "الشفافية", "about.v1d": "نشارك تحديثات الأعمال بالصور والفيديو، وكل التفاصيل واضحة في العقد.",
    "about.v2t": "الجودة", "about.v2d": "خامات ومواصفات مختارة بعناية، وإشراف هندسي في كل مرحلة.",
    "about.v3t": "الالتزام", "about.v3d": "نحترم الجداول الزمنية ومواعيد التسليم المتفق عليها.",
    "about.v4t": "المرونة", "about.v4d": "أنظمة سداد تتناسب مع ظروف كل عميل.",
    "about.howK": "كيف نعمل", "about.howT": "من الأرض <em>حتى التسليم</em>",
    "about.s1t": "اختيار الأرض", "about.s1d": "قطع أراضٍ في مواقع واعدة قريبة من المحاور والخدمات.",
    "about.s2t": "التصميم والتراخيص", "about.s2d": "تصميم معماري حديث واستخراج جميع التراخيص اللازمة.",
    "about.s3t": "التنفيذ", "about.s3d": "خرسانة ومبانٍ وواجهات وتشطيبات، مع تحديثات مستمرة للعملاء.",
    "about.s4t": "التسليم", "about.s4d": "تسليم العمارة لجهاز المدينة، ثم تسليم الشقق لأصحابها.",
    "about.ctaT": "هل أنت مستعد <em>لاختيار شقتك؟</em>", "about.ctaS": "تصفّح مشاريعنا أو تواصل مع فريق المبيعات.", "about.imgAlt": "عمارة من وحدات ONE Development في 6 أكتوبر",
    /* التواصل */
    "contact.title": "تواصل <em>معنا</em>", "contact.call": "اتصل بنا", "contact.wa": "واتساب", "contact.waLink": "أرسل لنا رسالة", "contact.office": "المقر", "contact.hoursL": "مواعيد العمل",
    "contact.formT": "اطلب اتصالًا <em>أو معاينة</em>", "contact.faqT": "أسئلة <em>شائعة</em>",
    "faq.q1": "هل يتوفر تقسيط على الشقق؟", "faq.a1": "نعم، تتوفر أنظمة تقسيط بمقدمات مرنة، وتختلف مدة التقسيط حسب الوحدة. جرّب حاسبة الأقساط.",
    "faq.q2": "هل يمكنني معاينة الشقة قبل الحجز؟", "faq.a2": "بالتأكيد، احجز موعد معاينة من خلال النموذج أو اتصل بنا على 01020098991.",
    "faq.q3": "أين يقع مقر الشركة؟", "faq.a3": "B2 – أبراج سيتي ستارز، مدينة السادس من أكتوبر.",
    "faq.q4": "كيف أتابع مراحل بناء شقتي؟", "faq.a4": "ننشر تحديثات الأعمال أولًا بأول على صفحاتنا في فيسبوك وإنستجرام وتيك توك.",
    "contact.mapTitle": "خريطة مقر ONE Development",
    "car.prev": "السابق", "car.next": "التالي", "status.soon": "قريبًا", "kind.res": "سكني", "kind.com": "تجاري", "kind.all": "الكل", "nav.res": "المشاريع السكنية", "nav.com": "المشاريع التجارية", "projects.kindAria": "نوع المشروع",
    "p.sUnitsC": "المساحات والأسعار", "p.unitsTC": "اختر <em>مساحتك</em>", "p.thFront": "الواجهة", "p.unitsCapC": "مساحات {n} وأسعارها", "card.reg": "سجّل اهتمامك", "calc.unitC": "المساحة",
    "p.priceNoteC": "الأسعار استرشادية وقابلة للتغيير، ويتحدد السعر النهائي حسب الموقع وطول الواجهة.", "home.comK": "قريبًا", "home.comT": "مشاريعنا <em>التجارية</em>", "home.comS": "محلات ومطاعم ومكاتب وعيادات بمقدمات مرنة. سجّل اهتمامك الآن لتصلك الأسعار والمواعيد أولًا.",
    "fp.views": "طريقة العرض", "fp.facNote2": "اضغط على أي شقة في الواجهة لترى مسقطها، واختر باقي الأدوار من الأزرار.", "fp.vFac": "الواجهة", "fp.vPlan": "المسقط (DXF)", "fp.facAlt": "واجهة {n}", "fp.groundFac": "المدخل والجراج",
    "fp.facNote": "صورة توضيحية للواجهة تعرض {n} أدوار. اضغط على أي شقة لترى مسقطها، واختر باقي الأدوار من الأزرار.",
    "fp.k": "المخطط التفاعلي", "fp.title": "اختر شقتك <em>على المخطط</em>", "fp.sub": "اختر الدور، ثم اضغط على أي شقة لترى مساحتها وغرفها وسعرها، واحجزها مباشرة.",
    "fp.floor": "الأدوار", "fp.ground": "الأرضي", "fp.floorN": "الدور {n}", "fp.availN": "{n} متاحة", "fp.only": "المتاحة فقط",
    "st.available": "متاحة", "st.reserved": "محجوزة", "st.sold": "مباعة",
    "fp.pick": "اضغط على شقة في المخطط لعرض تفاصيلها.", "fp.unit": "شقة {c}", "fp.side1": "الجهة اليسرى", "fp.side2": "الجهة اليمنى",
    "fp.area": "المساحة", "fp.rooms": "الغرف", "fp.price": "السعر", "fp.down": "أقل مقدم", "fp.monthly": "قسط شهري تقريبي", "fp.monthlyV": "{m} {c} شهريًا لمدة {y}",
    "fp.roomsV": "{b} غرف نوم · {t} حمام", "fp.book": "احجز هذه الشقة", "fp.calc": "احسب القسط", "fp.interest": "سجّل اهتمامك", "fp.similar": "اطلب شقة مشابهة",
    "fp.reservedNote": "هذه الشقة محجوزة مؤقتًا. سجّل اهتمامك وسنبلغك إن أصبحت متاحة.", "fp.soldNote": "تم بيع هذه الشقة، ويمكن لفريق المبيعات ترشيح شقة مشابهة لك.",
    "fp.street": "الشارع", "fp.core": "السلم", "fp.note": "المسقط الأفقي للدور المتكرر. المساحات مقاسة من المسقط المعماري وتشمل الحوائط، والأسعار وحالة الشقق استرشادية.",
    "rm.bed": "نوم", "rm.bath": "حمام", "rm.kitchen": "مطبخ", "rm.living": "صالة", "rm.terrace": "تراس", "p.sFloor": "اختر شقتك",
    "d.ctaBrowse": "تصفّح الشقق المتاحة", "d.ctaBook": "احجز معاينة", "d.trust": "{c} عمارات قيد الإنشاء · مقدم من {d}% · تقسيط حتى {y}",
    "card.interest": "أنا مهتم", "card.ask": "استفسر",
    "dock.title": "مهتم بشقة؟", "dock.sub": "احجز معاينة ويتصل بك فريق المبيعات", "dock.from": "تبدأ من {p} {c}", "dock.book": "احجز معاينة", "dock.wa": "واتساب", "dock.call": "اتصال",
    "bk.title": "احجز معاينة", "bk.sub": "اترك اسمك ورقم هاتفك، وسيتصل بك فريق المبيعات لتحديد موعد زيارة الموقع.", "bk.submit": "أرسل الطلب", "bk.close": "إغلاق", "bk.orWa": "أو تواصل معنا مباشرة عبر واتساب", "bk.unitMsg": "أرغب في معاينة الشقة: {u}", "bk.interestMsg": "أرغب في تسجيل اهتمامي بالشقة: {u}", "bk.similarMsg": "أرغب في شقة مشابهة للوحدة: {u}",
    "p.bookUnit": "احجز", "d.top": "ONE Development · مطور عقاري في مدينة السادس من أكتوبر", "d.h1": "نبني عقارات تُلبّي احتياجات", "d.words": "عائلتك|استثمارك|مستقبلك", "d.pill": "نبني.. نُسلّم.. ونتابع معك", "d.servT": "كل ما تحتاجه <em>في مكان واحد</em>"
  },
  en: {
    "nav.home": "Home", "nav.projects": "Projects", "nav.all": "All projects", "nav.about": "About", "nav.contact": "Contact",
    "nav.book": "Book a visit", "nav.menu": "Menu", "nav.lang": "العربية", "nav.langAria": "التبديل إلى العربية",
    "nav.inOctober": "{n} in 6th of October City",
    "foot.projects": "Projects", "foot.company": "Company", "foot.contact": "Contact", "foot.delivered": "Delivered units", "foot.calc": "Instalment calculator",
    "foot.whatsapp": "WhatsApp", "foot.rights": "All rights reserved.", "foot.loc": "6th of October City, Giza, Egypt",
    "aria.wa": "Chat with us on WhatsApp", "aria.call": "Call us", "aria.home": "ONE Development – Home",
    "status.current": "Under construction", "status.done": "Delivered",
    "card.from": "From", "card.details": "Details", "card.progress": "{x}% complete",
    "cta.explore": "Explore projects", "cta.calc": "Calculate your instalment", "cta.call": "Request a call", "cta.details": "Unit details", "cta.plan": "View floor plan",
    "calc.project": "Unit", "calc.unit": "Apartment", "calc.price": "Apartment price", "calc.down": "Down payment", "calc.duration": "Instalment period",
    "calc.addAnnual": "Add an annual payment", "calc.annualAria": "Annual payment amount", "calc.monthly": "Monthly instalment", "calc.downOut": "Down payment",
    "calc.annualOut": "Annual payment", "calc.remaining": "Balance on monthly instalments", "calc.count": "Number of instalments", "calc.cta": "Request an official quote",
    "calc.note": "Indicative, interest-free calculation. The final offer is confirmed by our sales team.",
    "calc.minDown": "Down payment from <b>{x}%</b>", "calc.upTo": "Instalments up to <b>{y}</b>", "calc.annualUpTo": "Annual payments up to <b>{x}%</b>", "calc.noAnnual": "No annual payments",
    "calc.errMinDown": "Minimum down payment for this unit is {x}% = <b>{v}</b>", "calc.errDownGt": "The down payment exceeds the apartment price.",
    "calc.downPct": "Down payment: <b>{x}%</b>", "calc.minIs": "Minimum {v}", "calc.maxIs": "Maximum {v}",
    "calc.errAnnual": "Maximum annual payment over {y} = <b>{v}</b> ({x}% of the price in total)", "calc.annualTimes": "Paid <b>{t}</b> (once a year)",
    "calc.termsAria": "Unit payment terms", "calc.quickAria": "Quick down-payment options", "calc.durAria": "Instalment period",
    "form.name": "Name", "form.phone": "Mobile number", "form.project": "Unit of interest", "form.message": "Message (optional)",
    "form.notSure": "Not sure / I need advice", "form.err": "Please enter your name and a valid phone number.", "form.thanks": "Thank you, {name}. Our sales team will contact you shortly.",
    "consent.text": "We use Google Analytics cookies to understand how visitors use the site and to improve it.", "consent.more": "Learn more",
    "consent.ok": "Accept", "consent.no": "No, thanks", "consent.aria": "Cookie consent", "loading": "Loading",
    "bc.home": "Home", "bc.projects": "Projects", "bc.about": "About", "bc.contact": "Contact", "bc.aria": "Breadcrumb",
    "home.stat1": "buildings under construction", "home.stat2": "buildings delivered", "home.stat3": "projects in October",
    "home.introK": "About us", "home.introLink": "Learn more about us",
    "home.areasK": "Our projects", "home.areasT": "Choose the <em>project</em> that suits you", "home.allBtn": "All projects",
    "home.latestK": "Under construction", "home.latestT": "Our latest <em>units</em>", "home.viewAll": "View all",
    "home.whyK": "Why ONE Development", "home.whyT": "Your dream home is <em>closer than you think</em>",
    "home.calcK": "Instalment calculator", "home.calcT": "Calculate your <em>monthly instalment</em>", "home.calcS": "Choose a unit and apartment, enter your down payment and an optional annual payment, and we'll calculate your monthly instalment based on the unit's terms.",
    "home.newsK": "From the site", "home.newsT": "Latest <em>news</em>", "home.fb": "Follow us on Facebook",
    "home.contactK": "Get in touch", "home.contactT": "Want to <em>know more?</em>", "home.contactS": "Leave your details and our sales team will contact you, or visit us at B2 – City Stars Towers, 6th of October City.",
    "home.mapTitle": "ONE Development office map", "home.heroAria": "Residential buildings by ONE Development",
    "home.fFrom": "From", "home.fDelivery": "Delivery", "home.fPlan": "Instalments", "home.months": "{n}",
    "projects.title": "Our projects in <em>6th of October</em>", "projects.areaTitle": "<em>{a}</em> units", "projects.allAreas": "All projects",
    "projects.allStatus": "All statuses", "projects.statusAria": "Unit status", "projects.areaAria": "Choose a project",
    "projects.empty": "No units match this selection at the moment.", "projects.group": "{a} units", "projects.underway": "Under construction", "projects.lowest": "EGP m – lowest price",
    "projects.ctaT": "Can't find <em>what you're looking for?</em>", "projects.ctaS": "Our sales team can recommend the right apartment for your budget.", "projects.areaDesc": "Residential buildings by ONE Development in {a}.",
    "p.from": "From", "p.sizes": "Sizes", "p.down": "Down payment", "p.plan": "Instalments", "p.delivery": "Delivery", "p.fromPct": "From {x}%", "p.upTo": "Up to {y}",
    "p.nav": "Unit sections", "p.sOverview": "Overview", "p.sUnits": "Apartments & prices", "p.sPlan": "Floor plan", "p.sGallery": "Gallery", "p.sLocation": "Location", "p.sCalc": "Calculator", "p.sContact": "Contact",
    "p.pdfBtn": "Floor plan (PDF)", "p.wa": "WhatsApp", "p.waText": "I'd like to ask about {n} – {a}",
    "p.aboutT": "About <em>{n}</em>", "p.stage": "Current stage:", "p.features": "Features", "p.sideT": "Book a visit", "p.sideS": "We'll call you to arrange a convenient time.",
    "p.unitsT": "Choose your <em>apartment</em>", "p.thType": "Type", "p.thArea": "Size", "p.thRooms": "Rooms", "p.thPrice": "Price", "p.thDown": "Min. down payment ({x}%)", "p.calcBtn": "Calculate",
    "p.unitsCap": "{n} apartments and prices", "p.priceNote": "Prices are indicative and subject to change; the final price depends on floor and view.",
    "p.planT": "Apartment <em>floor plans</em>", "p.planS": "Apartment layout and sizes on the typical and ground floors.", "p.planBar": "{n} – Floor plan (PDF)",
    "p.openNew": "Open in a new tab", "p.download": "Download PDF", "p.noPdf": "This browser can't display PDF files inside the page.", "p.openPdf": "Open the floor plan",
    "p.galT": "Unit <em>gallery</em>", "p.galBtn": "View photo {i}", "p.galAlt": "{n} – photo {i}", "p.dir": "Directions on Google Maps", "p.mapTitle": "{n} location map",
    "p.calcT": "Calculate your instalment for <em>{n}</em>", "p.calcS": "Enter your down payment and choose the instalment period.", "p.calcSA": "Enter your down payment, choose the instalment period, and add an annual payment if you wish.",
    "p.contactT": "Interested in <em>{n}?</em>", "p.contactS": "Leave your details and our sales team will contact you with full details and available payment plans.",
    "p.relK": "More units", "p.relT": "In <em>{a}</em>", "p.nfT": "Unit <em>not found</em>", "p.nfS": "The link may have changed.",
    "lb.aria": "Unit gallery", "lb.prev": "Previous photo", "lb.next": "Next photo", "lb.close": "Close",
    "about.title": "About <em>ONE Development</em>", "about.whoK": "Who we are", "about.whoT": "A developer <em>from the heart of October</em>",
    "about.n1": "announced units", "about.n2": "under construction", "about.n3": "handed over to the city", "about.n4": "projects in 6th of October",
    "about.valK": "Our values", "about.valT": "The principles <em>we work by</em>",
    "about.v1t": "Transparency", "about.v1d": "We share construction updates in photos and videos, and every detail is clear in the contract.",
    "about.v2t": "Quality", "about.v2d": "Carefully selected materials and specifications, with engineering supervision at every stage.",
    "about.v3t": "Commitment", "about.v3d": "We respect agreed timelines and delivery dates.",
    "about.v4t": "Flexibility", "about.v4d": "Payment plans tailored to each client's circumstances.",
    "about.howK": "How we work", "about.howT": "From land <em>to handover</em>",
    "about.s1t": "Site selection", "about.s1d": "Plots in promising locations close to main roads and services.",
    "about.s2t": "Design & permits", "about.s2d": "Modern architectural design and all required permits.",
    "about.s3t": "Construction", "about.s3d": "Concrete, brickwork, façades and finishes, with regular client updates.",
    "about.s4t": "Handover", "about.s4d": "The building is handed over to the city authority, then apartments are delivered to their owners.",
    "about.ctaT": "Ready to <em>choose your apartment?</em>", "about.ctaS": "Browse our projects or contact our sales team.", "about.imgAlt": "A ONE Development building in 6th of October",
    "contact.title": "Contact <em>us</em>", "contact.call": "Call us", "contact.wa": "WhatsApp", "contact.waLink": "Send us a message", "contact.office": "Office", "contact.hoursL": "Opening hours",
    "contact.formT": "Request a call <em>or a viewing</em>", "contact.faqT": "Frequently asked <em>questions</em>",
    "faq.q1": "Are instalment plans available?", "faq.a1": "Yes. Instalment plans with flexible down payments are available, and the period varies by unit. Try the instalment calculator.",
    "faq.q2": "Can I view the apartment before booking?", "faq.a2": "Of course. Book a viewing through the form or call us on 01020098991.",
    "faq.q3": "Where is your office?", "faq.a3": "B2 – City Stars Towers, 6th of October City.",
    "faq.q4": "How can I follow the construction of my apartment?", "faq.a4": "We post regular updates on our Facebook, Instagram and TikTok pages.",
    "contact.mapTitle": "ONE Development office map",
    "car.prev": "Previous", "car.next": "Next", "status.soon": "Coming soon", "kind.res": "Residential", "kind.com": "Commercial", "kind.all": "All", "nav.res": "Residential projects", "nav.com": "Commercial projects", "projects.kindAria": "Project type",
    "p.sUnitsC": "Spaces & prices", "p.unitsTC": "Choose your <em>space</em>", "p.thFront": "Frontage", "p.unitsCapC": "{n} spaces and prices", "card.reg": "Register interest", "calc.unitC": "Space",
    "p.priceNoteC": "Prices are indicative and subject to change; the final price depends on position and frontage.", "home.comK": "Coming soon", "home.comT": "Our <em>commercial</em> projects", "home.comS": "Shops, restaurants, offices and clinics with flexible down payments. Register now to get prices and dates first.",
    "fp.views": "View", "fp.facNote2": "Tap any apartment on the facade to open its floor plan; use the buttons for the other floors.", "fp.vFac": "Facade", "fp.vPlan": "Floor plan (DXF)", "fp.facAlt": "{n} facade", "fp.groundFac": "Entrance & parking",
    "fp.facNote": "Illustrative facade showing {n} floors. Tap any apartment to open its floor plan; use the buttons for the other floors.",
    "fp.k": "Interactive plan", "fp.title": "Choose your apartment <em>on the plan</em>", "fp.sub": "Pick a floor, then tap any apartment to see its size, rooms and price, and book it right away.",
    "fp.floor": "Floors", "fp.ground": "Ground", "fp.floorN": "Floor {n}", "fp.availN": "{n} available", "fp.only": "Available only",
    "st.available": "Available", "st.reserved": "Reserved", "st.sold": "Sold",
    "fp.pick": "Tap an apartment on the plan to see its details.", "fp.unit": "Apartment {c}", "fp.side1": "Left side", "fp.side2": "Right side",
    "fp.area": "Area", "fp.rooms": "Rooms", "fp.price": "Price", "fp.down": "Minimum down payment", "fp.monthly": "Approx. monthly instalment", "fp.monthlyV": "{m} {c} a month for {y}",
    "fp.roomsV": "{b} bedrooms · {t} bathrooms", "fp.book": "Book this apartment", "fp.calc": "Calculate instalments", "fp.interest": "Register interest", "fp.similar": "Request a similar one",
    "fp.reservedNote": "This apartment is temporarily reserved. Register your interest and we'll tell you if it becomes available.", "fp.soldNote": "This apartment has been sold; our sales team can suggest a similar one.",
    "fp.street": "Street", "fp.core": "Stairs", "fp.note": "Typical floor plan. Areas are measured from the architectural plan and include walls; prices and availability are indicative.",
    "rm.bed": "Bedroom", "rm.bath": "Bath", "rm.kitchen": "Kitchen", "rm.living": "Living", "rm.terrace": "Terrace", "p.sFloor": "Pick your apartment",
    "d.ctaBrowse": "Browse apartments", "d.ctaBook": "Book a viewing", "d.trust": "{c} buildings under construction · from {d}% down · up to {y}",
    "card.interest": "I'm interested", "card.ask": "Enquire",
    "dock.title": "Interested in an apartment?", "dock.sub": "Book a viewing and our sales team will call you", "dock.from": "From {p} {c}", "dock.book": "Book a viewing", "dock.wa": "WhatsApp", "dock.call": "Call",
    "bk.title": "Book a viewing", "bk.sub": "Leave your name and phone number and our sales team will call you to arrange a site visit.", "bk.submit": "Send request", "bk.close": "Close", "bk.orWa": "Or message us directly on WhatsApp", "bk.unitMsg": "I'd like to view this apartment: {u}", "bk.interestMsg": "I'd like to register interest in this apartment: {u}", "bk.similarMsg": "I'd like an apartment similar to: {u}",
    "p.bookUnit": "Book", "d.top": "ONE Development · Real estate developer in 6th of October City", "d.h1": "Homes built for your", "d.words": "family|investment|future", "d.pill": "We build.. We deliver.. We stay with you", "d.servT": "Everything you need <em>in one place</em>"
  }
};

/* ترجمة نص من القاموس مع المتغيرات {x} */
function t(key, vars = {}) {
  const s = (I18N[LANG] && I18N[LANG][key]) ?? I18N.ar[key] ?? key;
  return s.replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? "");
}
/* قيمة الحقل باللغة الحالية (field_en عند الإنجليزية إن وُجد) */
function tr(obj, field) {
  if (!obj) return "";
  if (IS_EN) { const v = obj[field + "_en"]; if (v != null && v !== "" && !(Array.isArray(v) && !v.length)) return v; }
  return obj[field];
}

/* صيغ العدد في العربية: [مفرد، مثنى، جمع 3–10، تمييز 11+] */
function plural(n, ar, en) {
  if (IS_EN) return `${n} ${n === 1 ? en[0] : en[1]}`;
  if (n === 1) return ar[0];
  if (n === 2) return ar[1];
  if (n >= 3 && n <= 10) return `${n} ${ar[2]}`;
  return `${n} ${ar[3]}`;
}
const pProjects = n => plural(n, ["وحدة واحدة", "وحدتان", "وحدات", "وحدة"], ["unit", "units"]);
const pPhotos = n => plural(n, ["صورة واحدة", "صورتان", "صور", "صورة"], ["photo", "photos"]);
const pInst = n => plural(n, ["قسط واحد", "قسطان", "أقساط", "قسطًا شهريًا"], ["monthly instalment", "monthly instalments"]);
/* السنوات: gen=true للمجرور (بعد "حتى") */
function yearsLabel(n, gen) {
  if (IS_EN) return `${n} ${n === 1 ? "year" : "years"}`;
  if (n === 1) return gen ? "سنة واحدة" : "سنة واحدة";
  if (n === 2) return gen ? "سنتين" : "سنتان";
  if (n <= 10) return `${n} سنوات`;
  return `${n} سنة`;
}
function timesLabel(n) {
  if (IS_EN) return n === 1 ? "once" : n === 2 ? "twice" : `${n} times`;
  return n === 1 ? "مرة واحدة" : n === 2 ? "مرتين" : n <= 10 ? `${n} مرات` : `${n} مرة`;
}
const STATUS_LABELS = { current: t("status.current"), done: t("status.done"), soon: t("status.soon") };
const fmtDate = d => new Date(d).toLocaleDateString(IS_EN ? "en-GB" : "ar-EG", { day: "numeric", month: "long", year: "numeric" });

/* رابط داخلي يحتفظ باللغة */
function L(href) {
  if (!IS_EN || !href || /^(https?:|tel:|mailto:|#|data:)/.test(href)) return href;
  const [base, hash] = href.split("#");
  return base + (base.includes("?") ? "&" : "?") + "lang=en" + (hash !== undefined ? "#" + hash : "");
}
function langSwitchUrl() {
  const u = new URL(location.href);
  if (IS_EN) u.searchParams.set("lang", "ar"); else u.searchParams.set("lang", "en");
  return u.pathname.split("/").pop() + u.search + u.hash;
}

/* تطبيق الترجمة على العناصر الثابتة في الصفحة */
function applyI18n(root = document) {
  if (IS_EN) {
    root.querySelectorAll("[data-i18n]").forEach(el => { el.textContent = t(el.dataset.i18n); });
    root.querySelectorAll("[data-i18n-html]").forEach(el => { el.innerHTML = t(el.dataset.i18nHtml); });
    root.querySelectorAll("[data-i18n-aria]").forEach(el => el.setAttribute("aria-label", t(el.dataset.i18nAria)));
    root.querySelectorAll("[data-i18n-title]").forEach(el => el.setAttribute("title", t(el.dataset.i18nTitle)));
    root.querySelectorAll("[data-i18n-alt]").forEach(el => el.setAttribute("alt", t(el.dataset.i18nAlt)));
    root.querySelectorAll('a[href]').forEach(a => { const h = a.getAttribute("href"); if (/\.html/.test(h) && !/lang=/.test(h)) a.setAttribute("href", L(h)); });
  }
}
