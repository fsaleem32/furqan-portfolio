"use client";

import { useEffect } from "react";

const TARGETS = "main h2, main .lead, .grid li, .own li, .sk li, .jobs li, .edu, .end .wrap > *";

/** Eases each block in as it enters the screen. Nothing is hidden beforehand,
 *  so the page still reads fully without JavaScript. */
export default function RevealOnScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach(({ isIntersecting, target }) => {
          if (!isIntersecting) return;
          observer.unobserve(target);
          target.animate(
            [{ opacity: 0, transform: "translateY(32px)" }, { opacity: 1, transform: "none" }],
            { duration: 950, easing: "cubic-bezier(.2,.7,.2,1)" },
          );
        }),
      { threshold: 0.12 },
    );
    document.querySelectorAll(TARGETS).forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return null;
}
