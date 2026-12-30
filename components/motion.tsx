"use client";

import { useEffect, useRef, useState } from "react";

export const SECTIONS = ["top", "work", "skills", "experience", "about", "contact"] as const;

/** Which section owns the reading position. Scroll-driven so it stays correct on short pages. */
export function useActiveSection() {
  const [active, setActive] = useState<string>("top");

  useEffect(() => {
    let frame = 0;
    const read = () => {
      frame = 0;
      const line = window.scrollY + window.innerHeight * 0.4;
      let current = "top";
      for (const id of SECTIONS) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= line) current = id;
      }
      if (window.scrollY + window.innerHeight >= document.body.scrollHeight - 8) current = "contact";
      setActive((prev) => (prev === current ? prev : current));
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(read);
    };
    read();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return active;
}

/** Reveals [data-reveal] blocks as they enter, and runs the counters once. */
export function MotionLayer() {
  const done = useRef(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const targets = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));

    if (reduced) {
      targets.forEach((el) => el.classList.add("is-in"));
    } else if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("is-in");
            io.unobserve(entry.target);
          });
        },
        { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
      );
      targets.forEach((el) => io.observe(el));
      // Anything already in view on load should not wait for a scroll.
      requestAnimationFrame(() => {
        targets.forEach((el) => {
          if (el.getBoundingClientRect().top < window.innerHeight * 0.92) el.classList.add("is-in");
        });
      });
      return () => io.disconnect();
    } else {
      targets.forEach((el) => el.classList.add("is-in"));
    }
  }, []);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const counters = Array.from(document.querySelectorAll<HTMLElement>("[data-count]"));
    if (!counters.length || done.current) return;

    const run = (el: HTMLElement) => {
      const target = Number(el.dataset.count ?? 0);
      if (!Number.isFinite(target)) return;
      if (reduced) {
        el.textContent = String(target);
        return;
      }
      const start = performance.now();
      const duration = 1100;
      const tick = (now: number) => {
        const p = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = String(Math.round(target * eased));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };

    if (!("IntersectionObserver" in window)) {
      counters.forEach(run);
      done.current = true;
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          run(entry.target as HTMLElement);
          io.unobserve(entry.target);
        });
      },
      { threshold: 0.4 },
    );
    counters.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const bar = document.querySelector<HTMLElement>(".scroll-progress");
    if (!bar) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      bar.style.transform = `scaleX(${p})`;
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return null;
}
