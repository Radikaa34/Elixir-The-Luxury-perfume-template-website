"use client";
import { createContext, useCallback, useContext, useMemo, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { Minus, Plus } from "lucide-react";
import Modal from "./Modal";
import { CtaInner, ctaClass } from "./ui";
import { images } from "@/lib/images";
import { products, type Product } from "@/lib/products";
import { scrollToId } from "@/lib/scroll";

const BottleViewer = dynamic(() => import("./BottleViewer"), {
  ssr: false,
  loading: () => <p className="grid h-full place-items-center text-xs uppercase tracking-[0.3em] text-ivory/50">Preparing 3D view</p>,
});

type Bag = Partial<Record<Product["id"], number>>;
type StoreValue = {
  count: number;
  openProduct: (id: Product["id"]) => void;
  openBag: () => void;
};

const Ctx = createContext<StoreValue | null>(null);
export const useStore = () => useContext(Ctx)!;

export default function StoreProvider({ children }: { children: React.ReactNode }) {
  const [bag, setBag] = useState<Bag>({});
  const [bagOpen, setBagOpen] = useState(false);
  const [active, setActive] = useState<Product["id"] | null>(null);

  const change = useCallback((id: Product["id"], delta: number) => {
    setBag((b) => ({ ...b, [id]: Math.max(0, (b[id] ?? 0) + delta) }));
  }, []);

  const count = Object.values(bag).reduce((a, b) => a + (b ?? 0), 0);
  const value = useMemo(() => ({ count, openProduct: setActive, openBag: () => setBagOpen(true) }), [count]);
  const product = products.find((p) => p.id === active);
  const lines = products.filter((p) => (bag[p.id] ?? 0) > 0);

  return (
    <Ctx.Provider value={value}>
      {children}

      <Modal open={!!product} onClose={() => setActive(null)} label="Fragrance details" className="m-auto max-h-[92svh] w-[min(1040px,94vw)] overflow-y-auto border">
        {product && (
          <ProductDetail
            key={product.id}
            product={product}
            onAdd={() => { change(product.id, 1); setActive(null); setBagOpen(true); }}
          />
        )}
      </Modal>

      <Modal open={bagOpen} onClose={() => setBagOpen(false)} label="Shopping bag" className="m-0 ml-auto h-svh max-h-none w-[min(440px,100vw)] border-l">
        <div className="flex min-h-svh flex-col p-7 sm:p-9">
          <h2 className="font-serif text-4xl font-light">Your bag</h2>
          {lines.length === 0 ? (
            <div className="flex flex-1 flex-col items-start justify-center gap-6">
              <p className="font-serif text-2xl italic text-ivory/70">Your bag is waiting for its first fragrance.</p>
              <button type="button" className={ctaClass} onClick={() => { setBagOpen(false); setTimeout(() => scrollToId("collection"), 50); }}>
                <CtaInner>View the collection</CtaInner>
              </button>
            </div>
          ) : (
            <>
              <ul className="mt-8 divide-y divide-gold/20 border-y border-gold/20">
                {lines.map((p) => (
                  <li key={p.id} className="flex items-center gap-5 py-5">
                    <Image src={images[p.bottle].src} alt="" sizes="64px" className="h-24 w-16 object-contain" />
                    <div className="flex-1">
                      <p className="font-serif text-2xl tracking-[0.15em]">{p.name}</p>
                      <p className="text-xs text-ivory/55">{p.family}</p>
                    </div>
                    <div className="flex items-center">
                      <button type="button" aria-label={`Remove one ${p.name}`} onClick={() => change(p.id, -1)} className="grid size-10 place-items-center hover:text-gold"><Minus className="size-3.5" /></button>
                      <span className="w-5 text-center text-sm tabular-nums">{bag[p.id]}</span>
                      <button type="button" aria-label={`Add one ${p.name}`} onClick={() => change(p.id, 1)} className="grid size-10 place-items-center hover:text-gold"><Plus className="size-3.5" /></button>
                    </div>
                  </li>
                ))}
              </ul>
              <p className="mt-auto pt-8 text-sm leading-relaxed text-ivory/60">Online checkout is not yet open. Your selection is kept while this page stays open.</p>
            </>
          )}
        </div>
      </Modal>
    </Ctx.Provider>
  );
}

function ProductDetail({ product, onAdd }: { product: Product; onAdd: () => void }) {
  const [view, setView] = useState<"photo" | "3d">("photo");
  return (
    <div className="grid md:grid-cols-2">
      <div className="relative h-[52svh] min-h-80 overflow-hidden md:h-[min(720px,92svh)]">
        {view === "photo" ? (
          <Image src={images[product.scene].src} alt={images[product.scene].alt} fill sizes="(max-width: 768px) 94vw, 520px" placeholder="blur" className="object-cover" />
        ) : (
          <div className="h-full cursor-grab active:cursor-grabbing" style={{ background: `radial-gradient(70% 55% at 50% 48%, ${product.glow}, #090707 100%)` }}>
            <BottleViewer id={product.id} />
          </div>
        )}
        <div role="group" aria-label="View" className="absolute bottom-4 left-1/2 flex -translate-x-1/2 border border-gold/40 bg-ink/70 backdrop-blur">
          {(["photo", "3d"] as const).map((v) => (
            <button key={v} type="button" aria-pressed={view === v} onClick={() => setView(v)} className="min-h-10 whitespace-nowrap px-5 text-[0.62rem] uppercase tracking-[0.28em] transition aria-pressed:bg-gold aria-pressed:text-ink">
              {v === "photo" ? "Editorial" : "Rotate in 3D"}
            </button>
          ))}
        </div>
      </div>
      <div className="flex flex-col justify-center gap-7 p-8 sm:p-12">
        <p className="text-[0.64rem] uppercase tracking-[0.42em] text-gold">{product.family}</p>
        <h2 className="font-serif text-6xl font-light tracking-[0.14em] sm:text-7xl">{product.name}</h2>
        <p className="max-w-md leading-loose text-ivory/75">{product.description}</p>
        <dl>
          {product.notes.map((n, i) => (
            <div key={n} className="flex items-baseline justify-between border-t border-gold/20 py-3.5">
              <dt className="text-[0.62rem] uppercase tracking-[0.34em] text-ivory/50">Note {String(i + 1).padStart(2, "0")}</dt>
              <dd className="font-serif text-2xl">{n}</dd>
            </div>
          ))}
        </dl>
        <button type="button" onClick={onAdd} className={ctaClass}><CtaInner>Add to bag</CtaInner></button>
      </div>
    </div>
  );
}
