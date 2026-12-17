/*
 * Zecadd Solutions: opt-in GA4 (loaded only when NEXT_PUBLIC_GA_MEASUREMENT_ID is set at build time).
 * - Consent Mode v2: storage denied by default in the EEA, UK and Switzerland until a consent banner grants it.
 * - Events: book_discovery_call_click, email_click, studio_click.
 * - AI referrals: ai_referral event + ai_referrer user property for ChatGPT, Perplexity, Claude, Gemini, Copilot.
 */
(function () {
  var el = document.currentScript;
  var id = el && el.getAttribute("data-ga");
  if (!id || !/^G-[A-Z0-9]+$/.test(id)) return;

  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  window.gtag = gtag;

  var EEA_UK_CH = ["AT","BE","BG","HR","CY","CZ","DK","EE","FI","FR","DE","GR","HU","IE","IT","LV","LT","LU","MT","NL",
    "PL","PT","RO","SK","SI","ES","SE","IS","LI","NO","GB","CH"];
  var denied = { ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied", analytics_storage: "denied" };
  gtag("consent", "default", Object.assign({ region: EEA_UK_CH }, denied));
  gtag("consent", "default", { ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied", analytics_storage: "granted" });

  var AI = {
    "chatgpt.com": "chatgpt", "chat.openai.com": "chatgpt",
    "perplexity.ai": "perplexity", "www.perplexity.ai": "perplexity",
    "claude.ai": "claude",
    "gemini.google.com": "gemini",
    "copilot.microsoft.com": "copilot"
  };
  var ai = null;
  try { ai = AI[new URL(document.referrer).hostname] || null; } catch { /* no referrer */ }
  if (!ai) {
    var utm = new URLSearchParams(location.search).get("utm_source");
    if (utm) ai = AI[utm.toLowerCase()] || null;
  }

  gtag("js", new Date());
  if (ai) gtag("set", "user_properties", { ai_referrer: ai });
  gtag("config", id);
  if (ai) gtag("event", "ai_referral", { ai_source: ai, landing_page: location.pathname });

  var s = document.createElement("script");
  s.async = true;
  s.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(id);
  document.head.appendChild(s);

  document.addEventListener("click", function (e) {
    var a = e.target && e.target.closest ? e.target.closest("a[href]") : null;
    if (!a) return;
    var href = a.href, ev = null;
    if (href.indexOf("https://calendar.app.google/") === 0 || href.indexOf("https://calendar.google.com/") === 0) ev = "book_discovery_call_click";
    else if (href.indexOf("https://wa.me/") === 0) ev = "whatsapp_click";
    else if (href.indexOf("mailto:") === 0) ev = "email_click";
    else if (/^https:\/\/(www\.)?zecadd\.com(\/|$)/.test(href)) ev = "studio_click";
    if (!ev) return;
    gtag("event", ev, {
      link_url: href,
      link_text: (a.textContent || "").replace(/\s+/g, " ").trim().slice(0, 100),
      page_path: location.pathname,
      ai_source: ai || undefined
    });
  }, true);
})();
