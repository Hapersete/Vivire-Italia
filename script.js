(function () {
  "use strict";

  document.querySelectorAll(".nav-dropdown").forEach(function (menu) {
    var trigger = menu.querySelector(".dropdown-trigger");
    if (!trigger) return;
    function openMenu() { menu.classList.add("is-open"); trigger.setAttribute("aria-expanded", "true"); }
    function closeMenu() { menu.classList.remove("is-open"); trigger.setAttribute("aria-expanded", "false"); }
    menu.addEventListener("mouseover", openMenu);
    menu.addEventListener("mouseout", function (event) { if (!menu.contains(event.relatedTarget)) closeMenu(); });
    menu.addEventListener("focusin", openMenu);
    menu.addEventListener("focusout", function (event) { if (!menu.contains(event.relatedTarget)) closeMenu(); });
    trigger.addEventListener("click", function (event) {
      event.preventDefault();
      if (menu.classList.contains("is-open")) closeMenu(); else openMenu();
    });
    document.addEventListener("click", function (event) { if (!menu.contains(event.target)) closeMenu(); });
    document.addEventListener("keydown", function (event) { if (event.key === "Escape") { closeMenu(); trigger.focus(); } });
  });

  var message = document.getElementById("welcome-message");
  var languageButtons = document.querySelectorAll("[data-language]");
  if (message && languageButtons.length) {
    var language = "es";
    function getPeriod(hour) { if (hour < 12) return "morning"; if (hour < 19) return "afternoon"; return "evening"; }
    function updateMessage() {
      var period = getPeriod(new Date().getHours());
      var texts = {
        es: { morning: "¡Buenos días! Te damos la bienvenida a VIVERE ITALIA.", afternoon: "¡Buenas tardes! Continúa descubriendo la historia y la cultura de Italia.", evening: "¡Buenas noches! Explora con calma el patrimonio y las tradiciones de Italia." },
        en: { morning: "Good morning! Welcome to VIVERE ITALIA.", afternoon: "Good afternoon! Keep discovering Italy's history and culture.", evening: "Good evening! Explore Italy's heritage and traditions." }
      };
      message.textContent = texts[language][period];
    }
    languageButtons.forEach(function (button) {
      button.addEventListener("click", function () {
        language = button.getAttribute("data-language");
        languageButtons.forEach(function (item) {
          var active = item === button;
          item.classList.toggle("is-active", active);
          item.setAttribute("aria-pressed", String(active));
        });
        updateMessage();
      });
    });
    updateMessage();
  }
  
  var slider = document.getElementById("italia-slider");
  if (slider) {
    var slides = Array.prototype.slice.call(slider.querySelectorAll(".slider-slide"));
    var dots = Array.prototype.slice.call(slider.querySelectorAll("[data-slide-to]"));
    var current = 0;
    var timer = null;
    function showSlide(index) {
      current = (index + slides.length) % slides.length;
      slides.forEach(function (slide, i) { slide.classList.toggle("is-active", i === current); });
      dots.forEach(function (dot, i) {
        var active = i === current;
        dot.classList.toggle("is-active", active);
        dot.setAttribute("aria-pressed", String(active));
      });
    }
    function stopAuto() { if (timer) window.clearInterval(timer); timer = null; }
    function startAuto() { stopAuto(); timer = window.setInterval(function () { showSlide(current + 1); }, 5000); }
    var previous = slider.querySelector("[data-slider-prev]");
    var next = slider.querySelector("[data-slider-next]");
    if (previous) previous.addEventListener("click", function () { showSlide(current - 1); startAuto(); });
    if (next) next.addEventListener("click", function () { showSlide(current + 1); startAuto(); });
    dots.forEach(function (dot) { dot.addEventListener("click", function () { showSlide(Number(dot.getAttribute("data-slide-to"))); startAuto(); }); });
    slider.addEventListener("mouseenter", stopAuto);
    slider.addEventListener("mouseleave", startAuto);
    slider.addEventListener("focusin", stopAuto);
    slider.addEventListener("focusout", function (event) { if (!slider.contains(event.relatedTarget)) startAuto(); });
    document.addEventListener("visibilitychange", function () { if (document.hidden) stopAuto(); else startAuto(); });
    showSlide(0);
    startAuto();
  }
})();
