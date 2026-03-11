(() => {
  const navToggle = document.querySelector(".nav-toggle");
  const nav = document.getElementById("site-nav");
  const header = document.querySelector(".site-header");

  const closeMenu = () => {
    if (!nav || !navToggle) return;
    nav.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
  };

  if (navToggle && nav) {
    navToggle.addEventListener("click", () => {
      const open = nav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(open));
    });

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("click", (event) => {
      const target = event.target;
      if (!(target instanceof Node)) return;
      if (!nav.contains(target) && target !== navToggle) {
        closeMenu();
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        closeMenu();
      }
    });
  }

  if (header) {
    const setHeaderState = () => {
      header.classList.toggle("is-scrolled", window.scrollY > 8);
    };
    setHeaderState();
    window.addEventListener("scroll", setHeaderState, { passive: true });
  }

  const page = document.body.dataset.page;
  document.querySelectorAll(".nav-link").forEach((link) => {
    if (link.dataset.page === page) {
      link.classList.add("is-active");
    }
  });

  const revealNodes = Array.from(document.querySelectorAll("[data-reveal]"));
  revealNodes.forEach((node, index) => {
    node.style.setProperty("--delay", `${Math.min(index * 58, 420)}ms`);
  });

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealNodes.forEach((node) => node.classList.add("is-visible"));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -5% 0px" }
    );

    revealNodes.forEach((node) => revealObserver.observe(node));
  }

  const autoVideos = Array.from(document.querySelectorAll("video.auto-video"));
  if (!reduceMotion && autoVideos.length && "IntersectionObserver" in window) {
    const videoObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const el = entry.target;
          if (!(el instanceof HTMLVideoElement)) return;
          if (entry.isIntersecting) {
            const promise = el.play();
            if (promise && typeof promise.catch === "function") {
              promise.catch(() => {
                // Ignore autoplay restrictions and keep poster fallback.
              });
            }
          } else {
            el.pause();
          }
        });
      },
      { threshold: 0.45 }
    );

    autoVideos.forEach((video) => videoObserver.observe(video));
  }

  const filterButtons = Array.from(document.querySelectorAll("[data-filter-btn]"));
  const galleryItems = Array.from(document.querySelectorAll(".gallery-item"));

  if (filterButtons.length && galleryItems.length) {
    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = btn.dataset.filterBtn || "all";

        filterButtons.forEach((button) => button.classList.remove("is-active"));
        btn.classList.add("is-active");

        galleryItems.forEach((item) => {
          const category = item.dataset.category || "";
          const visible = target === "all" || category.includes(target);
          item.classList.toggle("is-hidden", !visible);
        });
      });
    });
  }

  const parallaxItems = Array.from(document.querySelectorAll("[data-parallax]"));
  const stripeParallaxItems = Array.from(document.querySelectorAll("[data-stripe-parallax]"));

  if (!reduceMotion && (parallaxItems.length || stripeParallaxItems.length)) {
    let ticking = false;

    const applyParallax = () => {
      const mobileFactor = window.innerWidth < 720 ? 0.45 : 1;

      parallaxItems.forEach((item) => {
        const speed = (Number(item.getAttribute("data-parallax")) || 0.12) * mobileFactor;
        const rect = item.getBoundingClientRect();
        const viewportCenter = window.innerHeight / 2;
        const elementCenter = rect.top + rect.height / 2;
        const delta = viewportCenter - elementCenter;
        const shift = delta * speed;
        item.style.setProperty("--parallax-y", `${shift.toFixed(2)}px`);
      });

      stripeParallaxItems.forEach((item) => {
        const speed = (Number(item.getAttribute("data-stripe-parallax")) || 0.05) * mobileFactor;
        const rect = item.getBoundingClientRect();
        const viewportCenter = window.innerHeight / 2;
        const elementCenter = rect.top + rect.height / 2;
        const delta = viewportCenter - elementCenter;
        const shift = delta * speed;
        item.style.setProperty("--stripe-y", `${shift.toFixed(2)}px`);
      });

      ticking = false;
    };

    const onScrollOrResize = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(applyParallax);
    };

    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize);
    applyParallax();
  }

  window.requestAnimationFrame(() => {
    document.body.classList.add("is-ready");
  });
})();

