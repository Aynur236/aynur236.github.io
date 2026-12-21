/* Блок «Боты и мини-аппы»: вкладки + телефон со сценарием + подпись.
   AP.Bots.mount(el, { start: 'funnel' })
   Разметка: .bt > .bt-tabs > .bt-tab | .bt-body > .bt-stage + .bt-info — концепт стилизует сам.
   Тексты бота-воронки и AromaLuxe взяты дословно из кода настоящих ботов. */
(function () {
  var T = window.APT || function (s) { return s; };
  var TG = function () { return window.AP.TG; };
  var IMG = '/shared/img/';

  /* ---------- @ainur_medina_bot ---------- */
  var AFTER_READ =
    T('Ма Шаа Аллах, красавчик, что дочитал! 🔥\n\n') +
    T('Кстати, в моем канале ждут тебя еще <b>2 полезных файла</b>:\n\n') +
    T('📘 <b>«Гайд: как стать продюсером»</b> — это чек-лист из 7 шагов о том, как стать продюсером. В нем я собрал свои знания, которые получил на курсах общей стоимостью 170.000 рублей и просеял их через халяль-фильтр\n\n') +
    T('💰 <b>«Чистый ризк — мышление о деньгах»</b> — в нем расписаны 7 главных установок которые убирают тревогу за деньги и одновременно двигают тебя к действию — без манипуляций и «законов притяжения».\n\n') +
    T('Переходи, подписывайся, забирай и внедряй 👇');
  var MAGNETS = [
    { keys: ['бренд', 'brand', '6 правил', '6правил', 'правила'], file: T('6 правил личного бренда.pdf'), size: T('1,2 МБ · PDF'),
      welcome: T('Ассаламу Алейкум!\n\nДержи мой файл <b>«6 правил личного бренда»</b>, который я разработал лично — забирай и внедряй 🔥\n\nКак прочтешь, жми на кнопку ниже 👇') },
    { keys: ['шапка', 'shapka', '4 ошибки', 'профиль', 'profile', 'header'], file: T('4 ошибки в шапке профиля.pdf'), size: T('860 КБ · PDF'),
      welcome: T('Ассаламу Алейкум!\n\nДержи файл <b>«4 ошибки в шапке профиля»</b> — проверь себя и сразу исправь 🔥\n\nКак прочтешь, жми на кнопку ниже 👇') },
  ];
  function findMagnet(t) {
    t = t.toLowerCase().trim();
    for (var i = 0; i < MAGNETS.length; i++) if (MAGNETS[i].keys.some(function (k) { return t.indexOf(k) > -1; })) return MAGNETS[i];
    return null;
  }
  async function funnel(chat) {
    var channel = (window.AP.CONTACTS || {}).channelUrl || 'https://t.me/';
    chat.day(T('Сегодня'));
    await chat.wait(400);
    chat.bot({ text: T('Ассаламу Алейкум!\n\nЧтобы получить материал, напиши кодовое слово, которое я указал в посте.') });
    var tries = 0;
    for (;;) {
      var t = await chat.ask({ suggest: tries ? [T('шапка'), T('бренд')] : [T('бренд'), T('шапка'), T('привет')], placeholder: T('Кодовое слово из поста') });
      tries++;
      var m = findMagnet(t);
      if (!m) {
        await chat.typing(700);
        chat.bot({ text: T('Ассаламу Алейкум!\n\nЧтобы получить материал, напиши кодовое слово, которое я указал в посте.') });
        continue;
      }
      await chat.typing(900);
      var msg = chat.bot({ doc: { name: m.file, size: m.size }, html: m.welcome, buttons: [[{ text: T('Я прочёл ✅'), id: 'read', pulse: true }]] });
      await chat.button();
      msg.setButtons(null);
      await chat.typing(1100);
      chat.bot({ html: AFTER_READ, buttons: [[{ text: T('📲 Перейти в канал'), url: channel }]] });
    }
  }

  /* ---------- AromaLuxe ---------- */
  var AROMA_WELCOME = T('Здравствуйте! Это каталог AromaLuxe ⚜️\n\nВесь прайс в одном месте: 904 парфюмерные композиции фабрик Luzi, EPS, Seluz, MG и Iberchem, а ещё флаконы и подарочные коробки.\n\nНайдите аромат, соберите заказ, и он уйдёт менеджеру Рауфу в WhatsApp готовым списком.');
  function aromaluxe(bot) {
    return async function (chat) {
      var open = function () { chat.app(bot.miniapp, 'AromaLuxe'); };
      chat.menu(T('Каталог'), open);
      chat.day(T('Сегодня'));
      await chat.wait(500);
      chat.user('/start');
      await chat.typing(800);
      chat.bot({ photo: IMG + 'brand/aromaluxe-welcome.webp', text: AROMA_WELCOME, buttons: [[{ text: T('Открыть каталог'), id: 'open', pulse: true }]] });
      for (;;) {
        var r = await Promise.race([chat.button(), chat.ask({ placeholder: T('Сообщение'), suggest: [] })]);
        if (r && r.id === 'open') { open(); continue; }
        await chat.typing(500);
        chat.bot({ text: T('Каталог открывается кнопкой ниже.'), buttons: [[{ text: T('Открыть каталог'), id: 'open' }]] });
      }
    };
  }

  /* ---------- Нейро-продюсер (сценарий, ответы заготовлены) ---------- */
  var PRODUCER_QA = [
    { q: T('С чего начать продвижение без бюджета?'),
      a: T('Начни с одного канала, где твои люди уже есть, а не с пяти сразу.\n\n1. Опиши клиента одной фразой: кто он и что у него болит.\n2. Три поста в неделю: польза, кейс, личное.\n3. Каждый пост заканчивай одним понятным действием: «напиши слово в директ», «забери файл».\n\nЧерез месяц посмотри, какой тип постов приносил сообщения, и делай его вдвое чаще.') },
    { q: T('Как продавать без манипуляций?'),
      a: T('Честная продажа начинается с вопросов, а не с презентации. Задай четыре:\n\n• Какая самая большая проблема сейчас?\n• Как давно это длится?\n• Что уже пробовали?\n• Что изменится, если решить?\n\nДальше предлагаешь решение его же словами. Без ложного дефицита и «осталось два места», если мест тридцать. Доверие дороже одной оплаты.') },
    { q: T('Сколько брать за первый проект?'),
      a: T('Считай от пользы для клиента, а не от своих часов.\n\nЕсли сайт приносит кафе десять заказов в месяц по 1 500 ₽, это 15 000 ₽ в месяц. Цена в 30–40 тысяч окупится за квартал, и это легко объяснить.\n\nПервому клиенту можно дать скидку в обмен на отзыв и право показывать работу. Но не работай бесплатно: бесплатное не ценят.') },
  ];
  async function producer(chat) {
    chat.day(T('Сегодня'));
    await chat.wait(400);
    chat.user('/start');
    await chat.typing(700);
    chat.bot({ text: T('✅ Доступ активирован!') });
    await chat.typing(1200);
    chat.bot({ text: T('Ассаламу алейкум! Я нейро-продюсер Айнура. Отвечаю по халяль-маркетингу и продажам на основе 113 его разборов.\n\nСпроси о своём продукте, нише или запуске.') });
    var asked = [];
    for (;;) {
      var left = PRODUCER_QA.filter(function (x) { return asked.indexOf(x.q) < 0; }).map(function (x) { return x.q; });
      var t = await chat.ask({ suggest: left.length ? left : PRODUCER_QA.map(function (x) { return x.q; }), placeholder: T('Задайте вопрос') });
      var hit = PRODUCER_QA.filter(function (x) { return x.q === t; })[0];
      await chat.typing(hit ? 1800 : 1000);
      if (hit) { asked.push(hit.q); chat.bot({ text: hit.a }); }
      else chat.bot({ text: T('В этой демо-версии я отвечаю на три готовых вопроса выше. Настоящий бот отвечает на любой и помнит контекст разговора. Доступ — по приглашению.') });
    }
  }

  /* ---------- Kebab & Rice: гость слева, кухня справа ---------- */
  var ST = {
    new: { head: T('🆕 Новый заказ'), label: T('🕐 Ожидание') },
    preparing: { head: T('👨‍🍳 Готовится'), label: T('👨‍🍳 Готовится') },
    ready: { head: T('✅ Готов'), label: T('✅ Готов') },
    cancelled: { head: T('❌ Отменён'), label: T('❌ Отменён') },
  };
  function kitchenKb(st) {
    if (st === 'new') return [[{ text: T('👨‍🍳 В работу'), id: 'preparing', pulse: true }, { text: T('✅ Готов'), id: 'ready' }], [{ text: T('❌ Отмена'), id: 'cancelled' }]];
    if (st === 'preparing') return [[{ text: T('✅ Готов'), id: 'ready', pulse: true }], [{ text: T('❌ Отмена'), id: 'cancelled' }]];
    return null;
  }
  function kitchenText(o, st) {
    var esc = TG().esc;
    var total = o.items.reduce(function (s, i) { return s + i.qty * i.price; }, 0);
    return ST[st].head + '\n' +
      T('🍽 Стол: <b>') + esc(o.table) + '</b>' + (o.takeaway ? T('  ·  🥡 <b>С собой</b>') : '') + '  ·  <code>#' + o.short + '</code>\n\n' +
      o.items.map(function (i) { return '• ' + i.qty + '× ' + esc(i.name); }).join('\n') + '\n\n' +
      (o.note ? '📝 ' + esc(o.note) + '\n\n' : '') +
      T('💰 Итого: <b>') + total + ' SAR</b>\n' +
      T('Статус: <b>') + ST[st].label + '</b>';
  }
  function mountKebab(stage, bot) {
    // меню гостя берёт язык из localStorage (общий origin): открываем его на языке страницы
    try { localStorage.setItem('kr_lang', ['en', 'ar'].indexOf(window.AP_LANG) > -1 ? window.AP_LANG : 'ru'); } catch (e) {}
    stage.innerHTML =
      '<div class="kr-split">' +
      T('<div><p class="kr-label">Телефон гостя · стол 7</p><div class="kr-guest"><div class="kr-guest-screen"><iframe title="Меню Kebab &amp; Rice — заказ со стола" src="') + bot.guest + '"></iframe></div></div></div>' +
      T('<div><p class="kr-label">Telegram кухни</p><div class="kr-kitchen"></div></div>') +
      '</div>';
    var frame = stage.querySelector('iframe');
    var chat = TG().phone(stage.querySelector('.kr-kitchen'), { name: T('Kebab & Rice · Кухня'), sub: T('бот · 3 участника'), avatar: 'K', color: '#F2921D' });
    chat.day(T('Сегодня'));
    chat.bot({ text: T('Кухня на связи 👨‍🍳\n\nСоберите заказ в меню слева: добавьте блюда кнопкой ＋ и нажмите «Отправить заказ». Заказ придёт сюда.') });
    var orders = 0;
    function onMsg(e) {
      var d = e.data || {};
      if (d.src !== 'kr-demo' || d.type !== 'order' || e.source !== frame.contentWindow) return;
      var o = { table: d.table || '7', takeaway: d.takeaway, note: d.note, items: d.items || [], short: Math.random().toString(16).slice(2, 6) };
      var st = 'new';
      orders++;
      chat.typing(500).then(function () {
        var msg = chat.bot({ html: kitchenText(o, st), buttons: kitchenKb(st), onButton: function (r) {
          st = r.id;
          msg.setText(kitchenText(o, st));
          msg.setButtons(kitchenKb(st));
          frame.contentWindow.postMessage({ src: 'kr-kitchen', type: 'status', status: st }, '*');
        } });
      }).catch(function () {});
    }
    window.addEventListener('message', onMsg);
    return {
      destroy: function () { window.removeEventListener('message', onMsg); },
    };
  }

  /* ---------- виджет ---------- */
  function mount(root, opts) {
    opts = opts || {};
    var bots = window.AP.BOTS;
    root.innerHTML =
      '<div class="bt">' +
      T('<div class="bt-tabs" role="tablist" aria-label="Боты и мини-приложения"></div>') +
      '<div class="bt-body"><div class="bt-stage"></div>' +
      '<div class="bt-info"><p class="bt-handle"></p><h3 class="bt-title"></h3><p class="bt-what"></p><p class="bt-who"></p>' +
      T('<div class="bt-actions"><button type="button" class="bt-restart tg-reset">Начать сначала</button><a class="bt-open" target="_blank" rel="noopener">Открыть в Telegram ↗</a></div></div></div>') +
      '</div>';
    var tabs = root.querySelector('.bt-tabs'), stage = root.querySelector('.bt-stage');
    var q = function (s) { return root.querySelector(s); };
    var current = null, kebab = null;

    bots.forEach(function (b) {
      var t = document.createElement('button');
      t.type = 'button'; t.className = 'bt-tab'; t.setAttribute('role', 'tab'); t.dataset.id = b.id;
      t.innerHTML = '<span class="bt-tab-title">' + b.title + '</span><span class="bt-tab-handle">' + b.handle + '</span>';
      t.addEventListener('click', function () { show(b.id); });
      t.addEventListener('keydown', function (e) {
        var all = [].slice.call(tabs.querySelectorAll('.bt-tab')), k = all.indexOf(t), n = null;
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') n = all[(k + 1) % all.length];
        if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') n = all[(k - 1 + all.length) % all.length];
        if (n) { e.preventDefault(); show(n.dataset.id); n.focus(); }
      });
      tabs.append(t);
    });

    function show(id) {
      var b = bots.filter(function (x) { return x.id === id; })[0];
      if (!b) return;
      current = b;
      tabs.querySelectorAll('.bt-tab').forEach(function (t) { var on = t.dataset.id === id; t.setAttribute('aria-selected', on ? 'true' : 'false'); t.tabIndex = on ? 0 : -1; });
      // в горизонтальной ленте вкладок (телефон) выбранный чат встаёт по центру
      var sel = tabs.querySelector('.bt-tab[aria-selected="true"]');
      if (sel && tabs.scrollWidth > tabs.clientWidth + 2) {
        var tr = tabs.getBoundingClientRect(), er = sel.getBoundingClientRect();
        tabs.scrollTo({ left: tabs.scrollLeft + (er.left - tr.left) - (tabs.clientWidth - er.width) / 2, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
      }
      q('.bt-handle').textContent = b.handle;
      q('.bt-title').textContent = b.title;
      q('.bt-what').textContent = b.what;
      q('.bt-who').textContent = b.who;
      var a = q('.bt-open'); a.href = b.url;
      a.textContent = b.url.indexOf('t.me') > -1 ? T('Открыть в Telegram ↗') : T('Открыть настоящее меню ↗');
      if (kebab) { kebab.destroy(); kebab = null; }
      if (stage.__chat) { stage.__chat.reset(); stage.__chat = null; } // гасим сценарий прошлой вкладки
      stage.classList.toggle('is-split', id === 'kebab');
      if (id === 'kebab') { kebab = mountKebab(stage, b); return; }
      var chat = TG().phone(stage, { name: b.id === 'aromaluxe' ? 'AromaLuxe' : (b.id === 'funnel' ? T('Айнур | бот') : b.title), sub: T('бот'), avatar: b.avatar, color: b.color, avatarImg: b.id === 'aromaluxe' ? IMG + 'brand/aromaluxe-ava.webp' : null });
      var flow = id === 'funnel' ? funnel : id === 'aromaluxe' ? aromaluxe(b) : producer;
      TG().play(chat, flow);
      stage.__chat = chat; stage.__flow = flow;
    }
    q('.bt-restart').addEventListener('click', function () {
      if (current && current.id === 'kebab') { kebab.destroy(); kebab = mountKebab(stage, current); return; }
      show(current.id);
    });
    show(opts.start || bots[0].id);
    return { show: show };
  }

  window.AP = window.AP || {};
  window.AP.Bots = { mount: mount };
})();
