"use client";

import { useEffect, useState } from "react";

export const SECTIONS = ["top", "work", "skills", "experience", "about", "contact"] as const;

/** Section that owns the reading position, plus whether the page is scrolled past the fold. */
export function useSectionState() {
  const [active, setActive] = useState<string>("top");
  const [scrolled, setScrolled] = useState(false);
  const [atBottom, setAtBottom] = useState(false);

  useEffect(() => {
    let frame = 0;
    const read = () => {
      frame = 0;
      const y = window.scrollY;
      const line = y + window.innerHeight * 0.42;
      let current = "top";
      for (const id of SECTIONS) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= line) current = id;
      }
      const bottom = y + window.innerHeight >= document.documentElement.scrollHeight - 4;
      if (bottom) current = "contact";
      setActive((prev) => (prev === current ? prev : current));
      setScrolled((prev) => {
        const next = y > 16;
        return prev === next ? prev : next;
      });
      setAtBottom((prev) => (prev === bottom ? prev : bottom));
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

  return { active, scrolled, atBottom };
}
