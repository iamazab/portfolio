export type DemoId = "approval" | "voice" | "sources" | "booking";
export interface Project {
  id: string;
  slug: string;
  demo: DemoId;
  title: string;
  org: string;
  period: string;
  headline: string;
  body: string;
  metric: string;
  points: string[];
  stack: string[];
}
export const cases = [
  {
    id: "01",
    slug: "hiring-agents",
    demo: "approval",
    title: "Hiring agents with human review",
    org: "Hivemind AI",
    period: "2025 to present",
    headline:
      "Recruiters preview the assessments and hiring pipelines an agent drafts. They decide what gets saved.",
    body: "I built a Model Context Protocol (MCP) server for the hiring platform. The server checks each tool’s output and stages the proposed change. The recruiter sees a preview and decides whether to commit it.",
    points: [
      "Typed inputs and structured outputs for hiring tools",
      "A separate approval step before any database write",
      "A decision log covering the model, prompt and reviewer overrides",
      "Human review of automated rejections in the EU and UK",
    ],
    stack: ["TypeScript", "MCP", "OpenAI API", "Redis", "Hasura", "PostgreSQL"],
    metric: "25+ MCP tools with built-in approval",
  },
  {
    id: "02",
    slug: "marketing-data",
    demo: "sources",
    title: "One dashboard for nine platforms",
    org: "RocketDevs",
    period: "2023 to 2025",
    headline:
      "I brought ad and analytics data together so marketers can trace a click back to its campaign.",
    body: "I built the data layer for a revenue intelligence product. Its 140 typed tools connect Google Ads, GA4, Search Console, Tag Manager, Meta Ads, Reddit Ads, PostHog, Semrush and Microsoft Clarity.",
    points: [
      "A sync pipeline keeps the dashboard current across nine platforms",
      "Batching and caching reduce repeated work on slow GraphQL queries",
      "Reports connect ad clicks to campaign performance",
    ],
    stack: [
      "TypeScript",
      "Node.js",
      "GraphQL",
      "Hasura",
      "AWS Lambda",
      "Turso",
    ],
    metric: "Up to 60% lower GraphQL API response times",
  },
  {
    id: "03",
    slug: "voice-interviews",
    demo: "voice",
    title: "Voice interviews that can resume",
    org: "Hivemind AI",
    period: "2025 to present",
    headline:
      "I built live transcription and session recovery so candidates can pick up an interrupted interview.",
    body: "I built live voice interviews, skills assessments and a visual editor for hiring pipelines. For UK public sector roles, the platform scores answers against the Civil Service scale. Next.js streaming and Server Components reduced time to first byte by 40%+ on the busiest routes.",
    points: [
      "Separate workspaces and access controls for each client",
      "Retries and session recovery for interrupted interviews",
      "Live transcription with a consistent scoring system",
      "Candidate pages that meet WCAG 2.2 AA",
    ],
    stack: ["Next.js", "React", "Express", "VAPI", "PostgreSQL", "AWS Lambda"],
    metric: "40%+ lower time to first byte with Next.js streaming",
  },
  {
    id: "04",
    slug: "creator-commerce",
    demo: "booking",
    title: "Bookings and payments for creators",
    org: "Creatorfy",
    period: "2022 to 2024",
    headline:
      "Creators set daily booking limits and customers see available times in their own time zone.",
    body: "I built the dashboards and booking calendar at Creatorfy. The calendar had to show the same appointment in two time zones while respecting the creator’s daily limit. I also built the controls for linking Stripe and Streamlabs accounts.",
    points: [
      "Local appointment times for creators and customers",
      "Daily booking limits in the creator dashboard",
      "Connect and disconnect flows for Stripe and Streamlabs",
    ],
    stack: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Stripe"],
    metric: "All critical issues resolved before launch",
  },
] satisfies Project[];
