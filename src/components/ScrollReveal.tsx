"use client";

import { useEffect } from "react";

/**
 * Activates scroll-reveal animations site-wide.
 * Drop once in the root layout — it observes all `.reveal` and `.reveal-stagger` elements.
 * No JS per-component needed; just add the CSS classes.
 *
 * Usage in any component:
 *   <div className="reveal">Fades in on scroll</div>
 *
 *   <div className="reveal-stagger">
 *     <div className="reveal-item">Item 1</div>
 *     <div className="reveal-item">Item 2</div>
 *   </div>
 */
export default function ScrollReveal() {
  useEffect(() => {
    const activate = (el: Element) => {
      el.classList.add("visible");
      observer.unobserve(el);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) activate(entry.target);
        });
      },
      { threshold: 0.05, rootMargin: "0px 0px -20px 0px" }
    );

    // Observe all elements — IntersectionObserver handles scroll-triggered reveals.
    document.querySelectorAll(".reveal, .reveal-stagger").forEach((el) => {
      observer.observe(el);
    });

    // Also do a direct viewport check for elements already on screen.
    // Falls back to resize event for environments where innerHeight starts at 0.
    const checkInViewport = () => {
      const vh = window.innerHeight || document.documentElement.clientHeight;
      if (!vh) return;
      document.querySelectorAll(".reveal:not(.visible), .reveal-stagger:not(.visible)").forEach((el) => {
        if (el.getBoundingClientRect().top < vh) activate(el);
      });
    };

    checkInViewport();
    window.addEventListener("resize", checkInViewport, { once: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", checkInViewport);
    };
  }, []);

  return null; // no DOM output
}
