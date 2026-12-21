/* ==========================================================================
   Kebab & Rice — корзина заказа со стола + живой статус (Фаза 1–2)
   Ванильный JS, без зависимостей. Подключается к menu.html.
   Мультиязычный: RU / UZ / EN / AR (RTL). Язык берётся из <html lang> сайта
   (localStorage kr_lang) и обновляется на лету при переключении языка.

   Требует на странице:
     window.KR_ORDER = { fnUrl: "...", anonKey: "..." }
   и карточки блюд с атрибутами:
     data-item-key="kebabs-0" data-item-name="Awsal chicken" data-item-price="28"
     + кнопка внутри карточки:  <button data-add>＋</button>
   Номер стола берётся из URL:  menu.html?t=12
   ========================================================================== */
(function () {
  "use strict";

  var cfg = window.KR_ORDER || {};
  if (!cfg.fnUrl) {
    console.warn("[order] нет window.KR_ORDER.fnUrl — корзина отключена");
    return;
  }

  /* ---------- локализация ---------- */
  var T = {
    ru: {
      cart_view: "Смотреть заказ", your_order: "Ваш заказ", empty: "Корзина пуста",
      table: "Стол №", note_ph: "Комментарий к заказу (необязательно)", send: "Отправить заказ",
      pay_hint: "Оплата у официанта после подачи", sending: "Отправляем…",
      err_retry: "Ошибка, попробовать ещё раз", err_rate: "Слишком много заказов подряд. Подождите минуту.", done_title: "Заказ принят!",
      done_text: "Статус заказа виден внизу экрана. Оплата у официанта после подачи.",
      done_ok: "Готово", add: "Добавить", close: "Закрыть", hide: "Скрыть", table_word: "Стол",
      order_type: "Тип заказа", dine_in: "На столе", takeaway: "С собой",
      serve_dinein: "Официант принесёт заказ к столу. Оплата у официанта.",
      serve_takeaway: "Упакуем навынос. Оплата у официанта.",
      ready_dinein: "Официант уже несёт к столу",
      my_list: "Мой выбор", show_waiter: "Покажите список официанту — он примет заказ",
      st: {
        new:       { label: "Ожидание",  sub: "Ждём, пока кухня возьмёт заказ" },
        preparing: { label: "Готовится", sub: "Кухня готовит ваш заказ" },
        ready:     { label: "Готов!",    sub: "Заказ готов — можно забирать" },
        paid:      { label: "Оплачено",  sub: "Счёт закрыт. Спасибо!" },
        cancelled: { label: "Отменён",   sub: "Обратитесь к официанту" },
      },
    },
    uz: {
      cart_view: "Buyurtmani ko‘rish", your_order: "Buyurtmangiz", empty: "Savat bo‘sh",
      table: "Stol №", note_ph: "Buyurtmaga izoh (ixtiyoriy)", send: "Buyurtmani yuborish",
      pay_hint: "To‘lov ofitsiantga, taomdan so‘ng", sending: "Yuborilmoqda…",
      err_retry: "Xatolik, qayta urinib ko‘ring", err_rate: "Juda ko‘p buyurtma. Bir daqiqa kuting.", done_title: "Buyurtma qabul qilindi!",
      done_text: "Buyurtma holati pastda ko‘rinadi. To‘lov ofitsiantga, taomdan so‘ng.",
      done_ok: "Yopish", add: "Qo‘shish", close: "Yopish", hide: "Yashirish", table_word: "Stol",
      order_type: "Buyurtma turi", dine_in: "Stolda", takeaway: "Olib ketish",
      serve_dinein: "Ofitsiant buyurtmani stolga olib keladi. To‘lov ofitsiantga.",
      serve_takeaway: "Olib ketishga tayyorlaymiz. To‘lov ofitsiantga.",
      ready_dinein: "Ofitsiant stolga olib kelmoqda",
      my_list: "Mening tanlovim", show_waiter: "Ro‘yxatni ofitsiantga ko‘rsating — u buyurtmani qabul qiladi",
      st: {
        new:       { label: "Kutilmoqda",     sub: "Oshxona olishini kutmoqdamiz" },
        preparing: { label: "Tayyorlanmoqda", sub: "Oshxona buyurtmangizni tayyorlamoqda" },
        ready:     { label: "Tayyor!",        sub: "Buyurtma tayyor — olib ketishingiz mumkin" },
        paid:      { label: "To‘langan",      sub: "Hisob yopildi. Rahmat!" },
        cancelled: { label: "Bekor qilindi",  sub: "Ofitsiantga murojaat qiling" },
      },
    },
    en: {
      cart_view: "View order", your_order: "Your order", empty: "Cart is empty",
      table: "Table no.", note_ph: "Order note (optional)", send: "Send order",
      pay_hint: "Pay the waiter after serving", sending: "Sending…",
      err_retry: "Error, try again", err_rate: "Too many orders. Please wait a minute.", done_title: "Order accepted!",
      done_text: "Your order status is shown at the bottom. Pay the waiter after serving.",
      done_ok: "Done", add: "Add", close: "Close", hide: "Hide", table_word: "Table",
      order_type: "Order type", dine_in: "Dine-in", takeaway: "Takeaway",
      serve_dinein: "The waiter will bring your order to the table. Pay the waiter.",
      serve_takeaway: "We'll pack it to go. Pay the waiter.",
      ready_dinein: "The waiter is bringing it to your table",
      my_list: "My selection", show_waiter: "Show this list to the waiter — they will take your order",
      st: {
        new:       { label: "Waiting",  sub: "Waiting for the kitchen to start" },
        preparing: { label: "Cooking",  sub: "The kitchen is preparing your order" },
        ready:     { label: "Ready!",   sub: "Your order is ready — please collect" },
        paid:      { label: "Paid",     sub: "Bill closed. Thank you!" },
        cancelled: { label: "Cancelled",sub: "Please ask the waiter" },
      },
    },
    ar: {
      cart_view: "عرض الطلب", your_order: "طلبك", empty: "السلة فارغة",
      table: "رقم الطاولة", note_ph: "ملاحظة على الطلب (اختياري)", send: "إرسال الطلب",
      pay_hint: "الدفع للنادل بعد التقديم", sending: "جارٍ الإرسال…",
      err_retry: "خطأ، حاول مرة أخرى", err_rate: "طلبات كثيرة جدًا. انتظر دقيقة من فضلك.", done_title: "تم استلام الطلب!",
      done_text: "حالة الطلب تظهر بالأسفل. الدفع للنادل بعد التقديم.",
      done_ok: "تم", add: "إضافة", close: "إغلاق", hide: "إخفاء", table_word: "طاولة",
      order_type: "نوع الطلب", dine_in: "في المكان", takeaway: "سفري",
      serve_dinein: "سيحضر النادل طلبك إلى الطاولة. الدفع للنادل.",
      serve_takeaway: "سنجهّزه سفري. الدفع للنادل.",
      ready_dinein: "النادل في طريقه إلى طاولتك",
      my_list: "اختياري", show_waiter: "أظهر هذه القائمة للنادل — سيأخذ طلبك",
      st: {
        new:       { label: "بالانتظار",   sub: "بانتظار أن يبدأ المطبخ" },
        preparing: { label: "قيد التحضير", sub: "المطبخ يحضّر طلبك" },
        ready:     { label: "جاهز!",       sub: "طلبك جاهز — تفضل باستلامه" },
        paid:      { label: "مدفوع",       sub: "أُغلق الحساب. شكرًا!" },
        cancelled: { label: "أُلغي",       sub: "يرجى مراجعة النادل" },
      },
    },
  };
  function lang() {
    var l = (document.documentElement.getAttribute("lang") || "").toLowerCase();
    if (T[l]) return l;
    try { var s = localStorage.getItem("kr_lang"); if (T[s]) return s; } catch (e) {}
    return "ru";
  }
  function tr(key) { var L = T[lang()] || T.ru; return L[key] != null ? L[key] : T.ru[key]; }
  function stMeta(s) { var L = T[lang()] || T.ru; return (L.st && L.st[s]) || T.ru.st[s] || T.ru.st.new; }
  function cur() { return lang() === "ar" ? "ريال" : "SAR"; }
  function money(n) { return n + " " + cur(); }

  var params = new URLSearchParams(location.search);
  var table = (params.get("t") || params.get("table") || "").trim();
  var sig = (params.get("s") || "").trim(); // подпись стола из QR (защита от заказов с левого стола)
  /* Режимы корзины:
     ORDERING = true  — переход по подписанному QR стола: полноценный заказ с отправкой на кухню.
     ORDERING = false — обычное открытие меню: корзина работает как «блокнот» —
                        гость собирает список и видит сумму, чтобы назвать официанту. Ничего не отправляется. */
  var ORDERING = !!(table && sig);

  // cart: { key: {name, price, qty} }
  var cart = Object.create(null);
  // activeOrder: { id, table, status, ts } | null
  var activeOrder = null;
  var LS_KEY = "kr_active_order";
  var MAX_AGE = 6 * 3600 * 1000;

  function count() { var n = 0; for (var k in cart) n += cart[k].qty; return n; }
  function total() { var s = 0; for (var k in cart) s += cart[k].price * cart[k].qty; return Math.round(s * 100) / 100; }

  function add(key, name, price) {
    if (completed) mountSheet();
    if (!cart[key]) cart[key] = { name: name, price: price, qty: 0 };
    cart[key].qty++;
    render();
  }
  function setQty(key, qty) {
    if (!cart[key]) return;
    cart[key].qty = qty;
    if (cart[key].qty <= 0) delete cart[key];
    render();
  }

  /* ---------- элементы ---------- */
  var bar = document.createElement("button");
  bar.className = "kr-cart-bar";
  bar.type = "button";
  bar.hidden = true;

  var pill = document.createElement("div");
  pill.className = "kr-status-pill";
  pill.hidden = true;

  var modal = document.createElement("div");
  modal.className = "kr-cart-modal";
  modal.hidden = true;
  modal.innerHTML = '<div class="kr-cart-sheet" role="dialog" aria-modal="true"></div>';
  var sheet = modal.querySelector(".kr-cart-sheet");
  var completed = false;
  var orderType = "dine_in"; // "dine_in" | "takeaway"

  function sheetTpl() {
    var head =
      '<div class="kr-cart-head"><h3>' + tr(ORDERING ? "your_order" : "my_list") + '</h3>' +
      '<button class="kr-x" data-close aria-label="' + tr("close") + '">✕</button></div>' +
      '<div class="kr-cart-lines"></div>';
    // «Блокнот»: только список, сумма и подсказка — без стола, комментария и отправки на кухню
    if (!ORDERING) {
      return head +
        '<p class="kr-hint"></p>' +
        '<button class="kr-send" data-close>' + tr("done_ok") + "</button>";
    }
    return (
      head +
      '<div class="kr-type" role="group" aria-label="' + tr("order_type") + '">' +
        '<button type="button" class="kr-type-btn" data-type="dine_in">' + tr("dine_in") + '</button>' +
        '<button type="button" class="kr-type-btn" data-type="takeaway">' + tr("takeaway") + '</button>' +
      '</div>' +
      '<label class="kr-cart-table">' + tr("table") +
      '<input type="text" inputmode="numeric" class="kr-table-inp" maxlength="16"></label>' +
      '<textarea class="kr-note" rows="2" maxlength="300" placeholder="' + tr("note_ph") + '"></textarea>' +
      '<button class="kr-send" data-send></button>' +
      '<p class="kr-hint"></p>'
    );
  }
  function mountSheet() {
    sheet.innerHTML = sheetTpl();
    var inp = sheet.querySelector(".kr-table-inp");
    if (inp && table) { inp.value = table; inp.readOnly = true; }
    var tb = sheet.querySelector('.kr-type-btn[data-type="' + orderType + '"]');
    if (tb) tb.classList.add("active");
    updateHint();
    completed = false;
  }
  function updateHint() {
    var h = sheet.querySelector(".kr-hint");
    if (!h) return;
    if (!ORDERING) { h.textContent = tr("show_waiter"); return; }
    h.textContent = tr(orderType === "takeaway" ? "serve_takeaway" : "serve_dinein");
  }
  function showDone() {
    sheet.innerHTML =
      '<div class="kr-done">' +
      '<div class="kr-done-ico">✓</div>' +
      "<h3>" + tr("done_title") + "</h3>" +
      "<p>" + tr("done_text") + "</p>" +
      '<button class="kr-send" data-close>' + tr("done_ok") + "</button>" +
      "</div>";
    completed = true;
  }

  document.addEventListener("DOMContentLoaded", function () {
    document.body.appendChild(bar);
    document.body.appendChild(pill);
    document.body.appendChild(modal);
    mountSheet();
    activeOrder = ORDERING ? loadActive() : null; // в режиме «блокнот» статусов заказа нет
    if (activeOrder) startPolling();
    render();
    // перевод на лету при смене языка сайтом
    new MutationObserver(rerenderLang).observe(document.documentElement, {
      attributes: true, attributeFilter: ["lang", "dir"],
    });

    // iOS Safari: динамическая нижняя панель браузера уводит fixed-элементы вниз при скролле.
    // Держим бар корзины и плашку статуса в ВИДИМОЙ области через Visual Viewport API.
    var vv = window.visualViewport;
    if (vv) {
      var pin = function () {
        var offset = window.innerHeight - vv.height - vv.offsetTop;
        document.documentElement.style.setProperty("--kr-vv-bottom", (offset > 0 ? offset : 0) + "px");
      };
      vv.addEventListener("resize", pin);
      vv.addEventListener("scroll", pin);
      window.addEventListener("scroll", pin, { passive: true });
      pin();
    }
  });

  /* ---------- клики ---------- */
  document.addEventListener("click", function (e) {
    var addBtn = e.target.closest("[data-add]");
    if (addBtn) {
      var card = addBtn.closest("[data-item-key]");
      if (!card) return;
      add(card.getAttribute("data-item-key"), card.getAttribute("data-item-name") || "?",
          Number(card.getAttribute("data-item-price")) || 0);
      pulse(addBtn);
      return;
    }
    if (e.target.closest("[data-status-dismiss]")) return clearActive();
    var typeBtn = e.target.closest(".kr-type-btn");
    if (typeBtn) {
      orderType = typeBtn.getAttribute("data-type");
      sheet.querySelectorAll(".kr-type-btn").forEach(function (b) { b.classList.toggle("active", b === typeBtn); });
      updateHint();
      return;
    }
    if (e.target.closest(".kr-cart-bar")) return openModal();
    if (e.target.closest("[data-close]") || e.target === modal) return closeModal();
    if (e.target.closest("[data-send]")) return submit();
    var inc = e.target.closest("[data-inc]");
    var dec = e.target.closest("[data-dec]");
    if (inc) return setQty(inc.getAttribute("data-inc"), cart[inc.getAttribute("data-inc")].qty + 1);
    if (dec) return setQty(dec.getAttribute("data-dec"), cart[dec.getAttribute("data-dec")].qty - 1);
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !modal.hidden) closeModal();
  });

  function openModal() {
    if (count() === 0) return;
    render();
    modal.hidden = false;
    document.body.style.overflow = "hidden";
  }
  function closeModal() {
    modal.hidden = true;
    document.body.style.overflow = "";
  }

  /* ---------- нижняя зона: корзина ИЛИ статус ---------- */
  function renderBottom() {
    var n = count();
    if (n > 0) {
      pill.hidden = true;
      bar.hidden = false;
      bar.setAttribute("aria-label", tr(ORDERING ? "cart_view" : "my_list"));
      bar.innerHTML =
        '<span class="kr-cart-count">' + n + "</span>" +
        "<span>" + tr(ORDERING ? "cart_view" : "my_list") + "</span>" +
        '<span class="kr-cart-sum">' + money(total()) + "</span>";
    } else {
      bar.hidden = true;
      if (activeOrder) { renderPill(); pill.hidden = false; }
      else pill.hidden = true;
    }
  }

  function renderPill() {
    if (!activeOrder) return;
    var meta = stMeta(activeOrder.status);
    // «Готов»: на столе — официант несёт; с собой — можно забирать
    var sub = (activeOrder.status === "ready" && !activeOrder.takeaway) ? tr("ready_dinein") : meta.sub;
    var iconName = { new: "clock", preparing: "cooking-pot", ready: "circle-check", paid: "credit-card", cancelled: "circle-x" }[activeOrder.status] || "clock";
    var emoji = window.KR_ICON ? KR_ICON(iconName) : ({ new: "🕐", preparing: "👨‍🍳", ready: "✅", paid: "💳", cancelled: "❌" }[activeOrder.status] || "🕐");
    pill.className = "kr-status-pill kr-st-" + (activeOrder.status || "new");
    pill.innerHTML =
      '<span class="kr-st-emoji">' + emoji + "</span>" +
      '<span class="kr-st-text"><b>' + meta.label + "</b><small>" +
      tr("table_word") + " " + esc(activeOrder.table) + " · " + sub + "</small></span>" +
      '<button class="kr-st-x" data-status-dismiss aria-label="' + tr("hide") + '">✕</button>';
  }

  /* ---------- рендер корзины ---------- */
  function render() {
    renderBottom();
    var lines = sheet.querySelector(".kr-cart-lines");
    if (!lines) return;
    var html = "";
    for (var k in cart) {
      var it = cart[k];
      html +=
        '<div class="kr-line">' +
        '<span class="kr-line-name">' + esc(it.name) + "</span>" +
        '<span class="kr-stepper">' +
        '<button data-dec="' + k + '" aria-label="−">−</button>' +
        "<b>" + it.qty + "</b>" +
        '<button data-inc="' + k + '" aria-label="+">+</button>' +
        "</span>" +
        '<span class="kr-line-sum">' + it.price * it.qty + "</span>" +
        "</div>";
    }
    lines.innerHTML = html || '<p class="kr-empty">' + tr("empty") + "</p>";
    var send = sheet.querySelector(".kr-send");
    // В режиме «блокнот» это кнопка закрытия: показывает итог, но ничего не отправляет.
    if (send) {
      send.textContent = (ORDERING ? tr("send") : tr("done_ok")) + " · " + money(total());
      send.disabled = count() === 0;
    }
  }

  /* ---------- отправка ---------- */
  var sending = false;
  function submit() {
    if (sending || count() === 0) return;
    var inp = sheet.querySelector(".kr-table-inp");
    var tval = (inp.value || "").trim();
    if (!tval) { inp.focus(); inp.classList.add("kr-invalid"); return; }
    inp.classList.remove("kr-invalid");

    var items = [];
    for (var k in cart) items.push({ key: k, qty: cart[k].qty });
    var note = sheet.querySelector(".kr-note").value.trim();

    sending = true;
    var send = sheet.querySelector(".kr-send");
    send.disabled = true;
    send.textContent = tr("sending");

    fetch(cfg.fnUrl, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        apikey: cfg.anonKey || "",
        authorization: "Bearer " + (cfg.anonKey || ""),
      },
      body: JSON.stringify({ table: tval, items: items, note: note, takeaway: orderType === "takeaway", sig: sig }),
    })
      .then(function (r) { return r.json().then(function (d) { return { ok: r.ok, d: d }; }); })
      .then(function (res) {
        sending = false;
        if (res.ok && res.d && res.d.ok) success(res.d, tval);
        else fail((res.d && res.d.error) || "unknown");
      })
      .catch(function () { sending = false; fail("network"); });
  }

  function success(d, tval) {
    cart = Object.create(null);
    activeOrder = { id: d.order_id, table: tval, status: d.status || "new", takeaway: orderType === "takeaway", ts: Date.now() };
    saveActive();
    startPolling();
    showDone();
    render();
  }
  function fail(code) {
    var send = sheet.querySelector(".kr-send");
    if (!send) return;
    send.disabled = false;
    send.textContent = code === "rate_limited" ? tr("err_rate") : tr("err_retry");
    console.warn("[order] отправка не удалась:", code);
  }

  /* ---------- перевод на лету ---------- */
  function rerenderLang() {
    renderBottom();
    if (completed) { showDone(); return; }
    if (sheet.querySelector(".kr-cart-lines")) {
      var noteEl = sheet.querySelector(".kr-note");
      var noteVal = noteEl ? noteEl.value : "";
      mountSheet();
      var n2 = sheet.querySelector(".kr-note");
      if (n2) n2.value = noteVal;
      render();
    }
  }

  /* ---------- статус заказа: хранение и опрос ---------- */
  function saveActive() { try { localStorage.setItem(LS_KEY, JSON.stringify(activeOrder)); } catch (e) {} }
  function loadActive() {
    try {
      var o = JSON.parse(localStorage.getItem(LS_KEY) || "null");
      if (o && o.id && o.ts && Date.now() - o.ts < MAX_AGE) return o;
    } catch (e) {}
    try { localStorage.removeItem(LS_KEY); } catch (e) {}
    return null;
  }
  function clearActive() {
    activeOrder = null;
    try { localStorage.removeItem(LS_KEY); } catch (e) {}
    stopPolling();
    renderBottom();
  }

  var pollTimer = null;
  function startPolling() { stopPolling(); pollStatus(); pollTimer = setInterval(pollStatus, 5000); }
  function stopPolling() { if (pollTimer) { clearInterval(pollTimer); pollTimer = null; } }
  function pollStatus() {
    if (!activeOrder) { stopPolling(); return; }
    fetch(cfg.fnUrl + "?id=" + encodeURIComponent(activeOrder.id), {
      headers: { apikey: cfg.anonKey || "", authorization: "Bearer " + (cfg.anonKey || "") },
    })
      .then(function (r) { return r.json(); })
      .then(function (d) {
        if (!activeOrder || !d) return;
        if (d.status === null) return clearActive();
        if (d.status && d.status !== activeOrder.status) {
          activeOrder.status = d.status;
          saveActive();
          renderBottom();
        }
        if (d.status === "ready" || d.status === "paid" || d.status === "cancelled") stopPolling();
      })
      .catch(function () {});
  }

  /* ---------- утилиты ---------- */
  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }
  function pulse(el) { el.classList.remove("kr-pulse"); void el.offsetWidth; el.classList.add("kr-pulse"); }
})();
