import Link from "next/link";
import { cases, expertise, principles, profile, stats, timeline } from "@/lib/data";
import { MotionRoot } from "@/components/MotionRoot";
import { SiteHeader } from "@/components/SiteHeader";
import { BottomTabs } from "@/components/BottomTabs";
import { CopyEmail } from "@/components/CopyEmail";
import { ArrowUpRight } from "@/components/icons";

function SectionHead({ title, lede }: { title: string; lede?: string }) {
  return (
    <header className="section-head" data-reveal>
      <h2 className="section-title">{title}</h2>
      {lede ? <p className="section-lede">{lede}</p> : null}
    </header>
  );
}

export default function Home() {
  return (
    <>
      <MotionRoot />
      <a href="#work" className="sr-only focus:not-sr-only focus:rounded-full focus:bg-[var(--accent)] focus:px-5 focus:py-3 focus:text-[var(--accent-ink)]">
        Skip to work
      </a>

      <SiteHeader />

      <main id="top">
        {/* ---------------- hero ---------------- */}
        <section className="hero relative overflow-clip">
          <div aria-hidden className="hero-glow" />
          <div className="shell relative">
            <p className="mono flex items-center gap-2.5">
              <span className="live" aria-hidden />
              Available for remote work
            </p>
            <h1 className="hero-title display mt-5">I build AI products that work in the real world.</h1>
            <p className="hero-lede">
              I am Mohamed Azab, a senior software engineer in Cairo. For four years I have built products for hiring teams,
              marketing teams and online businesses.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#work" className="btn btn-solid">
                See my work
              </a>
              <a href="#contact" className="btn btn-ghost">
                Email me
              </a>
            </div>

            <dl className="stats">
              {stats.map((s) => (
                <div key={s.label}>
                  <dd className="stat-num">
                    {s.value}
                    <span className="suffix">{s.suffix}</span>
                  </dd>
                  <dt className="stat-label">{s.label}</dt>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* ---------------- work ---------------- */}
        <section id="work" className="band band-alt scroll-mt-20">
          <div className="shell">
            <SectionHead title="Work" lede="Four projects, what each one does, and the result." />
            <div>
              {cases.map((c) => (
                <article key={c.id} className="case" data-reveal>
                  <h3 className="case-title">{c.title}</h3>
                  <p className="case-meta mono">
                    {c.org} · {c.period}
                  </p>
                  <p className="case-summary">{c.headline}</p>
                  <p className="case-result">
                    Result: <strong>{c.metric}</strong>
                  </p>
                  <p className="case-stack">{c.stack.join(" · ")}</p>
                </article>
              ))}
            </div>
            <p className="prose mt-8 !text-[15.5px]">
              Most of this work is in private company repositories. Public code, including this site, is on{" "}
              <a href={profile.github} target="_blank" rel="noreferrer" className="underline">
                github.com/iamazab
              </a>
              .
            </p>
          </div>
        </section>

        {/* ---------------- skills ---------------- */}
        <section id="skills" className="band scroll-mt-20">
          <div className="shell">
            <SectionHead title="Skills" lede="What I work with, grouped by area." />
            <div className="groups">
              {expertise.map((group) => (
                <article key={group.key} className="group" data-reveal>
                  <h3 className="group-title">{group.label}</h3>
                  <p className="group-body">{group.blurb}</p>
                  <p className="group-list">{group.items.join(", ")}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ---------------- experience ---------------- */}
        <section id="experience" className="band band-alt scroll-mt-20">
          <div className="shell">
            <SectionHead title="Experience" lede="Where I have worked, most recent first." />
            <ol>
              {timeline.map((t) => (
                <li key={`${t.org}-${t.period}`} className="row" data-reveal>
                  <p className="mono">{t.period}</p>
                  <div>
                    <h3 className="row-role">
                      {t.role} <span className="row-org">at {t.org}</span>
                    </h3>
                    <p className="mono mt-1 !text-[11.5px]">{t.place}</p>
                    <p className="row-text">{t.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ---------------- about ---------------- */}
        <section id="about" className="band scroll-mt-20">
          <div className="shell">
            <SectionHead title="About" />
            <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,420px)] lg:gap-20">
              <div data-reveal>
                <p className="prose">
                  Most people call me Max. I am a senior software engineer at Hivemind AI, where I work on an AI hiring
                  platform and the tools its agents use. Before that, close to two years on marketing data at RocketDevs,
                  and before that I built booking, payments and dashboards for a creator platform.
                </p>
                <p className="prose mt-5">
                  Most of my work sits between an AI model and the systems a company already runs on. I care about the
                  boring parts that make it usable: clear limits, checked outputs, and a person approving anything that
                  changes real data. I speak Arabic natively and English professionally.
                </p>
                <ul className="mt-9 grid gap-4 sm:grid-cols-2">
                  {principles.map((p) => (
                    <li key={p.title}>
                      <h3 className="text-[16.5px] font-medium">{p.title}</h3>
                      <p className="mt-1.5 text-[16px] leading-[1.6] text-[var(--ink-2)]">{p.text}</p>
                    </li>
                  ))}
                </ul>
              </div>

              <aside data-reveal className="h-fit">
                <dl className="facts">
                  {[
                    ["Based in", "Cairo, Egypt"],
                    ["Working", "Remote, worldwide"],
                    ["Education", "B.Sc. Computer Science, Menofia University"],
                    ["Languages", "Arabic (native), English (professional), French and Spanish (elementary)"],
                    ["Certifications", "Udacity React and Web Development, 2022"],
                  ].map(([k, v]) => (
                    <div key={k} className="fact">
                      <dt className="mono">{k}</dt>
                      <dd className="fact-value">{v}</dd>
                    </div>
                  ))}
                </dl>
                <Link href="/resume" className="btn btn-ghost mt-7 w-full">
                  View my resume
                </Link>
              </aside>
            </div>
          </div>
        </section>

        {/* ---------------- contact ---------------- */}
        <section id="contact" className="band band-alt scroll-mt-20">
          <div className="shell">
            <SectionHead title="Contact" lede="The fastest way to reach me is email. I answer recruiters, hiring managers and clients directly." />
            <div data-reveal>
              <a href={`mailto:${profile.email}`} className="contact-mail">
                {profile.email}
              </a>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <CopyEmail />
                <a href={profile.linkedin} target="_blank" rel="noreferrer" className="btn btn-ghost">
                  LinkedIn
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <a href={profile.github} target="_blank" rel="noreferrer" className="btn btn-ghost">
                  GitHub
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[var(--line)] pb-28 md:pb-0">
        <div className="shell flex flex-col items-start justify-between gap-3 py-8 text-[14px] text-[var(--ink-3)] sm:flex-row sm:items-center">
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
