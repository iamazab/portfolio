import type { Metadata, Viewport } from "next";
import { Instrument_Sans, JetBrains_Mono } from "next/font/google";
import { pageMetadata, siteUrl } from "./metadata";
import { profile } from "@/features/profile/model";
import "./globals.css";

const grotesk = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-grotesk",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});
const jet = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jet",
  display: "swap",
});

const title = profile.name + ", " + profile.role;
const description =
  "Mohamed Azab builds AI agents, MCP servers and full-stack web applications. Explore his work on hiring, marketing analytics and payments.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  ...pageMetadata("/", title, description),
  applicationName: profile.name,
  keywords: [
    "Mohamed Azab",
    "AI agents",
    "MCP",
    "Model Context Protocol",
    "TypeScript",
    "Next.js",
    "Node.js",
    "full-stack engineer",
    "Cairo",
  ],
  authors: [{ name: profile.name, url: profile.github }],
  creator: profile.name,
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0a0a10",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.role,
  email: "mailto:" + profile.email,
  url: siteUrl,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Cairo",
    addressCountry: "EG",
  },
  sameAs: [profile.github, profile.linkedin],
  knowsAbout: [
    "Model Context Protocol",
    "AI agents",
    "TypeScript",
    "React",
    "Next.js",
    "Node.js",
    "PostgreSQL",
  ],
  alumniOf: { "@type": "CollegeOrUniversity", name: "Menofia University" },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${grotesk.variable} ${jet.variable}`}>
      <body>
        <noscript>
          <style>{`[data-needs-js]{display:none!important}`}</style>
        </noscript>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
