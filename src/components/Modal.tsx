"use client";
import { useEffect, useRef } from "react";
import { X } from "lucide-react";

export default function Modal({ open, onClose, label, className, children }: {
  open: boolean; onClose: () => void; label: string; className: string; children: React.ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = ref.current!;
    if (!open) return;
    d.showModal();
    const root = document.documentElement;
    root.style.overflow = "hidden";
    return () => {
      root.style.overflow = "";
      d.close();
    };
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-label={label}
      onCancel={(e) => { e.preventDefault(); onClose(); }}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
      className={`border-gold/25 bg-ink p-0 text-ivory opacity-0 transition-opacity duration-500 backdrop:bg-ink/80 backdrop:backdrop-blur-sm open:opacity-100 starting:open:opacity-0 ${className}`}
    >
      {open && (
        <div className="relative">
          <button type="button" onClick={onClose} aria-label={`Close ${label}`} className="absolute right-3 top-3 z-20 grid size-11 place-items-center text-ivory/80 transition hover:rotate-90 hover:text-gold">
            <X className="size-5" strokeWidth={1} />
          </button>
          {children}
        </div>
      )}
    </dialog>
  );
}
