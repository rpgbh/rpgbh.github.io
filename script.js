// RPG BH — site de teste: filtros do Painel de Mesas, timeline e toast de contato.
(function () {
  "use strict";

  // --- Painel de Mesas: filtros por formato e sistema ---
  var formatoAtual = "todos";
  var botoesFormato = document.querySelectorAll("[data-filtro-formato]");
  var selectSistema = document.getElementById("filtro-sistema");
  var cartoes = document.querySelectorAll(".cartao-mesa");
  var vazio = document.getElementById("mesas-vazio");

  function aplicarFiltros() {
    var sistema = selectSistema ? selectSistema.value : "todos";
    var visiveis = 0;
    cartoes.forEach(function (cartao) {
      var okFormato = formatoAtual === "todos" || cartao.dataset.formato === formatoAtual;
      var okSistema = sistema === "todos" || cartao.dataset.sistema === sistema;
      var mostrar = okFormato && okSistema;
      cartao.hidden = !mostrar;
      if (mostrar) visiveis += 1;
    });
    if (vazio) vazio.hidden = visiveis !== 0;
  }

  botoesFormato.forEach(function (botao) {
    botao.addEventListener("click", function () {
      botoesFormato.forEach(function (b) { b.classList.remove("ativo"); });
      botao.classList.add("ativo");
      formatoAtual = botao.dataset.filtroFormato;
      aplicarFiltros();
    });
  });
  if (selectSistema) selectSistema.addEventListener("change", aplicarFiltros);

  // --- Toast de contato (sem expor telefone) ---
  var toast = document.getElementById("toast");
  var toastTimer = null;
  function mostrarToast(texto) {
    if (!toast) return;
    toast.textContent = texto;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.hidden = true; }, 4500);
  }
  document.querySelectorAll("[data-contato]").forEach(function (botao) {
    botao.addEventListener("click", function () {
      mostrarToast("Cartão de exemplo: no painel real, o contato é feito pelo canal do mestre, sem expor o telefone de ninguém.");
    });
  });

  // --- Timeline da história ---
  var marcos = {
    anos90: {
      titulo: "Anos 90 — as primeiras lojas e clubes",
      texto: "O RPG de mesa chega a Belo Horizonte pelas livrarias e lojas especializadas. Surgem os primeiros clubes, as mesas em salas de aula e uma geração de mestres que forma a base da comunidade até hoje."
    },
    diad: {
      titulo: "Dia D RPG BH 2008",
      texto: "O Dia D reúne jogadores de toda a cidade num grande encontro de mesas abertas — um marco da cena belo-horizontina e prova da força da comunidade organizada."
    },
    butecagem: {
      titulo: "Butecagem RPG",
      texto: "RPG em bares e espaços de convivência: a Butecagem leva as mesas para o coração boêmio de BH, misturando jogo, comida de boteco e gente nova chegando para conhecer o hobby."
    },
    hoje: {
      titulo: "Hoje — uma comunidade viva",
      texto: "Clubes, lojas, festivais geek e grupos online mantêm mesas acontecendo toda semana. A RPG BH divulga, conecta e preserva essa história — e o próximo capítulo pode ser a sua mesa."
    }
  };
  var botoesMarco = document.querySelectorAll("[data-marco]");
  var marcoTitulo = document.getElementById("marco-titulo");
  var marcoTexto = document.getElementById("marco-texto");
  botoesMarco.forEach(function (botao) {
    botao.addEventListener("click", function () {
      var dados = marcos[botao.dataset.marco];
      if (!dados) return;
      botoesMarco.forEach(function (b) {
        b.classList.remove("ativo");
        b.setAttribute("aria-selected", "false");
      });
      botao.classList.add("ativo");
      botao.setAttribute("aria-selected", "true");
      if (marcoTitulo) marcoTitulo.textContent = dados.titulo;
      if (marcoTexto) marcoTexto.textContent = dados.texto;
    });
  });
})();
