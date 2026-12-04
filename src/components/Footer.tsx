"use client";
import { useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { anchorClick } from "@/lib/scroll";

const links = [
  { id: "home", label: "Home" }, { id: "essence", label: "Our Essence" }, { id: "collection", label: "Collection" },
  { id: "story", label: "Our Story" }, { id: "contact", label: "Contact" },
];
const social = [
  { label: "Instagram", href: "https://www.instagram.com/" },
  { label: "Pinterest", href: "https://www.pinterest.com/" },
  { label: "Facebook", href: "https://www.facebook.com/" },
];
const head = "mb-5 text-[0.6rem] uppercase tracking-[0.4em] text-gold";
const item = "inline-block py-1.5 text-sm text-ivory/70 transition-colors hover:text-gold";

export default function Footer() {
  const [message, setMessage] = useState("");
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // TODO: send to your mailing provider here
    setMessage("Thank you. This preview isn’t connected to a mailing list yet, so your address was not stored.");
    e.currentTarget.reset();
  };
  return (
    <footer id="contact" className="relative z-10 border-t border-gold/30 bg-ink px-5 pb-10 pt-20 sm:px-10">
      <div className="mx-auto max-w-[1480px]">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="font-serif text-4xl tracking-[0.42em]">ÉLIXIR</p>
            <p className="mt-4 font-serif text-xl italic text-ivory/70">A scent that stays after you leave.</p>
          </div>
          <nav aria-label="Footer" className="lg:col-span-2">
            <h2 className={head}>Navigate</h2>
            <ul>{links.map((l) => (<li key={l.id}><a href={`#${l.id}`} onClick={anchorClick(l.id)} className={item}>{l.label}</a></li>))}</ul>
          </nav>
          <div className="lg:col-span-2">
            <h2 className={head}>Follow</h2>
            <ul>{social.map((s) => (<li key={s.label}><a href={s.href} target="_blank" rel="noopener noreferrer" className={item}>{s.label}</a></li>))}</ul>
          </div>
          <div className="lg:col-span-4">
            <h2 className={head}>Newsletter</h2>
            <p className="text-sm text-ivory/70">New compositions and private releases.</p>
            <form onSubmit={submit} className="mt-6 flex border-b border-gold/50 focus-within:border-gold">
              <label htmlFor="email" className="sr-only">Email address</label>
              <input id="email" name="email" type="email" required autoComplete="email" placeholder="Your email address" className="min-w-0 flex-1 bg-transparent py-3 text-sm outline-none placeholder:text-ivory/40" />
              <button type="submit" className="group flex items-center gap-2 pl-4 text-[0.62rem] uppercase tracking-[0.32em] text-gold">Subscribe<ArrowRight aria-hidden className="size-3.5 transition-transform group-hover:translate-x-1" /></button>
            </form>
            <p role="status" className="mt-3 min-h-10 text-xs leading-relaxed text-ivory/60">{message}</p>
          </div>
        </div>
        <div className="mt-14 flex flex-col gap-4 border-t border-gold/20 pt-8 text-xs text-ivory/45 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 ÉLIXIR. All rights reserved.</p>
          <p className="flex gap-7"><Link href="/privacy" className="hover:text-gold">Privacy Policy</Link><Link href="/terms" className="hover:text-gold">Terms &amp; Conditions</Link></p>
        </div>
      </div>
    </footer>
  );
}
