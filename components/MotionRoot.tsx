"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

/**
 * One motion system for the page: smooth scroll, the hero entrance,
 * scroll reveals, counters, the pinned work rail and the marquee.
 * Everything collapses to a static page when reduced motion is set.
 */
export function MotionRoot() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const root = document.documentElement;

    if (reduced) {
      root.classList.add("no-motion");
      document.querySelectorAll<HTMLElement>("[data-count]").forEach((el) => {
        el.textContent = el.dataset.count ?? "0";
      });
      return;
    }

    const lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 1, smoothWheel: true });
    const tick = (time: number) => lenis.raf(time * 1000);
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    lenis.stop();

    const mm = gsap.matchMedia();
    let removePointer: (() => void) | undefined;
    let fallback: number | undefined;
    const ctx = gsap.context(() => {
      /* ---------- hero ---------- */
      const heroLines = gsap.utils.toArray<HTMLElement>(".hero-title .mask > span");
      const heroFade = gsap.utils.toArray<HTMLElement>("[data-hero-fade]");
      const heroTl = gsap
        .timeline({ paused: true })
        .fromTo(heroLines, { yPercent: 118 }, { yPercent: 0, duration: 1.15, ease: "expo.out", stagger: 0.075 })
        .fromTo(heroFade, { y: 22, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: "power3.out", stagger: 0.09 }, 0.35);

      let started = false;
      const start = () => {
        if (started) return;
        started = true;
        heroTl.play();
        lenis.start();
      };
      window.addEventListener("signal:ready", start, { once: true });
      fallback = window.setTimeout(start, 2600);

      /* ---------- cursor field in the hero ---------- */
      const field = document.querySelector<SVGSVGElement>(".hero-field svg");
      const lines = field ? Array.from(field.querySelectorAll("line")) : [];
      if (field && lines.length) {
        let frame = 0;
        let px = 0.5;
        const paint = () => {
          frame = 0;
          lines.forEach((line, i) => {
            const mid = (lines.length - 1) / 2;
            const distance = Math.abs(i - mid) / mid;
            const push = (px - 0.5) * 120 * (1 - distance * 0.75);
            line.style.transform = `translateX(${push.toFixed(1)}px)`;
            line.classList.toggle("hot", Math.abs(i - mid) < 1.2 && px > 0.2 && px < 0.8);
          });
        };
        const onMove = (e: PointerEvent) => {
          px = e.clientY / window.innerHeight;
          if (!frame) frame = window.requestAnimationFrame(paint);
        };
        window.addEventListener("pointermove", onMove, { passive: true });
        removePointer = () => window.removeEventListener("pointermove", onMove);
      }

      /* ---------- reveals ---------- */
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        gsap.to(el, {
          opacity: 1,
          y: 0,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        });
      });

      /* ---------- counters ---------- */
      gsap.utils.toArray<HTMLElement>("[data-count]").forEach((el) => {
        const target = Number(el.dataset.count ?? 0);
        const obj = { v: 0 };
        gsap.to(obj, {
          v: target,
          duration: 1.4,
          ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 92%", once: true },
          onUpdate: () => {
            el.textContent = String(Math.round(obj.v));
          },
        });
      });

      /* ---------- progress bar ---------- */
      gsap.to(".progress", { scaleX: 1, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: 0.4 } });

      /* ---------- marquee ---------- */
      const track = document.querySelector<HTMLElement>(".marquee-track");
      if (track) {
        const loop = gsap.to(track, { xPercent: -50, duration: 26, ease: "none", repeat: -1 });
        ScrollTrigger.create({
          trigger: track,
          start: "top bottom",
          end: "bottom top",
          onUpdate: (self) => {
            const boost = gsap.utils.clamp(1, 4, 1 + Math.abs(self.getVelocity()) / 900);
            gsap.to(loop, { timeScale: boost, duration: 0.4, overwrite: true });
          },
        });
      }

      /* ---------- magnetic buttons ---------- */
      gsap.utils.toArray<HTMLElement>("[data-magnetic]").forEach((el) => {
        const xTo = gsap.quickTo(el, "x", { duration: 0.4, ease: "power3.out" });
        const yTo = gsap.quickTo(el, "y", { duration: 0.4, ease: "power3.out" });
        const move = (e: PointerEvent) => {
          const r = el.getBoundingClientRect();
          xTo((e.clientX - (r.left + r.width / 2)) * 0.18);
          yTo((e.clientY - (r.top + r.height / 2)) * 0.24);
        };
        const out = () => {
          xTo(0);
          yTo(0);
        };
        el.addEventListener("pointermove", move);
        el.addEventListener("pointerleave", out);
      });
    });

    /* ---------- pinned work rail, desktop only ---------- */
    const wrap = document.querySelector<HTMLElement>(".rail-wrap");
    const rail = document.querySelector<HTMLElement>(".rail");
    if (wrap && rail) {
      mm.add("(min-width: 1024px)", () => {
        const distance = () => Math.max(0, rail.scrollWidth - window.innerWidth + 120);
        const tween = gsap.to(rail, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: wrap,
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 1,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });
        const bar = gsap.to(".rail-progress-fill", {
          scaleX: 1,
          ease: "none",
          scrollTrigger: { trigger: wrap, start: "top top", end: () => `+=${distance()}`, scrub: 0.4 },
        });
        return () => {
          tween.kill();
          bar.kill();
        };
      });
    }

    const refresh = () => ScrollTrigger.refresh();
    if (document.fonts?.ready) document.fonts.ready.then(refresh).catch(() => refresh());
    window.addEventListener("load", refresh);

    return () => {
      if (fallback) window.clearTimeout(fallback);
      removePointer?.();
      window.removeEventListener("load", refresh);
      mm.revert();
      ctx.revert();
      gsap.ticker.remove(tick);
      lenis.destroy();
      root.classList.remove("no-motion");
    };
  }, []);

  return null;
}
