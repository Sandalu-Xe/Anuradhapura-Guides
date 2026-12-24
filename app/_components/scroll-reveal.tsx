"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

export function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (
      !("IntersectionObserver" in window)
    ) {
      document.documentElement.classList.remove("js-ready");
      return;
    }
    // Add js-ready class to document root to enable scroll animations
    const syncMotionPreference = () => {
      document.documentElement.classList.toggle("js-ready", !motionPreference.matches);
    };
    syncMotionPreference();
    motionPreference.addEventListener("change", syncMotionPreference);

    const targetSelectors = [
      ".section-heading",
      ".welcome-grid",
      ".itinerary-header",
      ".section-head-simple",
      ".page-directory-heading",
      ".stay-intro",
      ".stay-feature-grid",
      ".contact-grid > div",
      ".package-app-hero-grid",
      ".package-app-heading",
      ".reviews-summary",
      ".listing-intro",
      ".story-grid",
      ".itinerary-cta-banner",
      ".experience-collage-card",
      ".destination-overview-card",
      ".cta-strip-inner",
      ".guide-note",
      ".ritual-layout",
      ".tailor-grid",
      ".guide-highlight-card",
      ".editorial-place-card",
      ".review-card-item",
      ".page-directory-card",
      ".place-card",
      ".stay-grid article",
      ".explorer-package-card",
      ".booking-form-wrapper",
      ".visit-card",
      ".next-place",
      ".stay-section-header",
      ".stay-why-card",
      ".stay-host-media",
      ".stay-host-content",
      ".stay-room-card",
      ".stay-gallery-top",
      ".stay-photo-card",
      ".stay-review-card",
      ".stay-direct-banner-grid",
    ];

    const selector = targetSelectors.join(", ");
    // Reveal a section or its cards, never two nested layers at once.
    const elements = Array.from(document.querySelectorAll<HTMLElement>(selector))
      .filter((element) => !element.parentElement?.closest(selector));

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            observer.unobserve(entry.target);
          } else {
            entry.target.classList.add("reveal-item");
          }
        });
      },
      {
        threshold: 0,
        rootMargin: "0px",
      },
    );

    elements.forEach((element) => observer.observe(element));

    return () => {
      observer.disconnect();
      motionPreference.removeEventListener("change", syncMotionPreference);
      elements.forEach((el) => {
        el.classList.remove("reveal-item", "is-revealed");
      });
      document.documentElement.classList.remove("js-ready");
    };
  }, [pathname]);

  return null;
}
