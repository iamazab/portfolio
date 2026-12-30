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
          lenis?.scrollTo(target as HTMLElement, { offset: id === "#top" ? 0 : -76, duration: 1.1 });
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
      gsap.to("[data-hero-visual]", { y: -6, duration: 3.2, ease: "sine.inOut", repeat: -1, yoyo: true, delay: 1.6 });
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
      ["top", "work", "skills", "about", "contact"].forEach((id) => {
        const section = document.getElementById(id);
        if (!section) return;
        ScrollTrigger.create({
          trigger: section, start: "top 45%", end: "bottom 45%",
          onToggle: (self) => {
            if (self.isActive) {
              document.querySelectorAll("[data-nav-link], [data-tab-link]")
                .forEach((l) => l.setAttribute("data-active",
                  l.getAttribute("data-nav-link") === id || l.getAttribute("data-tab-link") === id ? "true" : "false"));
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
  const tones = ["#0e2a20", "#10231d", "#0c2620", "#122a22"];
  return (
    <div aria-hidden className="relative h-44 overflow-hidden sm:h-52" style={{ background: tones[index % 4] }}>
      <div className="project-visual absolute inset-0">
        <svg viewBox="0 0 560 220" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
          {index === 0 && (
            <g stroke="#34d399" strokeOpacity="0.35" fill="none">
              <path d="M70 110 H210 M350 110 H490 M280 40 V180" />
              <circle cx="280" cy="110" r="34" fill="#1c2622" strokeOpacity="0.7" />
              <circle cx="70" cy="110" r="16" fill="#1c2622" />
              <circle cx="490" cy="110" r="16" fill="#34d399" stroke="none" />
              <circle cx="280" cy="40" r="12" fill="#1c2622" />
              <circle cx="280" cy="180" r="12" fill="#1c2622" />
              <path d="M268 110 l9 9 l16 -18" stroke="#34d399" strokeWidth="4" strokeLinecap="round" />
            </g>
          )}
          {index === 1 && (
            <g>
              {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
                <rect key={i} x={70 + i * 48} y={150 - (i % 4) * 26 - 20} width="26" height={(i % 4) * 26 + 40}
                  rx="6" fill={i === 5 ? "#34d399" : "#ffffff"} fillOpacity={i === 5 ? 1 : 0.85} />
              ))}
              <path d="M60 90 C 180 50, 320 110, 500 45" stroke="#f2f5f3" strokeOpacity="0.45" fill="none" strokeWidth="2.5" />
            </g>
          )}
          {index === 2 && (
            <g>
              {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((i) => {
                const h = [36, 72, 110, 60, 130, 84, 48, 118, 70, 96, 44, 64][i];
                return <rect key={i} x={92 + i * 34} y={110 - h / 2} width="14" height={h} rx="7"
                  fill={i === 4 ? "#34d399" : "#f2f5f3"} fillOpacity={i === 4 ? 1 : 0.28} />;
              })}
            </g>
          )}
          {index === 3 && (
            <g fill="#1c2622">
              <rect x="80" y="45" width="170" height="130" rx="14" />
              <rect x="275" y="45" width="205" height="58" rx="14" />
              <rect x="275" y="117" width="205" height="58" rx="14" fill="#34d399" />
              <circle cx="125" cy="90" r="18" fill="#34d399" fillOpacity="0.25" />
              <rect x="105" y="128" width="120" height="10" rx="5" fill="#f2f5f3" fillOpacity="0.18" />
              <rect x="105" y="148" width="84" height="10" rx="5" fill="#f2f5f3" fillOpacity="0.12" />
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
                <span aria-hidden className="h-1 w-1 rounded-full bg-white/25" />
                <span>{c.period}</span>
                <span className="ml-auto rounded-full bg-[var(--accent-soft)] px-3 py-1 font-semibold text-[var(--accent)]">{c.metric}</span>
              </div>
              <h3 className="mt-4 text-2xl font-semibold tracking-tight">{c.title}</h3>
              <p className="mt-2.5 leading-relaxed text-[var(--muted)]">{c.headline}</p>
              <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies">
                {c.stack.map((s) => <li key={s} className="chip">{s}</li>)}
              </ul>
              <button onClick={() => setOpen(isOpen ? -1 : i)} aria-expanded={isOpen}
                className="mt-6 flex min-h-12 w-full items-center justify-between gap-2 rounded-2xl border border-[var(--line)] bg-white/[.03] px-5 text-[15px] font-semibold text-[var(--accent)] transition-colors hover:border-[rgba(52,211,153,.4)] sm:w-auto sm:justify-start sm:gap-3">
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
      className="btn btn-light copy-email !px-5 text-[14.5px] sm:text-[15.5px]"
      aria-live="polite"
    >
      {copied ? "Email copied" : profile.email}
      <span className={dark ? "text-white/50" : "text-[var(--faint)]"}>{copied ? "" : "copy"}</span>
    </button>
  );
}

const tabIcons: Record<string, React.ReactNode> = {
  top: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/></svg>,
  work: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>,
  skills: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="m8 6-6 6 6 6M16 6l6 6-6 6"/></svg>,
  about: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-6.5 8-6.5s8 2.5 8 6.5"/></svg>,
  contact: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>,
};

export function BottomTabs() {
  const tabs = [["Home", "#top", "top"], ["Work", "#work", "work"], ["Skills", "#skills", "skills"], ["About", "#about", "about"], ["Contact", "#contact", "contact"]] as const;
  return (
    <nav aria-label="Sections" className="tab-bar no-print fixed inset-x-3 bottom-3 z-50 rounded-[26px] border border-white/10 p-1.5 shadow-[0_20px_50px_rgba(0,0,0,.55)] md:hidden">
      <div className="flex">
        {tabs.map(([label, href, id]) => (
          <a key={id} href={href} data-tab-link={id} data-active={id === "top" ? "true" : "false"} className="tab-item">
            {tabIcons[id]}
            <span>{label}</span>
          </a>
        ))}
      </div>
    </nav>
  );
}
