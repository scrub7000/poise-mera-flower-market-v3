/* Poise Mera — website concept. Vanilla JS, no dependencies.
   All business content comes from js/data.js (window.POISE_DATA). */
(function () {
  "use strict";

  var D = window.POISE_DATA;
  if (!D) { console.error("POISE_DATA missing: check that js/data.js loads before js/main.js"); return; }

  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  function esc(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function icon(name, size) {
    size = size || 20;
    return '<svg aria-hidden="true" width="' + size + '" height="' + size + '"><use href="#i-' + name + '"/></svg>';
  }
  function mapUrl(loc) {
    return "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(D.business.name + ", " + loc.address);
  }
  var phTag = '<span class="ph-tag">Placeholder illustration</span>';

  /* ---------- Brand / logo ---------- */
  var brand = $("[data-brand]");
  if (D.business.logo && brand) {
    brand.innerHTML = '<img class="brand__logo" src="' + esc(D.business.logo) + '" alt="' + esc(D.business.fullName) + '" height="44">';
  }

  /* ---------- Featured ---------- */
  var featured = $("[data-featured]");
  if (featured) {
    featured.innerHTML = D.featured.map(function (f, i) {
      return '<li class="feature reveal" style="--delay:' + (i * 90) + 'ms" data-colour="' + esc(f.colour) + '">' +
        '<a class="feature__card" href="#visit">' +
          '<div class="feature__media"><img src="' + esc(f.image) + '" width="800" height="1000" alt="' + esc(f.alt) + '" loading="lazy" decoding="async">' +
          (f.placeholder ? phTag : "") + '</div>' +
          '<div class="feature__body">' +
            '<h3 class="feature__title">' + esc(f.title) + '</h3>' +
            '<p class="feature__note">' + esc(f.note) + '</p>' +
            '<span class="feature__link">Ask about this style ' + icon("arrow", 18) + '</span>' +
          '</div>' +
        '</a></li>';
    }).join("");
  }

  /* ---------- Collections (ARIA tabs) ---------- */
  var colSection = $("[data-collections]");
  var tabsEl = $("[data-collection-tabs]");
  var panelsEl = $("[data-collection-panels]");
  var swatches = { rose: "#E86A92", marigold: "#F2A93B", lilac: "#B9A6E0", coral: "#F07A5A", ivory: "#F1E6D6" };

  if (tabsEl && panelsEl) {
    tabsEl.innerHTML = D.collections.map(function (c, i) {
      return '<button type="button" class="tab" role="tab" id="tab-' + esc(c.id) + '" aria-controls="panel-' + esc(c.id) + '" ' +
        'aria-selected="' + (i === 0) + '" tabindex="' + (i === 0 ? 0 : -1) + '" data-tab="' + esc(c.id) + '">' +
        '<span class="tab__swatch" style="--swatch:' + (swatches[c.id] || "#ccc") + '" aria-hidden="true"></span>' + esc(c.name) + '</button>';
    }).join("");

    panelsEl.innerHTML = D.collections.map(function (c, i) {
      return '<div class="panel" role="tabpanel" id="panel-' + esc(c.id) + '" aria-labelledby="tab-' + esc(c.id) + '" tabindex="0"' + (i === 0 ? "" : " hidden") + '>' +
        '<div class="panel__media"><img src="' + esc(c.image) + '" width="1000" height="1000" alt="' + esc(c.alt) + '" loading="lazy" decoding="async">' + (c.placeholder ? phTag : "") + '</div>' +
        '<div class="panel__copy">' +
          '<p class="panel__count">Collection ' + (i + 1) + ' of ' + D.collections.length + '</p>' +
          '<h3 class="panel__name">' + esc(c.name) + '</h3>' +
          '<p class="panel__mood">' + esc(c.mood) + '</p>' +
          '<a class="btn btn--ghost" href="#visit">Ask the florists ' + icon("arrow") + '</a>' +
        '</div></div>';
    }).join("");

    if (colSection && D.collections[0]) colSection.setAttribute("data-active", D.collections[0].id);

    var tabs = $$("[role=tab]", tabsEl);
    var select = function (tab, focus) {
      tabs.forEach(function (t) {
        var on = t === tab;
        t.setAttribute("aria-selected", on);
        t.tabIndex = on ? 0 : -1;
        var panel = document.getElementById(t.getAttribute("aria-controls"));
        if (!panel) return;
        panel.hidden = !on;
        if (on) {
          panel.classList.remove("is-entering");
          void panel.offsetWidth; // restart the CSS animation
          panel.classList.add("is-entering");
        }
      });
      if (colSection) colSection.setAttribute("data-active", tab.getAttribute("data-tab"));
      if (focus) tab.focus();
    };
    tabsEl.addEventListener("click", function (e) {
      var t = e.target.closest("[role=tab]");
      if (t) select(t, false);
    });
    tabsEl.addEventListener("keydown", function (e) {
      var i = tabs.indexOf(document.activeElement);
      if (i < 0) return;
      var next = null;
      if (e.key === "ArrowRight" || e.key === "ArrowDown") next = tabs[(i + 1) % tabs.length];
      else if (e.key === "ArrowLeft" || e.key === "ArrowUp") next = tabs[(i - 1 + tabs.length) % tabs.length];
      else if (e.key === "Home") next = tabs[0];
      else if (e.key === "End") next = tabs[tabs.length - 1];
      if (next) { e.preventDefault(); select(next, true); }
    });
  }

  /* ---------- Gallery + lightbox ---------- */
  var gallery = $("[data-gallery]");
  if (gallery) {
    gallery.innerHTML = D.gallery.map(function (g, i) {
      return '<li class="gallery__item reveal" style="--delay:' + ((i % 4) * 80) + 'ms">' +
        '<button type="button" class="gallery__btn" data-index="' + i + '" aria-label="Open image ' + (i + 1) + ' of ' + D.gallery.length + ': ' + esc(g.alt) + '">' +
          '<img src="' + esc(g.image) + '" width="' + (g.w || 800) + '" height="' + (g.h || 800) + '" alt="" loading="lazy" decoding="async">' +
          (g.placeholder ? phTag : "") +
        '</button></li>';
    }).join("");
  }

  var lb = $("[data-lightbox]");
  var lbImg = $("[data-lightbox-img]");
  var lbCap = $("[data-lightbox-caption]");
  var lbIndex = 0;
  var lbReturn = null;
  function showImage(i) {
    lbIndex = (i + D.gallery.length) % D.gallery.length;
    var g = D.gallery[lbIndex];
    lbImg.src = g.image;
    lbImg.alt = g.alt;
    lbImg.width = g.w || 800;
    lbImg.height = g.h || 800;
    lbCap.textContent = g.alt + " (" + (lbIndex + 1) + " / " + D.gallery.length + ")";
  }
  if (gallery && lb && typeof lb.showModal === "function") {
    gallery.addEventListener("click", function (e) {
      var b = e.target.closest(".gallery__btn");
      if (!b) return;
      lbReturn = b;
      showImage(parseInt(b.getAttribute("data-index"), 10));
      lb.showModal();
      $("[data-lightbox-close]").focus();
    });
    $("[data-lightbox-close]").addEventListener("click", function () { lb.close(); });
    $("[data-lightbox-prev]").addEventListener("click", function () { showImage(lbIndex - 1); });
    $("[data-lightbox-next]").addEventListener("click", function () { showImage(lbIndex + 1); });
    lb.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") showImage(lbIndex - 1);
      if (e.key === "ArrowRight") showImage(lbIndex + 1);
    });
    lb.addEventListener("click", function (e) { if (e.target === lb) lb.close(); }); // click on backdrop
    lb.addEventListener("close", function () { if (lbReturn) lbReturn.focus(); });
  }

  /* ---------- Locations ---------- */
  var locEl = $("[data-locations]");
  if (locEl) {
    locEl.innerHTML = D.locations.map(function (l, i) {
      var phone = l.phone
        ? '<a href="tel:' + esc(l.phone.replace(/[^+\d]/g, "")) + '">' + esc(l.phone) + '</a>'
        : '<span class="muted">Phone number to be added</span>';
      return '<li class="shop reveal" style="--delay:' + (i * 100) + 'ms" data-colour="' + esc(l.colour) + '">' +
        '<div class="shop__band" aria-hidden="true"><span class="shop__index">0' + (i + 1) + '</span></div>' +
        '<div class="shop__body">' +
          '<h3 class="shop__name">' + esc(l.name) + '</h3>' +
          '<p class="shop__row">' + icon("pin") + '<span>' + esc(l.address) + '</span></p>' +
          '<p class="shop__row">' + icon("clock") + '<span>' + (l.hours ? esc(l.hours) : '<span class="muted">Hours to be added</span>') +
            (l.needsConfirmation ? '<span class="tag">To confirm</span>' : "") + '</span></p>' +
          '<p class="shop__row">' + icon("phone") + '<span>' + phone + '</span></p>' +
          '<div class="shop__actions"><a class="btn btn--ghost btn--sm" href="' + mapUrl(l) + '" target="_blank" rel="noopener noreferrer">' +
            'Open in Google Maps<span class="visually-hidden"> (' + esc(l.name) + ' shop, opens in a new tab)</span> ' + icon("arrow", 18) + '</a></div>' +
        '</div></li>';
    }).join("");
  }
  var hoursNote = $("[data-hours-note]");
  if (hoursNote) hoursNote.textContent = D.hoursNote;

  var cta = $("[data-primary-contact]");
  if (cta && D.primaryContact && D.primaryContact.url) {
    cta.href = D.primaryContact.url;
    cta.innerHTML = esc(D.primaryContact.label) + ' ' + icon("facebook") + '<span class="visually-hidden"> (opens in a new tab)</span>';
  } else if (cta) {
    cta.remove();
  }

  /* ---------- Footer ---------- */
  var social = $("[data-social]");
  if (social) {
    social.innerHTML = D.social.filter(function (s) { return s.url; }).map(function (s) {
      return '<li><a href="' + esc(s.url) + '" target="_blank" rel="noopener noreferrer" aria-label="' + esc(s.label) + ' (opens in a new tab)">' + icon(s.icon, 22) + '</a></li>';
    }).join("");
  }
  var footShops = $("[data-footer-shops]");
  if (footShops) {
    footShops.innerHTML = D.locations.map(function (l) {
      return '<div><h3>' + esc(l.name) + '</h3><p>' + esc(l.address) + '</p></div>';
    }).join("");
  }
  var year = $("[data-year]");
  if (year) year.textContent = new Date().getFullYear();

  /* ---------- Concept notice ---------- */
  var bar = $("[data-concept-bar]");
  var barKey = "poisemera-concept-dismissed";
  try { if (bar && sessionStorage.getItem(barKey)) bar.hidden = true; } catch (e) { /* storage blocked: keep visible */ }
  var barClose = $("[data-concept-close]");
  if (barClose) barClose.addEventListener("click", function () {
    bar.hidden = true;
    try { sessionStorage.setItem(barKey, "1"); } catch (e) { /* ignore */ }
    var skip = $(".skip-link"); if (skip) skip.focus();
  });

  /* ---------- Header state ---------- */
  var header = $("[data-header]");
  var onScroll = function () { if (header) header.classList.toggle("is-scrolled", window.scrollY > 12); };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Mobile navigation ---------- */
  var nav = $(".nav");
  var toggle = $("[data-nav-toggle]");
  var menu = $("[data-nav-menu]");
  var backdrop = document.createElement("div");
  backdrop.className = "nav-backdrop";
  backdrop.hidden = true;
  document.body.appendChild(backdrop);
  var mq = window.matchMedia("(max-width: 899px)");

  function setMenu(open) {
    if (!nav || !toggle) return;
    nav.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", open);
    toggle.querySelector("use").setAttribute("href", open ? "#i-close" : "#i-menu");
    var label = toggle.querySelector(".nav__toggle-label");
    if (label) label.textContent = open ? "Close" : "Menu";
    document.body.style.overflow = open ? "hidden" : "";
    backdrop.hidden = !open;
    requestAnimationFrame(function () { backdrop.classList.toggle("is-visible", open); });
    if (open) { var first = menu.querySelector("a"); if (first) first.focus(); }
  }
  if (toggle) {
    toggle.addEventListener("click", function () { setMenu(toggle.getAttribute("aria-expanded") !== "true"); });
    backdrop.addEventListener("click", function () { setMenu(false); });
    menu.addEventListener("click", function (e) { if (e.target.closest("a") && mq.matches) setMenu(false); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("is-open")) { setMenu(false); toggle.focus(); }
      // Keep Tab focus inside the open menu (toggle + links)
      if (e.key === "Tab" && nav.classList.contains("is-open")) {
        var items = [toggle].concat($$("a", menu));
        var idx = items.indexOf(document.activeElement);
        if (e.shiftKey && idx <= 0) { e.preventDefault(); items[items.length - 1].focus(); }
        else if (!e.shiftKey && idx === items.length - 1) { e.preventDefault(); items[0].focus(); }
      }
    });
    var onMq = function () { if (!mq.matches) setMenu(false); };
    if (mq.addEventListener) mq.addEventListener("change", onMq); else mq.addListener(onMq);
  }

  /* ---------- Active section in nav ---------- */
  var links = $$('.nav__list a[href^="#"]:not(.btn)');
  if ("IntersectionObserver" in window && links.length) {
    var byId = {};
    links.forEach(function (a) { byId[a.getAttribute("href").slice(1)] = a; });
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        links.forEach(function (a) { a.removeAttribute("aria-current"); });
        var a = byId[en.target.id];
        if (a) a.setAttribute("aria-current", "true");
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    Object.keys(byId).forEach(function (id) { var s = document.getElementById(id); if (s) spy.observe(s); });
  }

  /* ---------- Scroll reveal ---------- */
  var reveals = $$(".reveal, .section__head, .about__copy, .visit__cta");
  if (!reduceMotion.matches && "IntersectionObserver" in window) {
    reveals.forEach(function (el) { el.classList.add("reveal"); });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("is-visible"); io.unobserve(en.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("is-visible"); });
  }
})();
