// Rastreio de anúncios com consentimento (LGPD/GDPR).
// Nada é carregado sem IDs no config.js e sem a pessoa clicar em "Aceitar".
(function () {
  var C = window.CONFIG || {};
  var temIds = !!(C.metaPixelId || C.googleTagId);
  var CHAVE = "consentimento-cookies";
  var TX = {
    msg: { pt: "Usamos cookies para medir o resultado dos nossos anúncios. Você aceita?", en: "We use cookies to measure how our ads perform. Do you accept?" },
    sim: { pt: "Aceitar", en: "Accept" }, nao: { pt: "Recusar", en: "Decline" },
    pol: { pt: "Saiba mais", en: "Learn more" }
  };
  var t = function (k) { return TX[k][window.LANG || "pt"]; };

  // Guarda os UTMs do anúncio para enviar junto com a conversão
  var qs = new URLSearchParams(location.search), utm = {};
  ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "objetivo"].forEach(function (k) { if (qs.get(k)) utm[k] = qs.get(k); });
  if (Object.keys(utm).length) sessionStorage.setItem("utm", JSON.stringify(utm));
  var UTM = JSON.parse(sessionStorage.getItem("utm") || "{}");

  // Google Consent Mode: começa negado
  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function () { dataLayer.push(arguments); };
  gtag("consent", "default", { ad_storage: "denied", analytics_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" });

  var carregado = false;
  function carregar() {
    if (carregado) return; carregado = true;
    gtag("consent", "update", { ad_storage: "granted", analytics_storage: "granted", ad_user_data: "granted", ad_personalization: "granted" });
    if (C.googleTagId) {
      var g = document.createElement("script"); g.async = true; g.src = "https://www.googletagmanager.com/gtag/js?id=" + C.googleTagId; document.head.appendChild(g);
      gtag("js", new Date()); gtag("config", C.googleTagId);
      var ads = (C.googleAdsConversao || "").split("/")[0];
      if (ads && ads !== C.googleTagId) gtag("config", ads);
    }
    if (C.metaPixelId) {
      !function (f, b, e, v, n, t, s) { if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments) }; if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = "2.0"; n.queue = []; t = b.createElement(e); t.async = !0; t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s) }(window, document, "script", "https://connect.facebook.net/en_US/fbevents.js");
      fbq("init", C.metaPixelId); fbq("track", "PageView");
    }
  }

  // Clique em qualquer botão do Preply = conversão (Lead)
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("[data-preply]");
    if (!a || !carregado) return;
    var dados = Object.assign({ botao: a.dataset.preply, idioma: window.LANG }, UTM);
    if (window.fbq && C.metaPixelId) fbq("track", "Lead", dados);
    if (C.googleTagId) gtag("event", "generate_lead", dados);
    if (C.googleAdsConversao) gtag("event", "conversion", { send_to: C.googleAdsConversao });
  }, true);

  function banner() {
    var base = (document.getElementById("topo") || {}).dataset ? document.getElementById("topo").dataset.base || "" : "";
    var d = document.createElement("div"); d.className = "cookies"; d.setAttribute("role", "dialog"); d.setAttribute("aria-live", "polite");
    d.innerHTML = '<p>' + t("msg") + ' <a href="' + base + 'privacidade/">' + t("pol") + '</a></p><div class="cookies-acoes"><button class="btn btn-secundario btn-pequeno" data-c="nao">' + t("nao") + '</button><button class="btn btn-primario btn-pequeno" data-c="sim">' + t("sim") + '</button></div>';
    d.querySelectorAll("button").forEach(function (b) {
      b.onclick = function () { localStorage.setItem(CHAVE, b.dataset.c); d.remove(); if (b.dataset.c === "sim") carregar(); };
    });
    document.body.appendChild(d);
  }

  function iniciar() {
    if (!temIds) return;
    var c = localStorage.getItem(CHAVE);
    if (c === "sim") carregar(); else if (!c) banner();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", iniciar); else iniciar();
  window.reabrirCookies = function () { localStorage.removeItem(CHAVE); location.reload(); };
})();
