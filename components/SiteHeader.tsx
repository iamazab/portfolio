"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useSectionState } from "./hooks";
import { ArrowUpRight } from "./icons";

const links = [
  ["Work", "#work", "work"],
  ["Skills", "#skills", "skills"],
  ["About", "#about", "about"],
  ["Contact", "#contact", "contact"],
] as const;

export function SiteHeader() {
  const { active, scrolled, atBottom } = useSectionState();
  const [hidden, setHidden] = useState(false);
  const last = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const down = y > last.current + 6;
      const up = y < last.current - 6;
      if (down && y > 420) setHidden(true);
      else if (up) setHidden(false);
      last.current = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <div aria-hidden className="progress" />
      <header
        className="site-header no-print"
        data-scrolled={scrolled ? "true" : "false"}
        data-hidden={hidden && !atBottom ? "true" : "false"}
      >
        <div className="shell flex h-16 items-center justify-between gap-4">
          <a href="#top" className="flex min-h-11 items-center gap-3" aria-label="Mohamed Azab, back to top">
            <span className="mark">MA</span>
            <span className="mono hidden text-[var(--ink-2)] sm:block">Mohamed Azab</span>
          </a>

          <nav aria-label="Primary" className="hidden items-center md:flex">
            {links.map(([label, href, id]) => (
              <a key={id} href={href} className="nav-link" data-active={active === id ? "true" : "false"}>
                {label}
              </a>
            ))}
          </nav>

          <Link href="/resume" className="btn btn-ghost !min-h-10 !px-4 !text-[14px]" data-magnetic>
            Resume
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </header>
    </>
  );
}
