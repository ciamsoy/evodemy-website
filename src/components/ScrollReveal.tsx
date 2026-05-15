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
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target); // animate once
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
    );

    document
      .querySelectorAll(".reveal, .reveal-stagger")
      .forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return null; // no DOM output
}
