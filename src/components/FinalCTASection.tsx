"use client";
import { useRef } from "react";
import Image from "next/image";
import { AnchorCta } from "./ui";
import { images } from "@/lib/images";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";
import { useReveals } from "@/lib/useReveals";

const motes = Array.from({ length: 22 }, (_, i) => ({ left: (i * 43) % 100, top: 30 + ((i * 29) % 65), delay: -((i * 1.7) % 11), size: 2 + (i % 3) }));

export default function FinalCTASection() {
  const ref = useRef<HTMLElement>(null);
  useReveals(ref);

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: ref.current, start: "top 85%", end: "center 45%", scrub: 0.8 } })
          .fromTo(".f-bottle", { yPercent: 28, scale: 0.84, opacity: 0, filter: "brightness(0.1)" }, { yPercent: 0, scale: 1, opacity: 1, filter: "brightness(1)" }, 0)
          .fromTo(".f-glow", { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1 }, 0);
      });
    },
    { scope: ref },
  );

  return (
    <section ref={ref} aria-labelledby="final-title" className="relative z-10 overflow-hidden bg-[linear-gradient(#090707,#390d19_55%,#14070a)]">
      <div aria-hidden className="f-glow absolute inset-0 bg-[radial-gradient(45%_45%_at_50%_42%,rgba(150,40,60,0.8),transparent_75%)]" />
      <div aria-hidden className="absolute left-1/2 top-0 h-3/4 w-[min(900px,120vw)] -translate-x-1/2 bg-[conic-gradient(from_180deg_at_50%_-10%,transparent_-20deg,rgba(214,177,112,0.28)_0deg,transparent_20deg,transparent_340deg,rgba(214,177,112,0.28)_360deg)] blur-2xl" />
      <div aria-hidden className="absolute inset-0 motion-reduce:hidden">
        {motes.map((m, i) => (<span key={i} className={`absolute animate-rise rounded-full bg-gold shadow-[0_0_8px_#c6a46a] ${i > 10 ? "max-md:hidden" : ""}`} style={{ left: `${m.left}%`, top: `${m.top}%`, width: m.size, height: m.size, animationDelay: `${m.delay}s` }} />))}
      </div>
      <div className="relative mx-auto flex max-w-6xl flex-col items-center px-5 py-24 text-center lg:py-32">
        <div className="relative h-[52svh] min-h-80 w-full">
          <div className="f-bottle relative size-full">
            <div className="relative size-full motion-safe:animate-float">
              <Image src={images.bottleSignature.src} alt={images.bottleSignature.alt} fill sizes="(max-width: 768px) 90vw, 40vw" className="object-contain drop-shadow-[0_30px_60px_rgba(0,0,0,0.7)]" />
            </div>
          </div>
          <span aria-hidden className="absolute -bottom-2 left-1/2 h-px w-72 -translate-x-1/2 bg-gradient-to-r from-transparent via-gold to-transparent" />
        </div>
        <h2 id="final-title" className="mt-12 font-serif text-[clamp(3rem,8.4vw,8rem)] font-light uppercase leading-[0.95]">
          <span data-reveal="up" className="block">Leave a lasting</span>
          <span data-reveal="up" className="block italic text-gold">impression.</span>
        </h2>
        <p data-reveal="up" className="mt-8 max-w-sm leading-loose text-ivory/70">Discover a fragrance that speaks before you do.</p>
        <div data-reveal="up" className="mt-10"><AnchorCta to="collection">Explore the collection</AnchorCta></div>
      </div>
    </section>
  );
}
