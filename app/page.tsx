import Link from "next/link";
import { principles, profile, stats, timeline } from "@/lib/data";
import { CaseStudies, CopyEmail, ExpertiseGrid, MobileNav, MotionSystem } from "@/components/Experience";

function SectionHead({ label, title, intro }: { label: string; title: string; intro?: string }) {
  return (
    <div data-reveal className="mb-12 sm:mb-16">
      <p className="flex items-center gap-3 text-[13px] font-semibold uppercase tracking-[0.14em] text-[var(--accent)]">
        <span aria-hidden className="h-px w-8 bg-[var(--accent)]" />
        {label}
      </p>
      <h2 className="mt-4 max-w-2xl text-[clamp(2rem,5vw,3rem)] font-semibold leading-[1.08] tracking-tight">{title}</h2>
      {intro ? <p className="mt-4 max-w-xl text-lg leading-relaxed text-[var(--muted)]">{intro}</p> : null}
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
    <div className="card relative p-6 shadow-[0_30px_70px_rgba(11,13,16,.10)] sm:p-8">
      <div className="flex items-center justify-between">
        <p className="text-sm font-semibold">How my agents work</p>
        <span className="flex items-center gap-2 rounded-full bg-[var(--accent-soft)] px-3 py-1 text-xs font-semibold text-[var(--accent)]">
          <span aria-hidden className="live-dot h-2 w-2 rounded-full bg-[var(--accent)]" />
          In production
        </span>
      </div>
      <div className="mt-6 space-y-3">
        {rows.map((r, i) => (
          <div key={r.label} className="agent-row rounded-2xl bg-[#f7f8f6] px-5 py-4" style={{ "--i": i } as React.CSSProperties}>
            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--faint)]">{r.label}</p>
            <p className="mt-1 font-medium leading-snug">{r.value}</p>
          </div>
        ))}
        <div className="agent-row flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#cbe4da] bg-[var(--accent-soft)] px-5 py-4" style={{ "--i": 3 } as React.CSSProperties}>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--accent)]">Human approval</p>
            <p className="mt-1 font-medium leading-snug">A person approves before any write.</p>
          </div>
          <span className="rounded-full bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-white">Approve</span>
        </div>
      </div>
      <p className="mt-6 text-sm leading-relaxed text-[var(--muted)]">
        This is the pattern behind the Hivemind MCP server: 25+ typed tools, with a stage, preview and commit flow on every change.
      </p>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <MotionSystem />
      <a href="#work" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:rounded-full focus:bg-[var(--ink)] focus:px-5 focus:py-2.5 focus:text-white">
        Skip to work
      </a>

      <header data-nav data-scrolled="false" className="no-print fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-5">
        <nav aria-label="Primary" className="nav-shell relative mx-auto flex max-w-6xl items-center justify-between gap-2 rounded-full border border-[var(--line)] bg-white/85 py-2 pl-5 pr-2 backdrop-blur-xl sm:pl-7">
          <a href="#top" className="flex min-h-11 items-center gap-2.5 whitespace-nowrap font-semibold tracking-tight">
            <span aria-hidden className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--ink)] text-[13px] font-bold text-white">M</span>
            Mohamed Azab
          </a>
          <ul className="hidden items-center text-[15px] text-[var(--muted)] md:flex">
            {[["Work", "#work", "work"], ["Skills", "#skills", "skills"], ["Experience", "#experience", "experience"], ["About", "#about", "about"]].map(([l, h, id]) => (
              <li key={h}><a data-nav-link={id} data-active="false" className="nav-link" href={h}>{l}</a></li>
            ))}
          </ul>
          <div className="flex items-center gap-2">
            <Link href="/resume" className="btn btn-light hidden !min-h-11 px-5 md:inline-flex">Resume</Link>
            <a href="#contact" className="btn btn-dark hidden !min-h-11 px-5 min-[480px]:inline-flex">Contact</a>
            <MobileNav />
          </div>
          <div aria-hidden className="scroll-progress absolute inset-x-8 -bottom-px h-[2px] rounded bg-[var(--accent)]" />
        </nav>
      </header>

      <main id="top">
        {/* Hero */}
        <section className="relative overflow-hidden">
          <div aria-hidden className="hero-grid absolute inset-0" />
          <div aria-hidden className="absolute -top-40 right-[-10%] h-[420px] w-[420px] rounded-full bg-[#d9efe6] opacity-70 blur-[110px]" />
          <div className="relative mx-auto max-w-6xl px-5 pb-20 pt-36 sm:px-8 sm:pb-24 sm:pt-48">
            <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_.95fr] lg:gap-16">
              <div>
                <p data-hero-item className="inline-flex items-center gap-2.5 rounded-full border border-[var(--line)] bg-white px-4 py-2 text-sm font-medium text-[var(--muted)]">
                  <span aria-hidden className="live-dot h-2 w-2 rounded-full bg-[var(--accent)]" />
                  Senior Software Engineer, Cairo<span className="hidden sm:inline">{", remote worldwide"}</span>
                </p>
                <h1 data-hero-item className="mt-7 text-[clamp(2.7rem,7.5vw,4.6rem)] font-semibold leading-[1.04] tracking-[-0.03em]">
                  I build AI agents that work in production.
                </h1>
                <p data-hero-item className="mt-6 max-w-xl text-lg leading-relaxed text-[var(--muted)] sm:text-xl">
                  I am Mohamed Azab, a full-stack engineer with 4+ years of experience.
                  I have shipped MCP servers with 140+ typed tools and a voice AI hiring platform used by enterprise clients.
                </p>
                <div data-hero-item className="mt-9 flex flex-wrap gap-3">
                  <a href="#work" className="btn btn-dark px-7">View my work</a>
                  <Link href="/resume" className="btn btn-light px-7">Resume</Link>
                </div>
                <p data-hero-item className="mt-7 text-sm text-[var(--faint)]">
                  <a className="inline-flex min-h-11 items-center font-medium text-[var(--muted)] underline-offset-4 hover:text-[var(--ink)] hover:underline" href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
                  <span aria-hidden className="mx-2">/</span>
                  <a className="inline-flex min-h-11 items-center font-medium text-[var(--muted)] underline-offset-4 hover:text-[var(--ink)] hover:underline" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
                  <span aria-hidden className="mx-2">/</span>
                  <a className="inline-flex min-h-11 items-center font-medium text-[var(--muted)] underline-offset-4 hover:text-[var(--ink)] hover:underline" href={`mailto:${profile.email}`}>Email</a>
                </p>
              </div>
              <div data-hero-visual className="float-slow">
                <AgentCard />
              </div>
            </div>

            <dl className="mt-20 grid grid-cols-2 gap-x-6 gap-y-10 border-t border-[var(--line)] pt-10 lg:grid-cols-4">
              {stats.map((s) => (
                <div key={s.label} data-reveal>
                  <dd className="text-[clamp(2.2rem,5vw,3.2rem)] font-semibold tracking-tight">
                    <span data-count={s.value}>0</span><span className="text-[var(--accent)]">{s.suffix}</span>
                  </dd>
                  <dt className="mt-1.5 max-w-[15rem] text-[15px] leading-relaxed text-[var(--muted)]">{s.label}</dt>
                </div>
              ))}
            </dl>
          </div>

          <div aria-hidden className="marquee-wrap relative overflow-hidden border-y border-[var(--line)] bg-white py-4">
            <div className="marquee-track flex w-max gap-10 pr-10">
              {[...stackRow, ...stackRow].map((s, i) => (
                <span key={i} className="flex items-center gap-10 whitespace-nowrap text-[15px] font-medium text-[var(--faint)]">
                  {s}<span className="h-1 w-1 rounded-full bg-[#c9cdc9]" />
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Work */}
        <section id="work" className="mx-auto max-w-6xl scroll-mt-28 px-5 py-24 sm:px-8 sm:py-32">
          <SectionHead label="Selected work" title="Projects I have shipped"
            intro="Four projects that show the kind of work I do. Open each one for the full story and the results." />
          <CaseStudies />
          <p data-reveal className="mt-10 text-[15px] leading-relaxed text-[var(--muted)]">
            Most production work is in private company repositories. Public code, including this site, is on{" "}
            <a className="inline-flex min-h-11 items-center font-medium text-[var(--ink)] underline underline-offset-4" href={profile.github} target="_blank" rel="noreferrer">github.com/iamazab</a>.
          </p>
        </section>

        {/* Skills */}
        <section id="skills" className="scroll-mt-28 border-y border-[var(--line)] bg-[#f4f5f2]">
          <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-32">
            <SectionHead label="Skills" title="What I work with" />
            <ExpertiseGrid />
          </div>
        </section>

        {/* Experience */}
        <section id="experience" className="mx-auto max-w-6xl scroll-mt-28 px-5 py-24 sm:px-8 sm:py-32">
          <SectionHead label="Experience" title="Where I have worked" />
          <ol className="overflow-hidden rounded-3xl border border-[var(--line)] bg-white">
            {timeline.map((t) => (
              <li key={`${t.org}-${t.period}`} data-reveal className="exp-row grid gap-2 border-b border-[var(--line)] px-6 py-8 last:border-b-0 sm:grid-cols-[200px_1fr] sm:gap-10 sm:px-10">
                <p className="text-sm font-medium text-[var(--faint)]">{t.period}</p>
                <div>
                  <h3 className="text-lg font-semibold tracking-tight">{t.role} <span className="font-normal text-[var(--muted)]">at {t.org}</span></h3>
                  <p className="mt-0.5 text-sm text-[var(--faint)]">{t.place}</p>
                  <p className="mt-3 max-w-2xl leading-relaxed text-[var(--muted)]">{t.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* About */}
        <section id="about" className="scroll-mt-28 border-y border-[var(--line)] bg-[#f4f5f2]">
          <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-32">
            <SectionHead label="About" title="A bit about me" />
            <div className="grid gap-12 lg:grid-cols-[1.1fr_.9fr] lg:gap-16">
              <div data-reveal className="space-y-5 text-lg leading-relaxed text-[var(--muted)]">
                <p>
                  Most people call me <strong className="font-semibold text-[var(--ink)]">Max</strong>.
                  I have spent 4+ years building production systems for hiring, revenue intelligence,
                  creator platforms and commerce. I currently work as a Senior Software Engineer at Hivemind AI.
                </p>
                <p>
                  My focus is the layer between LLMs and real systems: MCP servers, typed tool contracts,
                  structured outputs, and human approval flows. I also build live voice interviews,
                  multi-tenant backends, and frontends that are fast and accessible.
                </p>
                <p>I speak Arabic natively and English professionally, with elementary French and Spanish.</p>
                <div className="grid gap-4 pt-4 sm:grid-cols-2">
                  {principles.map((p) => (
                    <article key={p.title} className="card card-hover p-6">
                      <h3 className="font-semibold tracking-tight">{p.title}</h3>
                      <p className="mt-2 text-[15px] leading-relaxed text-[var(--muted)]">{p.text}</p>
                    </article>
                  ))}
                </div>
              </div>
              <aside data-reveal className="card h-fit p-7 sm:p-9">
                <h3 className="text-lg font-semibold tracking-tight">Quick facts</h3>
                <dl className="mt-6 space-y-0 text-[15px]">
                  {[
                    ["Based in", "Cairo, Egypt"],
                    ["Working", "Remote, worldwide"],
                    ["Focus", "AI agents, MCP, full-stack TypeScript"],
                    ["Education", "B.Sc. Computer Science, Menofia University"],
                    ["Languages", "Arabic, English, French, Spanish"],
                    ["Certifications", "Udacity React and Web Development, 2022"],
                  ].map(([k, v]) => (
                    <div key={k} className="flex flex-col gap-0.5 border-b border-[var(--line)] py-4 last:border-0 min-[440px]:flex-row min-[440px]:items-baseline min-[440px]:justify-between min-[440px]:gap-8">
                      <dt className="shrink-0 text-[var(--faint)]">{k}</dt>
                      <dd className="font-medium min-[440px]:text-right">{v}</dd>
                    </div>
                  ))}
                </dl>
                <Link href="/resume" className="btn btn-dark mt-7 w-full px-6">View or download resume</Link>
              </aside>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="scroll-mt-28 bg-[var(--dark)] text-white">
          <div className="relative mx-auto max-w-6xl overflow-hidden px-5 py-24 sm:px-8 sm:py-32">
            <div aria-hidden className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-[#0d7a5f] opacity-25 blur-[120px]" />
            <div className="relative">
              <p data-reveal className="flex items-center gap-3 text-[13px] font-semibold uppercase tracking-[0.14em] text-[#5fc9ae]">
                <span aria-hidden className="h-px w-8 bg-[#5fc9ae]" />
                Contact
              </p>
              <h2 data-reveal className="mt-5 max-w-2xl text-[clamp(2.2rem,6vw,3.6rem)] font-semibold leading-[1.06] tracking-tight">
                Let us build something reliable.
              </h2>
              <p data-reveal className="mt-5 max-w-xl text-lg leading-relaxed text-white/65">
                If you are hiring, or building an AI product that needs agent tooling you can trust,
                send me an email. I reply to recruiters, hiring managers and clients.
              </p>
              <div data-reveal className="mt-10 flex flex-wrap gap-3">
                <a href={`mailto:${profile.email}`} className="btn bg-white px-7 text-[var(--ink)] hover:bg-[#e9ebe7]">Send email</a>
                <CopyEmail dark />
                <a href={profile.linkedin} target="_blank" rel="noreferrer" className="btn border border-white/25 bg-white/5 px-7 text-white hover:bg-white/10">LinkedIn</a>
                <a href={profile.github} target="_blank" rel="noreferrer" className="btn border border-white/25 bg-white/5 px-7 text-white hover:bg-white/10">GitHub</a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[var(--dark)] text-white/50">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-2 border-t border-white/10 px-5 py-8 text-sm sm:flex-row sm:items-center sm:px-8">
          <p>Copyright {new Date().getFullYear()} Mohamed Azab, Cairo, Egypt</p>
          <p>Built with Next.js and TypeScript</p>
          <a href="#top" className="inline-flex min-h-11 items-center text-white/70 transition-colors hover:text-white">Back to top</a>
        </div>
      </footer>
    </>
  );
}
