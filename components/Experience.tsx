"use client";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { cases, expertise, profile } from "@/lib/data";

/*
  Motion system: smooth scrolling, hero entrance, scroll reveals,
  parallax, progress bar, active nav link and animated counters.
  Everything is disabled or made instant for reduced motion.
*/
export function MotionSystem() {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    gsap.registerPlugin(ScrollTrigger);
    let lenis: Lenis | undefined;
    let raf = 0;
    const ticker = (time: number) => lenis?.raf(time * 1000);

    if (!reduced) {
      lenis = new Lenis({ lerp: 0.09, smoothWheel: true });
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(ticker);
      gsap.ticker.lagSmoothing(0);
      // Anchor links glide through Lenis instead of jumping.
      document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((a) => {
        a.addEventListener("click", (event) => {
          const id = a.getAttribute("href");
          if (!id || id === "#") return;
          const target = document.querySelector(id);
          if (!target) return;
          event.preventDefault();
          lenis?.scrollTo(target as HTMLElement, { offset: id === "#top" ? 0 : -72, duration: 1.15 });
          history.replaceState(null, "", id);
        });
      });
    }

    const header = document.querySelector<HTMLElement>("header[data-nav]");
    const onScroll = () => {
      if (header) header.dataset.scrolled = window.scrollY > 24 ? "true" : "false";
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const ctx = gsap.context(() => {
      if (reduced) {
        gsap.set("[data-reveal], [data-hero-item]", { opacity: 1, y: 0 });
        gsap.utils.toArray<HTMLElement>("[data-count]").forEach((el) => {
          el.textContent = el.dataset.count || "0";
        });
        return;
      }

      // Hero entrance: a short staggered rise, done in under a second.
      gsap.fromTo(
        "[data-hero-item]",
        { y: 28, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.85, stagger: 0.09, ease: "power3.out", delay: 0.05 }
      );
      gsap.fromTo(
        "[data-hero-visual]",
        { y: 36, opacity: 0, scale: 0.97 },
        { y: 0, opacity: 1, scale: 1, duration: 1.05, ease: "power3.out", delay: 0.25 }
      );

      // Reading progress bar under the nav.
      gsap.to(".scroll-progress", {
        scaleX: 1,
        ease: "none",
        scrollTrigger: { start: 0, end: "max", scrub: 0.3 },
      });

      // Section content rises in as it enters the viewport.
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        gsap.fromTo(
          el,
          { y: 26, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 88%", once: true },
          }
        );
      });

      // The short rule under each section label grows in.
      gsap.utils.toArray<HTMLElement>(".section-rule").forEach((el) => {
        gsap.fromTo(
          el,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 0.9,
            ease: "power3.inOut",
            scrollTrigger: { trigger: el, start: "top 90%", once: true },
          }
        );
      });

      // Gentle parallax on marked layers.
      gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
        const amount = Number(el.dataset.parallax || 40);
        gsap.fromTo(
          el,
          { y: -amount / 2 },
          {
            y: amount / 2,
            ease: "none",
            scrollTrigger: {
              trigger: el.closest("section") || el,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.6,
            },
          }
        );
      });

      // Career line fills as you read down the timeline.
      gsap.to(".timeline-fill", {
        scaleY: 1,
        ease: "none",
        scrollTrigger: {
          trigger: "[data-timeline]",
          start: "top 75%",
          end: "bottom 55%",
          scrub: 0.4,
        },
      });

      // Animated counters.
      gsap.utils.toArray<HTMLElement>("[data-count]").forEach((el) => {
        const target = Number(el.dataset.count || 0);
        const obj = { v: 0 };
        gsap.to(obj, {
          v: target,
          duration: 1.7,
          ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 92%", once: true },
          onUpdate: () => {
            el.textContent = String(Math.round(obj.v));
          },
        });
      });

      // Highlight the nav link for the section in view.
      ["work", "expertise", "timeline", "about"].forEach((id) => {
        const section = document.getElementById(id);
        const link = document.querySelector(`[data-nav-link="${id}"]`);
        if (!section || !link) return;
        ScrollTrigger.create({
          trigger: section,
          start: "top 45%",
          end: "bottom 45%",
          onToggle: (self) => {
            if (self.isActive) {
              document
                .querySelectorAll("[data-nav-link]")
                .forEach((l) => l.setAttribute("data-active", "false"));
              link.setAttribute("data-active", "true");
            }
          },
        });
      });
    });

    return () => {
      ctx.revert();
      cancelAnimationFrame(raf);
      gsap.ticker.remove(ticker);
      window.removeEventListener("scroll", onScroll);
      lenis?.destroy();
    };
  }, []);
  return null;
}

export function CaseStudies() {
  const [open, setOpen] = useState(0);
  return (
    <div className="overflow-hidden rounded-2xl border border-[var(--line)] bg-[#fdfdfc]">
      {cases.map((c, i) => {
        const isOpen = open === i;
        return (
          <article
            key={c.id}
            data-reveal
            className={`case-row border-b border-[var(--line)] last:border-b-0 ${isOpen ? "case-open bg-white" : ""}`}
          >
            <button
              onClick={() => setOpen(isOpen ? -1 : i)}
              aria-expanded={isOpen}
              className="grid w-full grid-cols-[1fr_auto] items-center gap-4 px-5 py-6 text-left sm:px-8 sm:py-7"
            >
              <span>
                <span className="case-title block text-xl font-semibold tracking-tight sm:text-2xl">
                  {c.title}
                </span>
                <span className="mt-1 block text-sm text-[var(--muted)]">
                  {c.org}, {c.period}. {c.tag}
                </span>
              </span>
              <span className="flex items-center gap-3">
                <span className="case-metric hidden rounded-full bg-[#f0f1ee] px-3.5 py-1.5 text-sm font-semibold text-[var(--accent)] sm:block">
                  {c.metric}
                </span>
                <span
                  aria-hidden
                  className={`flex h-9 w-9 items-center justify-center rounded-full border border-[var(--line)] bg-white text-lg leading-none text-[var(--accent)] transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] ${isOpen ? "rotate-45" : ""}`}
                >
                  +
                </span>
              </span>
            </button>
            <div
              className={`grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(.22,1,.36,1)] ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
            >
              <div className="overflow-hidden">
                <div className="grid gap-8 px-5 pb-8 sm:px-8 lg:grid-cols-[1.15fr_.85fr]">
                  <div>
                    <p className="text-lg font-medium leading-relaxed">{c.headline}</p>
                    <p className="mt-5 max-w-2xl leading-relaxed text-[var(--muted)]">{c.body}</p>
                    <ul className="mt-7 flex flex-wrap gap-2" aria-label="Technologies">
                      {c.stack.map((s) => (
                        <li
                          key={s}
                          className="stack-chip rounded-md bg-[#f0f1ee] px-2.5 py-1 text-xs font-medium text-[#3f454d]"
                        >
                          {s}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="lift h-fit rounded-xl border border-[var(--line)] bg-white p-6">
                    <p className="text-3xl font-semibold text-[var(--accent)]">{c.metric}</p>
                    <ul className="mt-5 space-y-3 text-sm leading-relaxed text-[var(--muted)]">
                      {c.points.map((p, pointIndex) => (
                        <li
                          key={p}
                          className="case-point flex gap-3"
                          style={{ "--i": pointIndex } as CSSProperties}
                        >
                          <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                          {p}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}

export function ExpertiseTabs() {
  const [active, setActive] = useState(0);
  const tab = expertise[active];
  return (
    <div data-reveal>
      <div role="tablist" aria-label="Expertise areas" className="tab-scroll -mx-4 flex gap-2 overflow-x-auto px-4 sm:-mx-6 sm:px-6 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0">
        {expertise.map((e, i) => (
          <button
            key={e.key}
            role="tab"
            aria-selected={active === i}
            onClick={() => setActive(i)}
            className={`tab-btn inline-flex shrink-0 whitespace-nowrap rounded-full px-5 py-2.5 text-sm font-medium ${
              active === i
                ? "bg-[var(--ink)] text-white shadow-[0_10px_24px_rgba(21,24,29,0.18)]"
                : "border border-[var(--line)] bg-white text-[var(--muted)] hover:border-[rgba(15,118,110,0.45)] hover:text-[var(--ink)]"
            }`}
          >
            {e.label}
          </button>
        ))}
      </div>
      <div key={tab.key} className="tab-panel mt-10 grid gap-8 lg:grid-cols-[.9fr_1.1fr]">
        <p className="max-w-md text-lg leading-relaxed text-[var(--muted)]">{tab.blurb}</p>
        <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {tab.items.map((item, i) => (
            <li
              key={item}
              className="skill-item rounded-lg bg-[#f4f5f2] px-4 py-3 text-sm"
              style={{ "--i": i } as CSSProperties}
            >
              {item}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function CopyEmail() {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  return (
    <button
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(profile.email);
        } catch {
          /* clipboard unavailable */
        }
        setCopied(true);
        if (timer.current) clearTimeout(timer.current);
        timer.current = setTimeout(() => setCopied(false), 2200);
      }}
      className="btn inline-flex max-w-full flex-wrap items-center gap-2 break-all rounded-lg text-left border border-[var(--line)] bg-white px-5 py-3 text-sm font-medium hover:border-[#b9beb9]"
      aria-live="polite"
    >
      {copied ? "Email copied" : profile.email}
      <span className="text-[var(--muted)]">(copy)</span>
    </button>
  );
}


export function MobileNav() {
  const [open, setOpen] = useState(false);
  const links = [["Work", "#work"], ["Skills", "#expertise"], ["Experience", "#timeline"], ["About", "#about"], ["Resume", "/resume"], ["Contact", "#contact"]];
  return (
    <div className="md:hidden">
      <button type="button" aria-expanded={open} aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen(!open)}
        className="btn flex h-11 w-11 items-center justify-center rounded-lg border border-[var(--line)] bg-white text-xl leading-none">
        {open ? "×" : "☰"}
      </button>
      {open ? (
        <nav aria-label="Mobile" className="mobile-menu absolute inset-x-4 top-[calc(100%+8px)] rounded-2xl border border-[var(--line)] bg-white p-2 shadow-[0_24px_50px_rgba(16,24,40,0.16)]">
          {links.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setOpen(false)}
              className="rounded-xl px-4 text-base font-medium text-[var(--ink)] hover:bg-[var(--accent-soft)]">
              {label}
            </a>
          ))}
        </nav>
      ) : null}
    </div>
  );
}
