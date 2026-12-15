"use client";

import { useEffect } from "react";

export function PortfolioMotion() {
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const targets = document.querySelectorAll("[data-scroll-reveal]");
    const observer = new IntersectionObserver(entries => {
      if (preference.matches) return;
      for (const entry of entries) {
        if (entry.intersectionRatio < 0.2) continue;
        entry.target.classList.add("scroll-arrival");
        observer.unobserve(entry.target);
      }
    }, { threshold: 0.2 });

    const sync = () => {
      observer.disconnect();
      if (preference.matches) return;
      for (const target of targets) {
        if (!target.classList.contains("scroll-arrival")) observer.observe(target);
      }
    };

    sync();
    preference.addEventListener("change", sync);
    return () => {
      observer.disconnect();
      preference.removeEventListener("change", sync);
      targets.forEach(target => target.classList.remove("scroll-arrival"));
    };
  }, []);

  return null;
}
