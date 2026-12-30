import Link from "next/link";
import { profile } from "@/features/profile/model";

export function Arrow() {
  return (
    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 20 20">
      <path
        d="M3 17L17 3M4 3H17V16"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
      />
    </svg>
  );
}

export function Header() {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <header className="shell mast">
        <Link className="identity" href="/#top">
          <svg aria-hidden="true" width="33" height="30" viewBox="0 0 33 30">
            <path
              fill="currentColor"
              d="M0 27L11 3H17L6 27ZM10 27L21 3H27L16 27ZM21 27L27 14L33 27Z"
            />
          </svg>
          {profile.name}
        </Link>
        <nav aria-label="Portfolio">
          <Link href="/#work">Work</Link>
          <Link href="/#skills">Skills</Link>
          <Link href="/#about">About</Link>
          <Link href="/#contact">Contact</Link>
        </nav>
        <Link className="button outline" href="/resume">
          Resume <Arrow />
        </Link>
      </header>
    </>
  );
}

export function Tags({ items }: { items: string[] }) {
  return (
    <ul className="tags">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}
