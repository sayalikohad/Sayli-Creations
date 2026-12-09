import { useLayoutEffect } from "react";
import { useLocation } from "react-router-dom";

// Kis class par kaunsi animation chalegi
const GROUPS = {
  up: [
    ".category-card",
    ".about-content",
    ".collection-content",
    ".collection-card",
    ".about-section-intro",
    ".trusted-clients-intro",
    ".trusted-client-item",
    ".gifting-features-intro",
    ".gifting-feature-card",
    ".decor-products-intro",
    ".decor-product-card",
    ".mission-vision-intro",
    ".mission-card",
    ".service-card",
    ".sphere-card",
    ".about-page-hero-content",
    ".about-story-content",
    ".sp-hero > *",
    ".sp-intro",
    ".sp-section",
    ".cp-card",
    ".cp-map",
    ".footer-column",
    ".footer-brand",
    ".footer-contact-item",
  ],
  left: [".about-product", ".about-story-visual", ".cp-info h2"],
  right: [".about-showroom", ".cp-form-card"],
  zoom: [],
};

export default function ScrollAnimations() {
  const { pathname, hash } = useLocation();

  useLayoutEffect(() => {
    if (!hash) window.scrollTo(0, 0);

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduceMotion) return;

    const items = [];
    Object.entries(GROUPS).forEach(([dir, selectors]) => {
      if (!selectors.length) return;
      document
        .querySelectorAll(selectors.join(","))
        .forEach((el) => items.push({ el, dir }));
    });
    // Manual: <div data-reveal="left" data-delay="200">
    document.querySelectorAll("[data-reveal]").forEach((el) =>
      items.push({ el, dir: el.dataset.reveal || "up" })
    );

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -50px 0px" }
    );

    const counts = new Map();

    items.forEach(({ el, dir }) => {
      if (!el.classList.contains("reveal")) {
        el.classList.add("reveal", `reveal-${dir}`);

        if (el.dataset.delay) {
          el.style.setProperty("--reveal-delay", `${el.dataset.delay}ms`);
        } else {
          const parent = el.parentElement;
          const n = counts.get(parent) || 0;
          counts.set(parent, n + 1);
          el.style.setProperty("--reveal-delay", `${(n % 4) * 100}ms`);
        }

        el.addEventListener("animationend", (e) => {
          if (e.target === el) el.classList.add("reveal-done");
        });
      }

      io.observe(el);
    });

    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  return null;
}