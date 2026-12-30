import type { Metadata } from "next";
import Link from "next/link";
import { cases, profile, timeline } from "@/lib/data";
import PrintButton from "./PrintButton";

export const metadata: Metadata = {
  title: "Resume, Mohamed Azab",
  description: "Resume of Mohamed Azab, Senior Software Engineer working on AI agents and MCP. Based in Cairo, Egypt, working remotely.",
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
    <main className="mx-auto max-w-4xl px-5 py-10 sm:px-10 sm:py-16">
      <div className="no-print mb-10 flex items-center justify-between gap-3">
        <Link href="/" className="inline-flex min-h-11 items-center whitespace-nowrap text-sm font-medium text-[var(--muted)] hover:text-[var(--ink)]">Back to portfolio</Link>
        <PrintButton />
      </div>

      <header className="border-b border-[var(--line)] pb-10">
        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">Mohamed Azab</h1>
        <p className="mt-3 text-base text-[var(--muted)]">{profile.role}</p>
        <p className="mt-4 text-sm leading-relaxed text-[var(--muted)] [overflow-wrap:anywhere]">
          Cairo, Egypt, <a className="underline underline-offset-4" href={`mailto:${profile.email}`}>{profile.email}</a>, {" "}
          <a className="underline underline-offset-4" href={profile.linkedin}>linkedin.com/in/iamazab</a>, {" "}
          <a className="underline underline-offset-4" href={profile.github}>github.com/iamazab</a>
        </p>
        <p className="mt-6 max-w-3xl leading-relaxed text-[var(--muted)]">{profile.summary} Response times on busy routes were cut by 40 to 60%. Available for remote roles.</p>
      </header>

      <section aria-label="Core skills" className="border-b border-[var(--line)] py-10">
        <h2 className="text-lg font-semibold">Core skills</h2>
        <dl className="mt-6 grid gap-5 sm:grid-cols-2">
          {skills.map(([k, v]) => (
            <div key={k}>
              <dt className="font-semibold">{k}</dt>
              <dd className="mt-1 text-sm leading-relaxed text-[var(--muted)]">{v}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-label="Experience" className="border-b border-[var(--line)] py-10">
        <h2 className="text-lg font-semibold">Experience</h2>
        <div className="mt-8 space-y-10">
          {timeline.slice(0, 4).map((t) => (
            <article key={`${t.org}-${t.period}`}>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-lg font-semibold">{t.role}, {t.org}</h3>
                <p className="text-sm text-[var(--muted)]">{t.period}, {t.place}</p>
              </div>
              <p className="mt-3 leading-relaxed text-[var(--muted)]">{t.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section aria-label="Selected work" className="border-b border-[var(--line)] py-10">
        <h2 className="text-lg font-semibold">Selected work</h2>
        <ul className="mt-6 space-y-5">
          {cases.map((c) => (
            <li key={c.id} className="leading-relaxed text-[var(--muted)]">
              <strong className="font-semibold text-[var(--ink)]">{c.title} ({c.org}), {c.metric}.</strong> {c.headline}
            </li>
          ))}
        </ul>
      </section>

      <section aria-label="Education and languages" className="py-10">
        <h2 className="text-lg font-semibold">Education and languages</h2>
        <p className="mt-6 leading-relaxed text-[var(--muted)]">
          B.Sc. Computer Science, Menofia University (2016 to 2020). React Development Cross-Skilling Nanodegree and Web
          Development Challenger Track, Udacity (2022). Arabic (native), English (professional), French and Spanish (elementary).
        </p>
      </section>
    </main>
  );
}
