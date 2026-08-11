/* ==========================================================================
   MAP — injeta o embed do Google Maps e o link "como chegar"
   ========================================================================== */

window.App = window.App || { modules: {} };

App.modules.map = (function () {
  function init(empresa) {
    if (!empresa) return;
    const frame = document.querySelector("[data-map-embed]");
    if (frame) {
      frame.src = empresa.endereco.googleMapsEmbed;
      frame.loading = "lazy";
      frame.referrerPolicy = "no-referrer-when-downgrade";
    }
    document.querySelectorAll("[data-map-link]").forEach((node) => {
      node.href = empresa.endereco.googleMapsLink;
      node.target = "_blank";
      node.rel = "noopener";
    });
  }
  return { init };
})();
