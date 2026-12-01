/* Модальные окна: открытие кнопкой [data-modal-open="id"], закрытие по Esc,
   клику на фон и кнопке [data-modal-close]. После закрытия фокус возвращается на кнопку.
   Обработчики делегированы на document, поэтому работают и для кнопок, созданных скриптом. */
(function () {
  "use strict";
  var active = null;
  var lastFocus = null;
  var FOCUSABLE = 'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])';

  function open(id, trigger) {
    var modal = document.getElementById(id);
    if (!modal) { return; }
    lastFocus = trigger || document.activeElement;
    modal.hidden = false;
    document.body.classList.add("page--modal-open");
    active = modal;
    var dialog = modal.querySelector('[role="dialog"]');
    if (dialog) { dialog.focus(); }
  }

  function close() {
    if (!active) { return; }
    active.hidden = true;
    document.body.classList.remove("page--modal-open");
    var target = lastFocus;
    active = null;
    lastFocus = null;
    if (target && typeof target.focus === "function") { target.focus(); }
  }

  document.addEventListener("click", function (event) {
    var opener = event.target.closest("[data-modal-open]");
    if (opener) {
      event.preventDefault();
      open(opener.getAttribute("data-modal-open"), opener);
      return;
    }
    if (active && event.target.closest("[data-modal-close]")) {
      close();
    }
  });

  document.addEventListener("keydown", function (event) {
    if (!active) { return; }
    if (event.key === "Escape") {
      event.preventDefault();
      close();
      return;
    }
    if (event.key === "Tab") {
      var items = Array.prototype.filter.call(active.querySelectorAll(FOCUSABLE), function (el) {
        return el.offsetParent !== null;
      });
      var dialog = active.querySelector('[role="dialog"]');
      if (!items.length) { event.preventDefault(); return; }
      var first = items[0];
      var last = items[items.length - 1];
      if (event.shiftKey && (document.activeElement === first || document.activeElement === dialog)) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });
})();
