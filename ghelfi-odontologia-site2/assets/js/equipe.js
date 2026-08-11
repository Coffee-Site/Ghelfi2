/* ==========================================================================
   EQUIPE — módulo novo criado para a Ghelfi (seção "Nossa Equipe")
   ========================================================================== */

window.App = window.App || { modules: {} };

App.modules.equipe = (function () {
  function init(equipe) {
    const wrap = document.querySelector("[data-equipe-grid]");
    if (!wrap || !equipe) return;

    wrap.innerHTML = equipe
      .map(
        (pessoa) => `
      <div class="team-col reveal">
        <div class="team-card${pessoa.destaque ? " is-lead" : ""}">
          <img src="${pessoa.imagem}" alt="${pessoa.nome} — ${pessoa.cargo}" loading="lazy">
        </div>
        <div class="team-caption">
          <strong>${pessoa.nome}</strong>
          <span>${pessoa.cargo}</span>
        </div>
      </div>`
      )
      .join("");
  }

  return { init };
})();
