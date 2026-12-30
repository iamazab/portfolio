import type { Metadata } from "next";
import Link from "next/link";
import { cases, profile, timeline } from "@/lib/data";
import PrintButton from "./PrintButton";

export const metadata: Metadata = {
  title: "Resume, Mohamed Azab",
  description: "Resume of Mohamed Azab, Senior Software Engineer working on AI agents and MCP. Based in Cairo, Egypt, working remotely.",
  alternates: { canonical: "/resume" },
};

const skills = [
  ["Languages", "TypeScript, JavaScript, Python, SQL, Java, C++"],
  ["AI and agents", "MCP server design, LLM tool and function calling, OpenAI API, VAPI, prompt engineering, structured output, human approval workflows"],
  ["Frontend", "React, Next.js (App Router, Server Components, streaming), Tailwind CSS, Radix UI, shadcn/ui, Recharts, TanStack Table, WCAG"],
  ["Backend", "Node.js, Express, GraphQL, Hasura, REST, WebSockets, webhooks, OAuth 2.0, multi-tenant architecture, RBAC"],
  ["Data", "PostgreSQL, Supabase (RLS), Redis, Turso/libSQL, MySQL, MongoDB, Firestore"],
  ["Cloud and tooling", "AWS Lambda, Docker, Vercel, Git/GitHub, CI/CD, Jest, Playwright, axe, Lighthouse"],
];

export default function ResumePage() {
  return (
    <main className="mx-auto max-w-[880px] px-5 pb-24 pt-8 sm:px-10 sm:pt-12">
      <div className="no-print mb-12 flex items-center justify-between gap-3">
        <Link href="/" className="mono inline-flex min-h-11 items-center gap-2 text-[var(--ink-2)] hover:text-[var(--ink)]">
          <span aria-hidden>&larr;</span> Back
        </Link>
        <PrintButton />
      </div>

      <header className="border-b border-[var(--line)] pb-9">
        <p className="mono text-[var(--ink-3)]">Resume</p>
        <h1 className="display mt-3 text-[clamp(2.3rem,6.5vw,3.4rem)]">Mohamed Azab</h1>
        <p className="mt-3 text-[15px] text-[var(--ink-2)]">{profile.role}</p>
        <p className="mt-4 flex flex-wrap gap-x-3 gap-y-1 text-[14px] text-[var(--ink-2)]">
          <span>Cairo, Egypt</span>
          <span aria-hidden className="text-[var(--ink-3)]">/</span>
          <a className="underline" href={`mailto:${profile.email}`}>{profile.email}</a>
          <span aria-hidden className="text-[var(--ink-3)]">/</span>
          <a className="underline" href={profile.linkedin}>linkedin.com/in/iamazab</a>
          <span aria-hidden className="text-[var(--ink-3)]">/</span>
          <a className="underline" href={profile.github}>github.com/iamazab</a>
        </p>
        <p className="pretty mt-5 max-w-[70ch] leading-relaxed text-[var(--ink-2)]">
          {profile.summary} Response times on busy routes were cut by 40 to 60%. Available for remote roles.
        </p>
      </header>

      <section aria-label="Core skills" className="border-b border-[var(--line)] py-9">
        <h2 className="mono text-[var(--ink-3)]">Core skills</h2>
        <dl className="mt-5 grid gap-4 sm:grid-cols-2 sm:gap-x-10">
          {skills.map(([k, v]) => (
            <div key={k}>
              <dt className="text-[14px] font-medium">{k}</dt>
              <dd className="mt-1 text-[14px] leading-relaxed text-[var(--ink-2)]">{v}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-label="Experience" className="border-b border-[var(--line)] py-9">
        <h2 className="mono text-[var(--ink-3)]">Experience</h2>
        <div className="mt-6 space-y-7">
          {timeline.slice(0, 4).map((t) => (
            <article key={`${t.org}-${t.period}`} className="break-inside-avoid">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h3 className="text-[16px] font-medium">
                  {t.role}, {t.org}
                </h3>
                <p className="mono text-[var(--ink-3)]">{t.period} · {t.place}</p>
              </div>
              <p className="pretty mt-2 max-w-[72ch] text-[14.5px] leading-relaxed text-[var(--ink-2)]">{t.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section aria-label="Selected work" className="border-b border-[var(--line)] py-9">
        <h2 className="mono text-[var(--ink-3)]">Selected work</h2>
        <ul className="mt-5 space-y-4">
          {cases.map((c) => (
            <li key={c.id} className="break-inside-avoid text-[14.5px] leading-relaxed text-[var(--ink-2)]">
              <strong className="font-medium text-[var(--ink)]">
                {c.title} ({c.org}), {c.metric}.
              </strong>{" "}
              {c.headline}
            </li>
          ))}
        </ul>
      </section>

      <section aria-label="Education and languages" className="py-9">
        <h2 className="mono text-[var(--ink-3)]">Education and languages</h2>
        <p className="pretty mt-5 max-w-[72ch] text-[14.5px] leading-relaxed text-[var(--ink-2)]">
          B.Sc. Computer Science, Menofia University (2016 to 2020). React Development Cross-Skilling Nanodegree and Web
          Development Challenger Track, Udacity (2022). Arabic (native), English (professional), French and Spanish
          (elementary).
        </p>
      </section>
    </main>
  );
}
