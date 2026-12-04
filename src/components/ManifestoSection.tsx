"use client";
import { useRef } from "react";
import Image from "next/image";
import { images } from "@/lib/images";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";

export default function ManifestoSection() {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        gsap.fromTo(".mf-image", { yPercent: -7 }, { yPercent: 7, ease: "none", scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom top", scrub: true } });
        gsap.fromTo(".mf-line", { autoAlpha: 0, y: 44 },
          { autoAlpha: 1, y: 0, duration: 1.3, ease: "power3.out", stagger: 0.18, scrollTrigger: { trigger: ref.current, start: "top 55%", once: true } });
      });
    },
    { scope: ref },
  );

  return (
    <div ref={ref} role="region" aria-labelledby="manifesto-title" className="relative flex min-h-[640px] items-center justify-center overflow-hidden md:h-svh md:max-h-[1100px] max-md:h-[92svh]">
      <div className="mf-image absolute inset-x-0 -inset-y-[9%]">
        <Image src={images.liquid.src} alt={images.liquid.alt} fill sizes="(max-width: 768px) 260vw, 100vw" placeholder="blur" className="object-cover" />
      </div>
      <div aria-hidden className="absolute inset-0 bg-[radial-gradient(75%_58%_at_50%_50%,rgba(9,7,7,0.78),rgba(9,7,7,0.35)_70%,rgba(9,7,7,0.2))]" />
      <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-ink/80 via-transparent to-ink/85" />

      <div className="relative flex w-full max-w-6xl flex-col items-center px-6 py-24 text-center">
        <p className="mf-line text-[0.66rem] uppercase tracking-[0.5em] text-gold sm:text-xs">The essence of Aura</p>
        <h3 id="manifesto-title" className="mt-8 font-serif text-[clamp(2.5rem,min(7.2vw,11svh),7rem)] font-light uppercase leading-[1.02] tracking-[0.02em]">
          <span className="mf-line block">Not just a scent.</span>
          <span className="mf-line mt-2 block italic text-[#e4cb98]">A moment that stays.</span>
        </h3>
        <p className="mf-line mt-9 max-w-md text-sm leading-loose text-ivory/85 sm:text-base sm:leading-loose">
          Some things fade with time. Some become part of who we are. Discover the beauty of being unforgettable.
        </p>
      </div>
      <p className="mf-line absolute inset-x-6 bottom-8 text-center text-[0.58rem] uppercase tracking-[0.46em] text-ivory/70 sm:bottom-10">Aura — Leave your trace.</p>
    </div>
  );
}
