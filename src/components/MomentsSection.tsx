"use client";
import { useRef } from "react";
import Image from "next/image";
import { Eyebrow } from "./ui";
import { images, type ImageKey } from "@/lib/images";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";
import { useReveals } from "@/lib/useReveals";

type Moment = {
  title: [string, string];
  mood: string;
  text: string;
  image: ImageKey;
  shade: string;
  accent: string;
  layout: string;
};

// copy sits opposite or below the bottle, which is on the right of every frame
const moments: Moment[] = [
  {
    title: ["Before the", "sun sets"], mood: "Warm · Romantic · Golden · Dreamy", image: "sunset", accent: "text-[#f3c984]",
    text: "When the world slows down, and every moment feels endless.",
    shade: "lg:bg-[linear-gradient(90deg,rgba(24,9,4,0.86),rgba(24,9,4,0.45)_42%,transparent_68%)]",
    layout: "lg:justify-center",
  },
  {
    title: ["After", "the rain"], mood: "Fresh · Mysterious · Calm · Refreshing", image: "rain", accent: "text-[#b9dde6]",
    text: "A quiet freshness that awakens something within.",
    shade: "lg:bg-[linear-gradient(90deg,rgba(3,11,15,0.86),rgba(3,11,15,0.45)_42%,transparent_68%)]",
    layout: "lg:justify-end lg:pb-24",
  },
  {
    title: ["Long after", "midnight"], mood: "Dark · Bold · Seductive · Mysterious", image: "midnight", accent: "text-gold",
    text: "Some impressions are made long after the night begins.",
    shade: "lg:bg-[linear-gradient(90deg,rgba(3,2,5,0.85),rgba(3,2,5,0.35)_45%,transparent_70%)]",
    layout: "lg:justify-start lg:pt-32",
  },
];

export default function MomentsSection() {
  const ref = useRef<HTMLElement>(null);
  useReveals(ref);

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        gsap.utils.toArray<HTMLElement>(".mo-panel").forEach((panel) => {
          const q = gsap.utils.selector(panel);
          gsap.timeline({ scrollTrigger: { trigger: panel, start: "top 72%", once: true } })
            .fromTo(q(".mo-frame"), { clipPath: "inset(14% 6% 14% 6%)", autoAlpha: 0 }, { clipPath: "inset(0% 0% 0% 0%)", autoAlpha: 1, duration: 1.6, ease: "power3.inOut" })
            .fromTo(q(".mo-line"), { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 1.1, ease: "power3.out", stagger: 0.13 }, 0.7);
          gsap.fromTo(q(".mo-drift"), { yPercent: -2.5 }, { yPercent: 2.5, ease: "none", scrollTrigger: { trigger: panel, start: "top bottom", end: "bottom top", scrub: true } });
        });
      });
    },
    { scope: ref },
  );

  return (
    <section ref={ref} aria-labelledby="moments-title" className="relative z-10 bg-ink pt-28 lg:pt-44">
      <header className="mx-auto max-w-[1480px] px-5 pb-16 sm:px-10 lg:pb-28">
        <Eyebrow>A story in three scenes</Eyebrow>
        <h2 id="moments-title" data-reveal="up" className="mt-8 font-serif text-[clamp(3.2rem,9vw,9rem)] font-light uppercase leading-[0.92]">
          Three cinematic <em className="block text-gold lg:pl-[1.4em]">moments</em>
        </h2>
      </header>

      <ol className="space-y-3 lg:space-y-6">
        {moments.map((m, i) => (
          <li key={m.image} className="mo-panel">
            <article className="group relative overflow-hidden lg:h-[100svh] lg:max-h-[1080px] lg:min-h-[620px]">
              <div className="mo-frame relative h-[58svh] min-h-96 overflow-hidden lg:absolute lg:inset-0 lg:h-auto">
                <div className="mo-drift absolute inset-x-0 -inset-y-[3%]">
                  <div className="absolute inset-0 transition-transform duration-[2200ms] ease-lux motion-safe:group-hover:scale-[1.07]">
                    <Image src={images[m.image].src} alt={images[m.image].alt} fill sizes="(max-width: 1023px) 200vw, 100vw" placeholder="blur" className="object-cover object-[77%_50%] md:object-[70%_50%] lg:object-center" />
                  </div>
                </div>
                <div aria-hidden className={`absolute inset-0 bg-gradient-to-t from-ink from-[1%] via-transparent to-ink/20 lg:from-ink/70 ${i === 2 ? "lg:to-ink/40" : ""}`} />
                <div aria-hidden className={`absolute inset-0 ${m.shade}`} />
              </div>

              <div className={`pointer-events-none relative z-10 -mt-20 flex flex-col px-5 pb-16 sm:px-10 lg:mt-0 lg:h-full lg:pb-0 lg:px-20 ${m.layout}`}>
                <p className={`mo-line flex items-center gap-5 text-[0.6rem] uppercase tracking-[0.42em] ${m.accent}`}>
                  <span className="font-serif text-6xl font-light tracking-normal lg:text-8xl">{`0${i + 1}`}</span>
                  <span aria-hidden className="h-px w-14 bg-current opacity-60" />
                  <span className="max-lg:hidden">Moment</span>
                </p>
                <h3 className="mt-5 font-serif text-[clamp(3rem,8vw,8.5rem)] font-light uppercase leading-[0.92] [text-shadow:0_4px_30px_rgba(0,0,0,0.45)]">
                  <span className="mo-line block">{m.title[0]}</span>
                  <span className={`mo-line block italic ${m.accent}`}>{m.title[1]}</span>
                </h3>
                <p className="mo-line mt-6 max-w-sm font-serif text-xl italic leading-relaxed text-ivory/90 sm:text-2xl">{m.text}</p>
                <p className="mo-line mt-7 text-[0.58rem] uppercase leading-loose tracking-[0.34em] text-ivory/65">{m.mood}</p>
              </div>
            </article>
          </li>
        ))}
      </ol>
    </section>
  );
}
