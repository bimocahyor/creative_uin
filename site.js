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

  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const pointerSelector = ".cu-space-card, .cu-featured-card, .cu-catalog-card, .cu-button, .cu-nav-admin";

  function bindPointerEffects(root = document) {
    if (!finePointer || reducedMotion) return;
    root.querySelectorAll(pointerSelector).forEach(card => {
      if (card.dataset.pointerBound === "true") return;
      card.dataset.pointerBound = "true";
      let frame = 0;
      let latestX = 50;
      let latestY = 50;
      card.addEventListener("pointermove", event => {
        const rect = card.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        latestX = ((event.clientX - rect.left) / rect.width) * 100;
        latestY = ((event.clientY - rect.top) / rect.height) * 100;
        if (frame) return;
        frame = window.requestAnimationFrame(() => {
          card.style.setProperty("--cu-spot-x", latestX.toFixed(1) + "%");
          card.style.setProperty("--cu-spot-y", latestY.toFixed(1) + "%");
          if (card.matches(".cu-space-card, .cu-featured-card, .cu-catalog-card")) {
            const tiltX = ((latestX - 50) / 50) * 1.8;
            const tiltY = ((50 - latestY) / 50) * 1.8;
            card.style.setProperty("--cu-tilt-x", tiltX.toFixed(2) + "deg");
            card.style.setProperty("--cu-tilt-y", tiltY.toFixed(2) + "deg");
          }
          frame = 0;
        });
      }, { passive: true });
      card.addEventListener("pointerleave", () => {
        if (frame) window.cancelAnimationFrame(frame);
        frame = 0;
        card.style.setProperty("--cu-spot-x", "50%");
        card.style.setProperty("--cu-spot-y", "50%");
        card.style.setProperty("--cu-tilt-x", "0deg");
        card.style.setProperty("--cu-tilt-y", "0deg");
      });
    });
  }

  window.refreshCreativeReveal = function () {
    const nodes = document.querySelectorAll(".cu-reveal:not([data-reveal-observed])");
    nodes.forEach(node => {
      node.setAttribute("data-reveal-observed", "true");
      if (revealObserver) revealObserver.observe(node);
      else node.classList.add("is-visible");
    });
    bindPointerEffects();
  };
  window.refreshCreativeReveal();

  if (!reducedMotion) {
    document.addEventListener("visibilitychange", () => {
      document.documentElement.classList.toggle("cu-tab-hidden", document.hidden);
    });
  }
})();