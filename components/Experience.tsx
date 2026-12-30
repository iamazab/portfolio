"use client";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { cases, expertise, profile } from "@/lib/data";

/*
  Motion: smooth scrolling, hero entrance, scroll reveals, progress,
  active nav and counters. Instant for reduced motion.
*/
export function MotionSystem() {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    gsap.registerPlugin(ScrollTrigger);
    let lenis: Lenis | undefined;
    const ticker = (time: number) => lenis?.raf(time * 1000);

    if (!reduced) {
      lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(ticker);
      gsap.ticker.lagSmoothing(0);
      document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((a) => {
        a.addEventListener("click", (event) => {
          const id = a.getAttribute("href");
          if (!id || id === "#") return;
          const target = document.querySelector(id);
          if (!target) return;
          event.preventDefault();
          lenis?.scrollTo(target as HTMLElement, { offset: id === "#top" ? 0 : -88, duration: 1.1 });
          history.replaceState(null, "", id);
        });
      });
    }

    const header = document.querySelector<HTMLElement>("header[data-nav]");
    const onScroll = () => {
      if (header) header.dataset.scrolled = window.scrollY > 16 ? "true" : "false";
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
      gsap.fromTo("[data-hero-item]", { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.9, stagger: 0.1, ease: "power3.out", delay: 0.05 });
      gsap.fromTo("[data-hero-visual]", { y: 44, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.1, ease: "power3.out", delay: 0.35 });
      gsap.to(".scroll-progress", {
        scaleX: 1, ease: "none",
        scrollTrigger: { start: 0, end: "max", scrub: 0.3 },
      });
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        gsap.fromTo(el, { y: 28, opacity: 0 }, {
          y: 0, opacity: 1, duration: 0.8, ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
        });
      });
      gsap.utils.toArray<HTMLElement>("[data-count]").forEach((el) => {
        const target = Number(el.dataset.count || 0);
        const obj = { v: 0 };
        gsap.to(obj, {
          v: target, duration: 1.6, ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 94%", once: true },
          onUpdate: () => { el.textContent = String(Math.round(obj.v)); },
        });
      });
      ["work", "skills", "experience", "about"].forEach((id) => {
        const section = document.getElementById(id);
        const link = document.querySelector(`[data-nav-link="${id}"]`);
        if (!section || !link) return;
        ScrollTrigger.create({
          trigger: section, start: "top 45%", end: "bottom 45%",
          onToggle: (self) => {
            if (self.isActive) {
              document.querySelectorAll("[data-nav-link]")
                .forEach((l) => l.setAttribute("data-active", "false"));
              link.setAttribute("data-active", "true");
            }
          },
        });
      });
    });

    return () => {
      ctx.revert();
      window.removeEventListener("scroll", onScroll);
      gsap.ticker.remove(ticker);
      lenis?.destroy();
    };
  }, []);
  return null;
}

/* Small diagram per project. Pure shapes, no stock images. */
function ProjectVisual({ index }: { index: number }) {
  const tones = ["#e7f3ef", "#eef0f7", "#f6efe4", "#f3eef7"];
  return (
    <div aria-hidden className="relative h-44 overflow-hidden sm:h-52" style={{ background: tones[index % 4] }}>
      <div className="project-visual absolute inset-0">
        <svg viewBox="0 0 560 220" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
          {index === 0 && (
            <g stroke="#0d7a5f" strokeOpacity="0.35" fill="none">
              <path d="M70 110 H210 M350 110 H490 M280 40 V180" />
              <circle cx="280" cy="110" r="34" fill="#fff" strokeOpacity="0.7" />
              <circle cx="70" cy="110" r="16" fill="#fff" />
              <circle cx="490" cy="110" r="16" fill="#0d7a5f" stroke="none" />
              <circle cx="280" cy="40" r="12" fill="#fff" />
              <circle cx="280" cy="180" r="12" fill="#fff" />
              <path d="M268 110 l9 9 l16 -18" stroke="#0d7a5f" strokeWidth="4" strokeLinecap="round" />
            </g>
          )}
          {index === 1 && (
            <g>
              {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
                <rect key={i} x={70 + i * 48} y={150 - (i % 4) * 26 - 20} width="26" height={(i % 4) * 26 + 40}
                  rx="6" fill={i === 5 ? "#0d7a5f" : "#ffffff"} fillOpacity={i === 5 ? 1 : 0.85} />
              ))}
              <path d="M60 90 C 180 50, 320 110, 500 45" stroke="#0b0d10" strokeOpacity="0.45" fill="none" strokeWidth="2.5" />
            </g>
          )}
          {index === 2 && (
            <g>
              {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((i) => {
                const h = [36, 72, 110, 60, 130, 84, 48, 118, 70, 96, 44, 64][i];
                return <rect key={i} x={92 + i * 34} y={110 - h / 2} width="14" height={h} rx="7"
                  fill={i === 4 ? "#0d7a5f" : "#0b0d10"} fillOpacity={i === 4 ? 1 : 0.28} />;
              })}
            </g>
          )}
          {index === 3 && (
            <g fill="#ffffff">
              <rect x="80" y="45" width="170" height="130" rx="14" />
              <rect x="275" y="45" width="205" height="58" rx="14" />
              <rect x="275" y="117" width="205" height="58" rx="14" fill="#0d7a5f" />
              <circle cx="125" cy="90" r="18" fill="#0d7a5f" fillOpacity="0.25" />
              <rect x="105" y="128" width="120" height="10" rx="5" fill="#0b0d10" fillOpacity="0.18" />
              <rect x="105" y="148" width="84" height="10" rx="5" fill="#0b0d10" fillOpacity="0.12" />
            </g>
          )}
        </svg>
      </div>
    </div>
  );
}

export function CaseStudies() {
  const [open, setOpen] = useState(-1);
  return (
    <div className="grid gap-5 lg:grid-cols-2">
      {cases.map((c, i) => {
        const isOpen = open === i;
        return (
          <article key={c.id} data-reveal className={`card card-hover overflow-hidden ${isOpen ? "case-open" : ""}`}>
            <ProjectVisual index={i} />
            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] font-medium text-[var(--faint)]">
                <span>{c.org}</span>
                <span aria-hidden className="h-1 w-1 rounded-full bg-[#c9cdc9]" />
                <span>{c.period}</span>
                <span className="ml-auto rounded-full bg-[var(--accent-soft)] px-3 py-1 font-semibold text-[var(--accent)]">{c.metric}</span>
              </div>
              <h3 className="mt-4 text-2xl font-semibold tracking-tight">{c.title}</h3>
              <p className="mt-2.5 leading-relaxed text-[var(--muted)]">{c.headline}</p>
              <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies">
                {c.stack.map((s) => <li key={s} className="chip">{s}</li>)}
              </ul>
              <button onClick={() => setOpen(isOpen ? -1 : i)} aria-expanded={isOpen}
                className="mt-6 inline-flex min-h-11 items-center gap-2 text-[15px] font-medium text-[var(--accent)]">
                {isOpen ? "Show less" : "Read the case study"}
                <span aria-hidden className={`transition-transform duration-300 ${isOpen ? "rotate-45" : ""}`}>+</span>
              </button>
              <div className={`grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(.22,1,.36,1)] ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                <div className="overflow-hidden">
                  <p className="mt-2 leading-relaxed text-[var(--muted)]">{c.body}</p>
                  <ul className="mt-6 space-y-3 border-t border-[var(--line)] pt-6 text-[15px] leading-relaxed text-[var(--muted)]">
                    {c.points.map((p, pointIndex) => (
                      <li key={p} className="case-point flex gap-3" style={{ "--i": pointIndex } as CSSProperties}>
                        <span aria-hidden className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}

export function ExpertiseGrid() {
  return (
    <div className="grid gap-5 md:grid-cols-2">
      {expertise.map((e, i) => (
        <article key={e.key} data-reveal
          className={`card card-hover p-6 sm:p-8 ${i === 0 ? "md:col-span-2" : ""}`}>
          <h3 className="text-xl font-semibold tracking-tight">{e.label}</h3>
          <p className="mt-2 max-w-xl leading-relaxed text-[var(--muted)]">{e.blurb}</p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {e.items.map((item) => <li key={item} className="chip">{item}</li>)}
          </ul>
        </article>
      ))}
    </div>
  );
}

export function CopyEmail({ dark = false }: { dark?: boolean }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  return (
    <button
      onClick={async () => {
        try { await navigator.clipboard.writeText(profile.email); } catch { /* unavailable */ }
        setCopied(true);
        if (timer.current) clearTimeout(timer.current);
        timer.current = setTimeout(() => setCopied(false), 2200);
      }}
      className={`btn px-6 ${dark
        ? "border border-white/25 bg-white/5 text-white hover:bg-white/10"
        : "btn-light"}`}
      aria-live="polite"
    >
      {copied ? "Email copied" : profile.email}
      <span className={dark ? "text-white/50" : "text-[var(--faint)]"}>{copied ? "" : "copy"}</span>
    </button>
  );
}

export function MobileNav() {
  const [open, setOpen] = useState(false);
  const links = [["Work", "#work"], ["Skills", "#skills"], ["Experience", "#experience"], ["About", "#about"], ["Resume", "/resume"], ["Contact", "#contact"]];
  return (
    <div className="md:hidden">
      <button type="button" aria-expanded={open} aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen(!open)}
        className="flex h-11 w-11 items-center justify-center rounded-full text-lg leading-none hover:bg-[#f0f1ee]">
        {open ? "×" : "☰"}
      </button>
      {open ? (
        <nav aria-label="Mobile" className="mobile-menu absolute inset-x-0 top-[calc(100%+10px)] rounded-3xl border border-[var(--line)] bg-white p-2 shadow-[0_30px_60px_rgba(11,13,16,.16)]">
          {links.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setOpen(false)}
              className="rounded-2xl px-5 text-base font-medium hover:bg-[#f4f6f3]">
              {label}
            </a>
          ))}
        </nav>
      ) : null}
    </div>
  );
}
