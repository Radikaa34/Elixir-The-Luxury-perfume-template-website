"use client";
import { useRef, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { AnchorCta } from "./ui";
import { images } from "@/lib/images";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";
import { anchorClick } from "@/lib/scroll";

const HeroParticles = dynamic(() => import("./HeroParticles"), { ssr: false });

const hidden = "motion-safe:opacity-0";

export default function HeroSection() {
  const root = useRef<HTMLElement>(null);
  const [particles, setParticles] = useState(false);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const intro = gsap.timeline({ defaults: { ease: "power3.out" } });
        intro
          .fromTo(".h-beam", { scaleX: 0, xPercent: -50, opacity: 1 }, { scaleX: 1, xPercent: 0, duration: 0.75, ease: "power2.inOut" }, 0.15)
          .to(".h-beam", { xPercent: 100, opacity: 0, duration: 0.6, ease: "power2.in" }, 0.9)
          .to(".h-light", { opacity: 1, duration: 1.8 }, 0.8)
          .fromTo(".h-bottle", { opacity: 0, scale: 0.86, filter: "brightness(0)" }, { opacity: 1, scale: 1, filter: "brightness(1)", duration: 1.8, clearProps: "filter" }, 0.9)
          .call(() => setParticles(true), [], 1.5)
          .to(".h-drops", { opacity: 1, duration: 1.6 }, 1.7)
          .fromTo(".h-letter", { opacity: 0, yPercent: 35 }, { opacity: 1, yPercent: 0, duration: 1.3, stagger: 0.07 }, 1.6)
          .fromTo(".h-word", { yPercent: 115 }, { yPercent: 0, duration: 1, stagger: 0.09 }, 2.0)
          .set(".h-title", { opacity: 1 }, 2.0)
          .fromTo(".h-fade", { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.9, stagger: 0.1 }, 2.4);

        // returning visitors who land mid-page should not replay the opening
        if (window.scrollY > 100) intro.progress(1);

        gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: 0.6, pin: true, pinSpacing: false },
        })
          .to(".h-travel", { yPercent: 24, scale: 0.64, rotate: -4 }, 0)
          .to(".h-giant", { yPercent: -30, opacity: 0.15 }, 0)
          .to(".h-copy", { yPercent: -40, opacity: 0, duration: 0.35 }, 0)
          .to(".h-shift", { opacity: 1 }, 0)
          .to(".h-veil", { opacity: 0.85, duration: 0.5 }, 0.5);
      });
      mm.add("(prefers-reduced-motion: reduce)", () => setParticles(false));
    },
    { scope: root },
  );

  return (
    <section ref={root} id="home" aria-labelledby="hero-title" className="relative h-svh min-h-[600px] overflow-hidden bg-ink">
      <div aria-hidden className={`h-light absolute inset-0 ${hidden}`}>
        <div className="absolute inset-0 bg-[radial-gradient(75%_65%_at_50%_48%,rgba(100,27,45,0.75),rgba(57,13,25,0.35)_45%,transparent_75%)]" />
        <div className="absolute left-1/2 top-0 h-[85%] w-[110vw] max-w-[1100px] -translate-x-1/2 bg-[conic-gradient(from_180deg_at_50%_-8%,transparent_-24deg,rgba(214,177,112,0.26)_0deg,transparent_24deg,transparent_336deg,rgba(214,177,112,0.26)_360deg)] blur-2xl" />
        <div className="absolute bottom-[24%] left-1/2 h-24 w-[min(620px,90vw)] -translate-x-1/2 rounded-[100%] bg-gold/20 blur-3xl" />
      </div>
      <div aria-hidden className="h-shift absolute inset-0 bg-[radial-gradient(90%_80%_at_50%_75%,rgba(160,82,22,0.55),rgba(57,13,25,0.7)_50%,#090707_90%)] opacity-0" />

      <p aria-hidden className="h-giant pointer-events-none absolute inset-x-0 top-[27%] flex justify-center whitespace-nowrap font-serif text-[27vw] font-light leading-none tracking-[0.04em] md:top-[17%] md:text-[min(24vw,44svh)]">
        {"ÉLIXIR".split("").map((c, i) => (
          <span key={i} className={`h-letter inline-block bg-gradient-to-b from-ivory/35 via-gold/25 to-transparent bg-clip-text px-[0.005em] pt-[0.12em] text-transparent ${hidden}`}>{c}</span>
        ))}
      </p>

      <div className="h-travel pointer-events-none absolute inset-x-0 top-[13svh] z-10 flex h-[44svh] md:top-[11svh] md:h-[56svh] justify-center">
        <div className={`h-bottle relative h-full aspect-[2/3] ${hidden}`}>
          <div className="relative size-full motion-safe:animate-float">
            <Image src={images.bottleSignature.src} alt={images.bottleSignature.alt} fill preload sizes="(max-width: 768px) 70vw, 40vh" className="object-contain drop-shadow-[0_30px_50px_rgba(0,0,0,0.65)]" />
          </div>
        </div>
      </div>

      <div aria-hidden className={`h-drops pointer-events-none absolute inset-0 z-10 ${hidden}`}>{particles && <HeroParticles />}</div>

      <div aria-hidden className="h-beam pointer-events-none absolute inset-x-0 top-1/2 z-30 h-px bg-gradient-to-r from-transparent via-[#f4d9a4] to-transparent opacity-0 shadow-[0_0_28px_4px_rgba(198,164,106,0.55)]" />

      <div className="h-copy absolute inset-0 z-20">
        <div className={`h-fade absolute left-12 top-[40%] hidden max-w-44 lg:block ${hidden}`}>
          <span aria-hidden className="mb-5 block h-px w-12 bg-gold" />
          <p className="text-[0.66rem] uppercase leading-[2.4] tracking-[0.38em] text-ivory/80">An expression of elegance</p>
        </div>
        <div className={`h-fade absolute right-12 top-[40%] hidden max-w-60 text-right lg:block ${hidden}`}>
          <span aria-hidden className="mb-5 ml-auto block h-px w-12 bg-gold" />
          <p className="font-serif text-xl italic leading-relaxed text-ivory/80">Beyond fragrance. Beyond ordinary. Discover the essence of unforgettable.</p>
        </div>

        <div className="absolute inset-x-0 bottom-0 flex flex-col items-center bg-gradient-to-t from-ink via-ink/75 to-transparent px-5 pb-5 pt-16 text-center">
          <p className={`h-fade mb-3 text-[0.58rem] uppercase tracking-[0.38em] text-gold lg:hidden ${hidden}`}>An expression of elegance</p>
          <h1 id="hero-title" aria-label="The Art of Fragrance" className={`h-title flex flex-wrap justify-center gap-x-[0.3em] font-serif text-[clamp(2.4rem,min(5.6vw,8.4svh),6rem)] font-light uppercase leading-[1.02] tracking-[0.06em] ${hidden}`}>
            {["The", "Art", "of", "Fragrance"].map((w) => (
              <span key={w} aria-hidden className="inline-block overflow-hidden pt-[0.08em]"><span className="h-word inline-block">{w}</span></span>
            ))}
          </h1>
          <p className={`h-fade mt-3 max-w-xs text-sm leading-relaxed text-ivory/70 lg:hidden ${hidden}`}>Beyond fragrance. Beyond ordinary. Discover the essence of unforgettable.</p>
          <div className={`h-fade mt-5 ${hidden}`}><AnchorCta to="collection">Discover the scent</AnchorCta></div>
          <a href="#essence" onClick={anchorClick("essence")} className={`h-fade mt-4 flex flex-col items-center gap-2 text-[0.54rem] uppercase tracking-[0.5em] text-ivory/55 hover:text-gold ${hidden}`}>
            Scroll
            <span aria-hidden className="relative block h-7 w-px overflow-hidden bg-ivory/15"><span className="absolute inset-x-0 h-1/2 bg-gold motion-safe:animate-scrollline" /></span>
          </a>
        </div>
      </div>
      <div aria-hidden className="h-veil pointer-events-none absolute inset-0 z-30 bg-ink opacity-0" />
      <noscript><style>{"#home [class*='opacity-0']:not(.h-beam):not(.h-veil):not(.h-shift){opacity:1}"}</style></noscript>
    </section>
  );
}
