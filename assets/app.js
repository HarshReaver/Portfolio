// harver.in: menu, email, contact form, panel print-in, analytics consent.
(function () {
  "use strict";

  // Google Analytics 4 measurement ID. Empty = no analytics and no cookie bar.
  var GA_ID = "G-LHD2E6JC1V";
  var LIVE_HOST = "harver.in";
  var CONSENT_KEY = "harver-analytics";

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
        showError("That did not send. Check your connection and try again, or email me at " + EMAIL + ".");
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

  // Panels print in once as they scroll into view
  var panels = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
    }, { rootMargin: "0px 0px -8% 0px" });
    panels.forEach(function (p) { io.observe(p); });
  } else {
    panels.forEach(function (p) { p.classList.add("in"); });
  }

  // Analytics: only with an ID, only after "yes", only on the live host
  var bar = $("consent"), settings = $("cookie-settings");
  function loadGA() {
    if (!GA_ID || location.hostname !== LIVE_HOST || window.gtag) return;
    var s = document.createElement("script");
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtag/js?id=" + GA_ID;
    document.head.appendChild(s);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag("js", new Date());
    window.gtag("config", GA_ID);
  }
  function choose(val) {
    store(CONSENT_KEY, val);
    bar.hidden = true;
    if (val === "yes") loadGA();
    else if (window.gtag) location.reload(); // drop the already loaded tracker
  }
  if (GA_ID && bar) {
    settings.hidden = false;
    var choice = store(CONSENT_KEY);
    if (choice === "yes") loadGA();
    else if (choice !== "no") bar.hidden = false;
    $("consent-yes").addEventListener("click", function () { choose("yes"); });
    $("consent-no").addEventListener("click", function () { choose("no"); });
    settings.addEventListener("click", function () { bar.hidden = false; $("consent-yes").focus(); });
  }
})();
