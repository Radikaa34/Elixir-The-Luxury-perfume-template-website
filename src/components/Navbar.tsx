"use client";
import { useEffect, useState } from "react";
import { Menu, Search, ShoppingBag, X, ArrowUpRight } from "lucide-react";
import Modal from "./Modal";
import { useStore } from "./Store";
import { navLinks, products } from "@/lib/products";
import { anchorClick, scrollToId } from "@/lib/scroll";

const icon = "relative grid size-11 place-items-center transition-colors hover:text-gold focus-visible:outline-1 focus-visible:outline-gold";

export default function Navbar() {
  const [solid, setSolid] = useState(false);
  const [menu, setMenu] = useState(false);
  const [search, setSearch] = useState(false);
  const [current, setCurrent] = useState("home");
  const { count, openBag } = useStore();

  useEffect(() => {
    const onScroll = () => {
      setSolid(window.scrollY > 40);
      const mid = window.innerHeight * 0.45;
      let found = "home";
      for (const { id } of navLinks.slice(1)) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top < mid) found = id;
      }
      setCurrent(found);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menu) return;
    document.documentElement.style.overflow = "hidden";
    const key = (e: KeyboardEvent) => e.key === "Escape" && setMenu(false);
    const wide = window.matchMedia("(min-width: 1024px)");
    const close = () => wide.matches && setMenu(false);
    window.addEventListener("keydown", key);
    wide.addEventListener("change", close);
    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", key);
      wide.removeEventListener("change", close);
    };
  }, [menu]);

  return (
    <>
      <header className={`fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color] duration-700 ${solid && !menu ? "border-gold/15 bg-burgundy/70 backdrop-blur-md" : "border-transparent bg-transparent"}`}>
        <div className="mx-auto flex h-18 max-w-[1680px] items-center justify-between px-5 sm:px-8 lg:grid lg:h-20 lg:grid-cols-[1fr_auto_1fr] lg:px-12">
          <a href="#home" onClick={anchorClick("home", () => setMenu(false))} className="justify-self-start font-serif text-2xl tracking-[0.42em]">ÉLIXIR</a>
          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex gap-9 xl:gap-12">
              {navLinks.map((l) => (
                <li key={l.id}>
                  <a href={`#${l.id}`} onClick={anchorClick(l.id)} aria-current={current === l.id ? "location" : undefined}
                    className="group relative block py-2 text-[0.64rem] uppercase tracking-[0.3em] text-ivory/75 transition-colors hover:text-ivory aria-[current]:text-gold">
                    {l.label}
                    <span aria-hidden className="absolute inset-x-0 bottom-0 h-px origin-right scale-x-0 bg-gold transition-transform duration-500 ease-lux group-hover:origin-left group-hover:scale-x-100 group-aria-[current]:scale-x-100" />
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex items-center justify-self-end">
            <button type="button" aria-label="Search" className={icon} onClick={() => { setMenu(false); setSearch(true); }}><Search className="size-[18px]" strokeWidth={1.2} /></button>
            <button type="button" aria-label={`Shopping bag, ${count} ${count === 1 ? "item" : "items"}`} className={icon} onClick={() => { setMenu(false); openBag(); }}>
              <ShoppingBag className="size-[18px]" strokeWidth={1.2} />
              {count > 0 && <span className="absolute right-0.5 top-0.5 grid size-4 place-items-center rounded-full bg-gold text-[0.6rem] font-medium text-ink">{count}</span>}
            </button>
            <button type="button" aria-label={menu ? "Close menu" : "Open menu"} aria-expanded={menu} aria-controls="mobile-menu" className={`${icon} lg:hidden`} onClick={() => setMenu((m) => !m)}>
              {menu ? <X className="size-5" strokeWidth={1.2} /> : <Menu className="size-5" strokeWidth={1.2} />}
            </button>
          </div>
        </div>
      </header>

      <div id="mobile-menu" inert={!menu}
        className={`fixed inset-0 z-40 flex flex-col justify-center bg-[radial-gradient(120%_80%_at_80%_10%,#641b2d_0%,#390d19_35%,#090707_85%)] px-8 transition-[clip-path,visibility] duration-700 ease-lux lg:hidden ${menu ? "visible [clip-path:inset(0_0_0_0)]" : "invisible [clip-path:inset(0_0_100%_0)]"}`}>
        <nav aria-label="Mobile">
          <ul>
            {navLinks.map((l, i) => (
              <li key={l.id} className="overflow-hidden border-b border-gold/20">
                <a href={`#${l.id}`} onClick={anchorClick(l.id, () => { document.documentElement.style.overflow = ""; setMenu(false); })}
                  style={{ transitionDelay: menu ? `${180 + i * 70}ms` : "0ms" }}
                  className={`block py-4 font-serif text-4xl font-light transition duration-700 ease-lux ${menu ? "translate-y-0 opacity-100" : "translate-y-full opacity-0"}`}>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <p className="mt-10 font-serif text-lg italic text-gold">A scent that stays after you leave.</p>
      </div>

      <Modal open={search} onClose={() => setSearch(false)} label="Search" className="mx-auto mt-[10svh] max-h-[80svh] w-[min(680px,94vw)] border">
        <SearchPanel close={() => setSearch(false)} />
      </Modal>
    </>
  );
}

function SearchPanel({ close }: { close: () => void }) {
  const [q, setQ] = useState("");
  const { openProduct } = useStore();
  const term = q.trim().toLowerCase();
  const fragrances = products.filter((p) => !term || [p.name, p.family, p.description, ...p.notes].join(" ").toLowerCase().includes(term));
  const pages = term ? navLinks.filter((l) => l.label.toLowerCase().includes(term)) : [];
  const row = "flex w-full items-center justify-between gap-4 border-t border-gold/15 py-4 text-left transition-colors hover:text-gold";
  return (
    <div className="p-7 sm:p-10">
      <label htmlFor="site-search" className="text-[0.62rem] uppercase tracking-[0.4em] text-gold">Search ÉLIXIR</label>
      <input id="site-search" autoFocus type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Try “rose” or “vanilla”"
        className="mt-4 w-full border-b border-gold/50 bg-transparent pb-3 font-serif text-3xl outline-none placeholder:text-ivory/30 focus:border-gold" />
      <ul className="mt-6" aria-live="polite">
        {fragrances.map((p) => (
          <li key={p.id}>
            <button type="button" className={row} onClick={() => { close(); setTimeout(() => openProduct(p.id), 30); }}>
              <span><span className="font-serif text-2xl tracking-[0.15em]">{p.name}</span><span className="mt-1 block text-xs text-ivory/55">{p.notes.join(" · ")}</span></span>
              <ArrowUpRight className="size-5" strokeWidth={1} />
            </button>
          </li>
        ))}
        {pages.map((l) => (
          <li key={l.id}>
            <button type="button" className={row} onClick={() => { close(); setTimeout(() => scrollToId(l.id), 50); }}>
              <span className="font-serif text-2xl">{l.label}</span><ArrowUpRight className="size-5" strokeWidth={1} />
            </button>
          </li>
        ))}
      </ul>
      {!fragrances.length && !pages.length && <p className="text-ivory/60">No match for “{q}”. Try a note such as musk or jasmine.</p>}
    </div>
  );
}
