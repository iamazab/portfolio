import type { Metadata, Viewport } from "next";
import { Instrument_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const grotesk = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-grotesk",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});
const jet = JetBrains_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-jet", display: "swap" });

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://iamazab.vercel.app";
const title = "Mohamed Azab, Senior Software Engineer";
const description =
  "Mohamed Azab builds the layer between language models and real systems: MCP servers with 140+ typed tools, a voice AI hiring platform used by enterprise clients, and full-stack TypeScript products.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  applicationName: "Mohamed Azab",
  keywords: ["Mohamed Azab", "AI agents", "MCP", "Model Context Protocol", "TypeScript", "Next.js", "Node.js", "full-stack engineer", "Cairo"],
  authors: [{ name: "Mohamed Azab", url: "https://github.com/iamazab" }],
  creator: "Mohamed Azab",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "Mohamed Azab",
    title,
    description: "MCP servers with 140+ typed tools, voice AI hiring systems, and production TypeScript products.",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: "MCP servers with 140+ typed tools, voice AI hiring systems, and production TypeScript products.",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#08090a",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Mohamed Azab",
  jobTitle: "Senior Software Engineer",
  email: "mailto:mouu7amed@gmail.com",
  url: siteUrl,
  address: { "@type": "PostalAddress", addressLocality: "Cairo", addressCountry: "EG" },
  sameAs: ["https://github.com/iamazab", "https://linkedin.com/in/iamazab"],
  knowsAbout: ["Model Context Protocol", "AI agents", "TypeScript", "React", "Next.js", "Node.js", "PostgreSQL"],
  alumniOf: { "@type": "CollegeOrUniversity", name: "Menofia University" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${grotesk.variable} ${jet.variable}`}>
      <body>
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important}.mask>span{transform:none!important}`}</style>
        </noscript>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        {children}
      </body>
    </html>
  );
}
