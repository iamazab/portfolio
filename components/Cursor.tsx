"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

/** Dot plus ring cursor that grows over links and buttons. Pointer devices only. */
export function Cursor() {
  const dot = useRef<HTMLDivElement | null>(null);
  const ring = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (window.matchMedia("(hover: none), (pointer: coarse)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const d = dot.current;
    const r = ring.current;
    if (!d || !r) return;

    const dx = gsap.quickTo(d, "x", { duration: 0.12, ease: "power2.out" });
    const dy = gsap.quickTo(d, "y", { duration: 0.12, ease: "power2.out" });
    const rx = gsap.quickTo(r, "x", { duration: 0.42, ease: "power3.out" });
    const ry = gsap.quickTo(r, "y", { duration: 0.42, ease: "power3.out" });
    let shown = false;

    const move = (e: PointerEvent) => {
      if (!shown) {
        shown = true;
        gsap.to([d, r], { autoAlpha: 1, duration: 0.3 });
      }
      dx(e.clientX - 3.5);
      dy(e.clientY - 3.5);
      rx(e.clientX - 17);
      ry(e.clientY - 17);
    };
    const over = (e: PointerEvent) => {
      const target = e.target as HTMLElement;
      const hot = target.closest("a, button, [data-cursor]");
      r.dataset.active = hot ? "true" : "false";
      gsap.to(d, { scale: hot ? 0 : 1, duration: 0.3, ease: "power3.out" });
    };
    const leave = () => {
      gsap.to([d, r], { autoAlpha: 0, duration: 0.25 });
      shown = false;
    };

    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerover", over, { passive: true });
    document.addEventListener("pointerleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerover", over);
      document.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <>
      <div ref={dot} className="cursor no-print" style={{ opacity: 0 }} aria-hidden />
      <div ref={ring} className="cursor-ring no-print" data-active="false" style={{ opacity: 0 }} aria-hidden />
    </>
  );
}
