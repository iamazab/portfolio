import Link from "next/link";
import { expertise, principles, profile, stats, timeline } from "@/lib/data";
import { MotionLayer } from "@/components/motion";
import { SiteHeader } from "@/components/SiteHeader";
import { BottomTabs } from "@/components/BottomTabs";
import { WorkIndex } from "@/components/WorkIndex";
import { CopyEmail } from "@/components/CopyEmail";
import { ArrowDown, ArrowUpRight } from "@/components/icons";

function SectionHead({ index, label, title, intro }: { index: string; label: string; title: string; intro?: string }) {
  return (
    <header data-reveal className="mb-10 sm:mb-14">
      <p className="mono flex items-center gap-3 text-[var(--ink-3)]">
        <span>{index}</span>
        <span aria-hidden className="h-px w-8 bg-[var(--rule-strong)]" />
        <span>{label}</span>
      </p>
      <h2 className="display mt-4 max-w-[18ch] text-[clamp(2rem,6vw,3.25rem)] balance">{title}</h2>
      {intro ? <p className="pretty mt-4 max-w-xl text-[var(--ink-2)]">{intro}</p> : null}
    </header>
  );
}

const stack = ["TypeScript", "React", "Next.js", "Node.js", "MCP", "OpenAI", "VAPI", "PostgreSQL", "Hasura", "AWS Lambda", "Redis", "GraphQL"];

export default function Home() {
  return (
    <>
      <MotionLayer />
      <a
        href="#work"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:rounded-full focus:bg-[var(--ink)] focus:px-5 focus:py-2.5 focus:text-[var(--paper)]"
      >
        Skip to work
      </a>

      <SiteHeader />

      <main id="top">
        {/* ---------- hero ---------- */}
        <section className="relative overflow-hidden pt-28 sm:pt-36 lg:pt-40">
          <div className="shell">
            <p data-reveal className="mono flex flex-wrap items-center gap-x-3 gap-y-1 text-[var(--ink-3)]">
              <span className="pulse" aria-hidden />
              <span>Available for remote roles</span>
              <span aria-hidden className="hidden h-px w-6 bg-[var(--rule-strong)] sm:block" />
              <span>Cairo, Egypt</span>
            </p>

            <div className="mt-7 grid gap-12 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:items-end lg:gap-16">
              <div>
                <h1 data-reveal className="display text-[clamp(2.65rem,8.4vw,5.1rem)] balance">
                  I build the layer between language models and <em>real systems</em>.
                </h1>
                <p data-reveal style={{ "--d": "90ms" } as React.CSSProperties} className="lede pretty mt-7 max-w-[46ch]">
                  I am Mohamed Azab, a full-stack engineer with four years in production software. MCP servers with 140+
                  typed tools, a voice AI hiring platform used by enterprise clients, and TypeScript products that ship.
                </p>
                <div data-reveal style={{ "--d": "160ms" } as React.CSSProperties} className="mt-9 flex flex-wrap gap-3">
                  <a href="#work" className="btn btn-solid">
                    See the work
                    <ArrowDown className="h-4 w-4" />
                  </a>
                  <a href="#contact" className="btn btn-ghost">
                    Get in touch
                  </a>
                </div>
              </div>

              {/* Status card: plain facts, no invented dashboard */}
              <aside data-reveal style={{ "--d": "220ms" } as React.CSSProperties} className="status-card px-5 py-2 sm:px-7 sm:py-3">
                <div className="status-row">
                  <p className="mono text-[var(--ink-3)]">Now</p>
                  <p className="text-[15px] leading-snug">Senior Software Engineer at Hivemind AI</p>
                </div>
                <div className="status-row">
                  <p className="mono text-[var(--ink-3)]">Focus</p>
                  <p className="text-[15px] leading-snug">Agent tooling, MCP servers, voice AI, full-stack TypeScript</p>
                </div>
                <div className="status-row">
                  <p className="mono text-[var(--ink-3)]">Based</p>
                  <p className="text-[15px] leading-snug">Cairo, Egypt. Working remotely, worldwide.</p>
                </div>
                <div className="status-row">
                  <p className="mono text-[var(--ink-3)]">Shipped</p>
                  <p className="text-[15px] leading-snug">140+ typed MCP tools, 20+ AWS Lambdas, WCAG 2.2 AA interfaces</p>
                </div>
                <div className="status-row !grid-cols-1">
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noreferrer"
                    className="group inline-flex min-h-9 items-center gap-2 py-1 text-[14px] font-medium text-[var(--ink)]"
                  >
                    github.com/iamazab
                    <ArrowUpRight className="h-4 w-4 text-[var(--ink-3)] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </a>
                </div>
              </aside>
            </div>

            {/* proof strip */}
            <dl data-reveal className="proof mt-16 sm:mt-20">
              {stats.map((s) => (
                <div key={s.label}>
                  <dt className="max-w-[22ch] text-[14px] leading-snug text-[var(--ink-2)]">{s.label}</dt>
                  <dd className="proof-num">
                    <span data-count={s.value}>0</span>
                    <span className="text-[var(--accent)]">{s.suffix}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* stack marquee */}
          <div className="mt-14 border-y border-[var(--rule)] py-3.5 sm:mt-20">
            <div className="marquee">
              <div className="marquee-track">
                {[0, 1].map((copy) => (
                  <ul key={copy} className="flex items-center gap-9 pr-9" aria-hidden={copy === 1}>
                    {stack.map((s) => (
                      <li key={`${copy}-${s}`} className="mono flex items-center gap-9 text-[var(--ink-3)]">
                        {s}
                        <span aria-hidden className="h-1 w-1 rounded-full bg-[var(--rule-strong)]" />
                      </li>
                    ))}
                  </ul>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ---------- work ---------- */}
        <section id="work" className="shell scroll-mt-24 py-20 sm:py-28">
          <SectionHead
            index="01"
            label="Selected work"
            title="Four systems, and what they changed"
            intro="Each one is a problem I owned end to end. Open a row for the details and the numbers."
          />
          <WorkIndex />
          <p data-reveal className="mt-8 max-w-xl text-[15px] leading-relaxed text-[var(--ink-2)]">
            Most of this work lives in private company repositories. Public code, including this site, is on{" "}
            <a href={profile.github} target="_blank" rel="noreferrer" className="link-underline font-medium text-[var(--ink)]">
              github.com/iamazab
            </a>
            .
          </p>
        </section>

        {/* ---------- skills ---------- */}
        <section id="skills" className="scroll-mt-24 border-t border-[var(--rule)] bg-[var(--paper-2)]">
          <div className="shell py-20 sm:py-28">
            <SectionHead index="02" label="Skills" title="What I work with" />
            <div className="skill-grid" data-reveal>
              {expertise.map((group) => (
                <article key={group.key} className="skill-cell">
                  <h3 className="display text-[1.55rem]">{group.label}</h3>
                  <p className="pretty mt-2.5 max-w-[42ch] text-[15px] leading-relaxed text-[var(--ink-2)]">{group.blurb}</p>
                  <ul className="mt-5 flex flex-wrap gap-x-3 gap-y-2 text-[14.5px] text-[var(--ink-2)]">
                    {group.items.map((item) => (
                      <li key={item} className="flex items-center gap-3">
                        <span aria-hidden className="h-1 w-1 rounded-full bg-[var(--rule-strong)]" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- experience ---------- */}
        <section id="experience" className="shell scroll-mt-24 py-20 sm:py-28">
          <SectionHead index="03" label="Experience" title="Where I have worked" />
          <ol data-reveal>
            {timeline.map((t) => (
              <li key={`${t.org}-${t.period}`} className="exp-row">
                <p className="mono pt-1 text-[var(--ink-3)]">{t.period}</p>
                <div>
                  <h3 className="text-[17px] font-medium tracking-[-0.01em]">
                    {t.role} <span className="exp-org text-[var(--ink-2)]">at {t.org}</span>
                  </h3>
                  <p className="mt-0.5 text-[13.5px] text-[var(--ink-3)]">{t.place}</p>
                  <p className="pretty mt-2.5 max-w-[62ch] text-[15px] leading-relaxed text-[var(--ink-2)]">{t.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* ---------- about ---------- */}
        <section id="about" className="scroll-mt-24 border-t border-[var(--rule)] bg-[var(--paper-2)]">
          <div className="shell py-20 sm:py-28">
            <SectionHead index="04" label="About" title="How I work" />
            <div className="grid gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-16">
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

                <ol className="mt-10 border-t border-[var(--rule)]">
                  {principles.map((p, i) => (
                    <li key={p.title} className="grid gap-2 border-b border-[var(--rule)] py-5 sm:grid-cols-[36px_1fr] sm:gap-5">
                      <span className="mono pt-1 text-[var(--ink-3)]">{String(i + 1).padStart(2, "0")}</span>
                      <div>
                        <h3 className="text-[16px] font-medium">{p.title}</h3>
                        <p className="pretty mt-1.5 max-w-[56ch] text-[15px] leading-relaxed text-[var(--ink-2)]">{p.text}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>

              <aside data-reveal style={{ "--d": "80ms" } as React.CSSProperties} className="h-fit">
                <div className="status-card overflow-hidden">
                  <p className="mono border-b border-[var(--rule)] px-5 py-3.5 text-[var(--ink-3)] sm:px-6">Quick facts</p>
                  <dl className="px-5 sm:px-6">
                    {[
                      ["Based in", "Cairo, Egypt"],
                      ["Working", "Remote, worldwide"],
                      ["Focus", "AI agents, MCP, full-stack TypeScript"],
                      ["Education", "B.Sc. Computer Science, Menofia University"],
                      ["Languages", "Arabic, English, French, Spanish"],
                      ["Certifications", "Udacity React and Web Development, 2022"],
                    ].map(([k, v]) => (
                      <div key={k} className="border-b border-[var(--rule)] py-4 last:border-0">
                        <dt className="mono text-[var(--ink-3)]">{k}</dt>
                        <dd className="mt-1 text-[15px] leading-snug">{v}</dd>
                      </div>
                    ))}
                  </dl>
                  <div className="border-t border-[var(--rule)] p-4">
                    <Link href="/resume" className="btn btn-solid w-full">
                      View the resume
                    </Link>
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </section>

        {/* ---------- contact ---------- */}
        <section id="contact" className="shell scroll-mt-24 py-20 sm:py-28">
          <div data-reveal>
            <p className="mono flex items-center gap-3 text-[var(--ink-3)]">
              <span>05</span>
              <span aria-hidden className="h-px w-8 bg-[var(--rule-strong)]" />
              <span>Contact</span>
            </p>
            <h2 className="display mt-5 max-w-[20ch] text-[clamp(2.2rem,7vw,4rem)] balance">
              Hiring, or building something with agents? <em>Let us talk.</em>
            </h2>
            <p className="pretty mt-5 max-w-xl text-[var(--ink-2)]">
              I answer recruiters, hiring managers and clients directly. Email is the fastest way to reach me.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <a href={`mailto:${profile.email}`} className="btn btn-solid">
                Send email
                <ArrowUpRight className="h-4 w-4" />
              </a>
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
        </section>
      </main>

      <footer className="border-t border-[var(--rule)] pb-28 md:pb-0">
        <div className="shell flex flex-col items-start justify-between gap-3 py-8 text-[13.5px] text-[var(--ink-3)] sm:flex-row sm:items-center">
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
