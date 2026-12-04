import Image from "next/image";
import { images, type ImageKey } from "@/lib/images";

export default function Figure({ name, className, sizes = "(max-width: 1024px) 100vw, 50vw", caption }: {
  name: ImageKey; className: string; sizes?: string; caption?: string;
}) {
  const img = images[name];
  return (
    <figure className={className}>
      <div className="relative size-full">
        <div data-reveal="mask" className="absolute inset-0 overflow-hidden">
          <div data-zoom className="absolute inset-0">
            <Image src={img.src} alt={img.alt} fill sizes={sizes} placeholder="blur" className="object-cover" />
          </div>
          <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-burgundy/15" />
          <div aria-hidden className="absolute inset-3 border border-gold/20 sm:inset-5" />
        </div>
      </div>
      {caption && <figcaption data-reveal="up" className="mt-4 text-[0.6rem] uppercase tracking-[0.38em] text-ivory/50">{caption}</figcaption>}
    </figure>
  );
}
