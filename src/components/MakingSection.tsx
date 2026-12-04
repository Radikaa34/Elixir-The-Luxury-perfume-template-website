"use client";
import { useRef } from "react";
import Image from "next/image";
import { images, type ImageKey } from "@/lib/images";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";

const stages: { title: string; text: string; image: ImageKey; focus: string }[] = [
  { title: "The Inspiration", image: "inspiration", focus: "object-[62%_50%]", text: "Every creation begins with an emotion, a memory or a moment worth capturing." },
  { title: "The Composition", image: "composition", focus: "object-[52%_50%]", text: "Carefully selected ingredients come together in a delicate balance of art and science." },
  { title: "The Creation", image: "creation", focus: "object-[77%_50%]", text: "Every final drop represents our pursuit of timeless elegance." },
];

export default function MakingSection() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        const bg = gsap.utils.toArray<HTMLElement>(".m-bg");
        const txt = gsap.utils.toArray<HTMLElement>(".m-text");
        const bars = gsap.utils.toArray<HTMLElement>(".m-bar");
        gsap.set(bg.slice(1), { clipPath: "inset(100% 0% 0% 0%)" });
        gsap.set(txt.slice(1), { autoAlpha: 0, y: 50 });
        gsap.set(bars, { scaleX: 0 });

        const tl = gsap.timeline({
          defaults: { ease: "power2.inOut" },
          scrollTrigger: { trigger: ".m-pin", start: "top top", end: "+=260%", pin: true, scrub: 0.7, anticipatePin: 1 },
        });
        stages.forEach((_, i) => {
          const at = i * 2;
          tl.fromTo(bg[i].querySelector(".m-img"), { scale: 1.16, yPercent: 2 }, { scale: 1, yPercent: -1, duration: 2.4, ease: "none" }, Math.max(0, at - 0.4));
          tl.to(bars[i], { scaleX: 1, duration: 1.6, ease: "none" }, at);
          if (i < stages.length - 1) {
            tl.to(txt[i], { autoAlpha: 0, y: -50, duration: 0.35 }, at + 1.35)
              .to(bg[i + 1], { clipPath: "inset(0% 0% 0% 0%)", duration: 0.8 }, at + 1.4)
              .to(txt[i + 1], { autoAlpha: 1, y: 0, duration: 0.4 }, at + 1.8);
          }
        });
      });
    },
    { scope: ref },
  );

  return (
    <section ref={ref} id="story" aria-labelledby="story-title" className="relative z-10 bg-ink">
      <div className="m-pin relative overflow-hidden motion-safe:h-svh motion-safe:min-h-[600px]">
        <header className="z-20 px-5 pt-24 sm:px-10 motion-safe:absolute motion-safe:inset-x-0 motion-safe:top-0 lg:px-16 lg:pt-28">
          <h2 id="story-title" className="max-w-2xl font-serif text-4xl font-light uppercase leading-none sm:text-6xl">The art behind <em className="text-gold">every drop</em></h2>
          <p className="mt-5 max-w-sm text-sm leading-loose text-ivory/70">True luxury is never rushed. It is imagined, refined and crafted with intention.</p>
        </header>

        <ol className="motion-reduce:mt-14 motion-reduce:space-y-20">
          {stages.map((s, i) => (
            <li key={s.title}>
              <div className="m-bg overflow-hidden motion-safe:absolute motion-safe:inset-0 motion-reduce:relative motion-reduce:h-[70svh]">
                <div className="m-img absolute inset-0">
                  <Image src={images[s.image].src} alt={images[s.image].alt} fill sizes="(max-width: 768px) 250vw, 100vw" className={`object-cover ${s.focus} md:object-center`} />
                </div>
                <div aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,rgba(9,7,7,0.94)_0%,rgba(9,7,7,0.35)_42%,rgba(9,7,7,0.2)_55%,rgba(9,7,7,0.96)_100%)]" />
              </div>
              <div className="m-text px-5 sm:px-10 motion-safe:absolute motion-safe:bottom-20 motion-safe:left-0 motion-safe:z-10 motion-reduce:mt-8 lg:px-16">
                <p className="flex items-center gap-5 text-[0.64rem] uppercase tracking-[0.42em] text-gold"><span className="font-serif text-6xl font-light tracking-normal sm:text-8xl">{`0${i + 1}`}</span><span aria-hidden className="h-px w-12 bg-gold/60" /></p>
                <h3 className="mt-4 font-serif text-4xl font-light uppercase tracking-[0.06em] sm:text-6xl">{s.title}</h3>
                <p className="mt-4 max-w-md font-serif text-xl italic leading-relaxed text-ivory/85 sm:text-2xl">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>

        <div aria-hidden className="absolute inset-x-5 bottom-8 z-20 flex gap-3 motion-reduce:hidden sm:inset-x-10 lg:inset-x-16">
          {stages.map((s) => (<span key={s.title} className="h-px flex-1 bg-ivory/20"><span className="m-bar block h-full origin-left bg-gold" /></span>))}
        </div>
      </div>
    </section>
  );
}
