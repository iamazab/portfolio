export const profile = {
  name: "Mohamed Azab",
  short: "Max",
  role: "Senior Software Engineer",
  location: "Cairo, Egypt. Remote worldwide.",
  email: "mouu7amed@gmail.com",
  github: "https://github.com/iamazab",
  linkedin: "https://linkedin.com/in/iamazab",
  summary:
    "Full-stack engineer with four years of experience building production software for hiring, marketing and commerce teams. I build the part of an AI product that connects the model to real systems, and I make sure a person stays in control of what it changes.",
};

export const stats = [
  { value: 140, suffix: "+", label: "Tools built into one marketing product" },
  { value: 25, suffix: "+", label: "AI tools built for a hiring platform" },
  { value: 60, suffix: "%", label: "Faster API responses at RocketDevs (up to)" },
  { value: 40, suffix: "%+", label: "Faster server response on Hivemind's busiest pages" },
];

export const cases = [
  {
    id: "01",
    plate: "approval",
    title: "Hiring tools for AI agents",
    org: "Hivemind AI",
    period: "2025 to present",
    tag: "AI agents, human approval",
    headline:
      "An agent can prepare an assessment or a hiring pipeline from a plain request, but nothing reaches the database until a person approves it.",
    body: "I built a server that gives AI agents 25+ typed tools for hiring work. Every change is staged, shown as a preview, and only committed when a human approves it. Agents can draft as much as they like, and production data stays under human control.",
    points: [
      "25+ typed tools with checked, structured outputs",
      "Stage, preview and approve before any database write",
      "A record of every decision: model, prompt and override",
      "A human review step for automated rejections in the EU and UK",
    ],
    stack: ["TypeScript", "MCP", "OpenAI API", "Redis", "Hasura", "PostgreSQL"],
    metric: "25+ tools, every write approved by a person",
  },
  {
    id: "02",
    plate: "sources",
    title: "One place for marketing data",
    org: "RocketDevs",
    period: "2023 to 2025",
    tag: "Marketing data, integrations",
    headline:
      "A product that pulls advertising and analytics data from nine platforms into one place, so a team can see what is working without opening nine dashboards.",
    body: "I built the data layer for a revenue intelligence product: 140 typed tools covering Google Ads, GA4, Search Console, Tag Manager, Meta Ads, Reddit Ads, PostHog, Semrush and Microsoft Clarity. A sync pipeline keeps the numbers current, and a rewrite of the slowest queries cut response times by up to 60%.",
    points: [
      "140 tools across nine advertising and analytics platforms",
      "A sync pipeline that keeps the numbers current",
      "Response times cut by up to 60% through batching and caching",
      "Ad clicks connected back to the reports that explain them",
    ],
    stack: ["TypeScript", "Node.js", "GraphQL", "Hasura", "AWS Lambda", "Turso"],
    metric: "140 tools, responses up to 60% faster",
  },
  {
    id: "03",
    plate: "voice",
    title: "Interviews run by voice AI",
    org: "Hivemind AI",
    period: "2025 to present",
    tag: "Voice AI, hiring",
    headline:
      "Candidates are interviewed by voice AI, the conversation is transcribed as it happens, and every answer is scored the same way.",
    body: "I built core features of a hiring platform used by several enterprise clients: live voice interviews, candidate pipelines, skills assessments and a node-based builder for hiring steps. The platform scores UK public sector candidates on the Civil Service scale, and the candidate pages meet WCAG 2.2 AA.",
    points: [
      "Live voice interviews with real-time transcription",
      "One workspace per client, with access control",
      "Server response 40%+ faster on the busiest routes",
      "Candidate pages that pass WCAG 2.2 AA",
      "Retries and recovery so an outage does not strand a candidate",
    ],
    stack: ["Next.js", "React", "Express", "VAPI", "PostgreSQL", "AWS Lambda"],
    metric: "Used by enterprise clients, 40%+ faster server response",
  },
  {
    id: "04",
    plate: "booking",
    title: "Booking and payments for creators",
    org: "Creatorfy and Bit68",
    period: "2022 to 2024",
    tag: "Payments, booking, design systems",
    headline:
      "Booking, payments and dashboards for people who sell their time and work online, launched with no blocking issues.",
    body: "At Creatorfy I built the Stripe and Streamlabs connection flows, a booking calendar that handles time zones and daily limits correctly, and the dashboards creators use every day. At Bit68 I delivered more than five production sites for e-commerce, SaaS and marketing clients, and built a shared component library that made new interfaces 40% faster to build.",
    points: [
      "Stripe and Streamlabs connect and disconnect flows",
      "A booking calendar that handles time zones and daily limits",
      "More than five production sites delivered",
      "A shared component library that cut UI setup time by 40%",
    ],
    stack: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Stripe"],
    metric: "5+ products shipped",
  },
];

export const timeline = [
  {
    period: "Mar 2025 to present",
    role: "Senior Software Engineer",
    org: "Hivemind AI",
    place: "Remote",
    text: "AI hiring platform and the tools its agents use. Voice interviews, UK public sector scoring, accessibility, and reliability work across more than 20 serverless functions.",
  },
  {
    period: "Jun 2023 to Feb 2025",
    role: "Software Engineer",
    org: "RocketDevs",
    place: "Remote",
    text: "Built the data layer behind a marketing intelligence product, cut response times by up to 60%, and mentored junior engineers across four product teams.",
  },
  {
    period: "Oct 2022 to Mar 2024",
    role: "Frontend Developer",
    org: "Creatorfy",
    place: "Remote",
    text: "Booking, payments and dashboards for a creator platform. Every critical defect was cleared before launch week.",
  },
  {
    period: "May 2023 to Feb 2024",
    role: "Frontend Engineer",
    org: "Bit68",
    place: "Cairo, part-time",
    text: "More than five production sites for e-commerce, SaaS and marketing clients, plus a shared component library that client projects adopted.",
  },
  {
    period: "2016 to 2020",
    role: "B.Sc. Computer Science",
    org: "Menofia University",
    place: "Egypt",
    text: "Computer science degree, followed by Udacity React and web development nanodegrees in 2022.",
  },
];

export const expertise = [
  {
    key: "agents",
    label: "AI products",
    blurb: "AI features that are safe to put in front of customers: clear limits, checked outputs, and a person approving anything that changes real data.",
    items: ["MCP server design", "Tool and function calling", "OpenAI API", "VAPI voice AI", "Structured output", "Human approval flows", "Audit records"],
  },
  {
    key: "frontend",
    label: "Web interfaces",
    blurb: "Fast, accessible screens that hold up on a phone. Tested with real devices, a keyboard and a screen reader.",
    items: ["React", "Next.js App Router", "Server Components and streaming", "TypeScript", "Tailwind CSS", "Radix UI and shadcn/ui", "Recharts", "TanStack Table", "WCAG 2.2 AA"],
  },
  {
    key: "backend",
    label: "Servers and data",
    blurb: "Multi-tenant backends with proper access control, and pipelines that recover on their own instead of leaving people stuck.",
    items: ["Node.js", "Express", "GraphQL and Hasura", "REST and WebSockets", "PostgreSQL", "Redis", "Supabase RLS", "OAuth 2.0", "Webhooks"],
  },
  {
    key: "cloud",
    label: "Cloud and quality",
    blurb: "Serverless where it fits, monitoring that points at the next step, and tests that run before anything ships.",
    items: ["AWS Lambda", "Docker", "Vercel", "CI/CD", "Jest", "Playwright", "axe accessibility checks", "Lighthouse and Core Web Vitals"],
  },
];

export const principles = [
  {
    title: "A person stays in control",
    text: "Anything an agent changes in production goes through a preview and a human approval. Autonomy without a record of what happened just breaks things faster.",
  },
  {
    title: "Clear contracts",
    text: "An AI model is only as reliable as the instructions and data you give it. Typed inputs, structured outputs, and errors it can recover from.",
  },
  {
    title: "Measure, then improve",
    text: "The 40 to 60% speed gains came from profiling first, then fixing the actual bottleneck rather than guessing.",
  },
  {
    title: "Accessibility is correctness",
    text: "If someone using a screen reader cannot finish an application, that is a bug, not a nice-to-have.",
  },
];

export const sections = [
  { id: "work", num: "01", label: "Work", note: "Four projects, 2022 to now" },
  { id: "skills", num: "02", label: "Skills", note: "What I work in" },
  { id: "about", num: "03", label: "About", note: "Cairo, remote worldwide" },
  { id: "contact", num: "04", label: "Contact", note: "Open to work" },
] as const;
