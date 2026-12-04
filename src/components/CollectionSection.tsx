"use client";
import { useRef } from "react";
import Image from "next/image";
import { CtaInner, ctaClass, Eyebrow } from "./ui";
import { useStore } from "./Store";
import { images } from "@/lib/images";
import { products } from "@/lib/products";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";
import { useReveals } from "@/lib/useReveals";

export default function CollectionSection() {
  const ref = useRef<HTMLElement>(null);
  const { openProduct } = useStore();
  useReveals(ref);

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        gsap.utils.toArray<HTMLElement>(".c-card").forEach((card, i) => {
          // each row reveals as it arrives; cards in a desktop row follow one another
          gsap.fromTo(card, { autoAlpha: 0, y: 90, rotateX: 7, transformPerspective: 1200 },
            { autoAlpha: 1, y: 0, rotateX: 0, duration: 1.3, delay: window.innerWidth >= 1024 ? (i % 3) * 0.18 : 0, ease: "power3.out",
              scrollTrigger: { trigger: card, start: "top 88%", once: true } });
        });
      });
    },
    { scope: ref },
  );

  return (
    <section ref={ref} id="collection" aria-labelledby="collection-title" className="relative z-10 bg-ink px-5 py-28 sm:px-10 lg:py-44">
      <div className="mx-auto max-w-[1480px]">
        <header className="flex flex-col items-center text-center">
          <Eyebrow>The collection</Eyebrow>
          <h2 id="collection-title" data-reveal="up" className="mt-8 max-w-5xl font-serif text-[clamp(3rem,8vw,7.6rem)] font-light uppercase leading-[0.95]">Discover your <em className="text-gold">signature</em></h2>
          <p data-reveal="up" className="mt-7 max-w-md leading-loose text-ivory/65">Six distinctive expressions. Six unforgettable experiences.</p>
        </header>

        <ol className="c-grid relative mt-20 grid gap-20 lg:mt-28 lg:grid-cols-3 lg:gap-x-7 lg:gap-y-28 lg:pb-24">
          {products.map((p, i) => (
            <li key={p.id} className={`c-card mx-auto w-full max-w-xl ${i % 3 === 1 ? "lg:pt-24" : ""}`}>
              <article className="group">
                <button type="button" onClick={() => openProduct(p.id)} aria-label={`Explore ${p.name}`} className="relative block aspect-[4/5] w-full overflow-hidden border border-gold/15 transition-colors duration-700 hover:border-gold/55 focus-visible:border-gold focus-visible:outline-none">
                  <span aria-hidden className="absolute inset-0" style={{ background: `radial-gradient(68% 52% at 50% 46%, ${p.glow}, transparent 80%), linear-gradient(#0f0a0b 68%, #1b1112 68.2%, #090707)` }} />
                  <span aria-hidden className="absolute -right-2 top-4 font-serif text-[9rem] font-light leading-none text-ivory/5">{`0${i + 1}`}</span>
                  <span aria-hidden className="absolute bottom-[8%] left-1/2 h-6 w-1/2 -translate-x-1/2 rounded-[100%] bg-black/80 blur-xl" />
                  <span className="absolute inset-x-0 bottom-[9%] top-[8%] transition duration-1000 ease-lux group-hover:scale-105 group-hover:opacity-0 group-focus-within:opacity-0">
                    <span className="relative block size-full motion-safe:animate-float" style={{ animationDelay: `${(i % 3) * -2.3}s` }}>
                      <Image src={images[p.bottle].src} alt={images[p.bottle].alt} fill sizes="(max-width: 1024px) 90vw, 30vw" className="object-contain" />
                    </span>
                  </span>
                  <span className="absolute inset-0 opacity-0 transition duration-1000 ease-lux group-hover:opacity-100 group-focus-within:opacity-100">
                    <Image src={images[p.scene].src} alt="" fill sizes="(max-width: 1024px) 90vw, 33vw" className="object-cover transition-transform duration-[1600ms] ease-lux group-hover:scale-110" />
                  </span>
                  <span aria-hidden className="absolute inset-0 bg-[radial-gradient(60%_45%_at_50%_0%,rgba(226,188,120,0.42),transparent)] opacity-0 mix-blend-screen transition-opacity duration-700 group-hover:opacity-100" />
                </button>
                <div className="pt-7">
                  <div className="flex items-baseline justify-between gap-4 border-b border-gold/25 pb-4">
                    <h3 className="font-serif text-5xl font-light tracking-[0.2em]">{p.name}</h3>
                    <span className="text-right text-[0.58rem] uppercase tracking-[0.32em] text-gold">{p.family}</span>
                  </div>
                  <p className="mt-5 text-sm leading-loose text-ivory/65 lg:min-h-[5.5rem]">{p.description}</p>
                  <ul aria-label={`${p.name} notes`} className="mt-5 flex flex-wrap gap-x-5 gap-y-2 font-serif text-lg italic text-ivory/90">
                    {p.notes.map((n) => (<li key={n} className="flex items-center gap-2"><span aria-hidden className="size-1 rotate-45 bg-gold" />{n}</li>))}
                  </ul>
                  <button type="button" onClick={() => openProduct(p.id)} className={`${ctaClass} mt-7 w-full`}><CtaInner>Explore fragrance</CtaInner></button>
                </div>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
