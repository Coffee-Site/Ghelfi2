/* ==========================================================================
   CONTACT — liga os botões de telefone e "copiar endereço"
   ========================================================================== */

window.App = window.App || { modules: {} };

App.modules.contact = (function () {
  function init(data) {
    const empresa = data.empresa;
    if (!empresa) return;

    document.querySelectorAll("[data-call-link]").forEach((node) => {
      node.href = `tel:+55${empresa.contato.telefonePrincipal.replace(/\D/g, "")}`;
    });

    const copyBtn = document.querySelector("[data-copy-address]");
    if (copyBtn) {
      copyBtn.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(empresa.endereco.enderecoCompleto);
          const original = copyBtn.textContent;
          copyBtn.textContent = "Endereço copiado!";
          setTimeout(() => (copyBtn.textContent = original), 2200);
        } catch (err) {
          console.error("Não foi possível copiar o endereço:", err);
        }
      });
    }
  }
  return { init };
})();
