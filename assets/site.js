/* Optivus sitewide script: analytics loader + Optivus Newsletter signup.
   ---------------------------------------------------------------------
   ANALYTICS: paste your IDs below. Anything left "" is not loaded.
   Microsoft Clarity is already installed inline in each page's <head>.
   For company-level visitor identification (Snitcher, Dealfront, RB2B), paste the
   vendor's snippet at the very bottom of this file.
   After turning any of these on, the privacy policy already discloses them. */
(function () {
  var CONFIG = {
    ga4Id: "",              // Leave empty: GA4 runs through Google Tag Manager (GTM-TMNCNPFD) in each page's <head>
    linkedinPartnerId: "",  // LinkedIn Insight Tag partner ID, e.g. "1234567"
    // PRIMARY: Google Apps Script web app (WebsiteLeads.gs in the "spark leads" sheet). Paste its /exec URL.
    leadsAppScriptUrl: "https://script.google.com/macros/s/AKfycbxtKEagOwZqv6qh88WH_kPB8gI7PMbtdR-yBliC4v1qmgCF_hWyqLcHF8oJci-Zlzohtw/exec",
    // FALLBACK while the URL above is empty: signups are emailed to Dean through FormSubmit.
    signupEndpoint: "https://formsubmit.co/ajax/dean.reid@optivusprof.ca"
  };

  function addScript(src, attrs) {
    var s = document.createElement("script");
    s.async = true; s.src = src;
    if (attrs) for (var k in attrs) s.setAttribute(k, attrs[k]);
    document.head.appendChild(s);
    return s;
  }

  // ---- Google Analytics 4
  if (CONFIG.ga4Id) {
    addScript("https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(CONFIG.ga4Id));
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag("js", new Date());
    window.gtag("config", CONFIG.ga4Id);
  }

  // ---- LinkedIn Insight Tag (retargeting + company demographics)
  if (CONFIG.linkedinPartnerId) {
    window._linkedin_partner_id = CONFIG.linkedinPartnerId;
    window._linkedin_data_partner_ids = window._linkedin_data_partner_ids || [];
    window._linkedin_data_partner_ids.push(CONFIG.linkedinPartnerId);
    if (!window.lintrk) {
      window.lintrk = function (a, b) { window.lintrk.q.push([a, b]); };
      window.lintrk.q = [];
    }
    addScript("https://snap.licdn.com/li.lms-analytics/insight.min.js");
  }

  // ---- Conversion events for any tool that is on
  function track(name) {
    // Google Tag Manager (GTM-TMNCNPFD) picks these up as Custom Event triggers.
    try { (window.dataLayer = window.dataLayer || []).push({ event: name, page_path: location.pathname }); } catch (e) {}
    try { if (window.clarity) window.clarity("event", name); } catch (e) {}
    // LinkedIn conversions are set up in Campaign Manager as URL-based rules, not from here.
  }
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("a[href]");
    if (!a) return;
    var h = a.getAttribute("href") || "";
    if (h.indexOf("calendar.app.google") > -1 || h.indexOf("calendar.google.com") > -1) track("book_call_click");
    else if (h.indexOf("revenue-leak-review") > -1) track("leak_review_click");
    else if (h.indexOf("revenue-engine-audit") > -1) track("audit_click");
  });

  // ---- Optivus Newsletter signup (injected above the footer on every page)
  var css = ".rlb{background:#0B1220;border-top:1px solid rgba(52,211,153,.18);padding:44px 24px;}" +
    ".rlb-in{max-width:980px;margin:0 auto;display:grid;grid-template-columns:1.1fr 1fr;gap:32px;align-items:center;}" +
    ".rlb .rlb-in h2.rlb-title{font-family:inherit !important;font-size:24px !important;line-height:1.2 !important;color:#fff !important;margin:0 0 8px !important;border:none !important;padding:0 !important;font-weight:700 !important;letter-spacing:-0.01em !important;text-transform:none !important;background:none !important;}" +
    ".rlb .rlb-in p{color:rgba(255,255,255,.78) !important;font-size:15px !important;line-height:1.6 !important;margin:0 !important;}" +
    ".rlb form{display:grid;grid-template-columns:1fr 1fr;gap:10px;}" +
    ".rlb input{font:inherit;font-size:15px;padding:12px 14px;border-radius:6px;border:1px solid rgba(255,255,255,.22);background:rgba(255,255,255,.06);color:#fff;min-width:0;}" +
    ".rlb input::placeholder{color:rgba(255,255,255,.5);}" +
    ".rlb button{grid-column:1/-1;font:inherit;font-weight:700;font-size:13px;letter-spacing:.08em;text-transform:uppercase;padding:13px 18px;border:0;border-radius:6px;background:#10B981;color:#fff;cursor:pointer;}" +
    ".rlb button:hover{background:#065F46;}" +
    ".rlb .rlb-in small{grid-column:1/-1;display:block;color:rgba(255,255,255,.68) !important;font-size:12px !important;line-height:1.5 !important;}" +
    ".rlb .rlb-in p.rlb-ok{grid-column:1/-1;color:#34D399 !important;font-weight:600 !important;font-size:15px !important;}" +
    "@media(max-width:760px){.rlb-in{grid-template-columns:1fr;gap:20px;}.rlb form{grid-template-columns:1fr;}}";

  function mountSignup() {
    var footer = document.querySelector("footer");
    if (!footer || document.querySelector(".rlb")) return;
    var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);
    var sec = document.createElement("section");
    sec.className = "rlb"; sec.setAttribute("aria-label", "Subscribe to the Optivus Newsletter");
    sec.innerHTML =
      '<div class="rlb-in"><div><h2 class="rlb-title">Subscribe to the Optivus Newsletter</h2>' +
      '<p>One practical idea a month on finding and fixing the revenue leaks in your go-to-market. Written for founders and CEOs of growing B2B companies. Three minutes to read.</p></div>' +
      '<form novalidate><input name="name" type="text" autocomplete="given-name" placeholder="First name" aria-label="First name">' +
      '<input name="email" type="email" autocomplete="email" placeholder="Work email" aria-label="Work email" required>' +
      '<input name="website" type="text" tabindex="-1" autocomplete="off" aria-hidden="true" style="position:absolute;left:-9999px;width:1px;height:1px;opacity:0">' +
      '<button type="submit">Subscribe</button>' +
      '<small>By subscribing you agree to receive the Optivus Newsletter by email once a month from Dean Reid, Optivus (2836609 Alberta Ltd.), 240 Montclair Place, Cochrane, AB T4C 0A8, dean.reid@optivusprof.ca. Unsubscribe any time. <a href="privacy-policy.html" style="color:inherit;text-decoration:underline">Privacy</a></small></form></div>';
    footer.parentNode.insertBefore(sec, footer);
    var form = sec.querySelector("form");
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var email = form.email.value.trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { form.email.focus(); form.email.style.borderColor = "#10B981"; return; }
      var btn = form.querySelector("button"); btn.disabled = true; btn.textContent = "Sending...";
      var data = {
        _subject: "[Optivus lead] Newsletter: " + email,
        _template: "table", _captcha: "false", _replyto: email,
        name: form.name.value.trim(), email: email,
        source: "Optivus Newsletter signup", page: location.href,
        consent: "Express consent via signup form, " + new Date().toISOString()
      };
      // Machine-readable copy for the n8n -> Optivus Local CRM workflow (base64 JSON between markers).
      try {
        data.crm_data = "CRM1:" + btoa(unescape(encodeURIComponent(JSON.stringify({
          type: "newsletter_signup", name: data.name, email: email, page: data.page,
          newsletter: true, consent: data.consent, submittedAt: new Date().toISOString()
        })))) + ":CRM1";
      } catch (err) {}
      function done() {
        form.innerHTML = '<p class="rlb-ok">Thanks for subscribing. Your first Optivus Newsletter arrives next month.</p>';
        track("newsletter_signup");
      }
      var useScript = /^https:\/\/script\.google\.com\//.test(CONFIG.leadsAppScriptUrl || "");
      var req = useScript
        ? fetch(CONFIG.leadsAppScriptUrl, {
            method: "POST", mode: "no-cors", headers: { "Content-Type": "text/plain;charset=utf-8" },
            body: JSON.stringify({ type: "newsletter_signup", name: data.name, email: email, consent: data.consent,
                                   page: data.page, submittedAt: new Date().toISOString(),
                                   website: form.website ? form.website.value : "" })
          }).then(function () { done(); })
        : fetch(CONFIG.signupEndpoint, {
            method: "POST", headers: { "Content-Type": "application/json", "Accept": "application/json" },
            body: JSON.stringify(data)
          }).then(function (r) { if (r.ok) done(); else throw new Error("bad status"); });
      req.catch(function () {
        btn.disabled = false; btn.textContent = "Subscribe";
        var m = form.querySelector(".rlb-err") || document.createElement("small");
        m.className = "rlb-err"; m.style.color = "#10B981";
        m.innerHTML = 'That did not go through. Email <a href="mailto:dean.reid@optivusprof.ca?subject=Subscribe%20to%20the%20Optivus%20Newsletter" style="color:inherit">dean.reid@optivusprof.ca</a> and I will add you.';
        form.appendChild(m);
      });
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mountSignup);
  else mountSignup();
})();


/* ==========================================================================
   OPTIVUS BOOKING CALENDAR (sitewide)
   --------------------------------------------------------------------------
   Replaces Google's own pop-up (which rendered transparent over the dark
   site and had no close button) with an Optivus pop-up:
     - solid WHITE panel, so the calendar is always readable
     - visible close (X) button, plus Esc key and click-outside to close
     - focus returns to the button the visitor clicked
   It also provides the `calendar.schedulingButton.load()` call that the
   pages already use, so the nav buttons keep working unchanged.
   Any link to calendar.app.google opens this pop-up instead of a new tab.
   To change the calendar, edit BOOKING_URL below (one place, whole site).
   See BOOKING-CALENDAR.md for the full write-up.
   ========================================================================== */
(function () {
  var BOOKING_URL = "https://calendar.google.com/calendar/appointments/schedules/AcZssZ0vwcmmCRjR0JZoEVRIWoZq0R1xyJqWu90X9AHkEg8M-2rTOXRbfgdyETWvncK4DjOvUsf9_0EJ?gv=true";
  var SHORT_URL_MATCH = "calendar.app.google";
  // Qualifying step: a short form shows before the calendar. Answers go to the "spark leads" Apps Script
  // (type "booking_request") and are emailed to Dean through FormSubmit. Set ASK_FIRST to false to turn it off.
  var ASK_FIRST = true;
  var LEADS_URL = "https://script.google.com/macros/s/AKfycbxtKEagOwZqv6qh88WH_kPB8gI7PMbtdR-yBliC4v1qmgCF_hWyqLcHF8oJci-Zlzohtw/exec";
  var EMAIL_URL = "https://formsubmit.co/ajax/dean.reid@optivusprof.ca";
  var overlay, frame, closeBtn, lastFocus;

  var css = ""
    + "#optivus-book{position:fixed;inset:0;z-index:2147483000;display:none;align-items:center;justify-content:center;padding:24px;background:rgba(15,23,42,.72);}"
    + "#optivus-book.open{display:flex;}"
    + "#optivus-book .ob-panel{position:relative;display:flex;flex-direction:column;width:100%;max-width:980px;height:min(90vh,800px);background:#fff;color:#0F172A;border-radius:14px;overflow:hidden;box-shadow:0 24px 80px rgba(0,0,0,.45);}"
    + "#optivus-book .ob-bar{display:flex;align-items:center;gap:12px;padding:10px 12px 10px 20px;background:#fff;border-bottom:1px solid #E2E8F0;flex-shrink:0;}"
    + "#optivus-book .ob-title{font:700 15px/1.2 Inter,system-ui,sans-serif;color:#0F172A;margin-right:auto;}"
    + "#optivus-book .ob-new{font:600 13px/1 Inter,system-ui,sans-serif;color:#0F766E;text-decoration:underline;white-space:nowrap;}"
    + "#optivus-book .ob-close{display:flex;align-items:center;justify-content:center;width:40px;height:40px;border:2px solid #10B981;border-radius:50%;background:#fff;color:#0F172A;font:700 18px/1 Inter,system-ui,sans-serif;cursor:pointer;flex-shrink:0;}"
    + "#optivus-book .ob-close:hover{background:#10B981;}"
    + "#optivus-book .ob-close:focus-visible,#optivus-book .ob-new:focus-visible{outline:3px solid #0F172A;outline-offset:2px;}"
    + "#optivus-book .ob-body{position:relative;flex:1;background:#fff;}"
    + "#optivus-book .ob-load{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font:500 14px Inter,system-ui,sans-serif;color:#475569;}"
    + "#optivus-book iframe{position:relative;width:100%;height:100%;border:0;background:#fff;display:block;}"
    + "body.ob-lock{overflow:hidden;}"
    + "#optivus-book .ob-q{position:absolute;inset:0;overflow:auto;padding:28px 32px;font:400 15px/1.5 Inter,system-ui,sans-serif;color:#0F172A;}"
    + "#optivus-book .ob-q h3{font:700 22px/1.25 Inter,system-ui,sans-serif;margin:0 0 6px;}"
    + "#optivus-book .ob-q p.ob-sub{margin:0 0 20px;color:#475569;}"
    + "#optivus-book .ob-q form{display:grid;grid-template-columns:1fr 1fr;gap:14px 16px;max-width:760px;}"
    + "#optivus-book .ob-q label{display:flex;flex-direction:column;gap:6px;font-weight:600;font-size:13px;}"
    + "#optivus-book .ob-q label.full{grid-column:1/-1;}"
    + "#optivus-book .ob-q input,#optivus-book .ob-q select,#optivus-book .ob-q textarea{font:400 15px Inter,system-ui,sans-serif;padding:11px 12px;border:1px solid #CBD5E1;border-radius:8px;background:#fff;color:#0F172A;}"
    + "#optivus-book .ob-q textarea{min-height:84px;resize:vertical;}"
    + "#optivus-book .ob-q .ob-go{grid-column:1/-1;justify-self:start;font:700 14px Inter,system-ui,sans-serif;padding:13px 22px;border:0;border-radius:999px;background:#10B981;color:#fff;cursor:pointer;}"
    + "#optivus-book .ob-q .ob-go:hover{background:#065F46;}"
    + "#optivus-book .ob-q .ob-fine{grid-column:1/-1;font-size:12px;color:#64748B;margin:0;}"
    + "#optivus-book .ob-q .ob-skip{color:#0F766E;text-decoration:underline;background:none;border:0;padding:0;font:inherit;cursor:pointer;}"
    + "#optivus-book .ob-q .ob-err{color:#B91C1C;font-weight:600;}"
    + "@media (max-width:640px){#optivus-book{padding:0;}#optivus-book .ob-panel{max-width:none;height:100%;border-radius:0;}#optivus-book .ob-q{padding:20px;}#optivus-book .ob-q form{grid-template-columns:1fr;}}";

  function build() {
    if (overlay) return;
    var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);
    overlay = document.createElement("div");
    overlay.id = "optivus-book";
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-modal", "true");
    overlay.setAttribute("aria-label", "Book a call with Dean Reid");
    overlay.innerHTML =
      '<div class="ob-panel">'
      + '<div class="ob-bar"><span class="ob-title">Book a call with Dean Reid</span>'
      + '<a class="ob-new ob-req" href="contact.html#request">Send a request instead</a>'
      + '<a class="ob-new ob-tab" href="' + BOOKING_URL + '" target="_blank" rel="noopener">Open in a new tab</a>'
      + '<button type="button" class="ob-close" aria-label="Close booking calendar">&#x2715;</button></div>'
      + '<div class="ob-body"><div class="ob-load">Loading calendar&hellip;</div></div>'
      + '</div>';
    document.body.appendChild(overlay);
    closeBtn = overlay.querySelector(".ob-close");
    closeBtn.addEventListener("click", close);
    overlay.addEventListener("click", function (e) { if (e.target.classList && e.target.classList.contains("ob-req")) close(); });
    overlay.addEventListener("mousedown", function (e) { if (e.target === overlay) close(); });
    document.addEventListener("keydown", function (e) {
      if (!overlay.classList.contains("open")) return;
      if (e.key === "Escape") { e.preventDefault(); close(); }
      if (e.key === "Tab") {  // keep keyboard focus inside the pop-up
        var f = overlay.querySelectorAll("a[href],button,iframe,input:not([tabindex='-1']),select,textarea");
        var first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
  }

  function asked() { try { return sessionStorage.getItem("ob_asked") === "1"; } catch (e) { return false; } }
  function markAsked() { try { sessionStorage.setItem("ob_asked", "1"); } catch (e) {} }

  function showQuestions() {
    var body = overlay.querySelector(".ob-body");
    if (body.querySelector(".ob-q")) return;
    overlay.querySelectorAll(".ob-new").forEach(function (x) { x.style.display = "none"; });
    var l = body.querySelector(".ob-load"); if (l) l.style.display = "none";
    var q = document.createElement("div"); q.className = "ob-q";
    q.innerHTML =
      '<h3>A few quick questions first</h3>'
      + '<p class="ob-sub">So the call is useful from the first minute. Takes about a minute, then you pick a time. Dean replies to every request within one business day.</p>'
      + '<form novalidate>'
      + '<label>Your name<input name="name" autocomplete="name" required></label>'
      + '<label>Work email<input name="email" type="email" autocomplete="email" required></label>'
      + '<label>Company<input name="company" autocomplete="organization" required></label>'
      + '<label>Company website<input name="site" autocomplete="url" placeholder="example.com"></label>'
      + '<label>Annual revenue<select name="revenue" required><option value="">Choose one</option><option>Under $2M</option><option>$2M to $5M</option><option>$5M to $10M</option><option>Over $10M</option></select></label>'
      + '<label>Monthly marketing spend, including agencies<select name="spend"><option value="">Choose one</option><option>Under $5K</option><option>$5K to $15K</option><option>$15K to $50K</option><option>Over $50K</option><option>Not sure</option></select></label>'
      + '<label class="full">How did you hear about Optivus?<select name="heard"><option value="">Choose one</option><option>Google or another search engine</option><option>An AI assistant (ChatGPT, Claude, Gemini, Copilot)</option><option>LinkedIn</option><option>Referral from someone I know</option><option>An agency partner</option><option>Other</option></select></label>'
      + '<label class="full">What is the biggest thing holding growth back?<textarea name="problem"></textarea></label>'
      + '<input name="website" tabindex="-1" autocomplete="off" aria-hidden="true" style="position:absolute;left:-9999px;width:1px;height:1px;opacity:0">'
      + '<button type="submit" class="ob-go">Continue to the calendar &rarr;</button>'
      + '<p class="ob-fine">Dean reads every answer before the call. Your details are used only to prepare for it. <a href="privacy-policy.html" target="_blank" rel="noopener">Privacy</a>. Rather not use the calendar? <a href="contact.html#request" class="ob-req">Send a request instead</a>. Already spoken with Dean? <button type="button" class="ob-skip">Go straight to the calendar</button>.</p>'
      + '</form>';
    body.appendChild(q);
    var form = q.querySelector("form");
    q.querySelector(".ob-skip").addEventListener("click", function () { markAsked(); showCalendar(); });
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var bad = null;
      ["name", "email", "company", "revenue"].forEach(function (k) {
        var el = form[k]; var v = (el.value || "").trim();
        var ok = v && (k !== "email" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v));
        el.style.borderColor = ok ? "" : "#B91C1C"; if (!ok && !bad) bad = el;
      });
      if (bad) { bad.focus(); return; }
      var d = {
        type: "booking_request", name: form.name.value.trim(), email: form.email.value.trim(),
        company: form.company.value.trim(), companyWebsite: form.site.value.trim(),
        revenue: form.revenue.value, marketingSpend: form.spend.value, problem: form.problem.value.trim(), heard: form.heard.value,
        page: location.href, submittedAt: new Date().toISOString(), website: form.website.value
      };
      try { fetch(LEADS_URL, { method: "POST", mode: "no-cors", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(d) }); } catch (err) {}
      try {
        fetch(EMAIL_URL, { method: "POST", headers: { "Content-Type": "application/json", "Accept": "application/json" },
          body: JSON.stringify({ _subject: "[Optivus lead] Growth Conversation request: " + d.company + " (" + d.revenue + ")",
            _template: "table", _captcha: "false", _replyto: d.email, name: d.name, email: d.email, company: d.company,
            company_website: d.companyWebsite, revenue: d.revenue, monthly_marketing_spend: d.marketingSpend,
            biggest_problem: d.problem, heard_about_us: d.heard, page: d.page, _honey: d.website }) });
      } catch (err) {}
      try { (window.dataLayer = window.dataLayer || []).push({ event: "booking_form_submit", revenue_band: d.revenue, lead_source: d.heard }); } catch (err) {}
      markAsked(); showCalendar();
    });
    var first = form.querySelector("input"); if (first) first.focus();
  }

  function showCalendar() {
    var body = overlay.querySelector(".ob-body");
    var q = body.querySelector(".ob-q"); if (q) q.parentNode.removeChild(q);
    overlay.querySelectorAll(".ob-new").forEach(function (x) { x.style.display = ""; });
    if (!frame) {
      var l = body.querySelector(".ob-load"); if (l) l.style.display = "";
      frame = document.createElement("iframe");
      frame.src = BOOKING_URL;
      frame.title = "Book a call with Dean Reid";
      frame.setAttribute("allow", "payment");
      frame.addEventListener("load", function () {
        var l2 = overlay.querySelector(".ob-load"); if (l2) l2.style.display = "none";
      });
      body.appendChild(frame);
    }
  }

  function open(trigger) {
    build();
    lastFocus = trigger || document.activeElement;
    if (ASK_FIRST && !asked()) {
      showQuestions();
      overlay.classList.add("open");
      document.body.classList.add("ob-lock");
      try { if (window.dataLayer) window.dataLayer.push({ event: "booking_modal_open" }); } catch (e) {}
      return;
    }
    if (!frame) {  // load Google's booking page once, on first open
      frame = document.createElement("iframe");
      frame.src = BOOKING_URL;
      frame.title = "Book a call with Dean Reid";
      frame.setAttribute("allow", "payment");
      frame.addEventListener("load", function () {
        var l = overlay.querySelector(".ob-load"); if (l) l.style.display = "none";
      });
      overlay.querySelector(".ob-body").appendChild(frame);
    }
    overlay.classList.add("open");
    document.body.classList.add("ob-lock");
    closeBtn.focus();
    try { if (window.dataLayer) window.dataLayer.push({ event: "booking_modal_open" }); } catch (e) {}
  }

  function close() {
    if (!overlay) return;
    overlay.classList.remove("open");
    document.body.classList.remove("ob-lock");
    if (lastFocus && lastFocus.focus) { try { lastFocus.focus(); } catch (e) {} }
  }

  /* Any link to the calendar opens the pop-up. Ctrl/Cmd/Shift-click still opens a new tab. */
  document.addEventListener("click", function (e) {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var a = e.target.closest && e.target.closest("a[href]");
    if (!a || a.closest("#optivus-book")) return;
    var h = a.getAttribute("href") || "";
    if (h.indexOf(SHORT_URL_MATCH) === -1 && h.indexOf("calendar.google.com/calendar/appointments") === -1) return;
    e.preventDefault();
    open(a);
  });

  /* Drop-in replacement for Google's calendar.schedulingButton.load(), used by the page templates. */
  function loadButton(opts) {
    opts = opts || {};
    var t = opts.target, a = document.createElement("a");
    a.href = opts.url || BOOKING_URL;
    a.target = "_blank"; a.rel = "noopener";
    a.textContent = opts.label || "Book a Call";
    a.setAttribute("data-optivus-book", "1");
    if (a.textContent === "Book a Call" && t && t.tagName === "SCRIPT") a.id = "onav-cta";                 // nav button (styled by page CSS)
    else if (a.textContent === "Book a Discovery Call" && t && t.tagName === "SCRIPT") a.id = "onav-drw-cta"; // mobile drawer button
    else a.style.cssText = "display:inline-flex;align-items:center;padding:12px 22px;border-radius:999px;font:700 14px Inter,system-ui,sans-serif;text-decoration:none;color:#0F1A24;background:" + (opts.color || "#10B981") + ";";
    if (!t) return;
    if (t.tagName === "SCRIPT" && t.parentNode) t.parentNode.insertBefore(a, t); else t.appendChild(a);
  }
  window.calendar = window.calendar || {};
  window.calendar.schedulingButton = { load: loadButton };
  window.optivusBook = open;  // any custom button can call optivusBook()
})();


/* ==========================================================================
   REQUEST FORM (contact.html#request)
   A plain form with no CAPTCHA and no embedded calendar. Spam control is a hidden
   field plus FormSubmit's own filtering. Goes to the same places as the booking
   questions: Dean's email and the "spark leads" sheet (type "booking_request").
   Without JavaScript the form posts straight to FormSubmit.
   ========================================================================== */
(function () {
  function mount() {
    var form = document.getElementById("request-form");
    if (!form) return;
    form.addEventListener("submit", function (e) {
      if (!form.checkValidity()) return;  // the browser shows which field needs attention
      e.preventDefault();
      var btn = form.querySelector("button[type=submit]"), msg = document.getElementById("request-status");
      var v = function (n) { return form.elements[n] ? form.elements[n].value.trim() : ""; };
      btn.disabled = true; btn.textContent = "Sending..."; msg.textContent = "";
      fetch("https://formsubmit.co/ajax/dean.reid@optivusprof.ca", {
        method: "POST", headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify({ _subject: "[Optivus lead] Growth Conversation request: " + v("company") + " (" + v("revenue") + ")",
          _template: "table", _captcha: "false", _replyto: v("email"), _honey: v("_honey"), name: v("name"), email: v("email"),
          company: v("company"), revenue: v("revenue"), biggest_problem: v("problem"), preferred_times: v("preferred_times"), page: location.href })
      }).then(function (r) { return r.json().then(function (j) { if (!r.ok || String(j.success) !== "true") throw new Error("not sent"); }); })
        .then(function () {
          try {
            fetch("https://script.google.com/macros/s/AKfycbxtKEagOwZqv6qh88WH_kPB8gI7PMbtdR-yBliC4v1qmgCF_hWyqLcHF8oJci-Zlzohtw/exec", {
              method: "POST", mode: "no-cors", headers: { "Content-Type": "text/plain;charset=utf-8" },
              body: JSON.stringify({ type: "booking_request", name: v("name"), email: v("email"), company: v("company"), revenue: v("revenue"),
                problem: v("problem") + (v("preferred_times") ? " | Preferred times: " + v("preferred_times") : ""),
                heard: "", page: location.href, submittedAt: new Date().toISOString(), website: v("_honey") }) }).catch(function () {});
          } catch (err) {}
          try { (window.dataLayer = window.dataLayer || []).push({ event: "request_form_submit", revenue_band: v("revenue") }); } catch (err) {}
          form.innerHTML = '<p class="rq-ok" role="status" tabindex="-1"><strong>Request sent.</strong> Dean will reply within one business day to confirm a time.</p>';
          form.firstChild.focus();
        })
        .catch(function () {
          btn.disabled = false; btn.textContent = "Send Request";
          msg.innerHTML = 'That did not go through. Please try again, email <a href="mailto:dean.reid@optivusprof.ca">dean.reid@optivusprof.ca</a> or call 403-479-6790.';
        });
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount); else mount();
})();

/* ---- Quick Answers chat, on the key buying pages only. Add or remove page names here. */
(function () {
  var PAGES = ["", "index", "growth-discovery", "growth-leadership", "contact", "two-week-marketing-diagnostic", "month-to-month-marketing-leadership"];
  var page = location.pathname.split("/").pop().replace(/\.html$/, "");
  if (location.pathname.indexOf("/spark/") > -1 || PAGES.indexOf(page) === -1) return;
  var s = document.createElement("script"); s.src = "assets/ask.js"; s.async = true; document.head.appendChild(s);
})();
