/* ==========================================================================
   ANTES E DEPOIS — módulo novo criado para a Ghelfi (casos reais de pacientes)
   Reaproveita o lightbox do módulo gallery.js
   ========================================================================== */

window.App = window.App || { modules: {} };

App.modules.antesdepois = (function () {
  let allCases = [];

  function renderGrid(list) {
    const wrap = document.querySelector("[data-ad-grid]");
    if (!wrap) return;
    wrap.innerHTML = list
      .map(
        (item, i) => `
      <div class="ad-item reveal" data-index="${i}">
        <img src="${item.imagem}" alt="${item.titulo} — antes e depois" loading="lazy">
        <span class="tag">${item.titulo}</span>
        <span class="expand">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M8 3H3v5M16 3h5v5M21 16v5h-5M8 21H3v-5"/></svg>
        </span>
      </div>`
      )
      .join("");

    const images = list.map((i) => i.imagem);
    wrap.querySelectorAll(".ad-item").forEach((node) => {
      node.addEventListener("click", () => {
        if (App.modules.gallery) App.modules.gallery.openLightbox(images, Number(node.dataset.index));
      });
    });
  }

  function renderFilters(cases) {
    const wrap = document.querySelector("[data-ad-filters]");
    if (!wrap) return;
    const categorias = ["Todos", ...new Set(cases.map((c) => c.categoria))];
    wrap.innerHTML = categorias
      .map((cat, i) => `<button class="ad-filter${i === 0 ? " is-active" : ""}" data-filter="${cat}">${cat}</button>`)
      .join("");

    wrap.querySelectorAll(".ad-filter").forEach((btn) => {
      btn.addEventListener("click", () => {
        wrap.querySelectorAll(".ad-filter").forEach((b) => b.classList.remove("is-active"));
        btn.classList.add("is-active");
        const filter = btn.dataset.filter;
        const filtered = filter === "Todos" ? allCases : allCases.filter((c) => c.categoria === filter);
        renderGrid(filtered);
        if (App.modules.animations) App.modules.animations.observe();
      });
    });
  }

  function init(cases) {
    if (!cases) return;
    allCases = cases;
    renderFilters(cases);
    renderGrid(cases);
  }

  return { init };
})();
