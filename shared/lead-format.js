/* Формат заявки — один на браузер (живое превью в квизе) и сервер (api/lead.js).
   Варианты ответов тоже здесь: сервер пропускает только их. */
(function (root) {
  var OPTIONS = {
    need: ['Сайт или лендинг', 'Интернет-магазин', 'Telegram-бот', 'Мини-апп в Telegram', 'Система учёта / CRM', 'Хочу научиться сам'],
    budget: ['до 30 000 ₽', '30–80 000 ₽', '80–150 000 ₽', '150 000 ₽ +', 'Пока не знаю'],
    when: ['Горит, вчера', 'В течение месяца', 'Не спешу, присматриваюсь'],
  };
  // английская страница: свои формулировки и бюджет в долларах; сервер принимает оба набора
  var OPTIONS_EN = {
    need: ['Website or landing page', 'Online store', 'Telegram bot', 'Telegram Mini App', 'Accounting system / CRM', 'I want to learn to build them'],
    budget: ['Under $500', '$500–1,000', '$1,000–2,000', '$2,000+', 'Not sure yet'],
    when: ['ASAP', 'Within a month', 'No rush, just exploring'],
  };
  // арабская страница: бюджет в риялах
  var OPTIONS_AR = {
    need: ['موقع أو صفحة هبوط', 'متجر إلكتروني', 'بوت Telegram', 'Telegram Mini App', 'نظام محاسبة / CRM', 'أريد أن أتعلم بناءها'],
    budget: ['أقل من 2,000 ريال', '2,000–4,000 ريال', '4,000–8,000 ريال', '8,000+ ريال', 'لم أحدد بعد'],
    when: ['في أقرب وقت', 'خلال شهر', 'لا أستعجل، أستكشف فقط'],
  };
  function allowed(field, v) { return OPTIONS[field].indexOf(v) > -1 || OPTIONS_EN[field].indexOf(v) > -1 || OPTIONS_AR[field].indexOf(v) > -1; }
  var LIMITS = { niche: 600, name: 80, contact: 80 };

  function esc(s) {
    return String(s == null ? '' : s).replace(/[<>&]/g, function (c) { return { '<': '&lt;', '>': '&gt;', '&': '&amp;' }[c]; });
  }

  /* d = { need:[], niche, budget, when, name, contact, source }
     empty — чем подставить незаполненное (в превью — серый плейсхолдер) */
  var LABELS = {
    ru: { head: 'Новая заявка с портфолио', need: 'Нужно', niche: 'Бизнес', budget: 'Бюджет', when: 'Срок', name: 'Имя', contact: 'Контакт',
      ph: { need: 'что нужно', niche: 'о бизнесе', budget: 'бюджет', when: 'срок', name: 'имя', contact: 'контакт' } },
    en: { head: 'New request from the portfolio', need: 'Needs', niche: 'Business', budget: 'Budget', when: 'Timing', name: 'Name', contact: 'Contact',
      ph: { need: 'what you need', niche: 'about the business', budget: 'budget', when: 'timing', name: 'name', contact: 'contact' } },
    ar: { head: 'طلب جديد من الموقع', need: 'المطلوب', niche: 'النشاط', budget: 'الميزانية', when: 'الموعد', name: 'الاسم', contact: 'التواصل',
      ph: { need: 'ما المطلوب', niche: 'عن النشاط', budget: 'الميزانية', when: 'الموعد', name: 'الاسم', contact: 'وسيلة التواصل' } },
  };
  /* d = { need:[], niche, budget, when, name, contact, source, lang }
     empty — чем подставить незаполненное (в превью — серый плейсхолдер).
     lang 'en' — подписи по-английски: превью на английской странице совпадает с тем, что придёт в Telegram */
  function format(d, empty) {
    d = d || {};
    var Lb = LABELS[LABELS[d.lang] ? d.lang : 'ru'];
    var E = function (v, k) { return v && String(v).length ? esc(v) : (empty ? empty(Lb.ph[k]) : '—'); };
    var need = d.need && d.need.length ? d.need.map(esc).join(', ') : (empty ? empty(Lb.ph.need) : '—');
    var learn = d.need && (d.need.indexOf('Хочу научиться сам') > -1 || d.need.indexOf('I want to learn to build them') > -1 || d.need.indexOf('أريد أن أتعلم بناءها') > -1);
    return (learn ? '🎓' : '🔥') + ' <b>' + Lb.head + '</b>' + (d.source ? ' · ' + esc(d.source) : '') + '\n\n' +
      '🧩 <b>' + Lb.need + ':</b> ' + need + '\n' +
      '🏪 <b>' + Lb.niche + ':</b> ' + E(d.niche, 'niche') + '\n' +
      '💰 <b>' + Lb.budget + ':</b> ' + E(d.budget, 'budget') + '\n' +
      '⏱ <b>' + Lb.when + ':</b> ' + E(d.when, 'when') + '\n\n' +
      '👤 <b>' + Lb.name + ':</b> ' + E(d.name, 'name') + '\n' +
      '✈️ <b>' + Lb.contact + ':</b> ' + E(d.contact, 'contact');
  }

  // Токен формы: страница считает сама, слепые POST-боты его не знают
  var SALT = 'ap-portfolio-lead';
  function tokHash(s) {
    var h = 0;
    for (var i = 0; i < s.length; i++) h = ((h << 5) - h + s.charCodeAt(i)) | 0;
    return (h >>> 0).toString(36);
  }
  function token() { var ts = Date.now(); return ts + '.' + tokHash(ts + SALT); }
  function validToken(t) {
    var p = String(t || '').split('.');
    var ts = parseInt(p[0], 10);
    if (!ts || !p[1]) return false;
    var age = Date.now() - ts;
    return age >= 0 && age < 2 * 60 * 60 * 1000 && p[1] === tokHash(ts + SALT);
  }

  var api = { LABELS: LABELS, OPTIONS: OPTIONS, OPTIONS_EN: OPTIONS_EN, OPTIONS_AR: OPTIONS_AR, allowed: allowed, LIMITS: LIMITS, format: format, esc: esc, token: token, validToken: validToken };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.APLead = api;
})(this);
