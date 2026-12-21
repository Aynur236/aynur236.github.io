/* Telegram-телефон: оболочка чата + движок сценариев.
   AP.TG.phone(el, { name, sub, avatar, avatarImg, color }) → chat
   chat.bot({ text | html, photo, doc:{name,size}, buttons:[[{text,id|url|app}]] }) → msg
   chat.user(text) · chat.typing(ms) · chat.button() → Promise<id> · chat.ask({ suggest:[], placeholder, match })
   chat.app(src, title) — мини-апп выезжает внутри телефона · chat.reset() */
(function () {
  var T = window.APT || function (s) { return s; };
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var ICON_SEND = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3.4 20.4 21 12 3.4 3.6 3.4 10l12.6 2-12.6 2z"/></svg>';
  var ICON_DOC = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 4v11m0 0-4-4m4 4 4-4M5 20h14"/></svg>';

  function h(tag, cls, html) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    return e;
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function now() { var d = new Date(); return ('0' + d.getHours()).slice(-2) + ':' + ('0' + d.getMinutes()).slice(-2); }
  function wait(ms) { return new Promise(function (r) { setTimeout(r, reduce ? Math.min(ms, 120) : ms); }); }

  function phone(root, o) {
    o = o || {};
    var run = 0; // номер прогона: при reset старые промисы молча гаснут
    var el = h('div', 'tg');
    var screen = h('div', 'tg-screen');
    screen.innerHTML =
      '<div class="tg-status"><span>' + now() + '</span><span>●●●● 5G</span></div>' +
      '<div class="tg-head"><span class="tg-back" aria-hidden="true">‹</span><span class="tg-ava"></span>' +
      '<div class="tg-title"><div class="tg-name"></div><div class="tg-sub"></div></div></div>' +
      '<div class="tg-feed" role="log" aria-live="polite"></div>' +
      '<div class="tg-suggest" hidden></div>' +
      '<form class="tg-input"><button type="button" class="tg-menu" hidden></button><input type="text" placeholder="' + T('Сообщение') + '" aria-label="' + T('Сообщение боту') + '"><button class="tg-send" aria-label="' + T('Отправить') + '">' + ICON_SEND + '</button></form>' +
      '<div class="tg-app" aria-hidden="true"><div class="tg-app-bar"><button type="button" data-tg-close>' + T('Закрыть') + '</button><span class="tg-app-title"></span><span style="width:52px"></span></div></div>';
    el.append(screen);
    root.innerHTML = '';
    root.append(el);

    var q = function (s) { return screen.querySelector(s); };
    var feed = q('.tg-feed'), sub = q('.tg-sub'), sug = q('.tg-suggest'), form = q('.tg-input'), input = form.querySelector('input'), menu = q('.tg-menu'), appEl = q('.tg-app');
    var ava = q('.tg-ava');
    q('.tg-name').textContent = o.name || T('Бот');
    var baseSub = o.sub || T('бот');
    sub.textContent = baseSub;
    ava.textContent = o.avatarImg ? '' : (o.avatar || 'B');
    ava.style.background = o.avatarImg ? 'center/cover url(' + o.avatarImg + ')' : (o.color || '#5B6CFF');

    function scroll() { feed.scrollTo({ top: feed.scrollHeight, behavior: reduce ? 'auto' : 'smooth' }); }

    var pendingButton = null, pendingInput = null;

    function renderButtons(rows, msg, own) {
      var kb = h('div', 'tg-kb');
      rows.forEach(function (row) {
        var r = h('div', 'tg-kb-row');
        row.forEach(function (b) {
          var x;
          if (b.url) {
            x = h('a', null, esc(b.text) + ' ↗'); x.href = b.url; x.target = '_blank'; x.rel = 'noopener';
          } else {
            x = h('button', b.pulse ? 'is-pulse' : null, esc(b.text)); x.type = 'button';
            x.addEventListener('click', function () {
              if (own) { own({ id: b.id, msg: msg, btn: x }); return; }
              if (pendingButton) { var f = pendingButton; pendingButton = null; f({ id: b.id, msg: msg, btn: x }); }
            });
          }
          r.append(x);
        });
        kb.append(r);
      });
      return kb;
    }

    var chat = {
      el: el,
      bot: function (m) {
        var msg = h('div', 'tg-msg in');
        var b = h('div', 'tg-bubble');
        var html = '';
        if (m.photo) html += '<img class="tg-photo" alt="" src="' + m.photo + '">';
        if (m.doc) html += '<div class="tg-doc"><span class="tg-doc-ico">' + ICON_DOC + '</span><span><div class="tg-doc-name">' + esc(m.doc.name) + '</div><div class="tg-doc-size">' + esc(m.doc.size || 'PDF') + '</div></span></div>';
        html += m.html != null ? m.html : esc(m.text || '');
        html += '<span class="tg-time">' + now() + '</span>';
        b.innerHTML = html;
        msg.append(b);
        if (m.buttons) msg.append(renderButtons(m.buttons, msg, m.onButton));
        feed.append(msg);
        var img = b.querySelector('img');
        if (img) img.addEventListener('load', scroll);
        scroll();
        msg.setText = function (html2) { b.innerHTML = html2 + '<span class="tg-time">' + now() + '</span>'; };
        msg.setButtons = function (rows) { var old = msg.querySelector('.tg-kb'); if (old) old.remove(); if (rows) msg.append(renderButtons(rows, msg, m.onButton)); };
        return msg;
      },
      user: function (text) {
        var msg = h('div', 'tg-msg out');
        msg.innerHTML = '<div class="tg-bubble">' + esc(text) + '<span class="tg-time">' + now() + ' ✓✓</span></div>';
        feed.append(msg); scroll();
        return msg;
      },
      day: function (t) { feed.append(h('div', 'tg-day', esc(t))); },
      typing: function (ms) {
        var my = run;
        var t = h('div', 'tg-typing', '<i></i><i></i><i></i>');
        feed.append(t); scroll();
        sub.textContent = T('печатает…'); sub.classList.add('is-typing');
        return wait(ms || 900).then(function () {
          t.remove(); sub.textContent = baseSub; sub.classList.remove('is-typing');
          if (my !== run) throw 'stale';
        });
      },
      wait: function (ms) { var my = run; return wait(ms).then(function () { if (my !== run) throw 'stale'; }); },
      button: function () {
        var my = run;
        return new Promise(function (res) { pendingButton = res; }).then(function (r) { if (my !== run) throw 'stale'; return r; });
      },
      ask: function (a) {
        a = a || {};
        var my = run;
        sug.innerHTML = '';
        (a.suggest || []).forEach(function (s) {
          var b = h('button', null, esc(s)); b.type = 'button';
          b.addEventListener('click', function () { submit(s); });
          sug.append(b);
        });
        sug.hidden = !(a.suggest && a.suggest.length);
        input.placeholder = a.placeholder || T('Сообщение');
        return new Promise(function (res) { pendingInput = res; }).then(function (t) { if (my !== run) throw 'stale'; return t; });
      },
      menu: function (label, fn) {
        menu.hidden = !label;
        menu.textContent = label || '';
        menu.onclick = fn || null;
      },
      app: function (src, title) {
        var fr = appEl.querySelector('iframe');
        if (!fr || fr.getAttribute('src') !== src) {
          if (fr) fr.remove();
          fr = h('iframe'); fr.title = title || T('Мини-приложение'); fr.src = src;
          fr.setAttribute('allow', 'clipboard-write');
          appEl.append(fr);
        }
        appEl.querySelector('.tg-app-title').textContent = title || '';
        appEl.classList.add('is-open'); appEl.setAttribute('aria-hidden', 'false');
      },
      closeApp: function () { appEl.classList.remove('is-open'); appEl.setAttribute('aria-hidden', 'true'); },
      reset: function () {
        run++; pendingButton = null; pendingInput = null;
        feed.innerHTML = ''; sug.innerHTML = ''; sug.hidden = true; input.value = '';
        sub.textContent = baseSub; sub.classList.remove('is-typing');
        chat.menu(null); chat.closeApp();
      },
    };

    function submit(text) {
      text = String(text || '').trim();
      if (!text) return;
      input.value = '';
      sug.hidden = true;
      chat.user(text);
      if (pendingInput) { var f = pendingInput; pendingInput = null; f(text); }
    }
    form.addEventListener('submit', function (e) { e.preventDefault(); submit(input.value); });
    appEl.querySelector('[data-tg-close]').addEventListener('click', chat.closeApp);
    return chat;
  }

  /* Запуск сценария с защитой от «устаревших» промисов после reset */
  function play(chat, flow) {
    chat.reset();
    Promise.resolve().then(function () { return flow(chat); }).catch(function (e) { if (e !== 'stale') console.warn(e); });
  }

  window.AP = window.AP || {};
  window.AP.TG = { phone: phone, play: play, esc: esc };
})();
