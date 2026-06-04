/* ============================================================
   Lustré By Lubnah — main.js
   ============================================================ */

(function () {
  "use strict";

  /* --- Nav scroll shadow ---------------------------------- */
  const nav = document.querySelector(".nav");

  if (nav) {
    const onScroll = () => {
      nav.classList.toggle("scrolled", window.scrollY > 24);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* --- Hamburger toggle ----------------------------------- */
  const hamburger = document.querySelector(".nav__hamburger");
  const drawer    = document.querySelector(".nav__drawer");

  if (hamburger && drawer) {
    hamburger.addEventListener("click", () => {
      const isOpen = hamburger.classList.toggle("open");
      drawer.classList.toggle("open", isOpen);
      hamburger.setAttribute("aria-expanded", isOpen);
    });
  }

  /* --- Active nav link ------------------------------------ */
  const currentPath = window.location.pathname.replace(/\/$/, "") || "/";

  document.querySelectorAll(".nav__links a, .nav__drawer a[href]").forEach(link => {
    const href = link.getAttribute("href").replace(/\/$/, "") || "/";
    if (href === currentPath || (href !== "/" && currentPath.startsWith(href))) {
      link.classList.add("active");
    }
  });

  /* --- Scroll reveal (IntersectionObserver) --------------- */
  const reveals = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window && reveals.length) {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    reveals.forEach(el => observer.observe(el));
  } else {
    /* Fallback: just show everything */
    reveals.forEach(el => el.classList.add("visible"));
  }

  /* --- Close drawer on resize to desktop ------------------ */
  window.addEventListener("resize", () => {
    if (window.innerWidth > 900 && hamburger && drawer) {
      hamburger.classList.remove("open");
      drawer.classList.remove("open");
      hamburger.setAttribute("aria-expanded", "false");
    }
  });
})();
