/* ==========================================================================
   Kebab & Rice — логика главной: i18n + RTL, рендер хитов/галереи/отзывов,
   лайтбокс галереи, мобильное меню.
   Полное меню — на отдельной странице menu.html.
   ========================================================================== */
(function () {
  "use strict";

  var state = { lang: localStorage.getItem("kr_lang") || "ru" };
  if (LANGS.indexOf(state.lang) === -1) state.lang = "ru";

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var cur = function (l) { return l === "ar" ? "ريال" : "SAR"; };
  var t = function (k) { return (I18N[state.lang] && I18N[state.lang][k]) || I18N.ru[k] || k; };
  var loc = function (obj) { return (obj && (obj[state.lang] || obj.ru || obj.en)) || ""; };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };

  /* ---------------- Language ---------------- */
  function buildLangSwitch() {
    var box = $("#langSwitch");
    box.innerHTML = LANGS.map(function (l) {
      return '<button type="button" data-lang="' + l + '">' + I18N[l].langName + "</button>";
    }).join("");
    box.addEventListener("click", function (e) {
      var b = e.target.closest("button[data-lang]");
      if (b) setLang(b.getAttribute("data-lang"));
    });
  }

  function setLang(lang) {
    if (LANGS.indexOf(lang) === -1) return;
    state.lang = lang;
    localStorage.setItem("kr_lang", lang);
    applyLang();
  }

  function applyLang() {
    var html = document.documentElement;
    html.setAttribute("lang", state.lang);
    html.setAttribute("dir", I18N[state.lang].dir || "ltr");

    document.title = t("doc_title");
    var md = $('meta[name="description"]'); if (md) md.setAttribute("content", t("doc_desc"));

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      el.textContent = t(el.getAttribute("data-i18n"));
    });
    document.querySelectorAll("#langSwitch button").forEach(function (b) {
      b.classList.toggle("active", b.getAttribute("data-lang") === state.lang);
    });

    renderFeatured();
    renderGallery();
    renderReviews();
  }

  /* ---------------- Featured ---------------- */
  function renderFeatured() {
    $("#featGrid").innerHTML = FEATURED.map(function (f) {
      return (
        '<article class="feat-card">' +
          '<div class="fc-img"><img loading="lazy" src="' + f.img + '" alt="' + esc(loc(f.name)) + '"></div>' +
          '<div class="fc-body">' +
            '<div class="fc-name">' + esc(loc(f.name)) + "</div>" +
            '<div class="fc-desc">' + esc(loc(f.desc)) + "</div>" +
            '<span class="fc-price">' + f.price + " " + cur(state.lang) + "</span>" +
          "</div>" +
        "</article>"
      );
    }).join("");
  }

  /* ---------------- Gallery ---------------- */
  function renderGallery() {
    $("#galleryGrid").innerHTML = GALLERY.map(function (g, i) {
      return '<figure class="gal-item" data-gal="' + i + '">' +
        '<img loading="lazy" src="' + g.src + '" alt="' + esc(loc(g.cap)) + '">' +
        "<figcaption>" + esc(loc(g.cap)) + "</figcaption></figure>";
    }).join("");
  }

  /* ---------------- Reviews ---------------- */
  function renderReviews() {
    $("#reviewsGrid").innerHTML = REVIEWS.map(function (r) {
      var initial = r.author.trim().charAt(0).toUpperCase();
      return (
        '<article class="rev-card">' +
          '<div class="rev-stars" aria-label="' + r.stars + '/5">' + "★★★★★" + "</div>" +
          '<p class="rev-text">' + esc(loc(r.text)) + "</p>" +
          '<div class="rev-author"><span class="rev-ava">' + esc(initial) + "</span>" +
            '<span><span class="rev-name">' + esc(r.author) + "</span><br>" +
            '<span class="rev-src">Google</span></span></div>' +
        "</article>"
      );
    }).join("");
  }

  /* ---------------- Lightbox (галерея) ---------------- */
  var lb = { list: [], i: 0 };
  function openLightbox(list, i) {
    lb.list = list; lb.i = i;
    $("#lightbox").classList.add("open");
    $("#lightbox").setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    showLightbox();
  }
  function showLightbox() {
    var it = lb.list[lb.i];
    $("#lbImg").src = it.src;
    $("#lbImg").alt = it.cap || "";
    $("#lbCap").textContent = it.cap || "";
  }
  function moveLightbox(step) { lb.i = (lb.i + step + lb.list.length) % lb.list.length; showLightbox(); }
  function closeLightbox() {
    $("#lightbox").classList.remove("open");
    $("#lightbox").setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }
  function bindLightbox() {
    $("#lbClose").addEventListener("click", closeLightbox);
    $("#lbPrev").addEventListener("click", function () { moveLightbox(-1); });
    $("#lbNext").addEventListener("click", function () { moveLightbox(1); });
    $("#lightbox").addEventListener("click", function (e) { if (e.target === $("#lightbox")) closeLightbox(); });
    document.addEventListener("keydown", function (e) {
      if (!$("#lightbox").classList.contains("open")) return;
      if (e.key === "Escape") closeLightbox();
      else if (e.key === "ArrowRight") moveLightbox(state.lang === "ar" ? -1 : 1);
      else if (e.key === "ArrowLeft") moveLightbox(state.lang === "ar" ? 1 : -1);
    });
    $("#galleryGrid").addEventListener("click", function (e) {
      var f = e.target.closest("[data-gal]");
      if (!f) return;
      var list = GALLERY.map(function (g) { return { src: g.src, cap: loc(g.cap) }; });
      openLightbox(list, parseInt(f.getAttribute("data-gal"), 10));
    });
  }

  /* ---------------- Mobile nav ---------------- */
  function bindNav() {
    var toggle = $("#navToggle"), nav = $("#mainNav");
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) { nav.classList.remove("open"); toggle.setAttribute("aria-expanded", "false"); }
    });
  }

  /* ---------------- Gallery carousel ---------------- */
  function enableDragScroll(el) {                 // перетаскивание мышью (тач — нативный свайп)
    var down = false, sx = 0, sl = 0, moved = false;
    el.addEventListener("pointerdown", function (e) {
      if (e.pointerType === "touch") return;
      down = true; moved = false; sx = e.clientX; sl = el.scrollLeft; el.classList.add("dragging");
    });
    window.addEventListener("pointermove", function (e) {
      if (!down) return;
      var dx = e.clientX - sx;
      if (Math.abs(dx) > 5) moved = true;
      if (moved) el.scrollLeft = sl - dx;
    });
    function end() { if (!down) return; down = false; el.classList.remove("dragging"); setTimeout(function () { moved = false; }, 0); }
    window.addEventListener("pointerup", end);
    window.addEventListener("pointercancel", end);
    el.addEventListener("click", function (e) { if (moved) { e.preventDefault(); e.stopPropagation(); } }, true);
  }
  function animateScroll(el, to, dur) {
    to = Math.max(0, Math.min(to, el.scrollWidth - el.clientWidth));
    el.style.scrollBehavior = "auto";
    var from = el.scrollLeft, d = to - from, t0 = null;
    if (!d) return;
    function ease(t) { return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; }
    function frame(ts) {
      if (t0 === null) t0 = ts;
      var p = Math.min(1, (ts - t0) / dur);
      el.scrollLeft = from + d * ease(p);
      if (p < 1) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }
  function bindGalleryCarousel() {
    var grid = $("#galleryGrid");
    enableDragScroll(grid);
    function step(dir) {
      var rtl = document.documentElement.dir === "rtl";
      var item = grid.querySelector(".gal-item");
      var pitch = item ? item.getBoundingClientRect().width + 16 : grid.clientWidth * 0.85;
      var pages = Math.max(1, Math.round(grid.clientWidth * 0.85 / pitch));
      animateScroll(grid, grid.scrollLeft + pitch * pages * dir * (rtl ? -1 : 1), 380);
    }
    var p = $("#galPrev"), n = $("#galNext");
    if (p) p.addEventListener("click", function () { step(-1); });
    if (n) n.addEventListener("click", function () { step(1); });
  }

  /* ---------------- Init ---------------- */
  document.addEventListener("DOMContentLoaded", function () {
    $("#year").textContent = new Date().getFullYear();
    buildLangSwitch();
    bindLightbox();
    bindGalleryCarousel();
    bindNav();
    applyLang();
  });
})();
