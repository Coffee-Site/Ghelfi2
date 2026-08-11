/* ==========================================================================
   WHATSAPP — monta os links wa.me a partir de empresa.contato.whatsapp
   Correção aplicada: versões antigas do template liam empresa.whatsapp
   (raiz do objeto) e sempre caíam no número de fallback. O número correto
   mora em empresa.contato.whatsapp.
   ========================================================================== */

window.App = window.App || { modules: {} };

App.modules.whatsapp = (function () {
  const FALLBACK_NUMBER = "5511999999999";
  const DEFAULT_MESSAGE = "Olá! Encontrei o site da Ghelfi Odontologia e gostaria de agendar uma avaliação.";

  function buildLink(number, message) {
    const digits = (number || FALLBACK_NUMBER).replace(/\D/g, "");
    return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
  }

  function init(empresa) {
    if (!empresa) return;
    const number = empresa.contato && empresa.contato.whatsapp;
    const link = buildLink(number, DEFAULT_MESSAGE);

    document.querySelectorAll("[data-whatsapp-link]").forEach((node) => {
      const customMsg = node.getAttribute("data-whatsapp-msg");
      node.href = customMsg ? buildLink(number, customMsg) : link;
      node.target = "_blank";
      node.rel = "noopener";
    });

    document.querySelectorAll("[data-bind='empresa.whatsappDisplay']").forEach((n) => {
      n.textContent = empresa.contato.whatsappDisplay;
    });
  }

  return { init };
})();
