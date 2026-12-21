/* ==========================================================================
   Kebab & Rice — страница меню (menu.html)
   Использует data.js: LANGS, I18N, MENU, CONTACT
   ========================================================================== */
(function () {
  "use strict";

  var LIST_CATS = ["tea", "drinks"];      // разделы без фото по каждой позиции
  var state = { lang: localStorage.getItem("kr_lang") || "ru" };
  if (LANGS.indexOf(state.lang) === -1) state.lang = "ru";

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var cur = function (l) { return l === "ar" ? "ريال" : "SAR"; };
  var t = function (k) { return (I18N[state.lang] && I18N[state.lang][k]) || I18N.ru[k] || k; };
  var loc = function (o) { return (o && (o[state.lang] || o.ru || o.en)) || ""; };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var price = function (p) { return p + " " + cur(state.lang); };

  // Кнопки «＋» показываем всегда: гость собирает список блюд и видит сумму.
  // Отправка заказа на кухню включается только по подписанному QR стола — это решает order.js.
  var ORDER_ON = true;

  // Хиты — позиции с флагом hit:true (заказываемые). В будущем это ляжет на колонку featured в БД → админ-панель.
  var HITS = [];
  MENU.forEach(function (c) { c.items.forEach(function (it, i) { if (it.hit) HITS.push({ catId: c.id, i: i, it: it }); }); });

  /* ---------- Language ---------- */
  function buildLangSwitch() {
    var box = $("#langSwitch");
    box.innerHTML = LANGS.map(function (l) {
      return '<button type="button" data-lang="' + l + '">' + I18N[l].langName + "</button>";
    }).join("");
    box.addEventListener("click", function (e) {
      var b = e.target.closest("button[data-lang]");
      if (!b) return;
      var lang = b.getAttribute("data-lang");
      if (LANGS.indexOf(lang) === -1) return;
      state.lang = lang; localStorage.setItem("kr_lang", lang);
      applyLang();
    });
  }

  function applyLang() {
    var html = document.documentElement;
    html.setAttribute("lang", state.lang);
    html.setAttribute("dir", I18N[state.lang].dir || "ltr");
    document.title = t("mp_title") + " — Kebab & Rice";
    var md = $('meta[name="description"]'); if (md) md.setAttribute("content", t("mp_sub"));
    document.querySelectorAll("[data-i18n]").forEach(function (el) { el.textContent = t(el.getAttribute("data-i18n")); });
    document.querySelectorAll("#langSwitch button").forEach(function (b) {
      b.classList.toggle("active", b.getAttribute("data-lang") === state.lang);
    });
    renderNav();
    renderSections();
  }

  /* ---------- Category nav ---------- */
  function renderNav() {
    var hitsChip = HITS.length
      ? '<button type="button" class="menu-tab" data-goto="hits"><span class="t-ic">' + KR_ICON("star") + '</span>' + esc(t("feat_kicker")) + "</button>"
      : "";
    $("#catNav").innerHTML = hitsChip + MENU.map(function (c) {
      return '<button type="button" class="menu-tab" data-goto="' + c.id + '"><span class="t-ic">' +
        KR_ICON(c.icon) + "</span>" + esc(loc(c.name)) + "</button>";
    }).join("");
    onFade();
  }

  /* ---------- Sections ---------- */
  function tagsHTML(it) {
    var h = "";
    if (it.spicy) h += '<span class="tag tag-spicy">' + esc(loc(SPICY)) + "</span>";
    if (it.note) h += '<span class="tag tag-note">' + esc(loc(it.note)) + "</span>";
    return h ? '<div class="dish-tags">' + h + "</div>" : "";
  }
  function priceBlock(it, cls, catId, i) {
    if (it.variants) {
      return '<div class="dish-vars">' + it.variants.map(function (v, j) {
        if (!ORDER_ON) return '<span class="dish-var">' + esc(loc(v.label)) + "<b>" + v.price + "</b></span>";
        var key = catId + "-" + i + "-v" + j;
        var nm = (state.lang === "ar" ? it.ar : it.en) + " · " + loc(v.label);
        return '<span class="dish-var" data-item-key="' + key +
          '" data-item-name="' + esc(nm) + '" data-item-price="' + v.price + '">' +
          esc(loc(v.label)) + "<b>" + v.price + "</b>" +
          '<button class="add-btn" data-add aria-label="Добавить">＋</button></span>';
      }).join("") + "</div>";
    }
    if (!ORDER_ON) return '<div class="' + cls + '">' + price(it.price) + "</div>";
    var key = catId + "-" + i;
    var nm = state.lang === "ar" ? it.ar : it.en;
    return '<div class="' + cls + '" data-item-key="' + key +
      '" data-item-name="' + esc(nm) + '" data-item-price="' + it.price + '">' +
      price(it.price) +
      '<button class="add-btn" data-add aria-label="Добавить">＋</button></div>';
  }

  function dishCard(catId, i, it) {
    var primary = state.lang === "ar" ? it.ar : it.en;
    var sub = state.lang === "ar" ? it.en : it.ar;
    var img = "assets/dishes/menu/" + catId + "-" + i + ".jpg";
    return (
      '<article class="dish">' +
        '<div class="dish-img"><img loading="lazy" src="' + img + '" alt="' + esc(primary) + '"></div>' +
        '<div class="dish-body">' +
          '<div class="dish-name">' + esc(primary) + "</div>" +
          (sub ? '<div class="dish-sub">' + esc(sub) + "</div>" : "") +
          tagsHTML(it) +
          '<div class="dish-spacer"></div>' +
          priceBlock(it, "dish-price", catId, i) +
        "</div>" +
      "</article>"
    );
  }

  function listRow(catId, i, it) {
    var primary = state.lang === "ar" ? it.ar : it.en;
    var sub = state.lang === "ar" ? it.en : it.ar;
    var right = it.variants
      ? it.variants.map(function (v) { return esc(loc(v.label)) + " " + price(v.price); }).join(" · ")
      : price(it.price);
    // фикс-цена (не диапазон «8–17», без вариантов) → можно добавить в заказ
    var orderable = ORDER_ON && !it.variants && Number.isFinite(Number(it.price));
    var attrs = orderable
      ? ' data-item-key="' + catId + "-" + i + '" data-item-name="' + esc(primary) + '" data-item-price="' + it.price + '"'
      : "";
    var addBtn = orderable ? '<button class="add-btn" data-add aria-label="Добавить">＋</button>' : "";
    return (
      '<div class="li"' + attrs + '><span class="li-name">' + esc(primary) +
      (sub ? '<span class="li-sub">' + esc(sub) + "</span>" : "") +
      '</span><span class="li-right"><span class="li-price">' + right + "</span>" + addBtn + "</span></div>"
    );
  }

  function renderSections() {
    var hitsSection = "";
    if (HITS.length) {
      var hHead = '<h2 class="mp-cat-title"><span class="t-ic">' + KR_ICON("star") + '</span>' + esc(t("feat_kicker")) +
        '<span class="cnt">' + HITS.length + "</span></h2>";
      var hGrid = '<div class="mp-grid">' + HITS.map(function (h) { return dishCard(h.catId, h.i, h.it); }).join("") + "</div>";
      hitsSection = '<section class="mp-cat" id="cat-hits" data-cat="hits">' + hHead + hGrid + "</section>";
    }
    $("#mpMain").innerHTML = hitsSection + MENU.map(function (c) {
      var head = '<h2 class="mp-cat-title"><span class="t-ic">' + KR_ICON(c.icon) + "</span>" +
        esc(loc(c.name)) + '<span class="cnt">' + c.items.length + "</span></h2>";
      var body;
      if (LIST_CATS.indexOf(c.id) !== -1) {
        var banner = '<div class="mp-banner"><img loading="lazy" src="assets/dishes/menu/' + c.id +
          '-banner.jpg" alt="' + esc(loc(c.name)) + '"></div>';
        body = banner + '<div class="mp-list">' + c.items.map(function (it, i) { return listRow(c.id, i, it); }).join("") + "</div>";
      } else {
        body = '<div class="mp-grid">' + c.items.map(function (it, i) { return dishCard(c.id, i, it); }).join("") + "</div>";
      }
      return '<section class="mp-cat" id="cat-' + c.id + '" data-cat="' + c.id + '">' + head + body + "</section>";
    }).join("");
    updateSpy();
  }

  /* ---------- Nav interactions ---------- */
  var NAV_OFFSET = 64;                    // высота липкой навигации
  var spyLock = false, spyTimer = null, ticking = false;

  function bindNav() {
    $("#catNav").addEventListener("click", function (e) {
      var b = e.target.closest("button[data-goto]");
      if (b) gotoCat(b.getAttribute("data-goto"));
    });
  }

  function gotoCat(id) {
    var sec = document.getElementById("cat-" + id);
    if (!sec) return;
    spyLock = true;                       // не даём scroll-spy дёргать во время перехода
    setActiveChip(id);
    var y = sec.getBoundingClientRect().top + window.scrollY - NAV_OFFSET;
    window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
    clearTimeout(spyTimer);
    spyTimer = setTimeout(function () { spyLock = false; updateSpy(); }, 750);
  }

  // Центрируем активный чип ТОЛЬКО по горизонтали внутри ленты (страницу не трогаем)
  function centerChip(chip) {
    var nav = $("#catNav");
    var navR = nav.getBoundingClientRect(), chR = chip.getBoundingClientRect();
    if (chR.left < navR.left + 6 || chR.right > navR.right - 6) {
      nav.scrollTo({ left: nav.scrollLeft + (chR.left - navR.left) - (nav.clientWidth - chip.offsetWidth) / 2, behavior: "smooth" });
    }
  }
  function setActiveChip(catId) {
    document.querySelectorAll("#catNav .menu-tab").forEach(function (ch) {
      var on = ch.getAttribute("data-goto") === catId;
      if (on !== ch.classList.contains("active")) ch.classList.toggle("active", on);
      if (on) centerChip(ch);
    });
  }

  // Какой раздел сейчас «активен»: последний, чья верхушка ушла под навигацию;
  // у самого низа страницы — всегда последний раздел.
  function currentCat() {
    var secs = document.querySelectorAll(".mp-cat");
    if (!secs.length) return null;
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4)
      return secs[secs.length - 1].getAttribute("data-cat");
    var cur = secs[0].getAttribute("data-cat");
    secs.forEach(function (s) { if (s.getBoundingClientRect().top <= NAV_OFFSET + 8) cur = s.getAttribute("data-cat"); });
    return cur;
  }
  function updateSpy() {
    if (spyLock) return;
    var c = currentCat();
    if (c) setActiveChip(c);
  }
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () { ticking = false; updateSpy(); });
  }

  /* ---------- Drag-scroll for nav (mouse + touch) ---------- */
  function enableDragScroll(el) {
    var down = false, sx = 0, sl = 0, moved = false;
    el.addEventListener("pointerdown", function (e) { down = true; moved = false; sx = e.clientX; sl = el.scrollLeft; el.style.cursor = "grabbing"; });
    window.addEventListener("pointermove", function (e) { if (!down) return; var dx = e.clientX - sx; if (Math.abs(dx) > 5) moved = true; if (moved) el.scrollLeft = sl - dx; });
    function end() { if (!down) return; down = false; el.style.cursor = "grab"; setTimeout(function () { moved = false; }, 0); }
    window.addEventListener("pointerup", end);
    window.addEventListener("pointercancel", end);
    el.addEventListener("click", function (e) { if (moved) { e.preventDefault(); e.stopPropagation(); } }, true);
    el.style.cursor = "grab";
  }

  /* ---------- Затухание чипов на концах ленты (сторона зависит от скролла) ---------- */
  var fadeTick = false;
  function updateFade() {
    var nav = $("#catNav");
    if (!nav || !nav.children.length) return;
    var r = nav.getBoundingClientRect(), l = Infinity, rr = -Infinity;
    for (var i = 0; i < nav.children.length; i++) {
      var c = nav.children[i].getBoundingClientRect();
      if (c.left < l) l = c.left;
      if (c.right > rr) rr = c.right;
    }
    nav.style.setProperty("--fade-l", l < r.left - 2 ? "28px" : "0px");   // слева — только если что-то уехало за левый край
    nav.style.setProperty("--fade-r", rr > r.right + 2 ? "28px" : "0px");
  }
  function onFade() { if (fadeTick) return; fadeTick = true; requestAnimationFrame(function () { fadeTick = false; updateFade(); }); }

  /* ---------- Init ---------- */
  document.addEventListener("DOMContentLoaded", function () {
    buildLangSwitch();
    bindNav();
    applyLang();
    if (!ORDER_ON) { var vn = document.querySelector(".mp-view-note"); if (vn) vn.hidden = false; } // подсказка: заказ только по QR стола
    enableDragScroll($("#catNav"));
    window.addEventListener("scroll", onScroll, { passive: true });
    $("#catNav").addEventListener("scroll", onFade, { passive: true });
    window.addEventListener("resize", onFade, { passive: true });
    window.addEventListener("load", updateFade);
  });
})();
