/* Optivus Quick Answers: small on-page chat. Runs in the browser, no AI service and no cost.
   Every answer below is taken from the site's own pages. If prices, hours or terms change on the
   site, change them here and in /api/optivus.json too. Loaded by assets/site.js. */
(function () {
  if (document.getElementById("oa-chat")) return;
  var BOOK = "contact.html#request";
  var QA = [
    { q: "What does it cost?", k: "cost price pricing fee fees much rate budget expensive afford charge quote retainer",
      a: "Growth Discovery starts at $6,200, a flat fee for two weeks. Growth Leadership starts from $6,000 a month, set by scope and agreed before work starts. If you continue, the full Discovery fee is deducted from your first monthly invoice.", l: ["growth-discovery.html", "Growth Discovery"] },
    { q: "Any discounts or promotions?", k: "discount discounts promotion promotions promo deal deals offer offers coupon code sale credit credited free",
      a: "There's no time-limited promotion or discount code right now. Two standing offers apply to everyone. The first 30-minute Growth Conversation is free. And if you continue from a Growth Discovery into Growth Leadership, the full Discovery fee (from $6,200) is deducted from your first monthly invoice. There's no end date on either one.", l: ["growth-discovery.html#faq", "Growth Discovery FAQ"] },
    { q: "Is my company a fit?", k: "fit who for size revenue company founder b2b industry right suit small qualify",
      a: "Optivus works with founder-led and privately held B2B companies, most often with $2M to $10M in revenue, that already spend on marketing but have nobody senior in charge of it. It isn't a fit if you want someone to do the marketing work itself, or you already have a strong CMO.", l: ["growth-leadership.html#fit", "Who it's for"] },
    { q: "What's in a Growth Discovery?", k: "discovery include included take deliverables deliverable get audit assessment diagnostic two weeks readout action plan",
      a: "An outside view of your market, your top three growth problems ranked by cost, where your marketing money goes, a sorted view of your team and agencies, a leadership recommendation and a 30-day action plan. It takes two weeks.", l: ["sample-growth-discovery-readout.html", "See a sample readout"] },
    { q: "Is there a long contract?", k: "contract longterm term commit commitment cancel notice month monthly lock minimum",
      a: "No. Growth Leadership runs month to month with 30 days' notice. You keep the Growth Discovery findings and plan whether or not you continue.", l: ["growth-leadership.html", "Growth Leadership"] },
    { q: "Where do you work?", k: "where location calgary alberta canada remote area onsite cochrane toronto vancouver city travel",
      a: "Optivus is based in Cochrane, near Calgary. Dean works on site across the Calgary area, on site or by video elsewhere in Alberta, and remotely across the rest of Canada.", l: ["contact.html", "Contact details"] },
    { q: "Will you manage our agencies?", k: "agency agencies manage team coordinator vendor supplier staff replace",
      a: "Yes. Dean sets the plan, decides what your staff and agencies each do, picks agencies when you need them and holds them to account. Optivus never takes referral fees from agencies.", l: ["month-to-month-marketing-leadership.html", "How that works"] },
    { q: "How many hours a month?", k: "hours days time often much involvement week",
      a: "Usually about four days a month, written into your scope. That covers meetings with you, your team and your agencies, plus preparation and reporting.", l: ["growth-leadership.html", "Growth Leadership"] },
    { q: "Do you do the marketing work?", k: "seo ads advertising website design content social campaigns email google linkedin ppc copywriting branding produce execute yourselves",
      a: "No. Optivus leads. Your team and the agencies Dean picks do the work, such as SEO, ads, design and campaigns, against a clear brief, budget and target.", l: ["growth-leadership.html", "Who does what"] },
    { q: "Who is Dean Reid?", k: "dean reid background experience who about credentials worked telus veriforce smart bell",
      a: "Dean Reid is the founder of Optivus. He has 25+ years of VP and Director-level marketing leadership at TELUS, Bell Canada, SMART Technologies, Veriforce, Userful and TEC Canada.", l: ["philosophy.html#about", "About Dean"] },
    { q: "How do I book a call?", k: "book booking call meeting talk schedule appointment contact speak phone hours open start reach human person",
      a: "The first 30-minute Growth Conversation is free. Send a short request and Dean replies within one business day, or call 403-479-6790, Monday to Friday, 8:30 to 5:00 Mountain Time.", l: [BOOK, "Request a call"] }
  ];
  var css = "#oa-open{position:fixed;right:20px;bottom:20px;z-index:99990;border:0;border-radius:999px;background:#0F172A;color:#fff;font:700 14px/1 Inter,system-ui,sans-serif;padding:15px 20px;box-shadow:0 8px 28px rgba(15,23,42,.35);cursor:pointer;border:2px solid #10B981}"
    + "#oa-open:hover{background:#065F46}"
    + "#oa-chat{position:fixed;right:20px;bottom:20px;z-index:99991;width:370px;max-width:calc(100vw - 24px);height:540px;max-height:calc(100vh - 100px);display:none;flex-direction:column;background:#fff;color:#0F172A;border-radius:16px;overflow:hidden;box-shadow:0 20px 60px rgba(15,23,42,.4);font:400 15px/1.5 Inter,system-ui,sans-serif}"
    + "#oa-chat.open{display:flex}#oa-chat .oa-h{display:flex;gap:10px;align-items:center;background:#0F172A;color:#fff;padding:14px 16px}"
    + "#oa-chat .oa-h div{flex:1;font-weight:700;color:#fff}#oa-chat .oa-h small{display:block;font-weight:400;font-size:12px;color:#CBD5E1}"
    + "#oa-chat .oa-x{width:40px;height:40px;background:none;border:0;color:#fff;font-size:18px;cursor:pointer}"
    + "#oa-log{flex:1;overflow:auto;padding:16px;display:flex;flex-direction:column;gap:10px}"
    + "#oa-log p{margin:0;padding:10px 13px;border-radius:12px;font-size:14.5px;line-height:1.5;max-width:90%;color:#0F172A}"
    + "#oa-log .b{background:#F1F5F9;align-self:flex-start}#oa-log .u{background:#D1FAE5;align-self:flex-end}"
    + "#oa-log a{color:#065F46;font-weight:700;text-decoration:underline}"
    + "#oa-log .oa-s{display:flex;flex-wrap:wrap;gap:6px}#oa-log .oa-s button{font:600 13px/1.3 Inter,system-ui,sans-serif;padding:9px 12px;border:1px solid #10B981;border-radius:999px;background:#fff;color:#0F172A;cursor:pointer}"
    + "#oa-log .oa-s button:hover{background:#D1FAE5}#oa-chat form{display:flex;gap:8px;padding:12px;border-top:1px solid #E2E8F0;margin:0}"
    + "#oa-chat input{flex:1;min-width:0;font:400 16px Inter,system-ui,sans-serif;padding:11px 12px;border:1px solid #94A3B8;border-radius:8px;color:#0F172A;background:#fff}"
    + "#oa-chat form button{border:0;border-radius:8px;background:#065F46;color:#fff;font:700 14px Inter,system-ui,sans-serif;padding:0 16px;cursor:pointer}"
    + "#oa-chat button:focus-visible,#oa-open:focus-visible,#oa-chat input:focus-visible{outline:3px solid #10B981;outline-offset:2px}"
    + "@media(max-width:640px){#oa-open{right:12px;bottom:12px;padding:13px 18px}#oa-open span{display:none}#oa-chat{right:12px;bottom:12px}}@media print{#oa-open,#oa-chat{display:none!important}}";
  var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);
  var btn = document.createElement("button"); btn.id = "oa-open"; btn.type = "button"; btn.innerHTML = "Chat<span>: ask a question</span>";
  btn.setAttribute("aria-label", "Chat: ask a question"); btn.setAttribute("aria-haspopup", "dialog"); btn.setAttribute("aria-expanded", "false");
  var box = document.createElement("div"); box.id = "oa-chat"; box.className = "chat-widget";
  box.setAttribute("role", "dialog"); box.setAttribute("aria-label", "Chat with Optivus");
  box.innerHTML = '<div class="oa-h"><div>Ask Optivus<small>Automated answers from this site. Dean replies in person within one business day.</small></div><button type="button" class="oa-x" aria-label="Close chat">&#x2715;</button></div>'
    + '<div id="oa-log" role="log" aria-live="polite"></div>'
    + '<form><input name="q" aria-label="Type your question" placeholder="Type your question" autocomplete="off" maxlength="300"><button type="submit">Send</button></form>';
  document.body.appendChild(btn); document.body.appendChild(box);
  var log = box.querySelector("#oa-log"), form = box.querySelector("form");
  function say(text, cls, link) {
    var p = document.createElement("p"); p.className = cls; p.textContent = text;
    if (link) { var a = document.createElement("a"); a.href = link[0]; a.textContent = link[1]; p.appendChild(document.createTextNode(" ")); p.appendChild(a); }
    log.appendChild(p); return p;
  }
  function chips(list) {
    var d = document.createElement("div"); d.className = "oa-s";
    list.forEach(function (x) { var b = document.createElement("button"); b.type = "button"; b.textContent = x.q; b.addEventListener("click", function () { answer(x.q, x); }); d.appendChild(b); });
    log.appendChild(d);
  }
  function words(s) { return s.toLowerCase().replace(/[^a-z0-9$ ]/g, " ").split(/\s+/).filter(Boolean); }
  function find(s) {
    var w = words(s), best = null, top = 0;
    QA.forEach(function (x) {
      var k = x.k.split(" "), n = 0;
      w.forEach(function (t) { if (k.indexOf(t) > -1) n += (t === "much" || t === "who" || t === "where" || t === "for" || t === "get" || t === "right" || t === "time" || t === "month" || t === "work" || t === "company" || t === "take") ? 0.4 : 1; });
      if (/how (many|often)/i.test(s) && /hours|days|time/i.test(s) && x.q.indexOf("hours") > -1) n += 2;
      if (/how long/i.test(s) && x.q.indexOf("Discovery") > -1 && !/contract|commit/i.test(s)) n += 1;
      if (n > top) { top = n; best = x; }
    });
    return top >= 0.8 ? best : null;
  }
  function answer(text, hit) {
    var u = say(text, "u"); hit = hit || find(text);
    if (hit) say(hit.a, "b", hit.l);
    else {
      say("I don't have an answer to that one. Send it to Dean and he'll reply within one business day.", "b", [BOOK, "Ask Dean"]);
      chips(QA.slice(0, 4));
    }
    log.scrollTop = u.offsetTop - log.offsetTop - 8;
    try { (window.dataLayer = window.dataLayer || []).push({ event: "chat_question", chat_topic: hit ? hit.q : "no_match" }); } catch (e) {}
  }
  function open() {
    if (!log.children.length) { say("Hi. I can answer common questions about Optivus, no email needed. What would you like to know?", "b"); chips(QA); }
    box.classList.add("open"); btn.style.display = "none"; btn.setAttribute("aria-expanded", "true"); form.q.focus({ preventScroll: true });
    try { (window.dataLayer = window.dataLayer || []).push({ event: "chat_open" }); } catch (e) {}
  }
  function close() { box.classList.remove("open"); btn.style.display = ""; btn.setAttribute("aria-expanded", "false"); btn.focus(); }
  btn.addEventListener("click", open); box.querySelector(".oa-x").addEventListener("click", close);
  box.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });
  box.addEventListener("click", function (e) { if (e.target.tagName === "A") close(); });
  form.addEventListener("submit", function (e) { e.preventDefault(); var v = form.q.value.trim(); if (!v) return; form.q.value = ""; answer(v); });
})();
