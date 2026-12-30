(() => {
  "use strict";
  const loader = document.getElementById("pageLoader");
  const header = document.querySelector(".cu-header");
  const nav = document.getElementById("mainNav");
  const toggle = document.getElementById("menuToggle");
  const progress = document.getElementById("scrollProgress");
  const year = document.getElementById("currentYear");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function hideLoader() {
    if (!loader) return;
    loader.classList.add("is-hidden");
    window.setTimeout(() => loader.remove(), 800);
  }
  if (document.readyState === "complete") window.setTimeout(hideLoader, 220);
  else window.addEventListener("load", () => window.setTimeout(hideLoader, 260), { once: true });
  window.setTimeout(hideLoader, 4200);

  if (year) year.textContent = String(new Date().getFullYear());

  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Tutup navigasi" : "Buka navigasi");
    });
    nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Buka navigasi");
    }));
    document.addEventListener("click", event => {
      if (!nav.contains(event.target) && !toggle.contains(event.target)) {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", "Buka navigasi");
      }
    });
  }

  function updateScroll() {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    if (progress) progress.style.width = (ratio * 100).toFixed(2) + "%";
    if (header) header.classList.toggle("is-scrolled", window.scrollY > 12);
  }
  window.addEventListener("scroll", updateScroll, { passive: true });
  window.addEventListener("resize", updateScroll);
  updateScroll();

  const revealObserver = !reducedMotion && "IntersectionObserver" in window
    ? new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" })
    : null;

  window.refreshCreativeReveal = function () {
    const nodes = document.querySelectorAll(".cu-reveal:not([data-reveal-observed])");
    nodes.forEach(node => {
      node.setAttribute("data-reveal-observed", "true");
      if (revealObserver) revealObserver.observe(node);
      else node.classList.add("is-visible");
    });
  };
  window.refreshCreativeReveal();

  if (!reducedMotion) {
    document.addEventListener("visibilitychange", () => {
      document.documentElement.classList.toggle("cu-tab-hidden", document.hidden);
    });
  }
})();