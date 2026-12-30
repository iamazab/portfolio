export const profile = {
  name: "Mohamed Azab",
  short: "Max",
  role: "Senior Software Engineer",
  location: "Cairo, Egypt. Remote worldwide.",
  email: "mouu7amed@gmail.com",
  github: "https://github.com/iamazab",
  linkedin: "https://linkedin.com/in/iamazab",
  summary:
    "I’ve spent 4+ years building software for hiring, marketing and commerce teams. At Hivemind AI I build voice interviews and tools that let recruiters review changes proposed by AI agents.",
};

type TimelineEntry = {
  kind: "work" | "education";
  period: string;
  role: string;
  org: string;
  place: string;
  text: string;
};

export const timeline = [
  {
    kind: "work",
    period: "Mar 2025 to present",
    role: "Senior Software Engineer",
    org: "Hivemind AI",
    place: "Remote",
    text: "AI hiring platform and the tools its agents use. Voice interviews, UK public sector scoring, accessibility, and reliability work across more than 20 serverless functions.",
  },
  {
    kind: "work",
    period: "Jun 2023 to Feb 2025",
    role: "Software Engineer",
    org: "RocketDevs",
    place: "Remote",
    text: "Built the data layer behind a marketing intelligence product, cut GraphQL API response times by up to 60%, and mentored junior engineers across four product teams.",
  },
  {
    kind: "work",
    period: "Oct 2022 to Mar 2024",
    role: "Frontend Developer",
    org: "Creatorfy",
    place: "Remote",
    text: "Booking, payments and dashboards for a creator platform. Every critical defect was cleared before launch week.",
  },
  {
    kind: "work",
    period: "May 2023 to Feb 2024",
    role: "Frontend Engineer",
    org: "Bit68",
    place: "Cairo, part-time",
    text: "Shipped 5+ sites for e-commerce, SaaS and marketing clients. Built a shared component library that cut UI setup time by 40%.",
  },
  {
    kind: "education",
    period: "2016 to 2020",
    role: "B.Sc. Computer Science",
    org: "Menofia University",
    place: "Egypt",
    text: "Computer science degree, followed by Udacity React and web development nanodegrees in 2022.",
  },
] satisfies TimelineEntry[];

export const expertise = [
  {
    key: "agents",
    label: "AI products",
    blurb:
      "I connect agents to existing systems, validate what they return and give people a chance to approve changes.",
    items: [
      "MCP server design",
      "Tool and function calling",
      "OpenAI API",
      "VAPI voice AI",
      "Structured output",
      "Human approval flows",
      "Audit records",
    ],
  },
  {
    key: "frontend",
    label: "Web interfaces",
    blurb:
      "Fast, accessible screens that hold up on a phone. Tested with real devices, a keyboard and a screen reader.",
    items: [
      "React",
      "Next.js App Router",
      "Server Components and streaming",
      "TypeScript",
      "Tailwind CSS",
      "Radix UI and shadcn/ui",
      "Recharts",
      "TanStack Table",
      "WCAG 2.2 AA",
    ],
  },
  {
    key: "backend",
    label: "Servers and data",
    blurb:
      "Multi-tenant backends with proper access control, and pipelines that recover on their own instead of leaving people stuck.",
    items: [
      "Node.js",
      "Express",
      "GraphQL and Hasura",
      "REST and WebSockets",
      "PostgreSQL",
      "Redis",
      "Supabase RLS",
      "OAuth 2.0",
      "Webhooks",
    ],
  },
  {
    key: "cloud",
    label: "Cloud and quality",
    blurb:
      "I deploy serverless functions on AWS, monitor failures and automate checks for accessibility and performance.",
    items: [
      "AWS Lambda",
      "Docker",
      "Vercel",
      "CI/CD",
      "Jest",
      "Playwright",
      "axe accessibility checks",
      "Lighthouse and Core Web Vitals",
    ],
  },
];

export const principles = [
  {
    title: "A person stays in control",
    text: "I give reviewers a preview of proposed changes and keep a record of what they approved.",
  },
  {
    title: "Clear contracts",
    text: "Each tool has typed inputs, structured outputs and errors that tell the agent what it can retry.",
  },
  {
    title: "Measure, then improve",
    text: "I profile slow requests first, then check the impact of each change on real routes.",
  },
  {
    title: "Accessible workflows",
    text: "I check that candidates can complete an application with a keyboard or screen reader.",
  },
];
