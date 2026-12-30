"use client";

import { useRef, useState } from "react";
import { cases, expertise, principles, profile, stats, timeline } from "@/lib/data";
import { plates, type PlateId } from "./Plates";
import { AboutIcon, ArrowUpRight, ContactIcon, HomeIcon, SkillsIcon, WorkIcon } from "./icons";
import { CopyEmail } from "./CopyEmail";

const TABS = [
  { id: "home", label: "Home", Icon: HomeIcon },
  { id: "work", label: "Work", Icon: WorkIcon },
  { id: "skills", label: "Skills", Icon: SkillsIcon },
  { id: "about", label: "About", Icon: AboutIcon },
  { id: "contact", label: "Contact", Icon: ContactIcon },
] as const;

type TabId = (typeof TABS)[number]["id"];

function Plate({ id }: { id: PlateId }) {
  const C = plates[id];
  return (
    <div className="m-plate">
      <C />
    </div>
  );
}

export function MobileApp() {
  const [tab, setTab] = useState<TabId>("home");
  const refs = useRef<Record<TabId, HTMLElement | null>>({
    home: null,
    work: null,
    skills: null,
    about: null,
    contact: null,
  });

  const go = (id: TabId) => {
    if (id === tab) {
      refs.current[id]?.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    setTab(id);
  };

  const screen = (id: TabId) => ({
    className: "screen",
    "data-active": tab === id ? "true" : "false",
    "aria-hidden": tab === id ? undefined : true,
    ref: (el: HTMLElement | null) => {
      refs.current[id] = el;
    },
  });

  return (
    <div className="app">
      <header className="app-head">
        <div className="bar">
          <span className="mark">MA</span>
          <span className="who">
            Mohamed Azab
            <small>Senior software engineer</small>
          </span>
          <span className="spacer" />
          <a className="resume" href="/resume">
            Resume
          </a>
        </div>
      </header>

      <div className="screens">
        {/* ---------------- home ---------------- */}
        <section {...screen("home")} aria-label="Home">
          <div className="screen-head">
            <h1>Available for remote work</h1>
            <span className="count">Cairo</span>
          </div>
          <div className="screen-body">
            <div className="m-hero">
              <h1>
                I build AI products that work in the <em>real world.</em>
              </h1>
              <p>Senior software engineer in Cairo. For four years I have built products for hiring teams, marketing teams and online businesses.</p>
              <div className="m-actions">
                <button type="button" className="btn btn-solid" onClick={() => go("work")}>
                  See my work
                </button>
                <a className="btn btn-ghost" href={`mailto:${profile.email}`}>
                  Email me
                </a>
              </div>
            </div>

            <div className="m-label">
              <b>In numbers</b>
              <i />
            </div>
            <div className="m-stats">
              {stats.map((s) => (
                <div className="m-stat" key={s.label}>
                  <b>
                    {s.value}
                    <i>{s.suffix}</i>
                  </b>
                  <span>{s.label}</span>
                </div>
              ))}
            </div>

            <div className="m-label">
              <b>Selected work</b>
              <i />
            </div>
            <div className="m-rows">
              {cases.slice(0, 3).map((c) => (
                <button type="button" className="m-row" key={c.id} onClick={() => go("work")}>
                  <span className="k">
                    {c.title}
                    <small>
                      {c.org} · {c.period}
                    </small>
                  </span>
                  <span className="chev">
                    <ArrowUpRight width={16} height={16} />
                  </span>
                </button>
              ))}
            </div>

            <div className="m-label">
              <b>Get in touch</b>
              <i />
            </div>
            <div className="m-rows">
              <a className="m-row" href={`mailto:${profile.email}`}>
                <span className="k">
                  Email
                  <small>{profile.email}</small>
                </span>
                <span className="chev">
                  <ArrowUpRight width={16} height={16} />
                </span>
              </a>
              <a className="m-row" href={profile.linkedin} target="_blank" rel="noreferrer">
                <span className="k">
                  LinkedIn
                  <small>linkedin.com/in/iamazab</small>
                </span>
                <span className="chev">
                  <ArrowUpRight width={16} height={16} />
                </span>
              </a>
            </div>
          </div>
        </section>

        {/* ---------------- work ---------------- */}
        <section {...screen("work")} aria-label="Work">
          <div className="screen-head">
            <h1>Work</h1>
            <span className="count">04 projects</span>
          </div>
          <div className="screen-body">
            <p className="small" style={{ marginBottom: 14 }}>
              Four projects, and what each one does. Most of this runs inside company systems, so the drawings show how the work fits together.
            </p>
            {cases.map((c) => (
              <article className="m-card" key={c.id}>
                <Plate id={c.plate as PlateId} />
                <div className="m-body">
                  <p className="m-meta mono">
                    <i className="rule" />
                    {c.org} · {c.period}
                  </p>
                  <h3>{c.title}</h3>
                  <p className="sum">{c.headline}</p>
                  <p className="res">
                    Result <b>{c.metric}</b>
                  </p>
                  <p className="stack mono">{c.stack.join(" · ")}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ---------------- skills ---------------- */}
        <section {...screen("skills")} aria-label="Skills">
          <div className="screen-head">
            <h1>Skills</h1>
            <span className="count">04 areas</span>
          </div>
          <div className="screen-body">
            {expertise.map((g) => (
              <article className="m-card" key={g.key} style={{ marginBottom: 12 }}>
                <div className="m-body">
                  <h3>{g.label}</h3>
                  <p className="sum">{g.blurb}</p>
                  <div className="m-chips">
                    {g.items.map((i) => (
                      <span key={i}>{i}</span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ---------------- about ---------------- */}
        <section {...screen("about")} aria-label="About">
          <div className="screen-head">
            <h1>About</h1>
            <span className="count">Cairo, Egypt</span>
          </div>
          <div className="screen-body">
            <p className="body">
              Most people call me Max. I am a senior software engineer at Hivemind AI, where I work on an AI hiring platform and the tools its agents use.
              Before that, close to two years on marketing data at RocketDevs, and before that I built booking, payments and dashboards for a creator
              platform.
            </p>
            <p className="body" style={{ marginTop: 14 }}>
              Most of my work sits between an AI model and the systems a company already runs on. I care about the boring parts that make it usable: clear
              limits, checked outputs, and a person approving anything that changes real data.
            </p>

            <div className="m-label">
              <b>Details</b>
              <i />
            </div>
            <div className="m-facts">
              {[
                ["Based in", "Cairo, Egypt"],
                ["Working", "Remote, worldwide"],
                ["Education", "B.Sc. Computer Science, Menofia University"],
                ["Languages", "Arabic (native), English (professional), French and Spanish (elementary)"],
                ["Certifications", "Udacity React and Web Development, 2022"],
              ].map(([k, v]) => (
                <div className="m-fact" key={k}>
                  <span className="k">{k}</span>
                  <span className="v">{v}</span>
                </div>
              ))}
            </div>

            <div className="m-label">
              <b>How I work</b>
              <i />
            </div>
            {principles.slice(0, 2).map((p) => (
              <article className="m-card" key={p.title} style={{ marginBottom: 12 }}>
                <div className="m-body">
                  <h3>{p.title}</h3>
                  <p className="sum">{p.text}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ---------------- contact ---------------- */}
        <section {...screen("contact")} aria-label="Contact">
          <div className="screen-head">
            <h1>Contact</h1>
            <span className="count">Open to work</span>
          </div>
          <div className="screen-body">
            <p className="body">The fastest way to reach me is email. I answer within a day.</p>
            <a className="mail" href={`mailto:${profile.email}`} style={{ display: "block", marginTop: 18 }}>
              {profile.email}
            </a>
            <div className="m-actions" style={{ marginTop: 18 }}>
              <a className="btn btn-solid" href={`mailto:${profile.email}`}>
                Send an email
              </a>
              <CopyEmail />
            </div>

            <div className="m-label">
              <b>Elsewhere</b>
              <i />
            </div>
            <div className="m-rows">
              <a className="m-row" href={profile.linkedin} target="_blank" rel="noreferrer">
                <span className="k">LinkedIn</span>
                <span className="chev">
                  <ArrowUpRight width={16} height={16} />
                </span>
              </a>
              <a className="m-row" href={profile.github} target="_blank" rel="noreferrer">
                <span className="k">GitHub</span>
                <span className="chev">
                  <ArrowUpRight width={16} height={16} />
                </span>
              </a>
              <a className="m-row" href="/resume">
                <span className="k">Resume</span>
                <span className="chev">
                  <ArrowUpRight width={16} height={16} />
                </span>
              </a>
            </div>

            <div className="m-label">
              <b>Experience</b>
              <i />
            </div>
            <div className="m-facts">
              {timeline.slice(0, 4).map((t) => (
                <div className="m-fact" key={t.org}>
                  <span className="k">{t.period}</span>
                  <span className="v">
                    {t.role}, {t.org}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>

      <nav className="tabbar" aria-label="Sections">
        {TABS.map(({ id, label, Icon }) => (
          <button
            key={id}
            type="button"
            className="tab"
            data-active={tab === id ? "true" : "false"}
            aria-current={tab === id ? "page" : undefined}
            onClick={() => go(id)}
          >
            <Icon />
            <span>{label}</span>
          </button>
        ))}
      </nav>
    </div>
  );
}
