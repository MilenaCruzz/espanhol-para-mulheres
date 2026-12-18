// ======================================================
//  EDITE SÓ ESTE ARQUIVO. Tudo no site sai daqui.
// ======================================================
window.CONFIG = {
  nome: "[SEU NOME]",
  preplyUrl: "https://preply.com/pt/professor/[SEU-PERFIL]",
  siteUrl: "https://[SEU-USUARIO].github.io/espanhol-para-mulheres/",
  foto: "assets/foto.jpg", // troque pelo arquivo da sua foto
  origem: "[Ex.: nativa de Buenos Aires / morei 5 anos em Madri]",
  diferencial: "[Ex.: aulas só de conversação, focadas em quem trava na hora de falar]",
  anosExperiencia: "[X]",
  aulasDadas: "[X]",
  depoimentos: [
    { texto: "[Cole aqui uma avaliação do seu Preply]", autora: "[Nome], [cidade]" },
    { texto: "[Outra avaliação]", autora: "[Nome], [cidade]" },
    { texto: "[Outra avaliação]", autora: "[Nome], [cidade]" }
  ]
};

// Gera o link do Preply com rastreio (UTM), para você ver de onde vieram as alunas.
window.preplyLink = function (origem) {
  var u = new URL(window.CONFIG.preplyUrl);
  u.searchParams.set("utm_source", origem || "site");
  u.searchParams.set("utm_medium", "organico");
  u.searchParams.set("utm_campaign", "espanhol-para-mulheres");
  var ref = new URLSearchParams(location.search).get("ref");
  if (ref) u.searchParams.set("utm_content", ref);
  return u.toString();
};
document.addEventListener("DOMContentLoaded", function () {
  document.querySelectorAll("[data-preply]").forEach(function (a) {
    a.href = preplyLink(a.dataset.preply); a.target = "_blank"; a.rel = "noopener";
  });
  document.querySelectorAll("[data-cfg]").forEach(function (el) {
    el.textContent = window.CONFIG[el.dataset.cfg];
  });
});
