
"use client";

import type { RefObject } from "react";
import { gsap, ScrollTrigger, useGSAP, MOTION_OK } from "./gsap";

export function useReveals(scope: RefObject<HTMLElement | null>) {
  useGSAP(
    () => {
      const root = scope.current;
      if (!root) return;

      // Respect the user's reduced-motion preference.
      if (!window.matchMedia(MOTION_OK).matches) return;

      const q = gsap.utils.selector(root);

      // Fade and slide reveals
      const revealElements = q('[data-reveal="up"]');

      gsap.set(revealElements, {
        autoAlpha: 0,
        y: 36,
      });

      ScrollTrigger.batch(revealElements, {
        start: "top 90%",
        once: true,
        onEnter: (elements) => {
          gsap.to(elements, {
            autoAlpha: 1,
            y: 0,
            duration: 1.1,
            ease: "power3.out",
            stagger: 0.12,
            overwrite: true,
          });
        },
      });

      // Image mask reveals
      q('[data-reveal="mask"]').forEach((el) => {
        gsap.fromTo(
          el,
          { clipPath: "inset(100% 0% 0% 0%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 1.5,
            ease: "power4.inOut",
            scrollTrigger: {
              trigger: el.parentElement ?? el,
              start: "top 82%",
              once: true,
            },
          }
        );
      });

      // Zoom effects
      q("[data-zoom]").forEach((el) => {
        gsap.fromTo(
          el,
          { scale: 1.02 },
          {
            scale: 1.16,
            ease: "none",
            scrollTrigger: {
              trigger: el.parentElement ?? el,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      });

      // Parallax effects
      q("[data-parallax]").forEach((el) => {
        const distance = Number(
          (el as HTMLElement).dataset.parallax
        );

        if (!Number.isFinite(distance)) return;

        gsap.fromTo(
          el,
          { yPercent: distance },
          {
            yPercent: -distance,
            ease: "none",
            scrollTrigger: {
              trigger: el.parentElement ?? el,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      });
    },
    {
      scope,
    }
  );
}
