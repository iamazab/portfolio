import { Motion } from "../ui/Motion";
import Image from "next/image";
import { Signal } from "../ui/Signal";
import { Arrow } from "@/components/ui/Actions";
export function Hero() {
  return (
    <section className="hero shell">
      <div className="hero-copy">
        <p className="kicker">
          <Image
            width={46}
            height={46}
            unoptimized
            priority
            src="/max-profile.webp"
            alt=""
          />
          Senior software engineer
        </p>
        <div className="headline">
          <h1>
            AI agents<span>.</span>
            <br />
            Full-stack
            <br />
            <span>products.</span>
          </h1>
          <div className="art">
            <Signal />
            <Motion />
          </div>
        </div>
        <p className="intro">
          I’m Max, a software engineer in Cairo. I’ve spent 4+ years building
          tools for recruiters, marketers and creators.
        </p>
        <div className="actions">
          <a className="button" href="#work">
            See my work ↓
          </a>
          <a className="button outline" href="#contact">
            Get in touch <Arrow />
          </a>
        </div>
      </div>
    </section>
  );
}
