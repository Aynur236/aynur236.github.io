/* Портфолио: меню Kebab & Rice без сервера.
   Заказ не уходит в Supabase — его получает страница-родитель (чат кухни),
   а кнопки кухни возвращают статус сюда через postMessage. */
(function () {
  try { localStorage.removeItem("kr_active_order"); } catch (e) {}

  var status = "new";
  var nativeSetInterval = window.setInterval;
  // Опрос статуса в оригинале раз в 5 с — для витрины ускоряем до 1 с.
  window.setInterval = function (fn, ms) {
    return nativeSetInterval.call(window, fn, ms === 5000 ? 1000 : ms);
  };

  function toParent(msg) {
    try { parent.postMessage(Object.assign({ src: "kr-demo" }, msg), "*"); } catch (e) {}
  }

  function describe(items) {
    return items.map(function (it) {
      var el = document.querySelector('[data-item-key="' + it.key + '"]');
      return {
        qty: it.qty,
        name: el ? el.getAttribute("data-item-name") : it.key,
        price: el ? Number(el.getAttribute("data-item-price")) || 0 : 0
      };
    });
  }

  function json(obj) {
    return Promise.resolve(new Response(JSON.stringify(obj), {
      status: 200, headers: { "content-type": "application/json" }
    }));
  }

  var nativeFetch = window.fetch;
  window.fetch = function (url, opts) {
    if (String(url).indexOf("place-order") === -1) return nativeFetch.apply(this, arguments);
    opts = opts || {};
    if (opts.method === "POST") {
      var body = JSON.parse(opts.body || "{}");
      status = "new";
      toParent({ type: "order", table: body.table, takeaway: !!body.takeaway, note: body.note || "", items: describe(body.items || []) });
      return new Promise(function (res) {
        setTimeout(function () { res(json({ ok: true, order_id: "demo-" + Date.now(), status: "new" })); }, 650);
      });
    }
    return json({ ok: true, status: status });
  };

  window.addEventListener("message", function (e) {
    var d = e.data || {};
    if (d.src === "kr-kitchen" && d.type === "status") status = d.status;
    if (d.src === "kr-kitchen" && d.type === "reset") {
      try { localStorage.removeItem("kr_active_order"); } catch (err) {}
      location.reload();
    }
  });

  window.KR_ORDER = { fnUrl: "https://demo.local/functions/v1/place-order", anonKey: "demo" };
})();
