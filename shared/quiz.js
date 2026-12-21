/* Пошаговая заявка + живое превью «как сообщение придёт мне в Telegram».
   AP.Quiz.mount(formHost, previewHost, { source: 'концепт 1' })
   previewHost необязателен. Разметка .qz — концепт стилизует переменными --ap-*. */
(function () {
  var T = window.APT || function (s) { return s; };
  var ARROW = '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4"/></svg>';
  var CHECK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5 10 17.5 19 7"/></svg>';

  function mount(host, previewHost, opts) {
    opts = opts || {};
    var steps = window.AP.QUIZ, L = window.APLead, TG = window.AP.TG;
    var st = { need: [], niche: '', budget: '', when: '', name: '', contact: '', consent: false, source: opts.source || '', lang: ['en', 'ar'].indexOf(window.AP_LANG) > -1 ? window.AP_LANG : 'ru' };
    var i = 0, lastChanged = null, previewMsg = null;

    host.innerHTML = '<form class="qz" novalidate><div class="qz-progress" aria-hidden="true">' +
      steps.map(function () { return '<i></i>'; }).join('') +
      '</div><div class="qz-body"></div>' +
      '<div class="qz-hp" aria-hidden="true"><label>' + T('Компания') + ' <input name="company" tabindex="-1" autocomplete="off"></label></div></form>';
    var form = host.querySelector('form'), body = host.querySelector('.qz-body');

    if (previewHost) {
      previewHost.classList.add('qz-preview');
      var chat = TG.phone(previewHost, { name: T('Заявки · портфолио'), sub: T('бот'), avatar: T('АР'), color: '#2F9E6E' });
      chat.day(T('Так заявка придёт Айнуру'));
      previewMsg = chat.bot({ html: '' });
    }
    function renderPreview() {
      if (!previewMsg) return;
      var html = L.format(st, function (ph) { return '<span class="qz-empty">' + ph + '…</span>'; });
      if (lastChanged) {
        // подсветить только что изменённую строку
        var labels = L.LABELS[st.lang];
        var lab = labels[lastChanged];
        if (lab) html = html.replace(new RegExp('(<b>' + lab + ':</b> )([^\\n]*)'), '$1<mark>$2</mark>');
      }
      previewMsg.setText(html);
    }

    function valid(step) {
      if (step.id === 'need') return st.need.length > 0;
      if (step.id === 'niche') return st.niche.trim().length >= 3;
      if (step.id === 'budget') return !!st.budget;
      if (step.id === 'when') return !!st.when;
      if (step.id === 'contact') return st.name.trim().length >= 2 && contactOk(st.contact) && st.consent;
      return true;
    }
    function contactOk(c) {
      c = c.trim();
      return c.replace(/\D/g, '').length >= 10 || /^@[a-z0-9_]{4,}$/i.test(c) || /^[a-z0-9_]{5,}$/i.test(c) || /\S+@\S+\.\S+/.test(c);
    }

    function render(dir) {
      var s = steps[i];
      host.querySelectorAll('.qz-progress i').forEach(function (b, k) { b.classList.toggle('is-done', k <= i); });
      var html = '<div class="qz-step"><div class="qz-count">' + (i + 1) + ' / ' + steps.length + '</div><h3 class="qz-q">' + s.title + '</h3>';
      if (s.hint) html += '<p class="qz-note" style="margin:-8px 0 16px">' + s.hint + '</p>';
      if (s.type === 'chips') {
        html += '<div class="qz-chips" role="group" aria-label="' + s.title + '">' + s.options.map(function (o) {
          var on = s.multi ? st[s.id].indexOf(o) > -1 : st[s.id] === o;
          return '<button type="button" class="qz-chip" aria-pressed="' + on + '" data-v="' + L.esc(o) + '">' + L.esc(o) + '</button>';
        }).join('') + '</div>';
      } else if (s.type === 'text') {
        html += '<div class="qz-field"><label for="qz-' + s.id + '">' + T('Пара предложений') + '</label><textarea id="qz-' + s.id + '" maxlength="' + L.LIMITS.niche + '" placeholder="' + s.placeholder + '">' + L.esc(st.niche) + '</textarea></div>';
      } else {
        html += '<div class="qz-field"><label for="qz-name">' + T('Имя') + '</label><input id="qz-name" autocomplete="name" maxlength="80" value="' + L.esc(st.name) + '"></div>' +
          '<div class="qz-field" data-f="contact"><label for="qz-contact">' + T('Telegram или телефон') + '</label><input id="qz-contact" autocomplete="tel" maxlength="80" placeholder="' + T('@username или +7 999 …') + '" value="' + L.esc(st.contact) + '"><div class="qz-err" aria-live="polite"></div></div>' +
          '<label class="qz-consent"><input type="checkbox" id="qz-consent"' + (st.consent ? ' checked' : '') + '><span>' + T('Согласен на обработку персональных данных по') + ' <a href="' + (opts.privacyUrl || T('/privacy.html')) + '" target="_blank" rel="noopener">' + T('политике конфиденциальности') + '</a></span></label>';
      }
      html += '<div class="qz-nav">' + (i > 0 ? '<button type="button" class="qz-prev">' + T('← Назад') + '</button>' : '') +
        '<button type="' + (i === steps.length - 1 ? 'submit' : 'button') + '" class="qz-next">' + (i === steps.length - 1 ? T('Отправить заявку') : T('Дальше')) + ARROW + '</button></div>';
      if (i === steps.length - 1) html += '<p class="qz-note">' + T('Отвечаю лично в течение дня. Контакт нужен только чтобы связаться с вами.') + '</p><p class="qz-note qz-send-err" aria-live="polite"></p>';
      html += '</div>';
      body.innerHTML = html;
      update();
      var f = body.querySelector('textarea, input');
      if (f && dir) f.focus({ preventScroll: true });
    }
    function update() {
      var n = body.querySelector('.qz-next');
      if (n) n.disabled = !valid(steps[i]);
      renderPreview();
    }

    body.addEventListener('click', function (e) {
      var chip = e.target.closest('.qz-chip');
      var s = steps[i];
      if (chip) {
        var v = chip.getAttribute('data-v').replace(/&amp;/g, '&');
        if (s.multi) {
          var k = st[s.id].indexOf(v);
          if (k > -1) st[s.id].splice(k, 1); else st[s.id].push(v);
          chip.setAttribute('aria-pressed', k > -1 ? 'false' : 'true');
        } else {
          st[s.id] = v;
          body.querySelectorAll('.qz-chip').forEach(function (c) { c.setAttribute('aria-pressed', c === chip ? 'true' : 'false'); });
          lastChanged = s.id; update();
          setTimeout(function () { if (steps[i] === s && valid(s)) next(); }, 260); // одиночный выбор — сразу дальше
          return;
        }
        lastChanged = s.id; update();
      }
      if (e.target.closest('.qz-prev')) { i--; lastChanged = null; render(-1); }
      if (e.target.closest('.qz-next') && steps[i].type !== 'contact') next();
    });
    body.addEventListener('input', function (e) {
      var t = e.target;
      if (t.id === 'qz-niche') { st.niche = t.value; lastChanged = 'niche'; }
      if (t.id === 'qz-name') { st.name = t.value; lastChanged = 'name'; }
      if (t.id === 'qz-consent') { st.consent = t.checked; }
      if (t.id === 'qz-contact') {
        st.contact = t.value; lastChanged = 'contact';
        var f = t.closest('.qz-field'); f.classList.remove('is-bad'); f.querySelector('.qz-err').textContent = '';
      }
      update();
    });
    body.addEventListener('focusout', function (e) {
      if (e.target.id === 'qz-contact' && st.contact && !contactOk(st.contact)) {
        var f = e.target.closest('.qz-field'); f.classList.add('is-bad');
        f.querySelector('.qz-err').textContent = T('Нужен @username в Telegram или телефон с кодом страны');
      }
    });
    body.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' && e.target.tagName === 'TEXTAREA' && (e.ctrlKey || e.metaKey) && valid(steps[i])) next();
    });
    function next() { if (!valid(steps[i])) return; if (i < steps.length - 1) { i++; lastChanged = null; render(1); } }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!valid(steps[i])) return;
      var btn = body.querySelector('.qz-next'), err = body.querySelector('.qz-send-err');
      btn.disabled = true; btn.firstChild.textContent = T('Отправляю…');
      err.textContent = '';
      var payload = Object.assign({}, st, { t: L.token(), company: form.company.value });
      fetch(opts.endpoint || '/api/lead', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) })
        .then(function (r) { return r.json().catch(function () { return {}; }).then(function (d) { return { ok: r.ok && d.ok, d: d }; }); })
        .then(function (r) {
          if (!r.ok) throw r.d.error || 'server';
          done();
        })
        .catch(function (code) {
          btn.disabled = false; btn.firstChild.textContent = T('Отправить заявку');
          var tg = window.AP.CONTACTS.tgUrl;
          err.innerHTML = (code === 'rate_limited' ? T('Слишком много заявок подряд, попробуйте через 10 минут.') : T('Не получилось отправить.')) +
            ' ' + T('Напишите мне напрямую:') + ' <a href="' + tg + '" target="_blank" rel="noopener">@' + window.AP.CONTACTS.tg + '</a>';
        });
    });
    function done() {
      host.querySelectorAll('.qz-progress i').forEach(function (b) { b.classList.add('is-done'); });
      body.innerHTML = '<div class="qz-done"><div class="qz-check">' + CHECK + '</div><h3>' + T('Заявка у меня,') + ' ' + L.esc(st.name.split(' ')[0]) + '</h3>' +
        '<p>' + T('Посмотрю и отвечу в течение дня. Если горит, напишите сразу в Telegram, так будет быстрее.') + '</p>' +
        '<a class="qz-next" href="' + window.AP.CONTACTS.tgUrl + '" target="_blank" rel="noopener">' + T('Написать в Telegram') + ARROW + '</a></div>';
      if (previewMsg) previewMsg.setText(L.format(st) + '\n\n✅ <i>доставлено</i>');
      if (opts.onDone) opts.onDone(st);
    }

    render(0);
    return { state: st };
  }

  window.AP = window.AP || {};
  window.AP.Quiz = { mount: mount };
})();
