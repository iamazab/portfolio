import Link from "next/link";
import { profile } from "@/features/profile/model";
import { Arrow } from "@/components/ui/Actions";
import { Copy } from "./Copy";
export function Contact() {
  return (
    <footer id="contact" className="shell block">
      <p className="kicker">Contact</p>
      <h2>Work with me</h2>
      <p>
        Tell me about your project or remote role. I usually reply within a day.
      </p>
      <a className="email" href={"mailto:" + profile.email}>
        {profile.email} <Arrow />
      </a>
      <div className="links">
        <Copy email={profile.email} />
        <a href={profile.linkedin}>
          LinkedIn <Arrow />
        </a>
        <a href={profile.github}>
          GitHub <Arrow />
        </a>
        <Link href="/resume">
          Resume <Arrow />
        </Link>
        <a href="#top">Back to top ↑</a>
      </div>
    </footer>
  );
}
