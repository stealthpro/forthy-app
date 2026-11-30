(function () {
  "use strict";

  var root = document.documentElement;
  root.classList.add("has-js");

  /* Latest release tag -------------------------------------------------- */

  var nodes = document.querySelectorAll("[data-version]");
  if (nodes.length && typeof fetch === "function") {
    fetch("https://api.github.com/repos/stealthpro/forthy-app/releases/latest", {
      headers: { Accept: "application/vnd.github+json" },
    })
      .then(function (response) {
        if (!response.ok) throw new Error("HTTP " + response.status);
        return response.json();
      })
      .then(function (release) {
        var tag = String(release && release.tag_name ? release.tag_name : "").replace(/^v/, "");
        if (!/^\d+\.\d+\.\d+$/.test(tag)) return;
        nodes.forEach(function (node) {
          node.textContent = tag;
        });
      })
      .catch(function () {
        /* The static version from the last release stays in place. */
      });
  }

  /* Header state + mobile navigation ------------------------------------ */

  var header = document.querySelector("[data-header]");
  var navToggle = document.querySelector("[data-nav-toggle]");
  var mobileNav = document.querySelector("[data-mobile-nav]");

  function onScroll() {
    if (header) header.classList.toggle("scrolled", window.scrollY > 8);
  }
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  function closeMenu() {
    if (!navToggle || !mobileNav) return;
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Open menu");
    mobileNav.hidden = true;
  }

  if (navToggle && mobileNav) {
    navToggle.addEventListener("click", function () {
      var open = navToggle.getAttribute("aria-expanded") === "true";
      if (open) {
        closeMenu();
      } else {
        navToggle.setAttribute("aria-expanded", "true");
        navToggle.setAttribute("aria-label", "Close menu");
        mobileNav.hidden = false;
      }
    });
    mobileNav.addEventListener("click", function (event) {
      if (event.target.closest("a")) closeMenu();
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") closeMenu();
    });
  }

  /* Active section in the primary nav ----------------------------------- */

  var navLinks = {};
  document.querySelectorAll("[data-nav]").forEach(function (link) {
    navLinks[link.getAttribute("data-nav")] = link;
  });
  var sections = Object.keys(navLinks)
    .map(function (id) {
      return document.getElementById(id);
    })
    .filter(Boolean);

  function setActive(id) {
    Object.keys(navLinks).forEach(function (key) {
      var active = key === id;
      navLinks[key].classList.toggle("active", active);
      if (active) navLinks[key].setAttribute("aria-current", "true");
      else navLinks[key].removeAttribute("aria-current");
    });
  }

  function updateActiveSection() {
    var mark = window.scrollY + (header ? header.offsetHeight : 0) + 140;
    var active = null;
    sections.forEach(function (section) {
      if (section.getBoundingClientRect().top + window.scrollY <= mark) active = section.id;
    });
    setActive(active);
  }

  // The handler only reads four offsets, so it runs on the event instead of a
  // requestAnimationFrame: a throttled frame (background tab, low-power mode)
  // would otherwise leave the header pointing at the previous section.
  window.addEventListener("scroll", updateActiveSection, { passive: true });
  window.addEventListener("resize", updateActiveSection);
  updateActiveSection();

  /* Scroll reveal ------------------------------------------------------- */

  var revealTargets = document.querySelectorAll(
    ".section-heading, .ai-copy, .ai-shot, .slider, .steps li, .check-list, .install-card, .requirements, .faq-list details",
  );
  if ("IntersectionObserver" in window && revealTargets.length > 0) {
    var revealObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("in");
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );
    revealTargets.forEach(function (target) {
      target.classList.add("reveal");
      revealObserver.observe(target);
    });
  }

  /* Screenshot slider --------------------------------------------------- */

  document.querySelectorAll("[data-slider]").forEach(function (slider) {
    var tabs = Array.prototype.slice.call(slider.querySelectorAll('[role="tab"]'));
    var panels = Array.prototype.slice.call(slider.querySelectorAll('[role="tabpanel"]'));
    var track = slider.querySelector("[data-slider-track]");
    var viewport = slider.querySelector("[data-slider-viewport]");
    var dots = slider.querySelector("[data-slider-dots]");
    var prev = slider.querySelector("[data-slider-prev]");
    var next = slider.querySelector("[data-slider-next]");
    if (!track || tabs.length !== panels.length || tabs.length === 0) return;

    var current = 0;
    var dotButtons = [];

    if (dots) {
      panels.forEach(function (panel, index) {
        var dot = document.createElement("button");
        dot.type = "button";
        dot.className = "slider-dot";
        dot.tabIndex = -1;
        dot.setAttribute("aria-label", "Show screenshot " + (index + 1));
        dot.addEventListener("click", function () {
          select(index);
        });
        dots.appendChild(dot);
        dotButtons.push(dot);
      });
    }

    function select(index, focusTab) {
      current = (index + panels.length) % panels.length;
      tabs.forEach(function (tab, tabIndex) {
        var selected = tabIndex === current;
        tab.setAttribute("aria-selected", selected ? "true" : "false");
        tab.tabIndex = selected ? 0 : -1;
        if (selected && focusTab) tab.focus();
        panels[tabIndex].setAttribute("aria-hidden", selected ? "false" : "true");
        if ("inert" in panels[tabIndex]) panels[tabIndex].inert = !selected;
      });
      track.style.transform = "translateX(" + current * -100 + "%)";
      dotButtons.forEach(function (dot, dotIndex) {
        if (dotIndex === current) dot.setAttribute("aria-current", "true");
        else dot.removeAttribute("aria-current");
      });
    }

    tabs.forEach(function (tab, index) {
      tab.addEventListener("click", function () {
        select(index);
      });
      tab.addEventListener("keydown", function (event) {
        if (event.key === "ArrowRight") {
          event.preventDefault();
          select(current + 1, true);
        } else if (event.key === "ArrowLeft") {
          event.preventDefault();
          select(current - 1, true);
        } else if (event.key === "Home") {
          event.preventDefault();
          select(0, true);
        } else if (event.key === "End") {
          event.preventDefault();
          select(tabs.length - 1, true);
        }
      });
    });

    if (prev) {
      prev.addEventListener("click", function () {
        select(current - 1);
      });
    }
    if (next) {
      next.addEventListener("click", function () {
        select(current + 1);
      });
    }

    /* Touch and trackpad swipe on the screenshot itself. */
    if (viewport && typeof PointerEvent === "function") {
      var startX = 0;
      var startY = 0;
      var tracking = false;
      viewport.addEventListener("pointerdown", function (event) {
        if (event.pointerType === "mouse" && event.button !== 0) return;
        tracking = true;
        startX = event.clientX;
        startY = event.clientY;
      });
      viewport.addEventListener("pointerup", function (event) {
        if (!tracking) return;
        tracking = false;
        var deltaX = event.clientX - startX;
        var deltaY = event.clientY - startY;
        if (Math.abs(deltaX) < 48 || Math.abs(deltaX) < Math.abs(deltaY)) return;
        select(deltaX < 0 ? current + 1 : current - 1);
      });
      viewport.addEventListener("pointercancel", function () {
        tracking = false;
      });
    }

    select(0);
  });
})();
