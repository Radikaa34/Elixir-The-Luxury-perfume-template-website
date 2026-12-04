"use client";
import { useRef } from "react";
import Figure from "./Figure";
import Marquee from "./Marquee";
import IngredientsFeature from "./IngredientsFeature";
import ManifestoSection from "./ManifestoSection";
import { Eyebrow } from "./ui";
import { useReveals } from "@/lib/useReveals";

const h3 = "font-serif text-4xl font-light leading-[1.1] sm:text-5xl lg:text-6xl";
const body = "max-w-sm leading-loose text-ivory/65";

export default function EssenceSection() {
  const ref = useRef<HTMLElement>(null);
  useReveals(ref);
  return (
    <section ref={ref} id="essence" aria-labelledby="essence-title" className="relative z-10 bg-[linear-gradient(180deg,#090707,#1d080e_30%,#390d19_65%,#12080a)] shadow-[0_-60px_90px_30px_#090707]">
      <div className="mx-auto max-w-[1560px] px-5 pb-24 pt-28 sm:px-10 lg:pt-44">
        <Eyebrow>Our essence</Eyebrow>
        <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:items-end">
          <h2 id="essence-title" className="font-serif text-[clamp(3.4rem,10vw,10rem)] font-light uppercase leading-[0.9] lg:col-span-9">
            <span data-reveal="up" className="block">The Essence</span>
            <span data-reveal="up" className="block pl-[0.9em] italic text-gold">of Power</span>
          </h2>
          <p data-reveal="up" className={`${body} lg:col-span-3 lg:pb-4`}>Every fragrance tells a story. Every note creates an emotion. Every drop captures a moment that deserves to last forever.</p>
        </div>
      </div>

      <ManifestoSection />

      <div className="mx-auto max-w-[1560px] space-y-28 px-5 py-28 sm:px-10 lg:space-y-48 lg:py-48">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <Figure name="petals" caption="Rose, gathered at first light" className="aspect-[4/5] lg:col-span-6" />
          <div className="space-y-7 lg:col-span-4 lg:col-start-8">
            <h3 data-reveal="up" className={h3}>Every fragrance<br /><em className="text-gold">tells a story.</em></h3>
            <p data-reveal="up" className={body}>It opens quietly, gathers warmth against the skin and ends somewhere you did not expect. We compose each one as a narrative, with a beginning worth leaning in for.</p>
            <div className="relative ml-auto w-2/3 pt-8 lg:-mr-16">
              <div data-parallax="10"><Figure name="botanical" sizes="(max-width: 1024px) 66vw, 22vw" className="aspect-[4/5]" /></div>
            </div>
          </div>
        </div>

      </div>

      <IngredientsFeature />

      <div className="mx-auto max-w-[1560px] px-5 py-28 sm:px-10 lg:py-48">

        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="space-y-7 lg:col-span-4 lg:col-start-2">
            <h3 data-reveal="up" className={h3}>Every drop<br /><em className="text-gold">holds a moment.</em></h3>
            <p data-reveal="up" className={body}>Heavy glass, a weighted gold cap and a deep concentration of oil. The object is made with the same patience as what it holds.</p>
          </div>
          <Figure name="glass" caption="Glass, gold and light" className="aspect-[4/5] lg:col-span-5 lg:col-start-8" />
        </div>
      </div>
      <Marquee />
    </section>
  );
}
