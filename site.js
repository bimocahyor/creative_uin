(() => {
  "use strict";
  const header = document.querySelector(".cu-header");
  const nav = document.getElementById("mainNav");
  const toggle = document.getElementById("menuToggle");
  const progress = document.getElementById("scrollProgress");
  const year = document.getElementById("currentYear");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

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

  // Editorial page transitions: capture the interaction point and reveal the
  // destination with a lightweight, category-specific visual.
  const transitionKey = "cu-route-transition-v1";
  let transitionNavigationStarted = false;

  function routeKind(pathname) {
    const path = String(pathname || "").toLowerCase();
    if (/\/(books|books\.html)$/.test(path)) return "books";
    if (/\/(journals|journals\.html)$/.test(path)) return "journals";
    if (/\/(merchandise|merchandise\.html)$/.test(path)) return "merchandise";
    if (/\/(index\.html)?$/.test(path)) return "home";
    return "";
  }

  function saveTransition(details) {
    try {
      sessionStorage.setItem(transitionKey, JSON.stringify({
        kind: details.kind,
        x: details.x ?? 50,
        y: details.y ?? 50,
        side: details.side || "center",
        direction: details.direction || "forward",
        at: Date.now()
      }));
      return true;
    } catch (error) {
      console.warn("CREATIVE UIN transition storage unavailable:", error);
      return false;
    }
  }

  function readTransition() {
    try {
      const raw = sessionStorage.getItem(transitionKey);
      if (!raw) return null;
      sessionStorage.removeItem(transitionKey);
      const details = JSON.parse(raw);
      if (!details || Date.now() - Number(details.at || 0) > 12000) return null;
      if (!["books", "journals", "merchandise", "home"].includes(details.kind)) return null;
      return details;
    } catch (error) {
      try { sessionStorage.removeItem(transitionKey); } catch (_) {}
      return null;
    }
  }

  function createRouteTransition(details) {
    if (reducedMotion || !document.body) {
      document.documentElement.classList.remove("cu-transition-pending");
      return;
    }
    if (document.querySelector(".cu-route-transition")) {
      document.documentElement.classList.remove("cu-transition-pending");
      return;
    }

    const x = Math.max(0, Math.min(100, Number(details.x ?? 50)));
    const y = Math.max(0, Math.min(100, Number(details.y ?? 50)));
    const side = details.side === "left" ? "from-left" :
      details.side === "right" ? "from-right" : "";
    const direction = details.direction === "back" ? "back" : "forward";
    const overlay = document.createElement("div");
    overlay.className = "cu-route-transition cu-route-transition--" + details.kind +
      (side ? " cu-route-transition--" + side : "") +
      (direction === "back" ? " cu-route-transition--back" : "");
    overlay.setAttribute("aria-hidden", "true");
    overlay.style.setProperty("--cu-transition-x", x.toFixed(2) + "%");
    overlay.style.setProperty("--cu-transition-y", y.toFixed(2) + "%");
    const originX = window.innerWidth * x / 100;
    const originY = window.innerHeight * y / 100;
    const farX = Math.max(originX, window.innerWidth - originX);
    const farY = Math.max(originY, window.innerHeight - originY);
    const diameter = Math.ceil(Math.hypot(farX, farY) * 2 + 32);
    overlay.style.setProperty("--cu-transition-size", diameter + "px");

    overlay.innerHTML =
      '<div class="cu-transition-orb"></div>' +
      '<div class="cu-transition-visual">' +
        '<div class="cu-transition-book-spread">' +
          '<span class="cu-transition-page cu-transition-page-left"><small>CREATIVE UIN / LITERASI</small><strong>IDEAS<br>IN MOTION.</strong><i></i><b>RUANG KARYA & PENGETAHUAN</b></span>' +
          '<span class="cu-transition-page cu-transition-page-right"><small>FISIP · UIN BANDUNG</small><strong>THE ART<br>OF THINKING<br>FORWARD.</strong><i></i><b>OPEN A NEW PERSPECTIVE</b></span>' +
        '</div>' +
        '<div class="cu-transition-book-single"><small>CREATIVE UIN / LITERASI</small><strong>IDEAS<br>IN MOTION.</strong><i></i><b>RUANG KARYA & PENGETAHUAN</b></div>' +
        '<div class="cu-transition-journal-sheet"><small>CREATIVE UIN / JOURNAL</small><strong>THE SOCIAL<br>SCIENCE<br>REVIEW.</strong><i></i><span>RESEARCH · KNOWLEDGE · PERSPECTIVE</span><b>FISIP / UIN BANDUNG</b></div>' +
        '<div class="cu-transition-product"><span>CU</span><strong>MAKE<br>IDEAS<br>MATTER.</strong><small>CREATIVE GOODS / FISIP</small></div>' +
        '<div class="cu-transition-home-mark">C<span>U</span><small>CREATIVE UIN</small></div>' +
      '</div>';

    // Reveal the destination beneath the transition instead of removing
    // the overlay abruptly at the final frame.
    const transitionDuration = 2000;
    document.body.classList.add("cu-route-entering");
    document.documentElement.classList.add("cu-transitioning");
    document.body.appendChild(overlay);
    // The destination is now protected by the transition layer; release
    // the early-paint guard in the same task.
    document.documentElement.classList.remove("cu-transition-pending");

    window.setTimeout(() => {
      overlay.remove();
      document.body.classList.remove("cu-route-entering");
      document.documentElement.classList.remove("cu-transitioning");
    }, transitionDuration + 60);
  }

  function playStoredTransition() {
    const details = readTransition();
    if (details && !reducedMotion) {
      // Also covers pages restored from the back/forward cache.
      document.documentElement.classList.add("cu-transition-pending");
      createRouteTransition(details);
    }
  }

  // Read on normal navigations and BFCache restores.
  playStoredTransition();
  window.addEventListener("pagereveal", playStoredTransition);
  window.addEventListener("pageshow", event => {
    if (event.persisted) playStoredTransition();
  });

  // Save the actual tap/click origin for same-origin destination pages.
  document.addEventListener("click", event => {
    if (event.defaultPrevented || event.button !== 0 ||
        event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const anchor = event.target.closest?.("a[href]");
    if (!anchor || anchor.hasAttribute("download")) return;
    const target = (anchor.getAttribute("target") || "").toLowerCase();
    if (target && target !== "_self") return;

    let destination;
    try { destination = new URL(anchor.href, window.location.href); }
    catch (_) { return; }
    if (destination.origin !== window.location.origin ||
        destination.pathname === window.location.pathname) return;

    const kind = routeKind(destination.pathname);
    if (!kind) return;

    const width = Math.max(1, window.innerWidth);
    const height = Math.max(1, window.innerHeight);
    const hasPointerOrigin = event.detail !== 0;
    const x = hasPointerOrigin ? Math.max(0, Math.min(100, (event.clientX / width) * 100)) : 50;
    const y = hasPointerOrigin ? Math.max(0, Math.min(100, (event.clientY / height) * 100)) : 48;
    const side = x < 50 ? "left" : "right";
    const currentKind = routeKind(window.location.pathname);
    const direction = kind === "home" && currentKind && currentKind !== "home" ? "back" : "forward";
    const visualKind = direction === "back" ? currentKind : kind;
    transitionNavigationStarted = saveTransition({
      kind: visualKind || kind, x, y, side, direction
    });
  }, true);

  // Browser Back/Forward does not produce a link click. Recover a centered
  // origin from the navigation activation so the reverse transition is kept.
  window.addEventListener("pageswap", event => {
    const activation = event.activation;
    if (!activation || activation.navigationType !== "traverse") return;
    if (transitionNavigationStarted) return;

    let destination;
    try { destination = new URL(activation.entry?.url || ""); }
    catch (_) { return; }
    if (destination.origin !== window.location.origin) return;
    const destinationKind = routeKind(destination.pathname);
    if (!destinationKind) return;
    const currentKind = routeKind(window.location.pathname);
    saveTransition({
      kind: currentKind || destinationKind,
      x: 50, y: 48, side: "center", direction: "back"
    });
  });

})();