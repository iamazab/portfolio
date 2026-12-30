"use client";
import { useEffect, useRef, useState } from "react";

export function Motion() {
  const [paused, setPaused] = useState(false);
  const pausedRef = useRef(false);
  const [ready, setReady] = useState(false);
  const syncPlayback = useRef<() => void>(() => {});
  useEffect(() => {
    let disposed = false;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let cleanup: undefined | (() => void);
    async function setup() {
      cleanup?.();
      cleanup = undefined;
      setReady(false);
      if (preference.matches) return;
      const { gsap } = await import("gsap");
      if (disposed || preference.matches || cleanup) return;
      const art = document.querySelector<SVGSVGElement>(".signal");
      if (!art) return;
      let onscreen = false;
      const wide = window.matchMedia("(min-width: 850px)").matches;
      const context = gsap.context(() => {
        // Move one composited surface, keeping all contour paths immutable.
        const orbit = gsap.timeline({
          repeat: -1,
          paused: true,
          defaults: { duration: 4.5, ease: "sine.inOut" },
        });
        orbit
          .to(art, { rotation: 3, skewX: 10, scaleY: 0.89, scaleX: 0.95 })
          .to(art, { rotation: -35, skewX: -7, scaleX: 0.88, scaleY: 1 })
          .to(art, { rotation: -22, skewX: 0, scale: 1 });
        syncPlayback.current = () => {
          orbit.paused(pausedRef.current || !onscreen || document.hidden);
        };
        gsap.from(".hero-copy > :not(.headline), .headline h1", {
          y: wide ? 18 : 8,
          opacity: 0.82,
          duration: 0.52,
          stagger: 0.07,
          ease: "power2.out",
          clearProps: "transform,opacity",
        });
      });
      const reveal = context.add("enter", (el: Element) => {
        gsap.from(el, {
          y: wide ? 24 : 10,
          opacity: 0.8,
          duration: 0.64,
          ease: "power3.out",
          clearProps: "transform,opacity",
        });
      });
      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.target === art) {
              onscreen = entry.isIntersecting;
              syncPlayback.current();
            } else if (entry.isIntersecting) {
              observer.unobserve(entry.target);
              reveal(entry.target);
            }
          }
        },
        { threshold: 0.1 },
      );
      observer.observe(art);
      document
        .querySelectorAll("[data-enter]")
        .forEach((el) => observer.observe(el));
      const onVisibility = () => syncPlayback.current();
      document.addEventListener("visibilitychange", onVisibility);
      setReady(true);
      cleanup = () => {
        observer.disconnect();
        document.removeEventListener("visibilitychange", onVisibility);
        context.revert();
        syncPlayback.current = () => {};
      };
    }
    void setup();
    preference.addEventListener("change", setup);
    return () => {
      disposed = true;
      preference.removeEventListener("change", setup);
      cleanup?.();
    };
  }, []);
  if (!ready) return null;
  const label = paused ? "Play artwork" : "Pause artwork";
  return (
    <button
      className="motion-toggle"
      type="button"
      aria-label={label}
      title={label}
      onClick={() => {
        pausedRef.current = !paused;
        setPaused(!paused);
        syncPlayback.current();
      }}
    >
      <svg aria-hidden="true" viewBox="0 0 16 16" width="14" height="14">
        <path
          d={paused ? "M4 2l10 6-10 6z" : "M3 2h3v12H3zM10 2h3v12h-3z"}
          fill="currentColor"
        />
      </svg>
    </button>
  );
}
