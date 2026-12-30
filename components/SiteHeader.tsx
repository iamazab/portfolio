"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useActiveSection } from "./motion";
import { ThemeToggle } from "./ThemeToggle";

const links = [
  ["Work", "#work", "work"],
  ["Skills", "#skills", "skills"],
  ["About", "#about", "about"],
  ["Contact", "#contact", "contact"],
] as const;

export function SiteHeader() {
  const active = useActiveSection();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <div aria-hidden className="scroll-progress" />
      <header data-scrolled={scrolled ? "true" : "false"} className="site-header no-print">
        <div className="shell flex h-14 items-center justify-between gap-4">
          <a href="#top" className="flex min-h-11 min-w-0 items-center gap-3">
            <span className="mark">MA</span>
            <span className="min-w-0 leading-tight">
              <span className="block truncate text-[15px] font-medium tracking-[-0.01em]">Mohamed Azab</span>
              <span className="mono hidden text-[var(--ink-3)] sm:block">Software engineer</span>
            </span>
          </a>

          <nav aria-label="Primary" className="hidden items-center md:flex">
            {links.map(([label, href, id]) => (
              <a key={id} href={href} data-active={active === id ? "true" : "false"} className="nav-link">
                {label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Link href="/resume" className="btn btn-solid !min-h-10 !px-4 !text-[14px]">
              Resume
            </Link>
          </div>
        </div>
      </header>
    </>
  );
}
