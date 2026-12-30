import Link from "next/link";
import { principles, profile, stats, timeline } from "@/lib/data";
import { BottomTabs, CaseStudies, CopyEmail, ExpertiseGrid, MotionSystem } from "@/components/Experience";

function SectionHead({ label, title, intro }: { label: string; title: string; intro?: string }) {
  return (
    <div data-reveal className="mb-8 sm:mb-12">
      <p className="section-label text-[12.5px] font-bold uppercase tracking-[0.16em] text-[var(--accent)]">{label}</p>
      <h2 className="mt-2.5 max-w-2xl text-[clamp(1.75rem,6vw,2.75rem)] font-semibold leading-[1.1] tracking-tight">{title}</h2>
      {intro ? <p className="mt-3 max-w-xl text-[17px] leading-relaxed text-[var(--muted)]">{intro}</p> : null}
    </div>
  );
}

const stackRow = ["TypeScript", "React", "Next.js", "Node.js", "MCP", "OpenAI", "VAPI", "PostgreSQL", "Hasura", "AWS Lambda", "Redis", "GraphQL"];

function AgentCard() {
  const rows = [
    { label: "Request", value: "Create an assessment for 40 candidates" },
    { label: "Tool call", value: "create_assessment, typed input, schema checked" },
    { label: "Preview", value: "Draft ready. Nothing written yet." },
  ];
  return (
    <div className="card p-5 shadow-[0_30px_80px_rgba(0,0,0,.5)] sm:p-7">
      <div className="flex items-center justify-between gap-3">
        <p className="font-semibold">How my agents work</p>
        <span className="flex shrink-0 items-center gap-2 rounded-full bg-[var(--accent-soft)] px-3 py-1.5 text-xs font-semibold text-[var(--accent)]">
          <span aria-hidden className="live-dot h-2 w-2 rounded-full bg-[var(--accent)]" />
          In production
        </span>
      </div>
      <div className="mt-5 space-y-2.5">
        {rows.map((r, i) => (
          <div key={r.label} className="agent-row rounded-2xl bg-white/[.04] px-5 py-4" style={{ "--i": i } as React.CSSProperties}>
            <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[var(--faint)]">{r.label}</p>
            <p className="mt-1 font-medium leading-snug">{r.value}</p>
          </div>
        ))}
        <div className="agent-row flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[rgba(52,211,153,.35)] bg-[var(--accent-soft)] px-5 py-4" style={{ "--i": 3 } as React.CSSProperties}>
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[var(--accent)]">Human approval</p>
            <p className="mt-1 font-medium leading-snug">A person approves before any write.</p>
          </div>
          <span className="rounded-xl bg-[var(--accent)] px-4 py-2.5 text-sm font-bold text-[var(--accent-ink)]">Approve</span>
        </div>
      </div>
      <p className="mt-5 text-sm leading-relaxed text-[var(--muted)]">
        This is the pattern behind the Hivemind MCP server: 25+ typed tools, with a stage, preview and commit flow on every change.
      </p>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <MotionSystem />
      <a href="#work" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:rounded-full focus:bg-[var(--accent)] focus:px-5 focus:py-2.5 focus:text-[var(--accent-ink)]">
        Skip to work
      </a>

      {/* Top app bar */}
      <header data-nav data-scrolled="false" className="no-print fixed inset-x-0 top-0 z-50 px-3 pt-[max(0.75rem,env(safe-area-inset-top))] sm:px-6">
        <nav aria-label="Primary" className="nav-shell relative mx-auto flex max-w-6xl items-center justify-between gap-2 rounded-[22px] border border-white/10 bg-[rgba(13,19,17,.72)] py-2 pl-3 pr-2 backdrop-blur-xl sm:rounded-full sm:pl-4">
          <a href="#top" className="flex min-h-11 min-w-0 items-center gap-3">
            <span aria-hidden className="flex h-10 w-10 items-center justify-center rounded-[13px] bg-[var(--accent)] text-[15px] font-bold text-[var(--accent-ink)]">M</span>
            <span className="leading-tight">
              <span className="block truncate font-semibold tracking-tight">Mohamed Azab</span>
              <span className="hidden text-xs text-[var(--faint)] min-[400px]:block">Senior Software Engineer</span>
            </span>
          </a>
          <ul className="hidden items-center text-[15px] md:flex">
            {[["Work", "#work", "work"], ["Skills", "#skills", "skills"], ["About", "#about", "about"], ["Contact", "#contact", "contact"]].map(([l, h, id]) => (
              <li key={h}><a data-nav-link={id} data-active="false" className="nav-link" href={h}>{l}</a></li>
            ))}
          </ul>
          <Link href="/resume" className="btn btn-dark !min-h-11 shrink-0 !rounded-full !px-4 !text-sm sm:!px-5">Resume</Link>
          <div aria-hidden className="scroll-progress absolute inset-x-8 -bottom-px h-[2px] rounded bg-[var(--accent)]" />
        </nav>
      </header>

      <main id="top">
        {/* Hero */}
        <section className="relative overflow-hidden">
          <div aria-hidden className="hero-glow absolute inset-0" />
          <div className="relative mx-auto max-w-6xl px-5 pb-14 pt-32 sm:px-8 sm:pb-20 sm:pt-44">
            <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_.95fr] lg:gap-16">
              <div>
                <p data-hero-item className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[.04] px-4 py-2 text-sm font-medium text-[var(--muted)]">
                  <span aria-hidden className="live-dot h-2 w-2 rounded-full bg-[var(--accent)]" />
                  Cairo, remote worldwide
                </p>
                <h1 data-hero-item className="mt-6 text-balance text-[clamp(2.5rem,9vw,4.4rem)] font-semibold leading-[1.05] tracking-[-0.03em]">
                  I build AI agents that work in production.
                </h1>
                <p data-hero-item className="mt-5 max-w-xl text-[17px] leading-relaxed text-[var(--muted)] sm:text-xl">
                  I am Mohamed Azab, a full-stack engineer with 4+ years of experience.
                  I have shipped MCP servers with 140+ typed tools and a voice AI hiring platform used by enterprise clients.
                </p>
                <div data-hero-item className="mt-8 grid grid-cols-2 gap-3 sm:flex sm:flex-wrap">
                  <a href="#work" className="btn btn-dark whitespace-nowrap !px-3">View my work</a>
                  <a href="#contact" className="btn btn-light whitespace-nowrap !px-3">Contact me</a>
                </div>
                <div data-hero-item className="mt-4 grid grid-cols-3 gap-3 sm:max-w-md">
                  {[["GitHub", profile.github], ["LinkedIn", profile.linkedin], ["Email", `mailto:${profile.email}`]].map(([l, h]) => (
                    <a key={l} href={h} target={h.startsWith("http") ? "_blank" : undefined} rel="noreferrer"
                      className="flex min-h-12 items-center justify-center rounded-2xl border border-white/10 bg-white/[.03] text-sm font-medium text-[var(--muted)] transition-colors hover:text-white">
                      {l}
                    </a>
                  ))}
                </div>
              </div>
              <div data-hero-visual>
                <AgentCard />
              </div>
            </div>

            {/* Stats: swipeable cards on mobile, grid on desktop */}
            <dl className="snap-rail mt-12 md:grid-cols-4 md:gap-4">
              {stats.map((s) => (
                <div key={s.label} data-reveal className="card w-[72vw] max-w-[280px] p-6 md:w-auto md:max-w-none">
                  <dd className="text-[2.6rem] font-semibold leading-none tracking-tight">
                    <span data-count={s.value}>0</span><span className="text-[var(--accent)]">{s.suffix}</span>
                  </dd>
                  <dt className="mt-3 text-[15px] leading-relaxed text-[var(--muted)]">{s.label}</dt>
                </div>
              ))}
            </dl>

            <ul aria-label="Core stack" className="snap-rail mt-4 md:!flex md:flex-wrap md:gap-2">
              {stackRow.map((s) => <li key={s} className="chip !px-4 !py-2.5 !text-[13.5px]">{s}</li>)}
            </ul>
          </div>
        </section>

        {/* Work */}
        <section id="work" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-16 sm:px-8 sm:py-24">
          <SectionHead label="Selected work" title="Projects I have shipped"
            intro="Four projects that show the kind of work I do. Tap each one for the full story and the results." />
          <CaseStudies />
          <p data-reveal className="mt-8 text-[15px] leading-relaxed text-[var(--muted)]">
            Most production work is in private company repositories. Public code, including this site, is on{" "}
            <a className="font-medium text-white underline underline-offset-4" href={profile.github} target="_blank" rel="noreferrer">github.com/iamazab</a>.
          </p>
        </section>

        {/* Skills */}
        <section id="skills" className="scroll-mt-24 border-y border-[var(--line)] bg-[rgba(255,255,255,.016)]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
            <SectionHead label="Skills" title="What I work with" />
            <ExpertiseGrid />
          </div>
        </section>

        {/* Experience */}
        <section id="experience" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-16 sm:px-8 sm:py-24">
          <SectionHead label="Experience" title="Where I have worked" />
          <ol className="card overflow-hidden !rounded-[28px]">
            {timeline.map((t) => (
              <li key={`${t.org}-${t.period}`} data-reveal className="exp-row border-b border-[var(--line)] px-6 py-7 last:border-b-0 sm:grid sm:grid-cols-[200px_1fr] sm:gap-10 sm:px-9">
                <p className="text-sm font-medium text-[var(--accent)]">{t.period}</p>
                <div className="mt-2 sm:mt-0">
                  <h3 className="text-lg font-semibold tracking-tight">{t.role} <span className="font-normal text-[var(--muted)]">at {t.org}</span></h3>
                  <p className="mt-0.5 text-sm text-[var(--faint)]">{t.place}</p>
                  <p className="mt-3 max-w-2xl leading-relaxed text-[var(--muted)]">{t.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* About */}
        <section id="about" className="scroll-mt-24 border-y border-[var(--line)] bg-[rgba(255,255,255,.016)]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
            <SectionHead label="About" title="A bit about me" />
            <div className="grid gap-6 lg:grid-cols-[1.1fr_.9fr] lg:gap-10">
              <div data-reveal className="card p-6 text-[17px] leading-relaxed text-[var(--muted)] sm:p-9">
                <div className="space-y-5">
                  <p>
                    Most people call me <strong className="font-semibold text-white">Max</strong>.
                    I have spent 4+ years building production systems for hiring, revenue intelligence,
                    creator platforms and commerce. I currently work as a Senior Software Engineer at Hivemind AI.
                  </p>
                  <p>
                    My focus is the layer between LLMs and real systems: MCP servers, typed tool contracts,
                    structured outputs, and human approval flows. I also build live voice interviews,
                    multi-tenant backends, and frontends that are fast and accessible.
                  </p>
                  <p>I speak Arabic natively and English professionally, with elementary French and Spanish.</p>
                </div>
                <div className="mt-8 grid gap-3 sm:grid-cols-2">
                  {principles.map((p) => (
                    <article key={p.title} className="rounded-2xl bg-white/[.04] p-5">
                      <h3 className="text-[15px] font-semibold tracking-tight text-white">{p.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed">{p.text}</p>
                    </article>
                  ))}
                </div>
              </div>
              <aside data-reveal className="card h-fit p-6 sm:p-9">
                <h3 className="text-lg font-semibold tracking-tight">Quick facts</h3>
                <dl className="mt-4 text-[15px]">
                  {[
                    ["Based in", "Cairo, Egypt"],
                    ["Working", "Remote, worldwide"],
                    ["Focus", "AI agents, MCP, full-stack TypeScript"],
                    ["Education", "B.Sc. Computer Science, Menofia University"],
                    ["Languages", "Arabic, English, French, Spanish"],
                    ["Certifications", "Udacity React and Web Development, 2022"],
                  ].map(([k, v]) => (
                    <div key={k} className="border-b border-[var(--line)] py-4 last:border-0">
                      <dt className="text-[13px] font-medium uppercase tracking-wide text-[var(--faint)]">{k}</dt>
                      <dd className="mt-1 font-medium">{v}</dd>
                    </div>
                  ))}
                </dl>
                <Link href="/resume" className="btn btn-dark mt-6 w-full">View or download resume</Link>
              </aside>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="scroll-mt-24 px-3 pb-6 sm:px-6">
          <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[32px] border border-white/10 bg-[linear-gradient(160deg,#16211c,#0d1411_60%)] px-6 py-14 sm:px-12 sm:py-20">
            <div aria-hidden className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[rgba(52,211,153,.18)] blur-[100px]" />
            <div className="relative">
              <p data-reveal className="section-label text-[12.5px] font-bold uppercase tracking-[0.16em] text-[var(--accent)]">Contact</p>
              <h2 data-reveal className="mt-3 max-w-2xl text-[clamp(2rem,7vw,3.4rem)] font-semibold leading-[1.08] tracking-tight">
                Let us build something reliable.
              </h2>
              <p data-reveal className="mt-4 max-w-xl text-[17px] leading-relaxed text-[var(--muted)]">
                If you are hiring, or building an AI product that needs agent tooling you can trust,
                send me an email. I reply to recruiters, hiring managers and clients.
              </p>
              <div data-reveal className="mt-9 grid gap-3 sm:flex sm:flex-wrap">
                <a href={`mailto:${profile.email}`} className="btn btn-dark">Send email</a>
                <CopyEmail dark />
                <a href={profile.linkedin} target="_blank" rel="noreferrer" className="btn btn-light">LinkedIn</a>
                <a href={profile.github} target="_blank" rel="noreferrer" className="btn btn-light">GitHub</a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="pb-32 text-sm text-[var(--faint)] md:pb-10">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-2 px-5 py-8 sm:flex-row sm:items-center sm:px-8">
          <p>Copyright {new Date().getFullYear()} Mohamed Azab, Cairo, Egypt</p>
          <p>Built with Next.js and TypeScript</p>
          <a href="#top" className="inline-flex min-h-11 items-center text-[var(--muted)] hover:text-white">Back to top</a>
        </div>
      </footer>

      <BottomTabs />
    </>
  );
}
