"use client";
import { ArrowRight } from "lucide-react";
import { anchorClick } from "@/lib/scroll";

export const ctaClass =
  "group relative inline-flex min-h-12 items-center justify-center gap-4 overflow-hidden border border-gold/60 px-8 py-3 text-[0.68rem] font-normal uppercase tracking-[0.34em] text-ivory transition-colors duration-500 hover:text-ink focus-visible:text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold";

export function CtaInner({ children }: { children: React.ReactNode }) {
  return (
    <>
      <span aria-hidden className="absolute inset-0 origin-left scale-x-0 bg-gold transition-transform duration-700 ease-lux group-hover:scale-x-100 group-focus-visible:scale-x-100" />
      <span className="relative">{children}</span>
      <ArrowRight aria-hidden className="relative size-4 transition-transform duration-500 group-hover:translate-x-1.5" strokeWidth={1} />
    </>
  );
}

export function AnchorCta({ to, children, className = "" }: { to: string; children: React.ReactNode; className?: string }) {
  return (
    <a href={`#${to}`} onClick={anchorClick(to)} className={`${ctaClass} ${className}`}>
      <CtaInner>{children}</CtaInner>
    </a>
  );
}

export function Eyebrow({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <p data-reveal="up" className={`flex items-center gap-4 text-[0.66rem] uppercase tracking-[0.42em] text-gold ${className}`}>
      <span aria-hidden className="h-px w-10 bg-gold/60" />
      {children}
    </p>
  );
}
