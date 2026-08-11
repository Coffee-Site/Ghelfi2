/* ==========================================================================
   CONTENT — injeta os textos e dados (empresa, cardápio, faq, depoimentos)
   Regra de ouro: nenhum texto fixo do cliente vive no HTML.
   ========================================================================== */

window.App = window.App || { modules: {} };

App.modules.content = (function () {
  const ICONS = {
    tooth: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 3c-2.4 0-3.6 1.3-5 1.3C4.8 4.3 3 5.9 3 8.8c0 2.6.9 4.2 1.6 6.7.6 2.1.9 5 2.6 5 1.5 0 1.3-3.1 2.5-3.1s1 3.1 2.5 3.1c1.7 0 2-2.9 2.6-5 .7-2.5 1.6-4.1 1.6-6.7 0-2.9-1.8-4.5-4-4.5-1.4 0-2.6-1.3-5-1.3z"/></svg>`,
    sparkle: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z"/></svg>`,
    shield: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 3l7 3v5c0 4.6-3 8.4-7 10-4-1.6-7-5.4-7-10V6l7-3z"/></svg>`,
    check: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 6L9 17l-5-5"/></svg>`,
    pin: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 22s7-6.2 7-12a7 7 0 10-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="10" r="2.4"/></svg>`,
    clock: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.2 2"/></svg>`,
    phone: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 4h4l2 5-2.5 1.5a11 11 0 005 5L14 13l5 2v4c0 1.1-.9 2-2 2A15 15 0 014 6c0-1.1.9-2 2-2z"/></svg>`,
    star: `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.9 6.6 7.1.6-5.4 4.7 1.7 7-6.3-3.9L5.7 21l1.7-7L2 9.2l7.1-.6L12 2z"/></svg>`,
  };

  function el(html) {
    const t = document.createElement("template");
    t.innerHTML = html.trim();
    return t.content.firstElementChild;
  }

  function renderHeader(empresa) {
    document.querySelectorAll("[data-bind='empresa.nome']").forEach((n) => (n.textContent = empresa.nome));
    document.querySelectorAll("[data-bind='empresa.slogan']").forEach((n) => (n.textContent = empresa.slogan));
    document.title = `${empresa.nome} — ${empresa.slogan} | Taboão da Serra`;
    const metaDesc = document.querySelector("meta[name='description']");
    if (metaDesc) metaDesc.setAttribute("content", empresa.descricaoCurta);
  }

  function renderHero(empresa) {
    const badgesWrap = document.querySelector("[data-hero-badges]");
    if (badgesWrap) {
      badgesWrap.innerHTML = empresa.selosConfianca
        .slice(0, 3)
        .map((s) => `<div class="hero-badge"><span class="dot"></span><span>${s.descricao}</span></div>`)
        .join("");
    }
    const rt = document.querySelector("[data-hero-rt]");
    if (rt) rt.textContent = `${empresa.responsavelTecnico.nome} · ${empresa.responsavelTecnico.registro}`;
  }

  function renderSpecialties(cardapio) {
    const wrap = document.querySelector("[data-specialties]");
    if (!wrap) return;
    const flatFirstItems = cardapio.categorias.map((c) => c.itens[0].nome);
    wrap.innerHTML = flatFirstItems
      .map(
        (nome) => `
      <div class="specialty-item reveal">
        <span class="ico">${ICONS.check}</span>
        <span>${nome}</span>
      </div>`
      )
      .join("");
  }

  function renderServices(cardapio) {
    const tabsWrap = document.querySelector("[data-service-tabs]");
    const panelsWrap = document.querySelector("[data-service-panels]");
    if (!tabsWrap || !panelsWrap) return;

    tabsWrap.innerHTML = cardapio.categorias
      .map(
        (cat, i) =>
          `<button class="service-tab${i === 0 ? " is-active" : ""}" data-tab="${cat.id}">${cat.nome}</button>`
      )
      .join("");

    panelsWrap.innerHTML = cardapio.categorias
      .map(
        (cat, i) => `
      <div class="service-panel${i === 0 ? " is-active" : ""}" data-panel="${cat.id}">
        ${cat.itens
          .map(
            (item) => `
          <div class="service-card reveal">
            <div class="ico">${ICONS[cat.icone] || ICONS.tooth}</div>
            <h3>${item.nome}</h3>
            <p>${item.descricao}</p>
          </div>`
          )
          .join("")}
      </div>`
      )
      .join("");

    tabsWrap.querySelectorAll(".service-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        tabsWrap.querySelectorAll(".service-tab").forEach((t) => t.classList.remove("is-active"));
        panelsWrap.querySelectorAll(".service-panel").forEach((p) => p.classList.remove("is-active"));
        tab.classList.add("is-active");
        panelsWrap.querySelector(`[data-panel="${tab.dataset.tab}"]`).classList.add("is-active");
      });
    });
  }

  function renderDiferenciais(empresa) {
    const wrap = document.querySelector("[data-diferenciais]");
    if (!wrap) return;
    const icons = ["shield", "sparkle", "check"];
    wrap.innerHTML = empresa.selosConfianca
      .map(
        (selo, i) => `
      <div class="dif-card reveal">
        <div class="ico">${ICONS[icons[i % icons.length]]}</div>
        <h3>${selo.titulo}</h3>
        <p>${selo.descricao}</p>
      </div>`
      )
      .join("");
  }

  function renderTestimonials(depoimentos) {
    const track = document.querySelector("[data-testimonials-track]");
    if (!track) return;
    const stars = Array.from({ length: 5 }).map(() => ICONS.star).join("");
    track.innerHTML = depoimentos.depoimentos
      .map(
        (d) => `
      <div class="t-card reveal">
        <div class="stars">${stars}</div>
        <p>"${d.texto}"</p>
        <div class="author">
          <span class="avatar">${d.nome.charAt(0)}</span>
          <div>
            <b>${d.nome}</b>
            <small>Avaliação no ${depoimentos.fonte}</small>
          </div>
        </div>
      </div>`
      )
      .join("");

    let index = 0;
    const prev = document.querySelector("[data-t-prev]");
    const next = document.querySelector("[data-t-next]");
    function getPerView() {
      return window.innerWidth <= 900 ? 1 : 3;
    }
    function update() {
      const perView = getPerView();
      const max = Math.max(0, depoimentos.depoimentos.length - perView);
      index = Math.min(index, max);
      track.style.transform = `translateX(-${index * (100 / perView)}%)`;
    }
    if (prev)
      prev.addEventListener("click", () => {
        index = Math.max(0, index - 1);
        update();
      });
    if (next)
      next.addEventListener("click", () => {
        const perView = getPerView();
        const max = Math.max(0, depoimentos.depoimentos.length - perView);
        index = Math.min(max, index + 1);
        update();
      });
    window.addEventListener("resize", update);
    update();
  }

  function renderFAQ(faqItems) {
    const wrap = document.querySelector("[data-faq]");
    if (!wrap) return;
    wrap.innerHTML = faqItems
      .map(
        (item, i) => `
      <div class="faq-item reveal" data-faq-item>
        <button class="faq-q" aria-expanded="false">
          <span>${item.pergunta}</span>
          <span class="plus"></span>
        </button>
        <div class="faq-a"><p>${item.resposta}</p></div>
      </div>`
      )
      .join("");

    wrap.querySelectorAll("[data-faq-item]").forEach((item) => {
      const btn = item.querySelector(".faq-q");
      btn.addEventListener("click", () => {
        const isOpen = item.classList.contains("is-open");
        wrap.querySelectorAll("[data-faq-item]").forEach((i) => {
          i.classList.remove("is-open");
          i.querySelector(".faq-q").setAttribute("aria-expanded", "false");
        });
        if (!isOpen) {
          item.classList.add("is-open");
          btn.setAttribute("aria-expanded", "true");
        }
      });
    });
  }

  function renderFooterAndLocation(empresa) {
    document.querySelectorAll("[data-bind='empresa.enderecoCompleto']").forEach((n) => (n.textContent = empresa.endereco.enderecoCompleto));
    document.querySelectorAll("[data-bind='empresa.telefonePrincipal']").forEach((n) => {
      n.textContent = empresa.contato.telefonePrincipal;
      if (n.tagName === "A") n.href = `tel:+55${empresa.contato.telefonePrincipal.replace(/\D/g, "")}`;
    });
    document.querySelectorAll("[data-bind='empresa.instagram']").forEach((n) => {
      if (n.tagName === "A") n.href = empresa.redesSociais.instagram;
    });

    const hoursWrap = document.querySelectorAll("[data-hours]");
    hoursWrap.forEach((wrap) => {
      wrap.innerHTML = empresa.horarioFuncionamento
        .map((h) => `<li><span>${h.dia}</span><b>${h.horario}</b></li>`)
        .join("");
    });

    const year = document.querySelector("[data-year]");
    if (year) year.textContent = new Date().getFullYear();
  }

  function init(data) {
    if (!data.empresa) return;
    renderHeader(data.empresa);
    renderHero(data.empresa);
    if (data.cardapio) {
      renderSpecialties(data.cardapio);
      renderServices(data.cardapio);
    }
    renderDiferenciais(data.empresa);
    if (data.depoimentos) renderTestimonials(data.depoimentos);
    if (data.faq) renderFAQ(data.faq);
    renderFooterAndLocation(data.empresa);
  }

  return { init, ICONS };
})();
