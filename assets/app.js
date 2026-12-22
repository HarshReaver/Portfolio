// harver.in: menu, email, contact form, motion, live LeetCode, GoatCounter.
(function () {
  "use strict";


  // Email is assembled here so it never appears as plain text in the HTML.
  var EMAIL = ["harshkrish2323", "gmail.com"].join("@");

  function $(id) { return document.getElementById(id); }
  function store(key, val) {
    try { if (val === undefined) return localStorage.getItem(key); localStorage.setItem(key, val); } catch (e) { return null; }
  }

  // Mobile menu
  var menuBtn = document.querySelector(".menu-btn");
  var nav = $("site-nav");
  function setMenu(open) {
    if (!menuBtn) return;
    menuBtn.setAttribute("aria-expanded", String(open));
    nav.classList.toggle("open", open);
  }
  if (menuBtn && nav) {
    menuBtn.addEventListener("click", function () { setMenu(menuBtn.getAttribute("aria-expanded") !== "true"); });
    nav.addEventListener("click", function (e) { if (e.target.closest("a")) setMenu(false); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && menuBtn.getAttribute("aria-expanded") === "true") { setMenu(false); menuBtn.focus(); }
    });
  }

  // Email link and copy button
  var emailLink = $("email-link");
  if (emailLink) {
    emailLink.href = "mailto:" + EMAIL;
    $("email-text").textContent = EMAIL;
  }
  var copyBtn = $("copy-email");
  if (copyBtn) {
    copyBtn.addEventListener("click", function () {
      var status = $("copy-status");
      function done(ok) { status.textContent = ok ? "Copied. Paste it into your email app." : "Could not copy. The address is on the button."; }
      function legacyCopy() {
        var t = document.createElement("textarea");
        t.value = EMAIL; t.setAttribute("readonly", ""); t.style.position = "fixed"; t.style.opacity = "0";
        document.body.appendChild(t); t.select();
        var ok = false;
        try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
        document.body.removeChild(t); copyBtn.focus();
        done(ok);
      }
      if (navigator.clipboard && window.isSecureContext) {
        // Some embedded browsers never settle the clipboard promise, so fall back after a second.
        var settled = false;
        var timer = setTimeout(function () { if (!settled) { settled = true; legacyCopy(); } }, 1000);
        navigator.clipboard.writeText(EMAIL).then(function () {
          if (!settled) { settled = true; clearTimeout(timer); done(true); }
        }, function () {
          if (!settled) { settled = true; clearTimeout(timer); legacyCopy(); }
        });
      } else { legacyCopy(); }
    });
  }

  // Contact form (Web3Forms). Without an access key it falls back to the visitor's email app.
  var form = $("contact-form");
  if (form) {
    var errBox = $("form-error"), sendBtn = $("send-btn"), doneBox = $("form-done");
    function showError(msg) { errBox.textContent = msg; errBox.hidden = false; }
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      errBox.hidden = true;
      var fields = [form.elements.name, form.elements.email, form.elements.message], firstBad = null;
      fields.forEach(function (f) {
        var bad = !f.value.trim() || (f.type === "email" && !f.checkValidity());
        f.setAttribute("aria-invalid", bad ? "true" : "false");
        if (bad && !firstBad) firstBad = f;
      });
      if (firstBad) {
        showError(firstBad.type === "email" && firstBad.value.trim() ? "That email address looks incomplete." : "Please fill in your name, email and message.");
        firstBad.focus();
        return;
      }
      if (form.elements.botcheck.value) return; // bot filled the hidden field
      var key = form.elements.access_key.value;
      if (!key) {
        var body = form.elements.message.value + "\n\n" + form.elements.name.value + " (" + form.elements.email.value + ")";
        window.location.href = "mailto:" + EMAIL + "?subject=" + encodeURIComponent("harver.in: message") + "&body=" + encodeURIComponent(body);
        return;
      }
      sendBtn.disabled = true;
      sendBtn.textContent = "Sending...";
      var data = {};
      new FormData(form).forEach(function (v, k) { data[k] = v; });
      data.from_name = "harver.in";
      fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(data)
      }).then(function (r) { return r.json(); }).then(function (res) {
        if (!res.success) throw new Error(res.message || "failed");
        form.reset();
        form.hidden = true;
        doneBox.hidden = false;
        doneBox.focus();
      }).catch(function () {
        showError("That did not send. Oops. Check your connection and try again, or email me at " + EMAIL + ".");
      }).then(function () {
        sendBtn.disabled = false;
        sendBtn.textContent = "Send message";
      });
    });
    $("form-again").addEventListener("click", function () {
      doneBox.hidden = true;
      form.hidden = false;
      form.elements.name.focus();
    });
  }

  // ---------- Motion (all of it is skipped when the visitor asks for reduced motion) ----------
  var still = !window.matchMedia || window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var fine = window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  // Count a number up from zero. Keeps the decimals written in the HTML.
  function countUp(el, to, dec, ms) {
    if (still) { el.textContent = to.toFixed(dec); return; }
    var t0 = null;
    function step(t) {
      if (!t0) t0 = t;
      var p = Math.min(1, (t - t0) / (ms || 700)), e = 1 - Math.pow(1 - p, 4);
      el.textContent = (to * e).toFixed(dec);
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  // Name: split into letters so they can rise in, then glitch once
  var name = $("name");
  if (name && !still) {
    name.setAttribute("aria-label", name.textContent);
    name.innerHTML = name.textContent.split("").map(function (c, i) {
      return c === " " ? " " : '<span class="ch" aria-hidden="true" style="--i:' + i + '">' + c + "</span>";
    }).join("");
    name.classList.add("boot");
    name.addEventListener("pointerenter", function () {
      name.classList.remove("zap"); void name.offsetWidth; name.classList.add("zap");
    });
  }

  // Things that animate when they scroll into view: panels, headings, bars, counters
  var watch = document.querySelectorAll(".reveal, h2.cap, .bars, [data-count]");
  function show(el) {
    el.classList.add("in");
    if (el.hasAttribute("data-count")) countUp(el, parseFloat(el.getAttribute("data-count")), +(el.getAttribute("data-dec") || 0));
  }
  if ("IntersectionObserver" in window && !still) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { show(en.target); io.unobserve(en.target); } });
    }, { rootMargin: "0px 0px 10% 0px" }); // start just before a panel scrolls in, so it is ready on arrival
    watch.forEach(function (el) { io.observe(el); });
  } else {
    watch.forEach(show);
  }

  // Scroll: progress bar and skyline parallax
  var progressBar = document.querySelector(".progress"), art = document.querySelector(".cover-art"), coverText = document.querySelector(".cover-text");
  var ticking = false;
  function onScroll() {
    ticking = false;
    var y = window.scrollY, max = document.documentElement.scrollHeight - innerHeight;
    if (progressBar) progressBar.style.transform = "scaleX(" + (max > 0 ? y / max : 0) + ")";
    if (!still && y < innerHeight * 1.5) {
      if (art) art.style.transform = "translateY(" + (y * -0.12) + "px) scale(" + (1 + y / 2500) + ")";
      if (coverText) coverText.style.transform = "translateY(" + (y * 0.25) + "px)";
      if (coverText) coverText.style.opacity = String(Math.max(0, 1 - y / (innerHeight * 0.9)));
    }
  }
  addEventListener("scroll", function () { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  onScroll();

  // Artwork motion: the hero cast drifts with scroll and the mouse, the descent path draws itself
  // through the Models section, and the katakana in Off duty drifts slower than the page.
  var cast = [].slice.call(document.querySelectorAll(".c")), depth = [0.35, 0.6, 0.25, 0.5, 0.42];
  var land = document.querySelector(".loss-land"), gdPts = land ? [].slice.call(land.querySelectorAll(".gd-pt")) : [];
  var kana = document.querySelector(".kana"), offSec = $("offclock");
  var mx = 0, my = 0, artTick = false;
  function artFrame() {
    artTick = false;
    var y = window.scrollY;
    cast.forEach(function (c, i) {
      var d = depth[i % depth.length];
      c.style.setProperty("--x", (mx * d * 30).toFixed(1) + "px");
      c.style.setProperty("--y", (-y * d + my * d * 20).toFixed(1) + "px");
    });
    if (land) {
      var r = land.parentNode.getBoundingClientRect();
      var p = Math.max(0, Math.min(1, (innerHeight * 0.85 - r.top) / (r.height * 0.6)));
      land.style.setProperty("--p", p.toFixed(3));
      gdPts.forEach(function (pt) { pt.classList.toggle("on", p >= parseFloat(pt.style.getPropertyValue("--i")) - 0.001); });
    }
    if (kana && offSec) kana.style.setProperty("--ky", ((innerHeight - offSec.getBoundingClientRect().top) * -0.12).toFixed(1) + "px");
  }
  function artQueue() { if (!artTick) { artTick = true; requestAnimationFrame(artFrame); } }
  if (!still) {
    addEventListener("scroll", artQueue, { passive: true });
    addEventListener("resize", artQueue);
    if (fine) addEventListener("pointermove", function (e) { mx = e.clientX / innerWidth - 0.5; my = e.clientY / innerHeight - 0.5; artQueue(); }, { passive: true });
    artFrame();
  }

  // Pointer effects, only with a mouse: screenshot frames tilt, buttons lean toward the cursor
  if (fine && !still) {
    document.querySelectorAll(".frame").forEach(function (fr) {
      fr.addEventListener("pointermove", function (e) {
        var r = fr.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
        fr.style.transform = "perspective(900px) rotateY(" + (x * 7) + "deg) rotateX(" + (-y * 7) + "deg) translateY(-4px)";
      });
      fr.addEventListener("pointerleave", function () { fr.style.transform = ""; });
    });
    document.querySelectorAll(".btn").forEach(function (b) {
      b.addEventListener("pointermove", function (e) {
        var r = b.getBoundingClientRect();
        b.style.translate = ((e.clientX - r.left - r.width / 2) * 0.18) + "px " + ((e.clientY - r.top - r.height / 2) * 0.3) + "px";
      });
      b.addEventListener("pointerleave", function () { b.style.translate = ""; });
    });
  }

  // ---------- Live LeetCode count ----------
  // Two public mirrors of LeetCode's own numbers (LeetCode itself blocks browser requests), then the last known count.
  var lcText = $("lc-text"), lcNote = $("lc-note");
  if (lcText) {
    var FALLBACK = { total: 211, easy: 132, medium: 73, hard: 6 };
    var sources = [
      ["https://leetcode-api-faisalshohag.vercel.app/HarshVVVV", function (d) { return { total: d.totalSolved, easy: d.easySolved, medium: d.mediumSolved, hard: d.hardSolved }; }],
      ["https://alfa-leetcode-api.onrender.com/HarshVVVV/solved", function (d) { return { total: d.solvedProblem, easy: d.easySolved, medium: d.mediumSolved, hard: d.hardSolved }; }]
    ];
    var paint = function (v, live) {
      lcText.innerHTML = '<span class="lc-num">' + v.total + "</span> problems solved (" +
        v.easy + " easy, " + v.medium + " medium, " + v.hard + " hard).";
      lcNote.textContent = live ? "Live from LeetCode." : "LeetCode did not answer, so this is the last count (22 Nov 2026).";
      lcNote.className = "lc-note" + (live ? " is-live" : "");
      var num = lcText.querySelector(".lc-num");
      num.setAttribute("data-count", v.total);
      if (io && !still) io.observe(num); // counts up when it scrolls into view
    };
    var tryNext = function (i) {
      if (i >= sources.length || !window.fetch) { paint(FALLBACK, false); return; }
      var done = false;
      var timer = setTimeout(function () { if (!done) { done = true; tryNext(i + 1); } }, 7000);
      fetch(sources[i][0]).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
        .then(function (d) {
          var v = sources[i][1](d);
          if (done) return;
          done = true; clearTimeout(timer);
          if (typeof v.total === "number") paint(v, true); else tryNext(i + 1);
        })
        .catch(function () { if (!done) { done = true; clearTimeout(timer); tryNext(i + 1); } });
    };
    tryNext(0);
  }

  // Visitor stats with GoatCounter: no cookies, so no consent bar, and every visit counts.
  // Only on the live site, so local previews stay out of the numbers.
  if (location.hostname === "harver.in" || location.hostname === "www.harver.in") {
    var gc = document.createElement("script");
    gc.async = true;
    gc.src = "https://gc.zgo.at/count.v4.js"; gc.integrity = "sha384-nRw6qfbWyJha9LhsOtSb2YJDyZdKvvCFh0fJYlkquSFjUxp9FVNugbfy8q1jdxI+"; gc.crossOrigin = "anonymous";
    gc.setAttribute("data-goatcounter", "https://harver.goatcounter.com/count");
    document.head.appendChild(gc);
  }

  // Google Analytics 4 on top, only for visitors who press "Accept all" in the cookie banner.
  var GA_ID = "G-LHD2E6JC1V", CONSENT_KEY = "harver-cookies";
  var banner = $("cookie-banner"), cookieBtn = $("cookie-settings");
  function loadGA() {
    if (location.hostname !== "harver.in" && location.hostname !== "www.harver.in") return;
    if (window.gtag) return;
    var s = document.createElement("script");
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtag/js?id=" + GA_ID;
    document.head.appendChild(s);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag("js", new Date());
    window.gtag("config", GA_ID);
  }
  function showBar(on) { // while the bar is open, pad the page so it never covers the footer
    banner.hidden = !on;
    if (!on) banner.classList.remove("cookie-flash");
    document.body.style.paddingBottom = on ? banner.offsetHeight + "px" : "";
  }
  function choose(val) {
    store(CONSENT_KEY, val);
    showBar(false);
    if (val === "all") loadGA();
    else if (window.gtag) location.reload(); // drop the tracker that is already loaded
  }
  if (banner) {
    var saved = store(CONSENT_KEY);
    if (saved === "all") loadGA();
    else if (saved !== "essential") showBar(true);
    window.addEventListener("resize", function () { if (!banner.hidden) showBar(true); });
    $("cookie-accept").addEventListener("click", function () { choose("all"); });
    $("cookie-essential").addEventListener("click", function () { choose("essential"); });
    cookieBtn.addEventListener("click", function () {
      var wasOpen = !banner.hidden;
      showBar(true);
      $("cookie-accept").focus();
      if (wasOpen) { // already open: make the answer visible instead of doing nothing
        banner.classList.remove("cookie-flash"); void banner.offsetWidth; banner.classList.add("cookie-flash");
      }
    });
  }

  // Privacy links open the note in the footer.
  document.querySelectorAll('a[href="#privacy"]').forEach(function (a) {
    a.addEventListener("click", function () { var d = $("privacy"); if (d) d.open = true; });
  });

  // Off duty: how much Binge Log's public list holds and its latest title, built with text nodes only (no HTML from outside).
  (function () {
    var box = $("anime-live");
    if (!box || !window.fetch) return;
    var MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
    fetch("https://binge.harver.in/data/list.json", { credentials: "omit", referrerPolicy: "no-referrer" })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (d) {
        if (!d || !d.items) return;
        // Watched in full: seen to the end, or up to the newest season. Shows seen in parts do not count (childhood anime with the
        // green mark, Cartoons, Kids' TV, Discovery and Nat Geo) unless their note says "Watched all of it". Anime movies are movies.
        var tally = $("watched-live"), n = { movies: 0, series: 0, anime: 0 }, KIND = { film: "movies", movie: "movies", web: "series", anime: "anime" }, PARTS = { cartoons: 1, kids: 1, factual: 1 };
        d.items.forEach(function (i) {
          var inParts = (i.mark || PARTS[i.group]) && !/^watched all of it/i.test(i.note || "");
          if ((i.status === "watched" || i.status === "ongoing") && !inParts && KIND[i.kind]) n[KIND[i.kind]]++;
        });
        if (tally && n.movies && n.series && n.anime) {
          var nums = document.createElement("b");
          nums.textContent = n.movies.toLocaleString("en-US") + "\u00a0movies, " + n.series.toLocaleString("en-US") + "\u00a0series, " + n.anime.toLocaleString("en-US") + "\u00a0anime";
          tally.textContent = "Watched in full: ";
          tally.appendChild(nums);
          tally.appendChild(document.createTextNode("."));
          tally.hidden = false;
        }
        var now = d.items.filter(function (i) { return i.status === "watching"; })[0];
        var done = d.items.filter(function (i) { return i.status === "watched" && i.to; })
          .sort(function (a, b) { return a.to < b.to ? 1 : -1; })[0];
        var pick = now || done;
        if (!pick || !pick.title) return;
        var b = document.createElement("b");
        b.textContent = String(pick.title).slice(0, 120);
        box.textContent = now ? "Watching now: " : "Last finished: ";
        box.appendChild(b);
        var p = now ? [] : String(pick.to).split("-");
        box.appendChild(document.createTextNode(p[1] ? ", " + MONTHS[+p[1] - 1] + " " + p[0] + "." : "."));
        box.hidden = false;
      })
      .catch(function () { /* stays hidden */ });
  })();

  // First visit: an achievement slides in shortly after the page lands, stays a few seconds, then leaves.
  // Shown once per browser. A scroll, wheel or swipe sends it away early, but only after it has been readable for a moment.
  (function () {
    var box = $("peak"), KEY = "harver-peak";
    if (!box) return;
    var seen = null;
    try { seen = localStorage.getItem(KEY); } catch (e) {}
    if (seen) return;
    var shown = false, shownAt = 0, hideT;
    function hide() {
      if (!shown) return;
      shown = false; clearTimeout(hideT);
      box.classList.remove("in"); box.classList.add("out");
      setTimeout(function () { box.hidden = true; box.classList.remove("out"); }, 320);
    }
    function early() { if (shown && performance.now() - shownAt > 1200) hide(); }
    setTimeout(function () {
      box.hidden = false; void box.offsetWidth; box.classList.add("in");
      shown = true; shownAt = performance.now();
      try { localStorage.setItem(KEY, "1"); } catch (e) {}
      hideT = setTimeout(hide, 5000);
      ["scroll", "wheel", "touchmove"].forEach(function (ev) { addEventListener(ev, early, { passive: true }); });
    }, 1200);
  })();
})();
