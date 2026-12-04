"use client";
import type { RefObject } from "react";
import { gsap, ScrollTrigger, useGSAP, MOTION_OK } from "./gsap";

/**
 * Declarative scroll animation for a section:
 *  data-reveal="up"    staggered fade and slide
 *  data-reveal="mask"  clip-path image reveal
 *  data-zoom           slow scale while the element crosses the viewport
 *  data-parallax="12"  vertical drift, in percent
 */
export function useReveals(scope: RefObject<HTMLElement | null>) {
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const q = gsap.utils.selector(scope);
        gsap.set(q('[data-reveal="up"]'), { autoAlpha: 0, y: 36 });
        ScrollTrigger.batch(q('[data-reveal="up"]'), {
          start: "top 90%",
          once: true,
          onEnter: (els) =>
            gsap.to(els, { autoAlpha: 1, y: 0, duration: 1.1, ease: "power3.out", stagger: 0.12, overwrite: true }),
        });
        q('[data-reveal="mask"]').forEach((el) => {
          gsap.fromTo(
            el,
            { clipPath: "inset(100% 0% 0% 0%)" },
            { clipPath: "inset(0% 0% 0% 0%)", duration: 1.5, ease: "power4.inOut", scrollTrigger: { trigger: el.parentElement, start: "top 82%", once: true } },
          );
        });
        q("[data-zoom]").forEach((el) => {
          gsap.fromTo(el, { scale: 1.02 }, { scale: 1.16, ease: "none", scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true } });
        });
        q("[data-parallax]").forEach((el) => {
          const d = Number((el as HTMLElement).dataset.parallax);
          gsap.fromTo(el, { yPercent: d }, { yPercent: -d, ease: "none", scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true } });
        });
      });
    },
    { scope },
  );
}
