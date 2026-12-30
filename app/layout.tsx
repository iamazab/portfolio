import type { Metadata, Viewport } from "next";
import { Inter, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const display = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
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
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f4f1e9" },
    { media: "(prefers-color-scheme: dark)", color: "#0c0e0c" },
  ],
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

// Runs before paint so the first frame already has the right palette.
const themeScript = `(function(){try{var s=localStorage.getItem("theme");var t=s==="light"||s==="dark"?s:(window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light");document.documentElement.dataset.theme=t;}catch(e){document.documentElement.dataset.theme="light";}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${display.variable} ${jet.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        {children}
      </body>
    </html>
  );
}
