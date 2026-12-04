const phrases = ["Crafted to be remembered", "Designed to be felt", "Made to last"];

export default function Marquee() {
  return (
    <div className="overflow-hidden border-y border-gold/25 bg-burgundy/60 py-6 sm:py-9">
      <p className="sr-only">{phrases.join(" • ")}</p>
      <div aria-hidden className="flex w-max motion-safe:animate-marquee">
        {[0, 1].map((half) => (
          <div key={half} className="flex shrink-0">
            {[...phrases, ...phrases].map((p, i) => (
              <span key={i} className="flex items-center whitespace-nowrap font-serif text-3xl font-light uppercase tracking-[0.12em] sm:text-5xl">
                <span className={i % 2 ? "italic text-gold" : ""}>{p}</span>
                <span className="mx-8 text-xl text-gold sm:mx-12">•</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
