/* Витрина «ноутбук + телефон»: полностраничные снимки прокручиваются сами и синхронно,
   человек может взять скролл колесом или пальцем — тогда автопрокрутка уступает на 3 с.
   «Живьём» подменяет снимки на iframe настоящего сайта.
   AP.Showcase.mount(el, item, { live: true, speed: 60 }) → { setItem(item), destroy() } */
(function () {
  var T = window.APT || function (s) { return s; };
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  function h(tag, cls, html) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    return e;
  }
  function host(url) { try { return new URL(url).host.replace(/^www\./, ''); } catch (e) { return url; } }

  var ICON_LIVE = '<span class="sc-live-dot" aria-hidden="true"></span>';
  var ICON_OUT = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M6 3H3v10h10v-3M9 2h5v5M14 2 7 9"/></svg>';

  function mount(root, item, opts) {
    opts = opts || {};
    var speed = opts.speed || 70; // px экрана ноутбука в секунду
    root.classList.add('sc-host');

    var sc = h('div', 'sc');
    var laptop = h('div', 'sc-laptop');
    var lid = h('div', 'sc-lid');
    var screen = h('div', 'sc-screen');
    var bar = h('div', 'sc-bar', '<i></i><i></i><i></i><span class="sc-url"></span>');
    var vd = h('div', 'sc-view');
    vd.tabIndex = 0;
    screen.append(bar, vd); lid.append(screen); laptop.append(lid, h('div', 'sc-base'));
    var phone = h('div', 'sc-phone');
    var pscreen = h('div', 'sc-pscreen');
    var vm = h('div', 'sc-view');
    vm.tabIndex = 0;
    pscreen.append(vm); phone.append(pscreen);
    sc.append(laptop, phone);

    var tools = h('div', 'sc-tools');
    var bLive = h('button', 'sc-btn', ICON_LIVE + T('Живьём'));
    bLive.type = 'button'; bLive.setAttribute('aria-pressed', 'false');
    bLive.title = T('Открыть настоящий сайт внутри устройств');
    var aOpen = h('a', 'sc-btn', T('Открыть сайт') + ' ' + ICON_OUT);
    aOpen.target = '_blank'; aOpen.rel = 'noopener';
    var hint = h('span', 'sc-hint', T('Крутите колесом или пальцем внутри экранов'));
    tools.append(bLive, aOpen, hint);
    if (opts.live === false) bLive.hidden = true;

    root.innerHTML = '';
    root.append(sc, tools);

    var cur = null, p = 0, dir = 1, holdUntil = 0, dwellUntil = 0, visible = false, raf = 0, last = 0, live = false;

    function views() { return cur && cur.phoneFirst ? [vm] : [vd, vm]; }
    function maxOf(v) { return Math.max(0, v.scrollHeight - v.clientHeight); }
    function apply(except) {
      views().forEach(function (v) {
        if (v === except) return;
        v.__prog = true;
        v.scrollTop = p * maxOf(v);
      });
    }

    function setItem(it) {
      cur = it; p = 0; dir = 1; holdUntil = 0;
      setLive(false);
      sc.classList.toggle('is-phone-first', !!it.phoneFirst);
      laptop.hidden = !!it.phoneFirst;
      bar.querySelector('.sc-url').textContent = host(it.url);
      aOpen.href = it.url;
      aOpen.innerHTML = (it.url.indexOf('t.me') > -1 ? T('Открыть в Telegram') : T('Открыть сайт')) + ' ' + ICON_OUT;
      bLive.hidden = opts.live === false || !!it.phoneFirst;
      vd.innerHTML = it.shots && it.shots.d ? '<img alt="' + it.title + ' — ' + T('версия для компьютера') + '" decoding="async" src="' + it.shots.d + '">' : '';
      vm.innerHTML = it.shots && it.shots.m ? '<img alt="' + it.title + ' — ' + T('версия для телефона') + '" decoding="async" src="' + it.shots.m + '">' : '';
      vd.scrollTop = 0; vm.scrollTop = 0;
      dwellUntil = performance.now() + 1400;
    }

    function fitFrame(view, w) {
      var f = view.querySelector('iframe');
      if (!f) return;
      var s = view.clientWidth / w;
      f.style.width = w + 'px';
      f.style.height = (view.clientHeight / s) + 'px';
      f.style.transform = 'scale(' + s + ')';
    }
    function setLive(on) {
      live = on;
      bLive.setAttribute('aria-pressed', on ? 'true' : 'false');
      hint.textContent = on ? T('Это настоящий сайт. Кликайте и листайте') : T('Крутите колесом или пальцем внутри экранов');
      if (!cur) return;
      if (on) {
        vd.innerHTML = '<iframe title="' + cur.title + ' — ' + T('на компьютере') + '" src="' + cur.url + '"></iframe>';
        vm.innerHTML = '<iframe title="' + cur.title + ' — ' + T('на телефоне') + '" src="' + cur.url + '"></iframe>';
        fitFrame(vd, 1440); fitFrame(vm, 390);
      }
    }
    bLive.addEventListener('click', function () {
      if (live) setItem(cur); else setLive(true);
    });

    function onUserScroll(e) {
      var v = e.currentTarget;
      if (v.__prog) { v.__prog = false; return; }
      if (live) return;
      holdUntil = performance.now() + 3000;
      var m = maxOf(v);
      p = m ? v.scrollTop / m : 0;
      apply(v);
    }
    [vd, vm].forEach(function (v) {
      v.addEventListener('scroll', onUserScroll, { passive: true });
      v.addEventListener('pointerdown', function () { holdUntil = performance.now() + 3000; });
    });
    sc.addEventListener('pointerenter', function () { holdUntil = Infinity; });
    sc.addEventListener('pointerleave', function () { holdUntil = performance.now() + 900; });

    function tick(t) {
      raf = 0;
      if (!visible || live) return;
      var dt = Math.min(64, t - (last || t)); last = t;
      if (t > holdUntil && t > dwellUntil && !reduce) {
        var ref = cur && cur.phoneFirst ? vm : vd;
        var m = maxOf(ref);
        if (m > 0) {
          var sp = (cur && cur.phoneFirst ? speed * .8 : speed) * (dir > 0 ? 1 : 4); // вверх возвращаемся быстрее
          p += dir * sp * dt / 1000 / m;
          if (p >= 1) { p = 1; dir = -1; dwellUntil = t + 1600; }
          if (p <= 0) { p = 0; dir = 1; dwellUntil = t + 2200; }
          apply(null);
        }
      }
      raf = requestAnimationFrame(tick);
    }
    function start() { if (!raf && !reduce) { last = 0; raf = requestAnimationFrame(tick); } }

    var io = new IntersectionObserver(function (en) {
      visible = en[0].isIntersecting;
      if (visible) start();
    }, { threshold: .15 });
    io.observe(sc);
    document.addEventListener('visibilitychange', function () { if (!document.hidden && visible) start(); });
    window.addEventListener('resize', function () { if (live) { fitFrame(vd, 1440); fitFrame(vm, 390); } });

    setItem(item);
    return {
      setItem: setItem,
      el: sc,
      destroy: function () { io.disconnect(); cancelAnimationFrame(raf); root.innerHTML = ''; },
    };
  }

  window.AP = window.AP || {};
  window.AP.Showcase = { mount: mount };
})();
