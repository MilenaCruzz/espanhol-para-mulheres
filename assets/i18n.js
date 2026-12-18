// Idioma: ?lang=pt|en, escolha salva, ou idioma do navegador (português -> pt, resto -> en)
(function () {
  var q = new URLSearchParams(location.search).get("lang");
  var salvo = localStorage.getItem("lang");
  var nav = (navigator.language || "en").toLowerCase().startsWith("pt") ? "pt" : "en";
  window.LANG = q === "pt" || q === "en" ? q : salvo || nav;
  document.documentElement.lang = LANG === "pt" ? "pt-BR" : "en";
})();
var COMUM = {
  navHome: { pt: "Início", en: "Home" }, navQuiz: { pt: "Teste de nível", en: "Level test" },
  navDesafio: { pt: "Desafio 7 dias", en: "7-day challenge" }, navAgendar: { pt: "Agendar aula", en: "Book a lesson" },
  marcaSub: { pt: "Professora de espanhol", en: "Spanish teacher" }, menu: { pt: "Abrir menu", en: "Open menu" },
  rodape: { pt: "Aulas de espanhol online pelo Preply.", en: "Online Spanish lessons on Preply." }
};
window.L = function (v) { return v && typeof v === "object" && !Array.isArray(v) && "pt" in v ? v[LANG] : v; };
window.T = function (k) { var e = (window.TXT || {})[k] || COMUM[k]; return e ? e[LANG] : k; };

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
function montarTopo() {
  var h = document.getElementById("topo"); if (!h) return;
  var base = h.dataset.base || "", pag = h.dataset.pagina;
  var item = function (href, chave, id) { return '<a href="' + href + '" data-i18n="' + chave + '"' + (pag === id ? ' aria-current="page"' : "") + "></a>"; };
  h.className = "topo";
  h.innerHTML = '<div class="container">' +
    '<a class="marca" href="' + (base || "./") + '"><span class="logo" aria-hidden="true">' + CONFIG.nome.charAt(0) + '</span><span>' + CONFIG.nome + '<small data-i18n="marcaSub"></small></span></a>' +
    '<button class="hamburguer" aria-expanded="false" aria-controls="menu"><span class="sr" data-i18n="menu" hidden></span><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button>' +
    '<nav class="menu" id="menu">' + item(base || "./", "navHome", "home") + item(base + "quiz/", "navQuiz", "quiz") + item(base + "desafio/", "navDesafio", "desafio") +
    '<div class="idiomas" role="group" aria-label="Idioma / Language"><button data-l="pt" aria-pressed="' + (LANG === "pt") + '">PT</button><button data-l="en" aria-pressed="' + (LANG === "en") + '">EN</button></div>' +
    '<a class="btn btn-primario btn-pequeno" data-preply="topo" data-i18n="navAgendar"></a></nav></div>';
  var bt = h.querySelector(".hamburguer"), menu = h.querySelector(".menu");
  bt.setAttribute("aria-label", T("menu"));
  bt.onclick = function () { var a = menu.classList.toggle("aberto"); bt.setAttribute("aria-expanded", a); };
  h.querySelectorAll(".idiomas button").forEach(function (b) {
    b.onclick = function () { if (b.dataset.l === LANG) return; localStorage.setItem("lang", b.dataset.l); var u = new URL(location); u.searchParams.delete("lang"); location.href = u; };
  });
}
function montarRodape() {
  var f = document.getElementById("rodape"); if (!f) return;
  f.className = "rodape";
  f.innerHTML = '<div class="container"><span>© ' + new Date().getFullYear() + " " + CONFIG.nome + ' · <span data-i18n="rodape"></span></span><a data-preply="rodape">Preply</a></div>';
}
document.addEventListener("DOMContentLoaded", function () {
  montarTopo(); montarRodape();
  if (window.TXT && TXT._title) document.title = T("_title");
  aplicar();
  document.dispatchEvent(new Event("pronto"));
});
