import Link from "next/link";
import { cases, expertise, principles, profile, stats, timeline } from "@/lib/data";
import { MotionRoot } from "@/components/MotionRoot";
import { Intro } from "@/components/Intro";
import { Cursor } from "@/components/Cursor";
import { SiteHeader } from "@/components/SiteHeader";
import { BottomTabs } from "@/components/BottomTabs";
import { CopyEmail } from "@/components/CopyEmail";
import { ArrowDown, ArrowUpRight } from "@/components/icons";

const stack = ["TypeScript", "React", "Next.js", "Node.js", "MCP", "OpenAI", "VAPI", "PostgreSQL", "Hasura", "AWS Lambda", "Redis", "GraphQL"];

function Eyebrow({ index, children }: { index: string; children: React.ReactNode }) {
  return (
    <div className="lg:sticky lg:top-28 lg:self-start">
      <p className="mono flex items-center gap-3 text-[var(--ink-3)]">
        <span>{index}</span>
        <span aria-hidden className="h-px w-6 bg-[var(--accent)]" />
        <span>{children}</span>
      </p>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <Intro />
      <MotionRoot />
      <Cursor />
      <a href="#work" className="sr-only sr-focus focus:not-sr-only focus:rounded-full focus:bg-[var(--accent)] focus:px-5 focus:py-3 focus:text-[var(--accent-ink)]">
        Skip to work
      </a>

      <SiteHeader />

      <main id="top">
        {/* ---------------- hero ---------------- */}
        <section className="hero">
          <div aria-hidden className="hero-glow" />
          <div aria-hidden className="hero-field">
            <svg viewBox="0 0 1440 900" preserveAspectRatio="none">
              {Array.from({ length: 26 }).map((_, i) => (
                <line key={i} x1="0" x2="1440" y1={34 + i * 34} y2={34 + i * 34} />
              ))}
            </svg>
          </div>

          <div className="shell hero-inner">
            <p data-hero-fade className="hero-meta mono">
              <span className="flex items-center gap-2 text-[var(--ink-2)]">
                <span className="live" aria-hidden />
                Available for remote roles
              </span>
              <span className="dot" aria-hidden />
              <span>Cairo, Egypt</span>
            </p>

            <h1 className="hero-title display mt-7 max-w-[19ch]">
              <span className="mask">
                <span>I build the layer</span>
              </span>
              <span className="mask">
                <span>between language</span>
              </span>
              <span className="mask">
                <span>models and</span>
              </span>
              <span className="mask">
                <span className="outline">real systems.</span>
              </span>
            </h1>

            <div className="mt-9 grid gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
              <p data-hero-fade className="lede pretty max-w-[48ch]">
                I am Mohamed Azab, a full-stack engineer with four years in production software. MCP servers with 140+
                typed tools, a voice AI hiring platform used by enterprise clients, and TypeScript products that ship.
              </p>
              <div data-hero-fade className="flex flex-wrap gap-3">
                <a href="#work" className="btn btn-solid" data-magnetic>
                  See the work
                  <ArrowDown className="h-4 w-4" />
                </a>
                <a href="#contact" className="btn btn-ghost" data-magnetic>
                  Get in touch
                </a>
              </div>
            </div>

            <dl className="stats mt-16 sm:mt-20">
              {stats.map((s) => (
                <div key={s.label} data-reveal>
                  <dd className="stat-num">
                    <span data-count={s.value}>0</span>
                    <span className="suffix">{s.suffix}</span>
                  </dd>
                  <dt className="mt-3 max-w-[24ch] text-[13.5px] leading-snug text-[var(--ink-2)]">{s.label}</dt>
                </div>
              ))}
            </dl>
          </div>

          <div className="marquee mt-16 sm:mt-20" aria-hidden>
            <div className="marquee-track">
              {[0, 1].map((copy) => (
                <div key={copy} className="flex">
                  {stack.map((s) => (
                    <span key={`${copy}-${s}`} className="marquee-item mono">
                      {s}
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ---------------- work ---------------- */}
        <section id="work" className="section scroll-mt-20">
          <div className="shell">
            <div className="section-head">
              <Eyebrow index="01">Selected work</Eyebrow>
              <div>
                <h2 className="section-title max-w-[22ch]">Four systems, and what they changed</h2>
                <p className="pretty mt-4 max-w-[46ch] text-[var(--ink-2)]">
                  Each one is a problem I owned end to end. Scroll across for the details and the numbers.
                </p>
              </div>
            </div>
          </div>

          <div className="rail-wrap">
            <div className="rail-stage">
              <div className="rail-top shell">
                <div className="flex items-center justify-between gap-4">
                  <p className="mono text-[var(--ink-3)]">Selected work</p>
                  <p className="mono text-[var(--ink-3)]">04 projects, 2022 to now</p>
                </div>
                <div className="rail-progress" aria-hidden>
                  <span className="rail-progress-fill" />
                </div>
              </div>
              <div className="rail lg:pl-[max(48px,calc((100vw-1320px)/2+48px))]">
                {cases.map((c) => (
                  <article key={c.id} className="project" data-cursor>
                    <div className="flex items-start justify-between gap-4">
                      <span className="project-index">{c.id}</span>
                      <span className="project-metric">{c.metric}</span>
                    </div>
                    <h3 className="project-title">{c.title}</h3>
                    <p className="project-org mono">{c.org} · {c.period}</p>
                    <p className="project-body pretty">{c.headline}</p>
                    <ul className="project-points">
                      {c.points.slice(0, 3).map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                    <ul className="project-foot">
                      {c.stack.slice(0, 4).map((s) => (
                        <li key={s} className="chip">
                          {s}
                        </li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </div>
          </div>

          <div className="shell mt-10">
            <p className="max-w-[52ch] text-[15px] leading-relaxed text-[var(--ink-2)]">
              Most of this work lives in private company repositories. Public code, including this site, is on{" "}
              <a href={profile.github} target="_blank" rel="noreferrer" className="underline">
                github.com/iamazab
              </a>
              .
            </p>
          </div>
        </section>

        {/* ---------------- skills ---------------- */}
        <section id="skills" className="section scroll-mt-20 border-t border-[var(--line)]">
          <div className="shell">
            <div className="section-head">
              <Eyebrow index="02">Skills</Eyebrow>
              <h2 className="section-title">What I work with</h2>
            </div>
            <div className="skill-grid">
              {expertise.map((group) => (
                <article key={group.key} className="skill-group" data-reveal>
                  <h3 className="text-[19px] font-medium tracking-[-0.02em]">{group.label}</h3>
                  <p className="pretty mt-2 max-w-[44ch] text-[15px] leading-relaxed text-[var(--ink-2)]">{group.blurb}</p>
                  <ul className="skill-list mt-4">
                    {group.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ---------------- experience ---------------- */}
        <section id="experience" className="section scroll-mt-20 border-t border-[var(--line)]">
          <div className="shell">
            <div className="section-head">
              <Eyebrow index="03">Experience</Eyebrow>
              <h2 className="section-title">Where I have worked</h2>
            </div>
            <ol>
              {timeline.map((t) => (
                <li key={`${t.org}-${t.period}`} className="row" data-reveal>
                  <p className="mono pt-1 text-[var(--ink-3)]">{t.period}</p>
                  <div>
                    <h3 className="text-[18px] font-medium tracking-[-0.02em]">
                      {t.role} <span className="row-org text-[var(--ink-2)]">at {t.org}</span>
                    </h3>
                    <p className="mt-1 text-[13px] text-[var(--ink-3)]">{t.place}</p>
                    <p className="pretty mt-2.5 max-w-[62ch] text-[15px] leading-relaxed text-[var(--ink-2)]">{t.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ---------------- about ---------------- */}
        <section id="about" className="section scroll-mt-20 border-t border-[var(--line)]">
          <div className="shell">
            <div className="section-head">
              <Eyebrow index="04">About</Eyebrow>
              <h2 className="section-title">How I work</h2>
            </div>
            <div className="grid gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-20">
              <div data-reveal>
                <div className="space-y-5 text-[16.5px] leading-relaxed text-[var(--ink-2)]">
                  <p className="pretty">
                    Most people call me <strong className="font-medium text-[var(--ink)]">Max</strong>. I have spent four
                    years building production systems for hiring, revenue intelligence, creator platforms and commerce. I
                    currently work as a Senior Software Engineer at Hivemind AI.
                  </p>
                  <p className="pretty">
                    My focus is the layer between LLMs and real systems: MCP servers, typed tool contracts, structured
                    outputs, and human approval flows. I also build live voice interviews, multi-tenant backends, and
                    frontends that are fast and accessible.
                  </p>
                  <p className="pretty">I speak Arabic natively and English professionally, with elementary French and Spanish.</p>
                </div>
                <ol className="mt-10 border-t border-[var(--line)]">
                  {principles.map((p, i) => (
                    <li key={p.title} className="grid gap-2 border-b border-[var(--line)] py-5 sm:grid-cols-[40px_1fr] sm:gap-6">
                      <span className="mono pt-1 text-[var(--ink-3)]">{String(i + 1).padStart(2, "0")}</span>
                      <div>
                        <h3 className="text-[16px] font-medium">{p.title}</h3>
                        <p className="pretty mt-1.5 max-w-[56ch] text-[15px] leading-relaxed text-[var(--ink-2)]">{p.text}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>

              <aside data-reveal className="h-fit border border-[var(--line)] bg-[var(--base-2)]">
                <p className="mono border-b border-[var(--line)] px-5 py-3.5 text-[var(--ink-3)]">Quick facts</p>
                <dl className="px-5">
                  {[
                    ["Based in", "Cairo, Egypt"],
                    ["Working", "Remote, worldwide"],
                    ["Focus", "AI agents, MCP, full-stack TypeScript"],
                    ["Education", "B.Sc. Computer Science, Menofia University"],
                    ["Languages", "Arabic, English, French, Spanish"],
                    ["Certifications", "Udacity React and Web Development, 2022"],
                  ].map(([k, v]) => (
                    <div key={k} className="border-b border-[var(--line)] py-4 last:border-0">
                      <dt className="mono text-[var(--ink-3)]">{k}</dt>
                      <dd className="mt-1 text-[15px] leading-snug">{v}</dd>
                    </div>
                  ))}
                </dl>
                <div className="border-t border-[var(--line)] p-4">
                  <Link href="/resume" className="btn btn-ghost w-full">
                    View the resume
                  </Link>
                </div>
              </aside>
            </div>
          </div>
        </section>

        {/* ---------------- contact ---------------- */}
        <section id="contact" className="section scroll-mt-20 border-t border-[var(--line)]">
          <div className="shell">
            <div className="section-head">
              <Eyebrow index="05">Contact</Eyebrow>
              <h2 className="section-title max-w-[18ch]">
                Hiring, or building something with agents?
              </h2>
            </div>
            <div data-reveal>
              <a href={`mailto:${profile.email}`} className="contact-mail" data-magnetic>
                {profile.email}
              </a>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <CopyEmail />
                <a href={profile.linkedin} target="_blank" rel="noreferrer" className="btn btn-ghost" data-magnetic>
                  LinkedIn
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <a href={profile.github} target="_blank" rel="noreferrer" className="btn btn-ghost" data-magnetic>
                  GitHub
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
              <p className="pretty mt-8 max-w-[46ch] text-[15px] leading-relaxed text-[var(--ink-2)]">
                I answer recruiters, hiring managers and clients directly. Email is the fastest way to reach me.
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[var(--line)] pb-28 md:pb-0">
        <div className="shell flex flex-col items-start justify-between gap-3 py-8 text-[13px] text-[var(--ink-3)] sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Mohamed Azab, Cairo, Egypt</p>
          <p className="mono">Next.js · TypeScript</p>
          <a href="#top" className="inline-flex min-h-11 items-center text-[var(--ink-2)] hover:text-[var(--ink)]">
            Back to top
          </a>
        </div>
      </footer>

      <BottomTabs />
    </>
  );
}
