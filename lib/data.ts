export const profile = {
  name: "Mohamed Azab",
  short: "Max",
  role: "Senior Software Engineer, AI Agents and MCP",
  location: "Cairo, Egypt. Remote worldwide.",
  email: "mouu7amed@gmail.com",
  github: "https://github.com/iamazab",
  linkedin: "https://linkedin.com/in/iamazab",
  summary:
    "Full-stack engineer with 4+ years of experience building production SaaS and B2B systems. My main focus is AI agent tooling. I have built Model Context Protocol servers with more than 140 typed tools, and an AI hiring platform with live voice interviews used by enterprise clients.",
};

export const stats = [
  { value: 140, suffix: "+", label: "Typed MCP tools shipped in Salesbrain" },
  { value: 25, suffix: "+", label: "Agent tools in the Hivemind MCP server" },
  { value: 60, suffix: "%", label: "API response time cut at RocketDevs" },
  { value: 40, suffix: "%+", label: "TTFB cut on Hivemind's busiest routes" },
];

export const cases = [
  {
    id: "01",
    title: "Hivemind MCP Server",
    org: "Hivemind AI",
    period: "2025 to present",
    tag: "AI agents, MCP, human approval",
    headline: "Agents can create assessments, hiring pipelines and reports from plain language requests. A person approves every write before it reaches the database.",
    body: "An MCP server with 25+ typed tools. Agents use the tools to prepare assessments, hiring pipelines and reports. A Redis-backed stage, preview and commit flow blocks every database write until a human approves it. Agents can draft freely, but they cannot change production data on their own.",
    points: [
      "25+ typed tools with structured JSON Schema outputs",
      "Stage, preview and commit approval flow backed by Redis",
      "Records for review: model, prompt hash and override history",
      "Human review hold for automated rejections in the EU and UK",
    ],
    stack: ["TypeScript", "MCP", "OpenAI API", "Redis", "Hasura", "PostgreSQL"],
    metric: "25+ tools",
  },
  {
    id: "02",
    title: "Salesbrain",
    org: "RocketDevs",
    period: "2023 to 2025",
    tag: "Revenue intelligence, MCP, integrations",
    headline: "One API for agents across nine marketing and analytics platforms.",
    body: "A revenue intelligence platform delivered as an MCP server with 140+ typed tools. It connects Google Ads, GA4, Search Console, Tag Manager, Meta Ads, Reddit Ads, PostHog, Semrush and Microsoft Clarity. A sync pipeline from Lark Bitable to Turso runs on AWS Lambda with signed webhooks. It removed rate limit bottlenecks and made funnel queries run in under a second.",
    points: [
      "140+ typed tools across 9 ad and analytics platforms",
      "Signed webhook sync pipeline on AWS Lambda",
      "API response times cut by up to 60% through batching, caching and field projection",
      "Lead attribution linking Meta and Reddit pixel events to dashboards",
    ],
    stack: ["TypeScript", "Node.js", "GraphQL", "Hasura", "AWS Lambda", "Turso / libSQL"],
    metric: "140+ tools",
  },
  {
    id: "03",
    title: "AI Voice Hiring Platform",
    org: "Hivemind AI",
    period: "2025 to present",
    tag: "Voice AI, SaaS, accessibility",
    headline: "Live voice interviews with real-time transcription and structured scoring.",
    body: "Core features of an AI recruiting platform built with Next.js, Express, Hasura, PostgreSQL and more than 20 AWS Lambdas. It is used in production by several enterprise clients. Features include voice interviews with OpenAI and VAPI, candidate pipelines, skills assessments and a node-based pipeline builder. It also includes UK public sector scoring on the Civil Service Success Profiles scale from 1 to 7, and candidate pages that meet WCAG 2.2 AA.",
    points: [
      "Live voice interviews with real-time transcription using VAPI and OpenAI",
      "Multi-tenant backend with per-account access control",
      "TTFB cut by more than 40% with Server Components and streaming",
      "WCAG 2.2 AA, with axe checks in CI and keyboard and screen reader fixes",
      "Retries, backoff and idempotency so outages do not strand candidates",
    ],
    stack: ["Next.js", "React", "Express", "VAPI", "PostgreSQL", "AWS Lambda"],
    metric: "40%+ faster TTFB",
  },
  {
    id: "04",
    title: "Creator and Commerce Platforms",
    org: "Creatorfy and Bit68",
    period: "2022 to 2024",
    tag: "Frontend, payments, design systems",
    headline: "Booking, payments and streaming features, launched with no blocking issues.",
    body: "React and Next.js interfaces for a creator experiences platform. This included Stripe and Streamlabs connect flows, availability with per-day appointment caps, a checkout calendar that handles time zones correctly, and creator dashboards. At Bit68 I delivered more than 5 production Next.js apps for e-commerce, SaaS and marketing, and introduced a shared component library that cut UI setup time by 40%.",
    points: [
      "Stripe account connect, disconnect and checkout flows",
      "Booking calendar with correct time zone handling and per-day caps",
      "More than 5 production Next.js applications delivered",
      "Shared React and Tailwind library that made UI setup 40% faster",
    ],
    stack: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Stripe"],
    metric: "5+ apps shipped",
  },
];

export const timeline = [
  {
    period: "Mar 2025 to present",
    role: "Senior Software Engineer",
    org: "Hivemind AI",
    place: "Remote",
    text: "AI recruiting platform, MCP server with human approval for writes, voice interviews, UK public sector scoring, accessibility and reliability work across more than 20 Lambdas.",
  },
  {
    period: "Jun 2023 to Feb 2025",
    role: "Software Engineer",
    org: "RocketDevs",
    place: "Remote",
    text: "Built Salesbrain with 140+ MCP tools, lead attribution and sync pipelines. Mentored junior engineers and improved review and testing standards across more than 4 product teams.",
  },
  {
    period: "Oct 2022 to Mar 2024",
    role: "Frontend Developer",
    org: "Creatorfy",
    place: "Remote",
    text: "Core flows for a creator platform, Stripe and Streamlabs integrations, and a booking system. All critical defects were cleared before launch week.",
  },
  {
    period: "May 2023 to Feb 2024",
    role: "Frontend Engineer",
    org: "Bit68",
    place: "Cairo, part-time",
    text: "More than 5 production Next.js apps for e-commerce, SaaS and marketing. A shared component library was adopted across client projects.",
  },
  {
    period: "2016 to 2020",
    role: "B.Sc. Computer Science",
    org: "Menofia University",
    place: "Egypt",
    text: "Computer science degree, followed by Udacity React and Web Development nanodegrees in 2022.",
  },
];

export const expertise = [
  {
    key: "agents",
    label: "AI Agents and MCP",
    blurb: "Agent systems that are safe to run in production. Typed tools, structured output, and a person approving every important write.",
    items: ["MCP server design", "LLM tool and function calling", "OpenAI API", "VAPI voice AI", "Prompt engineering", "JSON Schema structured output", "Human approval workflows", "Records for review and audit"],
  },
  {
    key: "frontend",
    label: "Frontend",
    blurb: "Interfaces checked with Core Web Vitals and keyboard navigation. Streaming and server components where they help. Accessible by default.",
    items: ["React", "Next.js App Router", "Server Components and streaming", "TypeScript", "Tailwind CSS", "Radix UI and shadcn/ui", "Recharts", "TanStack Table", "WCAG 2.2 AA"],
  },
  {
    key: "backend",
    label: "Backend and Data",
    blurb: "Multi-tenant APIs with role-based access, event pipelines, retries and idempotency. When something fails, the system recovers instead of leaving users stuck.",
    items: ["Node.js", "Express", "GraphQL and Hasura", "REST and WebSockets", "PostgreSQL", "Redis", "Supabase RLS", "OAuth 2.0", "Webhooks", "Multi-tenant architecture"],
  },
  {
    key: "cloud",
    label: "Cloud and Quality",
    blurb: "Serverless where it makes sense, monitoring that points to the next step, and tests that run before code is merged.",
    items: ["AWS Lambda", "Docker", "Vercel", "CI/CD", "Jest", "Playwright", "axe accessibility checks", "Lighthouse and Core Web Vitals"],
  },
];

export const principles = [
  { title: "A person approves agent writes", text: "Every agent write I ship goes through stage, preview and approval. Without a record of what happened, autonomy just breaks production faster." },
  { title: "Clear tool contracts", text: "An LLM is only as reliable as the contract you give it. Typed inputs, structured outputs, and errors the model can recover from." },
  { title: "Measure before optimizing", text: "Response time cuts of 40 to 60% came from profiling first, then batching, caching, field projection and streaming." },
  { title: "Accessibility is part of correctness", text: "If a screen reader cannot complete a CV upload, that is a bug. WCAG 2.2 AA, axe in CI, and keyboard paths tested like APIs." },
];
