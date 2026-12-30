import { cases, expertise, principles, profile, sections, stats, timeline } from "@/lib/data";
import { plates, type PlateId } from "@/components/Plates";
import { BandEdge } from "@/components/BandEdge";
import { Starburst } from "@/components/Stickers";
import { MobileApp } from "@/components/MobileApp";

const BAND = {
  work: { cls: "band--copper", color: "var(--copper)", edge: 0 },
  skills: { cls: "band--butter", color: "var(--butter)", edge: 1 },
  about: { cls: "band--sky", color: "var(--sky)", edge: 2 },
  contact: { cls: "band--navy", color: "var(--navy)", edge: 3 },
} as const;

function BandHead({ id }: { id: keyof typeof BAND }) {
  const s = sections.find((x) => x.id === id)!;
  return (
    <div className="band-head">
      <div className="band-title">
        <span className="band-num">{s.num}</span>
        <h2 className="band-label">{s.label}</h2>
      </div>
      <p className="band-note">{s.note}</p>
    </div>
  );
}

function Fig({ id }: { id: PlateId }) {
  const Plate = plates[id];
  return (
    <div className="card-fig">
      <Plate />
    </div>
  );
}

export default function Home() {
  return (
    <>
      <div className="desk">
        <header className="bar">
          <div className="bar-in">
            <div className="bar-id">
              <span className="bar-name">{profile.name}</span>
              <span className="bar-sub mono">Senior software engineer / AI products</span>
            </div>
            <div className="bar-right">
              <span className="stampbox mono">
                <b>Portfolio index</b>
                2026 / Cairo
              </span>
              <a className="btn btn--solid" href="/resume" target="_blank" rel="noreferrer">
                Resume
              </a>
            </div>
          </div>
        </header>

        <main className="bands">
          <section className={`band ${BAND.work.cls}`} id="work">
            <BandEdge variant={BAND.work.edge} color={BAND.work.color} />
            <div className="wrap">
              <Starburst className="sticker sticker--ink" size={96} />
              <BandHead id="work" />
              <p className="lede lede--wide">
                I build the part of an AI product that connects the model to the systems a company already
                runs on, and I make sure a person stays in control of what it changes. Most of this runs
                inside company systems, so each project is drawn rather than screenshotted.
              </p>
              <div className="stats">
                {stats.map((s) => (
                  <div className="stat" key={s.label}>
                    <b>
                      {s.value}
                      {s.suffix}
                    </b>
                    <span>{s.label}</span>
                  </div>
                ))}
              </div>
              <div className="cards">
                {cases.map((c) => (
                  <article className="card" key={c.id} id={`case-${c.id}`}>
                    <Fig id={c.plate as PlateId} />
                    <div className="card-body">
                      <p className="card-meta">
                        {c.id} / {c.org} / {c.period}
                      </p>
                      <h3>{c.title}</h3>
                      <p>{c.headline}</p>
                      <div className="card-result">
                        <span className="card-meta">Result</span>
                        <b>{c.metric}</b>
                      </div>
                      <div className="tags">
                        {c.stack.map((t) => (
                          <span key={t}>{t}</span>
                        ))}
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <section className={`band ${BAND.skills.cls}`} id="skills">
            <BandEdge variant={BAND.skills.edge} color={BAND.skills.color} />
            <div className="wrap">
              <BandHead id="skills" />
              <p className="lede lede--wide">
                Four areas I work in most weeks, and the tools inside each one.
              </p>
              <div className="skill-grid" style={{ marginTop: 34 }}>
                {expertise.map((g) => (
                  <section className="skill" key={g.key}>
                    <h3>{g.label}</h3>
                    <p>{g.blurb}</p>
                    <div className="chips">
                      {g.items.map((i) => (
                        <span key={i}>{i}</span>
                      ))}
                    </div>
                  </section>
                ))}
              </div>
            </div>
          </section>

          <section className={`band ${BAND.about.cls}`} id="about">
            <BandEdge variant={BAND.about.edge} color={BAND.about.color} />
            <div className="wrap">
              <BandHead id="about" />
              <div className="about-grid">
                <div className="about-text">
                  <p>
                    Most people call me Max. I am a senior software engineer at Hivemind AI, where I work on
                    an AI hiring platform and the tools its agents use. Before that, close to two years on
                    marketing data at RocketDevs, and before that I built booking, payments and dashboards
                    for a creator platform.
                  </p>
                  <p>
                    Most of my work sits between an AI model and the systems a company already runs on. I
                    care about the boring parts that make it usable: clear limits, checked outputs, and a
                    person approving anything that changes real data.
                  </p>
                </div>
                <div className="about-side">
                  <figure className="portrait">
                    <img src="/max-azab.jpg" alt="Mohamed Azab" width={760} height={760} />
                    <figcaption>Cairo, 2026</figcaption>
                  </figure>
                  <dl className="facts">
                  <div className="fact">
                    <dt>Based in</dt>
                    <dd>Cairo, Egypt</dd>
                  </div>
                  <div className="fact">
                    <dt>Working</dt>
                    <dd>Remote, worldwide</dd>
                  </div>
                  <div className="fact">
                    <dt>Education</dt>
                    <dd>B.Sc. Computer Science, Menofia University</dd>
                  </div>
                  <div className="fact">
                    <dt>Languages</dt>
                    <dd>Arabic (native), English (professional), French and Spanish (elementary)</dd>
                  </div>
                  </dl>
                </div>
              </div>

              <div className="sub-head">
                <h3>Experience</h3>
                <i />
              </div>
              <div className="rows">
                {timeline.map((t) => (
                  <div className="row" key={t.period + t.org}>
                    <span className="row-period">{t.period}</span>
                    <div>
                      <h4>
                        {t.role} <em>at {t.org}</em>
                      </h4>
                      <p>{t.text}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="sub-head">
                <h3>How I work</h3>
                <i />
              </div>
              <div className="principles">
                {principles.map((p) => (
                  <div className="principle" key={p.title}>
                    <b>{p.title}</b>
                    <p>{p.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className={`band ${BAND.contact.cls}`} id="contact">
            <BandEdge variant={BAND.contact.edge} color={BAND.contact.color} />
            <div className="wrap">
              <BandHead id="contact" />
              <div className="contact-grid">
                <div>
                  <p className="contact-line">
                    The fastest way to reach me is email. I answer within a day, and I am open to remote
                    roles and contract work.
                  </p>
                  <a className="contact-email" href={`mailto:${profile.email}`}>
                    {profile.email}
                  </a>
                  <div className="contact-actions">
                    <a className="btn" href={`mailto:${profile.email}`}>
                      Send an email
                    </a>
                    <a className="btn" href="/resume" target="_blank" rel="noreferrer">
                      Resume (PDF)
                    </a>
                  </div>
                </div>
                <div className="links">
                  <a className="link-row" href={profile.linkedin} target="_blank" rel="noreferrer">
                    LinkedIn <span aria-hidden="true">↗</span>
                  </a>
                  <a className="link-row" href={profile.github} target="_blank" rel="noreferrer">
                    GitHub <span aria-hidden="true">↗</span>
                  </a>
                  <a className="link-row" href="/resume" target="_blank" rel="noreferrer">
                    Resume <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </div>
            </div>
          </section>
        </main>

        <footer className="footer">
          <div className="footer-in">
            <span>{profile.name} / Senior software engineer</span>
            <span>Built in Cairo, 2026</span>
          </div>
        </footer>
      </div>

      <div className="app-shell">
        <MobileApp />
      </div>
    </>
  );
}
