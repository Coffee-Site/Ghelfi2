/* ==========================================================================
   GALLERY — grade de fotos de pacientes + lightbox compartilhado
   (o lightbox é reaproveitado pelo módulo antesdepois.js)
   ========================================================================== */

window.App = window.App || { modules: {} };

App.modules.gallery = (function () {
  let lightbox, lbImg, currentImages = [], currentIndex = 0;

  function ensureLightbox() {
    if (lightbox) return;
    lightbox = document.createElement("div");
    lightbox.className = "lightbox";
    lightbox.innerHTML = `
      <button class="lb-close" aria-label="Fechar">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 6l12 12M18 6L6 18"/></svg>
      </button>
      <button class="lb-nav lb-prev" aria-label="Anterior">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 6l-6 6 6 6"/></svg>
      </button>
      <img alt="">
      <button class="lb-nav lb-next" aria-label="Próxima">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 6l6 6-6 6"/></svg>
      </button>`;
    document.body.appendChild(lightbox);
    lbImg = lightbox.querySelector("img");

    lightbox.querySelector(".lb-close").addEventListener("click", closeLightbox);
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });
    lightbox.querySelector(".lb-prev").addEventListener("click", () => step(-1));
    lightbox.querySelector(".lb-next").addEventListener("click", () => step(1));
    document.addEventListener("keydown", (e) => {
      if (!lightbox.classList.contains("is-open")) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") step(-1);
      if (e.key === "ArrowRight") step(1);
    });
  }

  function step(dir) {
    currentIndex = (currentIndex + dir + currentImages.length) % currentImages.length;
    lbImg.src = currentImages[currentIndex];
  }

  function openLightbox(images, startIndex) {
    ensureLightbox();
    currentImages = images;
    currentIndex = startIndex || 0;
    lbImg.src = currentImages[currentIndex];
    lightbox.classList.add("is-open");
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove("is-open");
    document.body.style.overflow = "";
  }

  function renderPatientGallery(items) {
    const wrap = document.querySelector("[data-gallery-grid]");
    if (!wrap || !items) return;

    wrap.innerHTML = items
      .map(
        (item, i) => `
      <div class="gallery-item reveal" data-index="${i}">
        <img src="${item.imagem}" alt="${item.legenda}" loading="lazy">
      </div>`
      )
      .join("");

    const images = items.map((i) => i.imagem);
    wrap.querySelectorAll(".gallery-item").forEach((node) => {
      node.addEventListener("click", () => openLightbox(images, Number(node.dataset.index)));
    });
  }

  function init(galeria) {
    renderPatientGallery(galeria);
  }

  return { init, openLightbox };
})();
