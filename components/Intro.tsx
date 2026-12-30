"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

/** Counter curtain that plays once per session, then hands off to the hero timeline. */
export function Intro() {
  const [visible, setVisible] = useState(false);
  const [count, setCount] = useState(0);
  const root = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let seen = false;
    try {
      seen = sessionStorage.getItem("signal-intro") === "done";
    } catch {
      seen = false;
    }
    if (reduced || seen) {
      window.dispatchEvent(new Event("signal:ready"));
      return;
    }
    setVisible(true);
    document.documentElement.classList.add("intro-lock");
    const obj = { v: 0 };
    const tl = gsap.timeline({
      onComplete: () => {
        try {
          sessionStorage.setItem("signal-intro", "done");
        } catch {
          /* private mode */
        }
        document.documentElement.classList.remove("intro-lock");
        window.dispatchEvent(new Event("signal:ready"));
        setVisible(false);
      },
    });
    tl.to(obj, {
      v: 100,
      duration: 1.15,
      ease: "power2.inOut",
      onUpdate: () => setCount(Math.round(obj.v)),
    })
      .to(".intro-mark", { yPercent: -110, opacity: 0, duration: 0.5, ease: "power3.in" }, 0.85)
      .to(root.current, { yPercent: -100, duration: 0.9, ease: "power4.inOut" }, 1.15);

    return () => {
      tl.kill();
      document.documentElement.classList.remove("intro-lock");
    };
  }, []);

  if (!visible) return null;

  return (
    <div ref={root} className="preloader no-print" aria-hidden>
      <div className="intro-mark">
        <p className="mono text-[var(--ink-3)]">Mohamed Azab</p>
        <p className="mono mt-2 text-[var(--ink-3)]">Portfolio, 2026</p>
      </div>
      <p className="preloader-count">
        {String(count).padStart(3, "0")}
        <span className="ml-2 align-super text-[0.22em] text-[var(--accent)]">%</span>
      </p>
    </div>
  );
}
