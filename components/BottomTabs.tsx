"use client";

import { useEffect, useRef, useState } from "react";
import { useSectionState } from "./hooks";
import { AboutIcon, ContactIcon, HomeIcon, SkillsIcon, WorkIcon } from "./icons";

const tabs = [
  ["Home", "#top", "top", HomeIcon],
  ["Work", "#work", "work", WorkIcon],
  ["Skills", "#skills", "skills", SkillsIcon],
  ["About", "#about", "about", AboutIcon],
  ["Contact", "#contact", "contact", ContactIcon],
] as const;

export function BottomTabs() {
  const { active, atBottom } = useSectionState();
  const [hidden, setHidden] = useState(false);
  const last = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      if (y > last.current + 8 && y > 480) setHidden(true);
      else if (y < last.current - 8) setHidden(false);
      last.current = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav aria-label="Sections" className="tab-bar no-print md:hidden" data-hidden={hidden && !atBottom ? "true" : "false"}>
      <div className="flex">
        {tabs.map(([label, href, id, Icon]) => (
          <a key={id} href={href} className="tab-item" data-active={active === id ? "true" : "false"}>
            <Icon />
            <span>{label}</span>
          </a>
        ))}
      </div>
    </nav>
  );
}
