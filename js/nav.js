/* Мобильное меню: кнопка-бургер переключает видимость навигации. */
(function () {
  "use strict";
  var burger = document.querySelector(".header__burger");
  var nav = document.getElementById("site-nav");
  if (!burger || !nav) { return; }

  function setOpen(open) {
    nav.classList.toggle("header__nav--open", open);
    burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", open ? "Закрыть меню" : "Открыть меню");
  }

  burger.addEventListener("click", function () {
    setOpen(burger.getAttribute("aria-expanded") !== "true");
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && burger.getAttribute("aria-expanded") === "true") {
      setOpen(false);
      burger.focus();
    }
  });
})();
