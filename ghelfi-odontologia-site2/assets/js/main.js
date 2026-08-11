/* ==========================================================================
   MAIN — orquestra o carregamento dos dados e a inicialização dos módulos
   ========================================================================== */

window.App = window.App || { modules: {} };

(function () {
  const DATA_PATHS = {
    empresa: "assets/data/empresa.json",
    cardapio: "assets/data/cardapio.json",
    faq: "assets/data/faq.json",
    depoimentos: "assets/data/depoimentos.json",
    equipe: "assets/data/equipe.json",
    antesdepois: "assets/data/antesdepois.json",
    galeria: "assets/data/galeria.json",
  };

  async function fetchJSON(path) {
    const res = await fetch(path);
    if (!res.ok) throw new Error("Falha ao carregar " + path);
    return res.json();
  }

  async function loadAllData() {
    const entries = Object.entries(DATA_PATHS);
    const results = await Promise.all(
      entries.map(([, path]) => fetchJSON(path).catch((err) => {
        console.error(err);
        return null;
      }))
    );
    const data = {};
    entries.forEach(([key], i) => (data[key] = results[i]));
    return data;
  }

  function boot(data) {
    App.data = data;

    if (App.modules.menu) App.modules.menu.init();
    if (App.modules.content) App.modules.content.init(data);
    if (App.modules.whatsapp) App.modules.whatsapp.init(data.empresa);
    if (App.modules.equipe) App.modules.equipe.init(data.equipe);
    if (App.modules.antesdepois) App.modules.antesdepois.init(data.antesdepois);
    if (App.modules.gallery) App.modules.gallery.init(data.galeria);
    if (App.modules.contact) App.modules.contact.init(data);
    if (App.modules.map) App.modules.map.init(data.empresa);

    // animações por último, depois que o DOM já tem conteúdo real
    if (App.modules.animations) App.modules.animations.init();

    document.documentElement.classList.add("is-ready");
  }

  document.addEventListener("DOMContentLoaded", () => {
    loadAllData().then(boot).catch((err) => {
      console.error("Erro ao inicializar o site:", err);
    });
  });
})();
