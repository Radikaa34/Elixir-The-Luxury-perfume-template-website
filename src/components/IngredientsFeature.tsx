"use client";
import { useRef } from "react";
import Image from "next/image";
import { images } from "@/lib/images";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";

const ingredients = ["Cedarwood", "Vanilla", "Amber", "Bergamot", "Rose", "Black pepper", "Jasmine"];

export default function IngredientsFeature() {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        gsap.fromTo(".ig-image", { yPercent: -6 }, { yPercent: 6, ease: "none", scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom top", scrub: true } });
        gsap.fromTo(".ig-line", { autoAlpha: 0, y: 40 },
          { autoAlpha: 1, y: 0, duration: 1.2, ease: "power3.out", stagger: 0.15, scrollTrigger: { trigger: ref.current, start: "top 60%", once: true } });
      });
    },
    { scope: ref },
  );

  return (
    <div ref={ref} role="region" aria-labelledby="ingredients-title" className="relative flex min-h-[640px] items-center justify-center overflow-hidden h-[92svh] lg:h-svh lg:max-h-[1100px]">
      <div className="ig-image absolute inset-x-0 -inset-y-[8%]">
        <Image src={images.ingredients.src} alt={images.ingredients.alt} fill sizes="(max-width: 1023px) 220vw, 100vw" placeholder="blur" className="object-cover" />
      </div>
      <div aria-hidden className="absolute inset-0 bg-[radial-gradient(70%_60%_at_50%_48%,rgba(9,7,7,0.72),rgba(9,7,7,0.42)_65%,rgba(9,7,7,0.12))]" />
      <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-ink/60 via-transparent to-ink/90" />

      <div className="relative flex max-w-5xl flex-col items-center px-6 pb-20 text-center">
        <p className="ig-line text-[0.66rem] uppercase tracking-[0.5em] text-gold sm:text-xs">The raw materials</p>
        <h3 id="ingredients-title" className="mt-7 font-serif text-[clamp(2.6rem,min(6.8vw,11svh),6.5rem)] font-light uppercase leading-[1.02] [text-shadow:0_4px_30px_rgba(0,0,0,0.6)]">
          <span className="ig-line block">Born of earth,</span>
          <span className="ig-line block italic text-[#e4cb98]">bloom and fire.</span>
        </h3>
        <p className="ig-line mt-8 max-w-md text-sm leading-loose text-ivory/90 sm:text-base sm:leading-loose">
          Dark woods, warm resin, bright citrus and velvet petals. Each ingredient is chosen for the feeling it leaves behind.
        </p>
      </div>

      <ul aria-label="Ingredients" className="ig-line absolute inset-x-6 bottom-9 mx-auto flex max-w-5xl flex-wrap justify-center gap-x-7 gap-y-3 border-t border-gold/40 pt-6 font-serif text-lg italic text-ivory/90 sm:inset-x-10 sm:text-xl">
        {ingredients.map((n) => (
          <li key={n} className="flex items-center gap-2.5"><span aria-hidden className="size-1 rotate-45 bg-gold" />{n}</li>
        ))}
      </ul>
    </div>
  );
}
