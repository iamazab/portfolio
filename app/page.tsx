import type { Metadata } from "next";
import { cases, expertise, profile, stats, timeline } from "@/lib/data";
import { plates, type PlateId } from "@/components/Plates";
import { MobileApp } from "@/components/MobileApp";
import { Reveal } from "@/components/Reveal";
import { CopyEmail } from "@/components/CopyEmail";
import { ArrowUpRight } from "@/components/icons";

export const metadata: Metadata = {
  title: "Mohamed Azab, Senior Software Engineer",
  description:
    "Mohamed Azab builds the layer between AI models and real systems: MCP servers with 140+ typed tools, a voice AI hiring platform used by enterprise clients, and production TypeScript products.",
  alternates: { canonical: "/" },
};

const facts: [string, string][] = [
  ["Based in", "Cairo, Egypt"],
  ["Working", "Remote, worldwide"],
  ["Education", "B.Sc. Computer Science, Menofia University"],
  ["Languages", "Arabic (native), English (professional), French and Spanish (elementary)"],
  ["Certifications", "Udacity React and Web Development, 2022"],
];

function Plate({ id }: { id: PlateId }) {
  const C = plates[id];
  return (
    <div className="plate">
      <C />
    </div>
  );
}

export default function Home() {
  return (
    <>
      <div className="desk">
        <header className="desk-head">
          <div className="shell bar">
            <span className="mark">MA</span>
            <span className="wordmark">Mohamed Azab</span>
            <nav className="desk-nav">
              <a href="#work">Work</a>
              <a href="#skills">Skills</a>
              <a href="#experience">Experience</a>
              <a href="#about">About</a>
              <a href="#contact">Contact</a>
            </nav>
            <a className="btn btn-ghost btn-sm" href="/resume">
              Resume
              <ArrowUpRight width={15} height={15} />
            </a>
          </div>
        </header>

        <main className="shell">
          {/* hero */}
          <section className="hero">
            <div>
              <p className="eyebrow mono">
                <i />
                Available for remote work
              </p>
              <h1 className="display">
                I build AI products that work in the <em>real world.</em>
              </h1>
              <p className="lede">
                Senior software engineer in Cairo. For four years I have built products for hiring teams, marketing teams and online
                businesses.
              </p>
              <div className="hero-actions">
                <a className="btn btn-solid" href="#work">
                  See my work
                </a>
                <a className="btn btn-ghost" href={`mailto:${profile.email}`}>
                  Email me
                </a>
              </div>
            </div>
            <div data-reveal>
              <Plate id="approval" />
              <div className="plate-cap" style={{ borderTop: "0" }}>
                <span className="mono">Fig. 01</span>
                <span className="mono">Approval gate · Hivemind AI</span>
              </div>
            </div>
          </section>

          {/* figures */}
          <section className="figures" aria-label="Numbers">
            {stats.map((s) => (
              <div className="figure" key={s.label}>
                <b>
                  {s.value}
                  <i>{s.suffix}</i>
                </b>
                <p>{s.label}</p>
              </div>
            ))}
          </section>

          {/* work */}
          <section className="section" id="work">
            <div className="section-head">
              <div>
                <h2 className="h2">Four projects, and what each one does.</h2>
                <p className="lede" style={{ marginTop: 14 }}>
                  Most of this runs inside company systems, so the drawings show how each piece fits together rather than screenshots.
                </p>
              </div>
            </div>

            <div className="work-grid">
              {cases.map((c) => (
                <article className="case" key={c.id} data-reveal>
                  <div className="case-plate">
                    <Plate id={c.plate as PlateId} />
                  </div>
                  <div className="case-body">
                    <p className="case-meta mono">
                      <i className="rule" />
                      {c.org} · {c.period}
                    </p>
                    <h3 className="h3">{c.title}</h3>
                    <p className="case-summary">{c.headline}</p>
                    <p className="case-result">
                      <span className="mono">Result</span>
                      {c.metric}
                    </p>
                    <p className="case-stack mono">{c.stack.join(" · ")}</p>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* skills */}
          <section className="section" id="skills">
            <div className="section-head">
              <h2 className="h2">What I work with.</h2>
              <p className="lede">Four areas, and the tools inside each. Everything listed here is in production work, not side projects.</p>
            </div>
            <div className="skills-grid">
              {expertise.map((g) => (
                <article className="skill" key={g.key} data-reveal>
                  <h3 className="h3">{g.label}</h3>
                  <p>{g.blurb}</p>
                  <ul>
                    {g.items.map((i) => (
                      <li key={i}>{i}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </section>

          {/* experience */}
          <section className="section" id="experience">
            <div className="section-head">
              <h2 className="h2">Where I have worked.</h2>
              <p className="lede">Most recent first. Four years across AI products, marketing data and creator tools.</p>
            </div>
            <ol className="rows">
              {timeline.map((t) => (
                <li className="row" key={`${t.org}-${t.period}`} data-reveal>
                  <p className="mono">{t.period}</p>
                  <div>
                    <h3 className="row-role">
                      {t.role} <span>at {t.org}</span>
                    </h3>
                    <p className="row-text">{t.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          {/* about */}
          <section className="section" id="about">
            <div className="section-head">
              <h2 className="h2">About.</h2>
              <p className="lede">The short version, and the details a client usually asks for.</p>
            </div>
            <div className="about-grid">
              <div data-reveal>
                <p className="body">
                  Most people call me Max. I am a senior software engineer at Hivemind AI, where I work on an AI hiring platform and the tools
                  its agents use. Before that, close to two years on marketing data at RocketDevs, and before that I built booking, payments and
                  dashboards for a creator platform.
                </p>
                <p className="body">
                  Most of my work sits between an AI model and the systems a company already runs on. I care about the boring parts that make it
                  usable: clear limits, checked outputs, and a person approving anything that changes real data.
                </p>
                <div className="hero-actions" style={{ marginTop: 26 }}>
                  <a className="btn btn-ghost" href="/resume">
                    View my resume
                    <ArrowUpRight width={15} height={15} />
                  </a>
                  <a className="btn btn-ghost" href={profile.linkedin} target="_blank" rel="noreferrer">
                    LinkedIn
                  </a>
                </div>
              </div>
              <dl className="facts" data-reveal>
                {facts.map(([k, v]) => (
                  <div className="fact" key={k}>
                    <dt className="mono">{k}</dt>
                    <dd>{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </section>

          {/* contact */}
          <section className="contact" id="contact">
            <div className="contact-card" data-reveal>
              <div>
                <h2 className="h2">Let's talk.</h2>
                <p className="lede" style={{ marginTop: 14 }}>
                  The fastest way to reach me is email. I answer within a day, and I am open to remote work and to short projects.
                </p>
                <a className="mail" href={`mailto:${profile.email}`} style={{ display: "inline-block", marginTop: 22 }}>
                  {profile.email}
                </a>
              </div>
              <div className="contact-links">
                <a className="btn btn-solid" href={`mailto:${profile.email}`}>
                  Send an email
                </a>
                <CopyEmail />
                <a className="btn btn-ghost" href={profile.github} target="_blank" rel="noreferrer">
                  GitHub
                  <ArrowUpRight width={15} height={15} />
                </a>
              </div>
            </div>
          </section>

          <footer className="foot">
            <span className="mono">Mohamed Azab · Cairo, Egypt</span>
            <span className="mono">Built with Next.js</span>
          </footer>
        </main>
        <Reveal />
      </div>

      <div className="app-shell">
        <MobileApp />
      </div>
    </>
  );
}
