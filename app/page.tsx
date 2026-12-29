import Link from "next/link";
import { principles, profile, stats, timeline } from "@/lib/data";
import { CaseStudies, CopyEmail, ExpertiseTabs, MotionSystem } from "@/components/Experience";
import ToolGraph from "@/components/HeroGraph";

function SectionHead({ label, title, intro }: { label: string; title: string; intro?: string }) {
  return (
    <div data-reveal className="mb-10 sm:mb-14">
      <p className="text-sm font-medium text-[var(--accent)]">{label}</p>
      <span aria-hidden className="section-rule" />
      <h2 className="mt-2 max-w-3xl text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h2>
      {intro ? <p className="mt-3 max-w-2xl leading-relaxed text-[var(--muted)]">{intro}</p> : null}
    </div>
  );
}

const btnPrimary = "btn rounded-lg bg-[var(--ink)] px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-[#2a2e35]";
const btnSecondary = "btn rounded-lg border border-[var(--line)] bg-white px-5 py-3 text-sm font-medium transition-colors hover:border-[#b9beb9]";

export default function Home() {
  return (
    <>
      <MotionSystem />
      <a href="#work" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:rounded-lg focus:bg-[var(--accent)] focus:px-4 focus:py-2 focus:text-white">
        Skip to work
      </a>

      <header data-nav data-scrolled="false" className="no-print fixed inset-x-0 top-0 z-50 border-b border-[var(--line)] bg-[#fafaf8]/90 backdrop-blur">
        <nav aria-label="Primary" className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
          <a href="#top" className="text-base font-semibold tracking-tight">Mohamed Azab</a>
          <ul className="hidden items-center gap-7 text-sm text-[var(--muted)] md:flex">
            {[["Work", "#work", "work"], ["Skills", "#expertise", "expertise"], ["Experience", "#timeline", "timeline"], ["About", "#about", "about"]].map(([l, h, id]) => (
              <li key={h}><a data-nav-link={id} data-active="false" className="nav-link transition-colors hover:text-[var(--ink)]" href={h}>{l}</a></li>
            ))}
          </ul>
          <div className="flex items-center gap-2">
            <Link href="/resume" className="btn hidden rounded-lg border border-[var(--line)] bg-white px-4 py-2 text-sm font-medium transition-colors hover:border-[#b9beb9] sm:block">Resume</Link>
            <a href="#contact" className="btn rounded-lg bg-[var(--ink)] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#2a2e35]">Contact</a>
          </div>
        </nav>
        <div aria-hidden className="scroll-progress h-[2px] bg-[var(--accent)]" />
      </header>

      <main id="top">
        <section data-hero className="relative mx-auto max-w-6xl px-5 pb-16 pt-32 sm:px-8 sm:pb-20 sm:pt-40">
          <div aria-hidden data-parallax="70" className="hero-glow -left-32 top-16 h-72 w-72 bg-[#99f6e4] opacity-50" />
          <div aria-hidden data-parallax="110" className="hero-glow -right-24 top-64 h-80 w-80 bg-[#dbeafe] opacity-60" />
          <div className="relative grid items-center gap-12 lg:grid-cols-[1.15fr_.85fr]">
            <div data-hero-title>
              <p data-hero-item className="text-sm font-medium text-[var(--accent)]">Senior Software Engineer, based in Cairo, working remotely</p>
              <h1 data-hero-item className="mt-4 text-5xl font-semibold leading-[1.05] tracking-tight sm:text-6xl">
                Mohamed Azab
              </h1>
              <p data-hero-item className="mt-3 text-2xl font-normal leading-snug text-[var(--muted)] sm:text-3xl">
                I build AI agent tools and full-stack products.
              </p>
              <p data-hero-item className="mt-6 max-w-xl text-lg leading-relaxed text-[var(--muted)]">
                For the past 4+ years I have shipped production systems in hiring, revenue intelligence and commerce.
                My recent work includes MCP servers with 140+ typed tools and a voice AI hiring platform used by enterprise clients.
                Every agent write goes through human approval before it reaches the database.
              </p>
              <div data-hero-item className="mt-8 flex flex-wrap gap-3">
                <a href="#work" className={btnPrimary}>View my work</a>
                <Link href="/resume" className={btnSecondary}>Resume</Link>
                <a href={profile.github} target="_blank" rel="noreferrer" className={btnSecondary}>GitHub</a>
                <a href={profile.linkedin} target="_blank" rel="noreferrer" className={btnSecondary}>LinkedIn</a>
              </div>
            </div>
            <div data-hero-visual className="relative mx-auto aspect-square w-full max-w-[340px] sm:max-w-[440px]">
              <div aria-hidden className="absolute inset-0 rounded-[28px] border border-[var(--line)] bg-white/70 shadow-[0_30px_70px_rgba(21,24,29,0.1)] backdrop-blur" />
              <div aria-hidden className="absolute inset-4 sm:inset-6">
                <ToolGraph />
              </div>
              <p className="float-chip absolute -left-2 top-8 rounded-full border border-[var(--line)] bg-white px-3.5 py-2 text-xs font-semibold sm:-left-6">
                140+ MCP tools shipped
              </p>
              <p className="float-chip float-chip-late absolute -right-2 bottom-10 rounded-full border border-[var(--line)] bg-white px-3.5 py-2 text-xs font-semibold sm:-right-5">
                Human approval on every write
              </p>
            </div>
          </div>

          <dl className="relative mt-16 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} data-reveal className="stat-card rounded-2xl border border-[var(--line)] bg-white p-5 sm:p-6">
                <dd className="text-4xl font-semibold tracking-tight sm:text-5xl">
                  <span data-count={s.value}>0</span><span className="text-[var(--accent)]">{s.suffix}</span>
                </dd>
                <dt className="mt-2 max-w-[16rem] text-sm leading-relaxed text-[var(--muted)]">{s.label}</dt>
              </div>
            ))}
          </dl>
        </section>

        <section id="work" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-16 sm:px-8 sm:py-20">
          <SectionHead label="Selected work" title="Projects" intro="Four projects that show the kind of work I do. Open each one for details, results and the stack used." />
          <CaseStudies />
          <p data-reveal className="mt-8 max-w-2xl text-sm leading-relaxed text-[var(--muted)]">
            Most of my production work is in private company repositories. Public code, including this site, is on{" "}
            <a className="font-medium text-[var(--ink)] underline underline-offset-4" href={profile.github} target="_blank" rel="noreferrer">github.com/iamazab</a>.
          </p>
        </section>

        <section id="expertise" className="scroll-mt-24 border-y border-[var(--line)] bg-white">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
            <SectionHead label="Skills" title="What I work with" />
            <ExpertiseTabs />
          </div>
        </section>

        <section aria-label="How I work" className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
          <SectionHead label="How I work" title="A few rules I follow" />
          <div className="grid gap-4 md:grid-cols-2">
            {principles.map((p) => (
              <article key={p.title} data-reveal className="lift rounded-xl border border-[var(--line)] bg-white p-6 sm:p-8">
                <h3 className="text-lg font-semibold">{p.title}</h3>
                <p className="mt-2 leading-relaxed text-[var(--muted)]">{p.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="timeline" className="scroll-mt-24 border-y border-[var(--line)] bg-white">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
            <SectionHead label="Experience" title="Career history" />
            <div data-timeline className="relative pl-8 sm:pl-10">
              <div aria-hidden className="timeline-line"><div className="timeline-fill" /></div>
            <ol className="divide-y divide-[var(--line)] border-y border-[var(--line)]">
              {timeline.map((t) => (
                <li key={`${t.org}-${t.period}`} data-reveal className="relative grid gap-2 py-7 sm:grid-cols-[190px_1fr] sm:gap-8">
                  <span aria-hidden className="timeline-dot -ml-8 sm:-ml-10" />
                  <p className="text-sm text-[var(--muted)]">{t.period}</p>
                  <div>
                    <h3 className="text-lg font-semibold">{t.role}, {t.org}</h3>
                    <p className="mt-0.5 text-sm text-[var(--muted)]">{t.place}</p>
                    <p className="mt-2 max-w-2xl leading-relaxed text-[var(--muted)]">{t.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            </div>
          </div>
        </section>

        <section id="about" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-16 sm:px-8 sm:py-20">
          <SectionHead label="About" title="About me" />
          <div className="grid gap-10 lg:grid-cols-[1.15fr_.85fr]">
            <div data-reveal className="space-y-5 text-lg leading-relaxed text-[var(--muted)]">
              <p>
                I am Mohamed Azab. Most people call me <strong className="font-semibold text-[var(--ink)]">Max</strong>.
                I have spent 4+ years building production SaaS and B2B systems for hiring, revenue intelligence,
                creator platforms and commerce. I currently work as a Senior Software Engineer at Hivemind AI.
              </p>
              <p>
                My focus is the layer between LLMs and real systems: MCP servers, typed tool contracts, structured
                outputs, and human approval flows. I also build live voice interviews, multi-tenant backends, and
                frontends that are fast and accessible.
              </p>
              <p>
                I speak Arabic natively and English professionally. I also have elementary French and Spanish.
              </p>
            </div>
            <aside data-reveal className="lift h-fit rounded-xl border border-[var(--line)] bg-white p-6 sm:p-8">
              <h3 className="text-base font-semibold">Quick facts</h3>
              <dl className="mt-5 space-y-4 text-sm">
                {[
                  ["Based in", "Cairo, Egypt"],
                  ["Working", "Remote, worldwide"],
                  ["Focus", "AI agents, MCP, full-stack TypeScript"],
                  ["Education", "B.Sc. Computer Science, Menofia University"],
                  ["Languages", "Arabic, English, French, Spanish"],
                  ["Certifications", "Udacity React and Web Development (2022)"],
                ].map(([k, v]) => (
                  <div key={k} className="flex justify-between gap-6 border-b border-[var(--line)] pb-4 last:border-0 last:pb-0">
                    <dt className="text-[var(--muted)]">{k}</dt>
                    <dd className="text-right font-medium">{v}</dd>
                  </div>
                ))}
              </dl>
              <Link href="/resume" className="btn mt-7 block rounded-lg bg-[var(--ink)] px-5 py-3 text-center text-sm font-medium text-white transition-colors hover:bg-[#2a2e35]">
                View or download resume
              </Link>
            </aside>
          </div>
        </section>

        <section id="contact" className="relative overflow-hidden border-t border-[var(--line)] bg-white px-5 py-16 sm:px-8 sm:py-24">
          <div aria-hidden data-parallax="80" className="hero-glow -right-20 top-0 h-64 w-64 bg-[#99f6e4] opacity-40" />
          <div className="relative mx-auto max-w-6xl">
            <p data-reveal className="text-sm font-medium text-[var(--accent)]">Contact</p>
            <h2 data-reveal className="mt-2 max-w-2xl text-3xl font-semibold tracking-tight sm:text-4xl">
              Get in touch
            </h2>
            <p data-reveal className="mt-4 max-w-xl leading-relaxed text-[var(--muted)]">
              If you are hiring, or building an AI product that needs reliable agent tooling, send me an email.
              I reply to recruiters, hiring managers and clients.
            </p>
            <div data-reveal className="mt-8 flex flex-wrap items-center gap-3">
              <CopyEmail />
              <a href={`mailto:${profile.email}`} className={btnPrimary}>Send email</a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" className={btnSecondary}>LinkedIn</a>
              <a href={profile.github} target="_blank" rel="noreferrer" className={btnSecondary}>GitHub</a>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[var(--line)] px-5 py-8 sm:px-8">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 text-sm text-[var(--muted)]">
          <p>Copyright {new Date().getFullYear()} Mohamed Azab, Cairo, Egypt</p>
          <p>Built with Next.js and TypeScript</p>
          <a href="#top" className="transition-colors hover:text-[var(--ink)]">Back to top</a>
        </div>
      </footer>
    </>
  );
}
