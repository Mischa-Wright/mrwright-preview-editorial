/* Editorial preview interactions — zero external dependencies */
(function () {
  "use strict";

  // Mobile navigation drawer
  var toggle = document.querySelector("[data-menu-toggle]");
  var drawer = document.querySelector("[data-mobile-drawer]");
  if (toggle && drawer) {
    toggle.addEventListener("click", function () {
      var expanded = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!expanded));
      drawer.classList.toggle("is-open", !expanded);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && drawer.classList.contains("is-open")) {
        toggle.setAttribute("aria-expanded", "false");
        drawer.classList.remove("is-open");
        toggle.focus();
      }
    });
  }

  // Preview-only inquiry form handler (never transmits data)
  var previewForms = document.querySelectorAll("[data-preview-form]");
  previewForms.forEach(function (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var notice = form.querySelector("[data-form-notice]");
      if (notice) {
        notice.hidden = false;
        notice.textContent =
          "Preview: form not live yet. No message was sent. To schedule a real conversation today, use the consultation booking link on this page.";
        notice.focus();
      }
    });
  });

  // Interactive Care Cost Ledger filter
  var tabGroups = document.querySelectorAll("[data-ledger-controls]");
  tabGroups.forEach(function (group) {
    var tableId = group.getAttribute("data-ledger-controls");
    var table = document.getElementById(tableId);
    if (!table) return;
    var buttons = group.querySelectorAll("[data-filter]");
    var rows = table.querySelectorAll("tbody tr[data-category]");
    buttons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var filter = btn.getAttribute("data-filter");
        buttons.forEach(function (b) {
          b.setAttribute("aria-pressed", String(b === btn));
        });
        rows.forEach(function (row) {
          var cat = row.getAttribute("data-category");
          row.hidden = filter !== "all" && cat !== filter;
        });
      });
    });
  });

  // Safe, tasteful scroll reveal (never leaves long sections hidden)
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    document.documentElement.classList.add("js-ready");
    var items = document.querySelectorAll("[data-reveal]");
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -40px 0px", threshold: 0.01 }
    );
    items.forEach(function (el) {
      io.observe(el);
    });
    // Safety fallback so nothing can ever remain hidden
    window.setTimeout(function () {
      items.forEach(function (el) {
        el.classList.add("is-visible");
      });
    }, 1800);
  }
})();
