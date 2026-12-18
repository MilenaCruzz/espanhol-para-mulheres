// Idioma: ?lang=pt|en, escolha salva, ou idioma do navegador (português -> pt, resto -> en)
(function () {
  var q = new URLSearchParams(location.search).get("lang");
  var salvo = localStorage.getItem("lang");
  var nav = (navigator.language || "en").toLowerCase().startsWith("pt") ? "pt" : "en";
  window.LANG = q === "pt" || q === "en" ? q : salvo || nav;
  document.documentElement.lang = LANG === "pt" ? "pt-BR" : "en";
})();
window.L = function (v) { return v && typeof v === "object" && !Array.isArray(v) && "pt" in v ? v[LANG] : v; };
window.T = function (k) { var e = (window.TXT || {})[k]; return e ? e[LANG] : k; };

// Link do Preply. Links curtos de indicação (preply.in) seguem intactos para não quebrar o código de indicação.
window.preplyLink = function (origem) {
  var u = new URL(CONFIG.preplyUrl);
  if (u.hostname.indexOf("preply.com") === -1) return u.toString();
  u.searchParams.set("utm_source", origem || "site");
  u.searchParams.set("utm_medium", "organico");
  u.searchParams.set("utm_campaign", "espanhol-site");
  return u.toString();
};
window.aplicar = function (raiz) {
  raiz = raiz || document;
  raiz.querySelectorAll("[data-i18n]").forEach(function (el) { el.innerHTML = T(el.dataset.i18n); });
  raiz.querySelectorAll("[data-cfg]").forEach(function (el) { el.textContent = L(CONFIG[el.dataset.cfg]); });
  raiz.querySelectorAll("[data-preply]").forEach(function (a) { a.href = preplyLink(a.dataset.preply); a.target = "_blank"; a.rel = "noopener"; });
};
document.addEventListener("DOMContentLoaded", function () {
  var nav = document.querySelector("nav");
  if (nav) {
    var b = document.createElement("button");
    b.className = "idioma";
    b.textContent = LANG === "pt" ? "English" : "Português";
    b.setAttribute("lang", LANG === "pt" ? "en" : "pt");
    b.onclick = function () { localStorage.setItem("lang", LANG === "pt" ? "en" : "pt"); var u = new URL(location); u.searchParams.delete("lang"); location.href = u; };
    nav.appendChild(b);
  }
  if (document.title && window.TXT && TXT._title) document.title = T("_title");
  aplicar();
  document.dispatchEvent(new Event("pronto"));
});
