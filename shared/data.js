/* Единые данные портфолио — их читают все три концепта.
   Правки контента делаются здесь, а не в разметке концептов. */
/* Язык страницы: <html lang="en"> → английская версия. Переводы — shared/data.en.js (window.AP_EN), он грузится раньше этого файла. */
window.AP_LANG = (document.documentElement.getAttribute('lang') || 'ru').slice(0, 2);
// перевод строк интерфейса компонентов: на русской странице возвращает строку как есть
window.APT = function (s) { return (window.AP_LANG !== 'ru' && window.AP_EN && window.AP_EN.ui[s]) || s; };

window.AP = (function () {
  var IMG = '/shared/img/';

  var CONTACTS = {
    name: 'Айнур Ряжапов',
    city: 'Медина',
    tg: 'ainur_MU_contact',
    tgUrl: 'https://t.me/ainur_MU_contact',
    channelUrl: 'https://t.me/+ynrNSC6KBGQyYWRi', // TODO подтвердить у Айнура, что это канал для футера
    training: 'Halal Code',
  };

  var STATS = [
    { value: 80, suffix: '+', label: 'учеников прошли обучение' },
    { value: 20, suffix: '+', label: 'сайтов, магазинов и систем' },
    { value: 290, suffix: 'K', label: 'аудитория блогера, для которого сделан магазин' },
  ];

  /* status: live — работает у клиента; demo — концепт/демо для клиента; redesign — редизайн действующего сайта */
  var WORKS = [
    {
      id: 'biosunna', flagship: true, kind: 'shop', status: 'live',
      title: 'BioSunna', client: 'Иса Барахоев · блогер, 290K',
      tag: 'Интернет-магазин',
      line: 'Свой магазин вместо зависимости от Wildberries и Ozon.',
      text: 'Блогер продавал продукцию только через маркетплейсы и отдавал им до трети выручки. Сделал свой магазин: каталог 15 товаров, корзина, оформление, заказы менеджеру в Telegram. У каждого товара своя видеосцена, а в hero банка живёт в 3D.',
      facts: ['15 товаров', 'заказ → Telegram менеджеру', 'видеосцены товаров', '3D-банка в hero'],
      url: 'https://biosunna.ru',
      colors: { bg: '#F6F0E2', fg: '#232F55', accent: '#A98D4B' },
      shots: { d: IMG + 'works/biosunna-d.webp', m: IMG + 'works/biosunna-m.webp' },
    },
    {
      id: 'sidq', kind: 'site', status: 'live',
      title: 'SIDQ', client: 'SIDQ Trading & Contracting · Эль-Хобар, Саудовская Аравия',
      tag: 'Корпоративный сайт · AR / EN',
      line: 'Компания представляет иностранных промышленных производителей в Саудовской Аравии.',
      text: 'Сайт для саудовской компании на арабском и английском, на уровне крупных холдингов региона. Кинокадры и видеопетли объектов, глобус с маршрутами от заводов партнёров из США, Австрии, Китая и России до Эль-Хобара, 15 систем пожарной безопасности. Клиент сам меняет список компаний-партнёров в своей админке.',
      facts: ['арабский и английский', 'админка партнёров', 'глобус маршрутов', 'свой домен sidqksa.com'],
      flagText: 'Заказ пришёл из Саудовской Аравии. Компания из Эль-Хобара представляет в Королевстве промышленных производителей из США, Австрии, Китая и России, и ей был нужен сайт на арабском и английском на уровне крупных холдингов региона. Сделал арабскую версию с вёрсткой справа налево и английскую, кинокадры объектов, глобус с маршрутами от заводов партнёров до Эль-Хобара, 15 систем пожарной безопасности и админку, где клиент сам добавляет компании-партнёров. Сайт работает на своём домене.',
      url: 'https://sidqksa.com',
      colors: { bg: '#0A0E14', fg: '#F1F3F4', accent: '#C8102E' },
      shots: { d: IMG + 'works/sidq-d.webp', m: IMG + 'works/sidq-m.webp' },
    },
    {
      id: 'formula', kind: 'site', status: 'live',
      title: 'Формула AS', client: 'Абубакар Сакаев · эксперт по личному бренду, 239K',
      tag: 'Лендинг эксперта',
      line: 'Продаёт лестницу продуктов от 50 000 до 500 000 ₽.',
      text: 'Тёмный премиальный одностраничник: три уровня сопровождения, закрытый клуб рекламы, 3D-карусель мероприятий. Заявки падают в Telegram-чат менеджера, подключены Метрика и UTM-ссылки под каждый источник.',
      facts: ['свой домен formula-as.com', 'заявки → Telegram', 'Метрика + UTM'],
      url: 'https://formula-as.com',
      colors: { bg: '#141416', fg: '#F2EEE6', accent: '#C9A45C' },
      shots: { d: IMG + 'works/formula-d.webp', m: IMG + 'works/formula-m.webp' },
    },
    {
      id: 'waremanage', kind: 'system', status: 'live',
      title: 'WareManage', client: 'ООО «Мусафир» · производство',
      tag: 'Система учёта',
      line: 'Смены, склад, заказы и деньги производства в одном окне.',
      text: 'Первый платный клиент. Вместо тетрадей и Excel: отметки прихода сотрудников, выпуск продукции, остатки, заказы с печатью накладной, финансы и задачи. Три роли с разными правами. Работает каждый день.',
      facts: ['3 роли доступа', '7 модулей', 'Supabase', 'работает в проде'],
      url: 'https://waremanage-site.vercel.app',
      colors: { bg: '#E0E0E0', fg: '#29211E', accent: '#2F7D6D' },
      shots: { d: IMG + 'works/waremanage-d.webp', m: IMG + 'works/waremanage-m.webp' },
    },
    {
      id: 'kebab', kind: 'cafe', status: 'demo',
      title: 'Kebab & Rice', client: 'Узбекское кафе · Медина',
      tag: 'Сайт кафе + QR-заказ',
      line: 'Меню на 4 языках и заказ со стола по QR прямо на кухню.',
      text: 'Сайт и цифровое меню на русском, узбекском, английском и арабском: 90 позиций с фото. Гость сканирует QR на столе, собирает заказ, кухня получает его в Telegram и двигает статус, гость видит его в реальном времени.',
      facts: ['RU / UZ / EN / AR', '90 блюд с фото', 'QR-заказ → кухня'],
      url: 'https://kebab-and-rice-site.vercel.app',
      colors: { bg: '#FAF7F2', fg: '#1C1917', accent: '#F2921D' },
      shots: { d: IMG + 'works/kebab-d.webp', m: IMG + 'works/kebab-m.webp' },
      tryIt: 'kebab',
    },
    {
      id: 'gst', kind: 'site', status: 'live',
      title: 'ГЛОБУС СТРОЙ ТРАНС', client: 'Грузоперевозки по России',
      tag: 'Корпоративный сайт',
      line: 'B2B-логистика: 8 лет, 5000+ перевозок, вся Россия.',
      text: 'Сайт для юрлиц в фирменных цветах: направления перевозок, как работаем, цифры компании, заявка грузовладельца и перевозчика. Тёмная и светлая темы.',
      facts: ['B2B', 'две темы', 'заявки грузовладельцев и перевозчиков'],
      url: 'https://freight-site-one.vercel.app',
      colors: { bg: '#0E0C0C', fg: '#F5F5F5', accent: '#F26419' },
      shots: { d: IMG + 'works/gst-d.webp', m: IMG + 'works/gst-m.webp' },
    },
    {
      id: 'aromaluxe', kind: 'miniapp', status: 'demo', phoneFirst: true,
      title: 'AromaLuxe', client: 'Поставщик парфюмерных масел',
      tag: 'Telegram мини-апп',
      line: 'Прайс на 904 позиции вместо Excel-файла в канале.',
      text: 'Поставщик выкладывал прайс xlsx-файлом. Сделал мини-апп прямо в Telegram: поиск понимает «шанель шанс», у каждого аромата варианты фабрик с ценой, флаконы и упаковка, заказ уходит менеджеру готовым сообщением.',
      facts: ['904 масла + 133 флакона', 'умный поиск', 'заказ менеджеру'],
      url: 'https://t.me/aromaluxe_catalog_bot/catalog',
      colors: { bg: '#E9E4DC', fg: '#23201D', accent: '#C0822E' },
      shots: { m: IMG + 'works/aromaluxe-m.webp' },
      tryIt: 'aromaluxe',
    },
  ];

  var KINDS = [
    { id: 'all', label: 'Все' },
    { id: 'shop', label: 'Магазины' },
    { id: 'site', label: 'Сайты' },
    { id: 'system', label: 'Системы' },
    { id: 'cafe', label: 'Кафе Медины' },
    { id: 'miniapp', label: 'Мини-аппы' },
  ];

  var STATUS_LABEL = { live: 'Работает', demo: 'Демо для клиента', redesign: 'Редизайн' };

  /* Боты: сценарии лежат в shared/bots.js, здесь описание для подписи */
  var BOTS = [
    {
      id: 'funnel', title: 'Бот-воронка', handle: '@ainur_medina_bot', url: 'https://t.me/ainur_medina_bot?start=brand',
      what: 'Выдаёт лид-магнит по кодовому слову из поста, проверяет, что человек дочитал, и ведёт в канал.',
      who: 'Блогерам и экспертам, которые раздают гайды за реакции.',
      avatar: 'А', color: '#2F9E6E',
    },
    {
      id: 'aromaluxe', title: 'Каталог в Telegram', handle: '@aromaluxe_catalog_bot', url: 'https://t.me/aromaluxe_catalog_bot/catalog',
      what: 'Бот встречает покупателя и открывает мини-апп: 904 масла, поиск, фильтры по фабрикам, заказ менеджеру.',
      who: 'Поставщикам и магазинам, у которых прайс живёт в Excel.',
      avatar: 'AL', color: '#C0822E', miniapp: '/shared/demos/aromaluxe/', // со слэшем: на Vercel cleanUrls уводит index.html на адрес без слэша и ломает относительные пути
    },
    {
      id: 'kebab', title: 'Заказ со стола', handle: 'QR → кухня', url: 'https://kebab-and-rice-site.vercel.app/menu.html',
      what: 'Гость сканирует QR и заказывает с телефона. Кухня получает заказ в Telegram и одной кнопкой двигает статус у гостя.',
      who: 'Кафе и ресторанам: меньше ошибок официанта, быстрее оборот столов.',
      avatar: 'K', color: '#F2921D', guest: '/shared/demos/kebab/menu.html?t=7&s=demo',
    },
    {
      id: 'producer', title: 'Нейро-продюсер', handle: '@ainur_producer_bot', url: 'https://t.me/ainur_producer_bot',
      what: 'ИИ-ассистент по халяль-маркетингу: отвечает на базе 113 разборов, помнит контекст, закрытый доступ по приглашению.',
      who: 'Экспертам, которые хотят продавать свои знания 24/7.',
      avatar: 'НП', color: '#5B6CFF',
    },
  ];

  var TRAINING = {
    name: 'Halal Code',
    students: 80,
    streams: [
      { name: 'Поток 0.1', note: 'три дня, 66 участников' },
      { name: 'Поток 0.2', note: 'две недели, 21 участник' },
      { name: 'Наставничество', note: '1-на-1 до первого проданного сайта' },
    ],
    promise: 'Учу делать сайты с нейросетями с нуля и продавать их бизнесу. Без кода, по-честному, с халяль-рамкой в продажах.',
    url: 'https://halal-code.vercel.app',
  };

  /* Первые деньги учеников — скрины кладутся в shared/img/wins/ (пока пусто: ждём от Айнура) */
  var WINS = [];

  var STUDENT_SITES = [
    // поток 0.2 (сентябрь 2026) — идут первыми
    { stream: '0.2', id: 'cooldonuts', title: 'Cool Donuts', tag: 'Пончиковая · Бурайда, Саудовская Аравия', text: 'Пончики, выпечка и кофе: семь филиалов, два работают круглосуточно. Сайт на арабском.', url: 'https://cool-donuts.vercel.app/' },
    { stream: '0.2', id: 'cords', title: 'Cords', tag: 'Кофейня · Бурайда, Саудовская Аравия', text: 'Первый «облачный кофе» в городе, спешелти от 5 риалов. Сайт на арабском.', url: 'https://cords-cafe.vercel.app/' },
    { stream: '0.2', id: 'najd', title: 'NAJD', tag: 'Халяль-кафе · саудовская кухня', text: 'Саудовская кухня, спешелти-кофе и гостеприимство маджлиса.', url: 'https://saudi-cafe-sigma.vercel.app/' },
    { stream: '0.2', id: 'sad', title: 'Ресторан «Сад»', tag: 'Ресторан · Махачкала', text: 'Завтраки, хоспер и мангал, кавказская кухня, банкеты до 200 гостей.', url: 'https://restaurant-sad.vercel.app/' },
    { stream: '0.2', id: 'prokoffevna', title: 'Прокофевна', tag: 'Кофейня · Волгоград', text: 'Кофе, баблти и десерты на Тракторном, шестой напиток бесплатно.', url: 'https://prokoffevna.netlify.app/' },
    { stream: '0.2', id: 'kraski', title: 'Краски вкуса', tag: 'Кафе · три концепта', text: 'Три концепта сайта для одного кафе: «Всплеск», «Секретный ингредиент» и «День у окна».', url: 'https://kraski-vkusa-mfx1-git-concepts-raul-0dbc.vercel.app/concepts/' },
    { stream: '0.2', id: 'youthcafe', title: '청년협동조합', tag: 'Кафе · Ёджу, Южная Корея', text: 'Кафе молодёжного кооператива у рынка Хадон. Сайт на нескольких языках, включая корейский и русский.', url: 'https://celebrated-platypus-d6116a.netlify.app/' },
    { stream: '0.2', id: 'mersin', title: 'Mersin Kebab & Tantuni', tag: 'Кебабная · Сеул', text: 'Турецкий тантуни и кебаб в районе Хэбанчон. Сайт на корейском и английском.', url: 'https://incomparable-douhua-b72687.netlify.app/' },
    { stream: '0.2', id: 'als', title: 'ALS Detailing', tag: 'Детейлинг · Волгоград', text: 'Полировка и керамика, химчистка салона, бронирование плёнкой.', url: 'https://candid-palmier-680244.netlify.app/' },
    { stream: '0.2', id: 'adamss', title: 'Adam’ss', tag: 'Детейлинг · Экажево', text: 'Детейлинг и антигравийная защита автомобиля.', url: 'https://adamss.vercel.app/' },
    { stream: '0.2', id: 'stargate', title: 'Stargate', tag: 'Ворота и шлагбаумы · Актобе', text: 'Продажа, монтаж и сервис автоматических ворот и рольставней, рассрочка 0-0-12.', url: 'https://stargate-aktobe.vercel.app/' },
    { stream: '0.2', id: 'victoria', title: 'Гостиница «Виктория»', tag: 'Гостиница · Уральск', text: 'Номера, кофейня, отзывы гостей и бронь через WhatsApp.', url: 'https://victoria-hotel-site.vercel.app/' },
    { stream: '0.2', id: 'bulgar', title: 'Булгар Евро Строй', tag: 'Ремонт квартир · Казань', text: 'Ремонт в новостройках под ключ: бесплатный замер, смета за 1–2 дня.', url: 'https://adorable-lokum-355dca.netlify.app/' },
    // поток 0.1 (август 2026)
    { stream: '0.1', id: 'potolki', title: 'Потолки на Севере', tag: 'Натяжные потолки · Мончегорск', text: 'Потолки, стены и свет по Мурманской области. Свой домен .ru.', url: 'https://www.potolki-na-severe.ru/', sold: true },
    { stream: '0.1', id: 'dilimah', title: 'DiliMah Premium Luxury', tag: 'Отель · Самарканд', text: 'Отель в центре Самарканда: номера, услуги, бронирование.', url: 'https://dilimah.vercel.app/' },
    { stream: '0.1', id: 'avtoden', title: 'АвтоДен', tag: 'Автосервис · Нижневартовск', text: 'Услуги, цены и запись на ремонт.', url: 'https://avtoden-nv-ar-1df6.vercel.app/' },
    { stream: '0.1', id: 'privattur', title: 'Приват Тур', tag: 'Турагентство · Нижневартовск', text: 'Туры, направления и заявка на подбор поездки.', url: 'https://privat-tur-nv-ar-1df6.vercel.app/' },
    { stream: '0.1', id: 'vosmoe', title: 'Восьмое утро', tag: 'Кофейня · Нижневартовск', text: 'Кофейня: меню, часы работы, как добраться.', url: 'https://fluffy-haupia-d737a1.netlify.app/' },
    { stream: '0.1', id: 'barber', title: 'Barber’s Shop', tag: 'Барбершоп · Павлодар', text: 'Стрижки, мастера и запись онлайн.', url: 'https://vebsajt20-spec.github.io/barber/' },
    { stream: '0.1', id: 'plow', title: 'Plow', tag: 'Кафе восточной кухни', text: 'Восточная кухня: меню, атмосфера, бронь стола.', url: 'https://plow-cafe-spb-demo.vazari77.chatgpt.site/' },
    { stream: '0.1', id: 'elmarjan', title: 'El Marjan Halal Market', tag: 'Халяль-маркет · учебный проект', text: 'Магазин халяльных продуктов: витрина, категории, контакты.', url: 'https://tangerine-buttercream-b16e7f.netlify.app/' },
    { stream: '0.1', id: 'parking', title: 'Управление автостоянкой', tag: 'Веб-приложение', text: 'Панель для парковки: места, оплаты, заявки, напоминания.', url: 'https://upravlenie-avtostoyankoy-yaroslavl.vazari77.chatgpt.site/' },
  ].map(function (s) {
    s.shots = { d: IMG + 'students/' + s.id + '-d.webp', m: IMG + 'students/' + s.id + '-m.webp' };
    s.thumb = IMG + 'students/' + s.id + '.webp';
    return s;
  });

  var REVIEWS = {
    clients: [
      // TODO: отзыв WareManage (ООО «Мусафир») — ждём скрин/текст от Айнура
      { placeholder: true, who: 'ООО «Мусафир»', what: 'WareManage · система учёта', text: 'Здесь будет отзыв владельца производства о системе учёта.' },
    ],
    // поток 0.2 первым: 8 Марат, 1 Али, 6 Bahaogli, 3 Rayyana, 2 Абд аль-Хамид, 4 Alfiya, 5 Bauyrzhan (отзыв Жанганым s2-7 убран по просьбе Айнура)
    students: [8, 1, 6, 3, 2, 4, 5].map(function (n) {
      return { img: IMG + 'reviews/s2-' + n + '.jpg', stream: 'Поток 0.2' };
    }).concat([10, 9, 1, 4, 5, 2, 6, 3, 11, 8, 7].map(function (n) {
      return { img: IMG + 'reviews/photo_' + n + '_2026-08-12_10-22-24.jpg', stream: 'Поток 0.1' };
    })),
  };

  var PROCESS = [
    { title: 'Созвон', text: '30 минут: расспрашиваю про бизнес и боль, а не про «какой сайт хотите».' },
    { title: 'Демо бесплатно', text: 'Показываю живой прототип до предоплаты. Понравится — работаем.' },
    { title: 'Разработка', text: 'Сайт, магазин, бот или система. Показываю прогресс по ходу, правки сразу.' },
    { title: 'Запуск и поддержка', text: 'Домен, заявки в Telegram, аналитика. Остаюсь на связи после сдачи.' },
  ];

  /* Квиз заявки */
  /* Квиз заявки. Варианты — из lead-format.js (сервер пропускает только их) */
  var O = window.APLead.OPTIONS;
  var QUIZ = [
    { id: 'need', title: 'Что нужно?', hint: 'Можно выбрать несколько', type: 'chips', multi: true, options: O.need },
    { id: 'niche', title: 'Расскажите о бизнесе', type: 'text', placeholder: 'Например: кофейня в Казани, продаю через Instagram, хочу принимать заказы онлайн' },
    { id: 'budget', title: 'Ориентир по бюджету', type: 'chips', options: O.budget },
    { id: 'when', title: 'Когда нужно?', type: 'chips', options: O.when },
    { id: 'contact', title: 'Куда вам ответить?', type: 'contact' },
  ];

  var AP = {
    CONTACTS: CONTACTS, STATS: STATS, WORKS: WORKS, KINDS: KINDS, STATUS_LABEL: STATUS_LABEL,
    BOTS: BOTS, TRAINING: TRAINING, WINS: WINS, STUDENT_SITES: STUDENT_SITES,
    REVIEWS: REVIEWS, PROCESS: PROCESS, QUIZ: QUIZ,
  };
  if (window.AP_LANG !== 'ru' && window.AP_EN) window.AP_EN.apply(AP, IMG);
  return AP;
})();
