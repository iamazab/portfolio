import type { Metadata } from "next";
import { profile } from "@/features/profile/model";

export const siteUrl = new URL(
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://iamazab.vercel.app",
).origin;

export function pageMetadata(
  path: string,
  title: string,
  description: string,
): Metadata {
  const url = new URL(path, siteUrl).href;
  const images = [
    {
      url: new URL("/opengraph-image", siteUrl).href,
      width: 1200,
      height: 630,
      alt: profile.name + ", " + profile.role,
    },
  ];
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      siteName: profile.name,
      title,
      description,
      url,
      images,
    },
    twitter: { card: "summary_large_image", title, description, images },
  };
}
