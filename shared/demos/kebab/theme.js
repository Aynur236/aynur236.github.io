/* ==========================================================================
   Kebab & Rice — тема (светлая/тёмная). Общий скрипт для index.html и menu.html.
   Грузится в <head>, чтобы тема ставилась до отрисовки (без мигания).
   Анимация смены: круговой reveal (View Transitions API) + фолбэк-фейд.
   ========================================================================== */
(function () {
  "use strict";
  var KEY = "kr_theme";
  var root = document.documentElement;

  function systemDark() {
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  }
  var theme = localStorage.getItem(KEY) || (systemDark() ? "dark" : "light");

  function setMeta(t) {
    var m = document.querySelector('meta[name="theme-color"]');
    if (m) m.setAttribute("content", t === "dark" ? "#161210" : "#F2921D");
  }
  function apply(t) {
    theme = t;
    root.setAttribute("data-theme", t);
    setMeta(t);
    try { localStorage.setItem(KEY, t); } catch (e) {}
    updateButtons();
  }
  function updateButtons() {
    var label = theme === "dark" ? "Светлая тема" : "Тёмная тема";
    document.querySelectorAll("[data-theme-toggle]").forEach(function (b) {
      b.setAttribute("aria-pressed", theme === "dark" ? "true" : "false");
      b.setAttribute("aria-label", label);
      b.setAttribute("title", label);
    });
  }

  /* ставим тему сразу (до body) */
  root.setAttribute("data-theme", theme);
  setMeta(theme);

  function toggle(ev) {
    var next = theme === "dark" ? "light" : "dark";
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // центр анимации — центр нажатой кнопки
    var x = window.innerWidth - 44, y = 40;
    var btn = ev && ev.currentTarget;
    if (btn && btn.getBoundingClientRect) {
      var r = btn.getBoundingClientRect();
      x = r.left + r.width / 2; y = r.top + r.height / 2;
    }

    if (reduce) { apply(next); return; }

    if (document.startViewTransition) {
      var vt = document.startViewTransition(function () { apply(next); });
      vt.ready.then(function () {
        var end = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
        root.animate(
          { clipPath: ["circle(0px at " + x + "px " + y + "px)", "circle(" + end + "px at " + x + "px " + y + "px)"] },
          { duration: 540, easing: "cubic-bezier(.4,0,.2,1)", pseudoElement: "::view-transition-new(root)" }
        );
      }).catch(function () {});
    } else {
      root.classList.add("theme-anim");
      apply(next);
      window.setTimeout(function () { root.classList.remove("theme-anim"); }, 520);
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    updateButtons();
    document.querySelectorAll("[data-theme-toggle]").forEach(function (b) {
      b.addEventListener("click", toggle);
    });
  });

  /* если пользователь не выбирал тему вручную — следуем системной */
  if (!localStorage.getItem(KEY) && window.matchMedia) {
    var mq = window.matchMedia("(prefers-color-scheme: dark)");
    (mq.addEventListener ? mq.addEventListener.bind(mq, "change") : mq.addListener.bind(mq))(function (e) {
      if (!localStorage.getItem(KEY)) apply(e.matches ? "dark" : "light");
    });
  }
})();
