/* Site-wide interactions: theme toggle, phone menu, scroll progress, active
   nav link, expandable sections, topic filters, card tilt, count-up numbers,
   timeline scroll progress. Everything degrades to a
   static, fully readable page without JS or under prefers-reduced-motion. */
(function () {
  var root = document.documentElement;
  var reduceMotion =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var finePointer =
    window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  function each(sel, fn, scope) {
    Array.prototype.forEach.call((scope || document).querySelectorAll(sel), fn);
  }

  /* ---- Theme toggle ---- */
  function syncThemeButton() {
    var dark = root.getAttribute("data-theme") === "dark";
    each("[data-theme-toggle]", function (btn) {
      btn.setAttribute("aria-label", dark ? "Switch to light theme" : "Switch to dark theme");
      var icon = btn.querySelector("i");
      if (icon) icon.className = dark ? "fas fa-sun" : "fas fa-moon";
    });
  }
  each("[data-theme-toggle]", function (btn) {
    btn.addEventListener("click", function () {
      var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try { localStorage.setItem("theme", next); } catch (e) {}
      syncThemeButton();
    });
  });
  syncThemeButton();

  /* ---- Phone menu ---- */
  var topbar = document.querySelector(".topbar");
  each("[data-nav-toggle]", function (btn) {
    function setOpen(open) {
      topbar.classList.toggle("nav-open", open);
      btn.setAttribute("aria-expanded", open ? "true" : "false");
      var icon = btn.querySelector("i");
      if (icon) icon.className = open ? "fas fa-times" : "fas fa-bars";
    }
    btn.addEventListener("click", function () {
      setOpen(!topbar.classList.contains("nav-open"));
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") setOpen(false);
    });
    document.addEventListener("click", function (e) {
      if (!topbar.contains(e.target)) setOpen(false);
    });
  });

  /* ---- Active nav link ---- */
  var here = location.pathname.replace(/\/+$/, "") || "/";
  each(".topnav a:not(.icon)", function (a) {
    var path = a.pathname.replace(/\/+$/, "") || "/";
    if (path === here) a.setAttribute("aria-current", "page");
  });

  /* ---- Scroll progress bar + timeline progress ---- */
  var bar = document.querySelector(".scroll-progress");
  var timelines = document.querySelectorAll("[data-timeline]");
  var ticking = false;
  function onScroll() {
    ticking = false;
    var max = document.documentElement.scrollHeight - window.innerHeight;
    if (bar) bar.style.transform = "scaleX(" + (max > 0 ? Math.min(1, window.scrollY / max) : 0) + ")";
    if (topbar) topbar.classList.toggle("is-scrolled", window.scrollY > 8);

    Array.prototype.forEach.call(timelines, function (list) {
      var r = list.getBoundingClientRect();
      var probe = window.innerHeight * 0.62;
      var last = list.querySelector(".experience-item:last-child");
      var span = last ? Math.max(1, last.offsetTop - 4) : r.height;
      list.style.setProperty("--tl-h", span + "px");
      var p = Math.max(0, Math.min(1, (probe - r.top - 14) / span));
      list.style.setProperty("--tl", p.toFixed(4));
      each(".experience-item", function (item) {
        item.classList.toggle("is-reached", item.getBoundingClientRect().top < probe);
      }, list);
    });
  }
  window.addEventListener("scroll", function () {
    if (!ticking) { ticking = true; window.requestAnimationFrame(onScroll); }
  }, { passive: true });
  window.addEventListener("resize", onScroll);
  onScroll();

  /* ---- Expandable sections ---- */
  each("[data-expand]", function (box) {
    var btn = box.querySelector(".expand-toggle");
    if (!btn) return;
    btn.addEventListener("click", function () {
      var open = !box.classList.contains("is-open");
      box.classList.toggle("is-open", open);
      btn.setAttribute("aria-expanded", open ? "true" : "false");
      window.setTimeout(onScroll, 420);
    });
  });

  /* ---- Topic filters (projects, publications) ---- */
  each("[data-filter-group]", function (group) {
    var scope = document.querySelector(group.getAttribute("data-filter-scope")) || document;
    var items = scope.querySelectorAll("[data-topic]");
    var count = group.querySelector("[data-filter-count]");
    function apply(topic) {
      var shown = 0;
      Array.prototype.forEach.call(items, function (item) {
        var topics = item.getAttribute("data-topic").split(" ");
        var match = topic === "all" || topics.indexOf(topic) !== -1;
        item.classList.toggle("is-filtered-out", !match);
        item.classList.remove("filter-in");
        if (match) {
          shown++;
          void item.offsetWidth;
          item.classList.add("filter-in");
        }
      });
      // Hide list headings whose list has no visible items.
      each("ol", function (ol) {
        var any = ol.querySelector("[data-topic]:not(.is-filtered-out)");
        ol.classList.toggle("is-filtered-out", !any);
        var h = ol.previousElementSibling;
        if (h && /^H[1-6]$/.test(h.tagName)) h.classList.toggle("is-filtered-out", !any);
      }, scope);
      if (count) count.textContent = shown + " of " + items.length;
      each("[data-filter]", function (b) {
        var on = b.getAttribute("data-filter") === topic;
        b.classList.toggle("is-active", on);
        b.setAttribute("aria-pressed", on ? "true" : "false");
      }, group);
    }
    each("[data-filter]", function (b) {
      b.addEventListener("click", function () { apply(b.getAttribute("data-filter")); });
    }, group);
    if (count) count.textContent = items.length + " of " + items.length;
  });

  /* ---- Card tilt + cursor spotlight ---- */
  if (finePointer && !reduceMotion) {
    each(".section-card", function (card) {
      var tilt = !card.classList.contains("is-featured");
      card.addEventListener("pointermove", function (e) {
        var r = card.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width;
        var y = (e.clientY - r.top) / r.height;
        card.style.setProperty("--mx", (x * 100).toFixed(1) + "%");
        card.style.setProperty("--my", (y * 100).toFixed(1) + "%");
        if (tilt) {
          card.style.setProperty("--ry", ((x - 0.5) * 5).toFixed(2) + "deg");
          card.style.setProperty("--rx", ((0.5 - y) * 5).toFixed(2) + "deg");
        }
      });
      card.addEventListener("pointerleave", function () {
        card.style.setProperty("--rx", "0deg");
        card.style.setProperty("--ry", "0deg");
      });
    });
  }

  /* ---- Count-up numbers ---- */
  function formatCount(v, decimals) {
    return v.toLocaleString("en-US", {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals
    });
  }
  function runCount(el) {
    var target = parseFloat(el.getAttribute("data-count"));
    var decimals = parseInt(el.getAttribute("data-decimals") || "0", 10);
    var prefix = el.getAttribute("data-prefix") || "";
    var suffix = el.getAttribute("data-suffix") || "";
    if (reduceMotion) { el.textContent = prefix + formatCount(target, decimals) + suffix; return; }
    var start = null;
    var dur = 1100;
    function frame(t) {
      if (start === null) start = t;
      var k = Math.min(1, (t - start) / dur);
      var eased = 1 - Math.pow(1 - k, 3);
      el.textContent = prefix + formatCount(target * eased, decimals) + suffix;
      if (k < 1) window.requestAnimationFrame(frame);
    }
    window.requestAnimationFrame(frame);
  }
  var counters = document.querySelectorAll("[data-count]");
  if (counters.length && "IntersectionObserver" in window) {
    var countObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          runCount(entry.target);
          countObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.6 });
    Array.prototype.forEach.call(counters, function (el) { countObserver.observe(el); });
  }
})();
