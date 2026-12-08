import { useEffect, useState } from "react";

/**
 * Returns the id of the section at the middle of the screen.
 * Sections can sit inside each other (Skills and Experience are inside
 * About), so when several contain the middle line, the innermost one
 * (the shortest) wins.
 */
export function useActiveSection(ids: string[]): string {
  const [active, setActive] = useState(ids[0]);

  useEffect(() => {
    let raf = 0;
    const check = () => {
      raf = 0;
      const middle = window.innerHeight * 0.45;
      let best: { id: string; height: number } | null = null;
      for (const id of ids) {
        const el = document.getElementById(id);
        if (!el) continue;
        const r = el.getBoundingClientRect();
        if (r.top <= middle && r.bottom >= middle && (!best || r.height < best.height)) best = { id, height: r.height };
      }
      if (best) setActive(best.id);
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(check); };
    check();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [ids]);

  return active;
}
