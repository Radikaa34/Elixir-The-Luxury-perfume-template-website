
"use client";

import { useRef } from "react";
import Figure from "./Figure";
import { Eyebrow } from "./ui";
import type { ImageKey } from "@/lib/images";
import { gsap, useGSAP, ScrollTrigger, MOTION_OK } from "@/lib/gsap";
import { useReveals } from "@/lib/useReveals";

const layers: {
  title: string;
  word: string;
  text: string;
  image: ImageKey;
  accent: ImageKey | null;
  tint: string;
  items: string;
  timing: string;
}[] = [
  {
    title: "Top Notes",
    word: "Light",
    image: "top",
    accent: null,
    tint: "#17180d",
    items: "Bergamot · Citrus · Aromatics",
    timing: "The first impression",
    text: "Bergamot, citrus and fresh aromatic accords introduce a captivating first impression.",
  },
  {
    title: "Heart Notes",
    word: "Soul",
    image: "heart",
    accent: null,
    tint: "#2e0a15",
    items: "Rose · Jasmine",
    timing: "The character",
    text: "Rose and jasmine reveal the romantic soul and character of the fragrance.",
  },
  {
    title: "Base Notes",
    word: "Trail",
    image: "base",
    accent: null,
    tint: "#231205",
    items: "Amber · Vanilla · Musk",
    timing: "What lingers",
    text: "Amber, vanilla and musk leave a warm, sophisticated trail that lingers long after.",
  },
];

export default function FragranceNotesSection() {
  const ref = useRef<HTMLElement>(null);

  useReveals(ref);

  useGSAP(
    () => {
      const root = ref.current;
      if (!root) return;

      const q = gsap.utils.selector(root);

      // Background transitions between fragrance layers
      q(".n-layer").forEach((element) => {
        const el = element as HTMLElement;

        const changeBackground = (color?: string) => {
          if (!color) return;

          gsap.to(root, {
            backgroundColor: color,
            duration: 1.1,
            ease: "power2.out",
            overwrite: "auto",
          });
        };

        ScrollTrigger.create({
          trigger: el,
          start: "top 55%",
          end: "bottom 55%",

          onEnter: () => changeBackground(el.dataset.tint),

          onEnterBack: () => changeBackground(el.dataset.tint),

          onLeaveBack: () => {
            if (el.dataset.first) {
              changeBackground("#090707");
            }
          },
        });
      });

      // Parallax typography
      if (window.matchMedia(MOTION_OK).matches) {
        q(".n-word").forEach((element) => {
          const el = element as HTMLElement;

          gsap.fromTo(
            el,
            { xPercent: 12 },
            {
              xPercent: -12,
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
      }
    },
    {
      scope: ref,
    }
  );

  return (
    <section
      ref={ref}
      id="fragrance"
      aria-labelledby="notes-title"
      className="relative z-10 overflow-hidden bg-ink"
    >
      <header className="mx-auto max-w-[1480px] px-5 pt-24 sm:px-10 lg:pt-36">
        <Eyebrow>Fragrance notes</Eyebrow>

        <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-end">
          <h2
            id="notes-title"
            data-reveal="up"
            className="font-serif text-[clamp(3rem,7.6vw,7.2rem)] font-light uppercase leading-[0.95] lg:col-span-8"
          >
            The language <em className="text-gold">of scent</em>
          </h2>

          <p
            data-reveal="up"
            className="max-w-sm leading-loose text-ivory/65 lg:col-span-4"
          >
            An unforgettable fragrance unfolds in layers, revealing its character one note at a time.
          </p>
        </div>
      </header>

      {layers.map((l, i) => {
        const flip = i === 1;

        return (
          <article
            key={l.title}
            data-tint={l.tint}
            data-first={i === 0 ? "1" : undefined}
            className="n-layer relative py-20 lg:py-36"
          >
            <p
              aria-hidden="true"
              className="n-word pointer-events-none absolute inset-x-0 top-6 select-none text-center font-serif text-[34vw] font-light italic leading-none text-ivory/[0.045] lg:top-10"
            >
              {l.word}
            </p>

            <div className="relative mx-auto grid max-w-[1480px] items-center gap-10 px-5 sm:px-10 lg:grid-cols-12">
              <Figure
                name={l.image}
                sizes="(max-width: 1024px) 100vw, 55vw"
                className={`aspect-[4/5] ${
                  flip
                    ? "lg:order-2 lg:col-span-6 lg:col-start-7"
                    : i === 2
                      ? "lg:col-span-7"
                      : "lg:col-span-6"
                }`}
              />

              <div
                className={`space-y-7 ${
                  flip
                    ? "lg:order-1 lg:col-span-4 lg:col-start-2 lg:self-end lg:pb-20"
                    : i === 2
                      ? "lg:col-span-4 lg:col-start-9"
                      : "lg:col-span-4 lg:col-start-8 lg:self-start lg:pt-20"
                }`}
              >
                <p
                  data-reveal="up"
                  className="flex items-baseline gap-5 text-[0.62rem] uppercase tracking-[0.38em] text-gold"
                >
                  <span className="font-serif text-6xl font-light tracking-normal">
                    {`0${i + 1}`}
                  </span>
                  {l.timing}
                </p>

                <h3
                  data-reveal="up"
                  className="font-serif text-5xl font-light uppercase tracking-[0.08em] sm:text-7xl lg:text-6xl xl:text-7xl"
                >
                  {l.title}
                </h3>

                <p
                  data-reveal="up"
                  className="max-w-md font-serif text-2xl italic leading-relaxed text-ivory/85"
                >
                  {l.text}
                </p>

                <p
                  data-reveal="up"
                  className="border-t border-gold/30 pt-5 text-[0.66rem] uppercase tracking-[0.36em] text-ivory/60"
                >
                  {l.items}
                </p>
              </div>
            </div>
          </article>
        );
      })}
    </section>
  );
}
