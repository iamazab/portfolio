"use client";

import { useRef, useState } from "react";
import { cases, expertise, principles, profile, sections, stats, timeline } from "@/lib/data";

const TABS = [
  { id: "work", band: "var(--copper)", ink: "var(--ink)" },
  { id: "skills", band: "var(--butter)", ink: "var(--ink)" },
  { id: "about", band: "var(--sky)", ink: "var(--ink)" },
  { id: "contact", band: "var(--navy)", ink: "var(--cream)" },
] as const;

type TabId = (typeof TABS)[number]["id"];

const meta = (id: TabId) => sections.find((s) => s.id === id)!;

export function MobileApp() {
  const [tab, setTab] = useState<TabId>("work");
  const refs = useRef<Record<TabId, HTMLElement | null>>({
    work: null,
    skills: null,
    about: null,
    contact: null,
  });

  const go = (id: TabId) => {
    if (id === tab) refs.current[id]?.scrollTo({ top: 0, behavior: "smooth" });
    setTab(id);
  };

  return (
    <div className="app">
      <header className="app-bar">
        <div>
          <span className="app-name">{profile.name}</span>
          <span className="app-sub">Senior software engineer</span>
        </div>
        <a className="app-btn" href="/resume" target="_blank" rel="noreferrer">
          Resume
        </a>
      </header>

      <div className="screens">
        {TABS.map((t) => {
          const s = meta(t.id);
          const active = tab === t.id;
          return (
            <section
              key={t.id}
              className="screen"
              ref={(el) => {
                refs.current[t.id] = el;
              }}
              aria-hidden={!active}
              style={
                {
                  "--band": t.band,
                  "--band-ink": t.ink,
                  display: active ? "block" : "none",
                } as React.CSSProperties
              }
            >
              <header className="screen-head">
                <span className="screen-title">
                  {s.num} {s.label}
                </span>
                <span className="screen-note">{s.note}</span>
              </header>

              <div className="screen-body">
                {t.id === "work" && (
                  <>
                    <div className="m-hero">
                      <h1>I build AI products that work in the real world.</h1>
                      <p>
                        Senior software engineer in Cairo. For four years I have built products for hiring
                        teams, marketing teams and online businesses.
                      </p>
                      <div className="m-actions">
                        <a href={`mailto:${profile.email}`}>Email me</a>
                        <a href={profile.linkedin} target="_blank" rel="noreferrer">
                          LinkedIn
                        </a>
                      </div>
                    </div>

                    <div className="m-stats">
                      {stats.map((st) => (
                        <div className="m-stat" key={st.label}>
                          <b>
                            {st.value}
                            {st.suffix}
                          </b>
                          <span>{st.label}</span>
                        </div>
                      ))}
                    </div>

                    <div className="m-section-label">
                      <span>Projects</span>
                      <i />
                    </div>

                    {cases.map((c) => (
                      <article className="m-card" key={c.id}>
                        <span className="m-meta">
                          {c.id} / {c.org} / {c.period}
                        </span>
                        <h3 style={{ marginTop: 6 }}>{c.title}</h3>
                        <p>{c.headline}</p>
                        <div className="m-result">{c.metric}</div>
                        <div className="m-chips">
                          {c.stack.slice(0, 4).map((x) => (
                            <span key={x}>{x}</span>
                          ))}
                        </div>
                      </article>
                    ))}
                  </>
                )}

                {t.id === "skills" && (
                  <>
                    <p style={{ fontSize: 15.5, lineHeight: 1.6 }}>
                      Four areas I work in most weeks, and the tools inside each one.
                    </p>
                    <div style={{ height: 14 }} />
                    {expertise.map((g) => (
                      <article className="m-card" key={g.key}>
                        <h3>{g.label}</h3>
                        <p>{g.blurb}</p>
                        <div className="m-chips">
                          {g.items.map((i) => (
                            <span key={i}>{i}</span>
                          ))}
                        </div>
                      </article>
                    ))}
                  </>
                )}

                {t.id === "about" && (
                  <>
                    <article className="m-card">
                      <div className="m-portrait">
                        <img src="/max-azab-avatar.jpg" alt="Mohamed Azab" width={240} height={240} />
                        <h3>Most people call me Max.</h3>
                      </div>
                      <p>
                        I am a senior software engineer at Hivemind AI, where I work on an AI hiring platform
                        and the tools its agents use. Before that, close to two years on marketing data at
                        RocketDevs, and before that I built booking, payments and dashboards for a creator
                        platform.
                      </p>
                      <p>
                        Most of my work sits between an AI model and the systems a company already runs on. I
                        care about the boring parts that make it usable: clear limits, checked outputs, and a
                        person approving anything that changes real data.
                      </p>
                    </article>

                    <dl className="m-facts">
                      <div className="m-fact">
                        <dt>Based in</dt>
                        <dd>Cairo, Egypt</dd>
                      </div>
                      <div className="m-fact">
                        <dt>Working</dt>
                        <dd>Remote, worldwide</dd>
                      </div>
                      <div className="m-fact">
                        <dt>Education</dt>
                        <dd>B.Sc. Computer Science, Menofia University</dd>
                      </div>
                      <div className="m-fact">
                        <dt>Languages</dt>
                        <dd>Arabic (native), English (professional), French and Spanish (elementary)</dd>
                      </div>
                    </dl>

                    <div className="m-section-label">
                      <span>Experience</span>
                      <i />
                    </div>
                    <div className="m-rows">
                      {timeline.map((r) => (
                        <div className="m-row" key={r.period + r.org}>
                          <b>
                            {r.role}, {r.org}
                          </b>
                          <span>{r.period}</span>
                        </div>
                      ))}
                    </div>

                    <div className="m-section-label">
                      <span>How I work</span>
                      <i />
                    </div>
                    {principles.map((p) => (
                      <article className="m-card" key={p.title}>
                        <h3>{p.title}</h3>
                        <p>{p.text}</p>
                      </article>
                    ))}
                  </>
                )}

                {t.id === "contact" && (
                  <>
                    <article className="m-card">
                      <span className="m-meta">Email</span>
                      <a
                        href={`mailto:${profile.email}`}
                        style={{ display: "block", marginTop: 6, fontSize: 20, fontWeight: 700, letterSpacing: "-0.02em", overflowWrap: "anywhere" }}
                      >
                        {profile.email}
                      </a>
                      <p>The fastest way to reach me. I answer within a day.</p>
                      <div className="m-actions">
                        <a href={`mailto:${profile.email}`}>Send an email</a>
                      </div>
                    </article>

                    <div className="m-section-label">
                      <span>Elsewhere</span>
                      <i />
                    </div>
                    <div className="m-rows">
                      <a className="m-row" href={profile.linkedin} target="_blank" rel="noreferrer">
                        <b>LinkedIn</b>
                        <span>Work history and posts</span>
                      </a>
                      <a className="m-row" href={profile.github} target="_blank" rel="noreferrer">
                        <b>GitHub</b>
                        <span>Code and side projects</span>
                      </a>
                      <a className="m-row" href="/resume" target="_blank" rel="noreferrer">
                        <b>Resume</b>
                        <span>One page, PDF</span>
                      </a>
                    </div>
                  </>
                )}
              </div>
            </section>
          );
        })}
      </div>

      <nav className="tabbar" aria-label="Sections">
        {TABS.map((t) => {
          const s = meta(t.id);
          const active = tab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              className="tab"
              aria-selected={active}
              style={{ "--tab": t.band, "--tab-ink": t.ink } as React.CSSProperties}
              onClick={() => go(t.id)}
            >
              <span className="tab-num">{s.num}</span>
              <span className="tab-label">{s.label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
