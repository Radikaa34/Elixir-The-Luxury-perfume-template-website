import type { MouseEvent } from "react";

export function scrollToId(id: string) {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const behavior: ScrollBehavior = reduce ? "auto" : "smooth";
  if (id === "home") window.scrollTo({ top: 0, behavior });
  else document.getElementById(id)?.scrollIntoView({ behavior, block: "start" });
  history.replaceState(null, "", id === "home" ? window.location.pathname : `#${id}`);
}

export function anchorClick(id: string, after?: () => void) {
  return (e: MouseEvent) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    after?.();
    // wait a frame so scroll locks are released before moving
    requestAnimationFrame(() => scrollToId(id));
  };
}
