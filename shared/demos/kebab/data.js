/* ==========================================================================
   Kebab & Rice — данные сайта (i18n на 4 языка + меню)
   Языки: ru (по умолч.), uz (латиница), en, ar (RTL)
   ========================================================================== */

const LANGS = ["ru", "uz", "en", "ar"];
const RTL_LANGS = ["ar"];

/* ---------- Интерфейсные строки ---------- */
const I18N = {
  ru: {
    dir: "ltr", langName: "RU",
    doc_title: "Kebab & Rice — узбекская кухня в Медине",
    doc_desc: "Kebab & Rice — узбекское кафе в Медине (Аль-Арид). Кебаб на мангале, плов, лагман, самса, пиде. Доставка, самовывоз. Ежедневно 12:00–02:00.",

    nav_menu: "Меню", nav_about: "О нас", nav_gallery: "Галерея",
    nav_reviews: "Отзывы", nav_contacts: "Контакты",
    top_call: "Позвонить",

    hero_cuisine: "Узбекская · Среднеазиатская кухня",
    hero_title: "Настоящий вкус Узбекистана в сердце Медины",
    hero_text: "Кебаб на живом огне, ароматный плов в казане и горячие лепёшки из тандыра. Гостеприимная кухня Средней Азии — для жителей и паломников.",
    hero_cta_menu: "Смотреть меню",
    hero_cta_delivery: "Заказать доставку",
    hero_cta_call: "Позвонить",
    ratingcard_title: "Рейтинг на Google",
    ratingcard_suffix: "495 отзывов",

    usp_cuisine_t: "Узбекская кухня",
    usp_cuisine_d: "Кебаб, плов, лагман, шурпа",
    usp_delivery_t: "Доставка",
    usp_delivery_d: "HungerStation и самовывоз",
    usp_hours_t: "Каждый день",
    usp_hours_d: "с 12:00 до 02:00",

    about_kicker: "О нас",
    about_title: "Кусочек Узбекистана в Медине",
    about_p1: "«Kebab & Rice» — это семейная узбекская кухня в районе Аль-Арид. Мы готовим на живом огне: сочные кебабы, плов в казане, наваристую шурпу и лагман, самсу и горячие лепёшки из тандыра.",
    about_p2: "Уютный зал, тёплое гостеприимство и вкус, который возвращает домой. Многие гости говорят, что почувствовали здесь атмосферу Узбекистана — в самом сердце Медины.",
    about_stat1_l: "блюд в меню",
    about_stat2_l: "отзывов на Google",

    feat_kicker: "Хиты меню",
    feat_title: "Гости заказывают чаще всего",

    menu_kicker: "Меню",
    menu_title: "Более 90 блюд",
    menu_text: "Мангал, стейки, супы, плов, пиде, салаты и напитки. Цены указаны в саудовских риялах (SAR).",
    menu_full_btn: "Открыть меню с фото",
    mp_title: "Наше меню",
    mp_sub: "Все блюда с фото и ценами · Медина",
    mp_view_hint: "Чтобы заказать — отсканируйте QR-код на вашем столе",
    mp_back: "На сайт",
    mp_note: "Цены в риялах (SAR). Фото могут незначительно отличаться от подачи.",

    gallery_kicker: "Галерея",
    gallery_title: "Атмосфера и блюда",

    rev_kicker: "Отзывы",
    rev_title: "Что говорят гости",
    rev_text: "4.1 из 5 на Google · 495 отзывов",
    rev_google: "Смотреть на Google Картах",

    contact_kicker: "Контакты",
    contact_title: "Как нас найти",
    contact_addr_l: "Адрес",
    contact_addr_v: "Airport Rd, Аль-Арид, Медина 42314, Саудовская Аравия",
    contact_hours_l: "Часы работы",
    contact_hours_v: "Ежедневно, 12:00 – 02:00",
    contact_phone_l: "Телефон",
    contact_delivery_l: "Доставка",
    contact_delivery_btn: "Заказать на HungerStation",
    contact_social_l: "Мы в соцсетях",
    contact_cta_directions: "Маршрут",
    contact_cta_whatsapp: "WhatsApp",

    map_open: "Открыть в Google Maps",

    foot_tagline: "Узбекская кухня · Медина",
    foot_rights: "Все права защищены.",
  },

  uz: {
    dir: "ltr", langName: "UZ",
    doc_title: "Kebab & Rice — Madinada o'zbek oshxonasi",
    doc_desc: "Kebab & Rice — Madinadagi (Al-Arid) o'zbek kafesi. Mangalda kabob, palov, lag'mon, somsa, pide. Yetkazib berish, olib ketish. Har kuni 12:00–02:00.",

    nav_menu: "Menyu", nav_about: "Biz haqimizda", nav_gallery: "Galereya",
    nav_reviews: "Sharhlar", nav_contacts: "Kontaktlar",
    top_call: "Qo'ng'iroq",

    hero_cuisine: "O'zbek · Markaziy Osiyo taomlari",
    hero_title: "Madina qalbida haqiqiy o'zbek taomlari",
    hero_text: "Mangalda kabob, qozonda mazali palov va tandirdan issiq patir. Aholi va ziyoratchilar uchun mehmondo'st Markaziy Osiyo oshxonasi.",
    hero_cta_menu: "Menyuni ko'rish",
    hero_cta_delivery: "Yetkazib berishga buyurtma",
    hero_cta_call: "Qo'ng'iroq",
    ratingcard_title: "Google reytingi",
    ratingcard_suffix: "495 sharh",

    usp_cuisine_t: "O'zbek oshxonasi",
    usp_cuisine_d: "Kabob, palov, lag'mon, sho'rva",
    usp_delivery_t: "Yetkazib berish",
    usp_delivery_d: "HungerStation va olib ketish",
    usp_hours_t: "Har kuni",
    usp_hours_d: "12:00 dan 02:00 gacha",

    about_kicker: "Biz haqimizda",
    about_title: "Madinadagi O'zbekiston bo'lagi",
    about_p1: "«Kebab & Rice» — Al-Arid mahallasidagi oilaviy o'zbek oshxonasi. Biz olovda pishiramiz: sersuv kaboblar, qozonda palov, to'yimli sho'rva va lag'mon, somsa hamda tandirdan issiq patir.",
    about_p2: "Shinam zal, iliq mehmondo'stlik va kishini uyiga qaytaradigan ta'm. Ko'p mehmonlar bu yerda — Madina qoq markazida — O'zbekiston ruhini his qilishganini aytadi.",
    about_stat1_l: "menyudagi taom",
    about_stat2_l: "Google sharhi",

    feat_kicker: "Menyu xitlari",
    feat_title: "Mehmonlar eng ko'p buyurtma qiladi",

    menu_kicker: "Menyu",
    menu_title: "90 dan ortiq taom",
    menu_text: "Mangal, steyklar, sho'rvalar, palov, pide, salatlar va ichimliklar. Narxlar Saudiya riyolida (SAR).",
    menu_full_btn: "Menyuni foto bilan ochish",
    mp_title: "Bizning menyu",
    mp_sub: "Barcha taomlar foto va narx bilan · Madina",
    mp_view_hint: "Buyurtma berish uchun — stolingizdagi QR-kodni skanerlang",
    mp_back: "Saytga",
    mp_note: "Narxlar riyolda (SAR). Rasmlar taqdimotdan biroz farq qilishi mumkin.",

    gallery_kicker: "Galereya",
    gallery_title: "Muhit va taomlar",

    rev_kicker: "Sharhlar",
    rev_title: "Mehmonlar nima deydi",
    rev_text: "Google'da 5 dan 4.1 · 495 sharh",
    rev_google: "Google Xaritada ko'rish",

    contact_kicker: "Kontaktlar",
    contact_title: "Bizni qanday topish mumkin",
    contact_addr_l: "Manzil",
    contact_addr_v: "Airport Rd, Al-Arid, Madina 42314, Saudiya Arabistoni",
    contact_hours_l: "Ish vaqti",
    contact_hours_v: "Har kuni, 12:00 – 02:00",
    contact_phone_l: "Telefon",
    contact_delivery_l: "Yetkazib berish",
    contact_delivery_btn: "HungerStation'da buyurtma",
    contact_social_l: "Ijtimoiy tarmoqlarda",
    contact_cta_directions: "Yo'nalish",
    contact_cta_whatsapp: "WhatsApp",

    map_open: "Google Maps'da ochish",

    foot_tagline: "O'zbek oshxonasi · Madina",
    foot_rights: "Barcha huquqlar himoyalangan.",
  },

  en: {
    dir: "ltr", langName: "EN",
    doc_title: "Kebab & Rice — Uzbek cuisine in Madinah",
    doc_desc: "Kebab & Rice — an Uzbek restaurant in Madinah (Al Aridh). Charcoal kebabs, plov, lagman, samsa, pide. Delivery & takeaway. Open daily 12:00–02:00.",

    nav_menu: "Menu", nav_about: "About", nav_gallery: "Gallery",
    nav_reviews: "Reviews", nav_contacts: "Contact",
    top_call: "Call us",

    hero_cuisine: "Uzbek · Central Asian cuisine",
    hero_title: "The real taste of Uzbekistan in the heart of Madinah",
    hero_text: "Charcoal-grilled kebabs, fragrant plov from the cauldron and fresh tandoor bread. Warm Central Asian cooking — for locals and pilgrims alike.",
    hero_cta_menu: "View menu",
    hero_cta_delivery: "Order delivery",
    hero_cta_call: "Call us",
    ratingcard_title: "Google rating",
    ratingcard_suffix: "495 reviews",

    usp_cuisine_t: "Uzbek cuisine",
    usp_cuisine_d: "Kebab, plov, lagman, shurpa",
    usp_delivery_t: "Delivery",
    usp_delivery_d: "HungerStation & takeaway",
    usp_hours_t: "Every day",
    usp_hours_d: "from 12:00 to 02:00",

    about_kicker: "About us",
    about_title: "A piece of Uzbekistan in Madinah",
    about_p1: "Kebab & Rice is a family Uzbek kitchen in the Al Aridh district. We cook over open fire: juicy kebabs, plov from the cauldron, rich shurpa and lagman, samsa and hot tandoor bread.",
    about_p2: "A cosy dining room, warm hospitality and a taste that brings you home. Many guests say they felt the atmosphere of Uzbekistan right here, in the heart of Madinah.",
    about_stat1_l: "dishes on the menu",
    about_stat2_l: "Google reviews",

    feat_kicker: "Menu favourites",
    feat_title: "What guests order most",

    menu_kicker: "Menu",
    menu_title: "More than 90 dishes",
    menu_text: "Grill, steaks, soups, plov, pide, salads and drinks. Prices are in Saudi riyals (SAR).",
    menu_full_btn: "Open menu with photos",
    mp_title: "Our menu",
    mp_sub: "All dishes with photos and prices · Madinah",
    mp_view_hint: "To order, scan the QR code on your table",
    mp_back: "To website",
    mp_note: "Prices in SAR. Photos may differ slightly from the actual serving.",

    gallery_kicker: "Gallery",
    gallery_title: "Atmosphere & dishes",

    rev_kicker: "Reviews",
    rev_title: "What our guests say",
    rev_text: "4.1 out of 5 on Google · 495 reviews",
    rev_google: "View on Google Maps",

    contact_kicker: "Contact",
    contact_title: "How to find us",
    contact_addr_l: "Address",
    contact_addr_v: "Airport Rd, Al Aridh, Madinah 42314, Saudi Arabia",
    contact_hours_l: "Opening hours",
    contact_hours_v: "Daily, 12:00 – 02:00",
    contact_phone_l: "Phone",
    contact_delivery_l: "Delivery",
    contact_delivery_btn: "Order on HungerStation",
    contact_social_l: "Follow us",
    contact_cta_directions: "Directions",
    contact_cta_whatsapp: "WhatsApp",

    map_open: "Open in Google Maps",

    foot_tagline: "Uzbek cuisine · Madinah",
    foot_rights: "All rights reserved.",
  },

  ar: {
    dir: "rtl", langName: "AR",
    doc_title: "Kebab & Rice — مطبخ أوزبكي في المدينة المنورة",
    doc_desc: "Kebab & Rice — مطعم أوزبكي في المدينة المنورة (العريض). كباب على الفحم، بلاو، لغمان، سمبوسة، فطائر. توصيل واستلام. يومياً 12:00–02:00.",

    nav_menu: "القائمة", nav_about: "من نحن", nav_gallery: "معرض الصور",
    nav_reviews: "التقييمات", nav_contacts: "تواصل معنا",
    top_call: "اتصل بنا",

    hero_cuisine: "مطبخ أوزبكي · آسيا الوسطى",
    hero_title: "مذاق أوزبكستان الأصيل في قلب المدينة المنورة",
    hero_text: "كباب على الفحم، وأرز (بلاو) عطري من القِدر، وخبز طازج من التنور. مطبخ آسيا الوسطى المضياف — لأهل المدينة وزوّارها.",
    hero_cta_menu: "شاهد القائمة",
    hero_cta_delivery: "اطلب توصيل",
    hero_cta_call: "اتصل بنا",
    ratingcard_title: "تقييم جوجل",
    ratingcard_suffix: "٤٩٥ تقييم",

    usp_cuisine_t: "مطبخ أوزبكي",
    usp_cuisine_d: "كباب، بلاو، لغمان، شوربة",
    usp_delivery_t: "توصيل",
    usp_delivery_d: "هنقرستيشن والاستلام",
    usp_hours_t: "كل يوم",
    usp_hours_d: "من 12:00 حتى 02:00",

    about_kicker: "من نحن",
    about_title: "قطعة من أوزبكستان في المدينة",
    about_p1: "«Kebab & Rice» مطبخ أوزبكي عائلي في حي العريض. نطهو على النار مباشرة: كباب طري، وبلاو من القِدر، وشوربة ولغمان، وسمبوسة، وخبز ساخن من التنور.",
    about_p2: "صالة دافئة، وكرم ضيافة، ونكهة تعيدك إلى الديار. يقول كثير من الضيوف إنهم أحسّوا بأجواء أوزبكستان هنا — في قلب المدينة المنورة.",
    about_stat1_l: "طبق في القائمة",
    about_stat2_l: "تقييم على جوجل",

    feat_kicker: "الأكثر طلباً",
    feat_title: "ما يطلبه ضيوفنا كثيراً",

    menu_kicker: "القائمة",
    menu_title: "أكثر من 90 طبقاً",
    menu_text: "مشويات، ستيك، شوربات، بلاو، فطائر، سلطات ومشروبات. الأسعار بالريال السعودي.",
    menu_full_btn: "افتح القائمة بالصور",
    mp_title: "قائمتنا",
    mp_sub: "كل الأطباق بالصور والأسعار · المدينة",
    mp_view_hint: "للطلب، امسح رمز QR الموجود على طاولتك",
    mp_back: "إلى الموقع",
    mp_note: "الأسعار بالريال. قد تختلف الصور قليلاً عن التقديم الفعلي.",

    gallery_kicker: "معرض الصور",
    gallery_title: "الأجواء والأطباق",

    rev_kicker: "التقييمات",
    rev_title: "ماذا يقول ضيوفنا",
    rev_text: "4.1 من 5 على جوجل · 495 تقييم",
    rev_google: "عرض على خرائط جوجل",

    contact_kicker: "تواصل معنا",
    contact_title: "كيف تجدنا",
    contact_addr_l: "العنوان",
    contact_addr_v: "طريق المطار، العريض، المدينة المنورة 42314، السعودية",
    contact_hours_l: "أوقات العمل",
    contact_hours_v: "يومياً، 12:00 – 02:00",
    contact_phone_l: "الهاتف",
    contact_delivery_l: "التوصيل",
    contact_delivery_btn: "اطلب عبر هنقرستيشن",
    contact_social_l: "تابعنا",
    contact_cta_directions: "الاتجاهات",
    contact_cta_whatsapp: "واتساب",

    map_open: "افتح في خرائط جوجل",

    foot_tagline: "مطبخ أوزبكي · المدينة المنورة",
    foot_rights: "جميع الحقوق محفوظة.",
  },
};

/* ---------- Помощники для меток вариантов/примечаний ---------- */
const P = {                                   // persons
  p1:  { ru: "1 персона",  uz: "1 kishi",   en: "1 person",  ar: "لشخص" },
  p34: { ru: "3–4 персоны", uz: "3–4 kishi", en: "3–4 people", ar: "٣–٤ أشخاص" },
  p8:  { ru: "8 персон",   uz: "8 kishi",   en: "8 people",  ar: "٨ أشخاص" },
  p56: { ru: "5–6 персон", uz: "5–6 kishi", en: "5–6 people", ar: "٥–٦ أشخاص" },
  p67: { ru: "6–7 персон", uz: "6–7 kishi", en: "6–7 people", ar: "٦–٧ أشخاص" },
};
const SPICY = { ru: "остро", uz: "achchiq", en: "spicy", ar: "حار" };
const V = {                                   // variant labels
  xl:   { ru: "XL", uz: "XL", en: "XL", ar: "XL" },
  s:    { ru: "S",  uz: "S",  en: "S",  ar: "S" },
  meat: { ru: "с мясом",  uz: "go'shtli", en: "meat",    ar: "لحم" },
  chick:{ ru: "с курицей", uz: "tovuqli",  en: "chicken", ar: "دجاج" },
  chtom:{ ru: "сыр и томат", uz: "pishloq-pomidor", en: "cheese & tomato", ar: "جبن وطماطم" },
  chch: { ru: "курица и сыр", uz: "tovuq-pishloq",   en: "chicken & cheese", ar: "دجاج وجبن" },
};

/* ---------- Меню: 9 разделов ---------- */
/* item: { en, ar, price, note?, spicy?, variants?[{label,price}] } */
const MENU = [
  {
    id: "kebabs", icon: "flame",
    name: { ru: "Кебабы", uz: "Kaboblar", en: "Kebabs", ar: "المشاوي" },
    items: [
      { en: "Awsal chicken",  ar: "أوصال دجاج",  price: "28" },
      { en: "Chicken kebab",  ar: "كباب دجاج",   price: "26", hit: true },
      { en: "Marvarid",       ar: "كباب مروريد", price: "37" },
      { en: "Awsal lamb",     ar: "أوصال لحم خروف", price: "38" },
      { en: "Awsal beef",     ar: "أوصال لحم عجل",  price: "35" },
      { en: "Beef roll",      ar: "رول لحم عجل",    price: "38" },
      { en: "Durbin",         ar: "دوربين",        price: "38" },
      { en: "Napoleon",       ar: "نابليون",       price: "38" },
      { en: "Kofta kebab",    ar: "كفتة كباب",     price: "30" },
      { en: "Adana kebab",    ar: "أضنة كباب",     price: "37", spicy: true },
      { en: "Pistachio kebab", ar: "كباب بالفستق", price: "37" },
      { en: "Eggplant kebab", ar: "كباب الباذنجان", price: "40" },
      { en: "Grill Mix",      ar: "مشاوي مشكلة",   price: "40",  note: P.p1 },
      { en: "Grill Mix",      ar: "مشاوي مشكلة",   price: "140", note: P.p34 },
      { en: "Mix Grill «Kebab&Rice»", ar: "مشاوي مشكلة «الأرز والكباب»", price: "270", note: P.p8, hit: true },
    ],
  },
  {
    id: "steaks", icon: "beef",
    name: { ru: "Стейки и гриль", uz: "Steyk va gril", en: "Steaks & BBQ", ar: "ستيك ومشويات" },
    items: [
      { en: "Al Fahm chicken", ar: "حبة دجاج عالفحم", variants: [ { label: V.xl, price: "41" }, { label: V.s, price: "22" } ] },
      { en: "Steak Pistachio", ar: "استيك بالفستق", price: "65" },
      { en: "Pirzola chicken", ar: "بيرزولا دجاج",  price: "39" },
      { en: "T-bone steak",    ar: "تيبون ستيك",    price: "69" },
      { en: "Cheese kofte",    ar: "كفتة بالجبنة",  price: "48" },
      { en: "Pirzola lamb",    ar: "بيرزولا غنم",   price: "59" },
      { en: "«Gentlemen» set", ar: "مجموعة «السادة»", price: "330" },
      { en: "Grilled medallions", ar: "ميداليون مشوي", price: "59" },
      { en: "«Uch panja» beef", ar: "لحم عجل «أوتش بنجا»", price: "45" },
    ],
  },
  {
    id: "salads", icon: "salad",
    name: { ru: "Салаты", uz: "Salatlar", en: "Salads", ar: "السلطات" },
    items: [
      { en: "«Gaurdak» salad", ar: "سلطة جورداك", price: "13" },
      { en: "«Bukhara» salad", ar: "سلطة بخارى",  price: "15" },
      { en: "«Shakarob» salad", ar: "سلطة شكروب", price: "8" },
      { en: "«Aubergine» salad", ar: "سلطة الباذنجان", price: "22" },
      { en: "Tomato & mozzarella salad", ar: "سلطة الطماطم والموزاريلا", price: "18" },
      { en: "Caesar with chicken", ar: "سلطة سيزر بالدجاج", price: "21" },
      { en: "Salad «Mushakkal»", ar: "سلطة مشكّلة", price: "28" },
      { en: "Laban salad", ar: "سلطة لبن", price: "6" },
      { en: "Salad dried fruits", ar: "سلطة الفواكه المجففة", price: "16" },
      { en: "Greek salad", ar: "سلطة يونانية", price: "15" },
      { en: "Baba ganoush", ar: "بابا غنوج", price: "12" },
      { en: "Hummus", ar: "حمص", price: "10" },
    ],
  },
  {
    id: "pide", icon: "croissant",
    name: { ru: "Пиде и выпечка", uz: "Pide va patir", en: "Pide & Baked", ar: "الفطائر والمعجنات" },
    items: [
      { en: "Mix pide", ar: "فطيرة مشكّلة", price: "22" },
      { en: "Pide with cheese & honey", ar: "فطيرة بالجبن والعسل", price: "22" },
      { en: "Pide zaatar", ar: "فطيرة زعتر", price: "20" },
      { en: "Pide with chicken", ar: "فطيرة بالدجاج", price: "20" },
      { en: "Samsa", ar: "سمبوسة", variants: [ { label: V.meat, price: "12" }, { label: V.chick, price: "10" } ] },
      { en: "Manti", ar: "مانتي", price: "18" },
      { en: "Cheburek", ar: "تشيبوريك", variants: [ { label: V.meat, price: "14" }, { label: V.chtom, price: "12" }, { label: V.chch, price: "12" } ] },
    ],
  },
  {
    id: "soups", icon: "soup",
    name: { ru: "Супы", uz: "Sho'rvalar", en: "Soups", ar: "الشوربات" },
    items: [
      { en: "Kuksi (cold soup)", ar: "كوكسي (شوربة باردة)", price: "27" },
      { en: "Mercimek (Turkish)", ar: "شوربة عدس تركية", price: "16" },
      { en: "«Shurva» soup", ar: "شوربة السلطان", price: "24" },
      { en: "Chicken soup", ar: "شوربة الدجاج", price: "18" },
      { en: "Mastava", ar: "شوربة الأرز والخضار", price: "18" },
      { en: "Lagman", ar: "لغمان", price: "28" },
    ],
  },
  {
    id: "mains", icon: "utensils",
    name: { ru: "Основные блюда", uz: "Asosiy taomlar", en: "Main Dishes", ar: "الأطباق الرئيسية" },
    items: [
      { en: "Set «Kebab & Rice»", ar: "مشكّل الأرز والكباب لشخص", price: "46" },
      { en: "Plov Tashkandi", ar: "بلاو طشقندي", price: "32" },
      { en: "Plov Bukhari", ar: "بلاو بخاري", price: "65" },
      { en: "Chicken «Tabaka»", ar: "دجاج طباقة", price: "38", hit: true },
      { en: "Fried Lagman", ar: "لغمان مقلي", price: "38", hit: true },
      { en: "Kazan-kebab", ar: "طبق اللحم بالقِدر", price: "60" },
    ],
  },
  {
    id: "platters", icon: "utensils-crossed",
    name: { ru: "Сеты на компанию", uz: "Katta to'plamlar", en: "Sharing Platters", ar: "أطباق المجموعات" },
    items: [
      { en: "Set Registan", ar: "مجموعة ريجستان", price: "350", note: P.p67 },
      { en: "Kazan kabab", ar: "كباب بالقِدر", price: "260", note: P.p56 },
      { en: "Set Registan", ar: "مجموعة ريجستان", price: "200", note: { ru: "4 персоны", uz: "4 kishi", en: "4 people", ar: "٤ أشخاص" } },
      { en: "Plov «Chaykhana»", ar: "بلاو شايخانه", price: "300", note: P.p56 },
      { en: "Plov «Tashkent»", ar: "بلاو طشقند", price: "300", note: P.p56 },
    ],
  },
  {
    id: "tea", icon: "coffee",
    name: { ru: "Чай", uz: "Choy", en: "Tea", ar: "الشاي" },
    items: [
      { en: "Berry tea", ar: "براد شاي بالتوت", price: "14" },
      { en: "Ginger tea", ar: "براد شاي بالزنجبيل", price: "14" },
      { en: "Tashkent tea", ar: "براد شاي طاشكندي", price: "10" },
      { en: "Tropicano tea", ar: "براد شاي تروبيكانو", price: "14" },
      { en: "Karak tea", ar: "براد شاي كرك", price: "11" },
      { en: "Fruit tea", ar: "براد شاي الفواكه", price: "11" },
      { en: "Black tea", ar: "شاي أحمر", price: "5" },
      { en: "Green tea", ar: "شاي أخضر", price: "5" },
    ],
  },
  {
    id: "drinks", icon: "cup-soda",
    name: { ru: "Напитки", uz: "Ichimliklar", en: "Drinks", ar: "المشروبات" },
    items: [
      { en: "Mojito", ar: "موهيتو عادي", price: "8–17" },
      { en: "Mojito (strawberry)", ar: "موهيتو فراولة", price: "8–17" },
      { en: "Mojito tropic", ar: "موهيتو تروبيك", price: "8–17" },
      { en: "Tarhun", ar: "الطرخون", price: "8–17" },
      { en: "Ice tea (berry)", ar: "آيس تي بالتوت", price: "9–17" },
      { en: "Ice tea (citrus)", ar: "آيس تي بالحمضيات", price: "9–17" },
      { en: "Milkshake vanilla", ar: "ميلك شيك فانيليا", price: "10" },
      { en: "Milkshake chocolate", ar: "ميلك شيك شوكولاتة", price: "10" },
      { en: "Green apple fresh", ar: "عصير تفاح أخضر", price: "10" },
      { en: "Red apple fresh", ar: "عصير تفاح أحمر", price: "10" },
      { en: "Apple & carrot fresh", ar: "عصير تفاح وجزر", price: "10" },
      { en: "Orange fresh", ar: "عصير برتقال", price: "10" },
      { en: "Pomegranate fresh", ar: "عصير رمان", price: "20" },
      { en: "Mix fresh (orange-pomegranate)", ar: "عصير رمان وبرتقال", price: "12" },
      { en: "Natakhtari", ar: "ناتاختاري", price: "13" },
      { en: "Water", ar: "ماء", price: "1" },
      { en: "Mineral water", ar: "ماء معدني", price: "3" },
      { en: "Soft drink 0.33", ar: "مشروب غازي 0.33", price: "3" },
    ],
  },
];

/* ---------- Хиты меню (карточки с фото) ---------- */
const FEATURED = [
  { img: "assets/dishes/hero-grill.webp", price: "270",
    name: { ru: "Микс-гриль «Kebab&Rice»", uz: "Miks-gril «Kebab&Rice»", en: "Mix Grill «Kebab&Rice»", ar: "مشاوي مشكلة «الأرز والكباب»" },
    desc: { ru: "Большое ассорти на 8 персон", uz: "8 kishilik katta assorti", en: "A big platter for 8", ar: "طبق كبير لـ ٨ أشخاص" } },
  { img: "assets/dishes/plov-chayxana.webp", price: "300",
    name: { ru: "Плов «Чайхана»", uz: "Palov «Chayxana»", en: "Plov «Chaykhana»", ar: "بلاو شايخانه" },
    desc: { ru: "Настоящий узбекский плов в казане", uz: "Qozonda haqiqiy o'zbek palovi", en: "Real Uzbek plov from the cauldron", ar: "بلاو أوزبكي أصيل من القِدر" } },
  { img: "assets/dishes/set-kebab-rice.webp", price: "46",
    name: { ru: "Сет «Kebab & Rice»", uz: "Set «Kebab & Rice»", en: "Set «Kebab & Rice»", ar: "مشكّل الأرز والكباب" },
    desc: { ru: "Мангал, рис и гарниры на одного", uz: "Bir kishiga mangal, guruch va garnir", en: "Grill, rice & sides for one", ar: "مشويات وأرز ومقبلات لشخص" } },
  { img: "assets/dishes/chicken-tabaka.webp", price: "38",
    name: { ru: "Цыплёнок «Табака»", uz: "Tovuq «Tabaka»", en: "Chicken «Tabaka»", ar: "دجاج طباقة" },
    desc: { ru: "Хрустящий цыплёнок с картофелем", uz: "Kartoshka bilan qarsildoq tovuq", en: "Crispy flattened chicken with potatoes", ar: "دجاج مقرمش مع البطاطس" } },
  { img: "assets/dishes/chicken-kebab.webp", price: "26",
    name: { ru: "Кебаб куриный", uz: "Tovuq kabob", en: "Chicken kebab", ar: "كباب دجاج" },
    desc: { ru: "Сочные шпажки на мангале", uz: "Mangaldagi sersuv shishlar", en: "Juicy skewers off the grill", ar: "أسياخ طرية على الفحم" } },
  { img: "assets/dishes/fried-lagman.webp", price: "38",
    name: { ru: "Лагман жареный", uz: "Qovurma lag'mon", en: "Fried Lagman", ar: "لغمان مقلي" },
    desc: { ru: "Домашняя лапша с мясом и овощами", uz: "Go'sht va sabzavotli uy lag'moni", en: "Home noodles with meat & vegetables", ar: "معكرونة منزلية باللحم والخضار" } },
];

/* ---------- Галерея ---------- */
const GALLERY = [
  { src: "assets/spread.webp",               cap: { ru: "Узбекский стол", uz: "O'zbek dasturxoni", en: "Uzbek table", ar: "مائدة أوزبكية" } },
  { src: "assets/hall.webp",                 cap: { ru: "Зал и открытая кухня", uz: "Zal va ochiq oshxona", en: "Hall & open kitchen", ar: "الصالة والمطبخ المفتوح" } },
  { src: "assets/majlis.webp",               cap: { ru: "Зона с тапчаном", uz: "So'ri zonasi", en: "Traditional seating", ar: "جلسة تقليدية" } },
  { src: "assets/sauces.webp",               cap: { ru: "Соусы и закуски", uz: "Souslar va gazaklar", en: "Sauces & mezze", ar: "الصلصات والمقبلات" } },
  { src: "assets/facade.webp",               cap: { ru: "Кафе вечером", uz: "Kechqurun kafe", en: "The cafe at night", ar: "المقهى مساءً" } },
  { src: "assets/table.webp",                cap: { ru: "Стол на компанию", uz: "Kompaniya uchun dasturxon", en: "A table to share", ar: "مائدة للمشاركة" } },
];

/* ---------- Отзывы (реальные, Google) ---------- */
const REVIEWS = [
  { author: "Zulfiya Nadjimitdinova", stars: 5,
    text: {
      ru: "Очень хорошее место, еда вкусная и обслуживание тоже. Особенно кебаб, самса и лепёшки — очень нравятся.",
      uz: "Juda yaxshi joy, taomlar mazali, xizmat ham a'lo. Ayniqsa kabob, somsa va patir juda yoqadi.",
      en: "Very good place, delicious food and great service. I especially love the kebab, samsa and bread.",
      ar: "مكان جيد جداً، الطعام لذيذ والخدمة ممتازة. أحب الكباب والسمبوسة والخبز بشكل خاص.",
    } },
  { author: "Mubina Rustamzoda", stars: 5,
    text: {
      ru: "Еда настолько вкусная, что пришлось приехать несколько раз! Советую плов, маставу и лепёшки. Почувствовала атмосферу Узбекистана в Медине.",
      uz: "Taomlar shunchalik mazaliki, bir necha marta keldim! Palov, mastava va patirni tavsiya qilaman. Madinada O'zbekiston ruhini his qildim.",
      en: "The food is so delicious I came back several times! I recommend the plov, mastava and bread. I felt the atmosphere of Uzbekistan in Madinah.",
      ar: "الطعام لذيذ لدرجة أنني عدت عدة مرات! أنصح بالبلاو والماستافا والخبز. شعرت بأجواء أوزبكستان في المدينة.",
    } },
  { author: "super alaro", stars: 5,
    text: {
      ru: "Цены средние — не дешёвые, но и не дорогие, зато всё очень вкусно. Не съел ни одного невкусного блюда.",
      uz: "Narxlar o'rtacha — arzon emas, qimmat ham emas, lekin hammasi juda mazali. Bitta ham bemaza taom yemadim.",
      en: "Prices are fair — not cheap, but not expensive, and everything is very tasty. I haven't had a single bad dish.",
      ar: "الأسعار معقولة — ليست رخيصة ولا غالية، وكل شيء لذيذ جداً. لم أتذوق طبقاً سيئاً واحداً.",
    } },
  { author: "Chustiy Chustiy", stars: 5,
    text: {
      ru: "Вкусная еда и приятная атмосфера. Еда 5, сервис 5, атмосфера 5.",
      uz: "Mazali taom va yoqimli muhit. Taom 5, xizmat 5, muhit 5.",
      en: "Delicious food and a pleasant atmosphere. Food 5, service 5, atmosphere 5.",
      ar: "طعام لذيذ وأجواء لطيفة. الطعام ٥، الخدمة ٥، الأجواء ٥.",
    } },
];

/* ---------- Контакты (общие) ---------- */
const CONTACT = {
  phone1: "0539089099", phone1_intl: "+966539089099",
  phone2: "0534776477", phone2_intl: "+966534776477",   // указан на фасаде — предположительно WhatsApp
  instagram: "https://www.instagram.com/kebabandrice/",
  telegram: "https://t.me/kebabandrice",
  hungerstation: "https://hungerstation.com/sa-ar/restaurant/al-madinah-al-munawwarah/al-aridh/124780",
  maps: "https://maps.app.goo.gl/uT75H9p2qWKeUoEx7",
  mapsEmbed: "https://www.google.com/maps?q=Kebab%20%26%20Rice%20Airport%20Rd%20Al%20Aridh%20Madinah&output=embed",
  rating: "4.1", ratingCount: "495",
};
