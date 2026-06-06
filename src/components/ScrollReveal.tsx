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
    const observed = new WeakSet<Element>();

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

    const checkInViewport = () => {
      const vh = window.innerHeight || document.documentElement.clientHeight;
      if (!vh) return;
      document.querySelectorAll(".reveal:not(.visible), .reveal-stagger:not(.visible)").forEach((el) => {
        if (el.getBoundingClientRect().top < vh) activate(el);
      });
    };

    const observeRevealElements = () => {
      document.querySelectorAll(".reveal:not(.visible), .reveal-stagger:not(.visible)").forEach((el) => {
        if (!observed.has(el)) {
          observed.add(el);
          observer.observe(el);
        }
      });
      checkInViewport();
    };

    // Initial page plus newly mounted route content after client-side navigation.
    observeRevealElements();
    const mutationObserver = new MutationObserver(observeRevealElements);
    mutationObserver.observe(document.body, { childList: true, subtree: true });

    checkInViewport();
    window.addEventListener("resize", checkInViewport, { once: true });

    return () => {
      observer.disconnect();
      mutationObserver.disconnect();
      window.removeEventListener("resize", checkInViewport);
    };
  }, []);

  return null; // no DOM output
}
