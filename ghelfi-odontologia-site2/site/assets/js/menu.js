/* ==========================================================================
   MENU — header com estado de scroll + navegação mobile
   ========================================================================== */

window.App = window.App || { modules: {} };

App.modules.menu = (function () {
  function init() {
    const header = document.querySelector(".header");
    const toggle = document.querySelector(".menu-toggle");
    const nav = document.querySelector(".nav");
    const links = document.querySelectorAll(".nav-links a");

    if (header) {
      const onScroll = () => {
        header.classList.toggle("is-scrolled", window.scrollY > 30);
      };
      onScroll();
      window.addEventListener("scroll", onScroll, { passive: true });
    }

    if (toggle && nav) {
      toggle.addEventListener("click", () => {
        const isOpen = nav.classList.toggle("is-open");
        toggle.classList.toggle("is-active", isOpen);
        document.body.style.overflow = isOpen ? "hidden" : "";
      });

      links.forEach((link) => {
        link.addEventListener("click", () => {
          nav.classList.remove("is-open");
          toggle.classList.remove("is-active");
          document.body.style.overflow = "";
        });
      });
    }
  }

  return { init };
})();
