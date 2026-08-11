/* ==========================================================================
   ANIMATIONS — revela elementos ao entrar na viewport (IntersectionObserver)
   ========================================================================== */

window.App = window.App || { modules: {} };

App.modules.animations = (function () {
  let observer;

  function observe() {
    if (!observer) return;
    document.querySelectorAll(".reveal:not(.is-observed), .reveal-stagger:not(.is-observed)").forEach((node) => {
      node.classList.add("is-observed");
      observer.observe(node);
    });
  }

  function init() {
    if (!("IntersectionObserver" in window)) {
      document.querySelectorAll(".reveal, .reveal-stagger").forEach((n) => n.classList.add("is-visible"));
      return;
    }
    observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -60px 0px" }
    );
    observe();
  }

  return { init, observe };
})();
