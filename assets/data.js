/* =====================================================================
   ONE Development — بيانات الموقع (عربي / English)
   - أسماء الوحدات والمشاريع ومراحل التنفيذ: من الصفحة الرسمية للشركة على فيسبوك (ديسمبر 2026)
   - الأسعار والمساحات وأنواع الشقق والأوصاف والإحداثيات والصور وملف الـ PDF: محتوى تجريبي (DUMMY)
     يجب استبداله بالبيانات الحقيقية قبل النشر.
   - أي حقل ينتهي بـ _en هو النسخة الإنجليزية من الحقل نفسه.
   ===================================================================== */

const SITE = {
  name: "ONE Development",
  nameAr: "وان للتطوير العقاري",
  url: "https://onedevelopment1.com",          // عدّله إلى النطاق النهائي
  slogan: "نبني عقارات تُلبّي احتياجاتك وتفوق توقعاتك",
  slogan_en: "We build homes that meet your needs and exceed your expectations",
  gaId: "",                                    // معرّف Google Analytics 4 (G-XXXXXXXXXX)، ويمكن ضبطه من لوحة التحكم
  phone: "01020098991",
  phoneDisplay: "010 20098991",
  whatsapp: "201020098991",
  address: "B2 – أبراج سيتي ستارز، مدينة السادس من أكتوبر",
  address_en: "B2 – City Stars Towers, 6th of October City",
  social: {
    facebook: "https://www.facebook.com/OneDevelopment",
    instagram: "https://www.instagram.com/one_development__",
    tiktok: "https://www.tiktok.com/@one.develop.eg"
  },
  hq: { lat: 29.9737, lng: 30.9446 }           // DUMMY: موقع تقريبي
};

const DEFAULT_SETTINGS = { currency: "ج.م", currency_en: "EGP" };

/* شروط التقسيط الافتراضية لأي وحدة جديدة يُضاف من لوحة التحكم */
const DEFAULT_PLAN = { minDown: 10, maxYears: 5, maxAnnual: 0 };

/* المشاريع: لكل مشروع صورة تظهر في رأس صفحته */
const DEFAULT_AREAS = [
  { id: "boulevard", kind: "res", name: "البوليفارد", name_en: "Boulevard", city: "6 أكتوبر", city_en: "6th of October", image: "assets/img/real/boulevard-billboard.jpg",
    desc: "مشروع سكني متكامل على محور البوليفارد، قريب من الخدمات والمحاور الرئيسية في مدينة السادس من أكتوبر.",
    desc_en: "An integrated residential project on the Boulevard axis, close to services and the main roads of 6th of October City." },
  { id: "watan-asasi", kind: "res", name: "بيت الوطن الأساسي", name_en: "Beit El Watan (Main)", city: "6 أكتوبر", city_en: "6th of October", image: "assets/img/real/b149.jpg",
    desc: "من أكثر مناطق أكتوبر طلبًا، على بُعد دقيقة واحدة من وصلة دهشور.",
    desc_en: "One of October's most sought-after areas, just one minute from the Dahshur link." },
  { id: "watan-takmeely", kind: "res", name: "بيت الوطن التكميلي", name_en: "Beit El Watan (Extension)", city: "6 أكتوبر", city_en: "6th of October", image: "assets/img/real/facade-modern-2.jpg",
    desc: "امتداد هادئ لمنطقة بيت الوطن، وسط مجتمع سكني ينمو بسرعة.",
    desc_en: "A quiet extension of Beit El Watan, within a fast-growing residential community." },
  /* DUMMY: مشاريع تجارية تجريبية لعرض شكل القسم التجاري. استبدلها بالبيانات الحقيقية قبل النشر */
  { id: "one-plaza", kind: "com", name: "وان بلازا", name_en: "ONE Plaza", city: "6 أكتوبر", city_en: "6th of October", image: "assets/img/com-plaza.svg",
    desc: "مول تجاري مفتوح بواجهات على الشارع الرئيسي، يضم محلات ومطاعم وكافيهات بمساحات متنوعة.",
    desc_en: "An open-air retail mall with street-front shops, restaurants and cafés in a range of sizes." },
  { id: "one-hub", kind: "com", name: "وان بيزنس هب", name_en: "ONE Business Hub", city: "6 أكتوبر", city_en: "6th of October", image: "assets/img/com-hub.svg",
    desc: "مبنى إداري وطبي بمكاتب وعيادات مجهزة، مع مواقف سيارات وأمن على مدار الساعة.",
    desc_en: "An office and medical building with fitted offices and clinics, parking and 24/7 security." }
];
const KINDS = ["res", "com"];
const kindOf = a => (a?.kind === "com" ? "com" : "res");

const IMG = n => `assets/img/b${n}.svg`;      // رسومات احتياطية
const RIMG = n => `assets/img/real/${n}.jpg`; // صور حقيقية من الصفحة الرسمية للشركة على فيسبوك
const SAMPLE_PDF = "assets/pdf/layout-sample.pdf";
const AMENITIES = ["مصاعد بأحدث المواصفات", "مدخل فندقي", "جراج", "أمن وكاميرات مراقبة", "واجهات كلادينج", "قرب الخدمات"];
const AMENITIES_EN = ["Modern elevators", "Hotel-style lobby", "Garage", "Security & CCTV", "Cladding façades", "Close to services"];

function dummyUnits(base) {
  // DUMMY: أسعار ومساحات تجريبية
  return [
    { type: "شقة", type_en: "Apartment", area: 110, rooms: 2, price: base * 110 },
    { type: "شقة", type_en: "Apartment", area: 140, rooms: 3, price: base * 140 },
    { type: "شقة", type_en: "Apartment", area: 175, rooms: 3, price: base * 175 },
    { type: "دوبلكس أرضي", type_en: "Ground duplex", area: 220, rooms: 4, price: Math.round(base * 220 * 1.08) }
  ];
}
const COMMON = { type: "سكني", type_en: "Residential", floors: "أرضي + 5 أدوار", floors_en: "Ground + 5 floors", amenities: AMENITIES, amenities_en: AMENITIES_EN, pdf: SAMPLE_PDF };

/* DUMMY: وحدات تجارية تجريبية. front = طول الواجهة بالمتر */
const COM_AMEN = ["واجهات زجاجية على الشارع", "مواقف سيارات", "أمن وكاميرات 24 ساعة", "تكييف مركزي", "مولد كهرباء احتياطي", "مصاعد"];
const COM_AMEN_EN = ["Glass street frontage", "Parking", "24/7 security & CCTV", "Central A/C", "Backup generator", "Elevators"];
const COM = { type: "تجاري", type_en: "Commercial", amenities: COM_AMEN, amenities_en: COM_AMEN_EN, status: "soon", progress: 0, featured: false, planOn: false, facadeOn: false, pdf: "" };
const DEFAULT_COM = [
  { ...COM, id: "plaza-a", plot: "A", name: "مبنى A – المحلات", name_en: "Building A – Retail", area: "one-plaza", floors: "أرضي + ميزانين", floors_en: "Ground + mezzanine",
    stage: "التسجيل مفتوح", stage_en: "Registration open",
    summary: "محلات بواجهات مباشرة على الشارع الرئيسي، بمساحات من 30 إلى 80 م².", summary_en: "Shops fronting the main street, from 30 to 80 m².",
    desc: "مبنى تجاري في وان بلازا، يضم محلات بواجهات زجاجية مباشرة على الشارع الرئيسي، ومحلات ناصية بواجهتين، مع ميزانين داخلي لكل محل.",
    desc_en: "A retail building in ONE Plaza with glass-fronted shops facing the main street, corner shops with two frontages, and an internal mezzanine in each shop.",
    delivery: "2028", delivery_en: "2028", plan: { minDown: 25, maxYears: 4, maxAnnual: 10 },
    units: [{ type: "محل", type_en: "Shop", area: 30, front: 4, price: 2700000 }, { type: "محل", type_en: "Shop", area: 45, front: 5.5, price: 3900000 }, { type: "محل", type_en: "Shop", area: 60, front: 6, price: 5100000 }, { type: "محل ناصية", type_en: "Corner shop", area: 80, front: 9, price: 7600000 }],
    gallery: ["assets/img/com-plaza.svg"], location: { lat: 29.9605, lng: 30.9302, label: "6 أكتوبر", label_en: "6th of October" } },
  { ...COM, id: "plaza-b", plot: "B", name: "مبنى B – المطاعم والكافيهات", name_en: "Building B – Dining", area: "one-plaza", floors: "أرضي + أول", floors_en: "Ground + first",
    stage: "التسجيل مفتوح", stage_en: "Registration open",
    summary: "مساحات للمطاعم والكافيهات مع جلسات خارجية.", summary_en: "Restaurant and café spaces with outdoor seating.",
    desc: "مبنى مخصص للمطاعم والكافيهات في وان بلازا، بمساحات مرنة وجلسات خارجية ومداخل خدمة منفصلة.",
    desc_en: "A dining building in ONE Plaza with flexible spaces, outdoor seating and separate service entrances.",
    delivery: "2028", delivery_en: "2028", plan: { minDown: 25, maxYears: 4, maxAnnual: 10 },
    units: [{ type: "كافيه", type_en: "Café", area: 60, front: 7, price: 5400000 }, { type: "مطعم", type_en: "Restaurant", area: 90, front: 8, price: 7900000 }, { type: "مطعم بتراس", type_en: "Restaurant with terrace", area: 140, front: 12, price: 12200000 }],
    gallery: ["assets/img/com-plaza.svg"], location: { lat: 29.9608, lng: 30.9307, label: "6 أكتوبر", label_en: "6th of October" } },
  { ...COM, id: "hub-offices", plot: "T", name: "برج المكاتب الإدارية", name_en: "Office Tower", area: "one-hub", floors: "أرضي + 7 أدوار", floors_en: "Ground + 7 floors",
    stage: "قريبًا", stage_en: "Coming soon",
    summary: "مكاتب إدارية مجهزة من 45 إلى 110 م².", summary_en: "Fitted offices from 45 to 110 m².",
    desc: "برج إداري في وان بيزنس هب، بمكاتب مجهزة بالكامل، وقاعات اجتماعات مشتركة، ومواقف سيارات.",
    desc_en: "An office tower in ONE Business Hub with fully fitted offices, shared meeting rooms and parking.",
    delivery: "2029", delivery_en: "2029", plan: { minDown: 20, maxYears: 5, maxAnnual: 10 },
    units: [{ type: "مكتب", type_en: "Office", area: 45, front: 0, price: 2250000 }, { type: "مكتب", type_en: "Office", area: 70, front: 0, price: 3400000 }, { type: "مكتب", type_en: "Office", area: 110, front: 0, price: 5200000 }],
    gallery: ["assets/img/com-hub.svg"], location: { lat: 29.9632, lng: 30.9268, label: "6 أكتوبر", label_en: "6th of October" } },
  { ...COM, id: "hub-clinics", plot: "M", name: "مبنى العيادات", name_en: "Medical Building", area: "one-hub", floors: "أرضي + 4 أدوار", floors_en: "Ground + 4 floors",
    stage: "قريبًا", stage_en: "Coming soon",
    summary: "عيادات بمساحات من 35 إلى 75 م² بتجهيزات طبية.", summary_en: "Clinics from 35 to 75 m² with medical-grade fit-out.",
    desc: "مبنى طبي في وان بيزنس هب، بعيادات مجهزة بالبنية الطبية اللازمة، ومصعد للنقالات، وصيدلية في الدور الأرضي.",
    desc_en: "A medical building in ONE Business Hub with clinics fitted for medical use, a stretcher lift and a ground-floor pharmacy.",
    delivery: "2029", delivery_en: "2029", plan: { minDown: 20, maxYears: 5, maxAnnual: 10 },
    units: [{ type: "عيادة", type_en: "Clinic", area: 35, front: 0, price: 1900000 }, { type: "عيادة", type_en: "Clinic", area: 50, front: 0, price: 2650000 }, { type: "عيادة", type_en: "Clinic", area: 75, front: 0, price: 3900000 }],
    gallery: ["assets/img/com-hub.svg"], location: { lat: 29.9636, lng: 30.9272, label: "6 أكتوبر", label_en: "6th of October" } }
];

const DEFAULT_PROJECTS = [
  { ...COMMON, id: "b149", name: "قطعة B149", name_en: "Plot B149", area: "watan-asasi", status: "current", progress: 5, featured: true,
    stage: "متاح للحجز", stage_en: "Now selling",
    summary: "عمارة سكنية تقع مباشرة على محور البوليفارد، على بُعد 60 ثانية من وصلة دهشور.",
    summary_en: "A residential building directly on the Boulevard axis, 60 seconds from the Dahshur link.",
    desc: "عمارة سكنية بتصميم عصري في منطقة بيت الوطن الأساسي، تقع مباشرة على محور البوليفارد وعلى بُعد 60 ثانية من وصلة دهشور. تضم شقق بمساحات متنوعة تناسب الأسر الصغيرة والكبيرة، بواجهات حديثة ومدخل فندقي، وبالقرب من المدارس والخدمات والمحاور الرئيسية في المدينة.",
    desc_en: "A contemporary residential building in Beit El Watan (Main), directly on the Boulevard axis and 60 seconds from the Dahshur link. It offers apartments in a range of sizes for small and large families, with modern façades, a hotel-style lobby, and easy access to schools, services and the city's main roads.",
    delivery: "خلال عام ونصف", delivery_en: "Within 18 months",
    plan: { minDown: 20, maxYears: 2, maxAnnual: 0 },            // وفق منشور الشركة: تقسيط على 24 شهرًا
    units: dummyUnits(19500), gallery: [RIMG("b149")],
    location: { lat: 29.9418, lng: 30.9312, label: "بيت الوطن الأساسي، 6 أكتوبر", label_en: "Beit El Watan (Main), 6th of October" } },   // DUMMY
  { ...COMMON, id: "d84", name: "عمارة D84", name_en: "Building D84", area: "watan-takmeely", status: "current", progress: 35, featured: false,
    stage: "أعمال الخرسانة – سقف الدور الثاني", stage_en: "Concrete works – second-floor slab",
    summary: "عمارة سكنية في بيت الوطن التكميلي، وأعمال الخرسانة جارية.",
    summary_en: "A residential building in Beit El Watan (Extension); concrete works are under way.",
    desc: "عمارة سكنية في منطقة بيت الوطن التكميلي بمدينة السادس من أكتوبر، في موقع هادئ وسط مجتمع سكني متكامل. تجري حاليًا أعمال الخرسانة، ونوافيكم بكل مرحلة بالصور والفيديو عبر صفحاتنا الرسمية.",
    desc_en: "A residential building in Beit El Watan (Extension), 6th of October City, in a quiet setting within an integrated community. Concrete works are currently under way, and we share every stage in photos and videos on our official pages.",
    delivery: "2027", delivery_en: "2027",
    plan: { minDown: 15, maxYears: 4, maxAnnual: 15 },
    units: dummyUnits(17000), gallery: [RIMG("facade-modern-1"), RIMG("entrance"), RIMG("facade-modern-2")],
    location: { lat: 29.9361, lng: 30.9505, label: "بيت الوطن التكميلي، 6 أكتوبر", label_en: "Beit El Watan (Extension), 6th of October" } },   // DUMMY
  { ...COMMON, id: "104", name: "عمارة 104", name_en: "Building 104", area: "boulevard", status: "current", progress: 70, featured: false,
    stage: "بدء أعمال الواجهات", stage_en: "Façade works started",
    summary: "عمارة سكنية في مشروع البوليفارد، بدأت فيها أعمال الواجهات.",
    summary_en: "A residential building in the Boulevard Project; façade works have started.",
    desc: "عمارة سكنية في مشروع البوليفارد بمدينة السادس من أكتوبر. اكتمل الهيكل الخرساني وأعمال المباني، وبدأت أعمال الواجهات. تتوفر شقق بمساحات تبدأ من 110 م².",
    desc_en: "A residential building in the Boulevard Project, 6th of October City. The concrete structure and brickwork are complete, and façade works have begun. Apartments start from 110 m².",
    delivery: "2027", delivery_en: "2027",
    plan: { minDown: 25, maxYears: 3, maxAnnual: 10 },
    units: dummyUnits(21000), gallery: [RIMG("facade-gray"), RIMG("facade-modern-2"), RIMG("entrance")],
    location: { lat: 29.9524, lng: 30.9219, label: "البوليفارد، 6 أكتوبر", label_en: "Boulevard, 6th of October" } },   // DUMMY
  { ...COMMON, id: "473", name: "عمارة 473", name_en: "Building 473", area: "boulevard", status: "current", progress: 50, featured: false,
    stage: "أعمال المباني", stage_en: "Brickwork in progress",
    summary: "عمارة سكنية في مشروع البوليفارد، وأعمال المباني جارية.",
    summary_en: "A residential building in the Boulevard Project; brickwork is in progress.",
    desc: "عمارة سكنية في مشروع البوليفارد بمدينة السادس من أكتوبر. تجري حاليًا أعمال المباني بعد الانتهاء من الهيكل الخرساني.",
    desc_en: "A residential building in the Boulevard Project, 6th of October City. Brickwork is under way following completion of the concrete structure.",
    delivery: "2027", delivery_en: "2027",
    plan: { minDown: 20, maxYears: 4, maxAnnual: 15 },
    units: dummyUnits(20000), gallery: [RIMG("b473"), RIMG("foundations")],
    location: { lat: 29.9546, lng: 30.9258, label: "البوليفارد، 6 أكتوبر", label_en: "Boulevard, 6th of October" } },   // DUMMY
  { ...COMMON, id: "900", name: "عمارة 900", name_en: "Building 900", area: "boulevard", status: "current", progress: 45, featured: false,
    stage: "أعمال المباني بعد صب السقف الأخير", stage_en: "Brickwork after the final slab",
    summary: "عمارة سكنية في مشروع البوليفارد، اكتمل فيها صب السقف الأخير.",
    summary_en: "A residential building in the Boulevard Project; the final slab has been cast.",
    desc: "عمارة سكنية في مشروع البوليفارد بمدينة السادس من أكتوبر. اكتمل صب السقف الأخير، وبدأت أعمال المباني.",
    desc_en: "A residential building in the Boulevard Project, 6th of October City. The final slab has been cast and brickwork has begun.",
    delivery: "2027", delivery_en: "2027",
    plan: { minDown: 15, maxYears: 5, maxAnnual: 20 },
    units: dummyUnits(19000), gallery: [RIMG("b900"), RIMG("foundations")],
    location: { lat: 29.9501, lng: 30.9187, label: "البوليفارد، 6 أكتوبر", label_en: "Boulevard, 6th of October" } },   // DUMMY
  { ...COMMON, id: "346", name: "عمارة 346", name_en: "Building 346", area: "boulevard", status: "current", progress: 85, featured: false,
    stage: "اكتملت الواجهات", stage_en: "Façades completed",
    summary: "عمارة سكنية في مشروع البوليفارد بواجهات مكتملة وشرفات منحنية.",
    summary_en: "A residential building in the Boulevard Project with completed façades and curved balconies.",
    desc: "عمارة سكنية في مشروع البوليفارد بمدينة السادس من أكتوبر، اكتملت واجهاتها بتصميم يجمع بين الشرفات المنحنية والحجر الطبيعي، مع سور خارجي وبوابة حديدية.",
    desc_en: "A residential building in the Boulevard Project, 6th of October City, with completed façades combining curved balconies and natural stone, plus a boundary wall and iron gate.",
    delivery: "2027", delivery_en: "2027",
    plan: { minDown: 20, maxYears: 4, maxAnnual: 15 },
    units: dummyUnits(20500), gallery: [RIMG("b346")],
    location: { lat: 29.9531, lng: 30.9244, label: "البوليفارد، 6 أكتوبر", label_en: "Boulevard, 6th of October" } },   // DUMMY
  { ...COMMON, id: "429", name: "عمارة 429", name_en: "Building 429", area: "boulevard", status: "current", progress: 80, featured: false,
    stage: "اكتملت الواجهات", stage_en: "Façades completed",
    summary: "عمارة سكنية في مشروع البوليفارد بواجهة حديثة من الحجر والرمادي الداكن.",
    summary_en: "A residential building in the Boulevard Project with a modern stone and charcoal façade.",
    desc: "عمارة سكنية في مشروع البوليفارد بمدينة السادس من أكتوبر، بواجهة حديثة تجمع الحجر الطبيعي والرمادي الداكن، وشرفات بدرابزين معدني.",
    desc_en: "A residential building in the Boulevard Project, 6th of October City, with a modern façade combining natural stone and charcoal grey, and balconies with metal railings.",
    delivery: "2027", delivery_en: "2027",
    plan: { minDown: 20, maxYears: 4, maxAnnual: 15 },
    units: dummyUnits(20500), gallery: [RIMG("b429")],
    location: { lat: 29.9512, lng: 30.9201, label: "البوليفارد، 6 أكتوبر", label_en: "Boulevard, 6th of October" } },   // DUMMY
  { ...COMMON, id: "498", name: "عمارة 498", name_en: "Building 498", area: "boulevard", status: "done", progress: 100, featured: false,
    stage: "تم تسليم العمارة لجهاز المدينة", stage_en: "Handed over to the city authority",
    summary: "عمارة سكنية في مشروع البوليفارد، سُلّمت لجهاز المدينة.",
    summary_en: "A residential building in the Boulevard Project, handed over to the city authority.",
    desc: "عمارة سكنية في مشروع البوليفارد بمدينة السادس من أكتوبر، تم تسليمها لجهاز المدينة. قد تتوفر بها شقق لإعادة البيع؛ تواصل معنا لمعرفة التفاصيل.",
    desc_en: "A residential building in the Boulevard Project, 6th of October City, handed over to the city authority. Resale apartments may be available — contact us for details.",
    delivery: "تم التسليم", delivery_en: "Delivered",
    plan: { minDown: 30, maxYears: 2, maxAnnual: 0 },
    units: dummyUnits(22500), gallery: [RIMG("facade-classic"), RIMG("facade-beige")],
    location: { lat: 29.9568, lng: 30.9235, label: "البوليفارد، 6 أكتوبر", label_en: "Boulevard, 6th of October" } },   // DUMMY
  { ...COMMON, id: "1155", name: "عمارة 1155", name_en: "Building 1155", area: "boulevard", status: "done", progress: 100, featured: false,
    stage: "تم تسليم العمارة لجهاز المدينة", stage_en: "Handed over to the city authority",
    summary: "عمارة سكنية في مشروع البوليفارد، سُلّمت لجهاز المدينة.",
    summary_en: "A residential building in the Boulevard Project, handed over to the city authority.",
    desc: "عمارة سكنية في مشروع البوليفارد بمدينة السادس من أكتوبر، تم تسليمها لجهاز المدينة. قد تتوفر بها شقق لإعادة البيع؛ تواصل معنا لمعرفة التفاصيل.",
    desc_en: "A residential building in the Boulevard Project, 6th of October City, handed over to the city authority. Resale apartments may be available — contact us for details.",
    delivery: "تم التسليم", delivery_en: "Delivered",
    plan: { minDown: 30, maxYears: 2, maxAnnual: 0 },
    units: dummyUnits(22500), gallery: [RIMG("facade-beige"), RIMG("facade-classic")],
    location: { lat: 29.9589, lng: 30.9281, label: "البوليفارد، 6 أكتوبر", label_en: "Boulevard, 6th of October" } },   // DUMMY
  ...DEFAULT_COM
];

/* =====================================================================
   CMS — نصوص الموقع وصوره القابلة للتعديل من لوحة التحكم (محتوى الموقع)
   كل عنصر في الصفحات يحمل data-cms="key" يأخذ قيمته من هنا أو من التعديلات المحفوظة.
   value = النص العربي، en = النص الإنجليزي، والصور مشتركة بين اللغتين.
   ===================================================================== */
const CONTENT_FIELDS = [
  { page: "home", section: "الواجهة الرئيسية", key: "home.hero.kicker", label: "السطر التمهيدي", type: "text", value: "مطور عقاري · مدينة السادس من أكتوبر", en: "Real estate developer · 6th of October City" },
  { page: "home", section: "الواجهة الرئيسية", key: "home.hero.l1", label: "العنوان – السطر الأول", type: "text", value: "نبني عقارات", en: "We build homes" },
  { page: "home", section: "الواجهة الرئيسية", key: "home.hero.l2", label: "العنوان – السطر الثاني (ملوّن)", type: "text", value: "تُلبّي احتياجاتك", en: "that meet your needs" },
  { page: "home", section: "الواجهة الرئيسية", key: "home.hero.l3", label: "العنوان – السطر الثالث", type: "text", value: "وتفوق توقعاتك", en: "and exceed expectations" },
  { page: "home", section: "الواجهة الرئيسية", key: "home.hero.lead", label: "الوصف", type: "textarea", value: "عمارات سكنية في مشروع البوليفارد وبيت الوطن، بمقدمات مرنة وأنظمة تقسيط تناسب طموحاتك، مع متابعة أعمال كل عمارة أولًا بأول.", en: "Residential buildings in the Boulevard Project and Beit El Watan, with flexible down payments, instalment plans that suit your ambitions, and regular construction updates for every building." },
  { page: "home", section: "الواجهة الرئيسية", key: "home.hero.image", label: "صورة الخلفية الأولى", type: "image", value: "assets/img/real/facade-modern-1.jpg" },
  { page: "home", section: "الواجهة الرئيسية", key: "home.hero.image2", label: "صورة الخلفية الثانية", type: "image", value: "assets/img/real/facade-classic.jpg" },
  { page: "home", section: "الواجهة الرئيسية", key: "home.hero.image3", label: "صورة الخلفية الثالثة", type: "image", value: "assets/img/real/b346.jpg" },
  { page: "home", section: "من نحن", key: "home.intro.text", label: "النص", type: "textarea", value: "لا نبني مجرد عقارات، بل نصنع مساحات تلبّي احتياجاتك في مواقع أكتوبر الواعدة، بأسعار تناسب طموحاتك، ونطلعك على كل مرحلة من مراحل بناء منزلك.", en: "We don't just build properties — we create spaces that meet your needs in October's most promising projects, at prices that match your ambitions, and we keep you informed at every stage of building your home." },
  { page: "home", section: "من نحن", key: "home.intro.image", label: "الصورة", type: "image", value: "assets/img/real/entrance.jpg" },
  { page: "home", section: "لماذا نحن", key: "home.p1.t", label: "الميزة 1 – العنوان", type: "text", value: "متابعة الأعمال أولًا بأول", en: "Regular construction updates" },
  { page: "home", section: "لماذا نحن", key: "home.p1.d", label: "الميزة 1 – الوصف", type: "textarea", value: "ننشر صورًا ومقاطع فيديو من الموقع في كل مرحلة، من الخرسانة إلى المباني ثم الواجهات.", en: "We share photos and videos from site at every stage — from concrete to brickwork to façades." },
  { page: "home", section: "لماذا نحن", key: "home.p2.t", label: "الميزة 2 – العنوان", type: "text", value: "مواقع على المحاور الرئيسية", en: "Prime locations" },
  { page: "home", section: "لماذا نحن", key: "home.p2.d", label: "الميزة 2 – الوصف", type: "textarea", value: "عمارات قريبة من محور البوليفارد ووصلة دهشور والخدمات.", en: "Buildings close to the Boulevard axis, the Dahshur link and essential services." },
  { page: "home", section: "لماذا نحن", key: "home.p3.t", label: "الميزة 3 – العنوان", type: "text", value: "تقسيط يناسبك", en: "Instalments that suit you" },
  { page: "home", section: "لماذا نحن", key: "home.p3.d", label: "الميزة 3 – الوصف", type: "textarea", value: "لكل وحدة نظام سداد خاص، بمقدمات مرنة ودفعات سنوية اختيارية.", en: "Each unit has its own payment plan, with flexible down payments and optional annual payments." },
  { page: "home", section: "لماذا نحن", key: "home.p4.t", label: "الميزة 4 – العنوان", type: "text", value: "تسليم على أرض الواقع", en: "Proven delivery" },
  { page: "home", section: "لماذا نحن", key: "home.p4.d", label: "الميزة 4 – الوصف", type: "textarea", value: "عمارات سُلّمت لجهاز المدينة، وأخرى في مراحل الواجهات.", en: "Buildings already handed over to the city authority, and others at the façade stage." },
  { page: "projects", section: "رأس الصفحة", key: "projects.hero.sub", label: "وصف صفحة جميع الوحدات", type: "textarea", value: "عمارات سكنية في مشروع البوليفارد وبيت الوطن، مقسّمة حسب المشروع. اختر المشروع أو حالة الوحدة.", en: "Residential buildings in the Boulevard Project and Beit El Watan, organised by project. Choose a project or a unit status." },
  { page: "projects", section: "رأس الصفحة", key: "projects.hero.image", label: "صورة رأس صفحة جميع الوحدات", type: "image", value: "assets/img/real/facade-beige.jpg" },
  { page: "about", section: "رأس الصفحة", key: "about.hero.sub", label: "الوصف أسفل العنوان", type: "textarea", value: "نبني عقارات تُلبّي احتياجاتك وتفوق توقعاتك، بأسعار تناسب طموحاتك.", en: "We build homes that meet your needs and exceed your expectations, at prices that match your ambitions." },
  { page: "about", section: "نبذة عن الشركة", key: "about.p1", label: "الفقرة الأولى", type: "textarea", value: "ONE Development شركة تطوير عقاري مقرها مدينة السادس من أكتوبر، متخصصة في بناء العمارات السكنية في مواقع أكتوبر الواعدة مثل مشروع البوليفارد وبيت الوطن. نحرص على أن يطّلع كل عميل على مراحل بناء وحدته خطوة بخطوة، ونقدم أنظمة سداد مرنة تجعل امتلاك منزلك أيسر.", en: "ONE Development is a real estate developer based in 6th of October City, specialising in residential buildings in October's most promising projects, such as the Boulevard Project and Beit El Watan. We make sure every client can follow the construction of their apartment step by step, and we offer flexible payment plans that make owning a home easier." },
  { page: "about", section: "نبذة عن الشركة", key: "about.p2", label: "الفقرة الثانية", type: "textarea", value: "لا نبني مجرد عقارات، بل نصنع مساحات تلبّي احتياجاتك، في مواقع قريبة من المحاور والخدمات، وبجودة تشطيب تدوم معك سنوات.", en: "We don't just build properties; we create spaces that meet your needs, close to main roads and services, with finishing quality that lasts for years." },
  { page: "about", section: "نبذة عن الشركة", key: "about.image", label: "صورة النبذة", type: "image", value: "assets/img/real/foundations.jpg" },
  { page: "contact", section: "صفحة التواصل", key: "contact.sub", label: "الوصف أسفل العنوان", type: "textarea", value: "فريق المبيعات جاهز للإجابة عن أسئلتك وترتيب موعد للمعاينة.", en: "Our sales team is ready to answer your questions and arrange a viewing." },
  { page: "contact", section: "صفحة التواصل", key: "contact.hours", label: "مواعيد العمل", type: "text", value: "السبت – الخميس، 10 ص – 8 م", en: "Saturday – Thursday, 10 am – 8 pm" },
  { page: "general", section: "تذييل الموقع", key: "footer.cta1", label: "العبارة – الجزء الأول", type: "text", value: "حلمك العقاري", en: "Your dream home is" },
  { page: "general", section: "تذييل الموقع", key: "footer.cta2", label: "العبارة – الجزء الثاني (ملوّن)", type: "text", value: "أقرب مما تتخيل.", en: "closer than you think." }
];
const CONTENT_PAGES = { home: "الصفحة الرئيسية", projects: "صفحة الوحدات", about: "عن الشركة", contact: "تواصل معنا", general: "عام (كل الصفحات)" };
const CONTENT_DEFAULTS = Object.fromEntries(CONTENT_FIELDS.flatMap(f => f.type === "image" ? [[f.key, f.value]] : [[f.key, f.value], [f.key + "@en", f.en]]));

/* أخبار تجريبية (DUMMY) للصفحة الرئيسية */
const NEWS = [
  { date: "2026-12-08", project: "plaza-a", title: "فتح باب التسجيل في وان بلازا", title_en: "Registration opens at ONE Plaza",   // DUMMY
    text: "بدأ تسجيل الرغبات لمحلات مبنى A في وان بلازا، بمقدم يبدأ من 25% وتقسيط حتى 4 سنوات.", text_en: "Expressions of interest are now open for Building A shops at ONE Plaza, from 25% down with up to 4 years of instalments." },
  { date: "2026-11-29", project: "d84", title: "متابعة أعمال الخرسانة في عمارة D84", title_en: "Concrete works continue at Building D84",
    text: "تتواصل أعمال الخرسانة في عمارة D84 ببيت الوطن التكميلي وفق الجدول الزمني.", text_en: "Concrete works at Building D84 in Beit El Watan (Extension) are progressing on schedule." },
  { date: "2026-11-21", project: "104", title: "بدء أعمال الواجهات في عمارة 104", title_en: "Façade works begin at Building 104",
    text: "بدأت أعمال الواجهات في عمارة 104 بمشروع البوليفارد بعد الانتهاء من أعمال المباني.", text_en: "Façade works have started at Building 104 in the Boulevard Project following completion of the brickwork." },
  { date: "2026-11-12", project: "b149", title: "طرح قطعة B149 في بيت الوطن الأساسي", title_en: "Plot B149 launched in Beit El Watan (Main)",
    text: "على محور البوليفارد مباشرة، مع الاستلام خلال عام ونصف وتقسيط على 24 شهرًا.", text_en: "Directly on the Boulevard axis, with delivery within 18 months and a 24-month instalment plan." },
  { date: "2026-11-01", project: "498", title: "تسليم عمارتي 498 و1155 لجهاز المدينة", title_en: "Buildings 498 and 1155 handed over",
    text: "تم بحمد الله تسليم عمارتين في مشروع البوليفارد لجهاز مدينة السادس من أكتوبر.", text_en: "Two buildings in the Boulevard Project have been handed over to the 6th of October City authority." }
];

/* ===== تخزين تجريبي في المتصفح (localStorage) — يُستبدل في الإنتاج بواجهة API ===== */
const STORE_VERSION = "9";
const Store = {
  get(key, fallback) {
    try { const v = localStorage.getItem("one_" + key); return v ? JSON.parse(v) : fallback; }
    catch (e) { return fallback; }
  },
  set(key, value) { try { localStorage.setItem("one_" + key, JSON.stringify(value)); return true; } catch (e) { return false; } },
  projects() { return this.get("projects", DEFAULT_PROJECTS); },
  areas()    { return this.get("areas", DEFAULT_AREAS); },
  settings() { return { ...DEFAULT_SETTINGS, ...this.get("settings", {}) }; },
  content()  { return { ...CONTENT_DEFAULTS, ...this.get("content", {}) }; },
  leads()    { return this.get("leads", []); },
  addLead(lead) {
    const leads = this.leads();
    leads.unshift({ id: Date.now().toString(36), date: new Date().toISOString(), status: "new", ...lead });
    this.set("leads", leads);
  },
  reset() { ["projects", "areas", "leads", "settings", "content", "analytics"].forEach(k => { try { localStorage.removeItem("one_" + k); } catch (e) {} }); }
};
try { if (localStorage.getItem("one_v") !== STORE_VERSION) { Store.reset(); localStorage.setItem("one_v", STORE_VERSION); } } catch (e) {}

const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const money = n => Math.round(n).toLocaleString("en-US");

/* حساب الأقساط (بدون فوائد):
   المتبقي = السعر − المقدم − (الدفعة السنوية × عدد السنوات)
   القسط الشهري = المتبقي ÷ (عدد السنوات × 12) */
function calcPlan({ price, down, annual, years }) {
  const months = Math.max(1, Math.round(years * 12));
  const annualTotal = annual * years;
  const remaining = Math.max(0, price - down - annualTotal);
  return { price, down, annual, annualTotal, months, remaining, monthly: remaining / months };
}
const planOf = p => ({ ...DEFAULT_PLAN, ...(p?.plan || {}) });

/* ===== الشقق على المخطط التفاعلي =====
   كل وحدة تستخدم مسقطًا (planId)، وكل دور فيه شقتان (pos 1 يسار، 2 يمين).
   inv: قائمة الشقق {code, floor, pos, status, price}. لو غير محفوظة من لوحة التحكم تُولَّد بيانات تجريبية. */
const UNIT_STATUS = ["available", "reserved", "sold"];
const floorsCount = p => { const n = String(p?.floors || "").match(/\d+/); return n ? Math.min(20, Math.max(1, +n[0])) : 5; };
const floorCode = f => (f === 0 ? "G" : String(f));
function planFor(p) { return (typeof FLOOR_PLANS !== "undefined" && FLOOR_PLANS[p?.planId || "typical473"]) || null; }
function defaultInventory(p) {
  const plan = planFor(p), ua = plan ? plan.units.map(u => u.area) : [105, 105];
  const apts = (p.units || []).filter(u => /شقة|apartment/i.test(u.type + " " + (u.type_en || "")));
  const base = (apts.length ? apts : p.units || []).map(u => u.price / Math.max(1, u.area));
  const ppm = base.length ? Math.min(...base) : 18000;
  const prem = [0, 0.03, 0.025, 0.02, 0.01, 0, -0.01];
  let h = [...String(p.id)].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);
  const rnd = () => (h = (h * 1103515245 + 12345) >>> 0) / 4294967296;
  const inv = [];
  for (let f = 0; f <= floorsCount(p); f++) for (const pos of [1, 2]) {
    const r = rnd(), status = p.status === "done" ? "sold" : r < 0.58 ? "available" : r < 0.8 ? "reserved" : "sold";
    inv.push({ code: `${floorCode(f)}0${pos}`, floor: f, pos, status, price: Math.round(ppm * ua[pos - 1] * (1 + (prem[f] ?? -0.01)) / 5000) * 5000 });
  }
  return inv;
}
const inventoryOf = p => (Array.isArray(p?.inv) && p.inv.length ? p.inv : defaultInventory(p));

/* رابط صورة آمن (مسار نسبي، أو https، أو صورة مرفوعة data:image) */
function safeImg(u) {
  u = String(u || "").trim();
  if (/^data:image\/(png|jpe?g|webp|gif|svg\+xml);base64,[A-Za-z0-9+/=]+$/.test(u)) return u;
  if (/^(https:\/\/|assets\/|images\/|\.\/)[^\s"'()<>\\]*$/.test(u)) return u;
  return "";
}
