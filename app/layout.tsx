import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const sans = Inter({ subsets: ["latin"], variable: "--font-sans" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono", weight: ["400", "500"] });

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://mohamed-azab-portfolio-ten.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Mohamed Azab, Senior Software Engineer",
  description:
    "Portfolio of Mohamed Azab, a senior full-stack engineer based in Cairo. He builds AI agent tools, MCP servers with 140+ typed tools, and voice hiring systems with TypeScript, React, Next.js and Node.js.",
  keywords: ["Mohamed Azab", "AI agents", "MCP", "Model Context Protocol", "TypeScript", "Next.js", "Node.js", "full-stack engineer", "Cairo"],
  authors: [{ name: "Mohamed Azab", url: "https://github.com/iamazab" }],
  openGraph: {
    type: "website",
    url: siteUrl,
    title: "Mohamed Azab, Senior Software Engineer",
    description: "AI agent tools and MCP servers with 140+ typed tools. Voice hiring systems and production TypeScript products.",
    siteName: "Mohamed Azab",
  },
  twitter: { card: "summary_large_image", title: "Mohamed Azab, Senior Software Engineer", description: "MCP servers with 140+ typed tools, voice hiring systems, and production TypeScript products." },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { themeColor: "#0a0f0e", width: "device-width", initialScale: 1, viewportFit: "cover" };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Mohamed Azab",
  jobTitle: "Senior Software Engineer",
  email: "mailto:mouu7amed@gmail.com",
  address: { "@type": "PostalAddress", addressLocality: "Cairo", addressCountry: "EG" },
  sameAs: ["https://github.com/iamazab", "https://linkedin.com/in/iamazab"],
  knowsAbout: ["Model Context Protocol", "AI agents", "TypeScript", "React", "Next.js", "Node.js", "PostgreSQL"],
  alumniOf: { "@type": "CollegeOrUniversity", name: "Menofia University" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        {children}
      </body>
    </html>
  );
}
