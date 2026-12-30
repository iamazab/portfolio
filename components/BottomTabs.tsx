"use client";

import { useActiveSection } from "./motion";
import { AboutIcon, ContactIcon, HomeIcon, SkillsIcon, WorkIcon } from "./icons";

const tabs = [
  ["Home", "#top", "top", HomeIcon],
  ["Work", "#work", "work", WorkIcon],
  ["Skills", "#skills", "skills", SkillsIcon],
  ["About", "#about", "about", AboutIcon],
  ["Contact", "#contact", "contact", ContactIcon],
] as const;

export function BottomTabs() {
  const active = useActiveSection();
  return (
    <nav aria-label="Sections" className="tab-bar no-print md:hidden">
      <div className="flex">
        {tabs.map(([label, href, id, Icon]) => (
          <a key={id} href={href} data-active={active === id ? "true" : "false"} className="tab-item">
            <Icon />
            <span>{label}</span>
          </a>
        ))}
      </div>
    </nav>
  );
}
