// @ts-nocheck
/* Penaxis chatbot widget ("Paxi"), ported from the supplied chatbot-widget
   file and rebranded. Plain DOM code (like the original), mounted once by
   components/chatbot/Chatbot.tsx. All content comes from real site data
   passed in from the layout: services, sub-services, case studies, industry
   challenges, engagement models and contact details. Class names use the
   pxc- / pxr- / pxm- prefixes (the site already uses cb-*).

   Language: the English text below is the source. On the Arabic site
   (DATA.lang === "ar") every string goes through `t` (the Arabic dictionary,
   see lib/i18n/ar/chatbot.ts) and internal links go to /ar/... where an
   Arabic page exists. Choices (needs, stages, industries...) are kept in
   English internally and only translated for display, so leads reach the
   team in English. */

import { translateWith, localizeHref, englishPath } from "@/lib/i18n";

export type ChatbotData = {
  lang?: "en" | "ar";
  // title/desc/included are display text (translated on the Arabic site);
  // titleEn/includedEn keep the English for leads and keyword matching.
  services: { slug: string; title: string; desc: string; included: string[]; titleEn?: string; includedEn?: string[] }[];
  // industry stays English (matching, links); industryLabel is display text
  projects: { slug: string; title: string; desc: string; industry: string; industryLabel?: string; services: string[]; illustrative: boolean }[];
  industryPages: Record<string, string>; // page slug -> industry title (English)
  challenges: Record<string, string[]>; // industry title (English) -> challenge titles (display)
  industryNames?: Record<string, string>; // English industry -> display name (Arabic site)
  contact: { email: string; phone: string };
};

type Translate = (text: string, vars?: Record<string, string | number>) => string;

export function mountChatbot(root: HTMLElement, DATA: ChatbotData, t?: Translate) {
  const AR = DATA.lang === "ar";
  const LANG = AR ? "ar" : "en";
  const T = (s, v) => (t ? t(s, v) : translateWith(null, s, v));
  const IN = (x) => (x ? (DATA.industryNames && DATA.industryNames[x]) || T(x) : x); // industry display name
  const L = (u) => localizeHref(u, LANG); // internal link for this language
  const iso = (x) => (AR ? "\u2068" + x + "\u2069" : x); // keep emails / phone numbers LTR inside Arabic text
  const ARROW = AR ? "←" : "→";
  const DEFAULT_PH = T("Ask about services, pricing or our work…");
  const CONFIG = {
    botName: "Paxi",
    brand: "Penaxis",
    responseTime: T("Our team replies within one business day."),
    contactUrl: "/contact-us",
    faqUrl: "/faqs",
    email: DATA.contact.email,
    phone: DATA.contact.phone,
    privacyUrl: "/policies/privacy",
    teaserDelay: 4000,

    needs: [
      { label: "Build an MVP or SaaS product", need: "New product / MVP", service: "ai-mvp" },
      { label: "Add AI agents, chatbots or voice", need: "AI agents & assistants", service: "ai-mvp" },
      { label: "Automate workflows and processes", need: "Automation", service: "digital-transformation" },
      { label: "Dashboards, data and BI", need: "Data & dashboards", service: "digital-transformation" },
      { label: "A website or online store", need: "Website / e-commerce", service: "web-crm-software" },
      { label: "A CRM, ERP or custom software", need: "CRM / ERP / custom software", service: "web-crm-software" },
      { label: "A mobile app", need: "Mobile app", service: "web-crm-software" },
      { label: "More leads and sales", need: "Sales & lead generation", service: "sales-growth" },
      { label: "Social media, SEO and ads", need: "Marketing", service: "sales-growth" },
      { label: "Not sure yet", need: "Not sure", service: null },
    ],
    stages: ["Just an idea", "Prototype or early version", "Live product"],
    timelines: ["As soon as possible", "In 1-3 months", "Later this year", "Just exploring"],
    industries: ["Healthcare & Wellness", "E-Commerce & Retail", "Logistics & Transportation", "Real Estate & Property", "Software, IT & SaaS", "Hospitality & Tourism"],
    services: Object.fromEntries(DATA.services.map((s) => [s.slug, s])),
    // engagement models (the /services "Choose how we work together" cards)
    offers: [
      { name: "Project-based engagement", tag: "Defined scope", desc: "Scope, milestones and deliverables agreed upfront.", url: "/get-started/project", forStage: "Just an idea" },
      { name: "Hourly-based engagement", tag: "Flexible", desc: "Specialist expertise on demand, paid by the hour.", url: "/get-started/hourly", forStage: "Prototype or early version" },
      { name: "Team as a Service", tag: "Dedicated team", desc: "A dedicated team that works as an extension of yours.", url: "/get-started/dedicated-team", forStage: "Live product" },
    ],
  };

  /* ---------- mascot ---------- */
  const BOT_SVG = `<svg viewBox="0 0 200 230" aria-hidden="true">
 <g class="pxr-trail pxr-extra"><circle cx="40" cy="200" r="5" class="pxr-bulb"/><circle cx="26" cy="206" r="3.5" class="pxr-bulb"/></g>
 <g class="pxr-all">
  <path class="pxr-limb pxr-legL" d="M82 182 V212"/><path class="pxr-limb pxr-legR" d="M118 182 V212"/>
  <path class="pxr-limb pxr-armL" d="M58 140 L36 162"/><path class="pxr-limb pxr-armR" d="M142 140 L164 162"/>
  <rect class="pxr-body" x="62" y="128" width="76" height="60" rx="22"/>
  <circle cx="100" cy="158" r="9" class="pxr-bulb" style="opacity:.8"/>
  <g class="pxr-ant"><path class="pxr-limb" d="M100 46 V22" style="stroke-width:6"/><circle class="pxr-bulb" cx="100" cy="18" r="9"/></g>
  <rect class="pxr-head" x="40" y="44" width="120" height="92" rx="34"/>
  <rect class="pxr-face" x="54" y="58" width="92" height="64" rx="24"/>
  <g class="pxr-eyes-open"><rect class="pxr-eye" x="74" y="72" width="16" height="26" rx="8"/><rect class="pxr-eye" x="110" y="72" width="16" height="26" rx="8"/></g>
  <g class="pxr-eyes-happy"><path class="pxr-line" d="M72 90 Q82 74 92 90"/><path class="pxr-line" d="M108 90 Q118 74 128 90"/></g>
  <g class="pxr-eyes-sleep"><path class="pxr-line" d="M72 86 H92"/><path class="pxr-line" d="M108 86 H128"/></g>
  <path class="pxr-mouth pxr-m-smile" d="M90 106 Q100 114 110 106"/>
  <circle class="pxr-mouth pxr-m-o" cx="100" cy="109" r="5"/>
  <g class="pxr-sweat pxr-extra"><path class="pxr-bulb" d="M150 60 q6 9 0 13 q-6 -4 0 -13z"/></g>
 </g>
 <g class="pxr-dots pxr-extra"><circle cx="160" cy="34" r="5" class="pxr-bulb"/><circle cx="174" cy="24" r="5" class="pxr-bulb"/><circle cx="188" cy="14" r="5" class="pxr-bulb"/></g>
 <g class="pxr-sparks pxr-extra"><path class="pxr-bulb" d="M20 60 l4 10 10 4 -10 4 -4 10 -4 -10 -10 -4 10 -4z"/><path class="pxr-bulb" d="M178 70 l3 7 7 3 -7 3 -3 7 -3 -7 -7 -3 7 -3z"/></g>
 <g class="pxr-zs pxr-extra"><text x="150" y="40">z</text><text x="160" y="30">z</text><text x="170" y="20">Z</text></g>
</svg>`;
  const makeBot = (mood) => { const d = document.createElement("div"); d.className = "pxr-bot pxm-" + (mood || "idle"); d.innerHTML = BOT_SVG; return d; };
  const setMood = (bot, m) => { bot.className = bot.className.replace(/pxm-\w+/, "pxm-" + m); };

  const timers = new Set();
  const later = (fn, ms) => { const t = setTimeout(() => { timers.delete(t); fn(); }, ms); timers.add(t); return t; };
  const cancel = (t) => { clearTimeout(t); timers.delete(t); };

  function roam(el, bot, getMin, getMax, opts = {}) {
    let x = parseFloat(el.style.left) || getMin(), t, paused = false;
    function step() {
      if (paused) return;
      const min = getMin(), max = getMax();
      const to = min + Math.random() * Math.max(0, max - min);
      const secs = Math.max(0.6, Math.abs(to - x) / (opts.speed || 90));
      bot.style.transform = to < x ? "scaleX(-1)" : "";
      setMood(bot, "walk"); el.style.transition = "left " + secs + "s linear"; el.style.left = to + "px"; x = to;
      t = later(() => { setMood(bot, "idle"); t = later(step, 1500 + Math.random() * 3000); }, secs * 1000);
    }
    el.style.left = x + "px";
    t = later(step, 800);
    return {
      pause(m) { paused = true; cancel(t); el.style.left = getComputedStyle(el).left; el.style.transition = "none"; x = parseFloat(el.style.left); bot.style.transform = ""; if (m) setMood(bot, m); },
      resume() { if (!paused) return; paused = false; setMood(bot, "idle"); t = later(step, 1200); },
    };
  }

  /* ---------- page context (industry / service pages) ---------- */
  function context() {
    const p = englishPath(location.pathname).split("/").filter(Boolean);
    if (p[0] === "industries" && p[1] && DATA.industryPages[p[1]]) return { industry: DATA.industryPages[p[1]] };
    if (p[0] === "services" && p[1] && CONFIG.services[p[1]]) return { service: p[1] };
    return {};
  }

  /* ---------- UI ---------- */
  root.innerHTML = `
 <div class="pxc-teaser" id="pxcTeaser"><span></span><button type="button" aria-label="${T("Dismiss")}">×</button></div>
 <button type="button" class="pxc-launcher" id="pxcLauncher" aria-label="${T("Chat with {bot}", { bot: CONFIG.botName })}"></button>
 <div class="pxc-page-roamer" id="pxcPageRoamer" title="${T("{bot}. Say hi.", { bot: CONFIG.botName })}"></div>
 <section class="pxc-panel" role="dialog" aria-label="${T("{bot} chat", { bot: CONFIG.botName })}">
  <header class="pxc-head">
   <div class="pxc-avatar" id="pxcAvatar"></div>
   <div class="pxc-who"><h2 class="pxc-name">${CONFIG.botName}</h2><p class="pxc-status"><span class="pxc-dot"></span>${T("AI assistant · {brand}", { brand: CONFIG.brand })}</p></div>
   <button type="button" class="pxc-icon" id="pxcReset" aria-label="${T("Start a new conversation")}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 12a9 9 0 1 0 3-6.7"/><path d="M3 4v5h5"/></svg></button>
   <button type="button" class="pxc-icon" id="pxcClose" aria-label="${T("Close chat")}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button>
  </header>
  <div class="pxc-body" id="pxcBody">
   <div class="pxc-scroll" id="pxcScroll"><div class="pxc-list" id="pxcList" aria-live="polite"></div></div>
   <div class="pxc-roamer" id="pxcRoamer" title="${T("{bot}. Say hi.", { bot: CONFIG.botName })}"></div>
  </div>
  <div class="pxc-foot">
   <form class="pxc-form" id="pxcForm"><input class="pxc-input" id="pxcInput" placeholder="${DEFAULT_PH}" autocomplete="off" maxlength="1500" aria-label="${T("Message")}"${AR ? ' dir="auto"' : ""}>
    <button class="pxc-send" id="pxcSend" disabled aria-label="${T("Send")}"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M12 19V5M5 12l7-7 7 7"/></svg></button></form>
   <p class="pxc-note">${T("Please don't share sensitive data here.")} <a href="${CONFIG.privacyUrl}">${T("Privacy")}</a></p>
  </div>
 </section>`;

  const $ = (id) => root.querySelector("#" + id);
  const list = $("pxcList"), scroll = $("pxcScroll"), input = $("pxcInput"), send = $("pxcSend");
  $("pxcLauncher").appendChild(makeBot("idle"));
  const avatarBot = makeBot("idle"); $("pxcAvatar").appendChild(avatarBot);
  const chatBot = makeBot("idle"); $("pxcRoamer").appendChild(chatBot);
  const pageBot = makeBot("idle"); $("pxcPageRoamer").appendChild(pageBot);

  const chatRoam = roam($("pxcRoamer"), chatBot, () => 12, () => $("pxcBody").clientWidth - $("pxcRoamer").offsetWidth - 12, { speed: 60 });
  // page roamer stays clear of the bottom-left buttons (pin, sound toggle) and the launcher
  const pageRoam = roam($("pxcPageRoamer"), pageBot, () => 270, () => window.innerWidth - $("pxcPageRoamer").offsetWidth - 110);

  const sayHi = (bot, r) => { r.pause("happy"); later(() => r.resume(), 1600); };
  $("pxcRoamer").onclick = () => sayHi(chatBot, chatRoam);
  $("pxcPageRoamer").onclick = () => { sayHi(pageBot, pageRoam); later(open, 700); };

  let idleT;
  function poke() { cancel(idleT); if (chatBot.className.includes("pxm-sleep")) { setMood(chatBot, "idle"); chatRoam.resume(); } idleT = later(() => chatRoam.pause("sleep"), 60000); }
  ["click", "keydown", "mousemove"].forEach((e) => root.querySelector(".pxc-panel").addEventListener(e, poke));

  /* ---------- open / close / teaser ---------- */
  let started = false;
  function open() { root.classList.add("pxc-open"); if (!started) { started = true; restore() || greet(); } later(() => input.focus(), 300); poke(); save(); }
  function close() { root.classList.remove("pxc-open"); save(); }
  $("pxcLauncher").onclick = open; $("pxcClose").onclick = close;
  $("pxcReset").onclick = () => { list.innerHTML = ""; state = {}; history = []; greet(); save(); };
  const onKey = (e) => { if (e.key === "Escape" && root.classList.contains("pxc-open")) close(); };
  document.addEventListener("keydown", onKey);

  const teaser = $("pxcTeaser");
  function teaserText() {
    const c = context();
    return c.industry ? T("Working in {industry}? See what we've built.", { industry: IN(c.industry) }) : c.service ? T("Questions about {service}? I can help.", { service: CONFIG.services[c.service].title }) : T("Hi, I'm {bot}! Need help finding the right service?", { bot: CONFIG.botName });
  }
  teaser.querySelector("span").textContent = teaserText();
  later(() => { if (!root.classList.contains("pxc-open")) teaser.classList.add("show"); }, CONFIG.teaserDelay);
  teaser.onclick = (e) => { teaser.classList.remove("show"); if (e.target.tagName !== "BUTTON") open(); };

  /* ---------- rendering ---------- */
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const md = (s) => { const L = esc(s).split("\n"); let out = "", inL = false; for (const l of L) { if (/^- /.test(l)) { if (!inL) { out += "<ul>"; inL = true; } out += "<li>" + l.slice(2) + "</li>"; } else { if (inL) { out += "</ul>"; inL = false; } out += l + "\n"; } } if (inL) out += "</ul>"; return out.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>").trim(); };
  const bottom = () => requestAnimationFrame(() => (scroll.scrollTop = scroll.scrollHeight));
  let history = [], state = {};

  function addUser(text) { history.push({ who: "user", text }); const m = document.createElement("div"); m.className = "pxc-msg pxc-msg--user"; m.innerHTML = `<div class="pxc-bubble"${AR ? ' dir="auto"' : ""}>${esc(text)}</div>`; list.appendChild(m); bottom(); }
  function renderBot(r) {
    const m = document.createElement("div"); m.className = "pxc-msg pxc-msg--bot";
    if (r.text) m.insertAdjacentHTML("beforeend", `<div class="pxc-bubble">${md(r.text)}</div>`);
    if (r.cards && r.cards.length) m.insertAdjacentHTML("beforeend", '<div class="pxc-cards">' + r.cards.map((c) => `<div class="pxc-card"><small>${esc(c.tag || "")}</small><h4>${esc(c.title)}</h4><p>${esc(c.desc || "")}</p>${c.url ? `<a href="${esc(L(c.url))}">${esc(c.cta || T("Read case study"))} ${ARROW}</a>` : ""}</div>`).join("") + "</div>");
    if (r.brief) m.insertAdjacentHTML("beforeend", '<div class="pxc-brief">' + Object.entries(r.brief).filter(([, v]) => v).map(([k, v]) => `<div><b>${esc(k)}</b><span>${esc(v)}</span></div>`).join("") + "</div>");
    if (r.chips && r.chips.length) {
      const c = document.createElement("div"); c.className = "pxc-chips";
      r.chips.forEach((ch) => { const b = document.createElement("button"); b.type = "button"; b.className = "pxc-chip" + (ch.primary ? " primary" : ""); b.textContent = ch.label; b.onclick = () => { c.classList.add("used"); addUser(ch.label); run(ch.action); }; c.appendChild(b); });
      m.appendChild(c);
    }
    list.appendChild(m); bottom();
  }
  function reply(replies) {
    replies = [].concat(replies); let i = 0;
    const next = () => {
      if (i >= replies.length) { chatRoam.resume(); setMood(avatarBot, "idle"); save(); return; }
      const t = document.createElement("div"); t.className = "pxc-msg"; t.innerHTML = '<div class="pxc-bubble pxc-typing"><i></i><i></i><i></i></div>'; list.appendChild(t); bottom();
      chatRoam.pause("think"); setMood(avatarBot, "think");
      const r = replies[i++];
      later(() => { t.remove(); history.push({ who: "bot", ...r }); renderBot(r); if (r.mood) chatRoam.pause(r.mood); later(next, r.mood ? 1400 : 250); }, Math.min(1400, 450 + (r.text || "").length * 6));
    };
    next();
  }
  const chip = (label, action, primary) => ({ label, action, primary });
  const menuChips = () => [chip(T("Help me choose a service"), { do: "recommend" }, true), chip(T("Get a quote"), { do: "brief" }), chip(T("See similar work"), { do: "work" }), chip(T("Pricing and ways to work"), { do: "pricing" }), chip(T("Read our FAQs"), { do: "link", url: CONFIG.faqUrl, same: true }), chip(T("Talk to a person"), { do: "human" })];
  const hi = T("Hi, I'm {bot}, the {brand} assistant.", { bot: CONFIG.botName, brand: CONFIG.brand });

  function greet() {
    const c = context(); let r;
    if (c.industry) r = { text: hi + " " + T("Working in **{industry}**? I can show what we've built and the challenges we help businesses like yours solve.", { industry: IN(c.industry) }), chips: [chip(T("Common challenges"), { do: "usecases" }), chip(T("Show work in this industry"), { do: "work", query: { industry: c.industry } }), chip(T("Scope a project"), { do: "brief", preset: { industry: c.industry } }, true), chip(T("Talk to a person"), { do: "human" })] };
    else if (c.service) { const s = CONFIG.services[c.service]; r = { text: hi + " " + T("You're looking at **{service}**. I can explain what's included, show projects like it, or help you scope yours.", { service: s.title }), chips: [chip(T("What's included?"), { do: "included", slug: c.service }), chip(T("Show similar work"), { do: "work", query: { service: c.service } }), chip(T("Scope this with me"), { do: "brief", preset: { service: c.service } }, true), chip(T("Pricing and ways to work"), { do: "pricing" })] }; }
    else r = { text: hi + " " + T("I can help you pick the right service, show work like yours, or start a quote. What brings you here?"), chips: menuChips() };
    r.mood = "happy"; reply(r);
  }

  function run(a) {
    switch (a.do) {
      case "menu": return reply({ text: T("Sure. What would you like to do next? You can also type a question."), chips: menuChips() });

      case "recommend": state = { rec: {} }; return reply({ text: T("Let's find the right fit. What are you trying to get done?"), chips: CONFIG.needs.map((n, i) => chip(T(n.label), { do: "rec-need", i })) });
      case "rec-need": state.rec.need = CONFIG.needs[a.i]; return reply({ text: T("Got it. Where are you today?"), chips: CONFIG.stages.map((s) => chip(T(s), { do: "rec-stage", s })) });
      case "rec-stage": state.rec.stage = a.s; return reply({ text: T("Which industry are you in? I'll pick examples that match."), chips: [...CONFIG.industries.map((s) => chip(IN(s), { do: "rec-ind", s })), chip(T("Other / skip"), { do: "rec-ind", s: null })] });
      case "rec-ind": state.rec.industry = a.s; return reply(recommend(state.rec));

      case "brief": state = { brief: { ...(a.preset || {}) } }; return briefNext(true);
      case "brief-need": state.brief.need = CONFIG.needs[a.i].need; if (!state.brief.service) state.brief.service = CONFIG.needs[a.i].service; return briefNext();
      case "brief-stage": state.brief.stage = a.s; return briefNext();
      case "brief-time": state.brief.timeline = a.s; return briefNext();
      case "brief-skip": state.brief[state.collect] = "—"; return briefNext();
      case "brief-send": return sendBrief();

      case "work": {
        if (!a.query) return reply({ text: T("What kind of work would you like to see?"), chips: DATA.services.map((s) => chip(s.title, { do: "work", query: { service: s.slug } })) });
        const p = matchProjects(a.query).slice(0, 4);
        if (!p.length) return reply({ text: T("I don't have a public example for that yet. Our team can walk you through similar builds on a call."), mood: "oops", chips: [chip(T("Talk to a person"), { do: "human" }), chip(T("More options"), { do: "menu" })] });
        const all = a.query.industry ? `/case-studies?by=industry&filter=${encodeURIComponent(a.query.industry)}#browse` : a.query.service ? `/case-studies?by=service&filter=${a.query.service}#browse` : "/case-studies";
        return reply({ text: T("Here's some of our work:"), cards: p.map(card), chips: [chip(T("Get a quote"), { do: "brief", preset: a.query.industry ? { industry: a.query.industry } : {} }, true), chip(T("See all case studies"), { do: "link", url: all, same: true }), chip(T("More options"), { do: "menu" })] });
      }

      case "usecases": {
        const ind = context().industry; const u = (ind && DATA.challenges[ind]) || [];
        if (!u.length) return run({ do: "work", query: ind ? { industry: ind } : undefined });
        return reply({ text: T("Challenges we help {industry} businesses solve:", { industry: AR ? IN(ind) : ind.toLowerCase() }) + "\n" + u.map((x) => "- " + x).join("\n"), chips: [chip(T("Show work in this industry"), { do: "work", query: { industry: ind } }), chip(T("Scope a project"), { do: "brief", preset: { industry: ind } }, true), chip(T("More options"), { do: "menu" })] });
      }

      case "included": { const s = CONFIG.services[a.slug]; return reply({ text: T("**{service}** covers:", { service: s.title }) + "\n" + s.included.map((x) => "- " + x).join("\n"), cards: [{ tag: T("Service"), title: s.title, desc: s.desc, url: "/services/" + s.slug, cta: T("View the service") }], chips: [chip(T("Show similar work"), { do: "work", query: { service: a.slug } }), chip(T("Scope this with me"), { do: "brief", preset: { service: a.slug } }, true), chip(T("Pricing and ways to work"), { do: "pricing" })] }); }

      case "services": return reply({ text: T("Here's what we do. Pick one to see what's included:"), chips: [...DATA.services.map((s) => chip(s.title, { do: "included", slug: s.slug })), chip(T("Help me choose a service"), { do: "recommend" }, true), chip(T("See all services"), { do: "link", url: "/services", same: true })] });

      case "industries": return reply({ text: T("We work with businesses across many industries. Which one is yours?"), chips: [...CONFIG.industries.map((s) => chip(IN(s), { do: "work", query: { industry: s } })), chip(T("See all industries"), { do: "link", url: "/industries", same: true })] });

      case "pricing": return reply([
        { text: T("Every project gets a real quote after a short discovery call, because cost depends on scope, integrations and data. You can work with us in three ways:"), cards: CONFIG.offers.map((o) => ({ tag: T(o.tag), title: T(o.name), desc: T(o.desc), url: o.url, cta: T("Start here") })) },
        { text: T("Want a number for your project?"), chips: [chip(T("Get a quote for my project"), { do: "brief" }, true), chip(T("Talk to a person"), { do: "human" }), chip(T("More options"), { do: "menu" })] },
      ]);

      case "human": return reply({ text: T("Happy to connect you with the team.") + " " + CONFIG.responseTime, chips: [chip(T("Send a message"), { do: "link", url: CONFIG.contactUrl, same: true }, true), chip(T("Email {email}", { email: iso(CONFIG.email) }), { do: "link", url: "mailto:" + CONFIG.email }), chip(T("Call {phone}", { phone: iso(CONFIG.phone) }), { do: "link", url: "tel:" + CONFIG.phone.replace(/[^+\d]/g, "") })] });

      case "link": {
        const url = L(a.url);
        reply({ text: url.startsWith("mailto:") || url.startsWith("tel:") ? T("Opening that for you now.") : T("Taking you there now."), chips: [chip(T("More options"), { do: "menu" })] });
        return later(() => { if (url.startsWith("mailto:") || url.startsWith("tel:") || a.same) location.href = url; else window.open(url, "_blank"); }, 900);
      }
    }
  }

  function briefNext(first) {
    const b = state.brief, intro = first ? T("Happy to help you get a quote. It takes about a minute, and you'll check everything before it's sent.") + " " : "";
    if (!b.need) return reply({ text: intro + T("First, what do you need help with?"), chips: CONFIG.needs.map((n, i) => chip(T(n.label), { do: "brief-need", i })) });
    if (!b.stage) return reply({ text: intro + T("Where are you today?"), chips: CONFIG.stages.map((s) => chip(T(s), { do: "brief-stage", s })) });
    if (!b.timeline) return reply({ text: T("When would you like to start?"), chips: CONFIG.timelines.map((s) => chip(T(s), { do: "brief-time", s })) });
    const Q = { details: T("In a sentence or two, what do you want to build or fix?"), name: T("Thanks. What's your name?"), email: T("What's your work email? We'll send next steps there."), company: T("And which company are you with?") };
    const PH = { details: T("Describe your project…"), name: T("Your name"), email: "you@company.com", company: T("Company name") };
    for (const k of ["details", "name", "email", "company"]) if (!b[k]) { state.collect = k; input.placeholder = PH[k]; return reply({ text: Q[k], chips: k === "company" || k === "details" ? [chip(T("Skip this"), { do: "brief-skip" })] : [chip(T("Cancel"), { do: "menu" })] }); }
    state.collect = null; input.placeholder = DEFAULT_PH;
    const svc = b.service && CONFIG.services[b.service];
    // b.need / stage / timeline / industry are English; translate for display only
    const brief = AR
      ? { [T("Need")]: T(b.need), [T("Service")]: svc && svc.title, [T("Industry")]: IN(b.industry), [T("Stage")]: T(b.stage), [T("Timeline")]: T(b.timeline), [T("Details")]: b.details, [T("Name")]: b.name, [T("Email")]: b.email, [T("Company")]: b.company }
      : { Need: b.need, Service: svc && svc.title, Industry: b.industry, Stage: b.stage, Timeline: b.timeline, Details: b.details, Name: b.name, Email: b.email, Company: b.company };
    return reply({ text: T("Here's your brief. Check it, then send it to the team. By sending, you agree to our privacy policy."), mood: "happy", brief, chips: [chip(T("Send to the {brand} team", { brand: CONFIG.brand }), { do: "brief-send" }, true), chip(T("Start over"), { do: "brief" })] });
  }

  async function sendBrief() {
    const b = state.brief, svc = b.service && CONFIG.services[b.service];
    // field keys and choice values stay English (the lead email is English)
    const fields = { name: b.name || "", email: b.email || "", Company: b.company && b.company !== "—" ? b.company : "", Need: b.need || "", Service: svc ? svc.titleEn || svc.title : "", Industry: b.industry || "", Stage: b.stage || "", Timeline: b.timeline || "", Details: b.details && b.details !== "—" ? b.details : "", "Source page": location.href };
    if (AR) fields.Language = "Arabic";
    chatRoam.pause("think"); setMood(avatarBot, "think");
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ source: `Chatbot (${CONFIG.botName})` + (AR ? " — Arabic" : ""), fields }) });
      if (!res.ok) throw new Error();
      state = {};
      return reply({ text: T("Sent! Thanks, {name}.", { name: b.name }) + " " + CONFIG.responseTime, mood: "happy", chips: [chip(T("See similar work"), { do: "work", query: b.service ? { service: b.service } : undefined }), chip(T("More options"), { do: "menu" })] });
    } catch (e) {
      return reply({ text: T("Sorry, that didn't go through. You can email us at {email} or try again.", { email: iso(CONFIG.email) }), mood: "oops", chips: [chip(T("Try again"), { do: "brief-send" }, true), chip(T("Email {email}", { email: iso(CONFIG.email) }), { do: "link", url: "mailto:" + CONFIG.email })] });
    }
  }

  function recommend({ need, stage, industry }) {
    const s = need.service && CONFIG.services[need.service];
    const offer = CONFIG.offers.find((o) => o.forStage === stage) || CONFIG.offers[0];
    let text;
    const v = s && { service: s.title, offer: T(offer.name) };
    if (!s) text = T("No problem. The best first step is a short discovery call: we'll look at where you are and recommend the right service, with a real quote.");
    else if (stage === "Just an idea") text = T("For that, I'd look at **{service}**. Since it's early, a **{offer}** with a clear scope is a low-risk first step.", v);
    else if (stage === "Prototype or early version") text = T("For that, I'd look at **{service}**. With something already in place, you can bring in our specialists through an **{offer}** or a defined project.", v);
    else text = T("For that, I'd look at **{service}**. For a live product, **{offer}** gives you a dedicated team that grows with you.", v);
    const p = matchProjects({ service: need.service, industry }).slice(0, 3);
    return [
      { text, cards: s ? [{ tag: T("Service"), title: s.title, desc: s.desc, url: "/services/" + s.slug, cta: T("View the service") }] : [] },
      { text: p.length ? (industry ? T("Projects like it, with {industry} first:", { industry: AR ? IN(industry) : industry.toLowerCase() }) : T("Projects like it:")) : T("We don't have a public case study for that exact mix yet, but our team can walk you through similar builds on a call."), cards: p.map(card), chips: [chip(T("Scope this with me"), { do: "brief", preset: { need: need.need, stage, industry, service: need.service } }, true), chip(T("Pricing and ways to work"), { do: "pricing" }), chip(T("Talk to a person"), { do: "human" })] },
    ];
  }
  // shared service = 3 pts, same industry ranks first; real projects before illustrative ones
  function matchProjects(q = {}) {
    return DATA.projects
      .map((p) => { let s = q.service && p.services.includes(q.service) ? 3 : 0; if (q.industry && p.industry === q.industry) s += q.service ? 2 : 3; if (!q.service && !q.industry) s = 1; return { p, s: s - (p.illustrative ? 0.5 : 0) }; })
      .filter((x) => x.s > 0.5 || (!q.service && !q.industry))
      .sort((a, b) => b.s - a.s)
      .map((x) => x.p);
  }
  const card = (p) => { const ind = p.industryLabel || IN(p.industry); return { tag: p.illustrative ? T("Illustrative · {industry}", { industry: ind }) : ind, title: p.title, desc: p.desc, url: "/case-studies/" + p.slug }; };

  /* ---------- free text ---------- */
  $("pxcForm").onsubmit = (e) => {
    e.preventDefault(); const v = input.value.trim(); if (!v) return; input.value = ""; send.disabled = true; addUser(v);
    if (state.collect) {
      const k = state.collect;
      if (k === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) return reply({ text: T("That doesn't look like an email address. Could you check it?"), mood: "oops" });
      state.brief[k] = k === "email" ? v.toLowerCase() : v.slice(0, k === "details" ? 1500 : 160); return briefNext();
    }
    const r = keyword(v); if (r) reply(r);
  };
  input.oninput = () => (send.disabled = !input.value.trim());

  // Arabic input: drop diacritics/tatweel and unify alef, ta marbuta and
  // alef maqsura so keywords match common spellings. A leading space in a
  // keyword means "start of a word".
  const norm = (x) => x.toLowerCase().replace(/[\u064B-\u065F\u0670\u0640]/g, "").replace(/[أإآ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي");
  const KW = AR ? {
    pricing: ["سعر", "اسعار", "تسعير", "تكلف", "كلفه", "ميزاني", " بكم", "عرض سعر"].map(norm),
    human: ["شخص", "موظف", "انسان", "بشري", "اتصل", "اتصال", "تواصل معكم", "التواصل معكم", "اتواصل", "نتواصل", "تواصلوا", "بريد", "ايميل", "هاتف", "جوال", "واتساب", "مكالمه", "تحدث", "اكلم"].map(norm),
    work: ["امثله", "مثال", "اعمالكم", "سابقه اعمال", "اعمال سابقه", "دراسه حاله", "دراسات حاله", "دراسات الحاله", "مشاريع", "معرض اعمال", "بورتفوليو"].map(norm),
    where: [" اين", " وين", "مكتب", "مكاتب", "مقركم", " مقر", "عنوان", "لاهور", "دبي", "باكستان", "الامارات"].map(norm),
    own: ["ملكيه", "امتلك", "يمتلك", "امتلاك", "الكود", "الشيفره", "الكود المصدري", "حقوق"].map(norm),
    jobs: ["وظيف", "وظائف", "توظيف", "مهنه", "شاغر", "فرص عمل", "فرصه عمل", "انضم", "الانضمام", "تدريب"].map(norm),
    industries: ["قطاع", "صناعه", "صناعات", "مجال عمل", "مجالات", "industr"].map(norm),
    services: ["خدمات", "خدماتكم", "الخدمه", "خدمه", "تقدمون", "تقدموا", "ماذا تفعلون", "ماذا تعملون", "service", "what do you do"].map(norm),
    hello: ["مرحب", "السلام", "اهلا", "هلا", "صباح الخير", "مساء الخير", "hello", " hi ", " hey"].map(norm),
  } : null;
  // Arabic keywords for each service (English words come from the titles)
  const SVC_AR = AR ? {
    "ai-mvp": ["ذكاء اصطناعي", "الذكاء الاصطناعي", "منتج اولي", "نموذج اولي", "منتج جديد", "ساس", "شات بوت", "روبوت محادثه", "روبوتات محادثه", "وكيل ذكي", "وكلاء", "مساعد ذكي", "مساعد صوتي", "وكيل صوتي", "نماذج لغويه"],
    "digital-transformation": ["تحول رقمي", "التحول الرقمي", "اتمته", "سير العمل", "لوحات", "لوحه بيانات", "بيانات", "تحليلات", "ذكاء الاعمال", "تكامل", "ربط الانظمه", "عمليات"],
    "web-crm-software": ["موقع", "مواقع", "متجر", "تجاره الكترونيه", "تطبيق", "تطبيقات", "برمجيات", "برنامج", "نظام", "انظمه", "crm", "erp", "بوابه"],
    "sales-growth": ["مبيعات", "تسويق", "عملاء محتملين", "عملاء جدد", "سيو", "تحسين محركات البحث", "اعلانات", "التواصل الاجتماعي", "سوشيال ميديا", "نمو"],
  } : {};

  function keyword(t) {
    t = AR ? norm(" " + t + " ") : t.toLowerCase();
    const has = (...w) => w.some((x) => t.includes(x));
    const K = (k) => (KW ? KW[k] : []);
    if (has("price", "cost", "budget", "how much", "quote", "rate", ...K("pricing"))) { run({ do: "pricing" }); return null; }
    if (has("human", "person", "talk", "contact", "email", "phone", "call", ...K("human"))) { run({ do: "human" }); return null; }
    if (has("example", "portfolio", "case stud", "your work", "project", ...K("work"))) { run({ do: "work" }); return null; }
    if (has("where", "office", "located", "lahore", "dubai", "address", ...K("where"))) return { text: T("We're based in **Lahore, Pakistan** (head office) and **Dubai, UAE**, and work with clients worldwide."), chips: [chip(T("Find our offices"), { do: "link", url: CONFIG.contactUrl, same: true }), chip(T("More options"), { do: "menu" })] };
    if (has("own", " ip", "code", ...K("own"))) return { text: T("You do. Once the final payment clears, full ownership of the code, designs and any custom IP transfers to your business."), chips: [chip(T("Get a quote"), { do: "brief" }), chip(T("More options"), { do: "menu" })] };
    if (has("job", "career", "hiring", "vacanc", ...K("jobs"))) return { text: T("We're always keen to meet good people. See our open roles on the careers page."), chips: [chip(T("See open roles"), { do: "link", url: "/careers", same: true }), chip(T("More options"), { do: "menu" })] };
    if (AR && has(...K("industries"))) { run({ do: "industries" }); return null; }
    for (const s of DATA.services) {
      const words = [s.titleEn || s.title, ...(s.includedEn || s.included)].join(" ").toLowerCase().split(/[^a-z]+/).filter((w) => w.length > 3 && !["development", "solutions", "services"].includes(w));
      if (AR) words.push(...(SVC_AR[s.slug] || []).map(norm));
      if (words.some((w) => t.includes(w))) return { text: T("Questions about **{service}**?", { service: s.title }) + " " + s.desc, chips: [chip(T("What's included?"), { do: "included", slug: s.slug }), chip(T("Show similar work"), { do: "work", query: { service: s.slug } }), chip(T("Scope this with me"), { do: "brief", preset: { service: s.slug } }, true)] };
    }
    if (AR && has(...K("services"))) { run({ do: "services" }); return null; }
    if (AR && has(...K("hello"))) return { text: T("Hello! How can I help you today?"), mood: "happy", chips: menuChips() };
    return { text: T("I'm not sure about that one, but I can point you the right way. What would you like to do?"), mood: "oops", chips: menuChips() };
  }

  /* ---------- persistence (this browser tab only) ---------- */
  // separate history per language, so /ar never restores English messages
  const STORE = AR ? "pxc-chat-ar" : "pxc-chat";
  function save() { try { sessionStorage.setItem(STORE, JSON.stringify({ history, open: root.classList.contains("pxc-open") })); } catch (e) {} }
  function restore() {
    try {
      const d = JSON.parse(sessionStorage.getItem(STORE) || "null"); if (!d || !d.history.length) return false;
      d.history.forEach((h) => (h.who === "user" ? addUser(h.text) : (history.push(h), renderBot({ ...h, chips: null }))));
      renderBot({ text: T("Welcome back. What would you like to do next?"), chips: menuChips() }); return true;
    } catch (e) { return false; }
  }
  try { const d = JSON.parse(sessionStorage.getItem(STORE) || "null"); if (d && d.open) open(); } catch (e) {}

  return {
    // called on client-side navigation so the teaser matches the new page
    refresh() { teaser.querySelector("span").textContent = teaserText(); },
    destroy() { timers.forEach((t) => clearTimeout(t)); document.removeEventListener("keydown", onKey); root.innerHTML = ""; },
  };
}
